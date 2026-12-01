# The 9 layers of credential management

Credential management spans nine distinct problem domains. Each layer has different actors, threat models, integration patterns, and product categories. This research treats them as separable so we can pick the best tool per layer, not force a single vendor to solve everything badly.

## L1: Workforce Password Manager

**Actor:** Human employees logging into SaaS apps and on-prem systems.

**Threat model:** Phishing, credential stuffing, weak/reused passwords, lost devices, malicious insiders.

**What it does:** Encrypted vault + autofill + secure sharing + leak detection + emergency access. The bedrock for any organization.

**Examples:** Bitwarden, 1Password, Keeper, Dashlane, Vaultwarden, Proton Pass, NordPass.

## L2: Secrets Management (API / Machine)

**Actor:** Applications, CI/CD pipelines, infrastructure code accessing APIs and other systems.

**Threat model:** Hardcoded secrets in repos, leaked .env files, long-lived API tokens, blast radius from credential leaks.

**What it does:** Programmatic secret retrieval, dynamic credential generation, automatic rotation, audit trail. Mostly invisible to humans.

**Examples:** HashiCorp Vault, Infisical, Doppler, Bitwarden Secrets Manager, Azure Key Vault, AWS Secrets Manager, Akeyless, Keeper Secrets Manager.

## L3: Identity Provider

**Actor:** Federated SSO across SaaS apps. The source of truth for "who is this user?"

**Threat model:** IdP compromise = total kingdom loss. Phishing-resistant MFA required. Conditional access by device/location/risk.

**What it does:** Authenticates users to all SaaS apps via SAML/OIDC. Holds the master account list. Owns MFA enforcement.

**Examples (ranked by editorial market adoption bias):**
1. **Microsoft Active Directory + Entra ID**: the de facto enterprise IdP for the past 25 years. ~80% of Fortune 1000 enterprises run AD; Entra Connect bridges on-prem AD to cloud Entra ID. Foundational, not optional, for Windows-centric organizations.
2. **Okta Workforce Identity**: the Gartner-Leader cloud-native alternative for SaaS-first shops.
3. **OneLogin (One Identity)**: acquired by One Identity 2021. Mid-range pricing; Gartner Leader 2020-2021.
4. **AWS IAM Identity Center**: free with AWS account; native for AWS-heavy shops.
5. **Google Cloud Identity / Workspace**: for Google Workspace customers; native passkey support.
6. **Self-hosted OSS**: Keycloak, Red Hat IdM (FreeIPA), Authentik, Authelia, Zitadel.

**Editorial note:** This report favors Microsoft Entra ID + AD as the default L3 because of its near-universal adoption in target enterprises (Quebec public sector, M365-licensed orgs, Microsoft-bundled compliance). Where AWS or GCP is the primary cloud, their native IdPs are the natural fit. OneLogin and Okta are strong cloud-native alternatives. See full comparison table.

## L4: Self-Service Password Reset (SSPR)

**Actor:** End users who forgot their AD/Entra password and don't want to call the help desk.

