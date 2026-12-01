# Conformité des extensions de navigateur MV3

Chrome 138 a abandonné Manifest V2 à la mi-2025. Tous les principaux gestionnaires de mots de passe (Bitwarden, 1Password, Keeper, Dashlane, NordPass, Proton, Enpass, Passbolt) ont livré des extensions conformes à MV3 avant l'échéance.

## Ce que cela signifie

MV3 change le fonctionnement des extensions de navigateur :
- Les scripts d'arrière-plan sont remplacés par des service workers (pilotés par événements, ne peuvent pas conserver d'état en mémoire)
- Modèle de permissions plus strict
- Limites sur l'exécution de code distant (meilleure sécurité)

Pour les gestionnaires de mots de passe, l'impact pratique a été :
- Remplissage automatique plus rapide dans certains cas (les service workers se réveillent à la demande)
- UX légèrement différente pour le déverrouillage du vault (le déverrouillage ne persiste plus après un redémarrage du navigateur pour certains produits)

## Aucun impact pratique pour le scénario d'organisation en 2026

Les 8 fournisseurs L1 viables ont des extensions MV3 pour Chrome, Edge, Firefox, Safari, Brave. N'en faites pas un critère de sélection.

## Ce qui s'en vient

Chrome 144 (prévu à la fin de 2026) restreindra davantage les capacités des extensions. Bitwarden et 1Password ont déjà annoncé leurs plans d'adaptation. Les plus petits fournisseurs pourraient avoir du mal.
