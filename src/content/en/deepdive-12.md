# 3rd-party HIBP and dark web monitoring integrations

Most enterprise password managers ship with breach detection built in (Bitwarden Access Intelligence, 1Password Watchtower, Keeper BreachWatch, Dashlane Dark Web Monitoring). For self-hosted vaults (Vaultwarden, Passbolt, KeePassXC, Psono) you need to bolt this on yourself. Here is what is actually available in May 2026.

## Have I Been Pwned (HIBP) self-hosted options

### IncogniPwn (millaguie/IncogniPwn)
The most active self-hosted HIBP option in 2026. Privacy-preserving k-anonymity API that runs entirely inside your infrastructure. Kubernetes-ready, designed for organizations where you want to query "is this password breached" without leaking the query itself to Cloudflare / HIBP.

The argument: even though HIBP's k-anonymity model only sends the first 5 chars of the SHA-1 hash, this still reveals timing patterns and which prefixes you query. For password managers / SSO providers, this is a privacy leak. IncogniPwn closes it.

### radekg/hibp
Self-hosted HIBP password hash check API, designed primarily for Ory Kratos integration but works standalone. Requires PostgreSQL 13. You download the 12.5 GB compressed pwned-passwords archive (26 GB decompressed, 613M+ rows), import once, then serve via REST. Lightweight Go binary. Practical for any organization that already runs Postgres.

### ralscha/selfhost-hibp-passwords
Java / Spring Boot implementation. Uses Xodus (embedded key-value store) instead of Postgres, so simpler dependency footprint. Provides plain-text and SHA-1 query methods plus the k-anonymity range query.

### OneIdentity/Password-Manager-PwnedPasswords-Checker-with-HIBP
Official OneIdentity PowerShell script that replaces the built-in `compromised_password_checker.ps1` in OneIdentity Password Manager. Validates AD password resets against HIBP. Direct integration, no infrastructure needed beyond the existing Password Manager install.

## What HIBP Pwned Passwords actually gives you

The free `api.pwnedpasswords.com/range/{prefix}` endpoint has been completely open since 2021, no API key, no licensing, no attribution requirements. Troy Hunt and the FBI co-fund continuous updates as new breaches surface. Over 13 billion compromised passwords tracked as of mid-2026.

What it does NOT give you:
- Dark web monitoring (it indexes public breach data, not Telegram channels or onion forums)
- Stealer log data (RedLine, LummaC2, Vidar harvests)
- Real-time alerts for your specific domain or employee emails (that requires the HIBP Enterprise API at ~$300+ /yr)

## Open-source dark web monitoring tools

### OnionScan
Active scanner that crawls .onion sites looking for: vulnerabilities, sensitive metadata in images, server pages exposing IP addresses, shared encryption keys indicating site connections. Output formats range from simple risk summaries to verbose JSON. Used by researchers, journalists, and small SOCs.

Not a password-specific tool, but useful when triaging "is our brand mentioned on these dark web sites" investigations.

### Ahmia.fi (open source)
Search engine for .onion sites maintained by Juha Nurmi (Tor Project). Indexes a large fraction of the public-facing dark web. The source code is on GitHub, so security teams can fork and build custom darknet surveillance pipelines. Good as a starting point for any custom dark web monitoring stack.

### TorBot (DedSecInside/TorBot)
OSINT tool for the dark web. Crawls .onion sites, extracts metadata, performs link analysis. Python-based, scriptable. Suitable for ad-hoc investigations or as a building block in a larger pipeline.

### SpiderFoot (HX commercial, OSS core)
The widely-used OSINT automation framework. Open-source core with 200+ modules covering HIBP integration, breach databases, dark web monitoring (via Tor when configured), email exposure checks, and more. Used by penetration testers and security researchers.

The commercial "SpiderFoot HX" adds dark web crawling at scale and Telegram monitoring. The OSS core is free and can be configured for moderate dark web visibility with manual effort.

## Specific integrations that exist

### KeePassXC + HIBP plugin
KeePassXC has an offline HIBP check built-in: enable in Database > Database Reports > Pwned Passwords. Compares each entry's password SHA-1 against a local copy of the pwned-passwords list. Fully offline if you download the database, online via k-anonymity otherwise. Good for KeePassXC users who don't want any cloud dependencies.

