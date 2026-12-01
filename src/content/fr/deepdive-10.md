# Intégration d'Azure Site Recovery pour les vaults self-hosted

Pour Bitwarden self-hosted sur des VM Azure ou AKS, Azure Site Recovery (ASR) est l'outil standard de reprise après sinistre inter-régions. Le Recovery Services Vault reste dans Canada East (région secondaire) selon les bonnes pratiques.

## Fait clé pour la [Loi 25](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25)

La documentation Azure confirme : « Site Recovery does not move or store customer data out of the target region. » Essentiel pour la [Loi 25](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25) : vos données répliquées restent au Québec/en Ontario, peu importe la région à partir de laquelle vous récupérez.

## Ventilation des coûts pour le scénario de l'organisation

| Composante | 5u | 30u |
|-----------|-----|------|
| Cluster AKS (3 petits nœuds, Canada Central) | 600$/an | 600$/an |
| SQL Managed Instance (palier BC) | 4 800$/an | 4 800$/an |
| Réplication ASR | 300$/an | 360$/an |
| Licence Bitwarden Enterprise | 487$/an | 2 925$/an |
| **Total Azure + Bitwarden** | **~6 187$/an** | **~8 685$/an** |

Pour 5 utilisateurs, c'est exagéré : Bitwarden Cloud Teams à 325$/an est la bonne réponse.

Pour 30 utilisateurs, c'est **défendable** seulement si la souveraineté des données au Québec est une exigence ferme et que Cloud Enterprise + DPA n'est pas acceptable pour votre PDG.

## Solution de rechange : la DR à petit budget

Sautez ASR. À la place :
- Backup quotidien chiffré de MSSQL + pièces jointes vers Azure Blob Storage (palier Cool)
- Test de restauration mensuel vers un environnement de test
- RTO : 4-8 heures de récupération manuelle
- RPO : 24 heures
- Coût : ~50$/an de stockage Blob

Acceptable pour 5-30 utilisateurs, là où une panne du vault d'une demi-journée n'est pas catastrophique.

## Quand ASR vaut son prix

Vous devriez ajouter ASR quand :
- Une panne du vault de plus d'une heure bloque du travail facturable
- Vous avez des engagements réglementaires envers des cibles RTO/RPO
- Votre exposition en responsabilité justifie la dépense (p. ex., une firme d'ingénierie avec des échéances de projet critiques)

Pour la plupart des scénarios d'organisation en 2026, la DR à petit budget est le bon choix.
