# Les 9 couches de la gestion des identifiants

La gestion des identifiants couvre neuf domaines de problèmes distincts. Chaque couche a ses propres acteurs, modèles de menace, modèles d'intégration et catégories de produits. Cette recherche les traite comme séparables afin de choisir le meilleur outil par couche, plutôt que de forcer un seul fournisseur à tout résoudre médiocrement.

## L1 : Gestionnaire de mots de passe pour la main-d'œuvre

**Acteur :** Employés qui se connectent à des applications SaaS et à des systèmes on-prem.

**Modèle de menace :** Hameçonnage, credential stuffing, mots de passe faibles ou réutilisés, appareils perdus, initiés malveillants.

**Ce que ça fait :** Vault chiffré + saisie automatique + partage sécurisé + détection de fuites + accès d'urgence. La pierre angulaire de toute organisation.

**Exemples :** Bitwarden, 1Password, Keeper, Dashlane, Vaultwarden, Proton Pass, NordPass.

## L2 : Gestion des secrets (API / machine)

**Acteur :** Applications, pipelines CI/CD, code d'infrastructure qui accèdent à des API et à d'autres systèmes.

**Modèle de menace :** Secrets codés en dur dans les dépôts, fichiers .env divulgués, jetons d'API de longue durée, rayon d'impact des fuites d'identifiants.

**Ce que ça fait :** Récupération programmatique des secrets, génération dynamique d'identifiants, rotation automatique, piste d'audit. Surtout invisible pour les humains.

**Exemples :** HashiCorp Vault, Infisical, Doppler, Bitwarden Secrets Manager, Azure Key Vault, AWS Secrets Manager, Akeyless, Keeper Secrets Manager.

## L3 : Fournisseur d'identité

**Acteur :** SSO fédéré pour les applications SaaS. La source de vérité pour « qui est cet utilisateur? »

**Modèle de menace :** Compromission de l'IdP = perte totale du royaume. MFA résistante à l'hameçonnage requise. Accès conditionnel selon l'appareil, l'emplacement et le risque.

**Ce que ça fait :** Authentifie les utilisateurs auprès de toutes les applications SaaS par SAML/OIDC. Détient la liste maîtresse des comptes. Gère l'application de la MFA.

