# Compliance icon legend

The Compliance column uses compact icons to keep the table readable. Each icon represents a specific standard, regulation, or certification framework. Hover over any icon in the table to see the full description.

## Audit & security frameworks

| Icon | Standard | What it means |
|---|---|---|
| 🛡️ | **SOC 2 Type II** | Independent third-party audit covering security, availability, processing integrity, confidentiality, and privacy. Type II = sustained controls over a 6-12 month observation period. The baseline expectation for any SaaS vendor in 2026. |
| 🌐 | **ISO/IEC 27001** | International standard for Information Security Management Systems (ISMS). Risk-based, certification audited. Recognized globally. |
| ☁️ | **ISO/IEC 27017** | Cloud-specific extension of ISO 27001. Additional controls for cloud service providers. |
| 🔒 | **ISO/IEC 27018** | PII protection in public clouds. Cloud-specific privacy extension. |
| 📋 | **ISO/IEC 27701** | Privacy Information Management System (PIMS). GDPR-aligned. |
| ⭐ | **FedRAMP** | US federal government cloud security authorization. Levels: Low, Moderate, High, Tailored. Required for US federal customers. |
| 🏛️ | **FIPS 140-2 / 140-3** | US/Canadian cryptographic module validation standard (NIST + Canadian Centre for Cyber Security). Required for many government applications. The building icon represents government certification. |

## Privacy & data protection

| Icon | Standard | What it means |
|---|---|---|
| 🇪🇺 | **GDPR** | EU General Data Protection Regulation. Mandatory for processing EU residents' personal data. The EU flag is the canonical visual for GDPR, it's literally an EU regulation. |
| 🌴 | **CCPA** | California Consumer Privacy Act. State-level US privacy law with extraterritorial reach. The palm tree represents California. |
| 🤝 | **DPF** | EU-US Data Privacy Framework. Successor to Privacy Shield (struck down 2020). Enables transatlantic personal data transfers when both sides certify. |

## Industry-specific

| Icon | Standard | What it means |
|---|---|---|
| 🏥 | **HIPAA** | US Health Insurance Portability and Accountability Act. Required for any organization handling PHI (Protected Health Information). |
| 💳 | **PCI DSS** | Payment Card Industry Data Security Standard. Required for processing, storing, or transmitting cardholder data. |
| 📊 | **SOX** | US Sarbanes-Oxley Act. Public-company financial reporting controls. Drives most IGA (L8) investment. |
| 🎖️ | **CMMC** | Cybersecurity Maturity Model Certification. US Department of Defense supply chain requirement. |

## National sovereign-cloud certifications

| Icon | Standard | What it means |
|---|---|---|
| 🇩🇪 | **BSI C5** | German Federal Office for Information Security cloud security catalog. Strong signal for German public sector. |
| 🇫🇷 | **ANSSI SecNumCloud** | French sovereign cloud qualification by Agence nationale de la sécurité des systèmes d'information. Required for French sovereign workloads. |
| 🇨🇦 | **CCCS Medium / Protected B** | Canadian Centre for Cyber Security cloud security assessment, aligned with ITSG-33 and Treasury Board of Canada Secretariat requirements. Required for Government of Canada workloads handling sensitive data up to PROTECTED B / Medium Integrity / Medium Availability (PB/M/M). Mandatory for federal SSC procurement. AWS, Azure, GCP, and SAP all certify. |
| 🇬🇧 | **Cyber Essentials Plus** | UK government-backed certification scheme. Common requirement for UK public sector contracts. |
| 🇦🇺 | **IRAP** | Australian Information Security Registered Assessors Program. Required for Australian government workloads. |

## How to read the chips

- **Multiple chips in one cell** = vendor holds multiple certifications. More chips = more mature compliance program.
- **Hover any chip** for the full explanation (mobile: tap and hold).
- **Compliance ≠ Security.** A SOC 2 audit does not prevent breaches, see Bitwarden + 1Password (no breaches, SOC 2 Type II) vs LastPass (3 breaches, also SOC 2 Type II). Compliance certifications tell you the vendor has documented controls; they don't tell you the controls work.

## What's NOT in this column

- **Vendor's own internal certifications** (e.g., "CyberArk Certified Implementation Engineer"), those are for staff, not the product.
- **Self-attestations without audit**: only third-party-audited frameworks are shown.
- **Roadmap items**: only currently-held certifications. Roadmap items are noted in the editor's reasoning per product.
