# RPO/RTO du Helm chart Bitwarden avec MSSQL Always On

Le Helm chart officiel de Bitwarden cible les déploiements Kubernetes et constitue la seule voie vers une vraie haute disponibilité pour Bitwarden self-hosted. Par défaut, il démarre un conteneur MSSQL Express dans le cluster, ce qui est un point de défaillance unique. Pour atteindre des cibles RTO/RPO de calibre entreprise, il faut le remplacer par des SQL Server Always On Availability Groups externes.

## Cibles RTO/RPO réalistes par topologie

| Topology | RTO | RPO | Coût annuel (Azure Canada) |
|----------|-----|-----|---------------------------|
| Docker single-node par défaut | 4-24 heures | 24 heures (backup nocturne) | ~300$ CAD VM seulement |
| Helm single-node MSSQL | 1-4 heures | 24 heures | ~750$ CAD AKS + stockage |
| Helm + Always On AG externe | **< 15 min** failover automatique | **0 (sync commit)** | ~2 400$ CAD AKS + SQL MI |
| Helm + Always On + ASR inter-régions | < 1 heure | < 5 min | ~3 600$ CAD DR complet |

## Fichiers critiques à sauvegarder

- `my-values.yaml` (valeurs Helm)
- Kubernetes Secrets (SMTP, identifiants SQL, install ID, clés de chiffrement)
- `./core/attachments` (pièces jointes des éléments du vault)
- `./core/aspnet-dataprotection` (clés de signature des jetons d'authentification)
- Install ID et Install Key de bitwarden.com/host

## Ce qui casse si vous sautez cette étape

Sans Always On externe : au moment où le pod MSSQL meurt, le vault est hors ligne. La récupération exige une restauration manuelle à partir d'un backup, avec un RPO égal à la fréquence des backups. Pour une petite équipe de 5 utilisateurs qui peut tolérer 4 heures d'indisponibilité du vault par trimestre, le Helm par défaut convient. Pour 30 utilisateurs dont l'indisponibilité du vault bloque du travail facturable, Always On se rentabilise dès le premier incident.
