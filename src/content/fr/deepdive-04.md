# Bitwarden Lite : statut de la disponibilité générale en déc. 2025

En décembre 2025, Bitwarden Unified est sorti de la bêta et a été renommé **Bitwarden Lite**. Un seul conteneur Docker, environ 2 Go de RAM. Le fournisseur indique explicitement : « should be used for personal and home labs, not in any business contexts. »

## Pour les homelabs personnels

Bitwarden Lite est maintenant un choix légitime. Compromis par rapport à Vaultwarden :

| Dimension | Bitwarden Lite | Vaultwarden |
|-----------|----------------|-------------|
| Empreinte RAM | ~2 Go | ~50 Mo |
| Code serveur | Code officiel de Bitwarden | Réimplémentation communautaire en Rust |
| Correctifs de sécurité | Alignés sur la cadence de Bitwarden principal | Maintenus par la communauté |
| Voie de soutien du fournisseur | Disponible (informelle) | Aucune |
| Toutes les fonctions premium débloquées | Oui (aucune licence requise pour usage personnel) | Oui (aucune licence requise) |
| Applications mobiles/navigateur | Bitwarden officiel | Bitwarden officiel (compatible avec le serveur) |

## Pour les petites et moyennes organisations (5-30 utilisateurs)

L'avertissement explicite « pas pour les entreprises » de Lite l'exclut. Les voies prises en charge pour les entreprises sont :
- Bitwarden Cloud Teams ou Enterprise
- Bitwarden Self-Host (multi-conteneurs) sur Azure / Hyper-V / sur place
- Vaultwarden (communautaire, aucune responsabilité du fournisseur)

## Pourquoi c'est important

Beaucoup d'articles confondent « Bitwarden self-hosted » avec une seule option. Il existe en fait trois voies self-hosted distinctes :
1. **Bitwarden Self-Host officiel multi-conteneurs** : pris en charge pour les entreprises, licence requise
2. **Bitwarden Lite (anciennement Unified)** : conteneur unique officiel, usage personnel/homelab seulement
3. **Vaultwarden** : serveur communautaire en Rust, aucune licence, usage en entreprise à vos propres risques

Chacune a des caractéristiques opérationnelles différentes. Choisissez délibérément.
