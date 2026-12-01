# CHANGELOG v19 (2026-11-30)

Builder pass for "The 9-Layer Credential Review". Source backup of v18: /home/claude/pwm-research-v18-backup/. Nothing deployed, no git, no network.

## Summary counts

- Corrections in research files: 637 (high 366, med 237, low 34)
- Applied: 601; low confidence skipped: 34; not applied (old text mismatch): 1; removal suggestions not actioned: 1
- FX: one rate, 1 USD = 1.4247 CAD (Bank of Canada, 2026-11-27); 127 CAD field values recomputed; vendor CAD prices kept for 2 rows; 28 items logged as not recomputable
- Prose CAD amounts re-synced to the new figures in 16 verdict strings, plus 3 amounts in deepdive-02 and deepdive-11
- New products added: 27 (5 built-ins, 16 personal, 6 from layer files); skipped: rsa_id_plus_sovereign (single vendor source), pearpass, expresskeys, 1 unnamed noise entry
- Product total: 138 -> 165. Per layer: L1 59, L2 17, L3 22, L4 7, L5 12, L6 14, L7 15, L8 8, L9 11 (layers stay 9)
- enrich.js: keeper_pam and teleport duplicate blocks merged (later block wins), duplicate keeper_pam V10_URL entry removed, V10_URL key bw_lite_unified renamed to bw_lite
- Em/en dashes: 0 remaining in src/ and in dist/index.html; 1128 lines rewritten by a rule-based pass

## Corrections applied by layer

### L1 (225)

