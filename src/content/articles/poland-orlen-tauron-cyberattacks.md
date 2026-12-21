---
title: "Ransomware at Orlen and Tauron tests Poland's energy sector at the retail edge"
summary: "Same-day cyberattacks on Poland's largest fuel and power groups hit pumps and customer data rather than plants, a pattern that favours disruption and deniability."
date: 2026-12-21
author: editorial-team
type: analysis
centres: [ai-cyber, energy]
regions: [europe]
tags: [Cyber security, Ransomware, Critical infrastructure, Russia, Poland]
cover: /uploads/02-poland-orlen-tauron-cyberattacks.jpg
coverAlt: "Fuel pumps at an empty petrol station at night"
coverCredit: "Illustrative image, not an Orlen station; logos blurred · Pexels"
coverCreditUrl: "https://www.pexels.com/photo/modern-gas-station-at-night-with-pumps-39020724/"
featured: false
draft: false
---

## Key judgement

The attacks on Orlen and Tauron on 17 December did not touch a refinery furnace or a power line, yet they achieved what a disruptive operation needs: queues at fuel stations in three countries, a suspended gas trading desk and a warning to millions of electricity customers about their identity numbers. We assess that the attackers, whether a Russian state unit or criminals operating with tolerance from Moscow, deliberately chose the IT layer between Polish energy companies and their customers. That layer is less defended than industrial control systems, produces visible public disruption and leaves attribution murky. Poland's government is right to call it part of a wider "digital war". We expect further ransomware or data-theft incidents against Polish and Baltic energy and logistics firms within 30 days (likely), and we see a moderate chance that one reaches an operational system rather than a commercial one.

## What happened

Orlen, Poland's largest company by revenue, said on Thursday 17 December that it had suffered a "serious [cyberattack](https://notesfrompoland.com/2026/12/18/polish-state-energy-firms-orlen-and-tauron-hit-by-cyberattacks/)". Its refineries and power plants kept running, but card payments and fuel dispensing at its stations were [disrupted](https://www.bleepingcomputer.com/news/security/polish-energy-giants-hit-by-cyberattacks-disrupting-gas-station-sales/), and the disruption spread to fuel retail in several [European](https://therecord.media/poland-orlen-tauron-cyber-incidents-disruptions) countries. Orlen said it had disconnected its Płock refinery from general IT systems and paused gas trading on the Polish power exchange, [according](https://securityaffairs.com/205799/security/polands-energy-sector-faces-another-cyberattack-one-year-after-dynowiper.html) to Reuters, as cited by Security Affairs. Deputy defence minister Cezary Tomczyk called it the largest cyberattack on [Orlen](https://therecord.media/poland-orlen-tauron-cyber-incidents-disruptions) in years.

The same day Tauron, one of Poland's largest electricity suppliers, disclosed that attackers had gained unauthorised access to IT systems at two sales [subsidiaries](https://www.bleepingcomputer.com/news/security/polish-energy-giants-hit-by-cyberattacks-disrupting-gas-station-sales/), Tauron Sprzedaż and Tauron Sprzedaż GZE. It warned that personal data belonging to a "significant number of customers" may have been taken and advised customers to lock their [PESEL](https://www.teiss.co.uk/news/cyberattacks-hit-polish-energy-firms-orlen-and-tauron-disrupting-services-18683) national identification numbers.

