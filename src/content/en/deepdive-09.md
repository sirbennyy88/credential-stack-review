# Authentik vs Authelia vs Keycloak

Three OSS IdP options for a personal self-hosted homelab:

## Comparison table

| Dimension | Keycloak | Authentik | Authelia |
|-----------|----------|-----------|----------|
| Language | Java (JVM) | Python + Go | Go |
| RAM | 1 GB+ | ~300 MB | ~30 MB |
| Storage backend | PostgreSQL/MySQL | PostgreSQL | SQLite/PostgreSQL |
| SAML 2.0 | ✅ full | ✅ full | ⚠️ partial |
| OIDC | ✅ full | ✅ full | ✅ full |
| LDAP federation | ✅ | ✅ | ✅ (LLDAP companion) |
| Visual flow builder | ⛔ | ✅ excellent | ⛔ |
| Web Admin UI | ✅ heavy | ✅ modern | ⛔ config-file only |
| ForwardAuth (reverse proxy) | ⛔ | ✅ | ✅ |
| Best for | Enterprise with team | Self-hosting SaaS-like UX | Homelab with Traefik |

## Recommendations

**For a personal self-hosted homelab:** **Authentik**. The visual flow builder is genuinely best-in-class. You can build a flow like "require password + TOTP if outside Canadian IPs" with drag-and-drop. Memory footprint is reasonable for a modest workstation.

**For an SMB 5 users:** Use Entra ID Free. No self-hosted IdP needed. The work to operate Authentik / Authelia exceeds the cost savings vs. just using the M365 IdP you already have.

**For an SMB at 30+ users with regulatory pressure:** Reconsider. Entra remains the right answer unless you have a specific reason to not use it.

## What Authentik does that Entra doesn't

- Pure self-host (no Microsoft tenant dependency)
- Cheap (free at all scales)
- Full visual policy editor (Entra has Conditional Access but the UX is dense)
- ForwardAuth integration with Traefik/Nginx/Caddy for protecting bare HTTP services

## What Entra does that Authentik doesn't

- Native AD integration via Entra Connect (Authentik can do LDAP but it's manual)
- Conditional Access with Microsoft's threat intelligence baked in
- Bundled at $0 with any M365 SKU you're already paying for
- Microsoft accountability and SLA
