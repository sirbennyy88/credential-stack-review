# 🎯 Alignement aux cadres de référence · CISSP, NIST, CIS, ISO 27001

Comment ce cadre à 9 couches s'arrime-t-il aux grands cadres de sécurité qui intéressent votre auditeur? Cette annexe répond à deux questions :

1. **Ce cadre est-il cohérent avec les normes établies?** (Réponse courte : oui, c'est une décomposition par domaines alignée sur le CISSP, avec une superposition des familles de contrôles NIST + ISO 27001.)
2. **Puis-je utiliser ce cadre dans des conversations d'audit?** (Oui, chaque couche correspond à des éléments précis du NIST CSF, de l'annexe A de l'ISO 27001 et des CIS Critical Security Controls.)

Nous utilisons ici la **même approche d'architecte à six chapeaux** que pour les produits individuels : les différentes parties prenantes lisent ces cadres différemment.

> 💡 **Orientation rapide :** le CISSP s'adresse aux auditeurs humains et aux professionnels de la sécurité. Le NIST CSF est la référence fédérale américaine. L'annexe A de l'ISO 27001 est ce que vérifie votre auditeur SOC 2 / ISO. Les CIS Critical Security Controls sont ce que votre équipe TI met réellement en œuvre. Les quatre se recoupent fortement sur la sécurité des identifiants.

---

## Les 9 couches associées aux grands cadres

| Couche | Domaine CISSP | NIST CSF 2.0 | NIST SP 800-53 | ISO 27001:2022 Annexe A | CIS Controls v8 |
|---|---|---|---|---|---|
| **L1 Workforce PWM** | Domain 5: IAM / Domain 3: Security Architecture | PR.AC-1, PR.AC-6, PR.AC-7 | IA-2, IA-5, AC-2 | A.5.16, A.5.17, A.8.5 | CIS 6.5, 5.2 |
| **L2 Secrets Mgmt** | Domain 3: Security Architecture / Domain 8: Software Security | PR.AC-1, PR.DS-2, PR.IP-3 | IA-5, SC-12, SC-13 | A.8.24, A.8.28 | CIS 16.11, 16.12 |
| **L3 Identity Provider** | Domain 5: IAM | PR.AC-1, PR.AC-6, PR.AC-7 | IA-2, IA-5, AC-14 | A.5.15, A.5.16, A.8.5 | CIS 6.7, 6.8 |
| **L4 SSPR** | Domain 5: IAM / Domain 1: Security and Risk Management | PR.AC-1, PR.AC-6 | IA-5(1), IA-5(7) | A.5.16, A.5.17 | CIS 5.1, 5.2 |
| **L5 One-Time Share** | Domain 2: Asset Security / Domain 3: Security Architecture | PR.DS-1, PR.DS-2 | SC-8, SC-12, MP-5 | A.5.13, A.5.14, A.8.10 | CIS 3.10, 13.6 |
| **L6 Certificate Lifecycle** | Domain 3: Security Architecture / Domain 4: Communication and Network Security | PR.AC-7, PR.DS-2, PR.PT-4 | SC-12, SC-17, SC-23 | A.8.24, A.8.20, A.8.21 | CIS 16.10, 12.6 |
| **L7 PAM** | Domain 5: IAM / Domain 7: Security Operations | PR.AC-1, PR.AC-4, DE.AE-3 | AC-2(7), AC-6, AC-17 | A.5.15, A.5.18, A.8.2 | CIS 5.4, 6.6, 6.8 |
| **L8 IGA** | Domain 5: IAM / Domain 6: Security Assessment and Testing | PR.AC-1, PR.AC-4, PR.AC-6, ID.GV-3 | AC-2, AC-3, AC-6, AU-6 | A.5.15, A.5.18, A.8.2, A.8.3 | CIS 5.3, 6.1, 6.2 |
| **L9 CIAM** | Domain 5: IAM / Domain 8: Software Security | PR.AC-1, PR.AC-7, PR.IP-2 | IA-8, IA-12, AC-14 | A.5.16, A.5.17, A.8.5 | CIS 16.4, 16.5 |

---

## Verdict des six chapeaux d'architecte sur le cadre lui-même

Les différentes parties prenantes lisent ce cadre très différemment. Voici ce que chacune en dirait.

### 🛡️ Le CISO : « Décomposition par domaines défendable en audit »

Le cadre à 9 couches est une **décomposition du CISSP Domain 5 (Identity and Access Management)** avec des incursions dans les Domains 1, 2, 3, 7 et 8. Le CISSP lui-même n'énumère pas ces 9 sous-couches, mais le Domain 5 couvre le cycle de vie des identités, l'authentification, l'autorisation et la gestion des accès, ce que L1 à L9 découpent justement en catégories achetables.

**Pourquoi ça fonctionne en audit :** quand un auditeur SOC 2 ou ISO demande « montrez-moi votre architecture de sécurité des identifiants », la vue à 9 couches offre une correspondance claire entre le risque organisationnel → la catégorie de contrôle → le fournisseur → le produit. Vous pouvez défendre la présence (ou l'absence) de chaque couche avec des références de contrôles précises.

**Mise en garde :** ce cadre est **une décomposition du marché de la sécurité des identifiants**, pas une architecture de sécurité complète. Il ne couvre PAS la sécurité des endpoints (EDR), la sécurité réseau (pare-feu), la sécurité des données (DLP, chiffrement au repos) ni la sécurité applicative (SAST/DAST). Une architecture de sécurité d'entreprise complète compte environ 25 à 30 catégories fonctionnelles de ce type; la sécurité des identifiants en représente 9.

### 🏗️ L'architecte cloud : « Les modèles de déploiement cloud-native s'arriment bien »

Chacune des 9 couches dispose d'au moins une option de service géré cloud-native :

- L1 → PWM cloud-native (Bitwarden Cloud, 1Password, Keeper Cloud)
- L2 → AWS Secrets Manager / Azure Key Vault / GCP Secret Manager / HCP Vault
- L3 → Okta, Auth0, Entra ID Cloud, AWS IAM Identity Center
- L4 → Entra SSPR (cloud-native, inclus)
- L5 → Produits de partage de secrets hébergés dans le cloud (Vaulted.fyi, 1Password Item Sharing)
- L6 → ACM, Google Trust Services, Sectigo CCM Cloud
- L7 → Privilege Cloud (CyberArk), Delinea Cloud, JumpCloud PAM
- L8 → Entra IDG, SailPoint Identity Security Cloud, Saviynt EIC
- L9 → Cognito, Firebase Auth, Auth0, Entra External ID

**Verdict :** le cadre est **compatible avec les architectures cloud**. Chaque couche peut être déployée entièrement dans le cloud avec des services gérés. Le cadre ne favorise pas artificiellement les architectures self-hosted ou sur place.

### 💻 Le directeur TI : « S'arrime aux catégories d'approvisionnement et aux appels d'offres »

Pour l'approvisionnement, **les 9 couches sont 9 catégories d'appel d'offres distinctes**. Vous ne trouverez pas un seul appel d'offres pour la « sécurité des identifiants »; vous aurez des appels d'offres distincts pour les gestionnaires de mots de passe, la gestion des secrets, les fournisseurs d'identité, etc.

Le cadre aide pour :
- Le séquencement, typiquement L1 d'abord, puis L3, puis L8/L7, puis L2/L6 à mesure que l'organisation gagne en maturité
- La consolidation des fournisseurs, en repérant quand plusieurs couches peuvent provenir du même fournisseur
- L'analyse d'écarts, pour identifier rapidement les couches pour lesquelles vous n'avez pas encore de solution

**Verdict :** ce cadre est **aligné sur l'approvisionnement**. Chaque couche est une vraie ligne budgétaire dans de vraies organisations.

### ⚙️ L'ingénieur infra / plateforme : « Les couches correspondent à des topologies de déploiement »

Du point de vue de la topologie de déploiement :

- **L1, L4, L7** vivent dans l'**infrastructure côté utilisateur** (clients, navigateurs, notifications push MFA)
- **L2, L6** vivent dans l'**infrastructure d'ingénierie** (CI/CD, K8s, magasins de certificats de confiance)
- **L3, L8, L9** vivent dans l'**infrastructure du tissu d'identité** (LDAP, SAML/OIDC, SCIM)
- **L5** est une **infrastructure inter-organisations** (transfert de secrets entre frontières)

Chaque couche s'intègre à des systèmes en amont différents : L1 à L4 s'intègrent avec les employés (RH, soutien TI), L2 à L6 avec l'ingénierie (DevOps, SRE), L7 avec les administrateurs système (sudo, jump hosts), L8 avec les RH (arrivées, mutations, départs) et L9 avec l'ingénierie produit (applications destinées aux clients).

**Verdict :** le cadre respecte les **vraies frontières de déploiement**. Il ne fusionne pas artificiellement des couches qui ont des responsables opérationnels différents.

### 🚨 Le SRE : « Les modes de défaillance sont clairement délimités par couche »

Quand une couche tombe, **le rayon d'impact est limité** :

- L1 en panne → les employés ne peuvent plus se connecter aux applications SaaS (productivité réduite)
- L2 en panne → les applications ne peuvent plus récupérer leurs secrets (dégradation des services)
- L3 en panne → plus personne ne peut s'authentifier nulle part (panne à l'échelle de l'organisation)
- L4 en panne → les utilisateurs ne peuvent plus réinitialiser leur mot de passe (afflux au soutien TI)
- L5 en panne → plus de transferts de secrets à usage unique (contournement : appels téléphoniques)
- L6 en panne → des certificats expirés causent des échecs TLS (défaillance en cascade à fort rayon d'impact)
- L7 en panne → les administrateurs système ne peuvent plus accéder aux systèmes privilégiés (réponse aux incidents dégradée)
- L8 en panne → l'approvisionnement et le retrait des accès sont suspendus (la dette de conformité s'accumule)
- L9 en panne → les clients ne peuvent plus se connecter (impact sur les revenus)

**Verdict :** les **couches du cadre correspondent à de vraies frontières d'isolation des défaillances**. Chaque couche peut tomber indépendamment, et la pratique SRE pour chacune est significativement différente. C'est le signe d'une taxonomie bien conçue.

### 👔 Le propriétaire d'entreprise : « Se relie aux résultats d'affaires et aux revenus »

Du point de vue du propriétaire, les couches se relient à des résultats d'affaires précis :

- **L1 + L7** → réduction des constats d'audit, réduction du risque de brèche
- **L3 + L4** → productivité des employés (intégration plus rapide, moins de billets au soutien TI)
- **L2 + L6** → vélocité d'ingénierie (CI/CD plus propre, moins de pannes)
- **L5** → confiance des clients (communications ponctuelles sécurisées)
- **L8** → maturité du programme de conformité (accès auditables)
- **L9** → revenus clients (conversion à l'inscription, attrition, réduction de la fraude)

**Verdict :** le cadre est **aligné sur les résultats d'affaires**. Chaque couche peut être justifiée auprès d'un propriétaire non technique avec une valeur d'affaires concrète.

---

## Ce que ce cadre n'est PAS

Quelques limites de portée, en toute honnêteté :

1. **Pas un modèle de maturité.** Il ne vous dit pas « achetez L1 d'abord, puis L3, puis L7 ». Cela dépend de votre organisation. (Pour la plupart des PME, l'ordre est L1 → L3 → L7 → L8. Pour la plupart des grandes entreprises, l'ordre est inversé : L8 → L7 → L1.)
2. **Pas un cadre de contrôles.** C'est une décomposition de marché, pas une liste de contrôles. Utilisez le NIST CSF, l'ISO 27001 ou les CIS Controls pour le véritable catalogue de contrôles.
3. **Pas une architecture de sécurité complète.** C'est une seule tranche (la sécurité des identifiants). Une architecture complète exige aussi EDR, DLP, SIEM, SOAR, WAF, gestion des vulnérabilités, etc.
4. **Pas neutre quant à la position sur le marché.** Le cadre reflète le marché des fournisseurs de 2026. Si le marché se consolide (p. ex., si Microsoft lance un vrai PWM qui supplante Bitwarden), l'accent du cadre se déplacerait en conséquence.

---

## Quand NE PAS utiliser ce cadre

- **Pour l'évaluation des risques** : utilisez plutôt ISO 27005, NIST RMF ou FAIR.
- **Pour la sélection d'un catalogue de contrôles** : utilisez directement le NIST CSF ou l'annexe A de l'ISO 27001.
- **Pour l'architecture d'entreprise mature** : utilisez plutôt SABSA ou TOGAF; ce cadre est trop étroit.

## Quand ce cadre est le bon outil

- **Sélection de fournisseurs et budgétisation** : quand vous devez savoir quoi acheter dans chaque catégorie de sécurité des identifiants.
- **Analyse d'écarts** : quand vous devez savoir lesquelles des 9 couches vous n'avez pas actuellement.
- **Appels d'offres** : quand vous devez rédiger des appels d'offres pour des capacités précises de sécurité des identifiants.
- **Conversations d'audit** : quand vous devez associer les produits achetés à des cadres de conformité pour SOC 2, ISO 27001 ou des audits sectoriels.

La force de ce cadre est son **utilité pour l'approvisionnement et l'audit**. Il ne remplace pas un programme de sécurité, c'est un outil à l'intérieur d'un programme.
