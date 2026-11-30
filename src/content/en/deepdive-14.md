# Why L6 Certificate Lifecycle Management is now its own layer

This is the v9 addition to the report. Until this release, certificate lifecycle management (CLM) lived as a footnote under "identity infrastructure." In 2026, three forces have made it a top-level layer in its own right.

## The three forces

**1. The 47-day TLS certificate mandate.** In 2024, the CA/Browser Forum approved a phased reduction in maximum TLS certificate validity, with 47-day certificates landing in the 2025-2027 window. Manual cert renewal at 47-day cadence is operationally impossible. CLM automation went from "nice to have" to "required infrastructure" almost overnight.

**2. Post-quantum cryptography readiness.** NIST finalized its first PQC standards in August 2024 (ML-KEM, ML-DSA, SLH-DSA). The "harvest now, decrypt later" threat model means organizations need to begin the PQ transition for long-lived secrets immediately. CLM is where this transition will happen mechanically.

**3. Machine identity outnumbering human identity.** In the average enterprise, machine-to-machine TLS connections outnumber human-to-app connections by 10-50×. Microservices, K8s service meshes, IoT, ephemeral CI workers, all need certificates. PKI moved from "thing we touch once a year" to "thing we issue thousands of certs per day."

## The L6 product landscape

The L6 layer in this review covers 14 products across three rough categories:

### Open-source PKI (the OSS pillar)

| Product | License | Best for |
|---|---|---|
| **EJBCA Community Edition** | LGPL (OSI certified) | Enterprise-grade PKI on Linux; AD CS replacement |
| **smallstep step-ca** | Apache 2.0 | Modern microservices PKI; SSH CA + ACME in one binary |
| **cert-manager** | Apache 2.0 | Kubernetes certificate automation (CNCF graduated) |
| **HashiCorp Vault PKI** | BSL 1.1 | Short-lived workload certs; service mesh mTLS |

The OSS layer is where the practical work happens for most organizations under 1000 users. cert-manager is essentially mandatory for any Kubernetes deployment. step-ca handles the modern "short-lived everything" pattern beautifully. EJBCA CE covers the enterprise PKI replacement story for shops moving off AD CS.

A note on Vault PKI: HashiCorp's BSL license change in 2023 means Vault is no longer truly open source. For organizations sensitive to source-availability, OpenBao (the OSS fork) is the answer. For the PKI engine specifically, OpenBao retains feature parity through 2026.

### Microsoft baseline

**AD CS (Active Directory Certificate Services)** ships free with Windows Server and is the most-deployed PKI on Earth, and also the most misconfigured. The ESC1-ESC11 attack chain (documented by SpecterOps in 2021) demonstrated that AD CS misconfigurations are a routine APT pivot point. If you run AD CS, the right question isn't whether to migrate, it's whether to (a) audit and harden, (b) layer commercial CLM on top, or (c) replace.

### Commercial CLM platforms

| Product | Vendor positioning | Best for |
|---|---|---|
| **Venafi TLS Protect** | Pre-eminent enterprise machine identity (CyberArk-acquired 2024) | 10K+ certs, regulated industries |
| **AppViewX AVX ONE** | Fast-iterating; strong PQ and 47-day posture | Mid-to-large enterprise |
| **Sectigo Certificate Manager** | 2026 G2 Leader; vendor-agnostic | Mid-market CLM; multi-CA shops |
| **Keyfactor Command** | EJBCA sibling, natural OSS-to-commercial upgrade | Enterprise PKI modernization |
| **DigiCert CertCentral** | Major public CA + CLM in one vendor | High public TLS cert volume |

Sectigo's positioning is the most interesting commercial play in 2026, vendor-agnostic CLM that manages certificates from any CA, including your AD CS, your public CAs, and your private OSS CAs. The 2026 G2 Leader award and 2025 Cybersecurity Excellence Award reflect real customer momentum.

## What "good" CLM looks like in 2026

A defensible CLM posture in 2026 has these properties:

1. **Discovery**: you actually know what certificates exist in your environment. The first deployment finding for any CLM tool is "we had 3× more certs than we thought."
2. **Automation**: renewal is hands-off. If a cert renewal requires a human, it will eventually fail at 3am.
3. **Short validity**: certificates expire in days/weeks, not years. Short-lived = better incident response posture.
4. **PQ ready**: you have a documented plan for the post-quantum transition, even if you haven't executed it yet.
5. **Crypto-agility**: you can rotate to a new algorithm without re-architecting your applications.

For most readers of this report, the practical 2026 starting point is:

- **Under 30 users**: cert-manager (if you run K8s) + Let's Encrypt + a documented runbook. No commercial CLM needed.
- **30-300 users**: cert-manager + step-ca (for internal services) + Let's Encrypt (for public-facing). Sectigo if commercial CLM enters the picture.
- **300-1000 users**: Sectigo Certificate Manager or AppViewX AVX ONE. Audit AD CS if deployed.
- **1000+ users, regulated**: Venafi TLS Protect or Keyfactor Command. PQ-readiness plan required.

## The CyberArk-Venafi convergence

CyberArk's 2024 acquisition of Venafi is the most consequential M&A in this space in years. The pitch: "human identity (PAM) + machine identity (CLM) under one vendor", is genuinely compelling for large enterprises. The risk is pricing power: CyberArk + Venafi together is the dominant enterprise security platform vendor, and pricing typically reflects that.

For procurement-sensitive readers, this is a moment to evaluate alternatives. AppViewX and Sectigo are both positioned as faster-moving, more affordable alternatives in the post-acquisition landscape.

## The bottom line

CLM as a top-level layer reflects the reality that machine identity is now a first-class security domain, equal in importance to workforce identity. The OSS toolchain (EJBCA, step-ca, cert-manager) is genuinely good in 2026. Commercial CLM remains worth the investment for organizations with thousands of certificates or regulated environments.

The right L6 stack is rarely a single product. Most defensible deployments combine an OSS automation layer (cert-manager) with an OSS CA (step-ca or EJBCA CE) or a public CA (Let's Encrypt, DigiCert), wrapped in commercial CLM (Sectigo, Venafi) once cert volume justifies it.
