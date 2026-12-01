# Méthodologie et sources

## Portée

Ce rapport couvre **neuf couches** de la gestion des identifiants :

| Couche | Portée | Exemples |
|---|---|---|
| L1 | Gestionnaire de mots de passe pour la main-d'œuvre | Bitwarden, 1Password, Keeper, Vaultwarden |
| L2 | Gestion des secrets (API/machine) | HashiCorp Vault, Infisical, AWS Secrets Manager |
| L3 | Fournisseur d'identité (main-d'œuvre) | Microsoft Entra, Okta, Authentik, JumpCloud, Red Hat IdM |
| L4 | Réinitialisation de mot de passe en libre-service | Entra SSPR, Specops, ADSelfService Plus |
| L5 | Partage de secrets à usage unique | PrivateBin, Bitwarden Send, Yopass |
| L6 | Gestion du cycle de vie des certificats | Venafi, AppViewX, EJBCA, step-ca, cert-manager |
| L7 | Gestion des accès privilégiés (PAM) | CyberArk PAM, BeyondTrust PRA, Delinea, Teleport, Keeper PAM |
| L8 | Gouvernance et administration des identités (IGA) | SailPoint, Saviynt EIC, Entra ID Governance, Okta IGA |
| L9 | Identité client (CIAM) | Auth0, Stytch, Firebase Auth, Amazon Cognito, FusionAuth |

> 📝 **Pourquoi 9 couches et pas plus?** Ce cadre s'arrête volontairement à 9 couches. Consultez le [README sur GitHub](https://github.com/sirbennyy88/credential-stack-review#why-9-layers-and-not-more) pour le raisonnement éditorial sur ce qui est reporté (fédération d'identité de charge de travail, identité des agents IA, identité de la chaîne d'approvisionnement logicielle).

## Fraîcheur des données

Toutes les données de produits ont été rafraîchies en novembre 2026. Les prix reflètent les pages publiques des fournisseurs à ce moment. Les sources de cotes incluent Gartner Peer Insights (instantané de novembre 2026) et G2 (instantané de novembre 2026).

**Données vérifiées le 2026-11-30 par un balayage ligne par ligne.**

### Devise

Tous les montants en CAD utilisent un taux unique : **1 USD = 1,4247 CAD** (Banque du Canada, 2026-11-27). Lorsqu'un fournisseur publie son propre prix catalogue en CAD (par exemple 1Password), le montant du fournisseur est conservé. Les montants en CAD sont avant TPS et TVQ.

## Grille de cotation de l'éditeur

De 1 à 5 étoiles, cote subjective composite fondée sur :

- **Rapport coût-efficacité** aux tailles d'organisation courantes (Personnel, 5-30u, 30-300u, 300-1000u, 1000+u)
- **Posture de sécurité** : cadres de conformité détenus, historique de brèches, modèle de chiffrement (zero-knowledge, KDF, garde des clés)
- **Sensibilité à la résidence des données au Québec et au Canada** ([Loi 25](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25), options de souveraineté des données)
- **Adéquation opérationnelle** pour le palier de taille
- **Stabilité du fournisseur** et signaux de feuille de route
- **Disponibilité du code source** (open source, source-available, propriétaire)

Une cote de 5★ ne signifie pas « le meilleur pour tout le monde ». Elle signifie « la meilleure option pour au moins un scénario courant, avec une différenciation claire ».

## Dimensions d'évaluation alignées sur le CISSP

En mai 2026, ce rapport a introduit 10 dimensions d'évaluation alignées sur le CBK Domaine 3 (Architecture de sécurité) et le Domaine 5 (Gestion des identités et des accès) :

