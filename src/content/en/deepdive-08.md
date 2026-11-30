# Passkey / FIDO2 maturity (May 2026)

FIDO Alliance Cross-Platform Credential Exchange (CXP) standard still in draft as of May 2026. Until CXP ships, passkeys created in Apple Keychain don't sync to Windows; passkeys in 1Password don't sync to Bitwarden; etc. Each vendor's passkeys live in their own walled garden.

## Third-party password managers as the workaround

Only third-party managers (Bitwarden, 1Password, Dashlane, Keeper) treat "every device the user owns" as the unit of sync. If you create a passkey inside Bitwarden, you can use it on iOS, Android, Windows, macOS, Linux, anywhere Bitwarden runs.

## Microsoft Entra passkey support (March 2026 update)

Microsoft Entra added synced-passkey support in March 2026. You can now enroll a Bitwarden-stored passkey for your Entra account that syncs to all your devices. This eliminates a major friction point for organizations using Entra ID with third-party password managers.

## Current state per L1 vendor

| Vendor | Passkey storage | Passkey sync | Notes |
|--------|-----------------|--------------|-------|
| Bitwarden | ✅ | ✅ cross-device via vault | Beta moved to GA Q1 2025 |
| 1Password | ✅ | ✅ cross-device via vault | Best UX for passkey enrollment |
| Keeper | ✅ | ✅ cross-device via vault | Solid |
| Dashlane | ✅ | ✅ cross-device via vault | Solid |
| NordPass | ✅ | ✅ cross-device via vault | Recent addition |
| Proton Pass | ✅ | ✅ cross-device via vault | Good |
| Enpass | ✅ | ✅ via your M365 storage | Stores in your cloud |
| Vaultwarden | ✅ | ✅ (uses BW clients) | Works because BW clients work |

## When CXP ships

When the FIDO CXP standard finalizes (expected late 2026 / early 2027), it becomes possible to migrate passkeys between vendors. Until then, vendor lock-in around passkeys is a real concern. Pick a vendor you intend to stay with for 2-3 years minimum.
