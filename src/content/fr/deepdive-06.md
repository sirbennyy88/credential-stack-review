# Considérations de souveraineté régionale des données

Les petites et moyennes entreprises canadiennes font face aux exigences de transfert transfrontalier de données de la [Loi 25](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25) (anciennement projet de loi 64, voir le résumé officiel de la Commission d'accès à l'information du Québec). Une évaluation des facteurs relatifs à la vie privée (EFVP) est nécessaire pour tout SaaS américain qui traite des renseignements personnels. La posture des fournisseurs varie :

## Comparaison de la posture des fournisseurs

| Fournisseur | DC canadien | Friction Loi 25 |
|--------|-------------|-----------------|
| Keeper Business | ✅ | Minimale |
| 1Password Business | ✅ | Minimale |
| Bitwarden Cloud | ⛔ É.-U./UE seulement | Moyenne : EFVP requise |
| Bitwarden Self-Host sur Azure Canada | ✅ vous le contrôlez | Aucune, souveraineté complète |
| Vaultwarden sur homelab | ✅ | Aucune, mais aucune responsabilité du fournisseur |
| Dashlane | ⛔ | Moyenne |
| Proton Pass | ⛔ UE seulement | Moyenne |

## Résumé des obligations de la [Loi 25](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25)

Pour une PME qui traite des données de clients :
1. **Désigner un responsable de la protection des renseignements personnels** : habituellement le responsable TI ou le CISO. Le PDG en est responsable si personne n'est désigné.
2. **Tenir un registre du traitement des renseignements personnels**, incluant tous les fournisseurs SaaS, les données qu'ils conservent et où elles sont conservées.
3. **Évaluation des facteurs relatifs à la vie privée pour toute nouvelle technologie** : requise avant d'adopter tout nouveau SaaS qui traite des renseignements personnels.
4. **Protection adéquate des transferts transfrontaliers** : si les données quittent le Québec, des garanties contractuelles sont nécessaires.
5. **Avis de brèche dans les 72 heures** : à la Commission d'accès à l'information du Québec et aux personnes concernées.

## À quoi ressemble une « protection adéquate »

Pour les fournisseurs américains, il vous faut :
- Une DPA (Data Processing Agreement) écrite
- Des SCC (Standard Contractual Clauses) ou l'équivalent
- Un audit SOC 2 Type II au minimum
- L'engagement du fournisseur à vous aviser dans les 24 heures de toute brèche

Bitwarden, 1Password et Keeper fournissent tous ces éléments sur demande. LastPass le faisait historiquement aussi; ce n'est pas ce qui l'a disqualifié (c'est la brèche de 2022 elle-même).

## Pourquoi Bitwarden Self-Host gagne au Québec

Exploiter Bitwarden Self-Host Enterprise sur Azure Canada Central / Canada East vous donne :
- Toutes les données résidant au Québec ou en Ontario (donc toujours au Canada, aucun enjeu transfrontalier)
- Vous exploitez l'infrastructure → aucun traitement de renseignements personnels par le fournisseur → aucune DPA nécessaire
- Le code de Bitwarden est open source → peut être audité au besoin
- Le SOC 2 du fournisseur reste hérité de la base de code, même si vous l'exploitez vous-même

Une prime d'environ 1 000-1 500$ CAD/an en infrastructure Azure par rapport à Bitwarden Cloud, mais une posture [Loi 25](https://www.cai.gouv.qc.ca/protection-renseignements-personnels/sujets-et-domaines-dinteret/principaux-changements-loi-25) à toute épreuve.