| Dimension | Pourquoi c'est important |
|---|---|
| Architecture zero-knowledge | Le serveur ne peut pas déchiffrer le vault de l'utilisateur, même s'il est compromis |
| Algorithme KDF et itérations | La brèche de LastPass en 2022 a démontré le coût de paramètres KDF faibles |
| Préparation post-quantique | Les normes PQC du NIST ont été finalisées en 2024; « récolter maintenant, déchiffrer plus tard » est un modèle de menace bien réel |
| Garde de clés HSM | Garde de clés matérielle FIPS 140-2/3 pour le chiffrement géré par le client |
| Disponibilité du code source | Open / source-available / propriétaire, déterminant pour la diligence raisonnable |
| Cadence des tests d'intrusion | Rapport public annuel > biennal > privé seulement > jamais publié |
| Programme de bug bounty | Signal d'une posture de sécurité mature |
| Secrets dynamiques (L2) | Générer des identifiants à la demande, restreints et limités dans le temps |
| Enregistrement de session (croisement PAM) | Enregistrement des sessions privilégiées pour les comptes d'administration partagés |
| Compatible PAM | Identifie les produits qui répondent aux critères PAM de Gartner, par opposition aux gestionnaires de mots de passe de main-d'œuvre purs |

## Indépendance éditoriale

Cette recherche est éditorialement indépendante. Aucun commanditaire parmi les fournisseurs, aucune relation d'affiliation, aucune ristourne. Claude (Anthropic) a contribué à la synthèse de la recherche et à la rédaction du rapport.

## Versions

- v1 : Lancement initial avec 6 produits (18 mai 2026)
- v2 : Élargissement à 30 produits (19 mai 2026)
- v3 : Ajout des couches L2 à L5 (20 mai 2026)
- v4 : Limites des paliers et déblocages gratuits (21 mai 2026)
- v5 : Conformité, brèches, DR/HA (22 mai 2026)
- v6 : Cotes de l'éditeur, liste restreinte, vue de comparaison (23 mai 2026)
- v7 : Specops Password Policy, champs HIBP/dark web, notes sur les licences Entra, architecture pilotée par le contenu (24 mai 2026)
- v8 : Cadrage entreprise de Vaultwarden (SSO OIDC depuis la 1.35.0), analyses approfondies de l'intégration HIBP/dark web par des tiers, panneau de visibilité par produit (24 mai 2026)
- v9 : Assainissement pour la publication publique, ajout de la couche L6 Gestion du cycle de vie des certificats, 22 nouveaux produits, 10 colonnes issues du CISSP, listes restreintes à 5 paliers, thème Stripe/Linear avec mode clair/sombre, structure bilingue (EN + espaces réservés FR), infrastructure GitHub pour les contributions de la communauté (24 mai 2026)
- v19 : Balayage des données ligne par ligne (2026-11-30), taux unique USD vers CAD (1,4247), gestionnaires de mots de passe intégrés aux navigateurs et aux systèmes d'exploitation, forfaits personnels et familiaux, 69 nouveaux produits (207 au total)

## Contribuer

Ce rapport est open source sur GitHub. Suggérez un outil, signalez une correction ou soumettez une correction de traduction au moyen du modèle de GitHub Issues.

## Limites et biais connus

- L'éditeur apporte 15+ ans d'expérience en exploitation TI d'entreprise et en sécurité. Les cotes penchent vers la défendabilité opérationnelle et la responsabilité du fournisseur; un lecteur au rythme d'une startup pourrait trouver les cotes conservatrices.
- Le contexte québécois et canadien pèse plus lourd que les préoccupations propres aux États-Unis (FedRAMP, ITAR). Les lecteurs du contexte américain devraient repondérer en conséquence.
- Les nouveaux produits ayant moins d'environ 100 avis G2 sont exclus, sauf s'ils comblent une niche précise. Cela crée un biais de récence contre les nouveaux venus légitimes.
- L'échelle de 1 à 5 étoiles aplatit les nuances. Lisez toujours le raisonnement de l'éditeur avant d'agir sur une cote seule.

## Audit de la couverture des fournisseurs

Cet audit montre comment le portefeuille de produits de chaque fournisseur important se projette sur le cadre à 9 couches. ✅ = couvert par un produit dédié, ⚠️ = couverture partielle / acquise / légère, ❌ = aucun produit dans cette couche. Le texte des cellules indique le nom du produit précis, le cas échéant.

