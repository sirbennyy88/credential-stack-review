# Browser extension MV3 compliance

Chrome 138 dropped Manifest V2 mid-2025. All major password managers (Bitwarden, 1Password, Keeper, Dashlane, NordPass, Proton, Enpass, Passbolt) shipped MV3-compliant extensions before the deadline.

## What this means

MV3 changes how browser extensions work:
- Background scripts replaced with service workers (event-driven, can't keep state in memory)
- Stricter permissions model
- Limits on remote code execution (better security)

For password managers, the practical impact has been:
- Faster autofill in some cases (service workers wake on demand)
- Slightly different UX for unlocking the vault (vault unlock no longer persists across browser restart for some products)

## No practical impact for the organization scenario in 2026

All 8 viable L1 vendors have MV3 extensions for Chrome, Edge, Firefox, Safari, Brave. Don't make this a selection criterion.

## What's coming next

Chrome 144 (expected late 2026) will further restrict extension capabilities. Bitwarden and 1Password have already announced plans to adapt. Smaller vendors may struggle.
