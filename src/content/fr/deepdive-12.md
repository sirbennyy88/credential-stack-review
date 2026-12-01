# Intégrations tierces HIBP et de surveillance du dark web

La plupart des gestionnaires de mots de passe d'entreprise intègrent la détection de brèches (Bitwarden Access Intelligence, 1Password Watchtower, Keeper BreachWatch, Dashlane Dark Web Monitoring). Pour les vaults self-hosted (Vaultwarden, Passbolt, KeePassXC, Psono), il faut l'ajouter soi-même. Voici ce qui est réellement offert en mai 2026.

## Options HIBP (Have I Been Pwned) self-hosted

### IncogniPwn (millaguie/IncogniPwn)
L'option HIBP self-hosted la plus active en 2026. API de k-anonymat respectueuse de la vie privée qui s'exécute entièrement dans votre infrastructure. Prête pour Kubernetes, conçue pour les organisations qui veulent interroger « ce mot de passe est-il compromis » sans que la requête elle-même ne fuite vers Cloudflare / HIBP.

L'argument : même si le modèle de k-anonymat de HIBP n'envoie que les 5 premiers caractères du hash SHA-1, cela révèle quand même des schémas temporels et les préfixes que vous interrogez. Pour les gestionnaires de mots de passe / fournisseurs SSO, c'est une fuite de confidentialité. IncogniPwn la corrige.

### radekg/hibp
API self-hosted de vérification des hash de mots de passe HIBP, conçue principalement pour l'intégration avec Ory Kratos, mais qui fonctionne de façon autonome. Requiert PostgreSQL 13. Vous téléchargez l'archive compressée de 12,5 Go des pwned-passwords (26 Go décompressée, 613 M+ de lignes), l'importez une fois, puis la servez par REST. Binaire Go léger. Pratique pour toute organisation qui exploite déjà Postgres.

### ralscha/selfhost-hibp-passwords
Implémentation Java / Spring Boot. Utilise Xodus (magasin clé-valeur embarqué) plutôt que Postgres, donc une empreinte de dépendances plus simple. Offre des méthodes d'interrogation en texte clair et par SHA-1, ainsi que la requête par plage de k-anonymat.

### OneIdentity/Password-Manager-PwnedPasswords-Checker-with-HIBP
Script PowerShell officiel de OneIdentity qui remplace le `compromised_password_checker.ps1` intégré de OneIdentity Password Manager. Valide les réinitialisations de mots de passe AD contre HIBP. Intégration directe, aucune infrastructure requise au-delà de l'installation existante de Password Manager.

## Ce que HIBP Pwned Passwords vous offre réellement

Le endpoint gratuit `api.pwnedpasswords.com/range/{prefix}` est entièrement ouvert depuis 2021 : aucune clé d'API, aucune licence, aucune exigence d'attribution. Troy Hunt et le FBI cofinancent des mises à jour continues à mesure que de nouvelles brèches surviennent. Plus de 13 milliards de mots de passe compromis répertoriés à la mi-2026.

