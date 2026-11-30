# 🎯 Framework Alignment · CISSP, NIST, CIS, ISO 27001

How does this 9-layer framework map to the major security frameworks your auditor cares about? This appendix answers two questions:

1. **Is this framework consistent with established standards?** (Short answer: yes, it's a CISSP-aligned domain decomposition with NIST + ISO 27001 control-family overlay.)
2. **Can I use this framework for audit conversations?** (Yes, each layer maps to specific NIST CSF, ISO 27001 Annex A, and CIS Critical Security Controls.)

We use the **same six-hat architect approach** here that we use for individual products, different stakeholders read these frameworks differently.

> 💡 **Quick orientation:** CISSP is for human auditors and security pros. NIST CSF is the US federal reference. ISO 27001 Annex A is what your SOC 2 / ISO auditor checks. CIS Critical Security Controls are what your IT team actually implements. All four overlap heavily on credential security.

---

## The 9 layers mapped to major frameworks

| Layer | CISSP Domain | NIST CSF 2.0 | NIST SP 800-53 | ISO 27001:2022 Annex A | CIS Controls v8 |
|---|---|---|---|---|---|
| **L1 Workforce PWM** | Domain 5: IAM / Domain 3: Security Architecture | PR.AC-1, PR.AC-6, PR.AC-7 | IA-2, IA-5, AC-2 | A.5.16, A.5.17, A.8.5 | CIS 6.5, 5.2 |
| **L2 Secrets Mgmt** | Domain 3: Security Architecture / Domain 8: Software Security | PR.AC-1, PR.DS-2, PR.IP-3 | IA-5, SC-12, SC-13 | A.8.24, A.8.28 | CIS 16.11, 16.12 |
| **L3 Identity Provider** | Domain 5: IAM | PR.AC-1, PR.AC-6, PR.AC-7 | IA-2, IA-5, AC-14 | A.5.15, A.5.16, A.8.5 | CIS 6.7, 6.8 |
| **L4 SSPR** | Domain 5: IAM / Domain 1: Security and Risk Management | PR.AC-1, PR.AC-6 | IA-5(1), IA-5(7) | A.5.16, A.5.17 | CIS 5.1, 5.2 |
| **L5 One-Time Share** | Domain 2: Asset Security / Domain 3: Security Architecture | PR.DS-1, PR.DS-2 | SC-8, SC-12, MP-5 | A.5.13, A.5.14, A.8.10 | CIS 3.10, 13.6 |
| **L6 Certificate Lifecycle** | Domain 3: Security Architecture / Domain 4: Communication and Network Security | PR.AC-7, PR.DS-2, PR.PT-4 | SC-12, SC-17, SC-23 | A.8.24, A.8.20, A.8.21 | CIS 16.10, 12.6 |
| **L7 PAM** | Domain 5: IAM / Domain 7: Security Operations | PR.AC-1, PR.AC-4, DE.AE-3 | AC-2(7), AC-6, AC-17 | A.5.15, A.5.18, A.8.2 | CIS 5.4, 6.6, 6.8 |
| **L8 IGA** | Domain 5: IAM / Domain 6: Security Assessment and Testing | PR.AC-1, PR.AC-4, PR.AC-6, ID.GV-3 | AC-2, AC-3, AC-6, AU-6 | A.5.15, A.5.18, A.8.2, A.8.3 | CIS 5.3, 6.1, 6.2 |
| **L9 CIAM** | Domain 5: IAM / Domain 8: Software Security | PR.AC-1, PR.AC-7, PR.IP-2 | IA-8, IA-12, AC-14 | A.5.16, A.5.17, A.8.5 | CIS 16.4, 16.5 |

---

## Six-hat architect verdict on the framework itself

Different stakeholders read this framework very differently. Here's what each of them would say.

### 🛡️ The CISO: "Audit-defensible domain decomposition"

The 9-layer framework is a **CISSP Domain 5 (Identity and Access Management) decomposition** with adjacent touches into Domains 1, 2, 3, 7, and 8. CISSP itself doesn't enumerate these 9 sublayers, but Domain 5 covers identity lifecycle, authentication, authorization, and access management, which is exactly what L1-L9 break out into purchasable categories.

**Why this works for audit:** When asked "show me your credential security architecture" by a SOC 2 or ISO auditor, the 9-layer view gives a clean mapping from organizational risk → control category → vendor → product. You can defend each layer's presence (or absence) with specific control references.

**Caveat:** This framework is **a decomposition of the credential security market**, not a comprehensive security architecture. It does NOT cover endpoint security (EDR), network security (firewalls), data security (DLP, encryption at rest), or application security (SAST/DAST). A complete enterprise security architecture has roughly 25-30 such functional categories; credential security is 9 of them.

### 🏗️ The Cloud Architect: "Cloud-native deployment patterns map cleanly"

Each of the 9 layers has at least one cloud-native managed service option:

- L1 → Cloud-native PWMs (Bitwarden Cloud, 1Password, Keeper Cloud)
- L2 → AWS Secrets Manager / Azure Key Vault / GCP Secret Manager / HCP Vault
- L3 → Okta, Auth0, Entra ID Cloud, AWS IAM Identity Center
- L4 → Entra SSPR (cloud-native, bundled)
- L5 → Cloud-hosted secret-share products (Vaulted.fyi, 1Password Item Sharing)
- L6 → ACM, Google Trust Services, Sectigo CCM Cloud
- L7 → Privilege Cloud (CyberArk), Delinea Cloud, JumpCloud PAM
- L8 → Entra IDG, SailPoint Identity Security Cloud, Saviynt EIC
- L9 → Cognito, Firebase Auth, Auth0, Entra External ID

**Verdict:** The framework is **cloud-architecture-compatible**. Every layer can be deployed entirely in-cloud with managed services. The framework doesn't artificially favor self-hosted or on-prem architectures.

### 💻 The IT Director: "Maps to procurement categories and vendor RFPs"

For procurement purposes, **the 9 layers are 9 separate RFP categories**. You won't find a single RFP for "credential security", you'll have separate RFPs for password managers, secrets management, identity providers, etc.

The framework helps:
- Sequencing, typically L1 first, then L3, then L8/L7, then L2/L6 as the org matures
- Vendor consolidation, identifying when multiple layers can come from the same vendor
- Gap analysis, quickly identifying which layers you don't currently have a solution for

**Verdict:** This framework is **procurement-aligned**. Each layer is a real budget line in real organizations.

### ⚙️ The Infra / Platform Engineer: "Layers map to deployment topologies"

From a deployment-topology perspective:

- **L1, L4, L7** live in **user-facing infrastructure** (clients, browsers, MFA push)
- **L2, L6** live in **engineering infrastructure** (CI/CD, K8s, certificate trust stores)
- **L3, L8, L9** live in **identity-fabric infrastructure** (LDAP, SAML/OIDC, SCIM)
- **L5** is **inter-org infrastructure** (cross-boundary secret transfer)

Different layers integrate with different upstream systems: L1-L4 integrate with the workforce (HR, IT helpdesk), L2-L6 integrate with engineering (DevOps, SRE), L7 integrates with sysadmin (sudo, jump hosts), L8 integrates with HR (joiner/mover/leaver), L9 integrates with product engineering (customer-facing apps).

**Verdict:** The framework respects **real deployment boundaries**. It doesn't artificially merge layers that have different operational owners.

### 🚨 The SRE: "Failure modes are clearly bounded per layer"

When a layer fails, **the blast radius is bounded**:

- L1 down → individual workforce can't log into SaaS apps (degraded productivity)
- L2 down → applications can't fetch secrets (services degrade)
- L3 down → no one can authenticate to anything (organization-wide outage)
- L4 down → users can't reset passwords (helpdesk surge)
- L5 down → no one-time secret transfers (workaround: phone calls)
- L6 down → expired certs cause TLS failures (high-blast-radius cascading failure)
- L7 down → sysadmins can't access privileged systems (incident response degraded)
- L8 down → user provisioning/deprovisioning paused (compliance debt accumulates)
- L9 down → customers can't log in (revenue impact)

**Verdict:** The framework's **layers correspond to real failure isolation boundaries**. Each layer can fail independently, and the SRE practice for each layer is meaningfully different. This is a sign of a well-designed taxonomy.

### 👔 The Business Owner: "Connects to business outcomes and revenue"

From an owner perspective, layers connect to specific business outcomes:

- **L1 + L7** → audit findings reduction, breach risk reduction
- **L3 + L4** → workforce productivity (faster onboarding, fewer helpdesk tickets)
- **L2 + L6** → engineering velocity (cleaner CI/CD, fewer outages)
- **L5** → customer trust (secure ad-hoc communications)
- **L8** → compliance program maturity (auditable access)
- **L9** → customer revenue (signup conversion, churn, fraud reduction)

**Verdict:** The framework is **business-outcome-aligned**. Each layer can be justified to a non-technical owner with concrete business value.

---

## What this framework is NOT

Some honest scope limitations:

1. **Not a maturity model.** This doesn't tell you "buy L1 first, then L3, then L7." That depends on your organization. (For most SMBs, the order is L1 → L3 → L7 → L8. For most enterprises, the order is reversed: L8 → L7 → L1.)
2. **Not a control framework.** This is a market decomposition, not a list of controls. Use NIST CSF, ISO 27001, or CIS Controls for the actual control catalog.
3. **Not a comprehensive security architecture.** This is one slice (credential security). A complete architecture also needs EDR, DLP, SIEM, SOAR, WAF, vulnerability management, etc.
4. **Not vendor-neutral about market position.** The framework reflects the 2026 vendor market. If the market consolidates (e.g., if Microsoft launches a real PWM that displaces Bitwarden), the framework's emphasis would shift accordingly.

---

## When NOT to use this framework

- **For risk assessment**: use ISO 27005, NIST RMF, or FAIR instead.
- **For control catalog selection**: use NIST CSF or ISO 27001 Annex A directly.
- **For mature enterprise architecture**: use SABSA or TOGAF instead; this is too narrow.

## When this framework is the right tool

- **Vendor selection and budgeting**: when you need to know what to buy in each credential security category.
- **Gap analysis**: when you need to know which of the 9 layers you don't currently have.
- **Procurement RFPs**: when you need to write RFPs for specific credential security capabilities.
- **Audit conversations**: when you need to map purchased products to compliance frameworks for SOC 2, ISO 27001, or sector-specific audits.

This framework's strength is its **procurement and audit utility**. It's not a substitute for a security program, it's a tool inside one.
