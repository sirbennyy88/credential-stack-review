# Outils de migration par produit

Bitwarden a la bibliothèque d'importation la plus complète : plus de 40 formats. L'importation directe par API depuis LastPass utilise vos identifiants LastPass (aucune exportation requise). L'importeur de 1Password est soigné, mais plus restreint. Keeper importe à partir de plus de 20 sources.

## Ce qui ne migre PAS proprement (peu importe l'outil)

- Secrets d'authentification TOTP, à réinscrire compte par compte
- Mots de passe enregistrés dans le navigateur sans URL (deviennent « Untitled »)
- Permissions des dossiers partagés, à recréer manuellement
- Journaux d'audit du vault source
- Métadonnées des champs personnalisés (certains formats seulement)
- Icônes / couleurs des éléments du vault (image de marque personnalisée)

## Estimations de temps réalistes

| Source → Cible | Migration à 5 utilisateurs | Migration à 30 utilisateurs |
|-----------------|------------------|-------------------|
| LastPass → Bitwarden | 4-8 heures | 16-24 heures |
| 1Password → Bitwarden | 6-10 heures | 20-30 heures |
| Navigateur → 1Password | 2-4 heures par utilisateur | s. o., doit se faire par utilisateur |
| KeePass → Bitwarden | 1-2 heures | 4-8 heures |

## Plan de migration (peu importe la source)

1. **Auditer d'abord** : exportez et examinez ce qui se trouve réellement dans le vault source. Beaucoup de vaults contiennent des années d'entrées périmées.
2. **Classer les données par niveau** : secrets de production (à renouveler pendant la migration), comptes de service (vérifier qu'ils sont toujours actifs), mots de passe personnels (se demander s'ils doivent même être migrés).
3. **Piloter avec 1 utilisateur** : un cycle complet avant la migration de masse.
4. **Exécuter les vaults en parallèle pendant 30 jours**, ancien vault en lecture seule, nouveau vault principal.
5. **Réinscrire les TOTP en dernier** : l'étape la plus pénible, à répartir sur une semaine.
