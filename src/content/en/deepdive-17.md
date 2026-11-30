# L9 · CIAM threat model: Customer identity is a different problem than workforce identity

CIAM (Customer Identity & Access Management) is not just "Workforce IdP for customers." The problem is fundamentally different, and treating it the same way is the single most common architectural mistake in 2024-2026.

## Workforce vs Customer, same words, different problems

| Dimension | Workforce (L3) | Customer (L9) |
|---|---|---|
| Number of users | 100-100K | 100K-100M |
| Signup model | HR onboards them | They sign themselves up |
| MFA enforcement | Mandatory by policy | Optional (UX-driven) |
| Lifecycle | HR system of record | Customer churn / dormancy |
| Recovery | Helpdesk-driven | Self-service required at scale |
| Compliance | SOX, internal policy | GDPR, CCPA, COPPA, consent |
| UX expectation | "It's required for work" | "Make it easy or I'll leave" |
| Threat model | Insider, lateral movement | Account takeover at scale, fraud |

A workforce IdP optimized for employee security will fail at customer-facing scale. Conversely, a CIAM optimized for low-friction signup is wrong for employees.

## Threat model, what CIAM defends against

**Credential stuffing at scale.** When a major site is breached (or an old breach is recirculated), attackers feed those millions of email+password pairs into other sites' login forms. ~1-3% typically work due to password reuse. CIAM defends with rate limiting, bot detection, breached password detection, and CAPTCHA challenges.

**Account takeover (ATO).** The financial damage from a single successful customer account takeover can be thousands of dollars (drained loyalty points, fraudulent purchases, fake reviews). CIAM with risk-based authentication detects anomalous login patterns (new device, new geography, unusual time) and steps up to MFA.

**Synthetic identity fraud.** Attackers create accounts using stolen but valid identity components (real SSN + fake name + new email). CIAM with identity proofing detects these via behavioral analysis at signup.

**Bot abuse.** Bots try to create thousands of fake accounts for various purposes (gift card abuse, review manipulation, ticket scalping). CIAM with proof-of-work, CAPTCHA, and behavioral analysis detects and blocks.

**Consent and regulatory compliance.** GDPR, CCPA, COPPA (children's privacy), and similar laws require consent management, data export, account deletion, and audit trails. CIAM manages this lifecycle.

## What's new in 2025-2026

**Passkeys are taking over.** Apple, Google, Microsoft, GitHub, PayPal, Amazon all support passkeys. CIAM platforms have made passkey support the default. Customer adoption: ~15-25% on consumer sites in 2026, up from <5% in 2023. Passkeys eliminate the entire ATO threat for customers who use them.

**Magic links and SMS OTP as primary auth.** Many modern CIAM platforms (Stytch, Frontegg, Auth0) now ship "passwordless by default", users authenticate via emailed magic link or SMS OTP, never set a password. This eliminates password reuse risk entirely.

**Progressive profiling.** Instead of asking 20 questions at signup (which causes 60-80% abandon rate), CIAM asks 2-3 at signup and collects more over time as users interact with the product. Lift in conversion is typically 30-50%.

**Customer Data Platform integration.** CIAM increasingly integrates with CDPs (Segment, mParticle, etc.) and marketing automation to provide a single customer view across identity, purchase history, and marketing engagement.

## Buying considerations

- **B2C app for consumers?** Auth0 is the developer default. Stytch is the modern passwordless alternative. Firebase Auth is free at 50K MAU.
- **B2B SaaS with multi-tenant requirements?** Frontegg or Auth0 with Organizations. Both have multi-tenant + self-serve admin.
- **High-regulation industry (banking, healthcare)?** PingOne for Customers or Okta Customer Identity. Both have strong compliance posture.
- **AWS-native shop?** Amazon Cognito, free 50K MAU, native integration.
- **Data sovereignty requirements (Quebec, EU)?** FusionAuth self-hosted, or ForgeRock self-hosted.
- **Government, citizen-facing?** ForgeRock has the deepest government track record.

## Common architectural mistakes

**Using Workforce IdP for customers.** Okta Workforce or Entra ID are NOT customer IAM. They're priced per-user (expensive at scale), don't have customer-grade signup UX, and don't have consent/GDPR features. Use Auth0 (the customer arm of Okta) or Entra External ID, not the workforce version.

**Coupling CIAM to a specific frontend framework.** Many teams pick a CIAM SDK that only works with React. Don't. CIAM should expose standard OIDC/SAML and be framework-agnostic.

**Skipping passkey support.** In 2026, not supporting passkeys is a UX regression. New CIAM deployments should default to passkey-first.

**Storing customer data in CIAM beyond identity.** CIAM holds identity. It should not hold full profile, purchase history, or behavioral data. Use a CDP for that. Keeping CIAM minimal keeps the blast radius of a CIAM breach minimal.

## Why L9 exists separately from L3

The Auth0 acquisition by Okta in 2021 was specifically to solve "Okta does workforce identity well; customers are a different problem." Auth0 is now Okta's customer identity arm, but architecturally distinct from Okta Workforce. Microsoft followed the same pattern with Entra External ID (separate from Entra ID Workforce). The industry has converged on workforce ≠ customer as separate products with different threat models.

This report lists Auth0 in L9, not L3, for exactly this reason.
