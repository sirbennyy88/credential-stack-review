# Authentik vs Authelia vs Keycloak

Trois options d'IdP open source pour un homelab personnel self-hosted :

## Tableau comparatif

| Dimension | Keycloak | Authentik | Authelia |
|-----------|----------|-----------|----------|
| Langage | Java (JVM) | Python + Go | Go |
| RAM | 1 Go+ | ~300 Mo | ~30 Mo |
| Backend de stockage | PostgreSQL/MySQL | PostgreSQL | SQLite/PostgreSQL |
| SAML 2.0 | ✅ complet | ✅ complet | ⚠️ partiel |
| OIDC | ✅ complet | ✅ complet | ✅ complet |
| Fédération LDAP | ✅ | ✅ | ✅ (LLDAP en complément) |
| Concepteur visuel de flux | ⛔ | ✅ excellent | ⛔ |
| Interface d'administration Web | ✅ lourde | ✅ moderne | ⛔ fichier de configuration seulement |
| ForwardAuth (reverse proxy) | ⛔ | ✅ | ✅ |
| Idéal pour | Entreprise avec équipe | Self-hosting avec UX de type SaaS | Homelab avec Traefik |

## Recommandations

**Pour un homelab personnel self-hosted :** **Authentik**. Le concepteur visuel de flux est vraiment le meilleur de sa catégorie. Vous pouvez construire un flux comme « exiger mot de passe + TOTP si hors des IP canadiennes » par glisser-déposer. L'empreinte mémoire est raisonnable pour un poste de travail modeste.

**Pour une PME de 5 utilisateurs :** utilisez Entra ID Free. Aucun IdP self-hosted n'est nécessaire. Le travail pour exploiter Authentik / Authelia dépasse les économies réalisées par rapport à l'utilisation de l'IdP M365 que vous avez déjà.

**Pour une PME de 30+ utilisateurs avec pression réglementaire :** reconsidérez. Entra reste la bonne réponse, sauf si vous avez une raison précise de ne pas l'utiliser.

## Ce qu'Authentik fait et qu'Entra ne fait pas

- Self-host pur (aucune dépendance à un tenant Microsoft)
- Économique (gratuit à toutes les échelles)
- Éditeur de politiques entièrement visuel (Entra a l'accès conditionnel, mais l'UX est dense)
- Intégration ForwardAuth avec Traefik/Nginx/Caddy pour protéger des services HTTP sans protection

## Ce qu'Entra fait et qu'Authentik ne fait pas

- Intégration AD native via Entra Connect (Authentik peut faire du LDAP, mais c'est manuel)
- Accès conditionnel avec la veille des menaces de Microsoft intégrée
- Inclus à 0$ avec tout SKU M365 que vous payez déjà
- Responsabilité et SLA de Microsoft
