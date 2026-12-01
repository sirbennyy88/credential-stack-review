# L9 · Modèle de menace CIAM : l'identité client est un problème différent de l'identité de la main-d'oeuvre

Le CIAM (Customer Identity & Access Management) n'est pas simplement un « IdP pour la main-d'oeuvre, mais pour les clients ». Le problème est fondamentalement différent, et le traiter de la même façon est l'erreur d'architecture la plus courante en 2024-2026.

## Main-d'oeuvre vs client : les mêmes mots, des problèmes différents

| Dimension | Main-d'oeuvre (L3) | Client (L9) |
|---|---|---|
| Nombre d'utilisateurs | 100-100K | 100K-100M |
| Modèle d'inscription | Les RH les intègrent | Ils s'inscrivent eux-mêmes |
| Application du MFA | Obligatoire par politique | Optionnel (guidé par l'UX) |
| Cycle de vie | Système RH comme source de vérité | Désabonnement / dormance des clients |
| Récupération | Menée par le helpdesk | Libre-service requis à grande échelle |
| Conformité | SOX, politique interne | GDPR, CCPA, COPPA, consentement |
| Attente côté UX | « C'est obligatoire pour le travail » | « Rendez ça facile ou je pars » |
| Modèle de menace | Menace interne, mouvement latéral | Prise de contrôle de comptes à grande échelle, fraude |

Un IdP pour la main-d'oeuvre optimisé pour la sécurité des employés échouera à l'échelle des clients. À l'inverse, un CIAM optimisé pour une inscription sans friction ne convient pas aux employés.

## Modèle de menace : contre quoi le CIAM protège

**Credential stuffing à grande échelle.** Quand un grand site est piraté (ou qu'une vieille fuite recircule), les attaquants injectent ces millions de paires courriel + mot de passe dans les formulaires de connexion d'autres sites. Environ 1 à 3 % fonctionnent, à cause de la réutilisation des mots de passe. Le CIAM se défend avec la limitation de débit, la détection de bots, la détection de mots de passe compromis et des défis CAPTCHA.

**Prise de contrôle de compte (ATO).** Les dommages financiers d'une seule prise de contrôle réussie d'un compte client peuvent atteindre des milliers de dollars (points de fidélité vidés, achats frauduleux, faux avis). Un CIAM avec authentification basée sur le risque détecte les habitudes de connexion anormales (nouvel appareil, nouvelle géographie, heure inhabituelle) et exige le MFA.

**Fraude par identité synthétique.** Les attaquants créent des comptes avec des éléments d'identité volés mais valides (vrai NAS + faux nom + nouveau courriel). Un CIAM avec vérification d'identité détecte ces cas par analyse comportementale à l'inscription.

**Abus par des bots.** Des bots tentent de créer des milliers de faux comptes à diverses fins (abus de cartes-cadeaux, manipulation d'avis, revente de billets). Un CIAM avec preuve de travail, CAPTCHA et analyse comportementale les détecte et les bloque.

**Consentement et conformité réglementaire.** GDPR, CCPA, COPPA (vie privée des enfants) et les lois semblables exigent la gestion du consentement, l'exportation des données, la suppression de compte et des pistes d'audit. Le CIAM gère ce cycle de vie.

## Quoi de neuf en 2025-2026

**Les passkeys prennent le dessus.** Apple, Google, Microsoft, GitHub, PayPal et Amazon prennent tous en charge les passkeys. Les plateformes CIAM en ont fait le choix par défaut. Adoption par les clients : environ 15 à 25 % sur les sites grand public en 2026, contre moins de 5 % en 2023. Les passkeys éliminent entièrement la menace d'ATO pour les clients qui les utilisent.

**Liens magiques et OTP par SMS comme authentification principale.** Beaucoup de plateformes CIAM modernes (Stytch, Frontegg, Auth0) offrent maintenant le « passwordless par défaut » : les utilisateurs s'authentifient par un lien magique envoyé par courriel ou un OTP par SMS, sans jamais définir de mot de passe. Cela élimine complètement le risque de réutilisation des mots de passe.

**Profilage progressif.** Au lieu de poser 20 questions à l'inscription (ce qui cause un taux d'abandon de 60 à 80 %), le CIAM en pose 2 ou 3 à l'inscription et recueille le reste au fil de l'utilisation du produit. Le gain de conversion est généralement de 30 à 50 %.

**Intégration aux Customer Data Platforms.** Le CIAM s'intègre de plus en plus aux CDP (Segment, mParticle, etc.) et à l'automatisation du marketing pour offrir une vue client unique couvrant l'identité, l'historique d'achats et l'engagement marketing.

## Considérations d'achat

- **Application B2C pour les consommateurs?** Auth0 est le choix par défaut des développeurs. Stytch est l'alternative passwordless moderne. Firebase Auth est gratuit jusqu'à 50K MAU.
- **SaaS B2B avec exigences multi-tenant?** Frontegg ou Auth0 avec Organizations. Les deux offrent le multi-tenant et l'administration en libre-service.
- **Industrie très réglementée (banque, santé)?** PingOne for Customers ou Okta Customer Identity. Les deux ont une solide posture de conformité.
- **Organisation native AWS?** Amazon Cognito, gratuit jusqu'à 50K MAU, intégration native.
- **Exigences de souveraineté des données (Québec, UE)?** FusionAuth en self-host, ou ForgeRock en self-host.
- **Gouvernement, services aux citoyens?** ForgeRock a le meilleur historique auprès des gouvernements.

## Erreurs d'architecture courantes

**Utiliser un IdP pour la main-d'oeuvre auprès des clients.** Okta Workforce et Entra ID ne sont PAS de l'IAM client. Ils sont tarifés par utilisateur (coûteux à grande échelle), n'ont pas d'UX d'inscription de calibre client et n'ont pas de fonctions de consentement ou de GDPR. Utilisez Auth0 (la branche client d'Okta) ou Entra External ID, pas la version pour la main-d'oeuvre.

**Coupler le CIAM à un framework frontend précis.** Beaucoup d'équipes choisissent un SDK CIAM qui ne fonctionne qu'avec React. Ne le faites pas. Le CIAM devrait exposer du OIDC/SAML standard et être indépendant du framework.

**Négliger la prise en charge des passkeys.** En 2026, ne pas prendre en charge les passkeys est une régression de l'UX. Les nouveaux déploiements CIAM devraient adopter les passkeys en premier.

**Stocker dans le CIAM des données clients autres que l'identité.** Le CIAM détient l'identité. Il ne devrait pas détenir le profil complet, l'historique d'achats ni les données comportementales. Utilisez une CDP pour ça. Garder le CIAM minimal garde minimal le rayon d'impact d'une brèche du CIAM.

## Pourquoi L9 existe séparément de L3

L'acquisition d'Auth0 par Okta en 2021 visait précisément à résoudre le fait que « Okta fait bien l'identité de la main-d'oeuvre; les clients sont un problème différent ». Auth0 est maintenant la branche d'identité client d'Okta, mais architecturalement distincte d'Okta Workforce. Microsoft a suivi le même modèle avec Entra External ID (distinct d'Entra ID Workforce). L'industrie a convergé vers l'idée que main-d'oeuvre ≠ client : deux produits distincts, avec des modèles de menace différents.

Ce rapport place Auth0 dans L9, pas dans L3, exactement pour cette raison.
