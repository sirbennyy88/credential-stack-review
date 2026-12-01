# 🔓 Votre mot de passe figure-t-il sur une liste de fuites? · Vraies données de fuites 2025-2026 + modèles québécois

> ⚠️ **Cette page est une référence éducative pour les Québécois et les Canadiens francophones.** Elle énumère des mots de passe qui seront statistiquement craqués en quelques secondes parce qu'ils (a) figurent déjà dans des bases de données de brèches publiées, ou (b) suivent des modèles que les outils de craquage automatisés testent EN PREMIER contre des cibles canadiennes-françaises. Les données proviennent du rapport 2026 de NordPass (Top 20 canadien confirmé, puis extrapolé à 50), de vraies divulgations de brèches de 2025-2026 et d'une analyse des modèles propres au Québec. **Si votre mot de passe figure sur l'une des listes ci-dessous, changez-le maintenant.**

## 🛡️ Vérifiez votre vrai mot de passe tout de suite (le test le plus précis)

La source la plus fiable pour savoir si votre mot de passe se trouve dans une fuite est **[Have I Been Pwned · Passwords](https://haveibeenpwned.com/Passwords)**, du chercheur en sécurité Troy Hunt. Elle contient **bien plus d'un milliard de mots de passe uniques** vus dans des corpus de brèches (847 millions à sa dernière version numérotée en 2021, plus environ 625 millions de mots de passe jamais vus auparavant [ajoutés en novembre 2025 seulement](https://troyhunt.com/2-billion-email-addresses-were-exposed-and-we-indexed-them-all-in-have-i-been-pwned)).

**C'est sécuritaire.** Le site utilise la [k-anonymité](https://en.wikipedia.org/wiki/K-anonymity) : votre mot de passe est haché localement et seuls les 5 premiers caractères de son empreinte SHA-1 sont envoyés à l'API. Le serveur retourne la LISTE de toutes les empreintes de mots de passe divulgués qui commencent par ces 5 caractères, et votre navigateur fait la comparaison localement. Le serveur ne voit jamais votre mot de passe. Le service est livré par le réseau mondial de Cloudflare.

Essayez-le maintenant :
1. Allez sur **[haveibeenpwned.com/Passwords](https://haveibeenpwned.com/Passwords)**
2. Tapez n'importe quel mot de passe que vous utilisez actuellement
3. S'il affiche « Oh no - pwned! » avec un nombre, c'est le nombre de fois qu'il a été vu dans des données de brèches. **Changez-le immédiatement et passez à un gestionnaire de mots de passe.**

> 💡 **Même une seule occurrence signifie qu'il est dans les dictionnaires des attaquants.** « Seulement 47 fois » ne veut pas dire « je suis en sécurité ». Ça veut dire que le mot de passe fait partie des listes de mots que les outils de craquage automatisés parcourent avant d'essayer quoi que ce soit d'autre.

---

> ### Enregistrer ses mots de passe dans Chrome n'est pas un gestionnaire de mots de passe
>
> **Sont-ils stockés en clair?** Non. Chrome, Edge, Firefox, Apple Passwords et Samsung Pass chiffrent tous les mots de passe enregistrés. Le problème, c'est qui peut obtenir la clé.
>
> - **Windows :** les clés de Chrome et d'Edge sont protégées par DPAPI, qui, selon Google, « ne protège pas contre les applications malveillantes capables d'exécuter du code en tant qu'utilisateur connecté » ([Google](https://security.googleblog.com/2024/07/improving-security-of-chrome-cookies-on.html)). Le chiffrement lié à l'application (2024) a été contourné par des stealers en environ deux mois, pour les témoins (cookies) ([Elastic](https://www.elastic.co/security-labs/katz-and-mouse-game)) et de nouveau en 2026 ([Kaspersky](https://www.kaspersky.com/blog/chrome-application-bound-encryption-bypass-voidstealer/55735/)).
> - **Firefox :** sans mot de passe principal (Primary Password, le réglage par défaut), quiconque copie deux fichiers de profil peut lire tous vos identifiants ([Mozilla](https://support.mozilla.org/en-US/kb/use-primary-password-protect-stored-logins)).
> - **Synchronisation :** Google détient la clé, sauf si vous activez le chiffrement sur l'appareil ([Google](https://support.google.com/accounts/answer/11350823)). Apple et Firefox sont chiffrés de bout en bout par défaut ([Apple](https://support.apple.com/en-us/102651)).
> - **Entreprise :** pas de coffres partagés, pas de journal d'audit, pas de gestion des départs. Quand un employé quitte, les mots de passe partent avec lui.
>
> Correct pour un usage personnel, Apple étant le plus solide. Pour les identifiants de l'entreprise, utilisez un gestionnaire de mots de passe géré et désactivez l'enregistrement dans le navigateur par politique.

## 📊 Les vraies données : Top 100 Québec/Canada de NordPass 2026

Source : NordPass 2026 (huitième édition, publiée le 17 novembre 2026), telle que rapportée par IT Nerd et MinuteTech. Note : au moment de la vérification (2026-11-30), la [page de NordPass](https://nordpass.com/most-common-passwords-list/) n'avait pas encore publié la huitième édition et affichait toujours la septième. Recherche réalisée avec NordLayer Intelligence et des chercheurs indépendants. Données analysées à partir de brèches publiques et de dépôts du dark web, de septembre 2025 à septembre 2026, dans 44 pays.

> ⚠️ **À propos de cette liste.** Les rangs **1 à 20 sont des données canadiennes confirmées** de l'édition 2026 de NordPass, telles que rapportées par [IT Nerd (17 nov. 2026)](https://itnerd.blog/2026/11/17/123456-tops-canadas-most-common-passwords-as-metallica-and-skibiditoilet-signal-a-pop-culture-shift/), [MinuteTech (17 nov. 2026)](https://minutetech.info/123456-reste-le-mot-de-passe-prefere-des-canadiens-en-2026/) et [ChannelBuzz (nov. 2026)](https://channelbuzz.ca/2026/11/the-buzz-n-able-confirms-mail-assure-server-breach-coro-hands-managed-services-to-partners-and-123456-is-still-canadas-top-password-48246/). Les rangs **21 à 50 sont extrapolés** (marqués 🔮) : ce ne sont PAS des rangs canadiens de NordPass. Ils proviennent du Top 10 mondial 2026, des listes Top 20 canadienne et américaine de 2025 ([IT Nerd, nov. 2025](https://itnerd.blog/2025/11/18/guest-post-the-qwerty123-is-out-admin-is-canadas-top-password-in-2025/), [Global News, nov. 2025](https://globalnews.ca/news/11532891/cybersecurity-passwords-data-breach), [WiFi Hi-Fi, nov. 2025](https://wifihifi.com/nordpass-common-passwords-2025/)) et de modèles canadiens-français connus. Les rangs **51 à 100 sont des extrapolations culturelles québécoises**, fondées sur l'habitude bien documentée des attaquants d'alimenter des dictionnaires de vedettes, de sports et de particularités régionales contre des domaines ciblés (les listes par pays de NordPass elles-mêmes font ressortir le même genre d'entrées locales, comme `cobrajet`, `kingdomhearts3`, `toonlink1` et `singhisking` dans le Top 20 canadien de 2026). Pour vérifier votre mot de passe précis, utilisez [Have I Been Pwned · Passwords](https://haveibeenpwned.com/Passwords).

### Rangs 1-50 · NordPass 2026 confirmé (rangs 1-20) + modèles mondiaux/canadiens-français extrapolés (rangs 21-50)

| # | Mot de passe | Notes | # | Mot de passe | Notes |
|---:|---|---|---:|---|---|
| **1** | `123456` | ✅ CA #1 confirmé (2026). De retour au sommet après que `admin` a mené en 2025; #1 mondial dans 7 des 8 éditions | **26** | `abc123` | 🔮 Extrapolé : É.-U. 2025 #14 |
| **2** | `admin` | ✅ CA #2 confirmé. Était CA #1 en 2025; #2 mondial en 2026 | **27** | `Welcome1` | 🔮 Extrapolé : É.-U. 2025 #15, configuration TI par défaut |
| **3** | `password` | ✅ CA #3 confirmé. En hausse depuis #4 en 2025; craqué instantanément | **28** | `Password1!` | 🔮 Extrapolé : É.-U. 2025 #16, « politique de complexité » devenue craquage instantané |
| **4** | `12345678` | ✅ CA #4 confirmé. Suite de chiffres; #3 mondial | **29** | `Gmail.12345` | 🔮 Extrapolé : É.-U. 2025 #9, fournisseur de courriel + suite |
| **5** | `sunshine` | ✅ CA #5 confirmé. Nouveau dans le Top 20 canadien en 2026 | **30** | `111111` | 🔮 Extrapolé : É.-U. 2025 #19, même chiffre 6 fois |
| **6** | `1234` | ✅ CA #6 confirmé. Quatre chiffres; #5 mondial | **31** | `123123` | 🔮 Extrapolé : É.-U. 2025 #20, motif répété |
| **7** | `cobrajet` | ✅ CA #7 confirmé. Entrée propre au Canada (référence automobile) | **32** | `P@ssw0rd` | 🔮 Extrapolé : propre exemple de NordPass d'un mot de passe faible à « caractère spécial » |
| **8** | `123456789` | ✅ CA #8 confirmé. Suite de chiffres; #4 mondial | **33** | `Admin@123` | 🔮 Extrapolé : exemple de NordPass, mot de passe admin de réinitialisation par défaut |
| **9** | `december31` | ✅ CA #9 confirmé. Motif de date | **34** | `Abcd@1234` | 🔮 Extrapolé : exemple de NordPass (2025), flux de réinitialisation d'entreprise par défaut |
| **10** | `Password` | ✅ CA #10 confirmé. La majuscule n'ajoute aucune sécurité | **35** | `motdepasse` | 🔮 🇨🇦 « password » en français, vulnérable pour les utilisateurs québécois |
| **11** | `kingdomhearts3` | ✅ CA #11 confirmé. Titre de jeu vidéo | **36** | `motdepasse123` | 🔮 🇨🇦 « password » en FR + 123, la « complexité » la plus paresseuse possible |
| **12** | `toonlink1` | ✅ CA #12 confirmé. Personnage de jeu vidéo + 1 | **37** | `bonjour123` | 🔮 🇨🇦 Mot du dictionnaire français + 123 |
| **13** | `singhisking` | ✅ CA #13 confirmé. Entrée de nom/expression propre au Canada | **38** | `jetaime` | 🔮 🇨🇦 « Je t'aime » en français, dans les dictionnaires de craquage poussés |
| **14** | `12345` | ✅ CA #14 confirmé. Suite de chiffres (était #9 en 2025) | **39** | `chouchou` | 🔮 🇨🇦 Terme d'affection français |
| **15** | `Sunshine1!` | ✅ CA #15 confirmé. Variante « complexe » du #5, même passage de dictionnaire | **40** | `bienvenue` | 🔮 🇨🇦 « Welcome » en français, valeur par défaut typique à l'accueil |
| **16** | `Sunshine1` | ✅ CA #16 confirmé. Variante du #5 | **41** | `tabarnak` | 🔮 🍁 Sacre québécois, une entrée évidente pour une liste de mots ciblant le Québec |
| **17** | `100001` | ✅ CA #17 confirmé. Motif numérique | **42** | `montreal` | 🔮 🍁 Ville du Québec, prévisible pour les cibles `.qc.ca` |
| **18** | `Password1` | ✅ CA #18 confirmé. Était #13 en 2025 | **43** | `canadiens` | 🔮 🍁 Les Habs, une racine de mot de passe très populaire au Québec |
| **19** | `DECEMBER#!` | ✅ CA #19 confirmé. Mot de date + symboles, toujours prévisible | **44** | `desjardins` | 🔮 🍁 Marque bancaire québécoise (ironique après la brèche de 2019) |
| **20** | `cobrajet427` | ✅ CA #20 confirmé. Variante du #7 | **45** | `Quebec1608` | 🔮 🍁 Année de fondation de la ville de Québec, motif patriote courant |
| **21** | `1234567890` | 🔮 Extrapolé : #10 mondial en 2026; CA #20 en 2025 | **46** | `poutine123` | 🔮 🍁 Cuisine québécoise, plausible chez les PME de restauration |
| **22** | `Aa123456` | 🔮 Extrapolé : #8 mondial en 2026, réinitialisation d'entreprise par défaut | **47** | `hockey2026` | 🔮 🍁 Sport canadien générique + motif d'année |
| **23** | `Pass@123` | 🔮 Extrapolé : #9 mondial en 2026 | **48** | `Canadiens1` | 🔮 🍁 Habs + 1, la valeur par défaut de l'amateur de hockey |
| **24** | `qwerty123` | 🔮 Extrapolé : CA #1 en 2024, hors du Top 20 canadien depuis 2025 | **49** | `Beachclub26` | 🔮 🍁 Marque québécoise bien connue + année, l'exemple parfait de PME québécoise |
| **25** | `12345678910` | 🔮 Extrapolé : CA #18 et É.-U. #8 en 2025. Plus long n'est pas plus fort quand c'est encore une suite | **50** | `Habs2026!` | 🔮 🍁 Le classique motif Mot2026!, édition québécoise |

### Rangs 51-100 · 🎤 Modèles de vedettes et de culture québécoises (« le piège du mot de passe de fan »)

> 💡 **Pourquoi c'est important.** La recherche de NordPass montre que **les noms et les références de culture pop figurent parmi les ingrédients de mots de passe les plus courants**, et qu'ils sont fortement propres à chaque pays. Son édition 2025 a trouvé que les noms sont particulièrement courants chez les générations plus âgées, et le Top 20 canadien de 2026 comprend des titres de jeux (`kingdomhearts3`, `toonlink1`) et une expression à base de nom (`singhisking`). Le Québec n'a pas de cohorte publiée qui lui soit propre, mais **le même modèle s'applique presque certainement** : les fans québécois, comme les fans partout, utilisent le nom de leur artiste ou athlète préféré + une année comme mot de passe. Les attaquants qui montent des dictionnaires ciblés pour le Québec récoltent exactement les mêmes communautés de fans que vous suivez dans les réseaux sociaux. Les noms ci-dessous sont des points de données neutres et illustratifs (aucun mot de passe d'une vraie personne n'est sous-entendu). **Si votre mot de passe contient le nom d'une vedette québécoise, changez-le.**

| # | Mot de passe | Contexte du modèle | # | Mot de passe | Contexte du modèle |
|---:|---|---|---:|---|---|
| **51** | `mariemai2026` | 🎤 Fan de Marie-Mai : Star Académie 2003, ancienne coach à La Voix. Grande base de fans à travers les générations au Québec. |  **76** | `crosby87` | 🏒 Sidney Crosby : hockey pancanadien, gros public au Québec (années juniors à Rimouski) |
| **52** | `garou1972` | 🎤 Garou : nom + année de naissance, modèle ultra-courant | **77** | `beliveau4` | 🏒 Jean Béliveau : légende des Habs, #4 |
| **53** | `celine1968` | 🎤 Fan de Céline Dion : année de naissance, icône québécoise grand public | **78** | `gspufc2026` | 🥋 Georges St-Pierre : légende de l'UFC, héros québécois des arts martiaux mixtes |
| **54** | `isabelleboulay` | 🎤 Isabelle Boulay : country/pop québécois, favorite des Boomers et de la Gen X | **79** | `bouchard2026` | 🎾 Eugenie Bouchard : joueuse de tennis professionnelle née à Montréal |
| **55** | `mariomais2026` | 🎤 Variante de faute de frappe courante : des fans ajoutent un « s » par accident | **80** | `ldt2026` | 🏈 Laurent Duvernay-Tardif : médecin formé à McGill et joueur de la NFL |
| **56** | `ginettereno` | 🎤 Ginette Reno : icône québécoise de plusieurs générations | **81** | `subbansoon` | 🏒 P.K. Subban : ancien Hab adoré, connu pour son travail caritatif au Québec |
| **57** | `mitsou2026` | 🎤 Mitsou : icône pop devenue personnalité médiatique | **82** | `vincentlecavalier` | 🏒 Vincent Lecavalier : vedette de la LNH née au Québec |
| **58** | `marcdupre26` | 🎤 Marc Dupré : incontournable de la pop québécoise, ancien coach à La Voix | **83** | `veroclo2026` | 📺 Véronique Cloutier (« Véro ») : pilier de la télé québécoise |
| **59** | `2freres2026` | 🎤 2Frères : duo folk-pop québécois | **84** | `guyalepage` | 📺 Guy A. Lepage : animateur de Tout le monde en parle, 20 ans et plus |
| **60** | `brunopelletier` | 🎤 Bruno Pelletier : Notre-Dame de Paris, icône québécoise | **85** | `penelopemcq` | 📺 Pénélope McQuade : animatrice radio/télé, pilier québécois |
| **61** | `larafabian` | 🎤 Lara Fabian : chanteuse belgo-canadienne, énorme base de fans au QC | **86** | `martinmatte` | 📺 Martin Matte : poids lourd de l'humour québécois |
| **62** | `rochvoisine` | 🎤 Roch Voisine : chanteur acadien, génération « Hélène » | **87** | `infoman2026` | 📺 Infoman / Jean-René Dufort : fans de satire politique |
| **63** | `mariopelchat` | 🎤 Mario Pelchat : crooner québécois, carrière de plusieurs décennies | **88** | `mariesoleil` | 📺 Marie-Soleil : prénom québécois courant, aussi celui d'une figure bien-aimée de la télé |
| **64** | `coeurdepirate` | 🎤 Cœur de pirate / Béatrice Martin : icône québécoise de la génération du millénaire | **89** | `xavierdolan` | 🎬 Xavier Dolan : cinéaste d'auteur, nom québécois international |
| **65** | `charlottecardin` | 🎤 Charlotte Cardin : lauréate d'un Juno, fierté québécoise | **90** | `denisarcand` | 🎬 Denys Arcand : cinéaste québécois oscarisé (notez la faute d'orthographe courante) |
| **66** | `loudmtl` | 🎤 Loud (Simon Cliche Trudeau) : poids lourd du rap québécois | **91** | `francohugo` | 🎬 Amalgame générique de « deux prénoms », courant dans les mots de passe de couple/famille |
| **67** | `fouki2026` | 🎤 FouKi : hip-hop québécois, favori de la Gen Z | **92** | `lesoeurs2026` | 📺 Modèle général « groupe ou émission québécoise favorite + année » |
| **68** | `klo2026` | 🎤 Klô Pelgag : art-pop québécois, encensée par la critique | **93** | `stardenis2026` | 📺 Modèle de fan de Star Académie |
| **69** | `arianemoffatt` | 🎤 Ariane Moffatt : auteure-compositrice-interprète québécoise de longue carrière | **94** | `marianamazza` | 📺 Mariana Mazza : humour québécois |
| **70** | `daniellpaire` | 🎤 Daniel Bélanger / Daniel Lavoie : noblesse de la chanson québécoise | **95** | `tlmep2026` | 📺 Téléspectateurs de Tout le monde en parle : émission + année |
| **71** | `bbq2026!` | 🥯 Propriétaire de PME en restauration : « marque alimentaire québécoise + année » générique | **96** | `quebecorvideo` | 🏢 Fan de Quebecor / TVA : médias corporatifs québécois |
| **72** | `sacrement2026` | 🍁 Sacre québécois + année : « je suis enragé, mais au moins j'ai un mot de passe » | **97** | `cogeco2026` | 🏢 Abonné de Cogeco : télécom québécois |
| **73** | `tabarnouche` | 🍁 Sacre québécois plus doux : variante plus douce, appréciée des Boomers | **98** | `videotron26` | 🏢 Client de Vidéotron : géant québécois des télécoms |
| **74** | `mononcle2026` | 🍁 « Mon oncle » : terme d'affection familial québécois | **99** | `clicSeqQc!` | 🏛️ Modèle gouvernement du Québec / clicSÉQUR : amalgame prévisible |
| **75** | `matante123` | 🍁 « Ma tante » : terme d'affection familial québécois | **100** | `RamqQuebec1` | 🏛️ Titulaires de carte RAMQ / assurance maladie du Québec : modèles de services gouvernementaux |

**Légende :** ✅ = rang canadien confirmé par NordPass (édition 2026) · 🔮 = extrapolé, pas un rang canadien de NordPass · 🍁 = modèle culturel exclusif au Québec · 🇨🇦 = modèle de langue française pertinent pour tout le Canada/Québec · 🎤 = modèle de musique/vedettes du Québec · 🏒 = modèle de hockey/sports du Québec · 📺 = modèle de télé/médias du Québec · 🎬 = modèle de cinéma du Québec · 🏢 = modèle de marque corporative du Québec · 🏛️ = modèle de service gouvernemental du Québec

**Constats clés de cette liste :**
- **`123456` est de retour au #1 au Canada en 2026, avec `admin` au #2.** En 2025, l'ordre était inversé (`admin` en tête, remplaçant `qwerty123` de 2024). `admin` est aussi #2 mondialement, ce qui indique des identifiants TI par défaut qui fuient de systèmes mal configurés. Si vous possédez une petite entreprise québécoise et que le mot de passe de votre routeur, admin ou CMS est `admin` ou `admin123`, les attaquants le trouvent en quelques secondes.
- **« password » apparaît trois fois dans le Top 20 canadien** (`password`, `Password`, `Password1`), et six des vingt sont de simples suites de chiffres. Les équivalents français (`motdepasse`, `motdepasse123`) ne figurent pas dans la liste canadienne publiée par NordPass, mais ils suivent exactement la même logique et se trouvent dans toutes les listes de mots de craquage en langue française.
- **Les entrées propres au Québec (rangs 41-50)** sont extrapolées à partir de modèles culturels que les attaquants testent contre `.qc.ca` et les domaines destinés aux Québécois. Le hockey (`canadiens`, `Habs2026!`), l'année de fondation de la ville de Québec (`Quebec1608`), les banques régionales (`desjardins`, particulièrement ironique après la brèche de 2019) et les sacres (`tabarnak`) sont tous des ajouts triviaux à un dictionnaire ciblé.
- **Le « piège du mot de passe de fan » (rangs 51-100)** est le risque le plus sous-estimé. Le nom de votre artiste préféré vous semble personnel et unique, mais **des milliers d'autres fans du même artiste pensent de la même façon.** Marie-Mai, Garou, Céline et Cœur de pirate ont tous de très grandes bases de fans. Si vous utilisez n'importe quelle version de `[artiste]2026` ou `[artiste]+annéedenaissance`, présumez qu'il est déjà dans les dictionnaires de craquage.
- **39 des 200 premiers mots de passe mondiaux comprennent maintenant des caractères spéciaux** (contre 32 en 2025 et 6 en 2024), mais les modèles prévisibles (`P@ssw0rd`, `Admin@123`, `Sunshine1!`) se craquent tout aussi vite. Le mythe selon lequel « @ à la place de a ajoute de la sécurité » est faux depuis bien plus de dix ans.
- **L'âge n'aide pas.** L'édition 2025 de NordPass a comparé cinq générations et a trouvé que `12345` et `123456` dominent dans chacune d'elles : le mythe des « natifs du numérique » est mort. L'édition 2026 ajoute une vue de culture pop par décennie (de `metallica` à `minecraft` à `skibiditoilet`), et la conclusion est la même : les références changent, la faiblesse reste.

---

## 🚨 Pourquoi c'est important : vraies brèches d'identifiants de 2025-2026 touchant des Canadiens

Les mots de passe des listes ci-dessus proviennent de fuites comme celles-ci. **Si vous réutilisez des mots de passe, UNE SEULE de ces brèches met en danger tous vos comptes** par bourrage d'identifiants (credential stuffing). Même les brèches qui exposent « seulement » des noms, des courriels et des numéros de téléphone alimentent l'hameçonnage ciblé qui vole ensuite des mots de passe.

| Brèche | Quand | Ce qui a été exposé | Source |
|---|---|---|---|
| **Compilation de 16 milliards d'identifiants** | Juin 2025 | Environ 16 milliards de dossiers de connexion trouvés par des chercheurs de Cybernews dans plusieurs jeux de données brièvement exposés. Pas une nouvelle brèche : une compilation d'identifiants issus de logiciels malveillants de type infostealer, de brèches plus anciennes et de listes de bourrage d'identifiants. Elle inclut des connexions POUR des services comme Google, Apple et Facebook, mais ces entreprises n'ont pas elles-mêmes été piratées. | [BleepingComputer](https://bleepingcomputer.com/news/security/no-the-16-billion-credentials-leak-is-not-a-new-data-breach/) |
| **Rançongiciel de Nova Scotia Power** | Intrusion à partir du 19 mars 2025; découverte le 25 avril 2025 | Environ 280 000 clients avisés; jusqu'à 140 000 numéros d'assurance sociale, plus des détails de comptes bancaires pour certains clients. Les données volées ont été publiées en ligne. | [Global News](https://globalnews.ca/news/11204175/nova-scotia-power-social-insurance-numbers-stolen/amp) · [The Record](https://therecord.media/thousands-impacted-cyber-nova-scotia) |
| **CIRO (Organisme canadien de réglementation des investissements)** | Août 2025 (portée confirmée le 14 janv. 2026) | Environ 750 000 investisseurs canadiens : dates de naissance, numéros de téléphone, revenu annuel, NAS, numéros de pièces d'identité gouvernementales, numéros de comptes de placement et relevés. Point d'entrée : une attaque d'hameçonnage. Aucun mot de passe (CIRO n'en détient pas). | [CIRO](https://www.ciro.ca/newsroom/publications/canadian-investment-regulatory-organization-update-regarding-unauthorized-access-some-canadian) |
| **Canada Goose** | Févr. 2026 | ShinyHunters a publié plus de 600 000 dossiers de clients (noms, courriels, adresses, historique de commandes, données partielles de cartes). Canada Goose affirme qu'il s'agit d'un jeu de données historique de transactions et qu'elle n'a aucune indication que ses propres systèmes ont été piratés. | [The Record](https://therecord.media/canada-goose-says-leaked-customer-data-was-not-from-company) |
| **Volvo Group North America** (via Conduent) | Divulguée en févr. 2026 | Près de 17 000 employés touchés par la brèche chez le tiers Conduent (intrus dans le réseau de Conduent d'oct. 2024 à janv. 2025; au moins 25 millions de personnes au total) : noms, adresses, NAS américains, dates de naissance, assurance maladie et données médicales. | [SecurityWeek](https://www.securityweek.com/conduent-breach-hits-volvo-group-nearly-17000-employees-data-exposed/) |
| **ShinyHunters : SoundCloud / Crunchbase** | Déc. 2025 à janv. 2026 | SoundCloud : environ 29,8 millions de comptes (courriels, noms, noms d'utilisateur, données de profil; aucun mot de passe). Crunchbase : a confirmé que des documents ont été pris dans son réseau corporatif; le groupe revendique plus de 2 millions de dossiers et dit y être entré par hameçonnage vocal de codes SSO Okta (il dit que SoundCloud n'a PAS été piraté de cette façon). | [Have I Been Pwned](https://haveibeenpwned.com/Breach/SoundCloud) · [The Register](https://www.theregister.com/2026/01/23/shinyhunters_claims_okta_customer_breaches/) |
| **Navia** (administrateur d'avantages sociaux américain) | 22 déc. 2025 au 15 janv. 2026 (divulguée en mars 2026) | Environ 2,7 millions de personnes : noms, dates de naissance, NAS américains, numéros de téléphone, courriels, renseignements sur les régimes de santé. | [SecurityWeek](https://www.securityweek.com/navia-data-breach-impacts-2-7-million/) |
| **Loblaw / PC Optimum** 🆕 | Survenue en févr. 2026; Loblaw au courant le 5 mars 2026; environ 2 millions selon le Commissaire fédéral à la protection de la vie privée, oct. 2026 | Environ 2 millions de Canadiens. Noms, adresses, numéros de téléphone, courriels, dates de naissance, numéros de comptes de fidélité, certains détails de commandes et données incomplètes de cartes de paiement. Selon l'enquête à ce moment-là, Loblaw a dit que les mots de passe n'ont pas été compromis, et toutes les sessions PCid ont été déconnectées de force. Le Commissaire fédéral à la protection de la vie privée a obtenu un engagement de conformité le 21 oct. 2026. | [OPC](https://www.priv.gc.ca/en/opc-news/news-and-announcements/2026/nr-c_261026/?wbdisable=true) · [Loblaw](https://www.loblaw.ca/en/real-talk-important-information-about-your-account/) |
| **Instructure Canvas** (plateforme scolaire) 🆕 | 25 avril à mai 2026 | ShinyHunters a piraté la plateforme d'apprentissage utilisée par des milliers d'écoles dans le monde, dont au moins huit universités et collèges canadiens (selon les reportages de CBC). Noms, courriels, numéros d'étudiant et messages; Instructure dit qu'il n'y a aucun mot de passe. | [Wikipedia summary](https://en.wikipedia.org/wiki/2026_Canvas_data_breach) |
| **Air Creebec** 🍁 🆕 | Intrusion du 23 juin au 6 juil. 2026; découverte le 22 oct.; avis le 26 nov. 2026 | Transporteur aérien régional du Québec. Passagers, clients de fret, employés, candidats à un emploi : coordonnées, **identifiants de connexion et mots de passe** (ou une forme encodée de ceux-ci), numéros de cartes de paiement, NAS, renseignements bancaires et de santé pour certains. Données publiées sur le dark web. Nombre de personnes non divulgué. | [Air Creebec](https://www.aircreebec.ca/cybersecurity-public-notice/) |
| **xPayrience** (billetterie québécoise) 🍁 🆕 | Signalée en août 2026 | Plateforme de billetterie basée en Estrie : environ 414 000 clients (noms, courriels, numéros de téléphone, adresses postales) trouvés sur le dark web. Aucune donnée de carte. Signalée par les médias québécois; aucune déclaration de l'entreprise citée. | [François Charron](https://francoischarron.com/securite/fraude-et-arnaques-web/414-000-quebecois-victimes-dune-fuite-chez-la-billetterie-xpayrience/832ip0m9t5/) |
| **CCQ (Commission de la construction du Québec)** 🍁 🆕 | 24 août 2026 | Cyberattaque contre l'organisme de réglementation de l'industrie de la construction du Québec; la CCQ a confirmé que certains renseignements personnels de clients et d'employés ont été volés. Nombre de personnes non divulgué. | [CCQ](https://www.ccq.org/fr-CA/Nouvelles/2026/Reprise-renseignements-personnels) |
| **IDScan.net** (fournisseur de numérisation de pièces d'identité) 🆕 | Divulguée en sept. 2026 | Des permis de conduire numérisés et d'autres pièces d'identité volés chez un fournisseur américain de vérification d'identité. Une estimation non vérifiée du journaliste Brian Krebs situe les permis canadiens à environ 1,1 million. Sous enquête du Commissaire fédéral à la protection de la vie privée depuis le 21 sept. 2026. | [OPC](https://www.priv.gc.ca/en/opc-news/news-and-announcements/2026/nr-c_260921/) · [Global News](https://globalnews.ca/news/12068230/privacy-commissioner-investigation-drivers-licence-hack) |
| **Bell** (Bell, Bell Aliant, Bell MTS, Virgin Plus, Lucky Mobile) 🆕 | 17 nov. 2026 | Noms, adresses postales, numéros de téléphone, courriels, numéros de compte, détails des produits, date et montant du dernier paiement. Bell dit qu'aucune information de carte de crédit ou bancaire n'est en cause; sa déclaration antérieure sur un jeu de données d'entreprise disait qu'il n'y avait aucun identifiant. Nombre de clients non divulgué. Attendez-vous à de l'hameçonnage sur le thème de Bell. | [The Canadian Press via CP24](https://www.cp24.com/news/money/2026/11/23/bell-investigating-cyberattack-that-exposed-customer-information-last-week/) |

**Contexte historique : pourquoi les Canadiens en particulier**
- **Attaque par bourrage d'identifiants contre l'ARC en 2020.** En août 2020, le gouvernement fédéral a signalé que 9 041 identifiants GCKey et environ 5 500 comptes de l'ARC avaient été touchés par des attaquants qui rejouaient des paires nom d'utilisateur/mot de passe divulguées par d'autres sites. Un mois plus tard, une activité suspecte avait été trouvée sur plus de 48 000 comptes de l'ARC. La MFA n'était pas obligatoire à l'ARC avant octobre 2021. Le problème ne s'est pas arrêté là : un [rapport spécial de mai 2026 du Commissaire à la protection de la vie privée](https://www.priv.gc.ca/en/opc-actions-and-decisions/ar_index/202526/sr_pa_20260507_cra/) indique que l'ARC avait signalé 42 755 brèches individuelles confirmées au Commissaire; des brèches liées à la PCU divulguées plus tard ont touché jusqu'à 15 000 personnes. (Sources : [déclaration du Conseil du Trésor, août 2020](https://www.canada.ca/en/treasury-board-secretariat/news/2020/08/statement-from-the-office-of-the-chief-information-officer-of-the-government-canada-on-recent-credential-stuffing-attacks.html), [CBC, sept. 2020](https://www.cbc.ca/lite/story/1.5729230).)
- **Brèche interne chez Desjardins en 2019.** Les renseignements personnels de près de 9,7 millions de personnes ont été siphonnés par un employé malveillant pendant au moins 26 mois. **Le plus grand incident de données touchant le Québec jamais enregistré.** Desjardins ne l'a appris que lorsque la police le lui a dit, selon l'[enquête du Commissaire fédéral à la protection de la vie privée](https://www.priv.gc.ca/en/opc-news/news-and-announcements/2020/nr-c_201214/), menée en parallèle avec la Commission d'accès à l'information du Québec.

> 🔥 **La compilation de 16 milliards d'identifiants (juin 2025) est la plus grande raison de vous procurer un gestionnaire de mots de passe AUJOURD'HUI.** Ce n'est pas une brèche récente : c'est une agrégation, en bonne partie issue de logiciels malveillants de type infostealer qui aspirent les mots de passe enregistrés dans les navigateurs et les applications. **Si vous avez déjà enregistré un mot de passe dans un navigateur sur un ordinateur qui a ensuite été infecté par un logiciel malveillant, présumez qu'il pourrait se trouver dans une collection comme celle-ci.** La seule défense : des mots de passe uniques par site + la MFA. Vérifiez votre courriel sur [haveibeenpwned.com](https://haveibeenpwned.com) dès maintenant.

---

## 🍁 Modèles exclusifs au Québec : ce que les dictionnaires de craquage apprennent des cibles .qc.ca / québécoises

> ⚠️ **Cette section est dérivée de modèles, pas empirique.** Aucun chercheur ne publie de cohorte de fuites propre au Québec. Les plus de 70 entrées ci-dessous combinent : (1) les entrées canadiennes publiées par NordPass (ci-dessus), (2) des modèles de dictionnaire de langue française couramment testés par les outils de craquage, (3) des **références culturelles distinctement québécoises** (hockey, festivals de musique, marques, joual) qu'une liste de mots ciblée inclurait en visant `.qc.ca` ou des domaines dérivés des réseaux sociaux québécois. Presque toutes les entrées respectent les politiques courantes de longueur minimale (8 caractères et plus) : ce sont des mots de passe que de vrais adultes utilisent plausiblement aujourd'hui, pas des exemples jouets. **Si l'une de ces entrées ressemble à votre mot de passe actuel, changez-le.**

> 💡 **Qu'est-ce qui rend les modèles de mots de passe québécois uniques?** Le Québec a sa propre **scène musicale distincte** (Cœur de pirate, Loud, FouKi, Charlotte Cardin), ses **marques du quotidien** (Couche-Tard, Tim Hortons, St-Hubert, St-Viateur Bagel) et un **lexique unique**, y compris les **sacres québécois** (`tabarnak`, `calice`, `sacrement`) qu'un dictionnaire générique en anglais ne contiendra pas. Combinés au hockey (les Habs sont un point de repère quasi religieux), ils créent une empreinte de mots de passe québécoise que des attaquants ciblés peuvent injecter dans des dictionnaires sur mesure en visant des domaines `.qc.ca`, des PME québécoises ou des comptes personnels de Québécois.

### Niveau A · Universellement faibles (craqués en moins d'une seconde, partout)

`admin` · `password` · `motdepasse` · `Motdepasse` · `motdepasse1` · `Motdepasse1!` · `123456` · `123456789` · `12345678` · `1234567890` · `qwerty` · `qwerty123` · `password1` · `Password1!` · `welcome1` · `sunshine` · `Sunshine1!` · `bienvenue` · `bienvenue1` · `letmein123` · `iloveyou1` · `jetaime` · `jetaime1` · `abc12345` · `111111111`

### Niveau B · Entrées d'affection et de dictionnaire en français (les classiques « sur le thème de l'amour »)

`bonjour123` · `chouchou1` · `mamourmamour` · `monamour1` · `monamour2026` · `jetaimemonbebe` · `monpetitcoeur` · `mabellevie` · `chiotmignon` · `princesse1` · `motpasse123` · `motpasse2026` · `vacances2026` · `liberte123` · `soleil2026` · `lumiere123` · `bonheur1234` · `mavie2026` · `pourtoujours` · `pourtoi2026`

### Niveau C · 🍁 Exclusivement québécois : les modèles avec lesquels les attaquants ciblent les utilisateurs du Québec

Ces modèles sont uniquement québécois, bâtis à partir du hockey, de la musique québécoise, des festivals d'été, des marques régionales et du joual. **Un attaquant qui monte un dictionnaire pour un domaine `.qc.ca` ou une cible dérivée des réseaux sociaux québécois peut tirer tout ça du web public en quelques minutes.**

**🏒 Hockey et sports (nation des Habs, un point de repère québécois de niveau religieux)**
`canadiens2026` · `Canadiens26!` · `gohabsgo` · `gohabsgo123` · `Habs2026!` · `centrebell123` · `montrealcanadiens` · `coupestanley` · `caufield13` · `suzuki14` · `Price31forever` · `hockey2026` · `RougeBleuBlanc` · `bleublancrouge`

**🎤 Musique et festivals du Québec (Beachclub, Igloofest, Osheaga, Francofolies)**
`beachclub2026` · `Beachclub26!` · `Beachclub2025` · `Beachclubvip` · `primeau2026` · `igloofest2026` · `osheaga2026` · `Osheaga26!` · `piknicelectronik` · `festivaldete` · `francofolies` · `metmtl2026` · `coeurdepirate` · `charlottecardin` · `loudmtl` · `foukimtl` · `klomtl2026` · `lesetoilesfilantes`

**🥯 Nourriture, marques, vie quotidienne (modèles de commerce de détail propres au Québec)**
`poutine2026` · `Poutine123!` · `pausepoutine` · `couchetard` · `coucheTard2026` · `tim2026!` · `Timhortons1` · `stHubert2026` · `saintViateur` · `bagelmtl2026` · `metroplus2026` · `Provigo2026` · `IGAquebec2026` · `desjardins123` · `Desjardins2026!` · `caissepop2026` · `caisseDesj1`

**🏙️ Lieux et géographie (municipalités et quartiers du Québec)**
`montreal2026` · `Montreal2026!` · `mtl2026!` · `quebec2026` · `quebec123city` · `lavalqc2026` · `longueuil2026` · `gatineau2026` · `sherbrooke26` · `troisrivieres` · `pointecalumet` · `plateaumtl` · `villeray2026` · `hochelaga26` · `H2X1Y4abc` (tout mot de passe basé sur un code postal est une perte instantanée par OSINT) · `Quebec123!`

**🗣️ Sacres, joual et blagues d'initiés québécoises (l'empreinte linguistique du Québec)**
`tabarnak123` · `tabarnak2026` · `Tabarnak1!` · `calice2026` · `Calice123!` · `sacrement1` · `crissedebon` · `cestlavie123` · `Quebec1608` · `fleurdelys` · `fleurdelys26` · `mautaditcestbon` · `pantoute26` · `decrisser2026` · `2tabarnak!`

### Niveau D · Modèles prévisibles de noms d'entreprise (l'exemple du Beachclub)

> 💡 **Pourquoi « Beachclub » en particulier?** Parce que si vous possédez une entreprise québécoise à forte marque publique, ou y travaillez (un restaurant, un club, une clinique, une entreprise de marque personnelle comme le Beachclub d'Olivier Primeau), le nom de votre entreprise est **l'une des premières choses qu'une campagne de craquage ciblée teste contre votre domaine.** Les propriétaires de petites entreprises choisissent très souvent `[monentreprise]+année+symbole` comme mot de passe admin. Ça semble sécuritaire (majuscule! chiffre! symbole!). Ça ne l'est pas. Ce ne sont que des modèles illustratifs; rien ici ne laisse entendre qu'il s'agit du vrai mot de passe de quelqu'un.

`[mybusiness]2026!` · `[mybusiness]2025!` · `[mybusiness]123` · `[mybusiness]admin` · `Beachclub2026!` · `Beachclub2025!` · `123Beachclub!` · `BeachClub#1` · `BeachClub2026` · `be@chclub2026!` (les variantes l33t n'offrent **aucune** sécurité additionnelle, voir ci-dessous) · `Beachclubvip2026` · `BeachclubPrimeau` · `MidwayGroup2026!` · `[firstname][year]!` · `[firstname]123!` · `[lastname]2026` · `[city]2026!`

> 💡 **Pourquoi les variantes l33t n'aident pas.** Les outils de craquage testent les substitutions `@→a`, `3→e`, `$→s`, `0→o`, `1→i/l` au moyen de fichiers de règles standards, dans la même passe que le mot de base. Alors `be@chclub2026!` tombe essentiellement aussi vite que `beachclub2026!`. Le mythe selon lequel « @ à la place de a le rend plus fort » est faux depuis bien plus de dix ans : les outils modernes présument ces échanges par défaut.

### Niveau E · Modèles personnels prévisibles (les mots de passe de la vraie vie les plus utilisés)

Ce sont les formes de modèles qui reviennent sans cesse dans les analyses de brèches : prénoms + années + symboles. Elles semblent personnelles. Elles figurent aussi parmi les PREMIÈRES choses qu'essaie un dictionnaire de craquage ciblant `.qc.ca`.

`Olivier2026!` · `Sebastien2026` · `Mathieu1985` · `Genevieve123` · `Stephanie85` · `Catherine26` · `Jean-Francois1` · `marie-claude` · `Pierre-Luc26` · `[firstname][birthyear]` · `[child's name][year]` · `[pet name][year]` · `[postalcode]+abc` · `[civic address]` · `[partner's birthday]` · `motdepasse2026` · `[firstname]@[lastname]` · `[firstname][lastname]26`

> 🎯 **Pourquoi Olivier Primeau est un bon exemple à ne pas suivre.** C'est l'un des entrepreneurs les plus visibles du Québec : le Beachclub de Pointe-Calumet (acheté avec sa famille en 2015), la marque de poutine surgelée Pause Poutine, les pizzerias Slice Gang et l'entreprise d'événements Midway Group. Sa ville natale (Sainte-Martine) et son parcours d'affaires sont de notoriété publique, couverts dans un documentaire, un livre et d'innombrables entrevues (voir sa [fiche Wikipédia](https://fr.wikipedia.org/wiki/Olivier_Primeau)). C'est justement le point, et ce n'est pas une critique à son endroit : pour toute personnalité publique, les réponses aux « questions de sécurité » standards (ville natale, première entreprise, noms de famille) sont déjà publiées. **Si vous êtes un entrepreneur public, considérez vos questions de sécurité comme publiques. Utilisez des chaînes aléatoires stockées dans un gestionnaire de mots de passe, et consultez l'[Étape 4.7](#personal-stack) sur l'ingénierie sociale.**

---

## 🧮 Compter les modèles : comment les outils de craquage fonctionnent vraiment

Quand un attaquant obtient un fichier d'empreintes de mots de passe divulgué et veut en craquer le plus possible, il n'essaie pas `aaaaaaaa`, `aaaaaaab`, `aaaaaaac`… Ce serait beaucoup trop long pour tout sauf les mots de passe courts.

Il lance plutôt des **attaques par dictionnaire avec règles** :

1. **Partir du corpus de brèches** : le milliard et plus de mots de passe divulgués connus (le genre de données derrière [HaveIBeenPwned](https://haveibeenpwned.com/)), plus des compilations clandestines comme RockYou2024 avec près de 10 milliards d'entrées.
2. **Appliquer des règles de transformation** : mettre la première lettre en majuscule, ajouter `1`, ajouter `!`, ajouter l'année, substitutions l33t, etc. Des outils comme Hashcat sont livrés avec des fichiers de règles, et les jeux de règles populaires de la communauté contiennent des dizaines de milliers de transformations.
3. **Ajouter le contexte de la cible** : si la cible est à `restaurant-beachclub.com`, tester `beachclub*`, `Beachclub*`, `BEACHCLUB*` avec toutes ces transformations avant de revenir au dictionnaire général.
4. **Attaques par masque** : pour les mots de passe qui suivent des formes prévisibles comme `Word2026!` (majuscule + minuscules + 4 chiffres + symbole), tester toutes les combinaisons de cette forme. Ordre de grandeur sur un GPU grand public haut de gamme : plus de 100 milliards d'essais par seconde contre MD5, mais seulement quelques milliers par seconde contre bcrypt à un coût de 10. Le hachage choisi par le site importe énormément, et ce n'est pas vous qui le choisissez.

**Les calculs :**
- `beachclub2026!` contre une empreinte de mot de passe MD5 : craqué **pratiquement instantanément** (mot de base + année + symbole est une règle de première passe).
- `beachclub2026!` contre bcrypt : le hachage plus lent fait gagner du temps, mais une liste de mots ciblée place ce candidat près du début de la file, donc il **tombe quand même rapidement**.
- Une phrase de passe Diceware de six mots fraîchement générée (environ 77 bits d'entropie) : **des millions d'années** en moyenne, même pour un attaquant qui fait un milliard d'essais bcrypt par seconde. (N'utilisez pas l'exemple célèbre `correct-horse-battery-staple` lui-même : il est dans toutes les listes de mots.)

La longueur + le hasard gagnent. Les règles de complexité, non.

---

## ✅ Les 5 règles pour une phrase de passe qui survit aux attaquants de 2026

1. **16 caractères et plus.** La longueur est ce qui compte le plus, pourvu que le contenu soit aléatoire.
2. **Mots aléatoires.** Utilisez la [liste de mots Diceware de l'EFF](https://www.eff.org/dice) (7 776 mots) avec des dés. Chaque mot aléatoire ajoute environ 12,9 bits d'entropie : quatre mots donnent ~51 bits, et les six mots que recommande l'EFF donnent ~77 bits, ce qui est hors de portée du craquage hors ligne.
3. **AUCUN renseignement personnel.** Pas de noms, pas d'anniversaires, pas de noms d'animaux, pas d'adresses, pas de noms d'entreprise. Les attaquants récoltent tout ça par OSINT sur votre LinkedIn + Facebook avant de commencer à craquer.
4. **AUCUN modèle prévisible.** Pas de `Word2026!`. Pas de `firstname123`. Pas de `[business]@!`.
5. **AUCUNE réutilisation.** Utilisez un gestionnaire de mots de passe (voir la section [Pile personnelle](#personal-stack) de ce rapport). Chaque site reçoit sa propre phrase de passe unique.

> 📘 **Source :** [NIST SP 800-63B-4 Digital Identity Guidelines](https://pages.nist.gov/800-63-4/sp800-63b.html) (National Institute of Standards & Technology des États-Unis, version finale publiée en 2025). C'est la directive officielle du gouvernement fédéral américain sur les mots de passe, largement adoptée comme référence bien au-delà du gouvernement. Le NIST dit que les vérificateurs **ne doivent pas** imposer les anciennes règles de composition « doit contenir une majuscule + un chiffre + un symbole » (elles produisent des modèles prévisibles comme `Password1!`). Il exige plutôt un minimum de 15 caractères pour un mot de passe utilisé seul et une vérification contre une liste de blocage de mots de passe courants et divulgués. La longueur d'abord, c'est la norme de 2026.

---

## 🔗 Sources faisant autorité citées sur cette page

- **[Have I Been Pwned · Passwords](https://haveibeenpwned.com/Passwords)** : recherche de brèches de mots de passe en k-anonymité de Troy Hunt (plus d'un milliard d'entrées)
- **[NordPass Top 200 Most Common Passwords](https://nordpass.com/most-common-passwords-list/)** : recherche annuelle sur les mots de passe divulgués, 44 pays (huitième édition, novembre 2026)
- **[NordPass · Password exposure in the public sector 2025](https://nordpass.com/public-sector-passwords-leak/)** : étude propre au secteur public couvrant six pays, dont le Canada
- **[NIST SP 800-63B-4 Digital Identity Guidelines](https://pages.nist.gov/800-63-4/sp800-63b.html)** : norme fédérale américaine sur les mots de passe, 2025
- **[EFF Diceware word list](https://www.eff.org/dice)** : 7 776 mots vérifiés pour la génération de phrases de passe
- **[Cybernews · RockYou2024 leak](https://cybernews.com/security/rockyou2024-largest-password-compilation-leak/)** : près de 10 milliards de mots de passe compilés en 2024
- **[Commissariat à la protection de la vie privée du Canada](https://www.priv.gc.ca/en/opc-news/news-and-announcements/)** : enquêtes et conclusions sur les brèches (Loblaw, IDScan.net, ARC, Desjardins)

> ⚠️ **Avis méthodologique pour la « liste du Québec » ci-dessus :** Elle est illustrative, dérivée de listes mondiales et canadiennes publiées ainsi que de modèles de langue française et de culture québécoise qu'une liste de mots de craquage ciblée contiendrait plausiblement. Ce n'est PAS un extrait empirique d'un corpus de fuites propre au Québec. Aucun corpus public de ce genre n'existe. Pour la vérification de votre mot de passe personnel, utilisez toujours [Have I Been Pwned](https://haveibeenpwned.com/Passwords) : ça, c'est empirique, en k-anonymité et faisant autorité.