**Threat model:** Help desk social engineering (the #1 attack vector against Entra accounts in 2025-2026). Account takeover via SSPR verification bypass.

**What it does:** Lets users reset their own password via verified MFA challenge. Reduces help desk load. Replaces social engineering attack surface with cryptographic verification.

**Examples:** Entra Self-Service Password Reset, Specops uReset, ManageEngine ADSelfService Plus, PortalGuard, FastPass SSPR, Avatier.

## L5: One-Time Secret Sharing

**Actor:** Anyone needing to send a credential to someone who is NOT in their vault.

**Threat model:** Slack messages containing API keys (forever-indexed), email attachments with passwords (forwarded indefinitely), texts with reset codes (SMS interception).

**What it does:** Generates a self-destructing URL that delivers the secret once, then deletes itself. Often paired with end-to-end encryption so the server never sees the plaintext.

**Examples:** Yopass, OneTimeSecret, Cryptgeon, Hemmelig, PrivateBin, Bitwarden Send, 1Password Item Sharing, Keeper One-Time Share.

## L6: Certificate Lifecycle Management

**Actor:** Infrastructure and platform teams, Windows admins running an internal CA, and security teams accountable for outages and audits.

**Threat model:** Expired certificates that take down production, forgotten certificates nobody owns, and weak internal CAs abused for privilege escalation. Public TLS lifetimes are heading toward 47 days, so manual renewal stops being workable.

**What it does:** Discovers certificates, issues and renews them automatically (usually over ACME), deploys them to servers and load balancers, and tracks ownership. Some products are the CA itself, some only automate against other CAs, and commercial CLM suites manage certificates from any CA.

**Examples:**
1. **Let's Encrypt**: the free, ACME-native default for public HTTPS.
2. **cert-manager**: the standard automation layer for Kubernetes.
3. **smallstep step-ca** and **EJBCA Community Edition**: open-source private CAs, EJBCA as an AD CS replacement on Linux.
4. **Venafi (Next-Generation Trust Security)**, **Keyfactor Command**, **AppViewX AVX ONE**, **Sectigo Certificate Manager**: enterprise and mid-market CLM.
5. **CertKit**: flat-priced CLM for small and mid-sized Windows shops.

**Editorial note:** Inventory first. Under 300 users, Let's Encrypt or ZeroSSL, cert-manager and one internal CA usually cover it. Buy a CLM suite only when certificate count, audit demands or multiple CAs make spreadsheets and cron jobs the real risk, and check where the vendor hosts data under Law 25.

## Why split this way

A single vendor trying to do all 9 layers tends to do 1 well and 8 poorly. Picking best-of-breed per layer is harder to procure but easier to operate, easier to audit, and easier to replace one piece without ripping out the rest.

For an SMB at 5 users, the answer is "pick a vendor that's strong in L1+L5 and use Entra for L3+L4." For 30 users with growth, add a separate L2 tool for proper secrets management as developers come on board.

## L7: Privileged Access Management (PAM)

**Actor:** Admin accounts with elevated rights, domain admins, root, database superusers, cloud root, service accounts with privileged access.

**Threat model:** Lateral movement after initial compromise. Stolen admin credentials = company-killer event (ransomware crews target this first). Insider threat. Audit failure for SOX/PCI/HIPAA without privileged session recording.

**What it does:** Manages access TO privileged accounts (vault credentials, broker sessions, record activity). Provides just-in-time (JIT) elevation, session recording, password rotation, and break-glass workflows.

**Examples (ranked by editorial market position):**
1. **CyberArk PAM** (self-hosted or Privilege Cloud): 800-lb gorilla, used by ~90% of Fortune 100, deepest enterprise compliance audit posture.
2. **BeyondTrust PRA**: best for 3rd-party/vendor access scenarios.
3. **Delinea Secret Server** (PAM mode), best value mid-market pick at 30-50% less than CyberArk.
4. **Teleport**: modern open-source pick for engineering/DevOps teams (SSH, K8s, DB, app unified).
5. **Keeper PAM**: cloud-native pick for SMB/mid-market wanting modern UX.
6. **HashiCorp Boundary**: OSS zero-trust PAM for cloud-native orgs.
7. **StrongDM**: easiest to deploy modern PAM (proxy-based).
8. **One Identity Safeguard**: strong session recording (Balabit heritage), bundled with One Identity portfolio.

**Editorial note:** PAM is mandatory for any regulated industry (banks, healthcare, energy, defense). For non-regulated mid-market, Keeper PAM or Teleport offer modern alternatives at 1/10th the implementation effort of CyberArk.

## L8: Identity Governance & Administration (IGA)

**Actor:** HR onboarding/offboarding, access certifications, segregation of duties (SoD), audit committee.

**Threat model:** Toxic combinations of access (one person can submit + approve + pay = fraud risk). Over-privileged accounts accumulating access over years ("privilege creep"). SOX audit failure if you can't produce evidence of quarterly access reviews. Insider threat amplified by orphaned accounts after termination.

**What it does:** Manages the lifecycle of WHO has access to WHAT. Joiner-Mover-Leaver workflows. Quarterly access certifications. Birthright access provisioning. SoD policy enforcement. Audit trail for compliance.

**Examples (ranked by editorial market position):**
1. **SailPoint Identity Security Cloud**: industry-standard, used by majority of Fortune 100, strongest for SOX-grade certifications.
2. **Saviynt Enterprise Identity Cloud**: converged IGA+PAM with AI-driven access intelligence.
3. **Microsoft Entra ID Governance**: natural choice for M365 / Entra ID P2 shops; lifecycle workflows mature.
4. **Okta Identity Governance**: modern extension of Okta IdP; easier to deploy at mid-market.
5. **One Identity Manager**: mature EU-strong IGA with deep connector library.
6. **Omada Identity Cloud**: EU-based, strong GDPR posture.
7. **IBM Security Verify Governance**: for mainframe/RACF-heavy orgs.
8. **Oracle Identity Governance**: for Oracle stack shops.

**Editorial note:** IGA is what SOX and similar regulations actually require, quarterly access reviews with evidence trail. Microsoft Entra ID Governance is often the lowest-friction pick if you're already on M365 E5.

## L9: Customer Identity & Access Management (CIAM)

**Actor:** External users (customers, partners, citizens) signing up for your application, mobile app, or government service.

**Threat model:** Account takeover at scale (credential stuffing, password reuse from breaches). Synthetic identity fraud. GDPR consent management. Progressive profiling without dark-pattern complaints. Account creation bot abuse.

**What it does:** Authentication, registration, social login, MFA, passwordless, progressive profiling, consent management, all designed for external users (customers/citizens) at high scale.

**Examples (ranked by editorial market position):**
1. **Auth0 (now Okta)**: developer favorite. Excellent SDK + free tier. Often the default pick for new B2C/B2B apps.
2. **Okta Customer Identity Cloud**: enterprise scale CIAM, same engineering as Workforce.
3. **PingOne for Customers**: strong in regulated industries with DaVinci orchestration.
4. **Stytch (Twilio)**: passwordless-first modern CIAM for startups.
5. **Frontegg**: B2B SaaS-specific CIAM with multi-tenant + self-serve admin.
6. **Firebase Authentication** (Google), free at 50K MAU, mobile-first.
7. **Amazon Cognito**: AWS-native, free at 50K MAU.
8. **FusionAuth**: self-host or cloud, source-available license; best for data sovereignty requirements.
9. **ForgeRock** (now Ping), enterprise CIAM in financial services/government.

**Editorial note:** L9 ≠ L3. Workforce IdP (L3) and Customer IdP (L9) are fundamentally different problems, different threat models, different scale, different UX requirements. Many teams make the mistake of using Okta Workforce or Entra ID for customer-facing apps; this is increasingly an anti-pattern.
