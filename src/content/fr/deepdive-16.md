# L8 · Modèle de menace IGA : pourquoi la gouvernance est obligatoire pour la conformité

Si le PAM (L7) concerne QUI peut accéder aux comptes privilégiés, l'IGA (L8) concerne QUI peut accéder à QUOI, sur tous les comptes, avec application des politiques, gestion du cycle de vie et piste d'audit.

## Ce que fait réellement l'IGA

**Gestion du cycle de vie.** Quand un employé arrive, il reçoit un ensemble défini d'accès de base (birthright) selon son rôle, son département et son emplacement (Joiner). Quand il change de rôle, des accès sont ajoutés ou retirés (Mover). Quand il part, tous les accès sont révoqués dans tous les systèmes en quelques heures (Leaver). Sans IGA, c'est manuel, sujet aux erreurs et à la source du risque de « comptes orphelins » que les auditeurs détestent.

**Certifications d'accès.** Révision (généralement trimestrielle) de qui a accès à quoi. Les gestionnaires attestent « oui, mon équipe a besoin de cet accès » ou « retirez-le ». SOX l'exige. Sans IGA, vous produisez des chiffriers à la main, pour des milliers d'utilisateurs sur des centaines de systèmes.

**Politique de séparation des tâches (SoD).** Empêche les combinaisons toxiques : la personne qui soumet un paiement ne devrait pas aussi l'approuver. La personne qui crée un fournisseur ne devrait pas aussi le payer. L'IGA applique ces politiques au moment du provisionnement et détecte les violations lors des audits périodiques.

**Provisionnement de base (birthright).** Les nouvelles recrues reçoivent automatiquement les accès selon leur rôle et leur département, avec des règles de type policy-as-code. Réduit les billets au helpdesk et accélère l'intégration.

## Modèle de menace : contre quoi l'IGA protège

**L'accumulation de privilèges (privilege creep).** La plus grande lacune de contrôle dans la plupart des organisations. Les employés accumulent des accès au fil des ans : ils sont ajoutés à des projets, changent de rôle, travaillent sur des initiatives, mais les accès sont rarement retirés. Après 5 ans, les employés ont souvent de 3 à 5 fois les accès dont ils ont réellement besoin. L'IGA force une révision et une révocation trimestrielles.

**Comptes orphelins.** Anciens employés dont les comptes n'ont pas été désactivés, comptes de fournisseurs qui auraient dû être suspendus, comptes de service dont le propriétaire est parti. Chacun est une cible de credential stuffing. L'IGA les détecte et les corrige en continu.

**Fraude par combinaisons toxiques.** Sans application de la SoD, une seule personne peut émettre des paiements frauduleux, manipuler des registres financiers ou s'accorder des accès additionnels. L'IGA empêche ces combinaisons d'exister.

**Échec d'audit.** SOX, PCI-DSS, HIPAA et NIS2 exigent tous des preuves de révisions d'accès régulières. Les auditeurs demanderont : « Montrez-moi la certification d'accès trimestrielle pour [système X] pour [période Y]. » Sans IGA, cette preuve est impossible à produire à grande échelle.

## Certification SOX : le déclencheur le plus courant

Pour les sociétés cotées en bourse, la conformité SOX est le principal moteur d'investissement en IGA. L'article 404 de SOX exige :
- Des contrôles documentés sur l'accès aux systèmes financiers
- La preuve que ces contrôles fonctionnent efficacement (généralement par des révisions d'accès trimestrielles)
- La documentation de toute déficience et des correctifs

Un auditeur SOX qui se présente et demande « montrez-moi votre certification d'accès trimestrielle pour [SAP/Oracle/Workday] » devrait obtenir un PDF propre en quelques minutes. L'IGA produit cela. Les chiffriers, non.

## L'IGA moderne : l'intelligence d'accès pilotée par l'IA

Le modèle IGA traditionnel : des humains révisent les listes d'accès chaque trimestre. C'est lent, sujet aux erreurs et ça produit des approbations « de complaisance » (tout le monde clique « tout approuver »).

Le modèle moderne (2024-2026) : **l'intelligence d'accès pilotée par l'IA** suggère des recommandations basées sur l'analyse des groupes de pairs (« cet utilisateur a l'accès X, mais 95 % des utilisateurs de son rôle ou de son équipe ne l'ont pas, retrait recommandé »). Saviynt EIC, SailPoint Atlas, Microsoft Entra ID Governance et d'autres offrent maintenant cette capacité. Elle améliore considérablement le rapport signal/bruit des révisions d'accès.

## Considérations d'achat

- **Grande entreprise qui a besoin de certifications de calibre SOX?** SailPoint est le choix le plus sûr, le plus mature, avec le meilleur historique auprès des auditeurs.
- **Déjà sur M365 E5?** Microsoft Entra ID Governance est le choix qui crée le moins de friction et tire parti de votre investissement Entra existant.
- **Déjà sur Okta Workforce?** Okta Identity Governance s'intègre proprement.
- **Préoccupations de souveraineté européenne?** Omada (Danemark) ou One Identity Manager (toujours solide en Europe).
- **Beaucoup de mainframe (banques, assurances)?** IBM Security Verify Governance a la bibliothèque de connecteurs mainframe la plus complète.
- **Vous voulez un IGA + PAM convergé?** Saviynt EIC.

Les implantations IGA durent 6 à 18 mois minimum. Planifiez en conséquence. La certification du premier trimestre est toujours pénible; dès la deuxième année, c'est routinier.

## Pourquoi L8 ≠ L3

L3 (fournisseur d'identité) gère l'authentification : « qui est cet utilisateur? » L8 (IGA) gère la gouvernance de l'autorisation : « à quoi cet utilisateur devrait-il avoir accès, et est-ce toujours approprié? » Beaucoup d'organisations confondent les deux et pensent qu'Entra ID ou Okta remplace l'IGA. Ce n'est pas le cas. L'IGA, c'est ce qui répond aux questions de l'auditeur.
