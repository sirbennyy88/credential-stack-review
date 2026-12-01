# Methodology & sources

## Scope

This report covers **nine layers** of credential management:

| Layer | Scope | Examples |
|---|---|---|
| L1 | Workforce Password Manager | Bitwarden, 1Password, Keeper, Vaultwarden |
| L2 | Secrets Management (API/Machine) | HashiCorp Vault, Infisical, AWS Secrets Manager |
| L3 | Identity Provider (Workforce) | Microsoft Entra, Okta, Authentik, JumpCloud, Red Hat IdM |
| L4 | Self-Service Password Reset | Entra SSPR, Specops, ADSelfService Plus |
| L5 | One-Time Secret Sharing | PrivateBin, Bitwarden Send, Yopass |
| L6 | Certificate Lifecycle Management | Venafi, AppViewX, EJBCA, step-ca, cert-manager |
| L7 | Privileged Access Management (PAM) | CyberArk PAM, BeyondTrust PRA, Delinea, Teleport, Keeper PAM |
| L8 | Identity Governance & Administration (IGA) | SailPoint, Saviynt EIC, Entra ID Governance, Okta IGA |
| L9 | Customer Identity (CIAM) | Auth0, Stytch, Firebase Auth, Amazon Cognito, FusionAuth |

> 📝 **Why 9 layers and not more?** This framework intentionally stops at 9 layers. See the [GitHub README](https://github.com/sirbennyy88/credential-stack-review#why-9-layers-and-not-more) for the editorial reasoning on what's deferred (workload identity federation, AI agent identity, software supply chain identity).

## Data freshness

All product data was refreshed in November 2026. Pricing reflects vendor public pages at that point. Rating sources include Gartner Peer Insights (November 2026 snapshot) and G2 (November 2026 snapshot).

**Data verified 2026-11-30 via line-by-line sweep.**

### Currency

All CAD figures use a single rate: **1 USD = 1.4247 CAD** (Bank of Canada, 2026-11-27). Where a vendor publishes its own CAD list price (for example 1Password), the vendor figure is kept. CAD amounts are before GST and QST.

## Editor's scoring rubric

1-5 stars, composite subjective rating across:

- **Cost efficiency** at common organization sizes (Personal, 5-30u, 30-300u, 300-1000u, 1000+u)
- **Security posture**: compliance frameworks held, breach history, encryption model (zero-knowledge, KDF, key custody)
- **Quebec / Canadian data residency** awareness ([Law 25](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25), data sovereignty options)
- **Operational fit** for the size tier
- **Vendor stability** and roadmap signals
- **Source availability** (open source, source-available, proprietary)

A 5★ rating does not mean "best for everyone." It means "best fit for at least one common scenario, with clear differentiation."

## CISSP-aligned evaluation dimensions

In May 2026, this report introduced 10 evaluation dimensions aligned with CBK Domain 3 (Security Architecture) and Domain 5 (Identity and Access Management):

| Dimension | Why it matters |
|---|---|
| Zero-knowledge architecture | Server cannot decrypt user vault even if compromised |
| KDF algorithm & iterations | LastPass 2022 breach demonstrated the cost of weak KDF parameters |
| Post-quantum readiness | NIST PQC standards finalized 2024; "harvest now, decrypt later" is a real threat model |
| HSM key custody | FIPS 140-2/3 hardware-backed key custody for customer-managed encryption |
| Source availability | Open / source-available / proprietary, material for due diligence |
| Pentest cadence | Annual public report > biennial > private-only > never published |
| Bug bounty program | Mature security posture signal |
| Dynamic secrets (L2) | Generate credentials on-demand, scoped, time-limited |
| Session recording (PAM crossover) | Privileged session recording for shared admin accounts |
| PAM-capable | Marks products that meet Gartner PAM criteria vs. pure workforce PWM |

## Editorial independence

This research is editorially independent. No vendor sponsorship, no affiliate relationships, no kickbacks. Claude (Anthropic) assisted with research synthesis and report generation.

## Versions

- v1: Initial 6 products (May 18, 2026)
- v2: Expanded to 30 products (May 19, 2026)
- v3: Added layers L2 to L5 (May 20, 2026)
- v4: Tier limitations and free unlocks (May 21, 2026)
- v5: Compliance, breaches, DR/HA (May 22, 2026)
- v6: Editor scores, shortlist, compare view (May 23, 2026)
- v7: Specops Password Policy, HIBP/dark web fields, Entra licensing notes, content-driven architecture (May 24, 2026)
- v8: Vaultwarden enterprise framing (OIDC SSO since 1.35.0), 3rd-party HIBP/dark web integration deep dives, per-product visibility panel (May 24, 2026)
- v9: Sanitized for public publishing, L6 Certificate Lifecycle Management layer added, 22 new products, 10 CISSP-driven columns, 5-tier shortlists, Stripe/Linear theme with light/dark mode, bilingual structure (EN + FR placeholders), GitHub repo plumbing for community contributions (May 24, 2026)
- v19: Line-by-line data sweep (2026-11-30), single USD to CAD rate (1.4247), built-in browser and OS password managers, personal and family plans, 69 new products (207 total)

## Contributing

This report is open source on GitHub. Suggest a tool, report a correction, or submit a translation fix via the GitHub Issues template.

## Limitations and known biases

- The editor brings 15+ years of enterprise IT operations and security background. The scores skew toward operational defensibility and vendor accountability, a startup-pace reader may find the ratings conservative.
- Quebec / Canadian context is given more weight than US-specific concerns (FedRAMP, ITAR). US-context readers should re-weight accordingly.
- New products with fewer than ~100 G2 reviews are excluded unless they fill a specific niche. This creates a recency bias against legitimate new entrants.
- The 1-5 star scale flattens nuance. Always read the editor's reasoning before acting on a score alone.

## Vendor Coverage Audit

This audit shows how each major vendor's product portfolio maps to the 9-layer framework. ✅ = covered with a dedicated product, ⚠️ = partial / acquired / light coverage, ❌ = no product in this layer. Cell text shows the specific product name where applicable.

> 📊 **"Layers covered" column**: counts ✅ as 1.0 and ⚠️ as 0.5 (so 6 ✅ + 0 ⚠️ = 6; 1 ✅ + 1 ⚠️ = 1.5). Maximum possible is 9.
>
> 🏷️ **"Codes" column**: explicit layer codes the vendor covers (e.g., `L1, L3, L7` = covers Workforce PWM + IdP + PAM). An asterisk (`L7*`) marks partial coverage.

| Vendor | L1 PWM | L2 Secrets | L3 IdP | L4 SSPR | L5 1-Time | L6 CLM | L7 PAM | L8 IGA | L9 CIAM | Layers covered | Codes | Editorial verdict |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Microsoft** | ❌ *Edge browser only* | ✅ Azure Key Vault | ✅ Entra ID (P1/P2) | ✅ Entra SSPR (P1+) | ❌ | ✅ AD CS (on-prem) | ⚠️ Entra PIM (light) | ✅ Entra ID Governance | ✅ Entra External ID | **6** | L2, L3, L4, L6, L7*, L8, L9 | Most complete single-vendor option if on M365 E5. PAM (L7) is light vs CyberArk. Pair with Bitwarden (L1). |
| **CyberArk** | ✅ Workforce PWM | ✅ Conjur Enterprise / OSS | ✅ Workforce Identity | ❌ | ❌ | ✅ Venafi TLS Protect *(2024)* | ✅ PAM Self-Hosted + Privilege Cloud | ❌ | ❌ | **5** | L1, L2, L3, L6, L7 | Deepest credential infra portfolio. Built via acquisitions (Conjur 2017, Idaptive 2020, Venafi 2023). Pair with SailPoint (L8) + Auth0 (L9). |
| **Google** | ⚠️ Chrome Password Mgr | ✅ Secret Manager (GCP) | ✅ Cloud Identity / Workspace | ❌ | ❌ | ✅ Trust Services + ACM | ❌ | ❌ | ✅ Firebase Auth | **5** | L1*, L2, L3, L6, L9 | GCP-native stack. Free Firebase Auth at 50K MAU. |
| **Okta** | ❌ | ❌ | ✅ Okta Workforce Identity | ❌ | ❌ | ❌ | ✅ Okta Privileged Access | ✅ Okta Identity Governance | ✅ Customer Identity Cloud + Auth0 | **4** | L3, L7, L8, L9 | Workforce-and-customer identity stack vendor. Weak elsewhere. Pair with CyberArk (L7) + Bitwarden (L1). |
| **Keeper** | ✅ Personal · Business · Enterprise | ✅ Keeper Secrets Manager | ❌ | ❌ | ✅ One-Time Share (built-in) | ❌ | ✅ KeeperPAM | ❌ | ❌ | **4** | L1, L2, L5, L7 | Broadest stack of any PWM vendor. All zero-knowledge (FIPS 140-3). Best SMB/mid-market unified pick. |
| **One Identity** | ❌ | ❌ | ✅ OneLogin SSO | ✅ Password Manager / ADSelfService | ❌ | ❌ | ✅ Safeguard (Balabit) | ✅ Identity Manager | ❌ | **4** | L3, L4, L7, L8 | Unified IAM portfolio. EU-strong. Bundle-priced. |
| **AWS** | ❌ | ✅ Secrets Manager | ✅ IAM Identity Center *(free)* | ❌ | ❌ | ✅ ACM + ACM Private CA | ❌ | ❌ | ✅ Amazon Cognito | **4** | L2, L3, L6, L9 | AWS-native stack. Free 50K MAU Cognito. |
| **Bitwarden** | ✅ Free · Premium · Family · Teams · Enterprise | ✅ Secrets Manager *(GA 2024)* | ❌ | ❌ | ✅ Bitwarden Send | ❌ | ❌ | ❌ | ❌ | **3** | L1, L2, L5 | Open-source PWM leader (GPL). **Family $40/yr = best value pick** in this report. |
| **Devolutions** 🇨🇦 | ✅ Hub Business · Hub Personal · RDM | ✅ Hub Secrets (built-in) | ❌ | ❌ | ❌ | ❌ | ⚠️ RDM + PAM module | ❌ | ❌ | **3** | L1, L2, L7* | **Only Quebec-headquartered vendor in scope.** Lavaltrie, QC. Strong for [Law 25](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25) compliance. SOC 2 Type II + ISO 27001. |
| **JumpCloud** | ❌ | ❌ | ✅ Directory Platform | ✅ Password reset (built-in) | ❌ | ❌ | ✅ Just-In-Time Access | ❌ | ❌ | **3** | L3, L4, L7 | SMB-focused unified IAM. Less mature than dedicated tools at enterprise scale. |
| **HashiCorp** (IBM) | ❌ | ✅ Vault OSS + Enterprise | ❌ | ❌ | ❌ | ✅ Vault PKI engine | ✅ Boundary | ❌ | ❌ | **3** | L2, L6, L7 | OSS secrets + ZTNA stack. IBM acquired 2024. BSL 1.1 on Enterprise (not OSI-OSS). |
| **Saviynt** | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ Saviynt PAM | ✅ Saviynt EIC | ❌ | **2** | L7, L8 | Converged IGA+PAM. AI-driven access intelligence. |
| **Ping Identity** | ❌ | ❌ | ✅ PingOne SSO | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ PingOne for Customers + ForgeRock | **2** | L3, L9 | Strong in regulated industries. ForgeRock acquired 2023. |
| **1Password** | ✅ Personal · Families · Teams · Business | ⚠️ 1Password Developer *(bundled)* | ❌ | ❌ | ⚠️ Item Sharing *(built-in)* | ❌ | ❌ | ❌ | ❌ | **1.5** | L1, L2*, L5* | PWM-anchored. Strongest for households (Secret Key + zero-knowledge). |
| **Delinea** | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ Secret Server (PAM mode) + Secret Server Cloud | ❌ | ❌ | **1** | L7 | Pure PAM specialist. ~30-50% cheaper than CyberArk equivalent. |
| **SailPoint** | ❌ | ❌ | ❌ | ⚠️ Password Management *(add-on)* | ❌ | ❌ | ❌ | ✅ Identity Security Cloud (ISC) | ❌ | **1** | L4*, L8 | **The dominant IGA player.** If regulated (SOX/HIPAA/PCI), SailPoint is the safest bet. |
| **Red Hat** | ❌ | ❌ | ✅ Red Hat IdM (FreeIPA) / Keycloak | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | **1** | L3 | **L3 only.** No native PAM/IGA/CIAM. Pair with CyberArk + SailPoint + Auth0 for full stack. |
| **La Suite Numérique** 🇫🇷 *(reference only)* | ❌ | ❌ | ⚠️ ProConnect *(suite-scoped only)* | ❌ | ⚠️ France Transfert *(large file)* | ❌ | ❌ | ❌ | ❌ | **1** | L3*, L5* | **Not a credential product.** French government productivity suite (M365 alternative). Listed for sovereignty-context awareness. See [the sovereign-cloud section](#sovereign-cloud) below. |

### Key takeaways

1. **No single vendor covers all 9 layers.** The closest are **Microsoft (6 of 9 layers)** and **CyberArk and Google (5 of 9 layers each)**. Multi-vendor stacks are necessary in 2026.
2. **Red Hat = L3 only** (FreeIPA / Keycloak). No native PAM/IGA/CIAM. Typically paired with CyberArk + SailPoint + Auth0.
3. **Keeper has the broadest credential stack of any PWM vendor**. 4 layers (L1+L2+L5+L7) with zero-knowledge architecture throughout. Best fit for SMB/mid-market.
4. **CyberArk's 5-layer coverage** is the deepest among security-vendor portfolios. Built through strategic acquisitions.
5. **Microsoft is strongest if on M365 E5.** Six layers natively. Main gap is **L1**: Edge PWM is not enterprise-grade for cross-platform teams.
6. **The Quebec gap.** Only **Devolutions** is Quebec-headquartered in scope. Use the 🇨🇦 Quebec column preset to filter.
7. **Full open-source stack requires 5-6 vendors:** Vaultwarden (L1) + HashiCorp Vault OSS (L2) + Authentik (L3) + Specops free (L4) + PrivateBin (L5) + step-ca (L6) + Teleport CE (L7).


## Coverage gaps we are aware of

- **L4 SSPR**: This is the thinnest layer (7 products). It's an inherently small market, most organizations use Microsoft Entra SSPR (bundled) or ManageEngine ADSelfService Plus. We are confident in the coverage but acknowledge it could be expanded.
- **L7 PAM mainframe-specific products**: We do not cover BMC AMI Security or IBM Z PAM. These are mainframe-specific and outside the general-purpose PAM scope.
- **L8 IGA SMB tier**: Most IGA products are enterprise-only. SMB-friendly IGA tooling barely exists; we cover the closest (Microsoft Entra ID Governance, Okta IGA) but the category is mostly empty at the SMB end.
- **L9 CIAM identity proofing add-ons**: Specialized identity-proofing vendors (Onfido, Persona, Jumio) are adjacent to CIAM but not covered as standalone products. They typically integrate with the L9 platforms we cover.
- **Regional vendors**: Strong regional vendors (e.g., Atos Evidian in France, OpenIAM in Eastern Europe, Soffid in Spain) are not in current scope. Future revisions may add EU-specific coverage.

## 🍁 Quebec hosting vs. Canada hosting, the distinction most articles miss

When a vendor advertises "Canadian data center" or "Canada DC," this almost always means **Toronto** (Microsoft Azure Canada Central, Google Cloud northamerica-northeast2) or **Montreal/Calgary** (AWS ca-central-1 in Montreal, ca-west-1 in Calgary). For most [Law 25](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25) / PIPEDA compliance scenarios, this is fine, the data stays in Canada, contractual safeguards apply, and adequate-protection requirements are met.

But for **Quebec sovereignty** specifically, where the data must remain in Quebec AND the operations must be Quebec-controlled, the distinction matters. Here's the reality in May 2026:

| Hosting claim | What it really means | Quebec sovereignty fit |
|---|---|---|
| "US cloud, data crosses border" | Data leaves Canada | ❌ Requires PIA + DPA + cross-border safeguards |
| "Canadian data center" (Toronto) | Azure Canada Central / GCP northamerica-northeast2 in Toronto | ⚠️ Canada-resident but Ontario, not Quebec |
| "Canadian data center" (Montreal AWS) | AWS ca-central-1 in Montreal | ✅ Physically Quebec, but US-owned operator |
| "Canadian DC + Canadian vendor" | e.g., Bitwarden Self-Host on Azure Canada operated by you | ✅ Quebec-resident, you control the data plane |
| "Quebec-headquartered vendor" | **Devolutions only**, Lavaltrie QC | ✅✅ Maximum sovereignty: Quebec operations + Quebec-controlled |

**Practical implication for procurement officers:**
- If your CEO says "data must stay in Canada," any "Canadian DC" vendor qualifies. Bitwarden Cloud Canada Central (Toronto) works.
- If your CEO says "data must stay in Quebec," only AWS Montreal hosting or Devolutions qualifies among major password managers, and AWS Montreal still has the US-owned operator concern under the US Cloud Act.
- If your CEO says "vendor must be Quebec-controlled" (rare but happens in regulated Quebec public sector), **Devolutions is currently the only major option** at the password manager layer. For other layers (L2 secrets, L3 IdP), there are no Quebec-headquartered options, you must accept Canadian-resident with US-owned operators, or self-host.

**The honest editorial position:** For 99% of Quebec organizations, "Canadian-resident data with strong zero-knowledge encryption" is the right pragmatic answer. The vendor doesn't need to be Quebec-headquartered if the encryption model means the vendor can't read your data anyway. Reserve true Quebec-sovereign procurement for cases with explicit regulatory or political requirements.

<a name="sovereign-cloud"></a>

## 🏛️ The sovereign-cloud context: Microsoft 365, La Suite Numérique, and the Quebec procurement debate

This section is **adjacent to, not part of, the 9-layer credential framework.** Microsoft 365 and La Suite Numérique are productivity/Office suites, they are not credential management products. But the procurement debate around them affects which **L3 Identity Provider** a Quebec organization can practically choose (since IdPs are usually bundled with the productivity suite), so it is worth understanding for context.

### What La Suite Numérique actually is

La Suite Numérique is **the French government's open-source productivity stack**, launched by the [DINUM (Direction interministérielle du numérique)](https://www.numerique.gouv.fr/dinum/) and progressively co-developed with Germany's [ZenDiS](https://zendis.de/). Source code lives at [github.com/suitenumerique](https://github.com/suitenumerique).

It currently includes:
- **Docs**: collaborative document editor (Apache 2.0, alternative to Google Docs / Word Online)
- **Visio**: videoconferencing (alternative to Teams / Zoom)
- **Tchap**: secure chat (Matrix-protocol-based, alternative to Teams chat / Slack)
- **Messagerie**: email
- **Grist**: collaborative spreadsheet / database
- **France Transfert**: one-time large-file sharing
- **ProConnect**: unified authentication for accessing the suite

As of 2026, **500,000+ French public servants use it monthly** across 15+ ministries. The German government joined the initiative in 2025 and contributes to Docs and other components. It is **genuinely open-source** (MIT / Apache 2.0 per component), the code is on GitHub, anyone can fork it, anyone can self-host it.

### Is Quebec considering switching to La Suite Numérique?

**The honest answer in May 2026: not formally, but the conversation is real and accelerating.**

What's actually happening:

1. **Quebec public sector is heavily dependent on Microsoft 365.** Santé Québec alone signed a [$270M Microsoft 365 contract through 2028](https://www.lapresse.ca/actualites/2025-06-17/contrats-de-310-millions-sans-appel-d-offres/sante-quebec-confie-ses-donnees-a-microsoft.php) (and an additional ~$40M for related infrastructure), awarded **without public tender**, per La Presse's June 2025 reporting. This included Microsoft 365 licenses, Teams, SharePoint, Exchange, and supporting cloud services.

2. **Civil society and unions are pushing back.** A June 2025 declaration on digital sovereignty, signed by the [Ligue des droits et libertés](https://liguedesdroits.ca/souverainete-numerique-quebec-reprenons-le-controle-de-nos-donnees/), FACiL (the Quebec free-software association), the SFPQ (Syndicat de la fonction publique et parapublique du Québec), and the SPGQ (Syndicat de professionnelles et professionnels du gouvernement du Québec), explicitly demands that the Quebec government produce a serious digital sovereignty strategy and reduce dependence on American hyperscalers. The declaration cites the US **Patriot Act (2001)** and **CLOUD Act (2018)** as legal mechanisms that allow the US government to compel disclosure of data held by US companies, regardless of where that data is physically hosted.

3. **The Dossier santé numérique (DSN) crisis brought this to a head.** In April 2026, then-Minister of Cybersecurity and Digital **Gilles Bélanger** publicly stated the DSN, which uses American vendor **Epic Systems** for health-record management, was heading toward "obvious derailment" with respect to data sovereignty. Premier **Christine Fréchette** removed him from cabinet days later in her ministerial reshuffle; Bélanger resigned from the Coalition Avenir Québec party "for principles and values" and now sits as an independent MNA. The portfolio passed to **France-Élaine Duranceau** on April 21, 2026, who immediately gave the green light to launch DSN pilot projects on May 9, 2026, with Santé Québec stating that data would be hosted in Montreal and Toronto. ([Le Devoir, April 23, 2026](https://www.ledevoir.com/politique/quebec/974516/frechette-reclame-garanties-dsn-sante-quebec-assure-etre-prete-9-mai); [Radio-Canada, May 4, 2026](https://ici.radio-canada.ca/nouvelle/2251226/dossier-sante-numerique-frechette-approuve-projets-pilotes))

4. **The Quebec ministry's stated direction is the "nuage gouvernemental québécois" (Quebec government cloud)**, a sovereign infrastructure that the Ministère de la Cybersécurité et du Numérique is building, with the goal of hosting the majority of Santé Québec's informational assets there over time. This is **not** La Suite Numérique, it is a Quebec-built sovereign infrastructure layer.

5. **La Suite Numérique itself is technically available** (the code is open-source, anyone can deploy it on Quebec infrastructure), but **no formal Quebec government adoption has been publicly announced** as of May 2026. The Barreau du Québec, civil-society organizations, and free-software advocates have all referenced La Suite as a credible reference point in the sovereignty debate, but no procurement decision has been made.

### What this means for procurement officers in Quebec

If your CEO or board asks "should we follow Quebec down the La Suite Numérique path?", the honest answer in May 2026 is:

- **Quebec itself has NOT made that move yet.** They are building their own "nuage gouvernemental québécois" infrastructure, not adopting La Suite directly.
- **La Suite Numérique is real, open-source, and growing**, but designed for and operated by French public administration. Private-sector and non-French-government adoption is technically possible (it's open-source) but operationally unsupported.
- **The credible Quebec sovereign-stack alternatives at the credential layer** remain: Devolutions (Quebec-headquartered for L1 + L7), self-host Bitwarden on Azure Canada or AWS ca-central-1 in Montreal (Quebec-resident with US-owned operator), or wait for the "nuage gouvernemental québécois" to mature for public-sector workloads.
- **If you want to evaluate La Suite Numérique components today**: Docs ([github.com/suitenumerique/docs](https://github.com/suitenumerique/docs)), Tchap, and Visio are all installable on your own infrastructure. Treat it as a pilot/exploration, not a production-ready M365 replacement for non-French-government use.

### Why we mention this in a credential management report

Because **the choice of L3 Identity Provider is increasingly bundled with the productivity suite choice.** If a Quebec organization migrates off Microsoft 365 to La Suite Numérique (or to LibreOffice + Nextcloud + Authentik, or to any other sovereign stack), the **L3 IdP also changes**, usually from Entra ID to Authentik, Keycloak, or ProConnect. This affects which L4 SSPR product is available, which L7 PAM integration paths are practical, and which L8 IGA products can connect.

The credential stack does not exist in isolation. The productivity-suite-and-cloud-residency debate sets the boundary conditions for the credential-stack choices.

### Sources for this section

- [La Presse: Santé Québec confie ses données à Microsoft (June 17, 2025)](https://www.lapresse.ca/actualites/2025-06-17/contrats-de-310-millions-sans-appel-d-offres/sante-quebec-confie-ses-donnees-a-microsoft.php)
- [Ligue des droits et libertés: Déclaration sur la souveraineté numérique (June 2025)](https://liguedesdroits.ca/souverainete-numerique-quebec-reprenons-le-controle-de-nos-donnees/)
- [FACiL: Au-delà des vœux pieux : il y a urgence d'agir pour notre souveraineté numérique (April 11, 2026)](https://facil.qc.ca/)
- [Barreau du Québec: Maître chez nous, y compris dans la gestion de nos données (January 2026)](https://www.barreau.qc.ca/en/new/views-profession/souverainete-numerique-gestion-donnees/)
- [Le Devoir: Fréchette réclame des garanties sur le Dossier santé numérique (April 23, 2026)](https://www.ledevoir.com/politique/quebec/974516/frechette-reclame-garanties-dsn-sante-quebec-assure-etre-prete-9-mai)
- [La Suite Numérique: GitHub organization (source code)](https://github.com/suitenumerique)
- [DINUM (France): Direction interministérielle du numérique](https://www.numerique.gouv.fr/dinum/)

## What we exclude from the framework

- **MDM / EMM tools** (Intune, Jamf, Kandji), device management, not credential management
- **EDR / antivirus**: endpoint security, not credential security
- **Network access (ZTNA) products**: except where they have explicit PAM features (e.g., Boundary, Teleport)
- **SOAR / SIEM**: security operations, not credential management
- **Email gateways**: phishing defense is upstream of credential security
