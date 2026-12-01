# Pourquoi la gestion du cycle de vie des certificats (L6) est maintenant sa propre couche

Voici l'ajout de la v9 au rapport. Jusqu'à cette version, la gestion du cycle de vie des certificats (CLM) était une note en bas de page sous « infrastructure d'identité ». En 2026, trois forces en ont fait une couche de premier niveau à part entière.

## Les trois forces

**1. Le mandat des certificats TLS de 47 jours.** En 2024, le CA/Browser Forum a approuvé une réduction progressive de la durée de validité maximale des certificats TLS, les certificats de 47 jours arrivant dans la fenêtre 2025-2027. Renouveler les certificats manuellement à une cadence de 47 jours est opérationnellement impossible. L'automatisation CLM est passée de « bien à avoir » à « infrastructure obligatoire » presque du jour au lendemain.

**2. Préparation à la cryptographie post-quantique.** Le NIST a finalisé ses premières normes PQC en août 2024 (ML-KEM, ML-DSA, SLH-DSA). Le modèle de menace « harvest now, decrypt later » signifie que les organisations doivent amorcer dès maintenant la transition post-quantique pour leurs secrets de longue durée. Le CLM est l'endroit où cette transition se fera concrètement.

**3. Les identités machine dépassent les identités humaines.** Dans l'entreprise moyenne, les connexions TLS machine à machine sont de 10 à 50 fois plus nombreuses que les connexions humain-application. Microservices, service meshes K8s, IoT, workers CI éphémères : tout ça a besoin de certificats. La PKI est passée de « quelque chose qu'on touche une fois par année » à « quelque chose qui émet des milliers de certificats par jour ».

## Le paysage des produits L6

La couche L6 de cette revue couvre 14 produits répartis en trois grandes catégories :

### PKI open source (le pilier OSS)

| Produit | Licence | Meilleur choix pour |
|---|---|---|
| **EJBCA Community Edition** | LGPL (certifiée OSI) | PKI de calibre entreprise sur Linux; remplacement d'AD CS |
| **smallstep step-ca** | Apache 2.0 | PKI moderne pour microservices; SSH CA + ACME dans un seul binaire |
| **cert-manager** | Apache 2.0 | Automatisation des certificats Kubernetes (diplômé CNCF) |
| **HashiCorp Vault PKI** | BSL 1.1 | Certificats de workload de courte durée; mTLS pour service mesh |

La couche OSS est là où se fait le travail concret pour la plupart des organisations de moins de 1000 utilisateurs. cert-manager est essentiellement obligatoire pour tout déploiement Kubernetes. step-ca gère à merveille le modèle moderne du « tout de courte durée ». EJBCA CE couvre le scénario de remplacement de PKI d'entreprise pour les organisations qui quittent AD CS.

Une note sur Vault PKI : le changement de licence BSL de HashiCorp en 2023 fait que Vault n'est plus vraiment open source. Pour les organisations sensibles à la disponibilité du code source, OpenBao (le fork OSS) est la réponse. Pour le moteur PKI en particulier, OpenBao conserve la parité fonctionnelle jusqu'en 2026.

### La base Microsoft

**AD CS (Active Directory Certificate Services)** est livré gratuitement avec Windows Server et c'est la PKI la plus déployée au monde, et aussi la plus mal configurée. La chaîne d'attaque ESC1-ESC11 (documentée par SpecterOps en 2021) a démontré que les erreurs de configuration d'AD CS sont un point de pivot courant pour les APT. Si vous exploitez AD CS, la bonne question n'est pas de savoir s'il faut migrer, mais s'il faut (a) auditer et durcir, (b) ajouter une couche de CLM commercial par-dessus, ou (c) remplacer.

### Plateformes CLM commerciales

