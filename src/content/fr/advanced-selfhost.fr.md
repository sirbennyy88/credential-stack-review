## 🛠️ Utilisateurs avancés seulement · Héberger soi-même son coffre

<div class="real-story-callout" markdown="1">

🚨 **Lisez ceci d'abord.** Faire du self-host d'un gestionnaire de mots de passe, c'est devenir l'équipe de sécurité : les mises à jour, les backups, les certificats TLS et la disponibilité sont à votre charge. Si le coffre tombe en panne ou est compromis à 2 h du matin, personne ne répond au téléphone. **Si cette phrase ne vous tente pas, arrêtez-vous ici et utilisez [Bitwarden Families](#the-5-picks)** (environ 68$ par année pour 6 personnes). Rien de ce qui suit n'est meilleur pour le grand public, et rien n'est obligatoire pour être bien protégé.

</div>

Cette section s'adresse aux gens à l'aise avec la technique et aux amateurs de homelab qui opèrent déjà un serveur, lisent les notes de version et ont déjà restauré un backup au moins une fois. Les coûts ci-dessous sont des estimations mensuelles en CAD avant taxes, et couvrent surtout l'hébergement (un petit VPS coûte environ 5$ à 10$ par mois; du matériel que vous possédez déjà coûte environ 0$, plus l'électricité). L'effort va de 1 (installer et oublier) à 5 (demande du vrai temps d'administrateur système).

---

### Vaultwarden

