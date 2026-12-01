# Le croisement PAM

En 2026, la ligne entre « gestionnaire de mots de passe pour la main-d'oeuvre » et « gestion des accès privilégiés » (PAM) s'est estompée. Cinq produits se trouvent à la frontière, et le bon choix dépend du problème que vous essayez réellement de résoudre.

## Les cinq produits compatibles PAM dans cette revue

| Produit | Positionnement PAM | Meilleur choix pour |
|---|---|---|
| **CyberArk PAS** | Leader PAM pur (Gartner MQ, 7 fois consécutives) | Grande entreprise (1000+ utilisateurs), industries réglementées, AD/cloud hybride |
| **BeyondTrust Password Safe** | Leader PAM, le plus haut en Execution (Gartner MQ 2025) | Moyenne à grande entreprise axée sur RPAM et JIT |
| **Delinea Secret Server** | Leader PAM, différenciateur « Iris AI » (Gartner MQ 2025) | Mid-market qui veut une UX moderne avec de la profondeur PAM |
| **KeeperPAM** | Nouvel arrivant, reconnu dans le Gartner MQ 2025 pour le PAM | Mid-market (300-1000 utilisateurs) qui veut un vault et un PAM unifiés |
| **Bravura Pass + Privilege** | IGA d'origine canadienne, AD/Entra hybride | Entreprise réglementée du Québec ou du Canada |

Le trio PAM traditionnel (CyberArk, BeyondTrust, Delinea) détient le statut de Leader Gartner dans le MQ PAM d'octobre 2025. Chacun met l'accent sur un axe différent : CyberArk va le plus loin en Completeness of Vision; BeyondTrust occupe la meilleure position en Ability to Execute; Delinea apporte des workflows assistés par l'IA qui se démarquent.

## Quand vous avez vraiment besoin d'un PAM vs. quand un PWM avec fonctions PAM suffit

Toutes les organisations n'ont pas besoin d'un PAM complet. Le test honnête :

**Vous avez besoin d'un PAM complet si :**
- Vous avez des identifiants administratifs partagés (root, domain admin, root@RDP) utilisés par plus d'une personne
- Vous avez besoin de l'enregistrement de sessions pour la conformité (SOX, HIPAA, PCI-DSS) ou pour des exigences d'assurance
- Des sous-traitants ou des MSP accèdent à des systèmes privilégiés
- Vous subissez une pression réglementaire pour démontrer une élévation juste-à-temps (plutôt que des droits d'admin permanents)

**Vous n'avez pas besoin d'un PAM complet si :**
- Tous les accès admin visent des applications SaaS avec identité native (Entra ID, Okta, Google Workspace)
- Vous n'avez aucun identifiant partagé, chaque admin a son propre compte nominatif
- L'enregistrement de sessions n'est pas une exigence de conformité
- Vous avez moins de 30 utilisateurs

Pour la deuxième catégorie, un bon PWM pour la main-d'oeuvre (Bitwarden Enterprise, 1Password Business, Keeper Business) avec des vaults admin séparés offre souvent 80 % de la valeur pour 20 % du coût.

## Le repositionnement de KeeperPAM

Le mouvement le plus intéressant de 2025-2026 est l'entrée de KeeperPAM dans le Gartner MQ pour le PAM. Keeper est depuis longtemps un PWM de premier plan pour la main-d'oeuvre. Le palier PAM ajoute :

- Accès réseau zero-trust (ZTNA) pour les sessions privilégiées
- Isolation de navigateur à distance pour l'administration web risquée
- Enregistrement des sessions privilégiées
- Gestion des privilèges sur les endpoints (EPM), qui retire les droits d'admin aux utilisateurs finaux

L'argument de vente : **un seul fournisseur pour le vault et le PAM**, au lieu de greffer CyberArk par-dessus Bitwarden ou 1Password. C'est vraiment attrayant à l'échelle mid-market (300-1000 utilisateurs), où faire tourner deux plateformes distinctes coûte cher en exploitation.

Le bémol : KeeperPAM a plus de 15 ans de moins que le PAS de CyberArk. Le produit est réel, mais l'écosystème opérationnel (familiarité des firmes d'audit, soutien des MSP, bibliothèques d'intégration) est plus jeune. Pour les entreprises réglementées, cet écart de maturité compte.

## L'alternative Teleport pour les organisations dirigées par l'ingénierie

Teleport n'apparaît pas dans le Gartner MQ pour le PAM; il précède cette catégorie et se situe en dehors de celle-ci. Mais pour les organisations dont les systèmes privilégiés sont des serveurs accessibles par SSH, des clusters Kubernetes et des bases de données (plutôt que des consoles d'administration Windows), Teleport offre un modèle d'accès moderne :

- Authentification par certificats (aucun identifiant partagé)
- Enregistrement de sessions intégré
- Protocoles natifs K8s/SSH/Postgres
- Community Edition sous Apache 2.0, véritablement open source

Le modèle mental est différent. Le PAM traditionnel place un proxy devant des comptes admin partagés et enregistre ce qui passe par le proxy. Teleport remplace les identifiants eux-mêmes par des certificats de courte durée émis au moment de l'accès, puis enregistre la session.

Pour les organisations à forte culture d'ingénierie, c'est le choix le plus naturel. Pour les entreprises centrées sur Windows, avec des comptes de service partagés et des groupes admin AD, le PAM traditionnel reste la bonne réponse.

## L'angle canadien

Bravura Pass mérite une considération à part pour les contextes canadien et québécois. Basée à Calgary, avec un positionnement hybride AD/Entra solide et des capacités complètes de type IGA (Bravura Pass + Privilege + Identity), la solution règle le même problème que CyberArk + SailPoint à un coût de licence nettement inférieur.

Le compromis : les délais d'implantation et la maturité opérationnelle. CyberArk est le choix sûr que nul auditeur ne remet en question. Bravura est le choix défendable qui demande plus d'engagement du fournisseur pendant le déploiement.

Pour les organisations québécoises sensibles aux appels d'offres et pour qui le signal d'un fournisseur canadien compte, Bravura mérite une vraie évaluation. Pour les profils de risque de type Fortune 500 américain, CyberArk reste le choix par défaut.

## L'essentiel

Pour la plupart des lecteurs de ce rapport :

- **Moins de 30 utilisateurs** : Oubliez le PAM dédié. Utilisez Bitwarden Enterprise ou 1Password Business avec une bonne hygiène de vault et des comptes admin séparés.
- **30-300 utilisateurs** : KeeperPAM ou Delinea si vous avez besoin de l'enregistrement de sessions et du JIT. Sinon, vault seulement avec une séparation rigoureuse des comptes admin.
- **300-1000 utilisateurs** : KeeperPAM (unifié) vs. BeyondTrust (profondeur) est la vraie décision. Teleport si la culture est axée sur l'ingénierie.
- **1000+ utilisateurs, réglementé** : CyberArk PAS reste le choix par défaut favorable aux auditeurs. Bravura si la souveraineté canadienne compte.

Le « meilleur PAM » est celui dont le modèle mental correspond à la façon dont votre organisation accorde réellement les accès privilégiés, pas celui qui se trouve le plus à droite dans le quadrant Gartner.