| Produit | Positionnement du fournisseur | Meilleur choix pour |
|---|---|---|
| **Venafi TLS Protect** | Référence de l'identité machine en entreprise (acquis par CyberArk en 2024) | 10K+ certificats, industries réglementées |
| **AppViewX AVX ONE** | Évolue rapidement; bonne posture PQ et 47 jours | Moyenne à grande entreprise |
| **Sectigo Certificate Manager** | Leader G2 2026; indépendant des fournisseurs | CLM mid-market; organisations multi-CA |
| **Keyfactor Command** | Cousin d'EJBCA, mise à niveau naturelle de l'OSS vers le commercial | Modernisation de la PKI d'entreprise |
| **DigiCert CertCentral** | Grande CA publique + CLM chez un seul fournisseur | Gros volume de certificats TLS publics |

Le positionnement de Sectigo est le jeu commercial le plus intéressant de 2026 : un CLM indépendant des fournisseurs qui gère les certificats de n'importe quelle CA, y compris votre AD CS, vos CA publiques et vos CA privées OSS. Le prix Leader G2 2026 et le Cybersecurity Excellence Award 2025 reflètent un véritable élan chez les clients.

## À quoi ressemble un « bon » CLM en 2026

Une posture CLM défendable en 2026 présente ces caractéristiques :

1. **Découverte** : vous savez réellement quels certificats existent dans votre environnement. La première constatation d'un déploiement CLM, c'est toujours « on avait 3 fois plus de certificats qu'on pensait ».
2. **Automatisation** : le renouvellement se fait sans intervention. Si le renouvellement d'un certificat requiert un humain, il va finir par échouer à 3 h du matin.
3. **Validité courte** : les certificats expirent en jours ou en semaines, pas en années. Courte durée = meilleure posture de réponse aux incidents.
4. **Prêt pour le PQ** : vous avez un plan documenté pour la transition post-quantique, même si vous ne l'avez pas encore exécuté.
5. **Crypto-agilité** : vous pouvez passer à un nouvel algorithme sans réarchitecturer vos applications.

Pour la plupart des lecteurs de ce rapport, le point de départ pratique en 2026 est :

- **Moins de 30 utilisateurs** : cert-manager (si vous exploitez K8s) + Let's Encrypt + un runbook documenté. Aucun CLM commercial requis.
- **30-300 utilisateurs** : cert-manager + step-ca (pour les services internes) + Let's Encrypt (pour l'externe). Sectigo si un CLM commercial entre en jeu.
- **300-1000 utilisateurs** : Sectigo Certificate Manager ou AppViewX AVX ONE. Auditer AD CS s'il est déployé.
- **1000+ utilisateurs, réglementé** : Venafi TLS Protect ou Keyfactor Command. Plan de préparation PQ exigé.

## La convergence CyberArk-Venafi

L'acquisition de Venafi par CyberArk en 2024 est la fusion-acquisition la plus lourde de conséquences dans ce secteur depuis des années. L'argument : « identité humaine (PAM) + identité machine (CLM) chez un seul fournisseur » est vraiment convaincant pour les grandes entreprises. Le risque est le pouvoir de fixation des prix : CyberArk + Venafi ensemble forment le fournisseur dominant de plateformes de sécurité d'entreprise, et les prix reflètent généralement cette réalité.

Pour les lecteurs sensibles aux appels d'offres, c'est le moment d'évaluer des alternatives. AppViewX et Sectigo se positionnent tous deux comme des solutions plus agiles et plus abordables dans le paysage post-acquisition.

## L'essentiel

Le CLM comme couche de premier niveau reflète la réalité : l'identité machine est maintenant un domaine de sécurité de premier ordre, d'égale importance à l'identité de la main-d'oeuvre. La chaîne d'outils OSS (EJBCA, step-ca, cert-manager) est vraiment bonne en 2026. Le CLM commercial reste un investissement valable pour les organisations avec des milliers de certificats ou des environnements réglementés.

La bonne pile L6 est rarement un seul produit. Les déploiements les plus défendables combinent une couche d'automatisation OSS (cert-manager) avec une CA OSS (step-ca ou EJBCA CE) ou une CA publique (Let's Encrypt, DigiCert), le tout enveloppé d'un CLM commercial (Sectigo, Venafi) une fois que le volume de certificats le justifie.