> 📊 **Colonne « Couches couvertes »** : compte ✅ pour 1,0 et ⚠️ pour 0,5 (donc 6 ✅ + 0 ⚠️ = 6; 1 ✅ + 1 ⚠️ = 1,5). Le maximum possible est 9.
>
> 🏷️ **Colonne « Codes »** : codes de couche explicites que le fournisseur couvre (p. ex. `L1, L3, L7` = couvre PWM de main-d'œuvre + IdP + PAM). Un astérisque (`L7*`) indique une couverture partielle.

| Fournisseur | L1 PWM | L2 Secrets | L3 IdP | L4 SSPR | L5 1-Time | L6 CLM | L7 PAM | L8 IGA | L9 CIAM | Couches couvertes | Codes | Verdict éditorial |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| **Microsoft** | ❌ *Navigateur Edge seulement* | ✅ Azure Key Vault | ✅ Entra ID (P1/P2) | ✅ Entra SSPR (P1+) | ❌ | ✅ AD CS (on-prem) | ⚠️ Entra PIM (léger) | ✅ Entra ID Governance | ✅ Entra External ID | **6** | L2, L3, L4, L6, L7*, L8, L9 | L'option à fournisseur unique la plus complète si vous êtes sur M365 E5. Le PAM (L7) est léger par rapport à CyberArk. À jumeler avec Bitwarden (L1). |
| **CyberArk** | ✅ Workforce PWM | ✅ Conjur Enterprise / OSS | ✅ Workforce Identity | ❌ | ❌ | ✅ Venafi TLS Protect *(2024)* | ✅ PAM Self-Hosted + Privilege Cloud | ❌ | ❌ | **5** | L1, L2, L3, L6, L7 | Le portefeuille d'infrastructure d'identifiants le plus profond. Bâti par acquisitions (Conjur 2017, Idaptive 2020, Venafi 2023). À jumeler avec SailPoint (L8) + Auth0 (L9). |
| **Google** | ⚠️ Chrome Password Mgr | ✅ Secret Manager (GCP) | ✅ Cloud Identity / Workspace | ❌ | ❌ | ✅ Trust Services + ACM | ❌ | ❌ | ✅ Firebase Auth | **5** | L1*, L2, L3, L6, L9 | Pile native GCP. Firebase Auth gratuit jusqu'à 50K MAU. |
| **Okta** | ❌ | ❌ | ✅ Okta Workforce Identity | ❌ | ❌ | ❌ | ✅ Okta Privileged Access | ✅ Okta Identity Governance | ✅ Customer Identity Cloud + Auth0 | **4** | L3, L7, L8, L9 | Fournisseur d'une pile d'identité main-d'œuvre et client. Faible ailleurs. À jumeler avec CyberArk (L7) + Bitwarden (L1). |
| **Keeper** | ✅ Personal · Business · Enterprise | ✅ Keeper Secrets Manager | ❌ | ❌ | ✅ One-Time Share (intégré) | ❌ | ✅ KeeperPAM | ❌ | ❌ | **4** | L1, L2, L5, L7 | La pile la plus large de tous les fournisseurs de PWM. Entièrement zero-knowledge (FIPS 140-3). Meilleur choix unifié pour PME/moyenne entreprise. |
| **One Identity** | ❌ | ❌ | ✅ OneLogin SSO | ✅ Password Manager / ADSelfService | ❌ | ❌ | ✅ Safeguard (Balabit) | ✅ Identity Manager | ❌ | **4** | L3, L4, L7, L8 | Portefeuille IAM unifié. Fort en Europe. Prix groupé. |
| **AWS** | ❌ | ✅ Secrets Manager | ✅ IAM Identity Center *(gratuit)* | ❌ | ❌ | ✅ ACM + ACM Private CA | ❌ | ❌ | ✅ Amazon Cognito | **4** | L2, L3, L6, L9 | Pile native AWS. Cognito gratuit jusqu'à 50K MAU. |
| **Bitwarden** | ✅ Free · Premium · Family · Teams · Enterprise | ✅ Secrets Manager *(GA 2024)* | ❌ | ❌ | ✅ Bitwarden Send | ❌ | ❌ | ❌ | ❌ | **3** | L1, L2, L5 | Chef de file open source des PWM (GPL). **Family 40$/an = meilleur rapport qualité-prix** de ce rapport. |
| **Devolutions** 🇨🇦 | ✅ Hub Business · Hub Personal · RDM | ✅ Hub Secrets (intégré) | ❌ | ❌ | ❌ | ❌ | ⚠️ RDM + module PAM | ❌ | ❌ | **3** | L1, L2, L7* | **Seul fournisseur dont le siège social est au Québec dans la portée.** Lavaltrie, QC. Solide pour la conformité à la [Loi 25](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25). SOC 2 Type II + ISO 27001. |
| **JumpCloud** | ❌ | ❌ | ✅ Directory Platform | ✅ Réinitialisation de mot de passe (intégrée) | ❌ | ❌ | ✅ Just-In-Time Access | ❌ | ❌ | **3** | L3, L4, L7 | IAM unifié axé sur les PME. Moins mature que les outils dédiés à l'échelle de l'entreprise. |
| **HashiCorp** (IBM) | ❌ | ✅ Vault OSS + Enterprise | ❌ | ❌ | ❌ | ✅ Vault PKI engine | ✅ Boundary | ❌ | ❌ | **3** | L2, L6, L7 | Pile de secrets OSS + ZTNA. Acquis par IBM en 2024. BSL 1.1 sur Enterprise (pas OSS au sens de l'OSI). |
| **Saviynt** | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ Saviynt PAM | ✅ Saviynt EIC | ❌ | **2** | L7, L8 | IGA+PAM convergés. Intelligence d'accès pilotée par l'IA. |
| **Ping Identity** | ❌ | ❌ | ✅ PingOne SSO | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ PingOne for Customers + ForgeRock | **2** | L3, L9 | Solide dans les industries réglementées. ForgeRock acquis en 2023. |
| **1Password** | ✅ Personal · Families · Teams · Business | ⚠️ 1Password Developer *(inclus)* | ❌ | ❌ | ⚠️ Item Sharing *(intégré)* | ❌ | ❌ | ❌ | ❌ | **1,5** | L1, L2*, L5* | Ancré dans le PWM. Le plus solide pour les ménages (Secret Key + zero-knowledge). |
| **Delinea** | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | ✅ Secret Server (mode PAM) + Secret Server Cloud | ❌ | ❌ | **1** | L7 | Spécialiste PAM pur. ~30-50 % moins cher que l'équivalent CyberArk. |
| **SailPoint** | ❌ | ❌ | ❌ | ⚠️ Password Management *(add-on)* | ❌ | ❌ | ❌ | ✅ Identity Security Cloud (ISC) | ❌ | **1** | L4*, L8 | **Le joueur dominant en IGA.** Si vous êtes réglementé (SOX/HIPAA/PCI), SailPoint est le choix le plus sûr. |
| **Red Hat** | ❌ | ❌ | ✅ Red Hat IdM (FreeIPA) / Keycloak | ❌ | ❌ | ❌ | ❌ | ❌ | ❌ | **1** | L3 | **L3 seulement.** Aucun PAM/IGA/CIAM natif. À jumeler avec CyberArk + SailPoint + Auth0 pour une pile complète. |
| **La Suite Numérique** 🇫🇷 *(référence seulement)* | ❌ | ❌ | ⚠️ ProConnect *(limité à la suite)* | ❌ | ⚠️ France Transfert *(gros fichiers)* | ❌ | ❌ | ❌ | ❌ | **1** | L3*, L5* | **Pas un produit d'identifiants.** Suite de productivité du gouvernement français (alternative à M365). Mentionnée pour la sensibilisation au contexte de souveraineté. Voir [la section sur le cloud souverain](#sovereign-cloud) ci-dessous. |

### Principaux constats

1. **Aucun fournisseur unique ne couvre les 9 couches.** Les plus proches sont **Microsoft (6 couches sur 9)** et **CyberArk et Google (5 couches sur 9 chacun)**. Les piles multifournisseurs sont nécessaires en 2026.
2. **Red Hat = L3 seulement** (FreeIPA / Keycloak). Aucun PAM/IGA/CIAM natif. Généralement jumelé avec CyberArk + SailPoint + Auth0.
3. **Keeper a la pile d'identifiants la plus large de tous les fournisseurs de PWM**. 4 couches (L1+L2+L5+L7) avec une architecture zero-knowledge partout. Meilleur choix pour les PME et moyennes entreprises.
4. **La couverture de 5 couches de CyberArk** est la plus profonde parmi les portefeuilles de fournisseurs de sécurité. Bâtie par des acquisitions stratégiques.
5. **Microsoft est le plus fort si vous êtes sur M365 E5.** Six couches en natif. La principale lacune est **L1** : le PWM d'Edge n'est pas de calibre entreprise pour les équipes multiplateformes.
6. **L'écart québécois.** Seul **Devolutions** a son siège social au Québec dans la portée. Utilisez le préréglage de colonnes 🇨🇦 Québec pour filtrer.
7. **Une pile entièrement open source exige 5 ou 6 fournisseurs :** Vaultwarden (L1) + HashiCorp Vault OSS (L2) + Authentik (L3) + Specops gratuit (L4) + PrivateBin (L5) + step-ca (L6) + Teleport CE (L7).


## Lacunes de couverture dont nous sommes conscients

- **L4 SSPR** : c'est la couche la plus mince (7 produits). C'est un marché intrinsèquement petit, la plupart des organisations utilisent Microsoft Entra SSPR (inclus) ou ManageEngine ADSelfService Plus. Nous avons confiance en notre couverture, mais reconnaissons qu'elle pourrait être élargie.
- **Produits PAM spécifiques aux mainframes (L7)** : nous ne couvrons ni BMC AMI Security ni IBM Z PAM. Ces produits sont propres aux mainframes et hors de la portée du PAM à usage général.
- **Palier PME de l'IGA (L8)** : la plupart des produits IGA sont réservés aux grandes entreprises. Les outils IGA adaptés aux PME existent à peine; nous couvrons les plus proches (Microsoft Entra ID Governance, Okta IGA), mais la catégorie est en grande partie vide du côté des PME.
- **Compléments de vérification d'identité en CIAM (L9)** : les fournisseurs spécialisés en vérification d'identité (Onfido, Persona, Jumio) sont adjacents au CIAM, mais ne sont pas couverts comme produits autonomes. Ils s'intègrent généralement aux plateformes L9 que nous couvrons.
- **Fournisseurs régionaux** : de solides fournisseurs régionaux (p. ex. Atos Evidian en France, OpenIAM en Europe de l'Est, Soffid en Espagne) ne font pas partie de la portée actuelle. Des révisions futures pourraient ajouter une couverture propre à l'Europe.

## 🍁 Hébergement au Québec vs hébergement au Canada, la distinction que la plupart des articles ratent

Lorsqu'un fournisseur annonce un « centre de données canadien » ou « Canada DC », cela signifie presque toujours **Toronto** (Microsoft Azure Canada Central, Google Cloud northamerica-northeast2) ou **Montréal/Calgary** (AWS ca-central-1 à Montréal, ca-west-1 à Calgary). Pour la plupart des scénarios de conformité à la [Loi 25](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25) / LPRPDE, c'est acceptable : les données restent au Canada, des garanties contractuelles s'appliquent et les exigences de protection adéquate sont respectées.

Mais pour la **souveraineté québécoise** en particulier, où les données doivent rester au Québec ET les opérations doivent être contrôlées par le Québec, la distinction compte. Voici la réalité en mai 2026 :

| Allégation d'hébergement | Ce que cela signifie réellement | Adéquation à la souveraineté québécoise |
|---|---|---|
| « Cloud américain, les données traversent la frontière » | Les données quittent le Canada | ❌ Exige une EFVP + un DPA + des garanties transfrontalières |
| « Centre de données canadien » (Toronto) | Azure Canada Central / GCP northamerica-northeast2 à Toronto | ⚠️ Résident au Canada, mais en Ontario, pas au Québec |
| « Centre de données canadien » (AWS Montréal) | AWS ca-central-1 à Montréal | ✅ Physiquement au Québec, mais exploitant sous propriété américaine |
| « DC canadien + fournisseur canadien » | p. ex., Bitwarden Self-Host sur Azure Canada exploité par vous | ✅ Résident au Québec, vous contrôlez le plan de données |
| « Fournisseur dont le siège social est au Québec » | **Devolutions seulement**, Lavaltrie QC | ✅✅ Souveraineté maximale : opérations au Québec + contrôle québécois |

**Implication pratique pour les responsables des approvisionnements :**
- Si votre PDG dit « les données doivent rester au Canada », tout fournisseur avec un « DC canadien » est admissible. Bitwarden Cloud Canada Central (Toronto) fonctionne.
- Si votre PDG dit « les données doivent rester au Québec », seuls l'hébergement AWS Montréal ou Devolutions sont admissibles parmi les principaux gestionnaires de mots de passe, et AWS Montréal conserve la préoccupation de l'exploitant sous propriété américaine en vertu du US Cloud Act.
- Si votre PDG dit « le fournisseur doit être sous contrôle québécois » (rare, mais cela arrive dans le secteur public québécois réglementé), **Devolutions est actuellement la seule option majeure** à la couche des gestionnaires de mots de passe. Pour les autres couches (secrets L2, IdP L3), il n'existe aucune option dont le siège social est au Québec : vous devez accepter des données résidentes au Canada avec des exploitants sous propriété américaine, ou faire du self-host.

**La position éditoriale honnête :** Pour 99 % des organisations québécoises, des « données résidentes au Canada avec un chiffrement zero-knowledge robuste » constituent la réponse pragmatique appropriée. Le fournisseur n'a pas besoin d'avoir son siège social au Québec si le modèle de chiffrement l'empêche de lire vos données de toute façon. Réservez les approvisionnements véritablement souverains québécois aux cas comportant des exigences réglementaires ou politiques explicites.

<a name="sovereign-cloud"></a>
<a name="the-sovereign-cloud-context-microsoft-365-la-suite-numerique-and-the-quebec-procurement-debate"></a>
## 🏛️ Le contexte du cloud souverain : Microsoft 365, La Suite Numérique et le débat sur les approvisionnements au Québec

Cette section est **adjacente au cadre à 9 couches des identifiants, et n'en fait pas partie.** Microsoft 365 et La Suite Numérique sont des suites de productivité/bureautique, ce ne sont pas des produits de gestion des identifiants. Mais le débat sur les approvisionnements qui les entoure influence le **fournisseur d'identité L3** qu'une organisation québécoise peut choisir en pratique (puisque les IdP sont habituellement regroupés avec la suite de productivité), il vaut donc la peine d'être compris pour le contexte.

### Ce qu'est réellement La Suite Numérique

La Suite Numérique est **la pile de productivité open source du gouvernement français**, lancée par la [DINUM (Direction interministérielle du numérique)](https://www.numerique.gouv.fr/dinum/) et codéveloppée progressivement avec [ZenDiS](https://zendis.de/) en Allemagne. Le code source se trouve à [github.com/suitenumerique](https://github.com/suitenumerique).

Elle comprend actuellement :
- **Docs** : éditeur de documents collaboratif (Apache 2.0, alternative à Google Docs / Word Online)
- **Visio** : visioconférence (alternative à Teams / Zoom)
- **Tchap** : messagerie sécurisée (fondée sur le protocole Matrix, alternative au clavardage Teams / Slack)
- **Messagerie** : courriel
- **Grist** : tableur / base de données collaboratif
- **France Transfert** : partage ponctuel de gros fichiers
- **ProConnect** : authentification unifiée pour accéder à la suite

En 2026, **plus de 500 000 fonctionnaires français l'utilisent chaque mois** dans plus de 15 ministères. Le gouvernement allemand s'est joint à l'initiative en 2025 et contribue à Docs et à d'autres composants. Elle est **véritablement open source** (MIT / Apache 2.0 selon le composant), le code est sur GitHub, n'importe qui peut le forker, n'importe qui peut le self-host.

### Le Québec envisage-t-il de passer à La Suite Numérique?

**La réponse honnête en mai 2026 : pas formellement, mais la conversation est bien réelle et s'accélère.**

Ce qui se passe réellement :

1. **Le secteur public québécois dépend fortement de Microsoft 365.** Santé Québec seule a signé un [contrat Microsoft 365 de 270 M$ jusqu'en 2028](https://www.lapresse.ca/actualites/2025-06-17/contrats-de-310-millions-sans-appel-d-offres/sante-quebec-confie-ses-donnees-a-microsoft.php) (et environ 40 M$ de plus pour l'infrastructure connexe), attribué **sans appel d'offres public**, selon les reportages de La Presse de juin 2025. Cela comprenait des licences Microsoft 365, Teams, SharePoint, Exchange et des services cloud de soutien.

2. **La société civile et les syndicats font pression.** Une déclaration de juin 2025 sur la souveraineté numérique, signée par la [Ligue des droits et libertés](https://liguedesdroits.ca/souverainete-numerique-quebec-reprenons-le-controle-de-nos-donnees/), FACiL (l'association québécoise du logiciel libre), le SFPQ (Syndicat de la fonction publique et parapublique du Québec) et le SPGQ (Syndicat de professionnelles et professionnels du gouvernement du Québec), exige explicitement que le gouvernement du Québec produise une véritable stratégie de souveraineté numérique et réduise sa dépendance envers les hyperscalers américains. La déclaration cite le **Patriot Act (2001)** et le **CLOUD Act (2018)** des États-Unis comme mécanismes juridiques permettant au gouvernement américain de contraindre la divulgation de données détenues par des entreprises américaines, peu importe où ces données sont physiquement hébergées.

3. **La crise du Dossier santé numérique (DSN) a précipité les choses.** En avril 2026, le ministre de la Cybersécurité et du Numérique de l'époque, **Gilles Bélanger**, a déclaré publiquement que le DSN, qui utilise le fournisseur américain **Epic Systems** pour la gestion des dossiers de santé, se dirigeait vers un « déraillement évident » en matière de souveraineté des données. La première ministre **Christine Fréchette** l'a écarté du cabinet quelques jours plus tard lors de son remaniement ministériel; Bélanger a démissionné de la Coalition Avenir Québec « pour des principes et des valeurs » et siège maintenant comme député indépendant. Le portefeuille est passé à **France-Élaine Duranceau** le 21 avril 2026, qui a immédiatement donné le feu vert au lancement de projets pilotes du DSN le 9 mai 2026, Santé Québec précisant que les données seraient hébergées à Montréal et à Toronto. ([Le Devoir, 23 avril 2026](https://www.ledevoir.com/politique/quebec/974516/frechette-reclame-garanties-dsn-sante-quebec-assure-etre-prete-9-mai); [Radio-Canada, 4 mai 2026](https://ici.radio-canada.ca/nouvelle/2251226/dossier-sante-numerique-frechette-approuve-projets-pilotes))

4. **L'orientation déclarée du ministère québécois est le « nuage gouvernemental québécois »**, une infrastructure souveraine que le Ministère de la Cybersécurité et du Numérique est en train de bâtir, avec pour objectif d'y héberger à terme la majorité des actifs informationnels de Santé Québec. Ce n'est **pas** La Suite Numérique, c'est une couche d'infrastructure souveraine construite au Québec.

5. **La Suite Numérique elle-même est techniquement disponible** (le code est open source, n'importe qui peut la déployer sur une infrastructure québécoise), mais **aucune adoption formelle par le gouvernement du Québec n'a été annoncée publiquement** en date de mai 2026. Le Barreau du Québec, des organisations de la société civile et des défenseurs du logiciel libre ont tous cité La Suite comme point de référence crédible dans le débat sur la souveraineté, mais aucune décision d'approvisionnement n'a été prise.

### Ce que cela signifie pour les responsables des approvisionnements au Québec

Si votre PDG ou votre conseil demande « devrions-nous suivre le Québec sur la voie de La Suite Numérique? », la réponse honnête en mai 2026 est :

- **Le Québec lui-même n'a PAS encore fait ce choix.** Il bâtit sa propre infrastructure de « nuage gouvernemental québécois » plutôt que d'adopter La Suite directement.
- **La Suite Numérique est réelle, open source et en croissance**, mais conçue pour l'administration publique française et exploitée par elle. L'adoption par le secteur privé et par des gouvernements autres que le gouvernement français est techniquement possible (c'est de l'open source), mais sans soutien opérationnel.
- **Les alternatives de pile souveraine québécoise crédibles à la couche des identifiants** demeurent : Devolutions (siège social au Québec pour L1 + L7), le self-host de Bitwarden sur Azure Canada ou AWS ca-central-1 à Montréal (résident au Québec avec exploitant sous propriété américaine), ou attendre que le « nuage gouvernemental québécois » arrive à maturité pour les charges de travail du secteur public.
- **Si vous voulez évaluer dès aujourd'hui des composants de La Suite Numérique** : Docs ([github.com/suitenumerique/docs](https://github.com/suitenumerique/docs)), Tchap et Visio sont tous installables sur votre propre infrastructure. Traitez cela comme un projet pilote ou d'exploration, pas comme un remplacement de M365 prêt pour la production hors du gouvernement français.

### Pourquoi nous en parlons dans un rapport sur la gestion des identifiants

Parce que **le choix du fournisseur d'identité L3 est de plus en plus regroupé avec le choix de la suite de productivité.** Si une organisation québécoise quitte Microsoft 365 pour La Suite Numérique (ou pour LibreOffice + Nextcloud + Authentik, ou pour toute autre pile souveraine), **l'IdP L3 change aussi**, habituellement d'Entra ID vers Authentik, Keycloak ou ProConnect. Cela influe sur le produit SSPR L4 disponible, sur les chemins d'intégration PAM L7 réalisables et sur les produits IGA L8 qui peuvent s'y connecter.

La pile d'identifiants n'existe pas en vase clos. Le débat sur la suite de productivité et la résidence du cloud fixe les conditions limites des choix de pile d'identifiants.

### Sources pour cette section

- [La Presse: Santé Québec confie ses données à Microsoft (17 juin 2025)](https://www.lapresse.ca/actualites/2025-06-17/contrats-de-310-millions-sans-appel-d-offres/sante-quebec-confie-ses-donnees-a-microsoft.php)
- [Ligue des droits et libertés: Déclaration sur la souveraineté numérique (juin 2025)](https://liguedesdroits.ca/souverainete-numerique-quebec-reprenons-le-controle-de-nos-donnees/)
- [FACiL: Au-delà des vœux pieux : il y a urgence d'agir pour notre souveraineté numérique (11 avril 2026)](https://facil.qc.ca/)
- [Barreau du Québec: Maître chez nous, y compris dans la gestion de nos données (janvier 2026)](https://www.barreau.qc.ca/en/new/views-profession/souverainete-numerique-gestion-donnees/)
- [Le Devoir: Fréchette réclame des garanties sur le Dossier santé numérique (23 avril 2026)](https://www.ledevoir.com/politique/quebec/974516/frechette-reclame-garanties-dsn-sante-quebec-assure-etre-prete-9-mai)
- [La Suite Numérique: GitHub organization (source code)](https://github.com/suitenumerique)
- [DINUM (France): Direction interministérielle du numérique](https://www.numerique.gouv.fr/dinum/)

## Ce que nous excluons du cadre

- **Outils MDM / EMM** (Intune, Jamf, Kandji), gestion des appareils, pas gestion des identifiants
- **EDR / antivirus** : sécurité des endpoints, pas sécurité des identifiants
- **Produits d'accès réseau (ZTNA)** : sauf lorsqu'ils ont des fonctions PAM explicites (p. ex., Boundary, Teleport)
- **SOAR / SIEM** : opérations de sécurité, pas gestion des identifiants
- **Passerelles de courriel** : la défense contre l'hameçonnage se situe en amont de la sécurité des identifiants
