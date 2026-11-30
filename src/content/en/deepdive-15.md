# L7 · PAM threat model: Why privileged access is the most-targeted asset

Privileged accounts are the attacker's prize. Domain Admin, root, AWS root, database superuser, vSphere Administrator, if any of these are compromised, the attacker controls the kingdom. PAM exists because regular IAM is insufficient for these accounts.

## What PAM actually does

PAM has three distinct functions that are often conflated:

1. **Vault**: store privileged credentials encrypted, rotate them automatically, require approval to retrieve.
2. **Broker / proxy**: instead of giving the admin the password, the PAM tool authenticates ON BEHALF OF the admin to the target system (SSH, RDP, database). The admin never sees the credential.
3. **Session monitoring**: record every keystroke, screen capture, and command issued during a privileged session. Required for audit (PCI-DSS, SOX, HIPAA).

A "full" PAM tool does all three. Many products specialize in one or two.

## Threat model, what PAM defends against

**Lateral movement after initial compromise.** The single most common ransomware pattern in 2025-2026: attacker phishes a regular user, finds local-admin credentials on the workstation, dumps Active Directory hashes from memory (using Mimikatz or similar), and laterally escalates to Domain Admin within hours. PAM defends this by ensuring privileged credentials are never persistently stored on endpoints, they are checked out from the vault for a short window with full audit trail.

**Insider threat.** A disgruntled employee with admin access can do enormous damage. PAM session recording provides the forensic evidence to detect, attribute, and prosecute.

**Audit failure.** SOX, PCI-DSS, HIPAA, NERC-CIP, and NIS2 all require evidence of privileged access controls. Without PAM, this evidence is impossible to produce at scale.

**Service account compromise.** Service accounts (DB users, API keys for backups, scheduled task accounts) historically had static passwords stored in scripts. PAM rotates these regularly and brokers access on demand.

## What PAM does NOT defend against

- **First-stage phishing.** PAM is downstream, by the time PAM matters, the attacker is already on a workstation.
- **Supply-chain attacks.** If your CI/CD pipeline is compromised (SolarWinds-style), no amount of PAM helps.
- **Misconfigured cloud IAM.** PAM doesn't help if your AWS account has IAM policies allowing `*:*` on production.

## Just-in-time (JIT) access, the 2025-2026 evolution

The classic PAM model: vault all privileged credentials, check them out when needed, log everything. This still works, but has friction: admins wait for approval, sessions feel sluggish.

The modern (JIT) model: **no standing privileged access at all.** Admins are granted privileged access only at the moment they need it, for a bounded window (30 minutes typical), with approval workflow. After expiry, access is automatically revoked. This dramatically reduces the attack surface, there's nothing for an attacker to steal from a workstation, because the user has no standing privileges to steal.

CyberArk, Saviynt, Microsoft Entra Privileged Identity Management, and Okta Privileged Access all support JIT now. It's the recommended pattern for new deployments.

## Session recording, required, often overlooked

Every privileged session, RDP, SSH, database, should be recorded. This serves two purposes:
- **Detection:** UEBA tools can analyze session recordings to detect anomalous behavior (admin running unusual commands).
- **Forensics:** After an incident, you can replay sessions to determine exactly what the attacker did.

CyberArk, BeyondTrust, Delinea, One Identity Safeguard (Balabit DNA), and Teleport all have mature session recording. Lighter PAM tools (StrongDM, Keeper PAM, JumpCloud PAM) have basic session metadata recording but not full DVR-style replay.

## Buying considerations

- **Regulated industry?** CyberArk is the default. SailPoint + CyberArk is the canonical large-enterprise stack.
- **Engineering team focus?** Teleport (OSS or Enterprise): SSH, K8s, DB, app access unified.
- **SMB or mid-market?** Keeper PAM or Delinea Secret Server (Cloud), modern UX, faster deployment.
- **Already on Okta Workforce?** Okta Privileged Access bundles cleanly.
- **HashiCorp shop?** Boundary OSS or HCP.

PAM is a journey, not a project. Plan for 6-12 months minimum from vendor selection to full production for any enterprise PAM. Start with a pilot: vault Domain Admin, then expand outward.