> **Ce que c'est :** un serveur compatible Bitwarden, non officiel et développé par la communauté, écrit en Rust. Vous utilisez les applications et extensions officielles de Bitwarden et les pointez vers votre propre adresse.
> **Pour qui :** une personne en homelab ou un petit groupe familial qui veut les clients Bitwarden sans serveurs hébergés par Bitwarden.
> **Effort :** 3/5 · **Coût :** 0$ à 5$/mois (hébergement seulement) · **Licence :** AGPL
> **Risque principal :** la charge de mises à jour. Nous comptons environ 30 avis de sécurité entre février et octobre 2026 dans les notes de version du projet (dont 17 depuis mai, avec les derniers correctifs dans la 1.37.4 du 5 octobre, y compris un avis de gravité élevée touchant la révocation de membres d'une organisation). Ce n'est pas une raison de l'éviter, c'est une raison de rendre les mises à jour obligatoires. Une instance exposée à Internet et en retard de trois versions est un risque.

À savoir : toutes les fonctions des clients Bitwarden sont débloquées, mais il n'y a pas de support du fournisseur, pas de SOC 2 et pas de SCIM. C'est un projet communautaire, pas un produit Bitwarden, et Bitwarden ne le supporte pas.

### Bitwarden Lite

> **Ce que c'est :** l'option de self-host officielle de Bitwarden en un seul conteneur (image `ghcr.io/bitwarden/lite`, anciennement appelée « Unified »). Même code serveur officiel, un seul conteneur, avec SQLite, PostgreSQL, MySQL/MariaDB ou MSSQL comme base de données.
> **Pour qui :** quelqu'un qui veut le code serveur officiel de Bitwarden et des versions maintenues par le fournisseur à la maison. Bitwarden précise que c'est pour un usage personnel et homelab, **pas pour une entreprise**.
> **Effort :** 3/5 · **Coût :** 0$ à 5$/mois (hébergement seulement); les fonctions Premium demandent une licence payante (environ 2$/mois)
> **Risque principal :** vous appliquez quand même les mises à jour vous-même, et un avis serveur en juillet 2026 exigeait que les self-hosters soient à la version 2026.6.2 ou plus récente (voir [CCCS AV26-683](https://cyber.gc.ca/en/alerts-advisories/bitwarden-security-advisory-av26-683)). Un seul conteneur veut dire pas de haute disponibilité : si l'hôte tombe, vous restaurez à partir d'un backup.

Pourquoi le choisir plutôt que Vaultwarden : vous avez le code serveur et la documentation du fournisseur. Pourquoi pas : c'est plus lourd que Vaultwarden, et les fonctions d'organisation ne font pas partie de cette édition.

### KeePassXC + Syncthing

> **Ce que c'est :** aucun serveur. KeePassXC garde un fichier `.kdbx` chiffré sur votre ordinateur, et Syncthing le copie de pair à pair entre vos appareils. Des applications mobiles ouvrent le même fichier : **KeePassium** (iOS et macOS, le palier gratuit couvre les passkeys et la synchronisation), **KeePassDX** (Android, entièrement gratuit) ou **Strongbox** (iOS et macOS, le palier gratuit permet d'éditer les bases; notez le changement de propriétaire en 2025 et des mises à jour plus lentes depuis).
> **Pour qui :** une seule personne qui ne veut ni serveur, ni fournisseur, ni surface d'attaque exposée à Internet.
> **Effort :** 2/5 · **Coût :** 0$ (KeePassium Premium environ 25$/année, Strongbox Pro environ 35$/année, les deux facultatifs)
> **Risque principal :** les conflits de synchronisation et la récupération. Deux appareils qui modifient le fichier en même temps peuvent créer des copies en conflit, et si tous vos appareils sont perdus sans backup, le coffre est perdu. Il n'y a ni partage familial ni accès d'urgence.

### Passbolt CE et Psono CE

> **Ce que c'est :** des gestionnaires de mots de passe en self-host orientés équipe, avec dossiers partagés. Passbolt CE (Luxembourg) utilise OpenPGP et offre des extensions pour Chrome, Firefox, Edge, Brave et Safari. Psono CE (Allemagne, esaqa GmbH) offre des clients web, mobiles et pour navigateur.
> **Pour qui :** une famille ou un petit groupe homelab qui a besoin d'identifiants partagés avec un accès par personne, et qui est à l'aise d'opérer une pile à plusieurs composantes.
> **Effort :** 4/5 · **Coût :** 5$ à 15$/mois (hébergement; Passbolt exige aussi un service SMTP fonctionnel)
> **Risque principal :** le poids opérationnel. Plus de pièces mobiles que Vaultwarden, une communauté plus petite et des applications mobiles moins soignées. Passbolt CE n'a ni SSO, ni SCIM, ni journaux d'audit avancés, et ses passkeys se limitent au MFA (pas de stockage de passkeys). Psono CE n'a ni SAML, ni OIDC, ni LDAP, ni journalisation d'audit (ces fonctions sont dans son Enterprise Edition, gratuite jusqu'à 10 utilisateurs selon le fournisseur).

<details>
<summary>📌 <strong>Lequel pour une famille?</strong></summary>

Pour la plupart des familles, aucun des deux. Bitwarden Families coûte moins cher que le temps passé à opérer l'un ou l'autre. Choisissez Passbolt ou Psono seulement si vous voulez précisément un modèle de dossiers partagés de type équipe et que vous aimez déjà gérer l'infrastructure.

</details>

### AliasVault (liste de surveillance seulement)

> **Ce que c'est :** un coffre plus récent, auto-hébergeable, qui combine mots de passe et service d'alias courriel. Plus de 16 000 utilisateurs infonuagiques et des versions mensuelles en 2026, mais toujours **pré-1.0 (0.31 en octobre 2026) et sans audit de sécurité indépendant**.
> **Pour qui :** les amateurs de homelab qui veulent expérimenter. **Ne le laissez pas être le seul gardien d'identifiants critiques.**
> **Effort :** 4/5 (le serveur de courriel intégré demande le port 25 et du travail DNS) · **Coût :** 0$ à 10$/mois
> **Risque principal :** non audité, pré-1.0, projet mené surtout par un seul mainteneur, pas encore d'accès d'urgence. À revoir quand la 1.0 et l'audit seront sortis.

---

### Liste de durcissement (hardening)

Si vous faites du self-host avec l'un des outils ci-dessus, faites ces dix choses. En sauter une, c'est comme ça que les coffres auto-hébergés se font compromettre.

1. **N'exposez jamais le panneau d'administration publiquement.** Bloquez `/admin` au niveau du reverse proxy ou désactivez-le.
2. **Préférez l'accès privé.** Joignez le coffre par Tailscale ou WireGuard plutôt que de l'ouvrir à tout Internet.
3. **Placez-le derrière un reverse proxy avec TLS automatique** (Caddy, Traefik ou Nginx avec Let's Encrypt). Jamais de HTTP en clair.
4. **Hachez le jeton d'administration de Vaultwarden avec Argon2** au lieu de le garder en clair.
5. **Désactivez les inscriptions ouvertes** et invitez les utilisateurs explicitement.
6. **Appliquez la règle 3-2-1 pour des backups chiffrés, et testez la restauration.** Trois copies, deux types de supports, une hors site, toutes chiffrées. Un backup non testé est un espoir, pas un backup.
7. **Mettez à jour selon un horaire.** Mises à jour automatiques, ou une habitude fixe de patch chaque semaine. Abonnez-vous aux avis de sécurité GitHub du projet pour connaître les correctifs dès leur sortie.
8. **Ajoutez une limitation de débit (rate limiting) ou fail2ban** sur le point de connexion.
9. **Gardez un kit d'urgence hors ligne :** mot de passe maître, codes de récupération et notes d'accès au serveur sur papier, rangés en lieu sûr, pour qu'un proche puisse récupérer l'accès si vous ne pouvez pas.
10. **Protégez votre propre compte avec une clé matérielle (FIDO2)**, et gardez une deuxième clé dans le kit d'urgence.

---

### Si vous voulez X, choisissez Y

| Si vous voulez... | Choisissez | Pourquoi |
|---|---|---|
| Aucun serveur, aucun entretien, partagé en famille | **Bitwarden Families** (pas en self-host) | Environ 68$/année, le fournisseur applique les correctifs |
| Les applications officielles Bitwarden sur votre serveur, le moins de charge possible | **Vaultwarden** | Léger, mais vous devez suivre les mises à jour |
| Le code serveur officiel de Bitwarden, usage personnel seulement | **Bitwarden Lite** | Code et documentation du fournisseur, pas pour une entreprise |
| Aucun serveur et aucune surface exposée à Internet | **KeePassXC + Syncthing** | Un simple fichier; la synchronisation et la récupération vous appartiennent |
| Des dossiers partagés pour un petit groupe | **Passbolt CE** ou **Psono CE** | Modèle d'équipe, effort plus élevé |
| Mots de passe et alias courriel dans un seul outil | **AliasVault** (surveillance seulement) | Attendre la 1.0 et un audit |

> 💡 **Règle simple :** ne faites du self-host que de ce que vous êtes prêt à mettre à jour chaque semaine. Si ce n'est pas vous, un bon coffre hébergé avec une clé matérielle vaut mieux qu'un serveur négligé, à tout coup.
