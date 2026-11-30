# Bitwarden Lite: Dec 2025 GA status

In December 2025, Bitwarden Unified exited beta and was renamed **Bitwarden Lite**. Single Docker container, ~2 GB RAM. Vendor explicitly states: "should be used for personal and home labs, not in any business contexts."

## For personal homelabs

Bitwarden Lite is now a legitimate choice. Trade-offs vs. Vaultwarden:

| Dimension | Bitwarden Lite | Vaultwarden |
|-----------|----------------|-------------|
| RAM footprint | ~2 GB | ~50 MB |
| Server codebase | Official Bitwarden code | Community Rust reimplementation |
| Security patching | Aligned with main Bitwarden cadence | Community-maintained |
| Vendor support path | Available (informal) | None |
| All premium features unlocked | Yes (no license needed for personal) | Yes (no license needed) |
| Mobile/browser apps | Official Bitwarden | Official Bitwarden (server-compatible) |

## For small-to-mid organizations (5-30 users)

Lite's explicit "not for business" disclaimer rules it out. The supported business paths are:
- Bitwarden Cloud Teams or Enterprise
- Bitwarden Self-Host (multi-container) on Azure / Hyper-V / on-prem
- Vaultwarden (community, no vendor accountability)

## Why this matters

Many writeups conflate "self-host Bitwarden" with one option. There are actually three distinct self-host paths:
1. **Official multi-container Bitwarden Self-Host**: supported for business, requires license
2. **Bitwarden Lite (formerly Unified)**: official single container, personal/homelab only
3. **Vaultwarden**: community Rust server, no license, business use at your own risk

Each has different operational characteristics. Pick deliberately.
