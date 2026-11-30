# credential-stack-review

> An opinionated 2026 reference across nine layers of credential security, from workforce password managers to certificate lifecycle management.

Live site: **[research.peries.ca/pwm](https://research.peries.ca/pwm)**

## What this is

This repository hosts a comparative analysis of 166 credential management products across nine layers:

- **L1**: Workforce Password Manager (Bitwarden, 1Password, Keeper, Vaultwarden, etc.)
- **L2**: Secrets Management / API & Machine Identity (Vault, Infisical, AWS Secrets Manager, etc.)
- **L3**: Identity Provider (Microsoft Entra, Okta, Authentik, JumpCloud, etc.)
- **L4**: Self-Service Password Reset (Entra SSPR, Specops, ADSelfService Plus, etc.)
- **L5**: One-Time Secret Sharing (PrivateBin, Bitwarden Send, Yopass, etc.)
- **L6**: Certificate Lifecycle Management (Venafi, AppViewX, EJBCA, step-ca, cert-manager, etc.)
- **L7**: Privileged Access Management (CyberArk, Delinea, Teleport, StrongDM, etc.)
- **L8**: Identity Governance and Administration (SailPoint, Saviynt, Entra ID Governance, etc.)
- **L9**: Customer Identity and Access Management (Auth0, Cognito, FusionAuth, Descope, etc.)

Each product is evaluated against 60+ dimensions including pricing, compliance, breach history, deployment model, security architecture (zero-knowledge, KDF, post-quantum readiness, HSM custody), and operational posture (pentest cadence, bug bounty, dynamic secrets, session recording).

The output is a single-page interactive HTML report with filters, comparison view, and full markdown deep dives.

## Quick start

```bash
# Install build dependency
pip install markdown

# Build the site
cd src/
python3 build.py

# Output appears in dist/
open ../dist/index.html
```

The build produces three files:

- `dist/pwm.en.html`, English standalone single-file build
- `dist/pwm.fr.html`, French standalone single-file build (currently uses EN content with FR UI strings; full translation pending)
- `dist/index.html`, Landing redirect that picks language by browser preference

## Repository structure

```
src/
├── content/
│   ├── en/                # English markdown content (intro, layers, methodology, 16 deep dives)
│   └── fr/                # French markdown content (placeholder, see README)
├── i18n/
│   ├── en.json            # English UI strings (178 keys)
│   └── fr.json            # French UI strings (178 keys, Quebec French)
├── data.js                # 166 product definitions
├── enrich.js              # Per-product enrichment + shortlist + stack bundles
├── app.js                 # Rendering and interactivity (vanilla JS, no framework)
├── index.html             # Page structure and CSS (Stripe/Linear style, light + dark)
└── build.py               # Markdown + JSON → single-page HTML pipeline

.github/
├── ISSUE_TEMPLATE/        # Tool suggestion, correction, translation fix, bug report
└── workflows/             # CI build + Cloudflare Pages deploy

docs/                      # (reserved for future expanded docs)
```

## Contributing

### Suggest a tool, correction, or translation

The most useful way to contribute: file an issue with one of the four templates.

- **[Suggest a tool](https://github.com/sirbennyy88/credential-stack-review/issues/new?template=tool-suggestion.md)**: a product missing from the review
- **[Report a correction](https://github.com/sirbennyy88/credential-stack-review/issues/new?template=tool-correction.md)**: pricing changed, breach disclosed, vendor renamed, fact wrong
- **[Submit a translation fix](https://github.com/sirbennyy88/credential-stack-review/issues/new?template=translation-fix.md)**: Quebec French improvements welcome
- **[Report a bug](https://github.com/sirbennyy88/credential-stack-review/issues/new?template=bug-report.md)**: site issue or rendering problem

### Pull requests

Pull requests welcome for:

- New product additions (with `enrich.js` entry and the standard data fields)
- Corrections to existing product data
- Improvements to the build pipeline
- French translation of markdown content in `src/content/fr/`
- Improvements to French UI strings in `src/i18n/fr.json`

See [`CONTRIBUTING.md`](CONTRIBUTING.md) for guidelines.

## Editorial independence

This research is **editorially independent**. No vendor sponsorship, no affiliate relationships, no kickbacks. Scores reflect the editor's subjective composite rating across cost efficiency, security posture, operational fit, and vendor stability. Disagreement is expected and healthy, the goal is to surface the dimensions worth thinking about, not to dictate choices.

## Licensing

- **Code** (HTML, JS, CSS, Python build scripts): **MIT**: see [`LICENSE`](LICENSE)
- **Content & Data** (markdown files, product evaluations, editorial reasoning): **CC BY-NC-SA 4.0**: see [`CONTENT-LICENSE`](CONTENT-LICENSE)

The dual-license design means: the build pipeline and rendering code are freely reusable in any project. The editorial content and product evaluations are share-alike with attribution and non-commercial use only.

## Version history

- **v19** (November 2026): Line-by-line data sweep (2026-11-30), single FX rate (1 USD = 1.4247 CAD, Bank of Canada 2026-11-27), built-in browser/OS password managers with warnings, personal and family plans, 28 new products (166 total).
- **v9** (May 2026): Sanitized for public publishing, L6 Certificate Lifecycle Management layer, 22 new products (97 total), 10 CISSP-driven evaluation dimensions, Stripe/Linear theme with light/dark mode, bilingual structure (EN + FR placeholders), GitHub repo plumbing.
- **v8** (May 2026): Vaultwarden enterprise framing, HIBP/dark web 3rd-party integration deep dives.
- **v7** (May 2026): Specops Password Policy, content-driven architecture.
- **v6** (May 2026): Editor scores, shortlist, compare view.
- **v5** (May 2026): Compliance, breaches, DR/HA.
- **v4** (May 2026): Tier limitations and free unlock paths.
- **v3** (May 2026): Added layers L2 to L5.
- **v2** (May 2026): Expanded to 30 products.
- **v1** (May 2026): Initial 6 products.

---

## Why 9 layers and not more?

This framework intentionally stops at 9 layers (L1 through L9). Several plausible "L10" candidates were considered and deferred for the following editorial reasons:

### L10 candidate: Workload Identity Federation (deferred)

Workload identity federation refers to systems like **SPIFFE/SPIRE**, **AWS IAM Roles for Service Accounts (IRSA)**, **Azure Workload Identity**, and **GCP Workload Identity Federation**. These manage credentials for non-human workloads (containers, pods, functions) so applications don't store long-lived secrets.

**Why deferred:**
- Heavy overlap with **L2 (Secrets Management)**. In practice, SPIFFE/SPIRE consumers also use HashiCorp Vault or CyberArk Conjur for the actual secret storage. Workload identity federation is a *layer on top of* L2 rather than a distinct buyer category.
- The vendor market is still consolidating. SPIFFE/SPIRE is OSS-only with no commercial leader. Cloud-native federation is bundled into each cloud (AWS/Azure/GCP) rather than sold as standalone products.

**Will it become L10 in a future revision?** Possibly. If SPIFFE/SPIRE develops a commercial leader, or if a unified "workload identity broker" market emerges, we'll add it.

### L10 candidate: AI Agent Identity (deferred)

AI agent identity refers to managing credentials for AI agents that act on behalf of humans, agents that book travel, write code, manage calendars, or execute trades. As of May 2026, the AI agent identity market is research-stage:

- Academic work exists (e.g., "A Novel Zero-Trust Identity Framework for Agentic AI", arxiv.org/pdf/2505.19301)
- Standards are emerging (Decentralized Identifiers / DIDs, Verifiable Credentials / VCs)
- Production vendor offerings are early. No clear market leader.

**Why deferred:** We don't want to introduce a layer that lacks production-grade vendor products to evaluate. Adding L10 now would be aspirational rather than practical.

### L10 candidate: Software Supply Chain Identity (out of scope)

Software supply chain identity covers **SBOM** (Software Bill of Materials), **Sigstore**, **in-toto**, **Chainguard**, and **JFrog Xray**. These ensure that the software you ship is what you think it is, signing artifacts, attestations, supply-chain provenance.

**Why out of scope:**
- Different domain. Supply chain integrity ≠ credential management. The threat model is "attacker modified the binary before deployment," not "attacker stole a credential."
- Different buyer. The supply-chain-security buyer is application security / DevSecOps, not the credential security team.

Coverage of this category would warrant a separate report.

### The framework's strength is its definitive feel

Adding more layers dilutes the editorial signal. "9 layers" is a memorable, complete-feeling framework. "11 layers, with two emerging" loses that clarity. Better to be definitive about what's covered and explicit about what's deferred.

If you have feedback on this, particularly if you're building or buying in any of these deferred categories, please [open a GitHub issue](https://github.com/sirbennyy88/credential-stack-review/issues/new).
