# Azure Site Recovery integration for self-hosted vaults

For self-hosted Bitwarden on Azure VMs or AKS, Azure Site Recovery (ASR) is the standard cross-region DR tool. Recovery Services Vault stays in Canada East (secondary region) per best practice.

## Key [Law 25](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25) fact

Azure docs confirm: "Site Recovery does not move or store customer data out of the target region." Critical for [Law 25](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25), your replicated data stays in Quebec/Ontario regardless of which region you're recovering from.

## Cost breakdown for the organization scenario

| Component | 5u | 30u |
|-----------|-----|------|
| AKS cluster (3 small nodes, Canada Central) | $600/yr | $600/yr |
| SQL Managed Instance (BC tier) | $4,800/yr | $4,800/yr |
| ASR replication | $300/yr | $360/yr |
| Bitwarden Enterprise license | $487/yr | $2,925/yr |
| **Total Azure + Bitwarden** | **~$6,187/yr** | **~$8,685/yr** |

For 5 users this is overkill: Bitwarden Cloud Teams at $325/yr is the right answer.

For 30 users this is **defensible** only if Quebec data sovereignty is a hard requirement and Cloud Enterprise + DPA isn't acceptable to your CEO.

## Alternative: poor man's DR

Skip ASR. Instead:
- Daily encrypted backup of MSSQL + attachments to Azure Blob Storage (Cool tier)
- Monthly restore test to a test environment
- RTO: 4-8 hours manual recovery
- RPO: 24 hours
- Cost: ~$50/yr Blob storage

Acceptable for 5-30 users where vault outage of half a day isn't catastrophic.

## When ASR earns its keep

You should add ASR when:
- Vault outage of more than 1 hour blocks billable work
- You have regulatory commitments to RTO/RPO targets
- Your liability exposure justifies the spend (e.g., engineering firm with critical project deadlines)

For most the organization scenario scenarios in 2026, the poor man's DR is the right call.
