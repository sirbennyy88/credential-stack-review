# Regional data sovereignty considerations

Canadian small-to-medium businesses face [Law 25](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25) (loi 25, formerly Bill 64, see the official Commission d'accès à l'information du Québec summary) cross-border data transfer requirements. A Privacy Impact Assessment (PIA) is needed for US-based SaaS processing personal information. Vendor posture varies:

## Vendor posture comparison

| Vendor | Canadian DC | Law 25 friction |
|--------|-------------|-----------------|
| Keeper Business | ✅ | Lowest |
| 1Password Business | ✅ | Lowest |
| Bitwarden Cloud | ⛔ US/EU only | Medium: PIA required |
| Bitwarden Self-Host on Azure Canada | ✅ you control | None, full sovereignty |
| Vaultwarden on homelab | ✅ | None but no vendor accountability |
| Dashlane | ⛔ | Medium |
| Proton Pass | ⛔ EU only | Medium |

## [Law 25](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25) obligations summary

For an SMB handling client data:
1. **Designate a privacy officer**: usually the IT lead or CISO. The CEO is liable if no one is designated.
2. **Maintain a record of personal information processing**, including all SaaS vendors, what data they store, where it's stored.
3. **Privacy Impact Assessment for new tech**: needed before adopting any new SaaS that processes personal info.
4. **Cross-border transfer adequate protection**: if data leaves Quebec, need contractual safeguards.
5. **Breach notification within 72 hours**: both to the Commission d'accès à l'information du Québec and to affected individuals.

## What "adequate protection" looks like

For US vendors, you need:
- Written DPA (Data Processing Agreement)
- SCCs (Standard Contractual Clauses) equivalent
- SOC 2 Type II audit at minimum
- Vendor's commitment to notify within 24 hours of any breach

Bitwarden, 1Password, Keeper all provide these on request. LastPass historically did too, that's not what disqualified them (it was the 2022 breach itself).

## Why Bitwarden Self-Host wins for Quebec

Running Bitwarden Self-Host Enterprise on Azure Canada Central / Canada East gives you:
- All data resident in Quebec or Ontario (still Canada, no cross-border issue)
- You operate the infrastructure → no vendor processing of personal info → no DPA needed
- Bitwarden code is open source → can be audited if needed
- Vendor SOC 2 still inherited from code base, even if you operate it

Premium of ~$1,000-1,500 CAD/yr in Azure infra over Bitwarden Cloud, but bulletproof [Law 25](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25) posture.