Digital affairs minister Krzysztof Gawkowski [confirmed](https://therecord.media/poland-orlen-tauron-cyber-incidents-disruptions) on Friday that ransomware was used against Orlen. Polish business site money.pl reported that the [Tauron](https://money.pl/gospodarka/hakerzy-mieli-zadac-okupu-znamy-kulisy-atakow-na-orlen-i-tauron-7362947312835040a.html) attack was also ransomware and that the attackers demanded a ransom; the government has not confirmed a ransom demand. Energy minister Miłosz Motyka told Polsat News that Orlen believes attribution "most likely points to [Russia](https://notesfrompoland.com/2026/12/18/polish-state-energy-firms-orlen-and-tauron-hit-by-cyberattacks/)". Gawkowski was more careful, saying Russian involvement had not been [confirmed](https://www.anews.com.tr/world/2026/12/18/poland-warns-cyberattacks-could-rise-tenfold-in-2027-amid-digital-war-with-russia), while warning that Poland is engaged in a "digital war" with Russia. A government spokesman said there was so far no evidence the two incidents were [connected](https://www.echo24.cz/a/HQ4iM/zpravy-svet-polsko-kyberutok-tauron-orlen). Prime Minister Donald Tusk convened an emergency [meeting](https://www.connaissancedesenergies.org/afp/deux-groupes-energetiques-polonais-touches-par-des-cyberattaques-261217).

## Context

This is not an isolated event. In January the Polish government accused Russia of a cyberattack on the country's power [grid](https://www.themoscowtimes.com/2026/01/14/poland-accuses-russia-of-launching-major-cyberattack-on-energy-grid-a91682/pdf), and Gawkowski said Poland had come "very close to a blackout" before it was stopped. Warsaw has repeatedly accused Moscow of a campaign of sabotage, cyberattacks and [disinformation](https://securityaffairs.com/205799/security/polands-energy-sector-faces-another-cyberattack-one-year-after-dynowiper.html) since the 2022 invasion of Ukraine; Moscow denies it.

Ransomware gives a state attacker two advantages. It produces real disruption, and it looks like ordinary crime, which slows attribution and lowers the political cost of the operation. Russia's 2017 NotPetya attack, disguised as ransomware but built to destroy, is the reference case: it began in Ukraine and spread to companies worldwide. The Orlen and Tauron incidents are far smaller, but the method is familiar. Equally, Gawkowski's own warning against assuming that every attack is [Russian](https://money.pl/gospodarka/hakerzy-mieli-zadac-okupu-znamy-kulisy-atakow-na-orlen-i-tauron-7362947312835040a.html) is a fair one: criminal ransomware groups target energy retailers worldwide because payment and customer systems are valuable and easier to reach than plants.

Orlen's footprint matters. It operates refineries and retail networks across Central Europe, which is why a Polish incident disrupted fuel sales and wholesale orders in [Lithuania](https://www.anews.com.tr/world/2026/12/18/poland-warns-cyberattacks-could-rise-tenfold-in-2027-amid-digital-war-with-russia) and the Czech Republic.

**Our reading of the trend.** It is easy to overstate an incident like this. Ransomware hits energy retailers everywhere: the 2021 Colonial Pipeline attack in the United States was criminal, not state-directed, and it still emptied petrol stations along the East Coast. Poland's exposure is real, but so is its resilience. Refineries kept running, fuel dispensing resumed the same evening, and the state responded within hours. The more meaningful trend is cumulative. Since 2022 Poland has faced rail sabotage, arson, GPS jamming over the Baltic and repeated cyber incidents. Each is manageable on its own; together they raise the cost of doing business and of governing, and Moscow benefits from that friction whether or not it ordered this attack. The pragmatic test is therefore less about attribution and more about recovery speed: how quickly payment, billing and trading systems come back. On that measure Orlen performed reasonably well, and Tauron's data loss is the harder problem.

## Implications

**Energy companies in Central and Eastern Europe.** The attack surface that mattered here was commercial IT: payment terminals, wholesale order systems, billing and customer databases. Operators should assume that separating plant control systems from corporate networks protects production but not revenue or reputation, and test how quickly they can run retail and trading operations manually. Orlen's ability to keep refineries in "island" mode is the model; its pumps going dark is the gap.

**Governments and regulators.** Expect Warsaw to push for faster EU-level attribution and sanctions for cyber operations, and to tighten reporting rules under the EU's NIS2 directive. Gawkowski's warning that attacks could intensify, including with [AI](https://www.teiss.co.uk/news/cyberattacks-hit-polish-energy-firms-orlen-and-tauron-disrupting-services-18683) tools, points to more funding for national incident response, not less.

**Consumers and banks.** The Tauron data theft creates a follow-on fraud risk. Stolen personal and PESEL data typically resurfaces within weeks in phishing campaigns and attempted loan or account fraud. Polish banks and telecoms should expect a rise in impersonation attempts using Tauron's name.

**Investors and insurers.** For listed energy groups the direct cost is likely to be modest, but cyber insurance pricing for Central European utilities and retailers is likely to rise, and insurers will ask harder questions about segmentation and backup recovery times at renewal.

## Outlook: next 7–30 days

Our base case is that both companies restore normal service within days and that no formal attribution follows within 30 days, while Polish officials continue to point at Russia in general terms. We see a meaningful chance (about 35%) of a public attribution to a named Russian group or service by Polish authorities or allied agencies within the period. We assess further incidents against energy, rail or logistics operators in Poland and the Baltic states as likely over the same window.

What to watch:
- Formal statements from Poland's CERT Polska or the Internal Security Agency naming a group
- Leak-site postings of Tauron customer data, which would point towards a criminal group
- Any confirmation that a ransom was demanded or paid
- Further incidents at Baltic or Czech energy firms connected to Orlen's network
- EU or NATO statements linking the attacks to Russia's wider hybrid campaign

What would change our view: evidence that operational systems at either company were reached would raise the severity sharply; a criminal group publicly claiming the attack and leaking data would weaken the state-sponsorship reading.

## Confidence

**High** that both attacks occurred and that ransomware was used at Orlen, which ministers have confirmed. **Moderate** on the Tauron ransom demand, reported by money.pl and not confirmed by the government. Attribution to Russia is **unconfirmed**: it rests on Orlen's assessment as relayed by the energy minister, and the digital affairs minister has said it is not established.