### Bitwarden + HIBP
Built into Bitwarden directly. Free tier includes the Data Breach report (checks your email against HIBP breach list). Paid tiers add Access Intelligence which actively monitors all vault passwords against HIBP for free, plus provides remediation workflows. No 3rd-party plugin needed.

Vaultwarden inherits this via the official Bitwarden client API. HIBP checks work against your self-hosted Vaultwarden vault using the standard Bitwarden client.

### Moodle + HIBP
For higher education / LMS use cases, there is a Moodle plugin that checks user passwords against HIBP during reset. Tangential to PWM, but illustrates the breadth of HIBP integrations.

### Discord HIBP bot
For chat / community use, a Discord bot wraps the HIBP API for "is this email pwned" queries. Niche, but shows that the HIBP API is genuinely free to integrate anywhere.

## Practical reference architecture

If you want comprehensive breach detection across both personal and SMB vaults, here is the most cost-effective stack as of May 2026:

**Layer 1: Password vault breach detection (free, automatic)**
- Bitwarden Access Intelligence (built into Teams/Enterprise) or Vaultwarden via official client
- Covers: every password in the vault checked against HIBP daily, reports vulnerable passwords with remediation guidance
- Cost: $0 incremental if on Bitwarden / Vaultwarden

**Layer 2: AD password policy enforcement (paid)**
- Specops Password Policy ($200-300 USD/u/yr) for on-prem AD
- Entra Password Protection (free with M365 Business Premium / E3) for cloud AD
- Both block weak / breached passwords AT THE TIME OF PASSWORD SET, not after the fact
- Cost: $0 with M365, $1,200-1,800/yr for Specops

**Layer 3: Email breach monitoring (free / cheap)**
- HIBP free domain monitoring for your @your-domain and @ingati.com domains
- Alerts you when any email on your domain appears in a new breach
- Cost: $0 (no API key needed, just confirm domain ownership)

**Layer 4: Dark web monitoring (optional, varies)**
- Free option: SpiderFoot OSS core configured for periodic Tor crawls
- Mid-tier: Flare free tier or Breach Sense free tier for credential alerts
- Enterprise: Defender for Identity (bundled with M365 E5) covers leaked credentials detection at scale
- Cost: $0-300/yr for small-shop coverage

**Layer 5: Stealer log monitoring (only if the organization handles HVT data)**
- Stealer log feeds (LummaC2, RedLine, Vidar) require commercial subscriptions ($2,000-10,000/yr)
- Only worth it if the organization handles high-value targeting data (large infrastructure projects, government contracts)
- For typical 5-30-user engineering shops: skip this layer

## Building your own HIBP-as-a-Service for Vaultwarden

If you run Vaultwarden and want a true offline HIBP check (zero external API calls):

1. Download the HIBP Pwned Passwords archive (12.5 GB compressed) from https://haveibeenpwned.com/Passwords
2. Run `radekg/hibp` in Docker pointing at a local PostgreSQL with the imported hashes
3. Configure your Bitwarden / Vaultwarden client to query your local instance via DNS override (point `api.pwnedpasswords.com` to your internal IP), this works because the API contract is identical
4. Schedule monthly re-imports as HIBP publishes new versions

Cost: 30 GB disk + ~50 MB RAM. Effort: 2-4 hours initial setup, 30 min/month maintenance. Outcome: complete privacy from external HIBP queries.

For an SMB's threat model this is probably overkill, the public HIBP API is acceptable. For a personal homelab as a portfolio piece demonstrating "I know how to harden a self-hosted credential stack," this is exactly the kind of thing an experienced practitioner would build and document.

## The summary table

| Component | Closed-source vendor | Open-source self-host | Notes |
|-----------|----------------------|----------------------|-------|
| Password vault HIBP check | All major vendors | KeePassXC, Vaultwarden (via BW API) | Free with all paid PWMs |
| AD policy enforcement | Specops PP, ManageEngine | Custom GPO + HIBP API | Entra Password Protection if on M365 |
| Email breach monitoring | HIBP Enterprise ($300+/yr) | HIBP free domain monitoring | Free for domain owners |
| Dark web monitoring | Flare, SOCRadar, CloudSEK | SpiderFoot, OnionScan, Ahmia | OSS requires setup but works |
| Stealer log monitoring | Flare, Breach Sense | None viable | Closed-source for now |
| Custom integration | n/a | radekg/hibp, IncogniPwn, ralscha/selfhost-hibp-passwords | All MIT/Apache licensed |