Ce qu'il ne vous offre PAS :
- La surveillance du dark web (il indexe des données de brèches publiques, pas les canaux Telegram ni les forums onion)
- Les données de stealer logs (récoltes de RedLine, LummaC2, Vidar)
- Les alertes en temps réel pour votre domaine ou les courriels de vos employés (cela exige l'API HIBP Enterprise à ~300$+ /an)

## Outils open source de surveillance du dark web

### OnionScan
Scanner actif qui parcourt les sites .onion à la recherche de : vulnérabilités, métadonnées sensibles dans les images, pages de serveur exposant des adresses IP, clés de chiffrement partagées indiquant des liens entre sites. Les formats de sortie vont de simples résumés de risque à du JSON détaillé. Utilisé par des chercheurs, des journalistes et de petits SOC.

Pas un outil propre aux mots de passe, mais utile pour trier les enquêtes du type « notre marque est-elle mentionnée sur ces sites du dark web ».

### Ahmia.fi (open source)
Moteur de recherche de sites .onion maintenu par Juha Nurmi (Tor Project). Indexe une grande partie du dark web accessible au public. Le code source est sur GitHub, ce qui permet aux équipes de sécurité de le forker et de bâtir des pipelines de surveillance du darknet sur mesure. Bon point de départ pour toute pile de surveillance du dark web personnalisée.

### TorBot (DedSecInside/TorBot)
Outil OSINT pour le dark web. Parcourt les sites .onion, extrait des métadonnées, effectue une analyse de liens. Basé sur Python, scriptable. Convient aux enquêtes ponctuelles ou comme brique d'un pipeline plus vaste.

### SpiderFoot (HX commercial, noyau OSS)
Le cadre d'automatisation OSINT très répandu. Noyau open source avec plus de 200 modules couvrant l'intégration HIBP, les bases de données de brèches, la surveillance du dark web (via Tor une fois configuré), les vérifications d'exposition de courriels, et plus encore. Utilisé par des testeurs d'intrusion et des chercheurs en sécurité.

Le « SpiderFoot HX » commercial ajoute l'exploration du dark web à grande échelle et la surveillance de Telegram. Le noyau OSS est gratuit et peut être configuré pour une visibilité modérée du dark web, moyennant un effort manuel.

## Intégrations précises qui existent

### KeePassXC + plugiciel HIBP
KeePassXC a une vérification HIBP hors ligne intégrée : activez-la dans Database > Database Reports > Pwned Passwords. Compare le SHA-1 du mot de passe de chaque entrée à une copie locale de la liste des pwned-passwords. Entièrement hors ligne si vous téléchargez la base de données, en ligne par k-anonymat sinon. Bon pour les utilisateurs de KeePassXC qui ne veulent aucune dépendance au cloud.

### Bitwarden + HIBP
Intégré directement dans Bitwarden. Le forfait gratuit inclut le rapport Data Breach (vérifie votre courriel contre la liste de brèches de HIBP). Les forfaits payants ajoutent Access Intelligence, qui surveille activement tous les mots de passe du vault contre HIBP gratuitement, en plus d'offrir des flux de remédiation. Aucun plugiciel tiers n'est nécessaire.

Vaultwarden en hérite via l'API officielle du client Bitwarden. Les vérifications HIBP fonctionnent avec votre vault Vaultwarden self-hosted au moyen du client Bitwarden standard.

### Moodle + HIBP
Pour l'enseignement supérieur / les cas d'usage LMS, il existe un plugiciel Moodle qui vérifie les mots de passe des utilisateurs contre HIBP lors d'une réinitialisation. Tangentiel au PWM, mais illustre l'étendue des intégrations HIBP.

### Bot Discord HIBP
Pour le clavardage / les communautés, un bot Discord encapsule l'API HIBP pour les requêtes « ce courriel est-il compromis ». Marginal, mais montre que l'API HIBP est vraiment gratuite à intégrer n'importe où.

## Architecture de référence pratique

Si vous voulez une détection de brèches complète sur les vaults personnels et de PME, voici la pile la plus économique en mai 2026 :

**Couche 1 : détection de brèches dans le vault de mots de passe (gratuite, automatique)**
- Bitwarden Access Intelligence (intégré à Teams/Enterprise) ou Vaultwarden via le client officiel
- Couvre : chaque mot de passe du vault est vérifié quotidiennement contre HIBP, avec rapport des mots de passe vulnérables et conseils de remédiation
- Coût : 0$ supplémentaire si vous êtes sur Bitwarden / Vaultwarden

**Couche 2 : application de la politique de mots de passe AD (payante)**
- Specops Password Policy (200-300 USD/u/an) pour AD sur place
- Entra Password Protection (gratuit avec M365 Business Premium / E3) pour AD dans le cloud
- Les deux bloquent les mots de passe faibles / compromis AU MOMENT DE LEUR DÉFINITION, pas après coup
- Coût : 0$ avec M365, 1 200-1 800$/an pour Specops

**Couche 3 : surveillance des brèches de courriels (gratuite / bon marché)**
- Surveillance de domaine gratuite de HIBP pour vos domaines @your-domain et @ingati.com
- Vous avise quand un courriel de votre domaine apparaît dans une nouvelle brèche
- Coût : 0$ (aucune clé d'API requise, il suffit de confirmer la propriété du domaine)

**Couche 4 : surveillance du dark web (facultative, variable)**
- Option gratuite : noyau OSS de SpiderFoot configuré pour des explorations Tor périodiques
- Gamme moyenne : forfait gratuit de Flare ou de Breach Sense pour les alertes d'identifiants
- Entreprise : Defender for Identity (inclus avec M365 E5) couvre la détection d'identifiants divulgués à grande échelle
- Coût : 0-300$/an pour une couverture de petite entreprise

**Couche 5 : surveillance des stealer logs (seulement si l'organisation traite des données de cibles de grande valeur)**
- Les flux de stealer logs (LummaC2, RedLine, Vidar) exigent des abonnements commerciaux (2 000-10 000$/an)
- Ne vaut la peine que si l'organisation traite des données de ciblage de grande valeur (grands projets d'infrastructure, contrats gouvernementaux)
- Pour les firmes d'ingénierie typiques de 5 à 30 utilisateurs : sautez cette couche

## Bâtir votre propre HIBP-as-a-Service pour Vaultwarden

Si vous exploitez Vaultwarden et voulez une vraie vérification HIBP hors ligne (zéro appel d'API externe) :

1. Téléchargez l'archive HIBP Pwned Passwords (12,5 Go compressée) depuis https://haveibeenpwned.com/Passwords
2. Exécutez `radekg/hibp` dans Docker, pointé vers un PostgreSQL local contenant les hash importés
3. Configurez votre client Bitwarden / Vaultwarden pour interroger votre instance locale par redirection DNS (faites pointer `api.pwnedpasswords.com` vers votre IP interne), ce qui fonctionne parce que le contrat d'API est identique
4. Planifiez des réimportations mensuelles à mesure que HIBP publie de nouvelles versions

Coût : 30 Go de disque + ~50 Mo de RAM. Effort : 2-4 heures de mise en place initiale, 30 min/mois de maintenance. Résultat : confidentialité complète à l'égard des requêtes HIBP externes.

Pour le modèle de menaces d'une PME, c'est probablement exagéré, l'API HIBP publique est acceptable. Pour un homelab personnel servant de pièce de portfolio démontrant « je sais comment durcir une pile d'identifiants self-hosted », c'est exactement le genre de chose qu'un praticien expérimenté bâtirait et documenterait.

## Tableau récapitulatif

| Composante | Fournisseur à code source fermé | Self-host open source | Notes |
|-----------|----------------------|----------------------|-------|
| Vérification HIBP du vault de mots de passe | Tous les grands fournisseurs | KeePassXC, Vaultwarden (via l'API BW) | Gratuit avec tous les PWM payants |
| Application de la politique AD | Specops PP, ManageEngine | GPO personnalisée + API HIBP | Entra Password Protection si vous êtes sur M365 |
| Surveillance des brèches de courriels | HIBP Enterprise (300$+/an) | Surveillance de domaine gratuite de HIBP | Gratuit pour les propriétaires de domaine |
| Surveillance du dark web | Flare, SOCRadar, CloudSEK | SpiderFoot, OnionScan, Ahmia | L'OSS exige une mise en place, mais fonctionne |
| Surveillance des stealer logs | Flare, Breach Sense | Aucune viable | Code source fermé pour l'instant |
| Intégration personnalisée | s. o. | radekg/hibp, IncogniPwn, ralscha/selfhost-hibp-passwords | Toutes sous licence MIT/Apache |
