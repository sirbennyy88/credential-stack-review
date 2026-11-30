# 🔓 Is your password on a leaked list? · Real 2025-2026 leak data + Quebec patterns

> ⚠️ **This page is an educational reference for Québécois / French-speaking Canadians.** It lists passwords that are statistically likely to be cracked in seconds because they're either (a) already in published breach databases, or (b) follow patterns that automated cracking tools test FIRST against French-Canadian targets. The data is sourced from NordPass's 2026 report (Canadian Top 20 confirmed, then extrapolated to 50), real 2025-2026 breach disclosures, and Quebec-specific pattern analysis. **If your password is on any list below, change it now.**

## 🛡️ Check your actual password right now (the most accurate test)

The single most authoritative source for "is my password in a leak?" is **[Have I Been Pwned · Passwords](https://haveibeenpwned.com/Passwords)** by security researcher Troy Hunt. It holds **well over a billion unique passwords** seen in breach corpora (847 million at its last versioned release in 2021, plus about 625 million never-seen-before passwords [added in November 2025 alone](https://troyhunt.com/2-billion-email-addresses-were-exposed-and-we-indexed-them-all-in-have-i-been-pwned)).

**It's safe to use.** The site uses [k-anonymity](https://en.wikipedia.org/wiki/K-anonymity): your password is hashed locally and only the first 5 characters of its SHA-1 hash are sent to the API. The server returns the LIST of all leaked password hashes that start with those 5 characters, and your browser does the comparison locally. The server never sees your password. The service is delivered through Cloudflare's global network.

Try it now:
1. Go to **[haveibeenpwned.com/Passwords](https://haveibeenpwned.com/Passwords)**
2. Type any password you currently use
3. If it says "Oh no - pwned!" with a number, that's how many times it has been seen in breach data. **Change it immediately and switch to a password manager.**

> 💡 **Even one occurrence means it's in attackers' dictionaries.** "Only 47 times" doesn't mean "I'm safe." It means the password is part of the wordlists that automated cracking tools run through before they try anything else.

---

> ### Saving passwords in Chrome is not a password manager
>
> **Are they stored in clear text?** No. Chrome, Edge, Firefox, Apple Passwords and Samsung Pass all encrypt saved passwords. The problem is who can get the key.
>
> - **Windows:** Chrome and Edge keys sit behind DPAPI, which Google says "does not protect against malicious applications able to execute code as the logged in user" ([Google](https://security.googleblog.com/2024/07/improving-security-of-chrome-cookies-on.html)). App-bound encryption (2024) was bypassed by stealers within about two months, for cookies ([Elastic](https://www.elastic.co/security-labs/katz-and-mouse-game)) and again in 2026 ([Kaspersky](https://www.kaspersky.com/blog/chrome-application-bound-encryption-bypass-voidstealer/55735/)).
> - **Firefox:** with no Primary Password (the default), anyone who copies two profile files can read every login ([Mozilla](https://support.mozilla.org/en-US/kb/use-primary-password-protect-stored-logins)).
> - **Sync:** Google holds the key unless you opt in to on-device encryption ([Google](https://support.google.com/accounts/answer/11350823)). Apple and Firefox are end-to-end encrypted by default ([Apple](https://support.apple.com/en-us/102651)).
> - **Business:** no shared vaults, no audit log, no offboarding. When an employee leaves, the passwords leave too.
>
> Fine for personal use, with Apple the strongest. For company credentials, use a managed password manager and disable browser saving by policy.

## 📊 The real data: NordPass 2026 Quebec/Canada Top 100

Source: NordPass 2026 (eighth edition, published November 17, 2026), as reported by IT Nerd and MinuteTech. Note: at verification time (2026-11-30) the [NordPass page](https://nordpass.com/most-common-passwords-list/) had not yet published the eighth edition and still showed the seventh. Research done with NordLayer Intelligence and independent researchers. Data analyzed from public breaches + dark-web repositories, Sept 2025 to Sept 2026, across 44 countries.

> ⚠️ **About this list.** Ranks **1-20 are confirmed Canadian data** from the NordPass 2026 edition, as reported by [IT Nerd (Nov 17, 2026)](https://itnerd.blog/2026/11/17/123456-tops-canadas-most-common-passwords-as-metallica-and-skibiditoilet-signal-a-pop-culture-shift/), [MinuteTech (Nov 17, 2026)](https://minutetech.info/123456-reste-le-mot-de-passe-prefere-des-canadiens-en-2026/), and [ChannelBuzz (Nov 2026)](https://channelbuzz.ca/2026/11/the-buzz-n-able-confirms-mail-assure-server-breach-coro-hands-managed-services-to-partners-and-123456-is-still-canadas-top-password-48246/). Ranks **21-50 are extrapolated** (marked 🔮): they are NOT NordPass Canadian ranks. They come from the 2026 global Top 10, the 2025 Canadian and US Top 20 lists ([IT Nerd, Nov 2025](https://itnerd.blog/2025/11/18/guest-post-the-qwerty123-is-out-admin-is-canadas-top-password-in-2025/), [Global News, Nov 2025](https://globalnews.ca/news/11532891/cybersecurity-passwords-data-breach), [WiFi Hi-Fi, Nov 2025](https://wifihifi.com/nordpass-common-passwords-2025/)), and known French-Canadian patterns. Ranks **51-100 are Quebec-cultural extrapolations**, based on the well-documented habit attackers have of feeding celebrity, sports, and regional dictionaries against targeted domains (NordPass's own country lists surface the same kind of local entries, such as `cobrajet`, `kingdomhearts3`, `toonlink1`, and `singhisking` in Canada's 2026 Top 20). To verify your specific password, use [Have I Been Pwned · Passwords](https://haveibeenpwned.com/Passwords).

### Ranks 1-50 · Confirmed NordPass 2026 (ranks 1-20) + extrapolated global/French-Canadian patterns (ranks 21-50)

| # | Password | Notes | # | Password | Notes |
|---:|---|---|---:|---|---|
| **1** | `123456` | ✅ Confirmed CA #1 (2026). Back on top after `admin` led in 2025; global #1 in 7 of 8 editions | **26** | `abc123` | 🔮 Extrapolated: US 2025 #14 |
| **2** | `admin` | ✅ Confirmed CA #2. Was CA #1 in 2025; global #2 in 2026 | **27** | `Welcome1` | 🔮 Extrapolated: US 2025 #15, default IT setup |
| **3** | `password` | ✅ Confirmed CA #3. Up from #4 in 2025; cracked instantly | **28** | `Password1!` | 🔮 Extrapolated: US 2025 #16, "complexity policy" turned into instant crack |
| **4** | `12345678` | ✅ Confirmed CA #4. Number sequence; global #3 | **29** | `Gmail.12345` | 🔮 Extrapolated: US 2025 #9, email provider + sequence |
| **5** | `sunshine` | ✅ Confirmed CA #5. New to the Canadian Top 20 in 2026 | **30** | `111111` | 🔮 Extrapolated: US 2025 #19, same digit 6 times |
| **6** | `1234` | ✅ Confirmed CA #6. Four digits; global #5 | **31** | `123123` | 🔮 Extrapolated: US 2025 #20, repeat pattern |
| **7** | `cobrajet` | ✅ Confirmed CA #7. Canada-specific entry (car reference) | **32** | `P@ssw0rd` | 🔮 Extrapolated: NordPass's own example of a weak "special character" password |
| **8** | `123456789` | ✅ Confirmed CA #8. Number sequence; global #4 | **33** | `Admin@123` | 🔮 Extrapolated: NordPass example, default admin reset password |
| **9** | `december31` | ✅ Confirmed CA #9. Date pattern | **34** | `Abcd@1234` | 🔮 Extrapolated: NordPass example (2025), default enterprise reset flow |
| **10** | `Password` | ✅ Confirmed CA #10. Capitalization adds zero security | **35** | `motdepasse` | 🔮 🇨🇦 French "password", vulnerable for Québécois users |
| **11** | `kingdomhearts3` | ✅ Confirmed CA #11. Video game title | **36** | `motdepasse123` | 🔮 🇨🇦 FR "password" + 123, laziest "complexity" possible |
| **12** | `toonlink1` | ✅ Confirmed CA #12. Video game character + 1 | **37** | `bonjour123` | 🔮 🇨🇦 French dictionary word + 123 |
| **13** | `singhisking` | ✅ Confirmed CA #13. Canada-specific name/phrase entry | **38** | `jetaime` | 🔮 🇨🇦 French "I love you", in deep cracking dictionaries |
| **14** | `12345` | ✅ Confirmed CA #14. Number sequence (was #9 in 2025) | **39** | `chouchou` | 🔮 🇨🇦 French term of endearment |
| **15** | `Sunshine1!` | ✅ Confirmed CA #15. "Complex" variant of #5, same dictionary pass | **40** | `bienvenue` | 🔮 🇨🇦 French "welcome", typical onboarding default |
| **16** | `Sunshine1` | ✅ Confirmed CA #16. Variant of #5 | **41** | `tabarnak` | 🔮 🍁 Quebec sacre, an obvious entry for a Quebec-targeted wordlist |
| **17** | `100001` | ✅ Confirmed CA #17. Number pattern | **42** | `montreal` | 🔮 🍁 Quebec city, predictable for `.qc.ca` targets |
| **18** | `Password1` | ✅ Confirmed CA #18. Was #13 in 2025 | **43** | `canadiens` | 🔮 🍁 Habs, a top Quebec pop-culture password root |
| **19** | `DECEMBER#!` | ✅ Confirmed CA #19. Date word + symbols, still predictable | **44** | `desjardins` | 🔮 🍁 Quebec banking brand (ironic after the 2019 breach) |
| **20** | `cobrajet427` | ✅ Confirmed CA #20. Variant of #7 | **45** | `Quebec1608` | 🔮 🍁 Quebec City's founding year, common patriot pattern |
| **21** | `1234567890` | 🔮 Extrapolated: global #10 in 2026; CA #20 in 2025 | **46** | `poutine123` | 🔮 🍁 Quebec food, plausible at restaurant SMBs |
| **22** | `Aa123456` | 🔮 Extrapolated: global #8 in 2026, default enterprise reset | **47** | `hockey2026` | 🔮 🍁 Generic Canadian sport + year pattern |
| **23** | `Pass@123` | 🔮 Extrapolated: global #9 in 2026 | **48** | `Canadiens1` | 🔮 🍁 Habs + 1, the hockey fan's default |
| **24** | `qwerty123` | 🔮 Extrapolated: CA #1 in 2024, out of the CA Top 20 since 2025 | **49** | `Beachclub26` | 🔮 🍁 Well-known Quebec brand + year, the perfect Quebec SMB example |
| **25** | `12345678910` | 🔮 Extrapolated: CA #18 and US #8 in 2025. Longer is not stronger when it's still a sequence | **50** | `Habs2026!` | 🔮 🍁 The classic Word2026! pattern, Quebec edition |

### Ranks 51-100 · 🎤 Quebec celebrity & cultural patterns ("le fan-password trap")

> 💡 **Why this matters.** NordPass's research shows that **names and pop-culture references are among the most common password ingredients**, and that they are heavily country-specific. Its 2025 edition found names especially common among older generations, and Canada's 2026 Top 20 includes game titles (`kingdomhearts3`, `toonlink1`) and a name-based phrase (`singhisking`). Quebec doesn't have a published cohort of its own, but **the same pattern almost certainly applies**: Québécois fans, like fans everywhere, use their favorite artist's or athlete's name + a year as their password. Attackers building targeted dictionaries for Quebec scrape exactly the same fan communities you follow on social media. The names below are neutral, illustrative data points (no real person's password is implied). **If your password contains a Quebec celebrity name, change it.**

| # | Password | Pattern context | # | Password | Pattern context |
|---:|---|---|---:|---|---|
| **51** | `mariemai2026` | 🎤 Marie-Mai fan: Star Académie 2003, former La Voix coach. Large Quebec fan base across generations. |  **76** | `crosby87` | 🏒 Sidney Crosby: pan-Canadian hockey, big QC following (Rimouski junior years) |
| **52** | `garou1972` | 🎤 Garou: name + birth year, ultra-common pattern | **77** | `beliveau4` | 🏒 Jean Béliveau: Habs legend, #4 |
| **53** | `celine1968` | 🎤 Céline Dion fan: birth year, mainstream Quebec icon | **78** | `gspufc2026` | 🥋 Georges St-Pierre: UFC legend, Quebec MMA hero |
| **54** | `isabelleboulay` | 🎤 Isabelle Boulay: Quebec country/pop, Boomer + Gen X favorite | **79** | `bouchard2026` | 🎾 Eugenie Bouchard: Montreal-born tennis pro |
| **55** | `mariomais2026` | 🎤 Common typo variant: fans accidentally adding "s" | **80** | `ldt2026` | 🏈 Laurent Duvernay-Tardif: McGill-trained doctor and NFL player |
| **56** | `ginettereno` | 🎤 Ginette Reno: generational Quebec icon | **81** | `subbansoon` | 🏒 P.K. Subban: beloved former Hab, known for charity work in QC |
| **57** | `mitsou2026` | 🎤 Mitsou: pop icon turned media personality | **82** | `vincentlecavalier` | 🏒 Vincent Lecavalier: Quebec-born NHL star |
| **58** | `marcdupre26` | 🎤 Marc Dupré: Quebec pop staple, former La Voix coach | **83** | `veroclo2026` | 📺 Véronique Cloutier ("Véro"): Quebec TV mainstay |
| **59** | `2freres2026` | 🎤 2Frères: Quebec folk-pop duo | **84** | `guyalepage` | 📺 Guy A. Lepage: Tout le monde en parle host, 20+ years |
| **60** | `brunopelletier` | 🎤 Bruno Pelletier: Notre-Dame de Paris, Quebec icon | **85** | `penelopemcq` | 📺 Pénélope McQuade: radio/TV host, Quebec mainstay |
| **61** | `larafabian` | 🎤 Lara Fabian: Belgian-Canadian singer, huge QC fan base | **86** | `martinmatte` | 📺 Martin Matte: Quebec comedy heavyweight |
| **62** | `rochvoisine` | 🎤 Roch Voisine: Acadian singer, "Hélène" generation | **87** | `infoman2026` | 📺 Infoman / Jean-René Dufort: political satire fans |
| **63** | `mariopelchat` | 🎤 Mario Pelchat: Quebec crooner, multi-decade career | **88** | `mariesoleil` | 📺 Marie-Soleil: common Quebec first name, also a beloved TV figure's |
| **64** | `coeurdepirate` | 🎤 Cœur de pirate / Béatrice Martin: millennial Quebec icon | **89** | `xavierdolan` | 🎬 Xavier Dolan: auteur filmmaker, international Quebec name |
| **65** | `charlottecardin` | 🎤 Charlotte Cardin: Juno-winning, Quebec pride | **90** | `denisarcand` | 🎬 Denys Arcand: Oscar-winning Quebec filmmaker (note the common misspelling) |
| **66** | `loudmtl` | 🎤 Loud (Simon Cliche Trudeau): Quebec rap heavyweight | **91** | `francohugo` | 🎬 Generic "two first names" mash, common in couple/family passwords |
| **67** | `fouki2026` | 🎤 FouKi: Quebec hip-hop, Gen Z favorite | **92** | `lesoeurs2026` | 📺 General "favourite Quebec band or show + year" pattern |
| **68** | `klo2026` | 🎤 Klô Pelgag: Quebec art-pop, critically acclaimed | **93** | `stardenis2026` | 📺 Star Académie fan pattern |
| **69** | `arianemoffatt` | 🎤 Ariane Moffatt: long-career Quebec singer-songwriter | **94** | `marianamazza` | 📺 Mariana Mazza: Quebec comedy |
| **70** | `daniellpaire` | 🎤 Daniel Bélanger / Daniel Lavoie: Quebec songwriting royalty | **95** | `tlmep2026` | 📺 Tout le monde en parle viewers: show + year |
| **71** | `bbq2026!` | 🥯 Restaurant SMB owner: generic "Quebec food brand + year" | **96** | `quebecorvideo` | 🏢 Quebecor / TVA fan: corporate Quebec media |
| **72** | `sacrement2026` | 🍁 Quebec sacre + year: "I'm pissed but at least I have a password" | **97** | `cogeco2026` | 🏢 Cogeco subscriber: Quebec telecom |
| **73** | `tabarnouche` | 🍁 Softer Quebec sacre: milder Boomer-friendly variant | **98** | `videotron26` | 🏢 Vidéotron customer: Quebec telecom giant |
| **74** | `mononcle2026` | 🍁 "Mon oncle" (uncle): Quebec family endearment | **99** | `clicSeqQc!` | 🏛️ Quebec government / clicSÉQUR pattern: predictable mash |
| **75** | `matante123` | 🍁 "Ma tante" (auntie): Quebec family endearment | **100** | `RamqQuebec1` | 🏛️ RAMQ / Quebec health card holders: government service patterns |

**Legend:** ✅ = NordPass-confirmed Canadian rank (2026 edition) · 🔮 = extrapolated, not a NordPass Canadian rank · 🍁 = Quebec-exclusive cultural pattern · 🇨🇦 = French-language pattern relevant to all of Canada/Quebec · 🎤 = Quebec music/celebrity pattern · 🏒 = Quebec hockey/sports pattern · 📺 = Quebec TV/media pattern · 🎬 = Quebec film pattern · 🏢 = Quebec corporate brand pattern · 🏛️ = Quebec government service pattern

**Key insights from this list:**
- **`123456` is back at #1 in Canada in 2026, with `admin` at #2.** In 2025 the order was reversed (`admin` first, replacing 2024's `qwerty123`). `admin` is also #2 worldwide, which points to IT-default credentials leaking from misconfigured systems. If you own a Quebec small business and your router/admin/CMS password is `admin` or `admin123`, attackers find it in seconds.
- **"password" appears three times in Canada's Top 20** (`password`, `Password`, `Password1`), and six of the twenty are plain number strings. The French equivalents (`motdepasse`, `motdepasse123`) are not in NordPass's published Canadian list, but they follow the exact same logic and sit in every French-language cracking wordlist.
- **Quebec-specific entries (ranks 41-50)** are extrapolated from cultural patterns attackers test against `.qc.ca` and Québécois-facing domains. Hockey (`canadiens`, `Habs2026!`), Quebec City's founding year (`Quebec1608`), regional banking (`desjardins`, especially ironic after the 2019 breach), and sacres (`tabarnak`) are all trivial additions to a targeted dictionary.
- **The "fan-password trap" (ranks 51-100)** is the most underestimated risk. Your favorite artist's name feels personal and unique to you, but **thousands of other fans of the same artist think the same way.** Marie-Mai, Garou, Céline, and Cœur de pirate all have very large fan bases. If you use any version of `[artist]2026` or `[artist]+birthyear`, assume it's already in cracking dictionaries.
- **39 of the global Top 200 now include special characters** (up from 32 in 2025 and 6 in 2024), but predictable patterns (`P@ssw0rd`, `Admin@123`, `Sunshine1!`) crack just as fast. The myth that "@ instead of a" adds security has been false for well over a decade.
- **Age doesn't help.** NordPass's 2025 edition compared five generations and found `12345` and `123456` leading in every one of them: the "digital natives" myth is dead. The 2026 edition adds a pop-culture view by decade (from `metallica` to `minecraft` to `skibiditoilet`), and the conclusion is the same: the references change, the weakness doesn't.

---

## 🚨 Why this matters: real 2025-2026 credential breaches affecting Canadians

The passwords on the lists above come from leaks like these. **If you reuse passwords, ONE of these breaches puts every account you own at risk** via credential stuffing. Even breaches that expose "only" names, emails, and phone numbers feed the targeted phishing that steals passwords next.

| Breach | When | What was exposed | Source |
|---|---|---|---|
| **16-billion-credential compilation** | June 2025 | About 16 billion login records found by Cybernews researchers across multiple briefly exposed datasets. Not a new breach: a compilation of credentials from infostealer malware, older breaches, and credential-stuffing lists. It includes logins FOR services like Google, Apple, and Facebook, but those companies were not themselves breached. | [BleepingComputer](https://bleepingcomputer.com/news/security/no-the-16-billion-credentials-leak-is-not-a-new-data-breach/) |
| **Nova Scotia Power ransomware** | Intrusion from March 19, 2025; discovered April 25, 2025 | About 280,000 customers notified; up to 140,000 social insurance numbers, plus bank account details for some customers. Stolen data was published online. | [Global News](https://globalnews.ca/news/11204175/nova-scotia-power-social-insurance-numbers-stolen/amp) · [The Record](https://therecord.media/thousands-impacted-cyber-nova-scotia) |
| **CIRO (Canadian Investment Regulatory Org.)** | Aug 2025 (scope confirmed Jan 14, 2026) | About 750,000 Canadian investors: dates of birth, phone numbers, annual income, SINs, government ID numbers, investment account numbers and statements. Entry point: a phishing attack. No passwords (CIRO doesn't hold them). | [CIRO](https://www.ciro.ca/newsroom/publications/canadian-investment-regulatory-organization-update-regarding-unauthorized-access-some-canadian) |
| **Canada Goose** | Feb 2026 | ShinyHunters published 600,000+ customer records (names, emails, addresses, order history, partial card details). Canada Goose says the data is a historical transaction dataset and that it has no indication its own systems were breached. | [The Record](https://therecord.media/canada-goose-says-leaked-customer-data-was-not-from-company) |
| **Volvo Group North America** (via Conduent) | Disclosed Feb 2026 | Nearly 17,000 employees caught in the Conduent third-party breach (intruders in Conduent's network from Oct 2024 to Jan 2025; at least 25 million people overall): names, addresses, SSNs, dates of birth, health insurance and medical data. | [SecurityWeek](https://www.securityweek.com/conduent-breach-hits-volvo-group-nearly-17000-employees-data-exposed/) |
| **ShinyHunters: SoundCloud / Crunchbase** | Dec 2025 to Jan 2026 | SoundCloud: about 29.8 million accounts (emails, names, usernames, profile data; no passwords). Crunchbase: confirmed that documents were taken from its corporate network; the group claims 2 million+ records and says it got in by voice-phishing Okta SSO codes (it says SoundCloud was NOT breached that way). | [Have I Been Pwned](https://haveibeenpwned.com/Breach/SoundCloud) · [The Register](https://www.theregister.com/2026/01/23/shinyhunters_claims_okta_customer_breaches/) |
| **Navia** (US benefits admin) | Dec 22, 2025 to Jan 15, 2026 (disclosed March 2026) | About 2.7 million people: names, dates of birth, SSNs, phone numbers, emails, health plan information. | [SecurityWeek](https://www.securityweek.com/navia-data-breach-impacts-2-7-million/) |
| **Loblaw / PC Optimum** 🆕 | Occurred Feb 2026; Loblaw aware March 5, 2026; about 2 million per the federal Privacy Commissioner, Oct 2026 | About 2 million Canadians. Names, addresses, phone numbers, emails, dates of birth, loyalty account numbers, some order details and incomplete payment card data. Per the investigation at that time, Loblaw said passwords were not compromised, and every PCid session was force-logged-out. The federal Privacy Commissioner obtained a compliance commitment on Oct 21, 2026. | [OPC](https://www.priv.gc.ca/en/opc-news/news-and-announcements/2026/nr-c_261026/?wbdisable=true) · [Loblaw](https://www.loblaw.ca/en/real-talk-important-information-about-your-account/) |
| **Instructure Canvas** (school platform) 🆕 | April 25 to May 2026 | ShinyHunters breached the learning platform used by thousands of schools worldwide, including at least eight Canadian universities and colleges (per CBC reporting). Names, emails, student ID numbers, and messages; Instructure says no passwords. | [Wikipedia summary](https://en.wikipedia.org/wiki/2026_Canvas_data_breach) |
| **Air Creebec** 🍁 🆕 | Intrusion June 23 to July 6, 2026; discovered Oct 22; notice Nov 26, 2026 | Quebec regional airline. Passengers, freight customers, employees, job applicants: contact details, **login IDs and passwords** (or an encoded form of them), payment card numbers, SINs, banking and health information for some. Data published on the dark web. Number of people not disclosed. | [Air Creebec](https://www.aircreebec.ca/cybersecurity-public-notice/) |
| **xPayrience** (Quebec ticketing) 🍁 🆕 | Reported Aug 2026 | Estrie-based ticketing platform: about 414,000 customers (names, emails, phone numbers, postal addresses) found on the dark web. No card data. Reported by Quebec media; no company statement cited. | [François Charron](https://francoischarron.com/securite/fraude-et-arnaques-web/414-000-quebecois-victimes-dune-fuite-chez-la-billetterie-xpayrience/832ip0m9t5/) |
| **CCQ (Commission de la construction du Québec)** 🍁 🆕 | Aug 24, 2026 | Cyberattack on Quebec's construction industry regulator; the CCQ confirmed that certain personal information of clients and employees was stolen. Number of people not disclosed. | [CCQ](https://www.ccq.org/fr-CA/Nouvelles/2026/Reprise-renseignements-personnels) |
| **IDScan.net** (ID-scanning vendor) 🆕 | Disclosed Sept 2026 | Scanned driver's licences and other ID documents stolen from a US ID-verification vendor. An unverified estimate by journalist Brian Krebs puts Canadian licences at roughly 1.1 million. Under investigation by the federal Privacy Commissioner since Sept 21, 2026. | [OPC](https://www.priv.gc.ca/en/opc-news/news-and-announcements/2026/nr-c_260921/) · [Global News](https://globalnews.ca/news/12068230/privacy-commissioner-investigation-drivers-licence-hack) |
| **Bell** (Bell, Bell Aliant, Bell MTS, Virgin Plus, Lucky Mobile) 🆕 | Nov 17, 2026 | Names, mailing addresses, phone numbers, emails, account numbers, product details, date and amount of last payment. Bell says no credit card or banking information was involved; its earlier statement on an enterprise dataset said no credentials. Number of customers not disclosed. Expect Bell-themed phishing. | [The Canadian Press via CP24](https://www.cp24.com/news/money/2026/11/23/bell-investigating-cyberattack-that-exposed-customer-information-last-week/) |

**Historical context: why Canadians specifically**
- **CRA 2020 credential-stuffing attack.** In August 2020 the federal government reported that 9,041 GCKey credentials and about 5,500 CRA accounts had been hit by attackers replaying username/password pairs leaked from other sites. A month later, suspicious activity had been found on more than 48,000 CRA accounts. MFA was not mandatory at the CRA until October 2021. The problem didn't stop there: a [May 2026 special report by the Privacy Commissioner](https://www.priv.gc.ca/en/opc-actions-and-decisions/ar_index/202526/sr_pa_20260507_cra/) reports that the CRA had reported 42,755 confirmed individual breaches to the Commissioner; later-disclosed CERB-related breaches affected up to 15,000 individuals. (Sources: [Treasury Board statement, Aug 2020](https://www.canada.ca/en/treasury-board-secretariat/news/2020/08/statement-from-the-office-of-the-chief-information-officer-of-the-government-canada-on-recent-credential-stuffing-attacks.html), [CBC, Sept 2020](https://www.cbc.ca/lite/story/1.5729230).)
- **Desjardins 2019 insider breach.** Personal information of nearly 9.7 million people was siphoned off by a malicious employee over at least 26 months. **The largest Quebec-impacting data incident on record.** Desjardins only learned of it when police told them, according to the [federal Privacy Commissioner's investigation](https://www.priv.gc.ca/en/opc-news/news-and-announcements/2020/nr-c_201214/), which was carried out alongside Quebec's Commission d'accès à l'information.

> 🔥 **The 16-billion-credential compilation (June 2025) is the single biggest reason you need a password manager TODAY.** It's not a fresh breach: it's an aggregation, much of it from infostealer malware that scrapes saved passwords from browsers and apps. **If you've ever saved a password in a browser on a computer that later got malware, assume it could be in a collection like this.** The only defense is unique passwords per site + MFA. Check your email at [haveibeenpwned.com](https://haveibeenpwned.com) right now.

---

## 🍁 Patterns exclusive to Quebec: what cracking dictionaries learn from .qc.ca / Québécois targets

> ⚠️ **This section is pattern-derived, not empirical.** No researcher publishes a Quebec-specific leak cohort. The 70+ entries below combine: (1) NordPass-published Canadian entries (above), (2) French-language dictionary patterns commonly tested by cracking tools, (3) **distinctively Québécois cultural references** (hockey, music festivals, brands, slang) that a targeted wordlist would include when going after `.qc.ca` or Québécois social-media-derived domains. Nearly all entries meet common minimum-length policies (8+ characters): these are passwords real adults plausibly use today, not toy examples. **If any of these resemble your current password, change it.**

> 💡 **What makes Quebec password patterns unique?** Quebec has its own **distinct music scene** (Cœur de pirate, Loud, FouKi, Charlotte Cardin), **everyday brands** (Couche-Tard, Tim Hortons, St-Hubert, St-Viateur Bagel), and a **unique lexicon**, including **Quebec sacres** (`tabarnak`, `calice`, `sacrement`) that a generic English-language dictionary won't contain. Combined with hockey (the Habs are a near-religious touchpoint), these create a Quebec password fingerprint that targeted attackers can feed into custom dictionaries when going after `.qc.ca` domains, Quebec SMBs, or Québécois personal accounts.

### Tier A · Universally weak (cracked in <1 second, anywhere)

`admin` · `password` · `motdepasse` · `Motdepasse` · `motdepasse1` · `Motdepasse1!` · `123456` · `123456789` · `12345678` · `1234567890` · `qwerty` · `qwerty123` · `password1` · `Password1!` · `welcome1` · `sunshine` · `Sunshine1!` · `bienvenue` · `bienvenue1` · `letmein123` · `iloveyou1` · `jetaime` · `jetaime1` · `abc12345` · `111111111`

### Tier B · French-language affection & dictionary entries (the "love-themed" classics)

`bonjour123` · `chouchou1` · `mamourmamour` · `monamour1` · `monamour2026` · `jetaimemonbebe` · `monpetitcoeur` · `mabellevie` · `chiotmignon` · `princesse1` · `motpasse123` · `motpasse2026` · `vacances2026` · `liberte123` · `soleil2026` · `lumiere123` · `bonheur1234` · `mavie2026` · `pourtoujours` · `pourtoi2026`

### Tier C · 🍁 Exclusively Québécois: the patterns attackers target Quebec users with

These patterns are uniquely Québécois, built from hockey, Quebec music, summer festivals, regional brands, and Québécois slang. **An attacker building a dictionary for a `.qc.ca` domain or a Québécois social-media-derived target can pull all of these from the public web in minutes.**

**🏒 Hockey & sports (Habs nation, a religious-level Quebec touchpoint)**
`canadiens2026` · `Canadiens26!` · `gohabsgo` · `gohabsgo123` · `Habs2026!` · `centrebell123` · `montrealcanadiens` · `coupestanley` · `caufield13` · `suzuki14` · `Price31forever` · `hockey2026` · `RougeBleuBlanc` · `bleublancrouge`

**🎤 Quebec music & festivals (Beachclub, Igloofest, Osheaga, Francofolies)**
`beachclub2026` · `Beachclub26!` · `Beachclub2025` · `Beachclubvip` · `primeau2026` · `igloofest2026` · `osheaga2026` · `Osheaga26!` · `piknicelectronik` · `festivaldete` · `francofolies` · `metmtl2026` · `coeurdepirate` · `charlottecardin` · `loudmtl` · `foukimtl` · `klomtl2026` · `lesetoilesfilantes`

**🥯 Food, brands, daily life (Quebec-specific retail patterns)**
`poutine2026` · `Poutine123!` · `pausepoutine` · `couchetard` · `coucheTard2026` · `tim2026!` · `Timhortons1` · `stHubert2026` · `saintViateur` · `bagelmtl2026` · `metroplus2026` · `Provigo2026` · `IGAquebec2026` · `desjardins123` · `Desjardins2026!` · `caissepop2026` · `caisseDesj1`

**🏙️ Places & geography (Quebec municipalities + neighborhoods)**
`montreal2026` · `Montreal2026!` · `mtl2026!` · `quebec2026` · `quebec123city` · `lavalqc2026` · `longueuil2026` · `gatineau2026` · `sherbrooke26` · `troisrivieres` · `pointecalumet` · `plateaumtl` · `villeray2026` · `hochelaga26` · `H2X1Y4abc` (any postal-code-based password is an instant OSINT loss) · `Quebec123!`

**🗣️ Sacres, slang, and Québécois inside jokes (the Quebec linguistic fingerprint)**
`tabarnak123` · `tabarnak2026` · `Tabarnak1!` · `calice2026` · `Calice123!` · `sacrement1` · `crissedebon` · `cestlavie123` · `Quebec1608` · `fleurdelys` · `fleurdelys26` · `mautaditcestbon` · `pantoute26` · `decrisser2026` · `2tabarnak!`

### Tier D · Predictable business-name patterns (the Beachclub example)

> 💡 **Why "Beachclub" specifically?** Because if you own or work at a Quebec business with a strong public brand (a restaurant, a club, a clinic, a personal-brand business like Olivier Primeau's Beachclub) your business name is **one of the first things a targeted cracking run tests against your domain.** Small-business owners very often pick `[mybusiness]+year+symbol` as their admin password. It feels secure (uppercase! number! symbol!). It is not. These are illustrative patterns only; nothing here suggests anyone's actual password.

`[mybusiness]2026!` · `[mybusiness]2025!` · `[mybusiness]123` · `[mybusiness]admin` · `Beachclub2026!` · `Beachclub2025!` · `123Beachclub!` · `BeachClub#1` · `BeachClub2026` · `be@chclub2026!` (l33t variants offer **zero** added security, see below) · `Beachclubvip2026` · `BeachclubPrimeau` · `MidwayGroup2026!` · `[firstname][year]!` · `[firstname]123!` · `[lastname]2026` · `[city]2026!`

> 💡 **Why l33t variants don't help.** Cracking tools test `@→a`, `3→e`, `$→s`, `0→o`, `1→i/l` substitutions through standard rule files, in the same run as the base word. So `be@chclub2026!` falls essentially as fast as `beachclub2026!`. The myth that "@ instead of a makes it stronger" has been false for well over a decade: modern tools assume those swaps by default.

### Tier E · Predictable personal patterns (the most-used real-life passwords)

These are the pattern shapes that show up again and again in breach analyses: names + years + symbols. They feel personal. They are also among the FIRST things a cracking dictionary targeting `.qc.ca` tries.

`Olivier2026!` · `Sebastien2026` · `Mathieu1985` · `Genevieve123` · `Stephanie85` · `Catherine26` · `Jean-Francois1` · `marie-claude` · `Pierre-Luc26` · `[firstname][birthyear]` · `[child's name][year]` · `[pet name][year]` · `[postalcode]+abc` · `[civic address]` · `[partner's birthday]` · `motdepasse2026` · `[firstname]@[lastname]` · `[firstname][lastname]26`

> 🎯 **Why Olivier Primeau makes a good cautionary example.** He's one of Quebec's most visible entrepreneurs: the Beachclub in Pointe-Calumet (bought with his family in 2015), the Pause Poutine frozen poutine brand, the Slice Gang pizzerias, and the events company Midway Group. His hometown (Sainte-Martine) and his business history are public record, covered in a documentary, a book, and countless interviews (see his [Wikipedia entry](https://fr.wikipedia.org/wiki/Olivier_Primeau)). That's the point, and it's no criticism of him: for any public figure, the answers to standard "security questions" (hometown, first business, family names) are already published. **If you're a public-facing entrepreneur, treat your security questions as public. Use random strings stored in a password manager, and see [Step 4.7](#personal-stack) on social engineering.**

---

## 🧮 Counting the patterns: how cracking tools actually work

When an attacker gets a leaked password hash file and wants to crack as many passwords as possible, they don't try `aaaaaaaa`, `aaaaaaab`, `aaaaaaac`… That would take far too long for anything but short passwords.

Instead, they run **dictionary attacks with rules**:

1. **Start with the breach corpus**: the billion-plus known leaked passwords (the kind of data behind [HaveIBeenPwned](https://haveibeenpwned.com/)), plus underground compilations like RockYou2024 with nearly 10 billion entries.
2. **Apply transformation rules**: capitalize first letter, append `1`, append `!`, append year, l33t-substitute, etc. Tools like Hashcat ship with rule files, and popular community rule sets contain tens of thousands of transformations.
3. **Layer in target context**: if the target is at `restaurant-beachclub.com`, test `beachclub*`, `Beachclub*`, `BEACHCLUB*` with all those transformations before falling back to the general dictionary.
4. **Mask attacks**: for passwords following predictable shapes like `Word2026!` (capital + lowercase + 4 digits + symbol), test all combinations within that shape. Order of magnitude on one high-end consumer GPU: over 100 billion guesses/second against MD5, but only a few thousand per second against bcrypt at cost 10. The hash the website chose matters enormously, and you don't get to choose it.

**The math:**
- `beachclub2026!` against an MD5 password hash: cracked **effectively instantly** (base word + year + symbol is a first-pass rule).
- `beachclub2026!` against bcrypt: the slower hash buys time, but a targeted wordlist puts this candidate near the front of the queue, so it **still falls quickly**.
- A freshly generated six-word Diceware passphrase (about 77 bits of entropy): **millions of years** on average, even for an attacker making a billion bcrypt guesses per second. (Don't use the famous `correct-horse-battery-staple` example itself: it's in every wordlist.)

Length + randomness wins. Complexity rules don't.

---

## ✅ The 5 rules for a passphrase that survives 2026 attackers

1. **16+ characters.** Length is what matters most, provided the content is random.
2. **Random words.** Use the dice-based [EFF Diceware word list](https://www.eff.org/dice) (7,776 words). Each random word adds about 12.9 bits of entropy: four words give ~51 bits, and the six words EFF recommends give ~77 bits, which is out of reach for offline cracking.
3. **NO personal information.** No names, no birthdays, no pet names, no addresses, no business names. Attackers OSINT all of this from your LinkedIn + Facebook before they start cracking.
4. **NO predictable patterns.** No `Word2026!`. No `firstname123`. No `[business]@!`.
5. **NO reuse.** Use a password manager (see the [Personal Stack](#personal-stack) section of this report). Every site gets its own unique passphrase.

> 📘 **Source:** [NIST SP 800-63B-4 Digital Identity Guidelines](https://pages.nist.gov/800-63-4/sp800-63b.html) (U.S. National Institute of Standards & Technology, final version published in 2025). This is the official U.S. federal password guidance, widely adopted as a reference well beyond government. NIST says verifiers **shall not** impose the old "must have uppercase + number + symbol" composition rules (they produce predictable patterns like `Password1!`). Instead it requires a minimum of 15 characters for a password used on its own and a check against a blocklist of common and breached passwords. Length-first is the 2026 standard.

---

## 🔗 Authoritative sources cited on this page

- **[Have I Been Pwned · Passwords](https://haveibeenpwned.com/Passwords)**: Troy Hunt's k-anonymized password breach search (over a billion entries)
- **[NordPass Top 200 Most Common Passwords](https://nordpass.com/most-common-passwords-list/)**: annual leaked-password research, 44 countries (eighth edition, November 2026)
- **[NordPass · Password exposure in the public sector 2025](https://nordpass.com/public-sector-passwords-leak/)**: public-sector specific study covering six countries, Canada included
- **[NIST SP 800-63B-4 Digital Identity Guidelines](https://pages.nist.gov/800-63-4/sp800-63b.html)**: U.S. federal password standard, 2025
- **[EFF Diceware word list](https://www.eff.org/dice)**: 7,776 vetted words for passphrase generation
- **[Cybernews · RockYou2024 leak](https://cybernews.com/security/rockyou2024-largest-password-compilation-leak/)**: nearly 10 billion passwords compiled in 2024
- **[Office of the Privacy Commissioner of Canada](https://www.priv.gc.ca/en/opc-news/news-and-announcements/)**: breach investigations and findings (Loblaw, IDScan.net, CRA, Desjardins)

> ⚠️ **Methodology disclaimer for the "Quebec list" above:** It is illustrative, derived from published global and Canadian lists plus French-language and Québécois cultural patterns that a targeted cracking wordlist would plausibly contain. It is NOT an empirical extract from a Quebec-specific leak corpus. No such public corpus exists. For your personal password verification, always use [Have I Been Pwned](https://haveibeenpwned.com/Passwords): that IS empirical, k-anonymized, and authoritative.
