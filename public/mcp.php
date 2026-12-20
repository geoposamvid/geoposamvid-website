<?php
// Read-only MCP server (Streamable HTTP, stateless) over the site's published pages.
// Data comes from agent-index.json and the index.md files written by agent_ready.py.
declare(strict_types=1);
ini_set('display_errors', '0');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version');
header('Cache-Control: no-store');

const VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26'];

function send(array $body, int $status = 200): never {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($body, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}
function fail(mixed $id, int $code, string $message, int $status = 200): never {
    send(['jsonrpc' => '2.0', 'id' => $id, 'error' => ['code' => $code, 'message' => $message]], $status);
}
function text(string $text, bool $isError = false): array {
    return ['content' => [['type' => 'text', 'text' => $text]], 'isError' => $isError];
}
function pages(): array {
    return json_decode((string) @file_get_contents(__DIR__ . '/agent-index.json'), true) ?: [];
}
function search(string $query): array {
    $words = preg_split('/\s+/', strtolower(trim($query)), -1, PREG_SPLIT_NO_EMPTY);
    if (!$words) return text('Give at least one keyword.', true);
    $hits = [];
    foreach (pages() as $p) {
        $all = strtolower($p['title'] . ' ' . $p['description'] . ' ' . $p['text']);
        $score = $p['type'] === 'article' ? 2 : 0;
        foreach ($words as $w) {
            if (!str_contains($all, $w)) continue 2;
            if (str_contains(strtolower($p['title']), $w)) $score++;
        }
        $hits[] = ['score' => $score, 'page' => array_intersect_key($p, array_flip(['title', 'url', 'description', 'lastModified']))];
    }
    usort($hits, fn($a, $b) => $b['score'] <=> $a['score']);
    return text(json_encode(array_column(array_slice($hits, 0, 10), 'page'), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE));
}
function read_page(string $path): array {
    foreach (pages() as $p) {  // only paths listed in the index can be read
        if ($p['path'] === $path || $p['url'] === $path) {
            $md = @file_get_contents(__DIR__ . $p['path'] . 'index.md');
            return $md === false ? text('Could not load that page.', true) : text($md);
        }
    }
    return text('No such page. Use search_research to find one.', true);
}

$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
if ($method === 'OPTIONS') { http_response_code(204); exit; }
if ($method !== 'POST') { header('Allow: POST, OPTIONS'); fail(null, -32000, 'This MCP server accepts POST requests only.', 405); }

$raw = (string) file_get_contents('php://input', false, null, 0, 65537);
if (strlen($raw) > 65536) fail(null, -32600, 'Request too large', 413);
$msg = json_decode($raw, true);
if ($msg === null) fail(null, -32700, 'Parse error', 400);
if (!is_array($msg) || ($msg['jsonrpc'] ?? null) !== '2.0') fail(null, -32600, 'Invalid request', 400);
if (!array_key_exists('id', $msg)) { http_response_code(202); exit; }  // notification
$id = $msg['id'];
if (!is_string($msg['method'] ?? null)) fail($id, -32600, 'Invalid request', 400);
$params = is_array($msg['params'] ?? null) ? $msg['params'] : [];
$readOnly = ['readOnlyHint' => true, 'openWorldHint' => false];

switch ($msg['method']) {
    case 'initialize':
        $asked = $params['protocolVersion'] ?? '';
        $result = [
            'protocolVersion' => in_array($asked, VERSIONS, true) ? $asked : VERSIONS[0],
            'capabilities' => ['tools' => new stdClass()],
            'serverInfo' => ['name' => 'geoposamvid-research', 'title' => 'GeoPo Samvid research', 'version' => '1.0.0'],
            'instructions' => 'Search with search_research, then read a result with read_page. Cite the page URL.',
        ];
        break;
    case 'ping':
        $result = new stdClass();
        break;
    case 'tools/list':
        $result = ['tools' => [
            ['name' => 'search_research', 'description' => 'Search GeoPo Samvid research and site pages by keyword. Returns titles, URLs and summaries.',
             'inputSchema' => ['type' => 'object', 'properties' => ['query' => ['type' => 'string', 'description' => 'Keywords, for example "Hormuz oil"']], 'required' => ['query']],
             'annotations' => $readOnly],
            ['name' => 'read_page', 'description' => 'Read one GeoPo Samvid page as Markdown.',
             'inputSchema' => ['type' => 'object', 'properties' => ['path' => ['type' => 'string', 'description' => 'Page path or URL from search_research, for example "/about/"']], 'required' => ['path']],
             'annotations' => $readOnly],
        ]];
        break;
    case 'tools/call':
        $args = is_array($params['arguments'] ?? null) ? $params['arguments'] : [];
        $str = fn(string $k): string => is_string($args[$k] ?? null) ? $args[$k] : '';
        $result = match ($params['name'] ?? '') {
            'search_research' => search($str('query')),
            'read_page' => read_page($str('path')),
            default => fail($id, -32602, 'Unknown tool'),
        };
        break;
    default:
        fail($id, -32601, 'Method not found');
}
send(['jsonrpc' => '2.0', 'id' => $id, 'result' => $result]);
