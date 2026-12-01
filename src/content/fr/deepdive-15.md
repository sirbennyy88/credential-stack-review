# L7 · Modèle de menace PAM : pourquoi l'accès privilégié est l'actif le plus ciblé

Les comptes privilégiés sont le trophée de l'attaquant. Domain Admin, root, AWS root, superutilisateur de base de données, vSphere Administrator : si l'un d'eux est compromis, l'attaquant contrôle tout le royaume. Le PAM existe parce que l'IAM ordinaire est insuffisant pour ces comptes.

## Ce que fait réellement le PAM

Le PAM remplit trois fonctions distinctes, souvent confondues :

1. **Vault** : stocker les identifiants privilégiés chiffrés, les faire pivoter automatiquement, exiger une approbation pour les récupérer.
2. **Broker / proxy** : au lieu de donner le mot de passe à l'admin, l'outil PAM s'authentifie AU NOM de l'admin auprès du système cible (SSH, RDP, base de données). L'admin ne voit jamais l'identifiant.
3. **Surveillance des sessions** : enregistrer chaque frappe, capture d'écran et commande émise pendant une session privilégiée. Exigé pour l'audit (PCI-DSS, SOX, HIPAA).

Un outil PAM « complet » fait les trois. Plusieurs produits se spécialisent dans une ou deux de ces fonctions.

## Modèle de menace : contre quoi le PAM protège

**Mouvement latéral après une compromission initiale.** Le scénario de rançongiciel le plus courant en 2025-2026 : l'attaquant fait de l'hameçonnage auprès d'un utilisateur ordinaire, trouve des identifiants d'admin local sur le poste, extrait les hashes d'Active Directory de la mémoire (avec Mimikatz ou un outil semblable) et escalade latéralement jusqu'à Domain Admin en quelques heures. Le PAM contre cette attaque en s'assurant que les identifiants privilégiés ne sont jamais stockés de façon persistante sur les endpoints : ils sont extraits du vault pour une courte période, avec une piste d'audit complète.

**Menace interne.** Un employé mécontent avec des accès admin peut causer d'énormes dégâts. L'enregistrement de sessions PAM fournit la preuve judiciaire pour détecter, attribuer et poursuivre.

**Échec d'audit.** SOX, PCI-DSS, HIPAA, NERC-CIP et NIS2 exigent tous des preuves de contrôles sur les accès privilégiés. Sans PAM, ces preuves sont impossibles à produire à grande échelle.

**Compromission de comptes de service.** Les comptes de service (utilisateurs de bases de données, clés API pour les backups, comptes de tâches planifiées) avaient historiquement des mots de passe statiques stockés dans des scripts. Le PAM les fait pivoter régulièrement et gère l'accès sur demande.

## Contre quoi le PAM NE protège PAS

- **L'hameçonnage de première étape.** Le PAM intervient en aval : quand il compte, l'attaquant est déjà sur un poste de travail.
- **Les attaques de la chaîne d'approvisionnement.** Si votre pipeline CI/CD est compromis (style SolarWinds), aucun PAM n'y peut rien.
- **Un IAM cloud mal configuré.** Le PAM n'aide pas si votre compte AWS a des politiques IAM qui permettent `*:*` en production.

## L'accès juste-à-temps (JIT), l'évolution de 2025-2026

Le modèle PAM classique : mettre tous les identifiants privilégiés dans un vault, les extraire au besoin, tout journaliser. Ça fonctionne encore, mais il y a de la friction : les admins attendent l'approbation, les sessions semblent lentes.

Le modèle moderne (JIT) : **aucun accès privilégié permanent.** Les admins reçoivent l'accès privilégié seulement au moment où ils en ont besoin, pour une fenêtre limitée (30 minutes en général), avec un workflow d'approbation. À l'expiration, l'accès est révoqué automatiquement. Cela réduit radicalement la surface d'attaque : il n'y a rien à voler sur un poste de travail, puisque l'utilisateur n'a aucun privilège permanent à voler.

CyberArk, Saviynt, Microsoft Entra Privileged Identity Management et Okta Privileged Access prennent tous en charge le JIT maintenant. C'est le modèle recommandé pour les nouveaux déploiements.

## Enregistrement des sessions : obligatoire, souvent négligé

Chaque session privilégiée, RDP, SSH, base de données, devrait être enregistrée. Cela sert deux objectifs :
- **Détection :** les outils UEBA peuvent analyser les enregistrements de sessions pour détecter un comportement anormal (un admin qui exécute des commandes inhabituelles).
- **Analyse judiciaire :** après un incident, vous pouvez rejouer les sessions pour déterminer exactement ce que l'attaquant a fait.

CyberArk, BeyondTrust, Delinea, One Identity Safeguard (Balabit DNA) et Teleport offrent tous un enregistrement de sessions mature. Les outils PAM plus légers (StrongDM, Keeper PAM, JumpCloud PAM) enregistrent des métadonnées de session de base, mais pas une relecture complète de type DVR.

## Considérations d'achat

- **Industrie réglementée?** CyberArk est le choix par défaut. SailPoint + CyberArk est la pile canonique des grandes entreprises.
- **Équipe axée sur l'ingénierie?** Teleport (OSS ou Enterprise) : accès SSH, K8s, BD et applications unifié.
- **PME ou mid-market?** Keeper PAM ou Delinea Secret Server (Cloud), UX moderne, déploiement plus rapide.
- **Déjà sur Okta Workforce?** Okta Privileged Access s'intègre proprement.
- **Organisation HashiCorp?** Boundary OSS ou HCP.

Le PAM est un parcours, pas un projet. Prévoyez 6 à 12 mois minimum entre le choix du fournisseur et la pleine production pour tout PAM d'entreprise. Commencez par un projet pilote : mettez Domain Admin dans le vault, puis élargissez progressivement.
