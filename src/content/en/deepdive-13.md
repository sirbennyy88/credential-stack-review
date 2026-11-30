# The PAM crossover

In 2026, the line between "workforce password manager" and "privileged access management" has blurred. Five products sit on the crossover boundary, and the choice depends on what problem you're actually trying to solve.

## The five PAM-capable products in this review

| Product | PAM positioning | Best fit |
|---|---|---|
| **CyberArk PAS** | Pure PAM Leader (Gartner MQ 7× consecutive) | Large enterprise (1000+ users), regulated industries, hybrid AD/cloud |
| **BeyondTrust Password Safe** | PAM Leader, highest in Execution (Gartner MQ 2025) | Mid-to-large with RPAM and JIT focus |
| **Delinea Secret Server** | PAM Leader, "Iris AI" differentiator (Gartner MQ 2025) | Mid-market wanting modern UX with PAM depth |
| **KeeperPAM** | Newer entrant, recognized 2025 Gartner MQ for PAM | Mid-market (300-1000 users) wanting unified vault + PAM |
| **Bravura Pass + Privilege** | Canadian IGA-flavored, hybrid AD/Entra | Quebec/Canadian regulated enterprise |

The traditional PAM trio (CyberArk, BeyondTrust, Delinea) all carry Gartner Leader status in the October 2025 PAM MQ. Each emphasizes a different axis: CyberArk goes furthest in Completeness of Vision; BeyondTrust holds the highest position in Ability to Execute; Delinea brings differentiated AI-assisted workflows.

## When you actually need PAM vs. when you need PWM with PAM features

Not every organization needs full PAM. The honest test:

**You need full PAM if:**
- You have shared administrative credentials (root, domain admin, root@RDP) that more than one human uses
- You need session recording for compliance (SOX, HIPAA, PCI-DSS) or insurance requirements
- You have third-party contractors or MSPs accessing privileged systems
- You're under regulatory pressure to demonstrate just-in-time elevation (rather than standing admin rights)

**You don't need full PAM if:**
- All admin access is to SaaS apps with native identity (Entra ID, Okta, Google Workspace)
- You don't have shared credentials, every admin has their own named account
- Session recording isn't a compliance requirement
- You're under 30 users

For the second category, a strong workforce PWM (Bitwarden Enterprise, 1Password Business, Keeper Business) with separated admin vaults often delivers 80% of the value at 20% of the cost.

## The KeeperPAM repositioning

The most interesting move in 2025-2026 is KeeperPAM's entrance into the Gartner PAM MQ. Keeper has long been a top-tier workforce PWM. The PAM tier adds:

- Zero-trust network access (ZTNA) for privileged sessions
- Remote browser isolation for risky web admin
- Privileged session recording
- Endpoint privilege management (EPM), removing admin rights from end users

The pitch: **one vendor for vault + PAM** instead of bolting CyberArk on top of Bitwarden/1Password. This is genuinely attractive at mid-market scale (300-1000 users) where running two separate platforms is operationally expensive.

The catch: KeeperPAM is newer than CyberArk's PAS by 15+ years. The product is real but the operational ecosystem (audit firm familiarity, MSP support, integration libraries) is younger. For regulated enterprises, that maturity gap matters.

## The Teleport alternative for engineering-led organizations

Teleport doesn't appear in Gartner's PAM MQ, it predates and sits outside the traditional category. But for organizations whose privileged systems are SSH-accessible servers, Kubernetes clusters, and databases (rather than Windows admin consoles), Teleport offers a modern access pattern:

- Certificate-based auth (no shared credentials)
- Built-in session recording
- Native K8s/SSH/Postgres protocols
- Apache 2.0 Community Edition, actual open source

The mental model is different. Traditional PAM puts a proxy in front of shared admin accounts and records what happens through the proxy. Teleport replaces the credentials themselves with short-lived certificates issued at access time, then records the session.

For engineering-heavy organizations, this is the more natural fit. For Windows-heavy enterprises with shared service accounts and AD admin groups, traditional PAM remains the right answer.

## The Canadian angle

Bravura Pass deserves separate consideration for Canadian / Quebec contexts. Calgary-based, with strong hybrid AD/Entra positioning and full IGA-flavored capabilities (Bravura Pass + Privilege + Identity), it solves the same problem as CyberArk + SailPoint at significantly lower license cost.

The tradeoff: implementation timelines and operational maturity. CyberArk is the safe choice that no auditor questions. Bravura is the defensible choice that requires more vendor-side engagement during deployment.

For Quebec procurement-sensitive shops where Canadian vendor signals matter, Bravura merits real evaluation. For US-Fortune-500-style risk profiles, CyberArk remains the default.

## The bottom line

For most readers of this report:

- **Under 30 users**: Skip dedicated PAM. Use Bitwarden Enterprise or 1Password Business with strong vault hygiene and separated admin accounts.
- **30-300 users**: KeeperPAM or Delinea if you need session recording and JIT. Otherwise, vault-only with disciplined admin separation.
- **300-1000 users**: KeeperPAM (unified) vs. BeyondTrust (depth) is the real decision. Teleport if engineering-heavy.
- **1000+ users, regulated**: CyberArk PAS remains the auditor-friendly default. Bravura if Canadian sovereignty matters.

The "best PAM" is the one whose mental model matches how your organization actually grants privileged access, not the one furthest right on the Gartner quadrant.