- beyondtrust_ps | breaches | None -> Dec 2024: Remote Support SaaS API key compromised, 17 customers affected incl. US Treasury (Password Safe not implicated). Feb ... | www.cybersecuritydive.com (high)
- beyondtrust_ps | gartner | 4.5/5 (PAM Leader) -> 4.4/5 (247) (PAM Leader, 8th consecutive, 2026) | www.gartner.com (med)
- bravura_pass | compliance | SOC 2 Type II, ISO 27001, FedRAMP -> SOC 2 Type II (ISO 27001 and FedRAMP not confirmed by vendor) | www.bravurasecurity.com (med)
- bravura_pass | enrich.compliance_count | 5 -> 1 | www.bravurasecurity.com (med)
- bravura_pass | gartner | Recognized in PAM/IGA-adjacent reports -> 4.4/5 (16) Gartner Peer Insights | www.gartner.com (med)
- bravura_pass | vendor | Bravura Security -> Bravura Security (Volaris Group) | www.bravurasecurity.com (high)
- bw_enterprise_cloud | breaches | None -> No vault breach. Apr 2026: npm CLI package (2026.4.0) briefly trojanized in Checkmarx supply-chain attack, no vault or producti... | community.bitwarden.com (high)
- bw_free_org | breaches | None -> No vault breach. Apr 2026: npm CLI package (2026.4.0) briefly trojanized in Checkmarx supply-chain attack, no vault or producti... | community.bitwarden.com (high)
- bw_free_personal | breaches | None -> No vault breach. Apr 2026: npm CLI package (2026.4.0) briefly trojanized in Checkmarx supply-chain attack, no vault or producti... | community.bitwarden.com (high)
- bw_free_personal | enrich.mfa_methods | TOTP authenticator (Premium), email, FIDO2 (Premium) -> Authenticator app, email, FIDO2 WebAuthn security key (all free); Yubico OTP and Duo need Premium | bitwarden.com (high)
- bw_free_personal | free_limitations[0] | No TOTP authenticator built-in -> No integrated authenticator (TOTP code storage in vault); authenticator-app 2FA on the account itself is free | bitwarden.com (med)
- bw_free_personal | free_limitations[3] | No FIDO2 hardware key 2FA -> No Yubico OTP or Duo 2FA (FIDO2 WebAuthn security key 2FA IS free) | bitwarden.com (high)
- bw_lite | breaches | None -> No vault breach. Apr 2026: npm CLI package (2026.4.0) briefly trojanized in Checkmarx supply-chain attack, no vault or producti... | community.bitwarden.com (high)
- bw_lite | enrich.product_url (V10_URL_ENRICHMENT key bw_lite_unified, and _VENDOR_URL_BACKFILL bw_lite) | https://bitwarden.com/help/install-and-deploy-unified-beta/ -> https://bitwarden.com/help/install-and-deploy-lite/ | bitwarden.com (high)
- bw_lite | free_note | Single Docker container. Personal/homelab only - NOT for business. -> Single Docker container (image ghcr.io/bitwarden/lite). Supports SQLite, PostgreSQL, MySQL/MariaDB, MSSQL. Personal/homelab onl... | bitwarden.com (med)
- bw_premium_individual | breaches | None -> No vault breach. Apr 2026: npm CLI package (2026.4.0) briefly trojanized in Checkmarx supply-chain attack, no vault or producti... | community.bitwarden.com (high)
- bw_sh_enterprise | breaches | None -> No vault breach. Apr 2026: npm CLI package (2026.4.0) briefly trojanized in Checkmarx supply-chain attack, no vault or producti... | community.bitwarden.com (high)
- bw_sh_teams | breaches | None (vendor code) -> No vault breach. Apr 2026: npm CLI package (2026.4.0) briefly trojanized in Checkmarx supply-chain attack, no vault or producti... | community.bitwarden.com (high)
- bw_sh_teams | entra_sso | Basic only -> no (Enterprise only) | bitwarden.com (high)
- bw_sh_teams | scim | Basic only -> Yes (SCIM + Directory Connector) | bitwarden.com (med)
- bw_sh_teams | tier_limitations[3] | 11-container architecture (Bitwarden official) OR use Bitwarden Lite (1 container, beta) -> 11-container architecture (Bitwarden official). Bitwarden Lite (1 container) left beta in Dec 2025 but is personal/homelab only | bitwarden.com (high)
- bw_teams_cloud | breaches | None -> No vault breach. Apr 2026: npm CLI package (2026.4.0) briefly trojanized in Checkmarx supply-chain attack, no vault or producti... | community.bitwarden.com (high)
- bw_teams_cloud | enrich.hibp_integration | Built-in (Access Intelligence) -> Built-in (HIBP exposed-password and breach reports; Access Intelligence is Enterprise only) | bitwarden.com (med)
- bw_teams_cloud | enrich.oidc | true -> false | bitwarden.com (med)
- bw_teams_cloud | entra_sso | Basic only (via Auth0 bridge) -> no (Login with SSO is Enterprise only) | bitwarden.com (high)
- bw_teams_cloud | scim | Basic only -> Yes (SCIM + Directory Connector included) | bitwarden.com (high)
- bw_teams_cloud | tier_limitations[0] | SAML 2.0 SSO - Teams has only basic Auth0 bridge. Full SAML requires Enterprise. -> Login with SSO (SAML 2.0 / OIDC) is not in Teams at all. Requires Enterprise. | bitwarden.com (high)
- bw_teams_cloud | tier_limitations[1] | Full SCIM provisioning - Teams has basic SCIM only. Means manual onboarding at scale. -> (remove line) SCIM and Directory Connector are included in Teams. | bitwarden.com (high)
- bw_teams_cloud | use_case | 30-user team, basic SSO acceptable, cost-optimized -> 30-user team, no SSO needed (SCIM included), cost-optimized | bitwarden.com (high)
- cyberark_workforce | gartner | 4.5/5 (PAM Leader 7 yrs) -> 4.4/5 (991, Idira Privileged Access Manager); PAM MQ Leader 2026 as Palo Alto Networks | www.gartner.com (med)
- cyberark_workforce | name | CyberArk Workforce Password Management -> Idira Workforce Password Management (formerly CyberArk) | cyberark.com (med)
- cyberark_workforce | vendor | CyberArk -> Palo Alto Networks (Idira, formerly CyberArk) | paloaltonetworks.com (high)
- cyberark_workforce | vendor_loc | Newton, MA / Israel -> Santa Clara, CA, USA (CyberArk origin: Newton, MA / Israel) | paloaltonetworks.com (med)
- dashlane_business | breaches | None -> May 31 to Jun 4 2026: brute-force attack on device registration API (2FA code guessing). Encrypted vaults downloaded for fewer ... | support.dashlane.com (high)
- dashlane_business | enrich.g2_rating | 4.4/5 -> 4.5/5 | www.g2.com (med)
- dashlane_business | name | Dashlane Business -> Dashlane Omnix Password Management (formerly Business) | support.dashlane.com (high)
- delinea_ss | breaches | None -> None (vendor). 2026: several critical CVEs in on-prem Secret Server (Sep: CVE-2026-15638, CVE-2026-15640, CVE-2026-19117, fixed... | delinea.com (high)
- delinea_ss | compliance | SOC 2, FedRAMP, ISO 27001, HIPAA -> SOC 2, FedRAMP High (ATO July 2026), ISO 27001, HIPAA | delinea.com (high)
- delinea_ss | gartner | 4.4/5 (PAM Leader) -> 4.6/5 (1,323) (PAM Leader) | www.gartner.com (med)
- delinea_ss | vendor_loc | Redwood City, USA -> San Francisco, USA | delinea.com (high)
- devolutions_hub_business | android | Devolutions Workspace app -> Devolutions Password Manager app (formerly Workspace) | docs.devolutions.net (high)
- devolutions_hub_business | browsers | Browser extension + Devolutions Workspace -> Browser extension (Devolutions Password Manager, formerly Workspace) | docs.devolutions.net (high)
- devolutions_hub_business | canada_region | yes (Quebec-based vendor; data residency on customer choice) -> yes (Canada region selectable at instance creation; also US, France, Australia) | docs.devolutions.net (high)
- devolutions_hub_business | cost_per_user_mo_usd | 4.99 -> 4.0 | devolutions.net (high)
- devolutions_hub_business | cost_year_cad | 540 -> 2052 | devolutions.net (med)
- devolutions_hub_business | enrich.apps_compat | Devolutions Workspace + RDM integration -> Devolutions Password Manager + RDM integration | docs.devolutions.net (high)
- devolutions_hub_business | enrich.cost_30u | 1800 -> 2052 | devolutions.net (med)
- devolutions_hub_business | enrich.cost_5u | 360 -> 342 | devolutions.net (med)
- devolutions_hub_business | enrich.cost_note | $4.99 USD/u/mo Business; Hub Personal free for individuals. -> $48 USD/u/yr workforce password management; free single-user tier; Starter Pack $325/u/yr (max 5 users). | devolutions.net (high)
- devolutions_hub_business | enrich.product_url | https://devolutions.net/password-hub/ -> https://devolutions.net/password-hub/ | devolutions.net (med)
- devolutions_hub_business | free | limited (Hub Personal free for individuals) -> limited (Devolutions Cloud free tier for one user, formerly Hub Personal) | devolutions.net (high)
- devolutions_hub_business | free_limitations | ["Personal is single-user only", "Hub Business is the team-grade tier"] -> ["Free tier is single-user only", "Sharing, roles and admin controls need a paid package"] | devolutions.net (med)
- devolutions_hub_business | free_note | Hub Personal is free for individuals; Hub Business starts at ~$4.99 USD/user/month. -> Free tier is single-user (formerly Hub Personal); team use starts at $48 USD/user/year (workforce password management package). | devolutions.net (high)
- devolutions_hub_business | free_unlock | Hub Business ~$4.99 USD/u/mo -> Workforce password management package, $48 USD/u/yr | devolutions.net (high)
- devolutions_hub_business | ios | Devolutions Workspace app -> Devolutions Password Manager app (formerly Workspace) | docs.devolutions.net (high)
- devolutions_hub_business | name | Devolutions Hub Business -> Devolutions Cloud (formerly Hub Business) | devolutions.net (high)
- devolutions_hub_business | self_host | no (cloud SaaS; on-prem is Devolutions Server Vault product) -> no (cloud SaaS; self-hosted equivalent is Devolutions Server, included in the same packages) | devolutions.net (med)
- devolutions_hub_business | tier_limitations[0] | Hub Business is the entry-level paid tier; Hub Enterprise adds advanced PAM-lite features (JIT, session brokering) -> Workforce password management is the entry package ($48 USD/u/yr); PAM features (JIT, checkout) need the Privileged access mana... | devolutions.net (med)
- enpass_business | cost_per_user_mo_usd | 2.99 -> 1.99 | www.enpass.io (high)
- enpass_business | cost_year_cad | 1460 -> 1022 | www.enpass.io (high)
- enpass_business | enrich.cost_30u | 1460 -> 1022 | www.enpass.io (high)
- enpass_business | enrich.cost_5u | 245 -> 170 | www.enpass.io (high)
- enpass_business | enrich.g2_rating | 4.3/5 -> 4.6/5 | www.g2.com (med)
- keepassxc | compliance | Self-managed -> Self-managed; ANSSI CSPN security visa (v2.7.9) | keepassxc.org (high)
- keepassxc | enrich.compliance_count | 0 -> 1 | keepassxc.org (med)
- keepassxc | enrich.year_founded | 2012 -> 2016 | keepassxc.org (med)
- keepassxc | oss | GPL -> GPLv3 | keepassxc.org (high)
- keepassxc | passkey | Partial -> Yes (passkey storage via KeePassXC-Browser, since 2.7.7) | keepassxc.org (med)
- keeper_business | compliance | SOC 2 longest-standing in industry, ISO 27001, FedRAMP, HIPAA -> SOC 2 Type II (10+ years), SOC 3, ISO 27001/27017/27018, HIPAA (FedRAMP/GovRAMP apply to Keeper Security Government Cloud, not ... | www.keepersecurity.com (med)
- keeper_business | cost_per_user_mo_usd | 3.75 -> 4.0 | www.security.org (med)
- keeper_business | cost_year_cad | 1830 -> 2054 | www.security.org (med)
- keeper_business | enrich.ad_direct | AD/LDAP sync + SCIM -> no (Enterprise only) | www.keepersecurity.com (high)
- keeper_business | enrich.cost_30u | 1830 -> 2054 | www.security.org (med)
- keeper_business | enrich.cost_5u | 305 -> 342 | www.security.org (med)
- keeper_business | enrich.editor_reasoning.en | Canadian DC, FedRAMP, lowest published price, longest-standing SOC 2. Strongest compliance posture per dollar. -> Canadian DC, low price, longest-standing SOC 2. But no SSO or SCIM at this tier (Enterprise only), so it fits teams that do not... | www.keepersecurity.com (med)
- keeper_business | enrich.g2_rating | 4.5/5 -> 4.6/5 | www.g2.com (med)
- keeper_business | enrich.oidc | true -> false | www.keepersecurity.com (med)
- keeper_business | entra_sso | Full SSO Connect Cloud (SAML 2.0) -> no (SAML SSO is Enterprise only) | www.keepersecurity.com (high)
- keeper_business | scim | Full SCIM 2.0, AD/LDAP sync -> no (SCIM and AD/LDAP provisioning are Enterprise only) | www.keepersecurity.com (high)
- keeper_enterprise | compliance | FedRAMP High, FIPS 140-3, ITAR, GovRAMP Authorized, SOC 2, ISO 27001, HIPAA, StateRAMP -> FedRAMP High, GovRAMP High (formerly StateRAMP), FIPS 140-3, ITAR, SOC 2 Type II, SOC 3, ISO 27001/27017/27018, HIPAA, FINRA | www.keepersecurity.com (med)
- keeper_enterprise | enrich.g2_rating | 4.5/5 -> 4.6/5 | www.g2.com (med)
- keeper_personal | cost_per_user_mo_usd | 2.92 -> 3.33 | www.security.org (med)
- keeper_personal | cost_year_cad | 50 -> 57 | www.security.org (med)
- keeper_personal | enrich.g2_rating | 4.5/5 -> 4.6/5 | www.g2.com (med)
- keeper_personal | enrich.product_url | https://www.keepersecurity.com/pricing.html -> https://www.keepersecurity.com/pricing/personal-and-family.html | www.keepersecurity.com (high)
- keeper_personal | free_limitations[0] | Free tier limited to 1 device - defeats the purpose -> Free tier limited to 1 mobile device and 10 records, which defeats the purpose | www.security.org (med)
- keeper_personal | free_unlock | Personal $2.92/u/mo -> Personal $3.33/u/mo ($39.99 USD/yr) | www.security.org (med)
- lastpass_business | breaches | 2022 major breach: encrypted vaults stolen -> 2022 major breach: encrypted vaults stolen. Dec 2025: UK ICO fined LastPass UK Ltd £1.2M over it (up to 1.6M UK users). June 20... | bleepingcomputer.com (high)
- lastpass_business | compliance | SOC 2 - 2022 BREACH -> SOC 2 Type II, SOC 3, ISO 27001, ISO 27701, BSI C5, IRAP - 2022 BREACH | www.lastpass.com (high)
- lastpass_business | cost_per_user_mo_usd | 6 -> 7 | www.lastpass.com (high)
- lastpass_business | cost_year_cad | 2900 -> 3590 | www.lastpass.com (med)
- lastpass_business | enrich.compliance_count | 1 -> 6 | www.lastpass.com (high)
- lastpass_business | enrich.cost_30u | 2900 -> 3590 | www.lastpass.com (med)
- lastpass_business | enrich.cost_5u | 483 -> 598 | www.lastpass.com (med)
- lastpass_business | enrich.g2_rating | 3.5/5 -> 4.5/5 | www.g2.com (high)
- lastpass_business | enrich.product_url | https://www.lastpass.com/business -> https://www.lastpass.com/products/business | www.lastpass.com (med)
- lastpass_business | gartner | 4.3/5 -> 4.1/5 (280) | www.gartner.com (med)
- lastpass_business | vendor | LastPass (GoTo) -> LastPass (independent since May 2024; owned by Francisco Partners and Elliott) | www.lastpass.com (high)
- manageengine_pmp | canada_region | yes -> yes (you choose; on-prem only) | www.manageengine.com (high)
- manageengine_pmp | cost_year_cad | 800 -> 848 | www.manageengine.com (med)
- manageengine_pmp | enrich.cost_note | Tier pricing varies; Standard ~$595/yr for 10 admins -> Licensed per administrator: Standard $595 USD/yr for 2 admins, $795 for 5, $1,495 for 10 | www.manageengine.com (high)
- manageengine_pmp | free_unlock | Standard $595/yr+ for 10 admins, scaling up -> Standard from $595 USD/yr (2 admins), $1,495/yr for 10 admins; Premium from $1,395 (5 admins); Enterprise from $3,995 (10 admins) | www.manageengine.com (high)
- manageengine_pmp | ha_arch | Built-in active-passive HA in higher tiers -> Built-in HA in Premium and Enterprise (bundled PostgreSQL); MS SQL failover clustering in Enterprise | www.manageengine.com (high)
- manageengine_pmp | type | SH or Cloud -> SH on-prem | www.manageengine.com (high)
- nordpass_business | compliance | SOC 2 -> SOC 2 Type 2, ISO 27001, HIPAA | nordpass.com (high)
- nordpass_business | enrich.ad_direct | SCIM -> no (Enterprise tier only) | nordpass.com (high)
- nordpass_business | enrich.compliance_count | 1 -> 3 | nordpass.com (high)
- nordpass_business | enrich.editor_reasoning.en | Light compliance (SOC 2 only). EU primary. Bundle play with NordVPN ecosystem. -> SOC 2 Type 2 + ISO 27001 + HIPAA, but Entra SSO and SCIM are locked to the Enterprise tier. EU primary. Bundle play with NordVP... | nordpass.com (med)
- nordpass_business | enrich.g2_rating | 4.4/5 -> 4.5/5 | www.g2.com (med)
- nordpass_business | entra_sso | Full -> no at Business tier (Google Workspace SSO only). Entra ID / ADFS / Okta SSO requires Enterprise ($5.99 USD/u/mo) | nordpass.com (high)
- nordpass_business | free_note | Limited free tier exists for individuals -> 14-day business trial; limited free tier exists for individuals. Min 5 users (Teams tier is a fixed 10-user pack at $1.99) | nordpass.com (med)
- nordpass_business | scim | Yes -> no at Business tier. User and group provisioning via Entra ID and Okta is Enterprise only | nordpass.com (high)
- op_business | breaches | None -> Nov 2026: attacker used an employee GitHub account to push malicious code to backend services and download account records for ... | 1password.com (high)
- op_business | cost_per_user_mo_usd | 7.99 -> 8.99 | support.1password.com (high)
- op_business | cost_year_cad | 3900 -> 3956 | support.1password.com (high)
- op_business | enrich.cost_30u | 3900 -> 3956 | support.1password.com (high)
- op_business | enrich.cost_5u | 650 -> 659 | support.1password.com (high)
- op_business | enrich.g2_rating | 4.7/5 -> 4.6/5 | www.g2.com (med)
- op_business | enrich.product_url | https://1password.com/business/ -> https://1password.com/business/pricing | 1password.com (med)
- op_personal | breaches | None -> Nov 2026: attacker used an employee GitHub account to push malicious code to backend services and download account records for ... | 1password.com (high)
- op_personal | cost_per_user_mo_usd | 2.99 -> 3.99 | 1password.com (high)
- op_personal | cost_year_cad | 50 -> 68 | 1password.com (med)
- op_personal | enrich.cost_30u | 1500 -> 2049 | 1password.com (med)
- op_personal | enrich.cost_5u | 250 -> 341 | 1password.com (med)
- op_personal | enrich.g2_rating | 4.7/5 -> 4.6/5 | www.g2.com (med)
- op_personal | enrich.product_url | https://1password.com/pricing/ -> https://1password.com/pricing/password-manager | 1password.com (high)
- op_teams_starter | breaches | None -> Nov 2026: attacker used an employee GitHub account to push malicious code to backend services and download account records for ... | 1password.com (high)
- op_teams_starter | cost_per_user_mo_usd | 19.95 -> 24.95 | support.1password.com (high)
- op_teams_starter | cost_year_cad | 325 -> 359 | support.1password.com (high)
- op_teams_starter | enrich.cost_5u | 325 -> 359 | support.1password.com (high)
- op_teams_starter | enrich.editor_reasoning.en | $325/yr flat for ≤10u is competitive. Hard cap at 10 = useless if you'll grow. -> $359 CAD/yr flat for 10u is still competitive. Cap is now 20 with paid add-on seats, so limited room to grow. | 1password.com (med)
- op_teams_starter | enrich.g2_rating | 4.7/5 -> 4.6/5 | www.g2.com (med)
- op_teams_starter | enrich.guest_accounts | 0 -> 5 | 1password.com (high)
- op_teams_starter | enrich.product_url | https://1password.com/business/ -> https://1password.com/business/pricing | 1password.com (med)
- op_teams_starter | entra_sso | Limited (no full SAML) -> no (Unlock with SSO is Business only) | 1password.com (med)
- op_teams_starter | free_note | Flat $19.95 USD/mo for up to 10 users -> Flat $24.95 USD/mo (annual) for 10 users; up to 10 extra seats at $4.99 USD/seat/mo (20 max). 14-day trial | 1password.com (high)
- op_teams_starter | name | 1Password Teams Starter (≤10) -> 1Password Teams Starter Pack (10 incl., up to 20) | 1password.com (med)
- op_teams_starter | scim | Limited -> no (automated provisioning is Business only) | 1password.com (med)
- op_teams_starter | tier_limitations[0] | Hard cap at 10 users - break-even with Bitwarden Teams at 5 users -> 10 users included, hard cap 20 with add-on seats ($4.99 USD each). Break-even with Bitwarden Teams ($4) at about 6 users | 1password.com (high)
- op_teams_starter | tier_unlock | Upgrade to Business at $7.99 USD/u/mo (~$3,900 CAD/yr for 30 users) -> Upgrade to Business at $8.99 USD/u/mo (~$3,956 CAD/yr for 30 users) | support.1password.com (high)
- padloc | browsers | Multi -> Chrome, Firefox (2) | padloc.app (med)
- padloc | enrich.browser_count | 4 -> 2 | padloc.app (med)
- padloc | enrich.cost_note | $0 SH; €36/yr cloud per user -> $0 SH; cloud Team $3.49 USD/u/mo ($34.90/yr), Business $6.99 USD/u/mo | padloc.app (high)
- padloc | entra_sso | Limited -> Limited (directory sync / auto provisioning on Business plan and up) | padloc.app (med)
- padloc | free_note | Self-host free; cloud €36/yr -> Self-host free; cloud Free plan $0, Premium $3.49 USD/mo ($34.90/yr) | padloc.app (high)
- padloc | oss | GPL -> AGPL-3.0 | github.com (high)
- padloc | vendor | Padloc UG -> MaKleSoft UG | padloc.app (high)
- padloc | vendor_loc | Germany -> Ansbach, Germany | padloc.app (high)
- passbolt_ce | browsers | Chrome, Firefox, Edge, Brave (4) -> Chrome, Firefox, Edge, Brave, Safari (5) | www.passbolt.com (high)
- passbolt_ce | enrich.browser_count | 4 -> 5 | www.passbolt.com (high)
- passbolt_ce | enrich.g2_rating | 4.5/5 -> 4.3/5 | www.g2.com (med)
- passbolt_ce | free_unlock | Pro tier ~$4 USD/u/mo or Enterprise ~$5/u/mo -> Pro $4.90 USD/u/mo (annual, min 10 users); Enterprise is custom quote | www.passbolt.com (high)
- passbolt_ce | gartner | 4.5/5 G2 -> 4.3/5 G2 | www.g2.com (med)
- passbolt_ce | passkey | Partial -> Partial (passkeys as MFA second factor since 5.17, Oct 2026; no passkey vault storage) | www.passbolt.com (med)
- passbolt_pro | browsers | 4 -> 5 (Safari added May 2026) | www.passbolt.com (high)
- passbolt_pro | canada_region | no (EU only cloud) -> no (cloud is EU only: Belgium/Germany on Google Cloud; Sovereign tier in Luxembourg) | passbolt.com (high)
- passbolt_pro | compliance | SOC 2, GDPR -> SOC 2 Type II, GDPR (ISO 27001 at hosting-provider level only) | www.passbolt.com (high)
- passbolt_pro | cost_per_user_mo_usd | 4 -> 4.9 | www.passbolt.com (high)
- passbolt_pro | cost_year_cad | 1460 -> 2513 | www.passbolt.com (med)
- passbolt_pro | enrich.browser_count | 4 -> 5 | www.passbolt.com (high)
- passbolt_pro | enrich.cost_30u | 1460 -> 2513 | www.passbolt.com (med)
- passbolt_pro | enrich.cost_5u | 245 -> 838 | www.passbolt.com (med)
- passbolt_pro | enrich.g2_rating | 4.5/5 -> 4.3/5 | www.g2.com (med)
- passbolt_pro | gartner | 4.5/5 G2 -> 4.3/5 G2 | www.g2.com (med)
- passbolt_pro | passkey | Yes -> Partial (passkey MFA since 5.17, Oct 2026; no passkey vault storage) | www.passbolt.com (med)
- passbolt_pro | scim | LDAP/SCIM -> LDAP/SCIM (SCIM out of beta since 5.11, Apr 2026) | www.passbolt.com (med)
- passpack_business | android | Browser-based (no native Android app) -> Browser-based (native Android app announced as next, not confirmed released) | securitybrief.news (med)
- passpack_business | browsers | Browser extension only -> Chrome extension (launched Aug 2026; Firefox and Edge planned) + web app | securitybrief.news (med)
- passpack_business | cost_per_user_mo_usd | 1.5 -> 4.5 | thenextweb.com (med)
- passpack_business | cost_year_cad | 360 -> 2308 | thenextweb.com (med)
- passpack_business | enrich.apps_compat | Browser only (no native mobile) -> Web app, Chrome extension, iOS app (Android pending) | securitybrief.news (med)
- passpack_business | enrich.cost_30u | 540 -> 2308 | thenextweb.com (med)
- passpack_business | enrich.cost_5u | 0 -> 128 | thenextweb.com (med)
- passpack_business | enrich.cost_note | Free up to 20u (Teams); $1.50 USD/u/mo Business. -> Teams $1.50 USD/u/mo (max 20u); Business $4.50 USD/u/mo; no free plan. | thenextweb.com (med)
- passpack_business | enrich.editor_reasoning.en | Cheapest business-grade PWM in May 2026 with SOC 2 Type II. Browser-only mobile is a sharp limit. Justified at 5-30 users with ... -> (proposal, editorial) rewrite: $1.50 applies only to Teams (max 20 users, no SSO); Business is $4.50 USD/u/mo, so the 'cheapest... | thenextweb.com (med)
- passpack_business | enrich.g2_rating | 4.3/5 -> 4.1/5 | www.g2.com (med)
- passpack_business | enrich.mobile_ios | false -> true | securitybrief.news (med)
- passpack_business | free | limited (free up to 20 users on Teams tier) -> no (28-day trial; Teams is paid, up to 20 users) | thenextweb.com (med)
- passpack_business | free_limitations | ["20-user cap on free tier", "No SSO/AD on free tier"] -> ["20-user cap on Teams plan", "SSO, directory sync and API need Business"] | www.costbench.com (med)
- passpack_business | free_note | Free Teams plan up to 20 users with basic features. Business plan is $1.50 USD/u/mo. -> No free plan (28-day trial). Teams $1.50 USD/u/mo up to 20 users; Business $4.50 USD/u/mo. | thenextweb.com (med)
- passpack_business | free_unlock | Business plan ~$1.50 USD/u/mo includes AD integration, SSO, audit -> Business plan $4.50 USD/u/mo adds SSO, directory sync, API, advanced reporting | www.costbench.com (med)
- passpack_business | ios | Browser-based (no native iOS app) -> Native iOS app (launched Aug 2026) | securitybrief.news (med)
- passpack_business | tier_limitations[0] | No native mobile apps (browser-only on phones) -> iOS app only since Aug 2026; no native Android app yet | securitybrief.news (med)
- passpack_business | vendor_loc | Sandy, Utah, USA -> Salt Lake City, Utah, USA | securitybrief.news (med)
- pleasant_keepass_hub | enrich.vendor_url | https://pleasantsolutions.com/passwordserver/ -> https://pleasantpasswords.com/ | pleasantpasswords.com (high) [via _VENDOR_URL_BACKFILL]
- pleasant_keepass_hub | sla | n/a (self-host) -> n/a (self-host; perpetual seat licence with optional annual maintenance) | keepasshub.com (high)
- pleasant_keepass_hub | tier_limitations[2] | Renamed to Keepass Hub in 2025 -> Rebrand to Keepass Hub in progress (both names in use as of Nov 2026) | pleasantpasswords.com (med)
- proton_pass_business | cost_per_user_mo_usd | 6.99 -> 4.99 | proton.me (high)
- proton_pass_business | cost_year_cad | 3410 -> 2562 | proton.me (high)
- proton_pass_business | enrich.cli_tool | false -> pass-cli (Proton Pass CLI) | proton.me (med)
- proton_pass_business | enrich.cost_30u | 3410 -> 2562 | proton.me (high)
- proton_pass_business | enrich.cost_5u | 570 -> 427 | proton.me (high)
- proton_pass_business | enrich.emergency_access | false -> true | proton.me (med)
- proton_pass_business | enrich.g2_rating | 4.5/5 -> 4.7/5 | www.g2.com (med)
- proton_pass_business | enrich.product_url (_VENDOR_URL_BACKFILL) | https://proton.me/pass/business -> https://proton.me/business/pass | proton.me (med)
- proton_pass_business | free_unlock | Business $6.99/u/mo -> Pass Essentials $1.99/u/mo (no SSO) or Pass Professional $4.99/u/mo (SSO + SCIM), annual billing, min 3 users | proton.me (high)
- psono_ce | enrich.g2_rating | 4.6/5 -> 4.7/5 | g2.com (high)
- psono_ce | free_limitations[0] | Hard cap at 10 users (CE) -> No SAML/OIDC/LDAP, audit logging or policy enforcement (EE only); no user cap documented for CE | doc.psono.com (med)
- psono_ce | free_note | Free for up to 10 users -> Free and open source (Apache 2.0); the 10-user free limit applies to the Enterprise Edition, not CE | www.psono.com (med)
- psono_ce | gartner | 4.6/5 G2 -> 4.7/5 G2 (22) | g2.com (high)
- psono_ce | vendor_loc | Germany -> Vorra, Germany | www.psono.com (high)
- psono_enterprise | enrich.cost_5u | 245 -> 0 | psono.com (med)
- psono_enterprise | enrich.g2_rating | 4.6/5 -> 4.7/5 | g2.com (high)
- psono_enterprise | free | no -> yes_limited | psono.com (high)
- psono_enterprise | free_note | Trial -> Enterprise Edition free for up to 10 users; paid above | psono.com (high)
- psono_enterprise | gartner | 4.6/5 G2 -> 4.7/5 G2 (22) | g2.com (high)
- psono_enterprise | vendor_loc | Germany -> Vorra, Germany | www.psono.com (high)
- securden_pwm | compliance | SOC 2 -> SOC 2 Type 2, ISO/IEC 27001, GDPR | www.securden.com (high)
- securden_pwm | enrich.compliance_count | 1 -> 3 | www.securden.com (high)
- securden_pwm | entra_sso | Full SAML -> Full SAML (Enterprise edition); AD/Entra ID integration from Teams | www.securden.com (high)
- securden_pwm | free_limitations[0] | Limited users on free -> 5-user cap on free Starter edition | www.securden.com (high)
- securden_pwm | free_note | Free tier for very small teams -> Starter edition free for up to 5 users | www.securden.com (high)
- securden_pwm | free_unlock | Paid $5/u/mo -> Teams / Enterprise / Enterprise PAM editions, quote-based (min 5 users, volume discounts from 30) | www.securden.com (high)
- securden_pwm | vendor_loc | USA -> Newark, Delaware, USA (dev office Chennai, India) | securden.com (med)
- specops_pp | enrich.hibp_integration | no (uses own breached password list, 4B+, updated daily) -> no (uses own breached password list, 6B+, updated daily) | specopssoft.com (high)
- specops_pp | enrich.languages | 1 -> 25 | specopssoft.com (med)
- specops_pp | french_ui | English only (admin console) -> Admin console English; end-user client messages in 25+ languages incl. French | specopssoft.com (med)
- specops_pp | gartner | 4.6/5 (49 reviews May 2026) -> 4.5/5 (49 reviews Nov 2026) | www.gartner.com (med)
- specops_pp | leak_detect | Built-in Breached Password Protection (4B+ leaked passwords, daily updates) -> Built-in Breached Password Protection (6B+ leaked passwords, daily updates) | specopssoft.com (high)
- vaultwarden | enrich.editor_reasoning.en | ...The patch cadence (13 advisories Feb-May 2026) is the real ops ask... -> ...The patch cadence (30 advisories Feb-Oct 2026, latest fixes in 1.37.4) is the real ops ask... | github.com (med)
- vaultwarden | free_limitations[5] | 13 security advisories Feb-May 2026 - you patch yourself -> 30 security advisories Feb-Oct 2026 (17 since May: 10 fixed in 1.37.0 on Jul 24, 7 in 1.37.4 on Oct 5, incl. one High 8.1 org m... | github.com (med)
- zoho_vault | canada_region | no -> no (regions: US, Netherlands, Ireland, India, China, Australia) | help.zoho.com (med)
- zoho_vault | entra_sso | Full -> Full (Enterprise plan only; Professional has Azure/Google user sync) | www.zoho.com (high)
- zoho_vault | free_unlock | Standard $0.99/u/mo, Pro $4.50 -> Standard $0.90/u/mo, Professional $4.50, Enterprise $7.20 (annual billing; $1 / $5 / $8 monthly) | www.costbench.com (med)
- zoho_vault | gartner | 4.3/5 -> 4.7/5 (22) | www.gartner.com (med)

### L2 (80)

- akeyless | compliance | SOC 2, ISO, FedRAMP -> SOC 2, ISO 27001, FedRAMP Class D (High), FIPS 140-3, PCI DSS, CSA STAR Level 1, DORA | www.prnewswire.com (high)
- akeyless | enrich.cost_note | Free ≤50 secrets; paid tiers quote-based -> Free: 5 clients, 500 static secrets; Enterprise quote-based | www.akeyless.io (high)
- akeyless | enrich.editor_reasoning.en | FedRAMP at L2 - strong. Free for ≤50 secrets. -> FedRAMP Class D (High) at L2 is strong. Free for 5 clients and 500 static secrets. | www.akeyless.io (med)
- akeyless | free_limitations | ["50 secrets hard cap", "Limited audit retention"] -> ["5 clients, 500 static secrets cap", "3-day audit log retention"] | www.akeyless.io (high)
- akeyless | free_note | Free for ≤50 secrets -> Free: 5 clients, 500 static secrets, 5 dynamic and 5 rotated secrets | www.akeyless.io (high)
- akeyless | free_unlock | Paid tiers from quote -> Enterprise plan, quote only | www.akeyless.io (high)
- akeyless | self_host | no -> no (Hybrid SaaS with customer-hosted gateways) | www.akeyless.io (med)
- akeyless | vendor_loc | Israel -> New York, USA / Tel Aviv, Israel | www.prnewswire.com (med)
- aws_sm | free_limitations[1] | $200 credit only for accounts created after July 15, 2025 -> Up to $200 in Free Tier credits for accounts created from July 15, 2025; free plan lasts 6 months, credits expire after 12 months | aws.amazon.com (high)
- bw_secrets_manager | cost_per_user_mo_usd | 1 -> 6 | bitwarden.com (high)
- bw_secrets_manager | cost_year_cad | 360 -> 3077 | bitwarden.com (high)
- bw_secrets_manager | enrich.cost_30u | 360 -> 3077 | bitwarden.com (high)
- bw_secrets_manager | enrich.cost_5u | 60 -> 513 | bitwarden.com (high)
- bw_secrets_manager | enrich.editor_reasoning.en | Best L2 if you have Bitwarden L1. $60-360/yr unified vendor story. -> Best L2 fit if you have Bitwarden L1. $513 to $3,077 CAD/yr (5 to 30 users, Teams) unified vendor story. | bitwarden.com (med)
- bw_secrets_manager | free_limitations | ["1 user, 2 service accounts only on free", "Limited projects on free", "Audit retention shorter"] -> ["2 users, 3 machine accounts only on free", "3 projects max on free", "No SSO, SCIM or self-host on free"] | bitwarden.com (high)
- bw_secrets_manager | free_note | Free for 1 user / 2 service accounts -> Free for 2 users, 3 projects, 3 machine accounts | bitwarden.com (high)
- bw_secrets_manager | free_unlock | Teams/Enterprise add-on ~$1/u/mo + machine accounts -> Teams $6/u/mo (20 machine accounts) or Enterprise $12/u/mo (50 machine accounts); extra machine accounts $1/mo each | bitwarden.com (high)
- bw_secrets_manager | scim | Full -> Enterprise only | bitwarden.com (high)
- bw_secrets_manager | self_host | yes -> yes (Enterprise only) | bitwarden.com (high)
- bw_secrets_manager | verdict.owner | Cheap add-on if you have Bitwarden Teams/Ent. -> $6 to $12 USD/u/mo on top of Password Manager. Not a cheap add-on. | bitwarden.com (med)
- conductorone | enrich.cost_note | Quote-based. ~$6-10 USD/u/mo. -> Quote-based (Platform or Flex pricing). No public per-user price. | www.c1.ai (high)
- conductorone | enrich.vendor_url | https://www.conductorone.com/ -> https://www.c1.ai/ | www.conductorone.com (high) [via _VENDOR_URL_BACKFILL]
- conductorone | free_note | Quote-based; ~$6-10 USD/u/mo. -> Quote-based: Platform (SKU) or Flex (usage) pricing, Pro or Advanced level. No public per-user price. | www.c1.ai (high)
- conductorone | name | ConductorOne -> C1.ai (formerly ConductorOne) | www.c1.ai (high)
- conductorone | tier_limitations | ["Newer entrant (founded 2020)", "Mid-market and above pricing"] -> ["Newer entrant (founded 2020)", "Mid-market and above pricing", "Acquired by Workday (Nov 2026); roadmap and packaging may cha... | www.c1.ai (high)
- conductorone | vendor | ConductorOne -> C1.ai, a Workday company (ConductorOne, LLC) | www.c1.ai (high)
- conductorone | vendor_loc | Portland, OR, USA -> Portland, OR, USA (parent Workday: Pleasanton, CA) | www.c1.ai (med)
- conductorone | verdict.owner | Mid-market access governance. New category - evaluate against opal.dev, Apono. -> Mid-market access governance, now part of Workday (Nov 2026). Evaluate against opal.dev, Apono. | www.c1.ai (med)
- conjur_ent | name | CyberArk Conjur Enterprise -> CyberArk Secrets Manager, Self-Hosted / SaaS (formerly Conjur Enterprise / Conjur Cloud) | www.cyberark.com (high)
- conjur_ent | vendor | CyberArk -> CyberArk (Palo Alto Networks) | www.paloaltonetworks.com (high)
- conjur_ent | vendor_loc | Newton, MA / Israel -> Newton, MA / Israel (parent Palo Alto Networks: Santa Clara, CA) | www.paloaltonetworks.com (med)
- conjur_oss | free_unlock | Conjur Enterprise quote -> CyberArk Secrets Manager, Self-Hosted (formerly Conjur Enterprise) quote | www.cyberark.com (high)
- conjur_oss | vendor | CyberArk -> CyberArk (Palo Alto Networks) | www.paloaltonetworks.com (high)
- conjur_oss | vendor_loc | Newton, MA / Israel -> Newton, MA / Israel (parent Palo Alto Networks: Santa Clara, CA) | www.paloaltonetworks.com (med)
- doppler | canada_region | yes -> no (GCP us-central1 only) | docs.doppler.com (high)
- doppler | enrich.audit_log_retention | 1 year -> 90 days (Team), custom (Enterprise) | www.doppler.com (high)
- doppler | free_limitations[0] | Hard cap at 3 users on Free -> 3 users free on Developer; extra users $8/user/mo | www.doppler.com (high)
- doppler | free_limitations[2] | No audit logs on Free -> 3 days of activity logs on Developer | www.doppler.com (high)
- doppler | free_note | Free for ≤3 users -> Developer plan: free for 3 users, $8/mo per additional user | www.doppler.com (high)
- doppler | ha_arch | Multi-region AWS -> GCP us-central1, primary + failover compute, Cloud SQL | docs.doppler.com (high)
- doppler | scim | Full -> Enterprise plan only | www.doppler.com (high)
- doppler | self_host | no -> no (Enterprise offers Doppler On-prem) | www.doppler.com (med)
- doppler | verdict.cloud | AWS multi-region. -> GCP us-central1 with failover. | docs.doppler.com (high)
- gcp_sm | enrich.product_url | https://cloud.google.com/secret-manager -> https://cloud.google.com/security/products/secret-manager | cloud.google.com (med)
- hcp_vault | cost_year_cad | 4000 -> 7693 | www.ibm.com (med)
- hcp_vault | enrich.cost_30u | 4000 -> 7693 | www.ibm.com (med)
- hcp_vault | enrich.cost_5u | 660 -> 7693 | www.ibm.com (med)
- hcp_vault | free_limitations | ["Free tier limited cluster size", "Free tier shared infra"] -> ["No permanent free tier; $500 trial credit only", "Development tier is the entry cluster size"] | www.ibm.com (med)
- hcp_vault | free_note | $50 credit -> $500 trial credit across HCP (North America customers) | www.hashicorp.com (high)
- hcp_vault | free_unlock | Paid clusters from $0.03/hr (~$260+/mo) -> Development $0.616/hr (~$450 USD/mo); Essentials from $1.578/hr; Standard from $1.843/hr; plus $72.92 per client/mo on Essentia... | www.ibm.com (high)
- hcp_vault | name | HCP Vault (managed) -> HCP Vault Dedicated (IBM Vault Dedicated) | www.ibm.com (med)
- infisical_cloud | canada_region | yes -> no (US and EU regions only) | infisical.com (high)
- infisical_cloud | cost_per_user_mo_usd | 18 -> 20 | infisical.com (high)
- infisical_cloud | cost_year_cad | 7200 -> 10258 | infisical.com (high)
- infisical_cloud | enrich.audit_log_retention | 1 year -> 30 days (Pro), 90 days (Advanced), custom (Enterprise) | infisical.com (high)
- infisical_cloud | enrich.cm_encryption | e2e -> Server-side AES-256 (not e2e) | infisical.com (med)
- infisical_cloud | enrich.cost_30u | 7200 -> 10258 | infisical.com (high)
- infisical_cloud | enrich.cost_5u | 1200 -> 1710 | infisical.com (high)
- infisical_cloud | enrich.editor_reasoning.en | $216/u/yr is steep when SH is identical and free. -> $240 USD/identity/yr is steep when the self-hosted core is free (SH needs an Enterprise license for SSO/SCIM). | infisical.com (med)
- infisical_cloud | free_limitations | ["Limited projects/users on free", "Audit retention shorter"] -> ["Free: 5 identities, 3 environments, 10 secret syncs", "No audit log retention, SAML SSO or SCIM on Free"] | infisical.com (high)
- infisical_cloud | free_unlock | Pro $18/u/mo or Enterprise quote -> Pro $20/identity/mo (annual) or $23 monthly; Advanced $40; Enterprise quote | infisical.com (high)
- infisical_cloud | scim | Full -> Enterprise plan only | infisical.com (high)
- infisical_cloud | verdict.ciso | SOC 2 + e2e encrypted. Strong. -> SOC 2 + server-side AES-256 encryption (not e2e). Strong. | infisical.com (med)
- infisical_cloud | verdict.owner | $7,200 CAD/yr for 30 - pricey. SH usually wins. -> $10,258 CAD/yr for 30 on Pro. Pricey. SH usually wins. | infisical.com (high)
- infisical_sh | enrich.cm_encryption | e2e -> Server-side AES-256 (not e2e) | infisical.com (med)
- infisical_sh | enrich.editor_reasoning.en | MIT, all features unlocked, no tier gating, K8s-friendly. An established homelab default. -> MIT core, K8s-friendly. SSO, SCIM and gateways need an Enterprise license. An established homelab default. | infisical.com (med)
- infisical_sh | entra_sso | Full SAML -> SAML SSO requires Enterprise license on self-host | infisical.com (high)
- infisical_sh | free_limitations | ["You run the infra"] -> ["You run the infra", "SSO, SCIM and gateways need a paid Enterprise license"] | infisical.com (high)
- infisical_sh | free_note | All features, unlimited users - MIT license, no feature gating -> Core platform MIT licensed and free to self-host. Enterprise features (SSO, gateways, SCIM) require a paid Enterprise license | infisical.com (high)
- infisical_sh | oss | MIT -> MIT (core); Enterprise features under paid license | infisical.com (med)
- infisical_sh | scim | Full -> Enterprise license only | infisical.com (med)
- infisical_sh | verdict.ciso | MIT-licensed, no gating, e2e encrypted. Strong story for API secrets. -> MIT core, but SSO and SCIM are gated behind an Enterprise license. Server-side AES-256 encryption (not e2e). Still a strong sto... | infisical.com (med)
- keeper_secrets | compliance | FedRAMP High, SOC 2, ISO 27001 -> FedRAMP High (Keeper Security Government Cloud only), SOC 2, ISO 27001 | www.prnewswire.com (high)
- op_developer | enrich.cost_note | Free with 1Password Business ($7.99/u/mo for L1) -> Free with 1Password Business ($8.99/u/mo for L1) | 1password.com (high)
- op_developer | enrich.vendor_url | https://developer.1password.com/ -> https://www.1password.dev/ | developer.1password.com (high) [via _VENDOR_URL_BACKFILL]
- op_developer | free_unlock | Included in 1P Business $7.99/u/mo -> Included in 1P Business $8.99/u/mo (billed yearly) | 1password.com (high)
- vault_oss | enrich.mfa_methods | Enterprise only -> Login MFA in Community; Step-up MFA Enterprise only | developer.hashicorp.com (high)
- vault_oss | free_limitations[6] | MFA = Enterprise only -> Step-up MFA = Enterprise only (Login MFA is in Community) | developer.hashicorp.com (high)
- vault_oss | free_unlock | HCP Vault (managed) from $0.03/hr or Vault Enterprise quote -> HCP Vault Dedicated from $0.616/hr (Development tier) or Vault Enterprise quote | www.ibm.com (high)
- vault_oss | name | HashiCorp Vault OSS -> HashiCorp Vault Community Edition | developer.hashicorp.com (med)

### L3 (69)

- authentik | free_unlock | Enterprise quote -> Enterprise $5 USD/internal user/mo ($0.02/external user), billed annually; Enterprise Plus from $20k/yr | goauthentik.io (high)
- authentik | ha_arch | Postgres + Redis replication possible -> PostgreSQL only (Redis removed in 2025.10); Postgres replication possible | goauthentik.io (high)
- authentik | vendor | Authentik Security -> Authentik Security Inc. | goauthentik.io (med)
- authentik | verdict.infra | Postgres + Redis + Authentik. ~300MB RAM. -> Postgres + Authentik (no Redis since 2025.10). Minimum 2 CPU cores and 2 GB RAM. | docs.goauthentik.io (high)
- cyberark_workforce_identity | enrich.reviews_count | 180 -> 184 | www.gartner.com (med)
- cyberark_workforce_identity | vendor | CyberArk Software -> CyberArk (Palo Alto Networks) | www.paloaltonetworks.com (high)
- cyberark_workforce_identity | vendor_loc | Newton, MA, USA / Petach-Tikva, Israel -> Newton, MA, USA / Petach-Tikva, Israel (parent Palo Alto Networks: Santa Clara, CA) | www.paloaltonetworks.com (med)
- entra_free | free_limitations[0] | SSO limited to 10 cloud apps per user -> (remove) Free includes unlimited SSO across any SaaS app | www.microsoft.com (high)
- entra_free | free_unlock | Entra P1 ($6 USD/u/mo) for SSPR with AD writeback + Conditional Access. Or M365 Business Premium/E3 (P1 bundled). -> Entra P1 ($7 USD/u/mo) for SSPR with AD writeback + Conditional Access. Or M365 Business Premium/E3 (P1 bundled). | www.microsoft.com (high)
- entra_free | gartner | Leader Access Management MQ -> Leader, Gartner MQ for Access Management 2025 (9th time) | www.microsoft.com (high)
- entra_p1 | cost_per_user_mo_usd | 6 -> 7 | www.microsoft.com (high)
- entra_p1 | cost_year_cad | 2920 -> 3590 | www.microsoft.com (high)
- entra_p1 | enrich.cost_30u | 2920 -> 3590 | www.microsoft.com (high)
- entra_p1 | enrich.cost_5u | 487 -> 598 | www.microsoft.com (high)
- entra_p1 | enrich.cost_note | Standalone: $6 USD/u/mo. INCLUDED IN: M365 Business Premium, M365 E3, M365 F1, M365 F3, EMS E3. NOT in Business Basic/Standard ... -> Standalone: $7 USD/u/mo (was $6 before July 1 2026). INCLUDED IN: M365 Business Premium, M365 E3, M365 F1, M365 F3, EMS E3. NOT... | www.microsoft.com (med)
- entra_p1 | tier_unlock | Entra P2 ($9 USD/u/mo) for Identity Protection + PIM + access reviews. Bundled in M365 E5. -> Entra P2 ($10 USD/u/mo) for Identity Protection + PIM + access reviews. Bundled in M365 E5. | www.microsoft.com (high)
- entra_p1 | verdict.owner | $2,920 CAD/yr for 30 - or included free if on M365 Business Premium / E3. -> $3,590 CAD/yr for 30, or included if on M365 Business Premium / E3. | www.microsoft.com (high)
- entra_p2 | cost_per_user_mo_usd | 9 -> 10 | www.microsoft.com (high)
- entra_p2 | cost_year_cad | 4380 -> 5129 | www.microsoft.com (high)
- entra_p2 | enrich.cost_30u | 4380 -> 5129 | www.microsoft.com (high)
- entra_p2 | enrich.cost_5u | 730 -> 855 | www.microsoft.com (high)
- entra_p2 | enrich.cost_note | Standalone: $9 USD/u/mo. INCLUDED IN: M365 E5, EMS E5. NOT in M365 E3 (must add standalone or upgrade to E5). For seats needing... -> Standalone: $10 USD/u/mo (was $9 before July 1 2026). INCLUDED IN: M365 E5, EMS E5. NOT in M365 E3 (must add standalone or upgr... | www.microsoft.com (med)
- entra_p2 | enrich.editor_reasoning.en | Identity Protection + PIM + access reviews. Maximum identity security. INCLUDED in M365 E5 ($57 → $60 after July 2026) and EMS ... -> Identity Protection + PIM + access reviews. Maximum identity security. INCLUDED in M365 E5 ($60 since July 2026) and EMS E5. St... | www.microsoft.com (med)
- entra_p2 | verdict.owner | $4,380 CAD/yr for 30, or included in M365 E5. -> $5,129 CAD/yr for 30, or included in M365 E5. | www.microsoft.com (high)
- freeipa | enrich.mfa_methods | Kerberos, OTP -> Kerberos, OTP, FIDO2 passkeys | www.freeipa.org (high)
- freeipa | passkey | FIDO2/WebAuthn via Keycloak federation -> Native FIDO2 passkey authentication since FreeIPA 4.11 (physical FIDO2 devices, SSSD 2.9.1+) | www.freeipa.org (high)
- google_cloud_identity | enrich.cost_note | Cloud Identity Free: $0. Premium: $6 USD/u/mo. Bundled with Workspace business/enterprise plans. -> Cloud Identity Free: $0 (50 licenses by default). Premium: $6 USD/u/mo annual, $7.20 flexible. Bundled with Workspace business/... | docs.cloud.google.com (high)
- google_cloud_identity | enrich.product_url | https://cloud.google.com/identity -> https://docs.cloud.google.com/identity/docs | cloud.google.com (med)
- google_cloud_identity | free_note | Cloud Identity Free: basic SSO. Cloud Identity Premium ($6 USD/u/mo): full features. Workspace business plans include it. -> Cloud Identity Free: basic SSO, 50 user licenses by default (more on request). Cloud Identity Premium: $6 USD/u/mo on an annual... | docs.cloud.google.com (high)
- jumpcloud | breaches | None -> Yes: June-July 2023 nation-state spearphishing intrusion; small set of customers targeted; all admin API keys reset | techcrunch.com (high)
- jumpcloud | cost_per_user_mo_usd | 9 -> 11 | jumpcloud.com (med)
- jumpcloud | cost_year_cad | 4400 -> 5642 | jumpcloud.com (med)
- jumpcloud | enrich.cost_30u | 4400 -> 5642 | jumpcloud.com (med)
- jumpcloud | enrich.cost_5u | 730 -> 940 | jumpcloud.com (med)
- jumpcloud | free_unlock | Paid from $9/u/mo -> SSO Package $11/u/mo (annual) or $13 monthly; Device Management $9; Device Identity Management $13; Platform tiers on quote | jumpcloud.com (high)
- jumpcloud_directory | breaches | None publicly disclosed -> Yes: June-July 2023 nation-state spearphishing intrusion; small set of customers targeted; all admin API keys reset | techcrunch.com (high)
- jumpcloud_directory | cost_year_cad | 1200 -> 5642 | jumpcloud.com (med)
- jumpcloud_directory | enrich.cost_note | Free ≤10u/devices; A La Carte ~$11/u/mo per module. -> SSO Package $11/u/mo (annual); a la carte modules $3 to $5/u/mo each. Free tier not shown on the pricing page (see unverifiable). | jumpcloud.com (med)
- jumpcloud_directory | free_unlock | A La Carte ~$11 USD/u/mo per module -> A la carte modules $3 to $5 USD/u/mo each (annual); SSO Package $11; Device Identity Management $13 | jumpcloud.com (high)
- keycloak | free_note | Apache 2.0, Red Hat backed -> Apache 2.0, CNCF incubating project, Red Hat backed | www.keycloak.org (high)
- keycloak | free_unlock | Red Hat SSO support quote -> Red Hat build of Keycloak subscription quote | access.redhat.com (med)
- keycloak | passkey | Enterprise WebAuthn policies -> Yes (WebAuthn passkeys with conditional UI and discoverable-credential policy) | www.keycloak.org (med)
- keycloak | scim | Yes -> Yes (native SCIM API supported since 26.8, Oct 2026) | www.keycloak.org (high)
- okta | cost_per_user_mo_usd | 2 -> 6 | www.okta.com (high)
- okta | cost_year_cad | 1200 -> 3077 | www.okta.com (high)
- okta | enrich.cost_30u | 1200 -> 3077 | www.okta.com (high)
- okta | enrich.cost_5u | 200 -> 2137 | www.okta.com (med)
- okta | enrich.vendor_url | https://www.okta.com/products/single-sign-on-customer-identity/ -> https://www.okta.com/ | www.okta.com (med) [via _VENDOR_URL_BACKFILL]
- okta | free_note | Developer tier -> 30-day free trial; Integrator Free Plan for non-production (up to 10 MAU) | www.okta.com (high)
- okta | free_unlock | Workforce SSO from $2/u/mo, full Workforce $6+ -> Starter $6/u/mo, Core Essentials $14, Essentials $17, Professional and Enterprise quote; $1,500 USD annual minimum | www.okta.com (high)
- okta | gartner | Leader Access Management MQ -> Leader, Gartner MQ for Access Management 2025 (9th consecutive year) | www.okta.com (high)
- onelogin | breaches | May 2017 (US-Mexico region: unauthorized access to internal AWS account). Remediation: rotated all keys, implemented additional... -> May 2017 (US data region: unauthorized access to internal AWS account). Remediation: rotated all keys, implemented additional c... | nhimg.org (med)
- onelogin | cost_1000u | 48000 -> 36000 | www.onelogin.com (high)
- onelogin | cost_300u | 14400 -> 10800 | www.onelogin.com (high)
- onelogin | cost_30u | 1440 -> 1080 | www.onelogin.com (high)
- onelogin | cost_5u | 240 -> 180 | www.onelogin.com (high)
- onelogin | cost_per_user_mo_usd | 4 -> 3 | www.onelogin.com (high)
- onelogin | enrich.cost_note | Starter ~$4/u/mo (Cloud), Enterprise ~$8/u/mo. 14-day free trial. -> Basic $3/u/mo, Essentials $6/u/mo, Business $10/u/mo. Free trial available. | www.onelogin.com (med)
- onelogin | enrich.cost_per_user_mo_usd | 4 -> 3 | www.onelogin.com (high)
- onelogin | free_note | Starter ~$4/u/mo, Enterprise ~$8/u/mo. Pricing in USD; CAD ~1.38x. -> Basic $3/u/mo, Essentials $6/u/mo, Business $10/u/mo. Pricing in USD; CAD ~1.42x. | www.onelogin.com (high)
- onelogin | vendor | One Identity (Quest Software / Clearlake Capital) -> One Identity (separating from Quest Software into an independent company, announced June 2026) | www.itpro.com (med)
- onelogin | vendor_loc | San Francisco, CA, USA (HQ One Identity: Aliso Viejo, CA) -> San Francisco, CA, USA (HQ One Identity: Cork, Ireland, announced June 2026) | www.itpro.com (med)
- redhat_idm | enrich.mfa_methods | Kerberos, OTP, WebAuthn (via Keycloak federation) -> Kerberos, OTP, FIDO2 passkeys, WebAuthn (via Keycloak federation) | www.freeipa.org (med)
- redhat_idm | passkey | FIDO2/WebAuthn via Keycloak federation -> Native FIDO2 passkey authentication (FreeIPA 4.11+ lineage, via SSSD); WebAuthn for web apps via Keycloak | www.freeipa.org (med)
- rhbk_keycloak | scim | yes -> not yet in supported builds (RHBK 26.6; upstream SCIM API became supported in Keycloak 26.8) | www.keycloak.org (med)
- stytch | enrich.cost_note | 10K MAU free; $0.01/MAU Essentials, $0.05/MAU B2B. -> 10K MAU free on Pay as you go; usage-based beyond; extra SSO/SCIM connection $125. | stytch.com (high)
- stytch | free_note | 10,000 monthly active users free. Essentials at $0.01/MAU consumer, $0.05/MAU B2B. -> 10,000 monthly active users and AI agents free on Pay as you go, with 5 SSO or SCIM connections and 1,000 M2M tokens. Usage-bas... | stytch.com (high)
- stytch | free_unlock | Essentials starts at $0.01/MAU -> Pay as you go from $0/mo, usage-based (extra SSO/SCIM connection $125); Enterprise custom | stytch.com (high)
- stytch | scim | yes (B2B tier) -> yes (5 SSO/SCIM connections included, $125 per additional) | stytch.com (high)

### L4 (25)

- avatier_pwm | compliance | SOC 2, FedRAMP -> SOC 2 Type 2, ISO 27001:2022, HIPAA | trust.avatier.com (high)
- avatier_pwm | enrich.reviews_count | 279 -> 8 | www.gartner.com (med)
- avatier_pwm | gartner | 4.1/5 (279) IGA focus -> 4.7/5 (8) Password Mgmt; 4.5/5 (16) Identity Anywhere IGA | www.gartner.com (high)
- avatier_pwm | vendor_loc | USA -> Pleasanton, CA, USA | www.avatier.com (high)
- entra_sspr | enrich.cost_note | Free for cloud users; AD writeback needs P1 -> Reset included with M365 Business Standard/Premium or Entra P1/P2; AD writeback needs Business Premium or P1 ($7 USD, CAD $9.50... | learn.microsoft.com (high)
- entra_sspr | free_limitations[0] | Free Entra: cloud users only - NO on-prem AD writeback -> Free Entra: password change only for cloud users, no forgotten-password reset and no on-prem AD writeback | learn.microsoft.com (high)
- entra_sspr | free_note | Cloud users only on Entra Free; AD writeback requires P1 -> Entra Free: cloud-user password change only. Cloud-user reset needs M365 Business Standard/Premium or P1; AD writeback needs Bu... | learn.microsoft.com (high)
- entra_sspr | free_unlock | Entra P1 ($6/u/mo) - AD writeback. Entra P2 - risk-based. -> Entra P1 ($7 USD/u/mo, CAD $9.50) or M365 Business Premium: AD writeback. Entra P2 ($10 USD/u/mo, CAD $13.60): risk-based. | www.microsoft.com (high)
- entra_sspr | passkey | Yes -> No (passkeys are not an SSPR reset method; methods are Authenticator, OATH tokens, SMS, voice, email OTP) | learn.microsoft.com (med)
- entra_sspr | verdict.owner | Free if you have right M365 SKU. Otherwise $6/u/mo P1. -> Free if you have right M365 SKU. Otherwise $7 USD/u/mo P1 (CAD $9.50). | www.microsoft.com (high)
- fastpass_sspr | compliance | SOC 2 -> SOC 2 Type I, Cyber Essentials Plus | www.fastpasscorp.com (high)
- fastpass_sspr | vendor | FastPass Corp -> FastPassCorp A/S | www.fastpasscorp.com (high)
- fastpass_sspr | vendor_loc | Denmark -> Copenhagen, Denmark | www.fastpasscorp.com (high)
- manageengine_sspr | breaches | None -> No vendor breach disclosed; product has a history of exploited flaws (CVE-2021-40539, CISA KEV) and 2026 High-severity advisori... | www.manageengine.com (high)
- manageengine_sspr | cost_year_cad | 1300 -> 810 | www.manageengine.com (med)
- manageengine_sspr | enrich.cost_30u | 1300 -> 810 | www.manageengine.com (med)
- manageengine_sspr | free_unlock | Standard from ~$1,295/yr for 50 users -> Standard from $595 USD/yr for 500 users; Professional from $1,195 USD/yr for 500 users | www.manageengine.com (high)
- manageengine_sspr | verdict.owner | ~$1,300 CAD/yr - cheaper than Specops. -> About $810 CAD/yr (Standard, 500-user tier), cheaper than Specops. | www.manageengine.com (med)
- portalguard | enrich.product_url | https://www.portalguard.com/ -> https://www.bio-key.com/portalguard-2/ | www.portalguard.com (high) [via _VENDOR_URL_BACKFILL]
- sailpoint_pwd_mgmt | breaches | None publicly disclosed -> April 20, 2026: unauthorized access to a subset of SailPoint GitHub repositories via a third-party app flaw (SEC 8-K, May 2026)... | www.securityweek.com (high)
- sailpoint_pwd_mgmt | vendor | SailPoint Technologies -> SailPoint, Inc. (Nasdaq: SAIL) | www.securityweek.com (med)
- specops_ureset | enrich.year_founded | 2002 -> 2001 | specopssoft.com (high)
- specops_ureset | vendor | Specops Software -> Specops Software (Outpost24) | specopssoft.com (high)
- specops_ureset | vendor_loc | Sweden -> Stockholm, Sweden | specopssoft.com (high)
- specops_ureset | verdict.it | Best for hybrid AD + Entra (since 2024 supports cloud-only too). -> Best for hybrid AD + Entra (cloud-only Entra ID support added August 2025). | www.businesswire.com (high)

### L5 (66)

- bw_send | breaches | None -> No vault breach. April 22, 2026: malicious @bitwarden/cli 2026.4.0 briefly published to npm via the Checkmarx supply chain camp... | community.bitwarden.com (high)
- bw_send | free_limitations | ["Free: text only, no files", "Free: no password protection on Send", "Free: max 7-day expiry"] -> ["Free: text only, no files", "Free: no email-verification ('Specific people') Sends", "All plans: 31-day max lifespan, 1,000-c... | bitwarden.com (high)
- bw_send | free_unlock | Premium ($1.65/u/mo) or any paid org plan: + files, password, custom expiry -> Premium ($1.65 USD/mo, $19.80/yr) or any paid org plan: + file Sends (500 MB), email-verified recipients | bitwarden.com (high)
- hemmelig | enrich.editor_reasoning.en | Best-looking UI. Norwegian privacy. Client-side encrypted. -> Best-looking UI. Client-side encrypted (AES-256-GCM). Self-host repo archived Oct 2026 and license is no longer MIT, so treat a... | github.com (med)
- hemmelig | free_limitations | [] -> ["Self-host repo archived Oct 5, 2026: no further upstream fixes", "License forbids running it as a competing SaaS"] | github.com (high)
- hemmelig | oss | MIT -> O'Saasy License (modified MIT, no competing SaaS; not OSI-approved) | github.com (high)
- hemmelig | type | SH OSS Free -> SH source-available Free (repo archived Oct 2026) | github.com (high)
- hemmelig | vendor | Hemmelig community -> Bjarne Oeverli (HemmeligOrg) | github.com (high)
- hemmelig | verdict.infra | Node + Redis. -> Node/TypeScript + SQLite (Prisma) in v7. | raw.githubusercontent.com (med)
- keeper_one_time_share | compliance | FedRAMP High -> FedRAMP High (Dec 2025), GovRAMP High, SOC 2 Type 2, ISO 27001/27017/27018 | www.fedramp.gov (high)
- keeper_one_time_share | enrich.product_url | https://docs.keeper.io/en/v/user-guides/one-time-share -> https://docs.keeper.io/en/user-guides/one-time-share | docs.keeper.io (high)
- keeper_one_time_share | verdict.it | Time-limited. -> Time-limited (1 hour to 180 days), device-locked, optional two-way editing. | docs.keeper.io (med)
- onetimesecret | canada_region | yes (SH) -> yes (ca.onetimesecret.com, Toronto data center on DigitalOcean; also SH) | docs.onetimesecret.com (high)
- onetimesecret | entra_sso | no -> Team Plus (SSO) | docs.onetimesecret.com (med)
- onetimesecret | free_limitations | ["No audit log per view", "No custom branding"] -> ["One custom domain only", "No SSO or team management (Team Plus)"] | docs.onetimesecret.com (med)
- onetimesecret | free_unlock | Paid: branding, analytics, API limits -> Identity Plus 35 EUR/mo: unlimited custom domains, full API. Team Plus 125 EUR/mo: SSO, team management | onetimesecret.com (high)
- onetimesecret | vendor | OneTimeSecret -> Onetime Secret (Delano Mandelbaum) | onetimesecret.com (med)
- op_item_sharing | enrich.product_url | https://1password.com/blog/item-sharing/ -> https://support.1password.com/share-items/ | support.1password.com (med)
- password_pusher | canada_region | yes (SH) -> yes (SH only; hosted regions are EU, US, AU) | eu.pwpush.com (high)
- password_pusher | cost_year_cad | 130 -> 258 | eu.pwpush.com (med)
- password_pusher | enrich.audit_log_retention | Pro only -> All plans | eu.pwpush.com (med)
- password_pusher | enrich.cost_note | Free SaaS/SH; Pro $9/mo for audit + branding + SSO -> Free SaaS/SH; Solo $19/mo branding, Team $29/mo, Organization $49/mo adds OIDC SSO (USD) | eu.pwpush.com (high)
- password_pusher | enrich.editor_reasoning.en | Unique: audit log per secret view (Pro). Server-side encrypted (not e2e). -> Audit log per secret view on all plans. Server-side encrypted (not e2e). | eu.pwpush.com (med)
- password_pusher | entra_sso | Pro -> Organization plan (OIDC) | eu.pwpush.com (high)
- password_pusher | free_limitations | ["No audit log per view on free SaaS", "No branding on free", "No SSO on free"] -> ["No custom branding or custom domain on free", "No SSO on free (Organization plan only)"] | eu.pwpush.com (med)
- password_pusher | free_unlock | Pro ~$9/mo: audit, branding, SSO, API -> Solo $19 USD/mo ($190/yr): branding, custom domain. Team $29/mo (3 users). Organization $49/mo (5 users): OIDC SSO | eu.pwpush.com (high)
- password_pusher | oss | MIT -> Apache 2.0 | github.com (high)
- password_pusher | vendor | Password Pusher (Pglombardo) -> Apnotic, LLC (Peter Giacomo Lombardo) | github.com (high)
- password_pusher | verdict.it | Audit log per view (Pro) - unique. -> Audit log per view on all hosted plans. | eu.pwpush.com (med)
- password_pusher | verdict.owner | Pro $9/mo for audit logging makes it business-grade. -> Audit logs are on every plan; Solo $19 USD/mo adds branding, Organization $49/mo adds SSO. | eu.pwpush.com (high)
- scrt_link | canada_region | no (EU) -> no (Switzerland) | scrt.link (med)
- scrt_link | cost_year_cad | 130 -> 82 | scrt.link (med)
- scrt_link | enrich.cost_note | Free single-view; paid for API/multi-view/Slack -> Free 150 chars/24h; Secret $1/mo, Top Secret $5/mo (API); Business quote | scrt.link (high)
- scrt_link | enrich.editor_reasoning.en | Client-side encrypted. Slack integration in paid. EU. -> Client-side encrypted. Open source (MIT). API on Top Secret tier. Switzerland. | scrt.link (med)
- scrt_link | free_limitations | ["Single view only on free", "Basic expiry on free", "No API on free"] -> ["150-character text limit on free", "24-hour max retention on free", "No password protection or read receipts on free", "No AP... | scrt.link (high)
- scrt_link | free_note | Free: single view only -> Free (Confidential): 150 characters, 10 MB files, 24h retention | scrt.link (high)
- scrt_link | free_unlock | Paid: Slack integration, API, multiple views -> Secret $1 USD/mo ($12/yr): 100k chars, 1 GB files, password, read receipts, 7-day retention. Top Secret $5/mo ($60/yr): API, br... | scrt.link (high)
- scrt_link | oss | no -> MIT (code; creatives CC BY-NC-ND) | github.com (high)
- scrt_link | vendor | scrt.link -> SANTiHANS GmbH | scrt.link (high)
- scrt_link | vendor_loc | Europe -> Switzerland | scrt.link (high)
- scrt_link | verdict.cloud | EU vendor. -> Swiss vendor. | scrt.link (high)
- scrt_link | verdict.it | Slack integration in paid. -> API, CLI and browser extension on Top Secret. | scrt.link (med)
- scrt_link | verdict.owner | Paid tier for API + Slack. -> Top Secret tier ($5 USD/mo) for API. | scrt.link (med)
- vaulted_fyi | compliance | SOC 2 -> None stated | vaulted.fyi (high)
- vaulted_fyi | cost_year_cad | 60 -> 0 | vaulted.fyi (high)
- vaulted_fyi | enrich.audit_log_retention | Paid -> no (planned for Enterprise) | vaulted.fyi (high)
- vaulted_fyi | enrich.cli_tool | false -> yes (vaulted CLI, Homebrew tap) | github.com (med)
- vaulted_fyi | enrich.cost_30u | 60 -> 0 | vaulted.fyi (high)
- vaulted_fyi | enrich.editor_reasoning.en | Modern SaaS. Client-side AES-256-GCM. SOC 2. -> Modern SaaS by a solo developer. Client-side AES-256-GCM. No compliance attestations. | vaulted.fyi (high)
- vaulted_fyi | enrich.languages | 5 -> 1 | vaulted.fyi (med)
- vaulted_fyi | enrich.public_api | Paid -> yes (REST API, CLI, GitHub Action on free) | vaulted.fyi (high)
- vaulted_fyi | entra_sso | Paid -> no (SSO/SAML planned for Enterprise) | vaulted.fyi (high)
- vaulted_fyi | free_limitations | ["Lower view counts free", "No branding free"] -> ["1,000 characters per secret", "View limits of 1, 3, 5 or 10", "No branding, SSO, teams or audit logs yet (Enterprise, coming ... | vaulted.fyi (high)
- vaulted_fyi | free_note | Free + paid -> Free only today; Enterprise tier 'Coming Soon' | vaulted.fyi (high)
- vaulted_fyi | free_unlock | Paid -> Enterprise (coming soon, custom pricing): SSO/SAML, audit logs, branding, self-host option | vaulted.fyi (high)
- vaulted_fyi | french_ui | Multi -> No (English only) | vaulted.fyi (med)
- vaulted_fyi | sla | 99.9% -> None stated | vaulted.fyi (high)
- vaulted_fyi | vendor | Vaulted.fyi -> Maxim Novak (independent developer) | vaulted.fyi (high)
- vaulted_fyi | verdict.owner | Affordable Pro tier. -> Free today; no paid tier available yet. | vaulted.fyi (high)
- yopass | enrich.cost_note | Free SH; Go binary + Redis (~30 MB) -> Free SH (Apache 2.0); Go binary + Memcached/Redis/Valkey. Business license needed for OIDC, theming, audit logging, secret requ... | raw.githubusercontent.com (high)
- yopass | free_limitations | [] -> ["OIDC login, audit logging, theming, secret requests, read receipts and webhooks need a paid Yopass license", "File uploads ov... | raw.githubusercontent.com (high)
- yopass | free_unlock | n/a -> Yopass business license (pricing at yopass.se) | raw.githubusercontent.com (med)
- yopass | ha_arch | Stateless + Redis -> Stateless + Memcached (default), Redis or Valkey | raw.githubusercontent.com (high)
- yopass | oss | MIT -> Apache 2.0 | github.com (high)
- yopass | verdict.ciso | Client-side PGP/AES-256. Server never sees plaintext. CISO favorite. -> Client-side OpenPGP encryption. Server never sees plaintext. CISO favorite. | github.com (med)
- yopass | verdict.infra | Go binary + Redis. -> Go binary + Memcached (default), Redis or Valkey. | github.com (high)

### L6 (38)

- ad_cs | enrich.post_quantum_ready | no -> yes (ML-DSA on Windows Server 2025 with the 2026-05 update KB5087539) | learn.microsoft.com (high)
- appviewx_avx_one | enrich.editor_reasoning.en | Strong on PQC and 47-day cert validity mandate. Faster iteration than Venafi post-CyberArk acquisition. Mid-enterprise to large. -> Strong on PQC and the 47-day cert validity schedule. Faster iteration than Venafi (now Palo Alto Networks). Mid-enterprise to l... | www.paloaltonetworks.com (med)
- appviewx_avx_one | vendor | AppViewX -> AppViewX (Haveli Investments portfolio company) | www.appviewx.com (high)
- appviewx_avx_one | verdict.ciso | Strong on PQC readiness and 47-day cert validity mandate (CA/B Forum 2024 ballot). Faster iteration than Venafi post-CyberArk a... -> Strong on PQC readiness and the 47-day cert validity schedule (CA/B Forum ballot SC-081v3, passed April 11, 2025: 200 days from... | cabforum.org (high)
- digicert_certcentral | breaches | None publicly disclosed (major public CA) -> April 2026: support-analyst endpoints compromised via malicious chat attachment; attacker obtained EV code signing certs, 60 ce... | bugzilla.mozilla.org (high)
- digicert_certcentral | verdict.ciso | Major public CA + CLM in one vendor. Strong for organizations issuing many public TLS certs. -> Major public CA + CLM in one vendor. Strong for organizations issuing many public TLS certs. Public TLS capped at 199 days sinc... | www.digicert.com (med)
- google_trust_services | enrich.product_url | https://cloud.google.com/certificate-manager -> https://docs.cloud.google.com/certificate-manager/docs/public-ca | cloud.google.com (high)
- lets_encrypt | breaches | None since 2015 launch -> No breach. May 8, 2026 compliance incident: Gen Y cross-signed subordinate CAs lacked the serverAuth EKU; issuance paused about... | community.letsencrypt.org (high)
- lets_encrypt | verdict.infra | 90-day cert lifetime (moving to 45 days by 2028). 6-day shortlived option since Jan 2026. -> 90-day default lifetime today. 45-day opt-in (tlsserver profile) since May 13, 2026; default drops to 64 days on Feb 10, 2027 a... | letsencrypt.org (high)
- sectigo_certificate_manager | gartner | 2026 G2 Leader in CLM; 2025 Cybersecurity Excellence Award (CLM category) -> G2 Summer 2026 Leader in CLM and SSL/TLS Certificate Tools (17 badges); 2026 Cyber Defense Magazine Most Innovative CLM | www.sectigo.com (med)
- sectigo_certificate_manager | vendor_loc | Roseland, NJ, USA -> Scottsdale, AZ, USA | www.sectigo.com (high)
- smallstep_ca_oss | enrich.cost_note | OSS free. Smallstep Certificate Manager (commercial) quoted. -> OSS free. Step CA Pro / Smallstep platform (commercial) quoted. | smallstep.com (med)
- smallstep_ca_oss | enrich.product_url | https://smallstep.com/certificate-manager/ -> https://github.com/smallstep/certificates | smallstep.com (med)
- smallstep_ca_oss | free_note | step-ca is fully OSS. Smallstep Certificate Manager (commercial) adds managed/linked deployment. -> step-ca is fully OSS. Commercial Step CA Pro (part of the Smallstep platform) adds multiple CAs, active revocation (CRL/OCSP), ... | github.com (med)
- smallstep_ca_oss | free_unlock | Smallstep Certificate Manager (commercial) quoted -> Step CA Pro / Smallstep platform (commercial) quoted | smallstep.com (med)
- vault_pki | free_note | Vault Community is BSL 1.1 (became commercial-restricted in Aug 2023). PKI engine is a built-in secret engine. Enterprise licen... -> Vault Community is BSL 1.1 (became commercial-restricted in Aug 2023). PKI engine is a built-in secret engine with ACME. Enterp... | developer.hashicorp.com (med)
- vault_pki | vendor | HashiCorp (IBM, acquired 2024) -> HashiCorp (IBM; deal announced April 2024, completed Feb 2025) | heise.de (med)
- venafi_tls_protect | enrich.editor_reasoning.en | Pre-eminent enterprise machine identity / CLM. Acquired by CyberArk 2024 - convergence with PAM. Enterprise pricing. Justified ... -> Pre-eminent enterprise machine identity / CLM. Now Palo Alto Networks Next-Generation Trust Security after the Feb 2026 CyberAr... | www.paloaltonetworks.com (high)
- venafi_tls_protect | enrich.product_url | https://venafi.com/products/tls-protect/ -> https://www.paloaltonetworks.com/network-security/next-gen-trust-security/certificate-manager | venafi.com (high)
- venafi_tls_protect | enrich.vendor_url | https://venafi.com -> https://www.paloaltonetworks.com | venafi.com (high)
- venafi_tls_protect | name | Venafi TLS Protect / Trust Protection Platform -> Palo Alto Networks Next-Generation Trust Security (formerly Venafi TLS Protect / CyberArk Certificate Manager) | www.paloaltonetworks.com (high)
- venafi_tls_protect | self_host | yes (on-prem TPP) + Cloud -> yes (Certificate Manager, Self-Hosted, ex TPP) + Cloud (NGTS) | www.paloaltonetworks.com (high)
- venafi_tls_protect | type | Cloud SaaS + on-prem (CyberArk) -> Cloud SaaS + on-prem (Palo Alto Networks) | www.paloaltonetworks.com (high)
- venafi_tls_protect | vendor | CyberArk (acquired Venafi 2024) -> Palo Alto Networks (acquired CyberArk Feb 11, 2026; CyberArk acquired Venafi 2024) | www.paloaltonetworks.com (high)
- venafi_tls_protect | vendor_loc | Salt Lake City, UT, USA -> Santa Clara, CA, USA | www.paloaltonetworks.com (med)
- venafi_tls_protect | verdict.ciso | Pre-eminent enterprise machine identity / CLM platform. Acquired by CyberArk 2024 - convergence with PAM. -> Pre-eminent enterprise machine identity / CLM platform. CyberArk bought Venafi in 2024, then Palo Alto Networks bought CyberArk... | www.paloaltonetworks.com (high)
- zerossl | breaches | None significant (was Comodo CA before 2018 rebrand) -> None publicly disclosed | zerossl.com (med)
- zerossl | enrich.editor_reasoning.en | Sectigo's free ACME CA. Strong alternative to Let's Encrypt - esp. when Let's Encrypt rate limits hit. Sectigo CA WebTrust audi... -> HID Global's free ACME CA (acquired Jan 2024). Strong alternative to Let's Encrypt, especially when Let's Encrypt rate limits hit. | www.securityinfowatch.com (high)
- zerossl | enrich.vendor_url | https://www.sectigo.com -> https://www.hidglobal.com | zerossl.com (med)
- zerossl | free | yes (90-day certs free, unlimited) -> yes (90-day certs free via ACME; dashboard free plan limited to 3 certs) | zerossl.com (high)
- zerossl | free_note | Free 90-day certs unlimited. Paid 1-year certs $10-200/yr. Free tier issued 11.7% of all SSL certs Q1 2026 (+41.2% QoQ). -> Free ACME 90-day certs on all plans; free dashboard plan capped at 3 certs. Paid plans (USD, billed yearly): Basic $14.99/mo, P... | zerossl.com (high)
- zerossl | gartner | Sectigo Cert Manager is Leader-rated; ZeroSSL is the free tier -> n/a (not a Sectigo product; owned by HID Global) | zerossl.com (high)
- zerossl | ha_arch | Sectigo global -> HID Global / ZeroSSL managed | zerossl.com (med)
- zerossl | name | ZeroSSL (Sectigo) -> ZeroSSL (HID Global) | zerossl.com (high)
- zerossl | vendor | Sectigo (UK) -> HID Global (ASSA ABLOY) | www.securityinfowatch.com (high)
- zerossl | vendor_loc | Roseland, NJ, USA / Salford, UK -> Austin, TX, USA (HID) / Vienna, Austria (ZeroSSL) | www.securityinfowatch.com (med)
- zerossl | verdict.ciso | Alternative free public CA. Use as Let's Encrypt backup, or where Sectigo brand is preferred. Surged 41.2% QoQ in early 2026. -> Alternative free public CA owned by HID Global. Use as a Let's Encrypt backup for CA diversification. | zerossl.com (high)
- zerossl | verdict.infra | Sectigo-managed. -> HID Global-managed. | zerossl.com (high)

### L7 (51)

- beyondtrust_pra | breaches | None significant -> Dec 2024: stolen Remote Support SaaS API key, 17 SaaS instances compromised incl. US Treasury (Silk Typhoon; CVE-2024-12356, CV... | www.bleepingcomputer.com (high)
- beyondtrust_pra | gartner | Leader, Gartner MQ for PAM -> Leader, 2026 Gartner MQ for PAM (21 Oct 2026); 8th consecutive report, highest in Ability to Execute | www.beyondtrust.com (high)
- cyberark_epm | name | CyberArk Endpoint Privilege Manager (EPM) -> Idira Endpoint Privilege Manager (formerly CyberArk EPM) | technologymatch.com (med)
- cyberark_epm | vendor | CyberArk Software -> Palo Alto Networks (acquired CyberArk Feb 2026; identity portfolio rebranded Idira May 2026) | www.paloaltonetworks.com (high)
- cyberark_epm | vendor_loc | Newton, MA, USA -> Santa Clara, CA, USA (Palo Alto Networks) / Petach-Tikva, Israel (former CyberArk HQ) | www.paloaltonetworks.com (med)
- cyberark_pam_self_hosted | gartner | Leader, Gartner MQ for Privileged Access Management (10+ years) -> Leader (as Palo Alto Networks), 2026 Gartner MQ for PAM (21 Oct 2026); 8th consecutive time, furthest in Completeness of Vision | www.paloaltonetworks.com (high)
- cyberark_pam_self_hosted | vendor | CyberArk Software -> Palo Alto Networks (acquired CyberArk Feb 2026; identity portfolio rebranded Idira May 2026) | www.paloaltonetworks.com (high)
- cyberark_pam_self_hosted | vendor_loc | Newton, MA, USA / Petach-Tikva, Israel -> Santa Clara, CA, USA (Palo Alto Networks) / Petach-Tikva, Israel (former CyberArk HQ) | www.paloaltonetworks.com (med)
- cyberark_pam_self_hosted | verdict.cloud | On-prem flagship. CyberArk Privilege Cloud is their SaaS offering for cloud-first orgs. -> On-prem flagship. Idira Privilege Cloud (formerly CyberArk Privilege Cloud) is the SaaS offering for cloud-first orgs. | technologymatch.com (med)
- cyberark_privilege_cloud_pam | gartner | Leader (same MQ as self-hosted) -> Leader (as Palo Alto Networks), 2026 Gartner MQ for PAM (same as self-hosted) | www.paloaltonetworks.com (high)
- cyberark_privilege_cloud_pam | name | CyberArk Privilege Cloud -> Idira Privilege Cloud (formerly CyberArk Privilege Cloud) | technologymatch.com (med)
- cyberark_privilege_cloud_pam | vendor | CyberArk Software -> Palo Alto Networks (acquired CyberArk Feb 2026; identity portfolio rebranded Idira May 2026) | www.paloaltonetworks.com (high)
- cyberark_privilege_cloud_pam | vendor_loc | Newton, MA, USA -> Santa Clara, CA, USA (Palo Alto Networks) / Petach-Tikva, Israel (former CyberArk HQ) | www.paloaltonetworks.com (med)
- delinea_secret_server_cloud | enrich.product_url | https://delinea.com/products/secret-server-cloud -> https://delinea.com/products/delinea-platform-bundles | delinea.com (med)
- delinea_secret_server_cloud | free_note | Per-admin SaaS pricing. ~$12-20 USD/admin/month. -> Quote only. Sold as Delinea Platform bundles (Essentials, Standard, Enterprise); no public list price. Earlier ~$12-20 USD/admi... | delinea.com (med)
- delinea_secret_server_cloud | gartner | Leader, PAM MQ -> Leader, 2026 Gartner MQ for PAM (21 Oct 2026) | segura.security (high)
- delinea_secret_server_pam | breaches | None -> No vendor breach disclosed. Sep 2026: four critical Secret Server on-prem flaws (CVE-2026-15638, CVE-2026-15639, CVE-2026-15640... | beyondmachines.net (med)
- delinea_secret_server_pam | gartner | Leader, Gartner MQ for PAM -> Leader, 2026 Gartner MQ for PAM (21 Oct 2026) | segura.security (high)
- delinea_secret_server_pam | verdict.cloud | Self-host on Windows + SQL is the classic deployment. Delinea Cloud Suite is the SaaS variant. -> Self-host on Windows + SQL is the classic deployment. The SaaS variant is Secret Server on the Delinea Platform (Essentials / S... | delinea.com (med)
- hashicorp_boundary | enrich.editor_reasoning.en | OSS zero-trust PAM. Best fit for HashiCorp shops + cloud-native orgs. Community Edition free. -> Source-available (BUSL 1.1) zero-trust PAM. Best fit for HashiCorp shops + cloud-native orgs. Community Edition free. | github.com (med)
- hashicorp_boundary | enrich.idp_type | Open-source PAM (MPL/BSL) -> Source-available PAM (BUSL 1.1) | github.com (high)
- hashicorp_boundary | enrich.product_url | https://www.boundaryproject.io -> https://developer.hashicorp.com/boundary | www.boundaryproject.io (high)
- hashicorp_boundary | free_note | OSS Community Edition. Enterprise tier adds session recording, audit, multi-tenancy. -> Community Edition is source-available (BUSL 1.1). Session recording requires HCP Plus or Enterprise Plus. | developer.hashicorp.com (high)
- hashicorp_boundary | name | HashiCorp Boundary (OSS) -> HashiCorp Boundary (Community, source-available) | github.com (med)
- hashicorp_boundary | oss | MPL 2.0 (Community) / BSL (Enterprise) -> BUSL 1.1 (Community; licensor IBM; converts to MPL 2.0 four years after each release) / Proprietary (Enterprise, HCP) | github.com (high)
- hashicorp_boundary | session_recording | Enterprise only -> HCP Plus / Enterprise Plus only | developer.hashicorp.com (high)
- hashicorp_boundary | type | OSS PAM (zero-trust network access) -> Source-available PAM (zero-trust network access) | github.com (med)
- hashicorp_boundary | verdict.owner | OSS tier free; Enterprise tier modest pricing. Lock-in is BSL license on Enterprise. -> Community tier free; Enterprise tier modest pricing. Note the Community edition itself is BUSL 1.1 (source-available), not OSS. | github.com (med)
- jumpcloud_pam | breaches | None -> June-July 2023: North Korea-attributed nation-state intrusion via spear phishing; data injection into commands framework; fewer... | jumpcloud.com (high)
- jumpcloud_pam | free_note | Bundled with JumpCloud Platform Plus. ~$19 USD/user/month. -> 'Platform Plus' no longer listed. Current bundles: Platform Essentials, Platform, Platform Prime (contact sales). Access Reques... | jumpcloud.com (med)
- jumpcloud_pam | gartner | Niche, PAM MQ -> Not in 2026 Gartner MQ for PAM | segura.security (high)
- keeper_pam | free_note | Bundled with Keeper Enterprise. ~$15-20 USD/admin/month. -> Custom pricing, quote only (vendor page: 'available with custom pricing'). Third-party trackers report about $85 USD/user/month... | www.keepersecurity.com (high)
- keeper_pam | gartner | Visionary, Gartner MQ for PAM -> Niche Player, 2026 Gartner MQ for PAM (21 Oct 2026); second year in the report | segura.security (high)
- okta_privileged_access | breaches | Okta 2022, 2023 (support system) - see Okta L3 entry for detail -> Okta Jan/Mar 2022 (third-party support provider, LAPSUS$), Dec 2022 (GitHub source code theft), Oct 2023 (support system; all s... | en.wikipedia.org (med)
- okta_privileged_access | free_note | Add-on to Okta Workforce Identity. ~$15-25 USD/admin/month. -> Included in Okta Workforce suites: Essentials ($17 USD/user/month, includes 2 Privileged Access admins), Professional and Enter... | www.okta.com (high)
- okta_privileged_access | gartner | Visionary, PAM MQ -> Not in 2026 Gartner MQ for PAM | segura.security (high)
- one_identity_safeguard | gartner | Leader, PAM MQ -> Challenger, 2026 Gartner MQ for PAM (21 Oct 2026); was Visionary in 2025 | www.oneidentity.com (high)
- one_identity_safeguard | vendor | One Identity (Quest) -> One Identity (independent of Quest Software since June 2026) | www.biometricupdate.com (med)
- one_identity_safeguard | vendor_loc | Aliso Viejo, CA, USA -> Cork, Ireland (global HQ since June 2026) | www.biometricupdate.com (med)
- saviynt_pam | gartner | Leader, Gartner MQ for IGA (overlaps with PAM) -> Challenger, 2026 Gartner MQ for PAM (21 Oct 2026); third consecutive year in Gartner PAM research. No Gartner MQ for IGA exists. | saviynt.com (high)
- strongdm | enrich.product_url | https://www.strongdm.com/pricing -> https://delinea.com/products/delinea-platform-bundles | www.strongdm.com (high)
- strongdm | enrich.vendor_url | https://www.strongdm.com -> https://delinea.com/strongdm | www.strongdm.com (high)
- strongdm | free_note | Per-user pricing. ~$70/user/month Standard, ~$120/user/month Enterprise. -> Public pricing withdrawn after Delinea acquisition (strongdm.com/pricing redirects to Delinea Platform bundles, quote only). Pr... | www.strongdm.com (high)
- strongdm | gartner | Visionary, PAM MQ -> Not listed separately in 2026 Gartner MQ for PAM (absorbed into Delinea, a Leader) | segura.security (high)
- strongdm | name | StrongDM -> StrongDM (now part of Delinea) | delinea.com (high)
- strongdm | vendor | StrongDM -> Delinea (acquired StrongDM, completed Mar 2026) | www.globenewswire.com (high)
- strongdm | vendor_loc | Burlingame, CA, USA -> San Francisco, CA, USA (Delinea) | www.globenewswire.com (med)
- strongdm | verdict.owner | Per-user pricing scales with team size. More expensive at scale vs Keeper PAM. -> Now quote-only under Delinea; historical per-user pricing scaled with team size. Roadmap is to fold runtime authorization into ... | www.globenewswire.com (med)
- teleport | enrich.source_availability | Open (Apache 2.0) - Community Edition -> Source AGPLv3; Community Edition binaries under commercial Teleport Community Edition License since v16 (June 2024) | goteleport.com (high)
- teleport | free_note | Community Edition (AGPL v3) is free ONLY for companies with <100 employees AND <$10M ARR. Above either threshold = Enterprise/C... -> Community Edition is free only for companies with <100 employees AND <$10M annual revenue (and no resale/embedding). Above eith... | goteleport.com (high)
- teleport | free_unlock | Teleport Enterprise (~$70-100/resource/yr typical) or Teleport Cloud (similar) -> Teleport Enterprise (self-hosted or cloud), quote only; billed on active users and protected resources | goteleport.com (high)

### L8 (21)

- ibm_security_verify_governance | enrich.product_url | https://www.ibm.com/products/verify-governance -> https://www.ibm.com/products/verify-identity-governance | www.ibm.com (high)
- ibm_security_verify_governance | gartner | Visionary/Challenger, IGA MQ -> No Gartner MQ for IGA exists (Market Guide only). IBM is a Niche Player in the 2026 PAM MQ and a Leader in the 2026 CIAM MQ (ot... | www.sailpoint.com (high)
- ibm_security_verify_governance | name | IBM Security Verify Governance -> IBM Verify Identity Governance | www.ibm.com (high)
- microsoft_entra_id_governance | enrich.tier_note | Natural choice if you're on M365 E5 / Entra ID P2. Lifecycle workflows mature. -> Natural choice if you're on M365 E7 / Entra Suite, or E5 with the ID Governance step-up. Lifecycle workflows mature. | learn.microsoft.com (med) [via SHORTLIST note]
- microsoft_entra_id_governance | free_note | Add-on to Entra ID. ~$7 USD/user/month or bundled with M365 E5. -> Add-on for Entra ID P1/P2 customers at $7 USD/user/month (annual). Included in Microsoft Entra Suite ($12) and Microsoft 365 E7... | learn.microsoft.com (high)
- microsoft_entra_id_governance | gartner | Challenger, IGA MQ (rising) -> No Gartner MQ for IGA exists (Market Guide only) | www.sailpoint.com (high)
- microsoft_entra_id_governance | verdict.owner | Bundled cost if you have M365 E5; otherwise add-on per user. -> Included with M365 E7 or Entra Suite; M365 E5 customers pay a step-up add-on per user. | learn.microsoft.com (high)
- okta_identity_governance | free_note | Add-on to Okta Workforce Identity. ~$9 USD/user/month. -> Access Governance is included in the Essentials suite ($17 USD/user/month) and above; not sold as a standalone add-on. Full OIG... | www.okta.com (high)
- okta_identity_governance | gartner | Visionary, IGA MQ -> No Gartner MQ for IGA exists (Gartner publishes a Market Guide for IGA; 2026 edition) | www.sailpoint.com (high)
- omada_identity | gartner | Leader, IGA MQ -> No Gartner MQ for IGA exists. Representative Vendor, Gartner Market Guide for IGA (2025) | www.prnewswire.com (high)
- one_identity_manager | gartner | Leader, IGA MQ -> No Gartner MQ for IGA exists (Market Guide only) | www.sailpoint.com (high)
- one_identity_manager | vendor | One Identity (Quest) -> One Identity (independent of Quest Software since June 2026) | www.biometricupdate.com (med)
- one_identity_manager | vendor_loc | Aliso Viejo, CA, USA -> Cork, Ireland (global HQ since June 2026) | www.biometricupdate.com (med)
- oracle_identity_governance | gartner | Niche, IGA MQ -> No Gartner MQ for IGA exists (Market Guide only) | www.sailpoint.com (high)
- sailpoint_identity_security_cloud | breaches | None significant -> Apr 20, 2026: unauthorized access to a subset of SailPoint GitHub repositories via a third-party application flaw (disclosed in... | www.securityweek.com (high)
- sailpoint_identity_security_cloud | gartner | Leader (top-right of IGA MQ), 10+ years -> No current Gartner MQ for IGA (last published 2019). Representative vendor, 2026 Gartner Market Guide for IGA; 2026 Peer Insigh... | www.sailpoint.com (high)
- sailpoint_identity_security_cloud | name | SailPoint Identity Security Cloud -> SailPoint Human Fabric (evolution of Identity Security Cloud) | www.sailpoint.com (high)
- sailpoint_identity_security_cloud | type | Enterprise IGA (Gartner Leader) -> Enterprise IGA (market share leader) | www.sailpoint.com (med)
- sailpoint_identity_security_cloud | verdict.cloud | Cloud-native (Identity Security Cloud). IdentityIQ legacy still self-hostable. -> Cloud-native (Human Fabric, formerly Identity Security Cloud). IdentityIQ still self-hostable (IdentityIQ 9.0 released 2026). | www.sailpoint.com (med)
- saviynt_eic | gartner | Leader, IGA MQ -> No Gartner MQ for IGA exists (Market Guide only). Gartner Peer Insights Customers' Choice for IGA five consecutive times. | saviynt.com (high)
- saviynt_eic | type | Enterprise IGA (Gartner Leader) -> Enterprise IGA (converged IGA + PAM) | www.sailpoint.com (high)

### L9 (26)

- amazon_cognito | enrich.editor_reasoning.en | AWS-native CIAM. Free 50K MAU. Less polished UX than Auth0, but native AWS integration is hard to beat. -> AWS-native CIAM. Free 10K MAU (50K for pre-Nov-2024 pools). Less polished UX than Auth0, but native AWS integration is hard to ... | aws.amazon.com (high)
- amazon_cognito | free | yes (50K MAU) -> yes (10K MAU; 50K only for user pools created before 22 Nov 2024) | aws.amazon.com (high)
- amazon_cognito | free_note | Free 50K MAU. ~$0.0055/MAU above. Advanced security $0.05/MAU. -> Tiers since Nov 2024: Lite (10K MAU free, then $0.0055/MAU), Essentials (10K MAU free, then $0.015/MAU; default for new pools),... | aws.amazon.com (high)
- amazon_cognito | leak_detect | yes (Advanced Security) -> yes (Plus tier threat protection; add-on for Lite) | aws.amazon.com (med)
- amazon_cognito | verdict.it | Free tier generous; complex pricing tiers beyond. -> Free tier cut to 10K MAU for new pools; Lite / Essentials / Plus tiers beyond. | aws.amazon.com (med)
- auth0_ciam | breaches | Okta 2022, 2023 (support system) -> Okta 2022 (third-party support provider; Dec 2022 GitHub source code theft), Oct 2023 (support system). No new breach found May... | en.wikipedia.org (med)
- auth0_ciam | free_note | Free tier 25K MAU. Essentials ~$240/mo for 1K MAU. Enterprise custom pricing. -> Free tier 25K MAU (includes 1 enterprise connection and inbound SCIM). Essentials from $35 USD/mo (500 MAU). Professional from ... | auth0.com (high)
- auth0_ciam | gartner | Leader, Access Management MQ (acquired by Okta) -> Leader (as Okta, Auth0 Platform), 2026 Gartner MQ for Customer Identity and Access Management (28 Oct 2026) | www.okta.com (high)
- entra_external_id | free_note | Free up to 50,000 MAU. P1/P2 add advanced features at per-user pricing. Replaces Azure AD B2C (discontinued for new customers M... -> Free up to 50,000 MAU, then per-MAU billing. Premium add-ons billed separately (SMS and M2M transaction-based; ID Governance, G... | learn.microsoft.com (high)
- entra_external_id | gartner | Emerging (rising) in Access Management MQ -> Microsoft not included in 2026 Gartner MQ for CIAM (11 vendors); Microsoft was a Leader in the Access Management MQ through 2025 | www.descope.com (med)
- forgerock_ciam | gartner | Leader (pre-acquisition), now folded into Ping portfolio -> Covered under Ping Identity: Leader, 2026 Gartner MQ for CIAM (28 Oct 2026) | www.pingidentity.com (high)
- frontegg_ciam | free_note | Free 7.5K MAU. Growth ~$500/mo. Enterprise custom. -> Pay as you go from $0: up to 7,500 MAU, 5 enterprise SSO/SCIM connections, unlimited organizations. Enterprise custom (99.99% S... | frontegg.com (high)
- frontegg_ciam | gartner | Not in MQ -> Niche Player, 2026 Gartner MQ for Customer Identity and Access Management (28 Oct 2026) | www.descope.com (med)
- frontegg_ciam | sla | 99.9% -> 99.99% (Enterprise) | frontegg.com (high)
- fusionauth | free_note | Community Edition (source-available, free for self-host any size). Cloud Premium $125/mo+. -> Community Edition free and unlimited for self-host. Paid plans (billed annually, hosting included): Starter from $162 USD/mo, E... | fusionauth.io (high)
- fusionauth | scim | yes -> Enterprise plan only | fusionauth.io (high)
- fusionauth | verdict.owner | Community Edition free for any size self-host. Cloud tier modest pricing. -> Community Edition free for any size self-host. Paid plans jump from $162/mo (Starter) to $2,970/mo (Essentials). | fusionauth.io (med)
- okta_customer_identity | free_note | Enterprise subscription. ~$0.05-0.50/MAU depending on volume. -> Enterprise base platform $3,000 USD/month billed annually; B2C and B2B suites quote only; add-ons priced by MAU. Free developer... | www.okta.com (high)
- okta_customer_identity | gartner | Leader, Access Management MQ -> Leader, 2026 Gartner MQ for Customer Identity and Access Management (28 Oct 2026); Leader in Access Management MQ 9 years throu... | www.okta.com (high)
- okta_customer_identity | name | Okta Customer Identity Cloud -> Okta Customer Identity (Okta Platform) | www.okta.com (med)
- ping_one_ciam | compliance | SOC 2 Type II, ISO 27001, FedRAMP -> SOC 2 Type II, ISO 27001, FedRAMP High (dedicated government cloud) | www.pingidentity.com (med)
- ping_one_ciam | gartner | Leader, Access Management MQ -> Leader, 2026 Gartner MQ for Customer Identity and Access Management (28 Oct 2026); positioned highest on Ability to Execute | www.pingidentity.com (high)
- stytch_ciam | entra_sso | limited -> yes (5 SSO/SCIM connections included on pay as you go; unlimited on Enterprise) | stytch.com (med)
- stytch_ciam | free_note | Free 10K MAU. Pro tier $250+/mo. -> Pay as you go from $0: first 10,000 MAU (and AI agents) free, 5 SSO/SCIM connections included ($125 per extra), 1,000 M2M token... | stytch.com (high)
- stytch_ciam | scim | limited -> yes (counts against the 5 included SSO/SCIM connections) | stytch.com (med)
- stytch_ciam | sla | 99.9% -> 99.99% (Enterprise plan only; no SLA stated for pay as you go) | stytch.com (high)

### FX recompute (rate 1.4247), by layer

**L1**

- op_personal | cost_30u | 2049 -> 2046 | 30 users x 12 x USD x rate
- beyondtrust_ps | cost_30u | 6000 -> 7693 | 30 users x 12 x USD x rate
- beyondtrust_ps | cost_5u | 1000 -> 1282 | 5 users x 12 x USD x rate
- beyondtrust_ps | cost_year_cad | 6000 -> 7693 | 30-user annual
- bw_enterprise_cloud | cost_30u | 2925 -> 3077 | 30 users x 12 x USD x rate
- bw_enterprise_cloud | cost_5u | 487 -> 513 | 5 users x 12 x USD x rate
- bw_enterprise_cloud | cost_year_cad | 2925 -> 3077 | 30-user annual
- bw_premium_individual | cost_30u | 750 -> 846 | 30 users x 12 x USD x rate
- bw_premium_individual | cost_5u | 125 -> 141 | 5 users x 12 x USD x rate
- bw_premium_individual | cost_year_cad | 27 -> 28 | annual per user/plan x rate
- bw_sh_enterprise | cost_30u | 2925 -> 3077 | 30 users x 12 x USD x rate
- bw_sh_enterprise | cost_5u | 487 -> 513 | 5 users x 12 x USD x rate
- bw_sh_enterprise | cost_year_cad | 3675 -> 3827 | 30-user annual (+ infra delta 750)
- bw_sh_teams | cost_30u | 1950 -> 2052 | 30 users x 12 x USD x rate
- bw_sh_teams | cost_5u | 325 -> 342 | 5 users x 12 x USD x rate
- bw_sh_teams | cost_year_cad | 2010 -> 2112 | 30-user annual (+ infra delta 60)
- bw_teams_cloud | cost_30u | 1950 -> 2052 | 30 users x 12 x USD x rate
- bw_teams_cloud | cost_5u | 325 -> 342 | 5 users x 12 x USD x rate
- bw_teams_cloud | cost_year_cad | 1950 -> 2052 | 30-user annual
- dashlane_business | cost_30u | 3900 -> 4103 | 30 users x 12 x USD x rate
- dashlane_business | cost_5u | 650 -> 684 | 5 users x 12 x USD x rate
- dashlane_business | cost_year_cad | 3900 -> 4103 | 30-user annual
- dashlane_premium | cost_30u | 2760 -> 2780 | 30 users x 12 x USD x rate
- dashlane_premium | cost_5u | 460 -> 463 | 5 users x 12 x USD x rate
- dashlane_premium | cost_year_cad | 92 -> 93 | annual per user/plan x rate
- delinea_ss | cost_30u | 4500 -> 6155 | 30 users x 12 x USD x rate
- delinea_ss | cost_5u | 750 -> 1026 | 5 users x 12 x USD x rate
- delinea_ss | cost_year_cad | 4500 -> 6155 | 30-user annual
- enpass_business | cost_30u | 1022 -> 1021 | 30 users x 12 x USD x rate
- enpass_business | cost_year_cad | 1022 -> 1021 | 30-user annual
- cyberark_workforce | cost_30u | 7200 -> 7693 | 30 users x 12 x USD x rate
- cyberark_workforce | cost_5u | 1200 -> 1282 | 5 users x 12 x USD x rate
- cyberark_workforce | cost_year_cad | 7200 -> 7693 | 30-user annual
- keeper_business | cost_30u | 2054 -> 2052 | 30 users x 12 x USD x rate
- keeper_business | cost_year_cad | 2054 -> 2052 | 30-user annual
- keeper_enterprise | cost_30u | 3500 -> 3590 | 30 users x 12 x USD x rate
- keeper_enterprise | cost_5u | 580 -> 598 | 5 users x 12 x USD x rate
- keeper_enterprise | cost_year_cad | 3500 -> 3590 | 30-user annual
- keeper_personal | cost_30u | 1500 -> 1708 | 30 users x 12 x USD x rate
- keeper_personal | cost_5u | 250 -> 285 | 5 users x 12 x USD x rate
- nordpass_business | cost_30u | 1950 -> 2046 | 30 users x 12 x USD x rate
- nordpass_business | cost_5u | 325 -> 341 | 5 users x 12 x USD x rate
- nordpass_business | cost_year_cad | 1950 -> 2046 | 30-user annual
- nordpass_enterprise | cost_year_cad | 3076 -> 3072 | 30-user annual
- nordpass_premium | cost_30u | 960 -> 969 | 30 users x 12 x USD x rate
- nordpass_premium | cost_5u | 160 -> 162 | 5 users x 12 x USD x rate
- pleasant_keepass_hub | cost_30u | 900 -> 1282 | 30 users x 12 x USD x rate
- pleasant_keepass_hub | cost_year_cad | 1500 -> 1882 | 30-user annual (+ infra delta 600)
- proton_pass_business | cost_30u | 2562 -> 2559 | 30 users x 12 x USD x rate
- proton_pass_business | cost_year_cad | 2562 -> 2559 | 30-user annual
- proton_pass_plus | cost_30u | 1530 -> 1534 | 30 users x 12 x USD x rate
- proton_pass_plus | cost_5u | 255 -> 256 | 5 users x 12 x USD x rate
- psono_enterprise | cost_30u | 1460 -> 1539 | 30 users x 12 x USD x rate
- psono_enterprise | cost_year_cad | 1460 -> 1539 | 30-user annual
- roboform_premium | cost_30u | 510 -> 508 | 30 users x 12 x USD x rate
- securden_pwm | cost_30u | 2400 -> 2564 | 30 users x 12 x USD x rate
- securden_pwm | cost_5u | 400 -> 427 | 5 users x 12 x USD x rate
- securden_pwm | cost_year_cad | 2400 -> 2564 | 30-user annual
- specops_pp | cost_30u | 1800 -> 1795 | 30 users x 12 x USD x rate
- zoho_vault | cost_30u | 1070 -> 1123 | 30 users x 12 x USD x rate
- zoho_vault | cost_5u | 178 -> 187 | 5 users x 12 x USD x rate
- zoho_vault | cost_year_cad | 1070 -> 1123 | 30-user annual

**L2**

- conductorone | cost_30u | 2880 -> 4103 | 30 users x 12 x USD x rate
- doppler | cost_30u | 8400 -> 10771 | 30 users x 12 x USD x rate
- doppler | cost_5u | 1400 -> 1795 | 5 users x 12 x USD x rate
- doppler | cost_year_cad | 8400 -> 10771 | 30-user annual
- keeper_secrets | cost_30u | 720 -> 1026 | 30 users x 12 x USD x rate
- keeper_secrets | cost_5u | 120 -> 171 | 5 users x 12 x USD x rate
- keeper_secrets | cost_year_cad | 720 -> 1026 | 30-user annual

**L3**

- beyond_identity | cost_30u | 3600 -> 5129 | 30 users x 12 x USD x rate
- google_cloud_identity | cost_30u | 2160 -> 3077 | 30 users x 12 x USD x rate
- google_cloud_identity | cost_5u | 360 -> 513 | 5 users x 12 x USD x rate
- google_cloud_identity | cost_300u | 21600 -> 30774 | 300 users
- google_cloud_identity | cost_1000u | 72000 -> 102578 | 1000 users
- google_cloud_identity | cost_year_cad | 0 -> 3077 | was 0 for a paid product; set to 30-user annual
- hypr_enterprise | cost_30u | 4320 -> 6155 | 30 users x 12 x USD x rate
- jumpcloud_directory | cost_30u | 3960 -> 5642 | 30 users x 12 x USD x rate
- jumpcloud_directory | cost_5u | 660 -> 940 | 5 users x 12 x USD x rate
- onelogin | cost_30u | 1080 -> 1539 | 30 users x 12 x USD x rate
- onelogin | cost_5u | 180 -> 256 | 5 users x 12 x USD x rate
- onelogin | cost_300u | 10800 -> 15387 | 300 users
- onelogin | cost_1000u | 36000 -> 51289 | 1000 users
- onelogin | cost_year_cad | 0 -> 1539 | was 0 for a paid product; set to 30-user annual
- ping_identity | cost_30u | 1800 -> 2564 | 30 users x 12 x USD x rate

**L4**

- manageengine_sspr | cost_year_cad | 810 -> 848 | USD basis 595 x 1.4247
- manageengine_sspr | cost_30u | 810 -> 848 | USD basis 595 x 1.4247
- sailpoint_pwd_mgmt | cost_30u | 5400 -> 7693 | 30 users x 12 x USD x rate
- specops_ureset | cost_30u | 1800 -> 2052 | 30 users x 12 x USD x rate
- specops_ureset | cost_5u | 300 -> 342 | 5 users x 12 x USD x rate
- specops_ureset | cost_year_cad | 1800 -> 2052 | 30-user annual

**L5**

- password_pusher | cost_year_cad | 258 -> 271 | USD basis 190 x 1.4247
- scrt_link | cost_year_cad | 82 -> 85 | USD basis 60 x 1.4247

**L6**

- certkit | cost_year_cad | 1616 -> 1693 | USD basis 1188 x 1.4247

**L7**

- delinea_secret_server_cloud | cost_30u | 5961 -> 6155 | 30 users x 12 x USD x rate
- delinea_secret_server_cloud | cost_5u | 993 -> 1026 | 5 users x 12 x USD x rate
- delinea_secret_server_cloud | cost_300u | 59616 -> 61547 | 300 users
- delinea_secret_server_cloud | cost_1000u | 198720 -> 205157 | 1000 users
- delinea_secret_server_cloud | cost_year_cad | 0 -> 6155 | was 0 for a paid product; set to 30-user annual
- jumpcloud_pam | cost_30u | 9432 -> 9745 | 30 users x 12 x USD x rate
- jumpcloud_pam | cost_5u | 1572 -> 1624 | 5 users x 12 x USD x rate
- jumpcloud_pam | cost_300u | 94320 -> 97449 | 300 users
- jumpcloud_pam | cost_1000u | 314400 -> 324832 | 1000 users
- jumpcloud_pam | cost_year_cad | 0 -> 9745 | was 0 for a paid product; set to 30-user annual
- keeper_pam | cost_300u | 74520 -> 76934 | 300 users
- keeper_pam | cost_1000u | 248400 -> 256446 | 1000 users
- keeper_pam | cost_year_cad | 0 -> 4320 | was 0 for a paid product; set to 30-user annual
- okta_privileged_access | cost_30u | 7452 -> 7693 | 30 users x 12 x USD x rate
- okta_privileged_access | cost_5u | 1242 -> 1282 | 5 users x 12 x USD x rate
- okta_privileged_access | cost_300u | 74520 -> 76934 | 300 users
- okta_privileged_access | cost_1000u | 248400 -> 256446 | 1000 users
- okta_privileged_access | cost_year_cad | 0 -> 7693 | was 0 for a paid product; set to 30-user annual
- strongdm | cost_30u | 34776 -> 35902 | 30 users x 12 x USD x rate
- strongdm | cost_5u | 5796 -> 5984 | 5 users x 12 x USD x rate
- strongdm | cost_300u | 347760 -> 359024 | 300 users
- strongdm | cost_1000u | 1159200 -> 1196748 | 1000 users
- strongdm | cost_year_cad | 0 -> 35902 | was 0 for a paid product; set to 30-user annual

**L8**

- microsoft_entra_id_governance | cost_30u | 3475 -> 3590 | 30 users x 12 x USD x rate
- microsoft_entra_id_governance | cost_5u | 579 -> 598 | 5 users x 12 x USD x rate
- microsoft_entra_id_governance | cost_300u | 34752 -> 35902 | 300 users
- microsoft_entra_id_governance | cost_1000u | 115840 -> 119675 | 1000 users
- microsoft_entra_id_governance | cost_year_cad | 0 -> 3590 | was 0 for a paid product; set to 30-user annual
- okta_identity_governance | cost_30u | 4471 -> 4616 | 30 users x 12 x USD x rate
- okta_identity_governance | cost_5u | 745 -> 769 | 5 users x 12 x USD x rate
- okta_identity_governance | cost_300u | 44712 -> 46160 | 300 users
- okta_identity_governance | cost_1000u | 149040 -> 153868 | 1000 users
- okta_identity_governance | cost_year_cad | 0 -> 4616 | was 0 for a paid product; set to 30-user annual

**L9**

- descope_ciam | cost_year_cad | 4123 -> 4257 | USD basis 2988 x 1.4247

Kept as vendor-published CAD (not recomputed):

- op_business: 1Password publishes CAD list prices (10.99 CAD/user/mo annual; 29.95 CAD/mo Teams Starter pack); kept per correction note
- op_teams_starter: 1Password publishes CAD list prices; kept per correction note

Could not be recomputed from a USD per-user price (left as is):

- bw_lite | * | no USD per-user price (cost_year_cad=60, 5u=60, 30u=60)
- bravura_pass | cost_year_cad | existing 30000 is a contract-scale figure, not derived from per-user USD; left
- padloc | * | no USD per-user price (cost_year_cad=60, 5u=0, 30u=0)
- passbolt_ce | * | no USD per-user price (cost_year_cad=60, 5u=0, 30u=0)
- passbolt_pro | cost_5u | existing 838 not a plain per-seat figure (ratio 2.85); left
- passpack_business | cost_5u | existing 128 not a plain per-seat figure (ratio 0.47); left
- psono_ce | * | no USD per-user price (cost_year_cad=60, 5u=0, 30u=None)
- specops_pp | cost_5u | existing 1200 not a plain per-seat figure (ratio 5.71); left
- specops_pp | cost_year_cad | existing 1200 is a contract-scale figure, not derived from per-user USD; left
- aws_sm | * | no USD per-user price (cost_year_cad=200, 5u=33, 30u=200)
- azure_kv | * | no USD per-user price (cost_year_cad=50, 5u=10, 30u=50)
- conductorone | cost_year_cad | existing 25000 is a contract-scale figure, not derived from per-user USD; left
- gcp_sm | * | no USD per-user price (cost_year_cad=30, 5u=10, 30u=30)
- authentik | * | no USD per-user price (cost_year_cad=60, 5u=0, 30u=0)
- beyond_identity | cost_year_cad | existing 36000 is a contract-scale figure, not derived from per-user USD; left
- hypr_enterprise | cost_year_cad | existing 45000 is a contract-scale figure, not derived from per-user USD; left
- keycloak | * | no USD per-user price (cost_year_cad=60, 5u=0, 30u=0)
- okta | cost_5u | existing 2137 not a plain per-seat figure (ratio 5.94); left
- ping_identity | cost_year_cad | existing 18000 is a contract-scale figure, not derived from per-user USD; left
- sailpoint_pwd_mgmt | cost_year_cad | existing 60000 is a contract-scale figure, not derived from per-user USD; left
- appviewx_avx_one | * | no USD per-user price (cost_year_cad=60000, 5u=0, 30u=0)
- digicert_certcentral | * | no USD per-user price (cost_year_cad=30000, 5u=0, 30u=0)
- keyfactor_command | * | no USD per-user price (cost_year_cad=45000, 5u=0, 30u=0)
- venafi_tls_protect | * | no USD per-user price (cost_year_cad=75000, 5u=0, 30u=0)
- sectigo_certificate_manager | * | no USD per-user price (cost_year_cad=24000, 5u=0, 30u=0)
- keeper_pam | cost_30u | existing 4320 not a plain per-seat figure (ratio 0.80 to USD basis); left
- teleport | * | no USD per-user price (cost_year_cad=0, 5u=0, 30u=5400)

Prose CAD amounts re-synced (verdict strings in data.js):

- beyondtrust_ps | verdict | ['$6,000 CAD'] -> ['$7,693 CAD']
- bw_enterprise_cloud | verdict | ['$2,925 CAD'] -> ['$3,077 CAD']
- bw_sh_enterprise | verdict | ['$3,675 CAD'] -> ['$3,827 CAD']
- bw_teams_cloud | verdict | ['$1,950 CAD'] -> ['$2,052 CAD']
- delinea_ss | verdict | ['$4,500 CAD'] -> ['$6,155 CAD']
- enpass_business | verdict | ['$1,460 CAD'] -> ['$1,021 CAD']
- cyberark_workforce | verdict | ['$7,200 CAD'] -> ['$7,693 CAD']
- keeper_business | verdict | ['$1,830 CAD'] -> ['$2,052 CAD']
- keeper_enterprise | verdict | ['$3,500 CAD'] -> ['$3,590 CAD']
- nordpass_enterprise | verdict | ['$3,076 CAD'] -> ['$3,072 CAD']
- passbolt_pro | verdict | ['$1,460 CAD'] -> ['$2,513 CAD']
- psono_enterprise | verdict | ['$1,460 CAD'] -> ['$1,539 CAD']
- securden_pwm | verdict | ['$2,400 CAD'] -> ['$2,564 CAD']
- zoho_vault | verdict | ['$1,070 CAD'] -> ['$1,123 CAD']
- manageengine_sspr | verdict | ['$810 CAD'] -> ['$848 CAD']
- specops_ureset | verdict | ['$1,800 CAD'] -> ['$2,052 CAD']
- deepdive-02 and deepdive-11: Bitwarden Teams 5u 325 -> 342, Cloud Enterprise 30u 2,925 -> 3,077, Self-Host Enterprise 3,675 -> 3,827

### enrich.js structure fixes

- keeper_pam: merged duplicate blocks (V9_ENRICHMENT + ENRICHMENT); later block wins on [('editor_score', 5, 4), ('editor_reasoning', '...', '...'), ('languages', 21, 20), ('browser_count', 9, 5), ('compliance_count', 8, 5), ('reviews_count', 95, 180)]; fields only in later block added: ['idp_type']
- teleport: merged duplicate blocks (V9_ENRICHMENT + ENRICHMENT); later block wins on [('editor_score', 5, 4), ('editor_reasoning', '...', '...'), ('languages', 4, 10), ('reviews_count', 110, 120)]; fields only in later block added: ['idp_type']
- keeper_pam: removed identical duplicate V10_URL_ENRICHMENT entry
- V10_URL_ENRICHMENT key bw_lite_unified renamed to bw_lite (matches product id)

## Not applied / low confidence

### Not applied (old text did not match, even whitespace-tolerant)

- keeper_pam | enrich.editor_reasoning.en | expected old: ...Recognized in 2025 Gartner MQ for PAM. | proposed new: ...Recognized in the 2025 and 2026 Gartner MQ for PAM (Niche Player in 2026). | reason: the keeper_pam editor_reasoning text the researcher saw was in the earlier duplicate block, which the dedupe (task 4) discarded in favour of the later block; the Gartner 2025/2026 wording is not in the surviving text | https://segura.security/company/gartner-magic-quadrant-for-pam-report/

### Skipped, confidence low (34)

- ad_cs | free_limitations | ["Windows-only", "Notoriously bad UX", "No native automation"] -> ["Windows-only", "Notoriously bad UX", "No native automation", "PQC (ML-DSA) only on Windows Serv... | learn.microsoft.com
- beyondtrust_ps | enrich.editor_reasoning.en | Gartner PAM Leader. Bundles remote support. Overkill at 30u. -> (proposal, editorial) add the vendor's 2024 SaaS key compromise and 2026 exploited RCE in the rem... | www.cybersecuritydive.com
- bw_enterprise_cloud | compliance | null -> add 'SOC 3' after 'SOC 2 Type II' | bitwarden.com
- bw_free_personal | compliance | null -> add 'SOC 3' after 'SOC 2 Type II' | bitwarden.com
- bw_send | vendor_loc | Santa Barbara -> Santa Barbara, USA | bitwarden.com
- bw_teams_cloud | compliance | null -> add 'SOC 3' after 'SOC 2 Type II' | bitwarden.com
- cert_manager | free_unlock | Vendor-supported distributions (e.g., Jetstack subscription) available -> Vendor-supported distributions available (Jetstack's offering passed to Venafi, then CyberArk, no... | www.paloaltonetworks.com
- conjur_oss | verdict.owner | Free OSS but ops-heavy. -> Free OSS but ops-heavy. Parent CyberArk now owned by Palo Alto Networks; watch the OSS roadmap. | www.paloaltonetworks.com
- cyberark_pam_self_hosted | enrich.vendor_url | https://www.cyberark.com -> https://www.paloaltonetworks.com/idira | www.paloaltonetworks.com
- cyberark_workforce | enrich.editor_reasoning.en | Gartner PAM Leader 7 years but overkill for civilian (non-government) deploym... -> (proposal, editorial) add: now part of Palo Alto Networks under the Idira brand (acquisition clos... | paloaltonetworks.com
- dashlane_business | enrich.reviews_count | 0 -> 636 | www.g2.com
- ejbca_ce | free_note | Open-source subset of EJBCA Enterprise. Certified by Open Source Initiative. -> Open-source subset of EJBCA Enterprise (LGPL, an OSI-approved license). Current release: EJBCA CE... | www.ejbca.org
- enpass_business | compliance | SOC 2 Type 2, ISO 27001 -> SOC 2 Type II, ISO 27001:2022, GDPR | www.enpass.io
- hypr_enterprise | name | HYPR Enterprise Passkey -> HYPR Enterprise Passkeys | www.hypr.com
- jumpcloud_pam | name | JumpCloud Just-In-Time Access -> JumpCloud PAM + Access Requests (JIT) | www.thetechbag.com
- keeper_enterprise | cost_per_user_mo_usd | 7 -> 6 | pricingsaas.com
- keeper_enterprise | cost_year_cad | 3500 -> 3081 | pricingsaas.com
- keyfactor_command | free_note | Commercial sibling of EJBCA. Pricing quote-based. -> Commercial sibling of EJBCA. Pricing quote-based. $1B+ growth investment led by Summit Partners (... | www.securityweek.com
- lastpass_business | enrich.editor_reasoning.en | ⛔ Disqualified - 2022 breach exposed encrypted vaults. Do not select. -> (proposal, editorial) add: a second customer-data exposure via vendor Klue in June 2026 (vaults n... | bleepingcomputer.com
- manageengine_sspr | vendor_loc | India -> Chennai, India | www.manageengine.com
- nordpass_business | enrich.product_url | https://nordpass.com/business/ -> https://nordpass.com/business-password-manager/ | nordpass.com
- onelogin | type | Cloud IdP - Gartner Leader -> Cloud IdP | www.onelogin.com
- onetimesecret | name | onetimesecret.com -> Onetime Secret (onetimesecret.com) | github.com
- password_pusher | enrich.cost_30u | 130 -> 258 | eu.pwpush.com
- pleasant_keepass_hub | free | limited (free for ≤10 users) -> no (free trial, live demo, 90-day money-back; Community licence is subsidized, not free) | keepasshub.com
- proton_pass_business | name | Proton Pass Business -> Proton Pass Professional (Business) | proton.me
- psono_ce | use_case | Small teams ≤10 with no SSO need -> Small teams with no SSO need (teams of 10 or fewer can use EE free instead) | www.psono.com
- scrt_link | enrich.cost_30u | 130 -> 82 | scrt.link
- scrt_link | enrich.itsm_integration | Slack (Paid) -> no | scrt.link
- scrt_link | use_case | Want Slack integration, willing to pay -> Want a cheap hosted option with API, Swiss jurisdiction | scrt.link
- sectigo_certificate_manager | verdict.ciso | Cloud-native CLM. Vendor-agnostic - manages certs from any CA, including your... -> Cloud-native CLM. Vendor-agnostic, manages certs from any CA, including your AD CS. Strong PQC po... | www.sectigo.com
- strongdm | ha_arch | StrongDM-managed multi-region -> Delinea-managed (StrongDM control plane) multi-region | delinea.com
- zoho_vault | cost_per_user_mo_usd | 2.19 -> 7.2 | www.zoho.com
- zoho_vault | cost_year_cad | 1070 -> 3693 | www.zoho.com

### Unverifiable items reported by researchers: 188 (not actioned; see "unverifiable" arrays in /home/claude/sweep/out/L*.json)

### Applied with a note

- devolutions_hub_business enrich.product_url: new value contained annotation text; used URL only (https://devolutions.net/password-hub/). Full text: https://devolutions.net/password-hub/ (still loads, now titled Devolutions Password Manager; https://devolutions.net/pricing/ is the better pricing reference)
- The enrich.product_url / enrich.vendor_url corrections for proton_pass_business, portalguard, op_developer, conductorone, okta, pleasant_keepass_hub were written to _VENDOR_URL_BACKFILL (where those URLs live in the source), not to V10_URL_ENRICHMENT.
- microsoft_entra_id_governance enrich.tier_note: the old text lives in SHORTLIST (L8 note), so the change was applied there.
- vaultwarden editor_reasoning.en and devolutions/passpack free_limitations arrived in fragment/JSON-string form and were applied as fragment replacement / parsed arrays.
- Removal-type edits ("(remove line)") deleted the array element: bw_teams_cloud tier_limitations[1], entra_free free_limitations[0].

## New products

| id | layer | name | source file |
|---|---|---|---|
| builtin_google | L1 | Google Password Manager (Chrome + Android) | builtins |
| builtin_apple | L1 | Apple Passwords / iCloud Keychain | builtins |
| builtin_edge | L1 | Microsoft Edge Password Manager (Microsoft Password Manager) | builtins |
| builtin_firefox | L1 | Firefox Password Manager | builtins |
| builtin_samsung | L1 | Samsung Pass (Samsung Wallet) | builtins |
| bw_families | L1 | Bitwarden Families (6 users) | personal |
| proton_pass_free | L1 | Proton Pass Free | personal |
| proton_pass_plus | L1 | Proton Pass Plus | personal |
| proton_pass_family | L1 | Proton Pass Family (6 users) | personal |
| nordpass_premium | L1 | NordPass Free / Premium (individual) | personal |
| nordpass_family | L1 | NordPass Family (6 users) | personal |
| dashlane_premium | L1 | Dashlane Premium (individual) | personal |
| dashlane_friends_family | L1 | Dashlane Friends & Family (10 users) | personal |
| roboform_premium | L1 | RoboForm Free / Premium (individual) | personal |
| roboform_family | L1 | RoboForm Family (5 users) | personal |
| enpass_personal | L1 | Enpass Personal (Premium / Family) | personal |
| lastpass_personal | L1 | LastPass Free / Premium / Families | personal |
| strongbox | L1 | Strongbox (KeePass client, iOS/macOS) | personal |
| keepassium | L1 | KeePassium (KeePass client, iOS/macOS) | personal |
| keepassdx | L1 | KeePassDX (KeePass client, Android) | personal |
| aliasvault | L1 | AliasVault (beta) | personal |
| nordpass_enterprise | L1 | NordPass Enterprise | L1a |
| openbao | L2 | OpenBao | L2_L3 |
| gitlab_secrets_manager | L2 | GitLab Secrets Manager | L2_L3 |
| certkit | L6 | CertKit | L4_L6 |
| descope_ciam | L9 | Descope | L7_L9 |
| segura_pam | L7 | Segura (formerly senhasegura) | L7_L9 |

Notes:

- Built-ins carry a `warning` string. app.js now renders it as an amber line at the top of the detail panel (.detail-warning) and a warning marker next to the product name in the table (.warn-mark, tooltip shows the text). CSS added to index.html using the existing --warning tokens.
- Added in the existing data.js shape; missing schema fields filled with "n/a" or []. editor_reasoning.fr is "TODO_FR" everywhere.
- Layer-file additions (nordpass_enterprise, openbao, gitlab_secrets_manager, certkit, descope_ciam, segura_pam) had no enrich block from the researchers: they were given a placeholder enrich entry with editor_score null and editor_reasoning.en "Pending editor review". They need a score and reasoning.
- New rows have no vendor_url / product_url (researcher output had none). Sources are in the research JSON files.
- Built-in and personal rows carry extra enrich fields (builtin, score_personal, score_business, encryption_at_rest, infostealer_exposure, sync_encryption, business_gaps) that the UI does not render yet.
- Skipped: rsa_id_plus_sovereign (single vendor source, several unverified fields), pearpass (development paused), expresskeys (VPN bundle perk), plus an unnamed noise entry (KeeWeb, Secret Key, Triwarden, Aura).
- Personal rows with `unverified` fields (renewal prices, legal entity location, etc.): nordpass_premium, nordpass_family, dashlane_premium, dashlane_friends_family, roboform_premium, roboform_family, enpass_personal, lastpass_personal, strongbox, keepassium, keepassdx, aliasvault. Check the `unverified` arrays in personal_new.json before publishing.

## Removal suggestions not actioned

- bw_sh_teams (Bitwarden Self-Host Teams): Bitwarden lists self-host as Enterprise (and Premium/Families) only, not Teams. Researcher recommends dropping the row or relabelling it. Field fixes were applied, row kept. bw_sh_teams is not referenced by SHORTLIST or STACKS.
- hemmelig: upstream repo archived 2026-10-05; type and limitations updated, row kept. Consider removal or a stale marker.
- padloc: researcher notes last release March 2023 and suggests flagging the row as abandoned. Not changed.
- portalguard: compliance claim "SOC 2, FedRAMP" not found on vendor pages (reported unverifiable); researcher suggests removing the claim. Not changed.

## Editorial review flags

- Stack bundles in enrich.js (STACKS cost_5u / cost_30u: 0, 385/2010, 670/3735, 1240/7440) are hand-entered and were NOT recomputed after the price corrections and FX change (Entra P1 6 -> 7 USD, Bitwarden Teams, Dashlane, etc.). They need a manual pass.
- keeper_pam: 30u (4320) sits at 0.8x the plain per-seat formula, so it was left; 300u and 1000u were recomputed on the plain formula, so the row is internally inconsistent. Its year figure was filled from 30u.
- cost_year_cad was 0 for 9 paid L3/L7/L8 rows (google_cloud_identity, onelogin, delinea_secret_server_cloud, jumpcloud_pam, keeper_pam, okta_privileged_access, strongdm, microsoft_entra_id_governance, okta_identity_governance); it was set equal to the 30-user annual figure. Revert if 0 was intentional.
- Contract-scale year figures (beyond_identity 36000, hypr_enterprise 45000, ping_identity 18000, sailpoint_pwd_mgmt 60000, conductorone 25000, bravura_pass 30000, specops_pp 1200) are not derived from per-user USD and were left; their 30u values were recomputed.
- Price figures written inside free-text fields were re-synced only where they matched a changed CAD field value; other prose amounts (for example enrich.js cost notes, deepdive-01 Azure costs, deepdive-06) were not touched.
- op_business (10.99 CAD) and op_teams_starter (29.95 CAD) keep 1Password CAD list prices; their USD per-user fields changed to 8.99 and 24.95 and will not reproduce those CAD values at 1.4247.
- Rebrand corrections applied as names: Idira (CyberArk products), C1.ai (ConductorOne, "Acquired by Workday" per the research note), Devolutions Cloud, Dashlane Omnix, Palo Alto Networks Next-Generation Trust Security (Venafi row), StrongDM (now part of Delinea), SailPoint Human Fabric. Check that shortlist copy, deep dives and stack descriptions still use consistent names (several still say CyberArk, Venafi, ConductorOne).
- Dates left as "May 2026" on purpose because the sweep did not re-verify them: personal-stack MFA steps 4.1 to 4.7 ("verified May 2026"), deepdive-08, 11, 12 and methodology Quebec sovereignty paragraphs ("as of May 2026"), data.js owner verdict "Cheapest business-grade PWM in May 2026", README "As of May 202x" note. Updated to November 2026: methodology Data freshness, intro, hero pill, footer, i18n freshness and taglines.
- layers.md has no L6 section (L5 is followed by "Why split this way", then L7). Title and body were fixed to 9 layers but the L6 text is still missing. README still lists 16 deep dives while 17 exist. deepdive-14 now says 14 L6 products but its tables list fewer (CertKit and others are not described).
- methodology vendor-coverage claims (Microsoft 6 of 9 layers, CyberArk and Google 5 of 9, Keeper 4 layers) were reworded to "of 9" but not re-derived from the new rows.
- Em dash pass: 1128 lines rewritten by rule (label -> colon, parenthetical pairs -> commas, clause breaks -> comma or period). Placeholder "-" values became "n/a" in data.js and enrich.js and "-" in UI code. app.js comparisons against the placeholder were converted consistently, so "n/a" data in bio/rto fields now render as a dash like the old placeholder did. A spot review of French and Quebec strings is advised. fr.json footer "Revue des 5 couches" was corrected to 9. README em dashes were also cleaned.
- French content: editor_reasoning.fr stays TODO_FR for all rows including the 27 new ones; fr.json blurb strings that began with a dash now begin with a comma and are unused by app.js.
- Unused research outputs: 188 "unverifiable" items across the five layer files, and weak-passwords-changes.json, were not applied or reviewed in this pass.
- src/build.py header still says "v10 build"; app.js still contains v10 comments. Cosmetic.
- The weak-passwords page was replaced wholesale (NordPass 2026 data). Internal anchors from index.html or other pages into the old headings were not checked.

## Validation results

- node --check data.js: OK
- node --check enrich.js: OK
- node --check app.js: OK
- json i18n/en.json: OK
- json i18n/fr.json: OK
- product ids unique: True
- total: 165
- dist em dash U+2014: 0
- dist en dash U+2013: 0
- dist contains H4L: 0
- dist contains 2Z1: 0
- dist contains 5 layers: 0
- dist contains Périès: 0
- dist has builtin_google: True
- dist has builtin_apple: True
- dist has builtin_edge: True
- dist has builtin_firefox: True
- dist has builtin_samsung: True
- dist has bw_families: True
- dist has proton_pass_family: True
- dist has openbao: True
- dist has nordpass_enterprise: True
- dist has certkit: True
- dist has descope_ciam: True
- dist has segura_pam: True
- dist has gitlab_secrets_manager: True
- dist has rsa (should be False): False
- Saving passwords in Chrome callout: True
- warning rendering code: True
- count statements in dist (N products): ['11', '14', '165', '30']
- src em/en dashes: 0
- per layer: {'L1': 59, 'L2': 17, 'L3': 22, 'L4': 7, 'L5': 12, 'L6': 14, 'L7': 15, 'L8': 8, 'L9': 11}
- build.py: success, dist/index.html 1.27 MB (not deployed)
- Headless Chrome load of dist/index.html: 0 page errors, hero count 165, 165 table rows, 5 warning markers, builtin_google detail panel renders the warning line, estimateCost(bw_teams_cloud, 30) = 2052
- Post-apply check: every applied correction was compared to the final merged value; only the 3 URL/shortlist redirects above differ by design

## Merge pass (2026-11-30)

Applied in this order. Counts after the pass: 166 products, L1 60, L2 17, L3 22, L4 7, L5 12, L6 14, L7 15, L8 8, L9 11.

### 1. Verifier fixes (verification.json: 52 CONFIRMED, 30 PARTLY, 4 UNSUPPORTED, 2 FALSE)
- FALSE items corrected; PARTLY items tightened to what the source supports; UNSUPPORTED items removed or softened.
- Bitwarden Families stated as 47.88 USD/yr (about 68$ CAD); Premium as 19.80 USD/yr (about 28$ CAD), in data, content and the personal-stack table.
- AWS regions corrected; per-product Idira names and the EPM deadline dropped, wording is "CyberArk, now Idira, a Palo Alto Networks company"; Zoho price "not publicly listed"; Delinea fixed versions with no "active exploitation" claim; One Identity "separation from Quest announced June 26, 2026, in progress"; unsupported BeyondTrust claims removed; Bell, xPayrience, Loblaw and CRA rows fixed; BDC 73% reworded to "have experienced a cyberattack"; dead ITRC link and the 27% figure removed; unsourced anecdotes prefixed "Illustrative example:".
- NordPass 2026 Canada list kept, citing the two press outlets, with a note that nordpass.com had not published the 8th edition at verification time.
- Gartner placements sourced only from a single competitor page carry "(per vendor announcement; pending Gartner confirmation)".

### 2. 1Password (op_personal)
- editor_score 5 to 4. Reasoning updated from score_explanations.json score_change_reason (Nov 2026 backend incident, vaults not affected) and now ends with "revisit when 1Password publishes its root-cause report".

### 3. Score explanations (score_explanations.json)
- 32 products got score_tooltip {en,fr}, score_earned {en[],fr[]}, score_missing {en[],fr[]}, score_watch {en[],fr[]} in enrich.js. Every score in the file matches the matrix editor_score (checked).
- Stars in the table, compare view and shortlist carry title and aria-label (role="img") in the current language; products without explanations keep the plain "n/5".
- Detail panel under Editor's score lists "What earned the stars", "What's missing for 5/5" and "What to watch" (FR equivalents).
- rubric_summary (EN/FR) is shown as a small legend line under the table status bar (RUBRIC_SUMMARY in enrich.js, #rubric-legend).

### 4. personal-stack.md star table
- Stars now match the matrix: Bitwarden Free 4, Premium 5, Families 5, 1Password 4, Proton Pass Plus 4, Keeper 4, Apple Keychain 3, Google 2, Dashlane 3, NordPass 3, LastPass 1.
- Prices restated at 1 USD = 1.4247 CAD, CAD in "68$" style: Proton Pass Plus in CAD (not euros), Keeper Personal, Dashlane, NordPass, LastPass; SMB table (Bitwarden Teams 4 USD, 1Password Business 8.99 USD, Keeper Business 4 USD) updated to the data values.
- Removed unverified "Keeper Family $75/yr" and "LastPass Family $4/mo" figures (now "Family plan"). The 1Password row is labelled "Individual / Family" because the matrix product is that combined plan (3.99 USD/mo).

### 5. Advanced self-hosting section
- advanced-selfhost.md inserted into personal-stack.md after the picks and the LastPass note, before "What changed since 2022", as a collapsible <details class="advanced-selfhost"> titled "Advanced users only: self-hosting". Its [Bitwarden Families](#the-5-picks) anchor already matches the existing picks id.
- NOT WIRED: advanced-selfhost.fr.md. build.py reads only whole-page FR keys (intro, layers, methodology, personal_stack, framework_alignment, compliance_legend, weak_passwords) and src/content/fr has no personal-stack.md, so FR falls back to EN for the whole page. The FR file was copied to src/content/fr/advanced-selfhost.fr.md for later use.

### 6. KeePass 2.x (keepass2, L1, editor_score 3)
- Added from keepass2.json (entry in data.js, enrichment in enrich.js). languages and browser_count omitted (unverified); g2_rating, pentest_cadence, bug_bounty set to "n/a".

### 7. Unrated rows
- editor_score null now renders "Not yet rated" (FR "Pas encore évalué") instead of a dash or 0 stars: nordpass_enterprise, openbao, gitlab_secrets_manager, certkit, descope_ciam, segura_pam. Sorting fixed so that unrated rows always sort last and two nulls compare equal (verified asc/desc, no errors).

### 8. Costs
- keeper_pam is quote-only: cost_5u, cost_30u, cost_300u, cost_1000u null, cost_year_cad 0 and cost_per_user_mo_usd 0 (same convention as conjur_ent); cost_note says "Quote only" and mentions the unverified third-party figure of about 85 USD per user per month. estimateCost now returns "quote" for such rows instead of showing $0.
- STACKS cost_5u / cost_30u recomputed from the products' current CAD values (license plus self-host infra estimate, products with no public price or quote-only excluded, listed in a new cost_basis line on each card): bootstrap 1551 / 12568, growth 3675 / 22054, sovereign 2683 / 10577, enterprise_ready 3419 / 10770 (previously 0/0, 385/2010, 670/3735, 1240/7440, which were hand-entered).
- Flags for the coordinator: (a) stack_bootstrap picks include paid products (Specops uReset, Okta Identity Governance, Teleport Cloud price), so its description no longer says "zero license cost" and now says mostly open source with those picks paid; swapping those picks for OSS alternatives is an editorial call left open. (b) enterprise_ready and sovereign totals are partial floors because most picks are quote-only. (c) sailpoint_pwd_mgmt has cost_5u 0 but cost_30u 7693 (existing data oddity, left as is).

### 9. Counts
- 166 products, L1 60 in hero chip, meta/OG/Twitter/JSON-LD descriptions, intro.md, personal-stack.md, methodology v19 line ("28 new products (166 total)"), README, i18n en/fr table_subtitle and the data.js header comment.

### Validation (after merge pass)
- node --check data.js, enrich.js, app.js: OK; i18n JSON: OK; 166 unique ids, per layer 60/17/22/7/12/14/15/8/11; every product has enrichment.
- Zero U+2014 / U+2013 in src and dist; no H4L, 2Z1, "5 layers" or accented Peries variants.
- Headless Chrome (EN and FR): 166 rows, hero 166, 0 console or page errors; tooltips, aria-labels, detail lists, legend, "Not yet rated" and sorting checked.

## v19.3 pass 2 changes

- bw_free_personal | gartner | 4.7/5 (77)
- bw_free_personal | enrich.reviews_count | 77
- keeper_business | gartner | 4.6/5 (285)
- keeper_business | enrich.reviews_count | 285
- bw_secrets_manager | oss | Source-available: server repo is AGPL v3 by default; code under /bitwarden_license is under Bitwa...
- vault_pki | enrich.g2_rating | 4.4/5 (69) (HashiCorp Vault overall; no PKI-specific listing)
- zerossl | enrich.g2_rating | 4.4/5 (83)
- dashlane_business | gartner | 4.6/5 (152) Dashlane Business
- enpass_business | compliance | SOC 2 Type II, ISO 27001:2022, GDPR
- padloc | enrich.year_founded | 2015
- cyberark_workforce | self_host | partial (SaaS app; credentials can optionally be stored in a self-hosted CyberArk Vault)
- cyberark_workforce | type | Cloud SaaS (optional self-hosted vault storage)
- vault_oss | breaches | No Vault product breach. Apr 2021: HashiCorp release GPG signing key exposed via Codecov supply-c...
- vault_oss | scim | no (SCIM is Vault Enterprise only)
- hypr_enterprise | name | HYPR Enterprise Passkeys
- entra_sspr | enrich.year_founded | 2014
- ad_cs | verdict.ciso | Ubiquitous + dangerous. Misconfigured AD CS is a famous APT pivot point (ESC1-ESC16). Audit it or...
- scrt_link | use_case | Want a cheap hosted option with API, Swiss jurisdiction
- cert_manager | free_unlock | Commercial support and FIPS builds available through Palo Alto Networks' Long Term Support (LTS) ...
- keyfactor_command | free_note | Commercial sibling of EJBCA. Pricing quote-based. $1B+ strategic growth investment led by Summit ...
- strongdm | ha_arch | StrongDM control plane (StrongDM part of Delinea, acquisition completed Mar 5, 2026); control pla...
- bw_sh_teams | enrich.product_url | https://bitwarden.com/help/self-host-an-organization/
- jumpcloud | free | no ongoing free plan stated (30-day free trial with full functionality)
- jumpcloud | enrich.cost_note | Device Management listed at $9/user/mo billed annually ($11 billed monthly); Platform Essentials ...
- appviewx_avx_one | enrich.product_url | https://www.appviewx.com/products/avx-one-clm-2024-12/
- lets_encrypt | free_note | Free TLS certificates from a nonprofit CA
- okta_privileged_access | canada_region | Yes: Okta has cells in Canada ("Okta has cells located throughout the US, EMEA, Japan, Australia,...
- okta_identity_governance | canada_region | Yes: Okta has cells in Canada ("Okta has cells located throughout the US, EMEA, Japan, Australia,...
- okta_customer_identity | canada_region | Yes: Okta has cells in Canada ("Okta has cells located throughout the US, EMEA, Japan, Australia,...
- oracle_identity_governance | enrich.product_url | https://www.oracle.com/security/identity-management/governance/
- avatier_pwm | enrich.g2_rating | 4.6/5 (31)
- ad_cs | enrich.g2_rating | 3.4/5 (12)
- nordpass_business | gartner | 4.4/5 (22)
- bw_teams_cloud | enrich.audit_log_retention | Retained indefinitely (web app and API view up to 367 days at a time)
- bw_teams_cloud | enrich.siem_integration | Yes (Elastic, Microsoft Sentinel, Panther, Rapid7, Sumo Logic, Splunk, plus Generic HEC push; Tea...
- bw_teams_cloud | enrich.webhooks | true
- proton_pass_business | name | Proton Pass Professional
- bravura_pass | vendor_loc | Mississauga, Ontario, Canada (HQ); Calgary, Alberta office
- entra_free | enrich.year_founded | 2013
- onelogin | type | Cloud IdP
- fastpass_sspr | enrich.year_founded | 2000
- privnote | verdict.ciso | Veteran service. Notes are encrypted in the browser before being stored. Not independently verifi...
- manageengine_sspr | vendor_loc | Chennai, India
- scrt_link | enrich.itsm_integration | no
- ad_cs | free_limitations | ["Windows-only", "Notoriously bad UX", "No native automation", "PQC (ML-DSA) only on Windows Serv...
- ejbca_ce | free_note | Open-source subset of EJBCA Enterprise (LGPL-2.1, an OSI-approved license). Current release: EJBC...
- omada_identity | vendor | Omada (majority-owned by GRO Fund III and Kirk Kapital since 2025; acquired EmpowerID in Sept 2026)
- jumpcloud_pam | name | JumpCloud PAM + Access Requests (JIT)
- aws_sm | canada_region | yes
- sectigo_certificate_manager | enrich.product_url | https://www.sectigo.com/resource-library/sectigo-certificate-manager-brief
- google_trust_services | compliance | WebTrust seals: Certification Authorities, Baseline Requirements for SSL/TLS, Network Security Re...
- saviynt_pam | name | Saviynt Privileged Access Management (PAM)
- saviynt_pam | enrich.product_url | https://saviynt.com/products/privileged-access-management-software-solutions
- ping_one_ciam | enrich.product_url | https://www.pingidentity.com/en/platform/pingone-for-customers
- bw_secrets_manager | canada_region | no (cloud is US and EU only; self-host for Canadian residency)
- ejbca_ce | enrich.g2_rating | 4.5/5 (40) (listing is Keyfactor EJBCA, covers Enterprise and CE)
- avatier_pwm | gartner | 4.8/5 (8) Avatier Identity Anywhere in Password Management Tools
- enpass_business | entra_sso | SAML 2.0 SSO for admin console only (Entra ID, Okta, Google Workspace, any SAML IdP); end users u...
- enpass_business | scim | Full (SCIM 2.0: Entra ID, Okta, OneLogin, JumpCloud, Ping Identity)
- enpass_business | one_time_share | no native (item copy encrypted with a pre-shared key to another Enpass user; page does not descri...
- enpass_business | vendor_loc | Gurugram, India (Sinew Software Systems); US entity not verified
- nordpass_business | enrich.product_url | https://nordpass.com/business-password-manager/
- manageengine_pmp | breaches | No vendor breach. Product: CVE-2022-35405 critical RCE in Password Manager Pro build 12100 and be...
- psono_ce | use_case | Small teams with no SSO need (teams of up to 10 users can use all business features free, incl. S...
- pleasant_keepass_hub | free | no
- conjur_oss | oss | yes (LGPL-3.0)
- conjur_oss | verdict.owner | Free OSS but ops-heavy. Parent CyberArk now owned by Palo Alto Networks; watch the OSS roadmap.
- onetimesecret | name | Onetime Secret (onetimesecret.com)
- bw_send | vendor_loc | Santa Barbara, USA
- sectigo_certificate_manager | verdict.ciso | Cloud-native CLM. Vendor-agnostic, manages certs from any CA, including your AD CS. Strong PQC po...
- cyberark_pam_self_hosted | name | Idira PAM Self-Hosted (formerly CyberArk PAM Self-Hosted)
- cyberark_pam_self_hosted | enrich.vendor_url | https://www.paloaltonetworks.com/idira
- akeyless | sla | 99.99% monthly uptime for SaaS across all support tiers
- avatier_pwm | enrich.product_url | https://www.avatier.com/products/identity-management/password-management/resources/enterprise-pas...
- digicert_certcentral | enrich.product_url | https://www.digicert.com/tls-ssl/certcentral-tls-ssl-manager.html
- keeper_pam | compliance | FedRAMP High, GovRAMP, SOC 2, HIPAA, ISO 27001, ISO 27017, ISO 27018, GDPR
- one_identity_safeguard | enrich.product_url | https://www.oneidentity.com/products/one-identity-safeguard-for-privileged-passwords/
- lastpass_business | editor_reasoning.en | ⛔ Disqualified: 2022 breach exposed encrypted vaults. June 2026: second customer-data exposure vi...
- cyberark_workforce | editor_reasoning.en | Gartner PAM Leader 7 years but overkill for civilian (non-government) deployments. 3-4x cost of B...
- beyondtrust_ps | editor_reasoning.en | Gartner PAM Leader. Bundles remote support. Overkill at 30u. Vendor track record: Dec 2024 stolen...
- lets_encrypt | editor_reasoning.en | Used by about 65% of all websites (W3Techs, Nov 2026). Free, automated, ACME-native. Use for ever...
- entra_free | breaches | 2023: Storm-0558 used an acquired Microsoft account (MSA) consumer signing key and a token valida...
- entra_sspr | breaches | No SSPR-specific incident. Underlying Microsoft identity platform: Storm-0558 (2023, tokens forge...
- op_item_sharing | breaches | Nov 2026 (1Password post dated Nov 25, 2026; investigation began Nov 19): an attacker accessed an...
- google_trust_services | verdict.ciso | Google-operated CA. Strong for GCP-native deployments. One of the largest issuers by certificate ...
- entra_p1 | breaches | 2023: Storm-0558 used an acquired Microsoft account (MSA) consumer signing key and a token valida...
- entra_p2 | breaches | 2023: Storm-0558 used an acquired Microsoft account (MSA) consumer signing key and a token valida...
- op_developer | breaches | Nov 2026: attacker used an employee GitHub account to push malicious code to backend services and...
- google_trust_services | editor_reasoning.en | Google-run public CA. Free for GCP customers. Multi-CA strategy: pair with Let's Encrypt for div...
