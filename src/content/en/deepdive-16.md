# L8 · IGA threat model: Why governance is mandatory for compliance

If PAM (L7) is about WHO can access privileged accounts, IGA (L8) is about WHO can access WHAT, across all accounts, with policy enforcement, lifecycle management, and audit trail.

## What IGA actually does

**Lifecycle management.** When an employee joins, they get a defined set of birthright accesses based on role/department/location (Joiner). When they change roles, accesses are added/removed (Mover). When they leave, all accesses are revoked across all systems within hours (Leaver). Without IGA, this is manual, error-prone, and the source of "orphaned account" risk that auditors hate.

**Access certifications.** Quarterly (typically) review of who has access to what. Managers attest "yes, my team needs this access" or "remove it." SOX requires this. Without IGA, you're producing spreadsheets manually, for thousands of users across hundreds of systems.

**Separation of Duties (SoD) policy.** Prevents toxic combinations: the person who submits a payment shouldn't also approve it. The person who creates a vendor shouldn't also pay them. IGA enforces these policies at provisioning time and detects violations in periodic audits.

**Birthright provisioning.** New hires automatically receive access based on role/department, with policy-as-code rules. Reduces helpdesk tickets and accelerates onboarding.

## Threat model, what IGA defends against

**Privilege creep.** The single largest control gap in most organizations. Employees accumulate access over years, they get added to projects, change roles, work on initiatives, but accesses are rarely removed. After 5 years, employees often have 3-5x the access they actually need. IGA forces quarterly review and revocation.

**Orphaned accounts.** Former employees whose accounts weren't deprovisioned, vendor accounts that should have been suspended, service accounts whose owner left. Each is a credential-stuffing target. IGA continuously detects and remediates.

**Fraud via toxic combinations.** Without SoD enforcement, one person can fraudulently issue payments, manipulate financial records, or grant themselves additional access. IGA prevents the combinations from existing.

**Audit failure.** SOX, PCI-DSS, HIPAA, NIS2 all require evidence of regular access reviews. Auditors will request: "Show me the quarterly access certification for [system X] for [period Y]." Without IGA, this evidence is impossible to produce at scale.

## SOX certification, the most common driver

For publicly-traded companies, SOX compliance is the most common driver of IGA investment. SOX Section 404 requires:
- Documented controls over access to financial systems
- Evidence that these controls are operating effectively (typically via quarterly access reviews)
- Documentation of any deficiencies and remediation

A SOX auditor showing up and asking "show me your quarterly access certification for [SAP/Oracle/Workday]" should produce a clean PDF in minutes. IGA produces this. Spreadsheets do not.

## Modern IGA: AI-driven access intelligence

The traditional IGA model: humans review access lists quarterly. This is slow, error-prone, and produces "rubber-stamp" approvals (everyone clicks "approve all").

The modern (2024-2026) model: **AI-driven access intelligence** suggests recommendations based on peer-group analysis ("this user has access X, but 95% of users in their role/team don't, recommend removal"). Saviynt EIC, SailPoint Atlas, Microsoft Entra ID Governance, and others now have this capability. It dramatically improves the signal-to-noise ratio of access reviews.

## Buying considerations

- **Large enterprise needing SOX-grade certifications?** SailPoint is the safest bet, most mature, deepest auditor track record.
- **Already on M365 E5?** Microsoft Entra ID Governance is the lowest-friction pick, leverages your existing Entra investment.
- **Already on Okta Workforce?** Okta Identity Governance bundles cleanly.
- **EU sovereignty concerns?** Omada (Denmark) or One Identity Manager (still EU-strong).
- **Mainframe-heavy (banks, insurance)?** IBM Security Verify Governance has the deepest mainframe connector library.
- **Want converged IGA + PAM?** Saviynt EIC.

IGA implementations are 6-18 months minimum. Plan accordingly. The first quarter's certification is always painful; by year two it's routine.

## Why L8 ≠ L3

L3 (Identity Provider) handles authentication: "who is this user?" L8 (IGA) handles authorization governance: "what should this user have access to, and is that still appropriate?" Many organizations conflate the two, they think Entra ID or Okta replaces IGA. It doesn't. IGA is what answers the auditor's questions.
