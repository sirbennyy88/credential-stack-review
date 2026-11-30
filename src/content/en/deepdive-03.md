# Migration tooling per product

Bitwarden has the most comprehensive import library: 40+ formats. Direct API import from LastPass uses your LastPass credentials (no export needed). 1Password's importer is polished but narrower. Keeper imports from 20+ sources.

## What does NOT migrate cleanly (any tool)

- TOTP authenticator secrets, must be re-enrolled per account
- Browser-saved passwords without URLs (become "Untitled")
- Shared folder permissions, recreate manually
- Audit logs from source vault
- Custom field metadata (some formats only)
- Vault item icons / colors (custom branding)

## Realistic time estimates

| Source → Target | 5-user migration | 30-user migration |
|-----------------|------------------|-------------------|
| LastPass → Bitwarden | 4-8 hours | 16-24 hours |
| 1Password → Bitwarden | 6-10 hours | 20-30 hours |
| Browser → 1Password | 2-4 hours per user | n/a, must be per-user |
| KeePass → Bitwarden | 1-2 hours | 4-8 hours |

## Migration playbook (any source)

1. **Audit first**: export and review what's actually in the source vault. Many vaults have years of stale entries.
2. **Tier the data**: production secrets (rotate during migration), service accounts (verify still active), personal passwords (consider whether they should move at all).
3. **Pilot with 1 user**: full round trip before mass migration.
4. **Run vaults in parallel for 30 days**, old vault read-only, new vault primary.
5. **Re-enroll TOTP last**: most painful step, batch over a week.
