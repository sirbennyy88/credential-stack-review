# Maturité des passkeys / FIDO2 (mai 2026)

La norme Cross-Platform Credential Exchange (CXP) de la FIDO Alliance est toujours à l'état d'ébauche en mai 2026. Tant que CXP ne sera pas livrée, les passkeys créés dans Apple Keychain ne se synchronisent pas vers Windows; les passkeys dans 1Password ne se synchronisent pas vers Bitwarden; etc. Les passkeys de chaque fournisseur vivent dans leur propre jardin clos.

## Les gestionnaires de mots de passe tiers comme contournement

Seuls les gestionnaires tiers (Bitwarden, 1Password, Dashlane, Keeper) traitent « tous les appareils que possède l'utilisateur » comme unité de synchronisation. Si vous créez un passkey dans Bitwarden, vous pouvez l'utiliser sur iOS, Android, Windows, macOS, Linux, partout où Bitwarden fonctionne.

## Prise en charge des passkeys par Microsoft Entra (mise à jour de mars 2026)

Microsoft Entra a ajouté la prise en charge des passkeys synchronisés en mars 2026. Vous pouvez maintenant inscrire un passkey stocké dans Bitwarden pour votre compte Entra, qui se synchronise sur tous vos appareils. Cela élimine un important point de friction pour les organisations qui utilisent Entra ID avec des gestionnaires de mots de passe tiers.

## État actuel par fournisseur L1

| Fournisseur | Stockage des passkeys | Synchronisation des passkeys | Notes |
|--------|-----------------|--------------|-------|
| Bitwarden | ✅ | ✅ multi-appareils via le vault | Passé de la bêta à la disponibilité générale au T1 2025 |
| 1Password | ✅ | ✅ multi-appareils via le vault | Meilleure UX pour l'inscription des passkeys |
| Keeper | ✅ | ✅ multi-appareils via le vault | Solide |
| Dashlane | ✅ | ✅ multi-appareils via le vault | Solide |
| NordPass | ✅ | ✅ multi-appareils via le vault | Ajout récent |
| Proton Pass | ✅ | ✅ multi-appareils via le vault | Bon |
| Enpass | ✅ | ✅ via votre stockage M365 | Stocke dans votre cloud |
| Vaultwarden | ✅ | ✅ (utilise les clients BW) | Fonctionne parce que les clients BW fonctionnent |

## Quand CXP sera livrée

Quand la norme FIDO CXP sera finalisée (prévue fin 2026 / début 2027), il deviendra possible de migrer les passkeys d'un fournisseur à l'autre. D'ici là, l'enfermement propriétaire autour des passkeys est une préoccupation réelle. Choisissez un fournisseur avec lequel vous prévoyez rester 2 à 3 ans au minimum.