**Exemples (classés selon un biais éditorial d'adoption du marché) :**
1. **Microsoft Active Directory + Entra ID** : l'IdP d'entreprise de facto depuis 25 ans. ~80 % des entreprises du Fortune 1000 exploitent AD; Entra Connect fait le pont entre l'AD on-prem et Entra ID dans le cloud. Fondamental, non optionnel, pour les organisations centrées sur Windows.
2. **Okta Workforce Identity** : l'alternative cloud-native reconnue Leader par Gartner pour les entreprises SaaS d'abord.
3. **OneLogin (One Identity)** : acquis par One Identity en 2021. Prix de milieu de gamme; Leader Gartner 2020-2021.
4. **AWS IAM Identity Center** : gratuit avec un compte AWS; natif pour les entreprises centrées sur AWS.
5. **Google Cloud Identity / Workspace** : pour les clients de Google Workspace; prise en charge native des passkeys.
6. **OSS en self-host** : Keycloak, Red Hat IdM (FreeIPA), Authentik, Authelia, Zitadel.

**Note éditoriale :** Ce rapport favorise Microsoft Entra ID + AD comme L3 par défaut en raison de son adoption quasi universelle dans les entreprises cibles (secteur public québécois, organisations licenciées M365, conformité groupée avec Microsoft). Là où AWS ou GCP est le cloud principal, leurs IdP natifs sont le choix naturel. OneLogin et Okta sont de solides alternatives cloud-native. Voir le tableau comparatif complet.

## L4 : Réinitialisation de mot de passe en libre-service (SSPR)

**Acteur :** Utilisateurs finaux qui ont oublié leur mot de passe AD/Entra et ne veulent pas appeler le centre de dépannage.

**Modèle de menace :** Ingénierie sociale auprès du centre de dépannage (le vecteur d'attaque n° 1 contre les comptes Entra en 2025-2026). Prise de contrôle de compte par contournement de la vérification SSPR.

**Ce que ça fait :** Permet aux utilisateurs de réinitialiser eux-mêmes leur mot de passe au moyen d'un défi MFA vérifié. Réduit la charge du centre de dépannage. Remplace la surface d'attaque de l'ingénierie sociale par une vérification cryptographique.

**Exemples :** Entra Self-Service Password Reset, Specops uReset, ManageEngine ADSelfService Plus, PortalGuard, FastPass SSPR, Avatier.

## L5 : Partage de secrets à usage unique

**Acteur :** Toute personne qui doit envoyer un identifiant à quelqu'un qui n'est PAS dans son vault.

**Modèle de menace :** Messages Slack contenant des clés d'API (indexés pour toujours), pièces jointes de courriel avec mots de passe (transférées indéfiniment), textos avec codes de réinitialisation (interception SMS).

**Ce que ça fait :** Génère une URL autodestructrice qui livre le secret une seule fois, puis se supprime. Souvent jumelée à un chiffrement de bout en bout pour que le serveur ne voie jamais le texte en clair.

**Exemples :** Yopass, OneTimeSecret, Cryptgeon, Hemmelig, PrivateBin, Bitwarden Send, 1Password Item Sharing, Keeper One-Time Share.

## L6 : Gestion du cycle de vie des certificats

**Acteur :** Équipes d'infrastructure et de plateforme, administrateurs Windows qui exploitent une CA interne, et équipes de sécurité responsables des pannes et des audits.

**Modèle de menace :** Certificats expirés qui font tomber la production, certificats oubliés dont personne n'est responsable, et CA internes faibles exploitées pour l'élévation de privilèges. Les durées de vie des certificats TLS publics se dirigent vers 47 jours, de sorte que le renouvellement manuel devient impraticable.

**Ce que ça fait :** Découvre les certificats, les émet et les renouvelle automatiquement (habituellement par ACME), les déploie sur les serveurs et les répartiteurs de charge, et suit les responsables. Certains produits sont la CA elle-même, d'autres automatisent seulement auprès d'autres CA, et les suites CLM commerciales gèrent les certificats de n'importe quelle CA.

**Exemples :**
1. **Let's Encrypt** : le choix par défaut gratuit et natif ACME pour le HTTPS public.
2. **cert-manager** : la couche d'automatisation standard pour Kubernetes.
3. **smallstep step-ca** et **EJBCA Community Edition** : CA privées open source, EJBCA comme remplacement d'AD CS sur Linux.
4. **Venafi (Next-Generation Trust Security)**, **Keyfactor Command**, **AppViewX AVX ONE**, **Sectigo Certificate Manager** : CLM pour grandes et moyennes entreprises.
5. **CertKit** : CLM à prix fixe pour les petites et moyennes entreprises Windows.

**Note éditoriale :** L'inventaire d'abord. Sous 300 utilisateurs, Let's Encrypt ou ZeroSSL, cert-manager et une CA interne suffisent habituellement. N'achetez une suite CLM que lorsque le nombre de certificats, les exigences d'audit ou la présence de plusieurs CA font des chiffriers et des tâches cron le véritable risque, et vérifiez où le fournisseur héberge les données en vertu de la Loi 25.

## Pourquoi cette séparation

Un fournisseur unique qui tente de couvrir les 9 couches tend à en réussir 1 et à en rater 8. Choisir le meilleur de chaque catégorie par couche est plus difficile à acheter, mais plus facile à exploiter, plus facile à auditer et plus facile à remplacer pièce par pièce sans tout arracher.

Pour une PME de 5 utilisateurs, la réponse est « choisir un fournisseur solide en L1+L5 et utiliser Entra pour L3+L4 ». Pour 30 utilisateurs en croissance, ajoutez un outil L2 distinct pour une vraie gestion des secrets à mesure que des développeurs arrivent.

## L7 : Gestion des accès privilégiés (PAM)

**Acteur :** Comptes d'administration avec droits élevés, administrateurs de domaine, root, superutilisateurs de bases de données, root du cloud, comptes de service avec accès privilégié.

**Modèle de menace :** Mouvement latéral après une compromission initiale. Identifiants d'administration volés = événement fatal pour l'entreprise (les groupes de rançongiciel les ciblent en premier). Menace interne. Échec d'audit SOX/PCI/HIPAA sans enregistrement des sessions privilégiées.

**Ce que ça fait :** Gère l'accès AUX comptes privilégiés (vault des identifiants, sessions par intermédiaire, enregistrement de l'activité). Offre l'élévation juste-à-temps (JIT), l'enregistrement de session, la rotation des mots de passe et des flux d'accès de secours (break-glass).

**Exemples (classés selon la position de marché de l'éditeur) :**
1. **CyberArk PAM** (self-hosted ou Privilege Cloud) : le gorille de 800 livres, utilisé par ~90 % du Fortune 100, la posture d'audit de conformité la plus solide en entreprise.
2. **BeyondTrust PRA** : le meilleur pour les scénarios d'accès de tiers et de fournisseurs.
3. **Delinea Secret Server** (mode PAM), le meilleur choix de milieu de gamme en rapport qualité-prix, de 30 à 50 % moins cher que CyberArk.
4. **Teleport** : le choix open source moderne pour les équipes d'ingénierie et DevOps (SSH, K8s, BD, applications unifiés).
5. **Keeper PAM** : le choix cloud-native pour les PME et moyennes entreprises qui veulent une expérience moderne.
6. **HashiCorp Boundary** : PAM zero-trust OSS pour les organisations cloud-native.
7. **StrongDM** : le PAM moderne le plus facile à déployer (par proxy).
8. **One Identity Safeguard** : solide enregistrement de session (héritage Balabit), inclus dans le portefeuille One Identity.

**Note éditoriale :** Le PAM est obligatoire pour toute industrie réglementée (banques, santé, énergie, défense). Pour les moyennes entreprises non réglementées, Keeper PAM ou Teleport offrent des alternatives modernes avec 1/10 de l'effort de mise en œuvre de CyberArk.

## L8 : Gouvernance et administration des identités (IGA)

**Acteur :** Intégration et départ des RH, certifications d'accès, séparation des tâches (SoD), comité d'audit.

**Modèle de menace :** Combinaisons toxiques d'accès (une personne peut soumettre + approuver + payer = risque de fraude). Comptes surprivilégiés qui accumulent des accès au fil des ans (« privilege creep »). Échec d'audit SOX si vous ne pouvez pas produire de preuves de révisions d'accès trimestrielles. Menace interne amplifiée par les comptes orphelins après un départ.

**Ce que ça fait :** Gère le cycle de vie de QUI a accès à QUOI. Flux Joiner-Mover-Leaver. Certifications d'accès trimestrielles. Provisionnement des accès de base (birthright). Application des politiques SoD. Piste d'audit pour la conformité.

**Exemples (classés selon la position de marché de l'éditeur) :**
1. **SailPoint Identity Security Cloud** : la norme de l'industrie, utilisé par la majorité du Fortune 100, le plus solide pour les certifications de calibre SOX.
2. **Saviynt Enterprise Identity Cloud** : IGA+PAM convergés avec intelligence d'accès pilotée par l'IA.
3. **Microsoft Entra ID Governance** : choix naturel pour les entreprises M365 / Entra ID P2; flux de cycle de vie matures.
4. **Okta Identity Governance** : extension moderne de l'IdP Okta; plus facile à déployer en moyenne entreprise.
5. **One Identity Manager** : IGA mature, fort en Europe, avec une vaste bibliothèque de connecteurs.
6. **Omada Identity Cloud** : basé en Europe, posture GDPR solide.
7. **IBM Security Verify Governance** : pour les organisations centrées sur mainframe/RACF.
8. **Oracle Identity Governance** : pour les entreprises de la pile Oracle.

**Note éditoriale :** L'IGA est ce que SOX et les réglementations semblables exigent réellement, des révisions d'accès trimestrielles avec piste de preuves. Microsoft Entra ID Governance est souvent le choix à plus faible friction si vous êtes déjà sur M365 E5.

## L9 : Gestion des identités et des accès des clients (CIAM)

**Acteur :** Utilisateurs externes (clients, partenaires, citoyens) qui s'inscrivent à votre application, à votre application mobile ou à votre service gouvernemental.

**Modèle de menace :** Prise de contrôle de compte à grande échelle (credential stuffing, réutilisation de mots de passe issus de brèches). Fraude par identité synthétique. Gestion du consentement GDPR. Profilage progressif sans plaintes de dark patterns. Abus de création de comptes par des bots.

**Ce que ça fait :** Authentification, inscription, connexion sociale, MFA, sans mot de passe, profilage progressif, gestion du consentement, le tout conçu pour des utilisateurs externes (clients/citoyens) à grande échelle.

**Exemples (classés selon la position de marché de l'éditeur) :**
1. **Auth0 (maintenant Okta)** : le favori des développeurs. Excellent SDK + palier gratuit. Souvent le choix par défaut pour les nouvelles applications B2C/B2B.
2. **Okta Customer Identity Cloud** : CIAM d'échelle entreprise, même ingénierie que Workforce.
3. **PingOne for Customers** : solide dans les industries réglementées avec l'orchestration DaVinci.
4. **Stytch (Twilio)** : CIAM moderne axé sur le sans mot de passe pour les startups.
5. **Frontegg** : CIAM propre aux SaaS B2B avec multilocataire + administration en libre-service.
6. **Firebase Authentication** (Google), gratuit jusqu'à 50K MAU, axé sur le mobile.
7. **Amazon Cognito** : natif AWS, gratuit jusqu'à 50K MAU.
8. **FusionAuth** : self-host ou cloud, licence source-available; le meilleur pour les exigences de souveraineté des données.
9. **ForgeRock** (maintenant Ping), CIAM d'entreprise dans les services financiers et le gouvernement.

**Note éditoriale :** L9 ≠ L3. L'IdP de la main-d'œuvre (L3) et l'IdP des clients (L9) sont des problèmes fondamentalement différents, avec des modèles de menace, des échelles et des exigences d'expérience utilisateur différents. Beaucoup d'équipes font l'erreur d'utiliser Okta Workforce ou Entra ID pour des applications destinées aux clients; c'est de plus en plus un anti-patron.
