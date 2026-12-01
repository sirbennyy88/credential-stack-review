# Légende des icônes de conformité

La colonne Compliance utilise des icônes compactes pour garder le tableau lisible. Chaque icône représente une norme, une réglementation ou un cadre de certification précis. Survolez n'importe quelle icône du tableau pour voir la description complète.

## Cadres d'audit et de sécurité

| Icône | Norme | Ce que ça signifie |
|---|---|---|
| 🛡️ | **SOC 2 Type II** | Audit indépendant par un tiers couvrant la sécurité, la disponibilité, l'intégrité du traitement, la confidentialité et la vie privée. Type II = contrôles soutenus sur une période d'observation de 6 à 12 mois. L'attente de base envers tout fournisseur SaaS en 2026. |
| 🌐 | **ISO/IEC 27001** | Norme internationale pour les systèmes de management de la sécurité de l'information (ISMS). Fondée sur le risque, certification auditée. Reconnue mondialement. |
| ☁️ | **ISO/IEC 27017** | Extension de l'ISO 27001 propre au cloud. Contrôles additionnels pour les fournisseurs de services cloud. |
| 🔒 | **ISO/IEC 27018** | Protection des renseignements personnels (PII) dans les clouds publics. Extension vie privée propre au cloud. |
| 📋 | **ISO/IEC 27701** | Système de management des informations de confidentialité (PIMS). Aligné sur le RGPD. |
| ⭐ | **FedRAMP** | Autorisation de sécurité infonuagique du gouvernement fédéral américain. Niveaux : Low, Moderate, High, Tailored. Exigée pour les clients du gouvernement fédéral américain. |
| 🏛️ | **FIPS 140-2 / 140-3** | Norme américaine et canadienne de validation des modules cryptographiques (NIST + Centre canadien pour la cybersécurité). Exigée pour de nombreuses applications gouvernementales. L'icône de bâtiment représente la certification gouvernementale. |

## Vie privée et protection des données

| Icône | Norme | Ce que ça signifie |
|---|---|---|
| 🇪🇺 | **GDPR** | Règlement général sur la protection des données de l'UE (RGPD). Obligatoire pour le traitement des renseignements personnels de résidents de l'UE. Le drapeau de l'UE est le visuel canonique du RGPD, c'est littéralement un règlement de l'UE. |
| 🌴 | **CCPA** | California Consumer Privacy Act. Loi américaine sur la vie privée au niveau d'un État, avec portée extraterritoriale. Le palmier représente la Californie. |
| 🤝 | **DPF** | Cadre de protection des données UE-États-Unis (Data Privacy Framework). Successeur du Privacy Shield (invalidé en 2020). Permet les transferts transatlantiques de renseignements personnels lorsque les deux parties se certifient. |

## Spécifique à l'industrie

| Icône | Norme | Ce que ça signifie |
|---|---|---|
| 🏥 | **HIPAA** | Loi américaine Health Insurance Portability and Accountability Act. Exigée pour toute organisation qui traite des PHI (Protected Health Information). |
| 💳 | **PCI DSS** | Payment Card Industry Data Security Standard. Exigée pour le traitement, le stockage ou la transmission de données de titulaires de cartes. |
| 📊 | **SOX** | Loi américaine Sarbanes-Oxley. Contrôles de l'information financière des sociétés ouvertes. Motive la majorité des investissements en IGA (L8). |
| 🎖️ | **CMMC** | Cybersecurity Maturity Model Certification. Exigence de la chaîne d'approvisionnement du Department of Defense américain. |

## Certifications nationales de cloud souverain

| Icône | Norme | Ce que ça signifie |
|---|---|---|
| 🇩🇪 | **BSI C5** | Catalogue de sécurité infonuagique de l'Office fédéral allemand de la sécurité des technologies de l'information. Signal fort pour le secteur public allemand. |
| 🇫🇷 | **ANSSI SecNumCloud** | Qualification française de cloud souverain délivrée par l'Agence nationale de la sécurité des systèmes d'information. Exigée pour les charges de travail souveraines françaises. |
| 🇨🇦 | **CCCS Medium / Protected B** | Évaluation de la sécurité infonuagique du Centre canadien pour la cybersécurité, alignée sur l'ITSG-33 et les exigences du Secrétariat du Conseil du Trésor du Canada. Exigée pour les charges de travail du gouvernement du Canada qui traitent des données sensibles jusqu'à PROTÉGÉ B / intégrité moyenne / disponibilité moyenne (PB/M/M). Obligatoire pour les achats de SPC au fédéral. AWS, Azure, GCP et SAP sont tous certifiés. |
| 🇬🇧 | **Cyber Essentials Plus** | Programme de certification soutenu par le gouvernement britannique. Exigence courante pour les contrats du secteur public britannique. |
| 🇦🇺 | **IRAP** | Australian Information Security Registered Assessors Program. Exigé pour les charges de travail du gouvernement australien. |

## Comment lire les pastilles

- **Plusieurs pastilles dans une cellule** = le fournisseur détient plusieurs certifications. Plus de pastilles = programme de conformité plus mature.
- **Survolez n'importe quelle pastille** pour l'explication complète (mobile : appui prolongé).
- **Conformité ≠ Sécurité.** Un audit SOC 2 n'empêche pas les brèches, voyez Bitwarden + 1Password (aucune brèche, SOC 2 Type II) contre LastPass (3 brèches, aussi SOC 2 Type II). Les certifications de conformité vous disent que le fournisseur a des contrôles documentés; elles ne vous disent pas que les contrôles fonctionnent.

## Ce qui n'est PAS dans cette colonne

- **Les certifications internes du fournisseur** (p. ex. « CyberArk Certified Implementation Engineer »), elles s'adressent au personnel, pas au produit.
- **Les auto-attestations sans audit** : seuls les cadres audités par un tiers sont affichés.
- **Les éléments de feuille de route** : seules les certifications actuellement détenues figurent ici. Les éléments de feuille de route sont notés dans le raisonnement de l'éditeur pour chaque produit.
