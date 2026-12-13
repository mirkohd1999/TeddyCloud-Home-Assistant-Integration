<!-- source-sha256: c79fd779113236affd11ff5add07c6698944832d840e54b2c079a46cf8866e1f; generator-sha256: f09f1186c228b86dce177b41a9cb5f90b277ebb0c4857002a32fbdca4b55fe77 -->
<!-- readme-languages:start -->
[Deutsch](README.md) · [English](README.en.md) · [Français](README.fr.md) · [Español](README.es.md) · [Italiano](README.it.md) · [Nederlands](README.nl.md) · [Polski](README.pl.md) · [Português](README.pt.md) · [Čeština](README.cs.md) · [Dansk](README.da.md) · [Svenska](README.sv.md) · [Norsk](README.nb.md) · [Suomi](README.fi.md) · [Türkçe](README.tr.md)
<!-- readme-languages:end -->

> Machine translation. [Original German README](README.md).

<a name="-teddycloud-home-assistant-integration"></a>

# 🧸 TeddyCloud Home Assistant Intégration

**Votre Tonieboxen et votre TonieCollecte directe Home Assistant.**

Afficher l'état de lecture, les images de caractères et les temps d'exécution, gérer les limites de volume, et LED-Brightness et concevoir votre tableau de bord avec des cartes correspondantes.

[![Aktuelle Version](https://img.shields.io/github/v/release/mirkohd1999/TeddyCloud-Home-Assistant-Integration?label=Version)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
[![Lizenz: GPL-2.0-only](https://img.shields.io/badge/Lizenz-GPL--2.0--only-blue)](LICENSE)
[![Downloads gesamt](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/total?label=Downloads%20gesamt)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases)
[![Downloads aktuelle Version](https://img.shields.io/github/downloads/mirkohd1999/TeddyCloud-Home-Assistant-Integration/latest/total?label=Downloads%20aktuell)](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
![Sprachen](https://img.shields.io/badge/Sprachen-14-blue)

[![Open HACS Repository on My Home Assistant](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=mirkohd1999&repository=TeddyCloud-Home-Assistant-Integration&category=integration)

<a name="inhalt"></a>

## Contenu

- [Fonctions](#funktionen)
- [Installation](#installation)
- [Tableau de bord](#dashboard)
- [Lumière](#licht)
- [Auto-forme](#selbst-gestalten)
- [Tonie- Bibliothèque](#tonie-bibliothek)
- [MQTT et boutons d'oreille](#mqtt-und-ohrtasten)
- [Images et durée](#bilder-und-laufzeit)
- [Correction d'erreur](#fehlerbehebung)
- [Mises à jour et soutien](#updates-und-support)
- [Avis juridique / avertissement](#rechtliche-hinweise--disclaimer)

<a name="funktionen"></a>

## Fonctions

| Domaine | Possibilités |
| --- | --- |
| Tonieboxen | Automatiquement dépassé MQTT Reconnaître ou ajouter manuellement; Gérer plusieurs cases |
| Reproduction | Afficher le titre, l'image de la figure, l'état de lecture et l'heure d'exécution estimée |
| État hors ligne | Reconnaissez l'activité de boîte manquante et considérez les jeux radio actuels en fonction de leur temps de fonctionnement |
| Volume | Lire le volume actuel et définir les limites de l'enceinte et du casque |
| LED | Luminosité allumée, diminuée ou en place |
| Lumière | Allumer et réduire les feux dans le tableau de bord; facultatif TonieCouleur et capteur appliqué suivre |
| État | Afficher l'état de la station de recharge et les événements clés de l'oreille |
| Tableau de bord | Huit modèles, aperçu en direct et blocs de construction librement concevables |
| Bibliothèque | Tonies automatiquement collecter, rechercher, trier et gérer ensemble |
| Échantillons d'écoute | Démarrer et arrêter les échantillons d'écoute disponibles directement dans le tableau de bord |
| Langues | Affiche automatiquement les cartes du tableau de bord en 14 langues |

**Limites:** Jouer/Pause et le volume actuel de Toniebox ne peuvent pas être contrôlés à distance. Un pourcentage de batterie fiable et une position de lecture réelle ne sont pas disponibles. Les progrès indiqués sont estimés. Un état signalé de station de recharge ne confirme pas un processus de recharge actif. les limites de volume; et LED- Les réglages ne peuvent être faits que suivant *Vérification de la fraîcheur* des Toniebox devenir efficace.

## Installation

> **Note à: Home Assistant:** Depuis la version **2026.11** est: HACS comme [Marché (marché)](https://www.home-assistant.io/integrations/marketplace/) directement Home Assistant intégré. Vous le trouverez sous **Paramètres → Marché**. Jusqu'à la version 2026.10 incluse, les versions précédentes s'appliquent HACS- Instructions. Déjà fini HACS Les extensions installées sont automatiquement adoptées lors du changement. Les HACS- Bouton au-dessus fonctionne encore.

<a name="voraussetzungen"></a>

### Conditions

- Home Assistant Avec meubles [MQTTIntégration](https://www.home-assistant.io/integrations/mqtt/)
- Une [TeddyCloudServeur](https://github.com/toniebox-reverse-engineering/teddycloud), qui TonieboxDonnées sur MQTTLe courtier envoie
- [Marché](https://www.home-assistant.io/integrations/marketplace/) Départ Home Assistant 2026.11 ou [HACS](https://www.hacs.xyz/) pour les anciennes versions d'assistant à domicile pour l'installation recommandée
- Accès à Internet si des images, des runtimes et des échantillons d'écoute doivent être chargés à partir du catalogue en ligne

L'intégration utilise les MQTT- connexion de Home Assistant. supplémentaires MQTT-Les données d'accès ne sont pas requises. Elle sera comme **Intégration** installé, pas comme un add-on.

<a name="direkt-über-den-marktplatz-ab-home-assistant-202611"></a>

### Directement via le marché (off) Home Assistant 2026.11)

1. Ouverture **Paramètres → Marché** Ou l'utiliser pour l'utiliser. HACS- Bouton dessus.
2. Rechercher **TeddyCloud Home Assistant Intégration**Ouvrez le bouton et choisissez **Installation**.
3. Suivez le dialogue de configuration. Choisir **Recherche automatique** ou **Ajouter manuellement** et définir le nom et la couleur de la boîte. Si aucun dialogue de configuration n'apparaît, ouvrir **Paramètres → Appareils et services → Ajouter une intégration**. Décollage Home Assistant nouveau si nécessaire.

<a name="direkt-über-hacs-bis-home-assistant-202610"></a>

### Directement HACS (total) Home Assistant 2026.10)

1. Cliquez sur le **Ouvrir HACS Dépôt**- Bouton sur le dessus ou ouvert HACS et recherche **TeddyCloud Home Assistant Intégration**.
2. Ouvrez le hit et téléchargez la dernière version publiée.
3. **Décollage Home Assistant Nouveau.**
4. Ouverture **Paramètres → Appareils et services → Ajouter une intégration**.
5. Rechercher **TeddyCloud Home Assistant Intégration**.
6. Choisir **Recherche automatique** ou **Ajouter manuellement** et définir le nom et la couleur de la boîte.

Changer Toniebox pour la recherche automatique ou la mise en place d'une figure. Sans MQTTUne boîte silencieuse ne peut être détectée de façon fiable. Vous pouvez aussi saisir manuellement l'identifiant de la case.

<a name="alternative-benutzerdefiniertes-repository"></a>

### Alternative : dépôt personnalisé

Si l'intégration n'apparaît pas dans la recherche, ajoutez le dépôt manuellement.

**Arrêt Home Assistant 2026.11:** Ouverture **Paramètres → Marché → Ajout via un lien** (anglais: ajouter à partir du lien), donner ci-dessous mentionné GitHub- Adresse et confirme. Invitez-vous quand vous appelez GitHub- Compte. Sélectionnez le type si nécessaire **Intégration** Puis installez l'entrée.

**Jusqu'à Home Assistant 2026.10:**

1. Ouverture **HACS → . → Dépôts personnalisés**.
2. Saisissez cette adresse :

   ```text
   https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration
   ```

3. Choisissez le type **Intégration** Ajouter le dépôt.
4. Chercher dans HACS après **TeddyCloud Home Assistant Intégration** Téléchargez la dernière version publiée.
5. Décollage Home Assistant Renouveler et réaligner l'intégration **Paramètres → Appareils et services** une.

<a name="manuell-ohne-marktplatz-oder-hacs"></a>

### Manuellement sans marché, ou HACS

1. Charger le fonctionnaire [Paquet d'installation `teddycloud_homeassistant.zip`](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest/download/teddycloud_homeassistant.zip) A terre.
2. Déballez le contenu du paquet ZIP directement après `/config/custom_components/teddycloud_homeassistant/`. Créez le dossier si nécessaire. Le fichier `manifest.json` Doit être directement dans ce dossier.
3. Décollage Home Assistant Renouveler et intégrer l'intégration **Paramètres → Appareils et services** en outre.

<a name="dashboard"></a>

## Tableau de bord

L'intégration intègre automatiquement leur ressource de carte dans les tableaux de bord de stockage chaque fois que possible.

1. Ouvrir un tableau de bord et choisir **Modifier → Ajouter une carte**.
2. Choisir **TeddyCloud Home Assistant Intégration**.
3. Choisir Toniebox et soumission. Avec une seule boîte correspondante, elle est habituellement sélectionnée automatiquement.
4. Vérifiez l'aperçu et enregistrez la carte.

| Présentation | Contenu |
| --- | --- |
| **Tout** | Joueur et TonieboxParamètres |
| **Musique** | TonieImage et titre |
| **Compact** | Bande d'économie d'espace |
| **Grande image** | Image, titre et durée |
| **Carreaux** | Image, titre et statut comme tuiles |
| **État** | Playback, station de recharge, volume et boutons oreille |
| **Établissements** | limite de l ' orateur, limite du casque et LED |
| **Auto-forme** | Composants, commandes et largeurs propres |

<a name="einblicke"></a>

### Vues

| Musique | Auto-forme | Établissements |
| :---: | :---: | :---: |
| <img src="docs/images/dashboard-player.png" alt="Musikansicht mit Toniebox und Wiedergabestatus" width="280"> | <img src="docs/images/dashboard-custom.png" alt="Eigene Zusammenstellung mit Bild, Titel und Laufzeit" width="280"> | <img src="docs/images/dashboard-settings.png" alt="Lautsprecherlimit, Kopfhörerlimit und LED-Helligkeit" width="280"> |

Afficher le nom, la couleur de la boîte, l'affichage de l'image et un identifiant d'entité manuel peuvent être trouvés dans l'éditeur de carte sous **Autres paramètres (facultatif)**.

La carte du joueur TonieLes éditeurs de bibliothèques et de cartes suivent la langue du profil utilisateur de Home Assistant. L'aide est accordée en allemand, anglais, français, espagnol, italien, néerlandais, polonais, portugais, tchèque, danois, suédois, norvégien (Bokmål), finnois et turc. Une langue non soutenue utilise l'anglais. Les titres de jeux radiophoniques, les noms de personnages et même les noms de boîtes attribués ne sont pas traduits.

<a name="licht"></a>

## Lumière

1. Ouverture **Paramètres → Appareils et services → TeddyCloud Home Assistant Intégration → Configuration**.
2. Sélectionner sous **Lumière** Une ou plusieurs lampes d'aide à la maison existantes et les sauver.
3. Ouvrez votre tableau de bord et choisissez **Modifier → Ajouter une carte → TeddyCloud Lumière**.
4. Choisissez le associé Toniebox Dégage. La carte lumineuse séparée offre bouton marche/arrêt, contrôle de luminosité et l'interrupteur pour le TonieÉclairage automatique.

Le contrôle de la lumière est exclusivement sur cette carte. Les TonieboxLes cartes ne contiennent pas de contrôle de la lumière. Le variateur commande seulement les lampes avec fonction de luminosité; à 0% ils sont éteints.

L'automatique est éteinte au début. Les activer avec **Allumage automatique**; leur état est maintenu après redémarrage. Il utilise les capteurs existants **Tonie délivré** et **TonieCouleur**: Une figure superposée s'allume sur la lumière. Dès le retrait ou l'expiration du temps de jeu estimé, la lumière s'éteint. Cela s'applique aussi dès que la case est déclarée hors ligne; le délai normal hors ligne reste.

Les TonieLe capteur de couleur préfère un point clairement coloré de la figure. Les fonds d'image monocolore au bord de l'image sont masqués dans cette reconnaissance de couleur de lumière. Par exemple, Benjamin utilise une couleur de ses vêtements au lieu de représenter le gris comme une lampe blanche. La carte indique la couleur de la lumière utilisée et l'état automatique. En chiffres sans surfaces colorées, la couleur de la lumière peut encore être neutre.

Les TonieCapteur couleur et son attribut `rgb_color` fournir la même couleur améliorée que la lumière utilise également. Aucun autre capteur n'est requis. En cas de changement de couleur, la luminosité de la lampe est maintenue.

Sans une couleur de figure valide, la couleur de lumière précédente est maintenue. Les lampes sans fonction couleur peuvent toujours être allumées/arrêtées et, si elles sont prises en charge, diminuées. L'éclairage manuel fonctionne également lorsqu'il est déclaré hors ligne Toniebox. Commande avec arrêt automatique Tonie- Ne changez pas la lumière.

<a name="selbst-gestalten"></a>

## Auto-forme

Sélectionnez dans l'éditeur de cartes **Auto-forme**. Activer les blocs de construction souhaités et les trier avec **↑ / ↓**.

Image disponible/Toniebox, titre et nom de la boîte, état de lecture, station de recharge, runtime/progress, volume courant, limite de l'enceinte, limite du casque, LED-Brightness et boutons d'oreille.

Pour différentes largeurs:

1. Sélectionner sous **Arrangement** L'option **Carreaux**.
2. Inscrivez le nombre total de **Colonnes** 1, 2 ou 3.
3. Sélectionner pour chaque module actif **Colonne 1**, **2 colonnes** ou **Largeur totale**.
4. Vérifiez l'aperçu et enregistrez la carte.

Sur des écrans étroits, les carreaux sont automatiquement disposés entre eux.

<details>
<summary>Facultatif YAMLExemple</summary>

L'éditeur visuel crée la configuration automatiquement. Pour un dispositif manuel:

```yaml
type: custom:teddycloud-homeassistant-card
entity: media_player.meine_toniebox
mode: custom
layout: grid
columns: 2
sections:
  - artwork
  - title
  - playback
  - charger
  - led
section_widths:
  artwork: 2
  title: 1
  playback: 1
  charger: 1
  led: 2
```

Remplacer l'entité d'exemple par votre identifiant actuel sous **Paramètres → Appareils et services → Entités**. D'autres identifiants de module sont `progress`, `volume`, `speaker`, `headphone` et `ears`.

</details>

<a name="tonie-bibliothek"></a>

## Tonie- Bibliothèque

**Votre Tonies – collecté automatiquement et dégagé en un seul endroit.**

![Tonie-Bibliothek mit Figuren, Hörproben-Buttons und farbiger Markierung der zuletzt gehörten Figur](docs/images/tonie-bibliothek.png?v=3e78dd449471)

La bibliothèque est sa propre carte de tableau de bord. Stocké Tonies rester visible même si non Toniebox est allumé.

<a name="einrichten"></a>

### Mise en place

Un administrateur de tableau de bord s'ouvre **Modifier → Ajouter une carte**, choisissez **TeddyCloud Tonie- Bibliothèque** et gardez la carte.

Pour une carte manuelle:

```yaml
type: custom:teddycloud-tonie-library-card
```

<a name="sammeln-und-verwalten"></a>

### Collecte et gestion

- **Collecte automatique:** Une fois un nouvel ID audio d'un Toniebox Il sera reçu, le Tonie stocké.
- **Cacher les sons du système :** Les annonces de démarrage reconnues et les annonces système n'apparaissent pas dans la collection.
- **Tri :** Fréquents Tonies ci-dessus. Le nombre est basé sur de nouvelles détections ou listes.
- **Rechercher :** Le champ de recherche filtre la collection commune par titre.
- **Traitement:** Les administrateurs peuvent personnaliser le titre, l'exécution et l'image. Prise en charge des adresses d'images et JPG-, PNG- et WebP- Charge jusqu'à 2 Mo.
- **Ajouter manuellement :** Les administrateurs peuvent Tonies Ajoutez un identifiant audio.
- **Supprimer:** Les utilisateurs enregistrés peuvent supprimer les entrées après confirmation.

L'ID audio n'est pas affiché sur les tuiles. Les administrateurs les trouvent lors de l'édition sous **Détails techniques**. Lorsqu'il est ajouté manuellement, c'est un champ obligatoire.

<a name="hörproben-direkt-im-dashboard"></a>

### Écouter directement au tableau de bord

En Tonies Apparition avec échantillon d'oreille disponible **Test d'écoute** juste à côté des autres actions de la tuile. Au début, le bouton change **■ Arrêt**. Le test d'écoute est joué sur l'appareil où le tableau de bord est ouvert. Il n'y a pas de lecteur supplémentaire, barre de progression, le temps ou le menu de lecture. Lorsque vous démarrez un autre test d'écoute ou quittez le tableau de bord, la lecture actuelle se termine. Aucun site externe ne sera ouvert.

La seule source est la [catalogue tonies-json](https://github.com/toniebox-reverse-engineering/tonies-json). L'ID audio détermine l'échantillon d'écoute et donc la version de contenu et la langue. Sans un coup de catalogue clair et un lien d'échantillon d'écoute stocké, aucun bouton n'apparaît.

Les données du catalogue sont régulièrement mises à jour. Avec **Mise à jour des échantillons auditifs** La comparaison pour la collection existante peut en outre être lancée manuellement. L'intégration ne stocke que le lien vers l'échantillon d'écoute. Les fichiers audio ne sont ni téléchargés ni dans Home Assistant ou TeddyCloud stocké. Le navigateur charge l'échantillon directement via HTTPS lors de la lecture.

Des échantillons d'écoute sont disponibles pour les administrateurs et les utilisateurs connectés. Vous ne serez pas sur le Toniebox joué en arrière et ne change ni la fréquence ni le marquage de la dernière figure entendue.

<a name="häufigkeit-letzte-figur-und-doppelte-einträge"></a>

### Fréquence, dernière figure et entrées en double

Le plus souvent reconnu Tonies ci-dessus. Stockage temporaire MQTTLes messages n'augmentent pas le compteur.

Le dernier connu Tonie Chaque boîte reçoit un cadre dans la couleur définie de la boîte. Plusieurs boîtes utilisent la même Tonie Enfin, plusieurs anneaux de couleur sont affichés. Les sons système ne remplacent pas un chiffre réel.

Les ID audio que le catalogue attribue uniquement au même contenu sont présentés comme une carte. Les compteurs sont combinés et leurs propres données sont préférées. Les mêmes titres à eux seuls ne suffisent pas à réunir pour que les différents épisodes restent séparés.

<a name="bibliothek-sichern-und-wiederherstellen"></a>

### Enregistrer et restaurer la bibliothèque

Les administrateurs se trouvent au bas de la carte de la bibliothèque **Enregistrer et restaurer la bibliothèque**.

- **Télécharger la sécurité** Crée un fichier ZIP avec des caractères, des titres propres, des runtimes, des couleurs, des attributions d'ID audio confirmées, des compteurs et des images de caractères stockées. Les adresses d'images externes et les échantillons auditifs restent des liens; les fichiers audio ne sont pas stockés. Les ID de boîte et les états de lecture actuels ne sont pas transmis.
- **Importation de sûreté** Vérifiez le fichier et d'abord montrez le nombre d'entrées, d'images et de conflits nouveaux et existants. D'ici là, la bibliothèque ne sera pas changée.
- **Appliquer l'importation maintenant** Par défaut, il ajoute de nouvelles entrées et des informations manquantes. Les renseignements personnels existants sont conservés. Le remplacement doit être: **Les informations existantes remplacent explicitement la sauvegarde** être activé. Les compteurs de reconnaissance ne sont pas ajoutés lors d'importations répétées.

L'aperçu est valide pendant dix minutes et est lié à la session administrateur et à l'état vérifié de la bibliothèque. Pour des modifications provisoires, veuillez **Vérifiez encore** Vote. Un maximum de 32 Mo ZIP, 64 Mo de données déballées et 5 000 entrées sont prises en charge. Les images sauvegardées sont transférées dans la mémoire d'image privée lorsqu'elles sont importées. Le format ZIP est une sauvegarde de bibliothèque portable et complète la sauvegarde du système Home Assistant.

<a name="berechtigungen"></a>

### Évaluations

| Décision | Administrateurs | Usagers normaux enregistrés |
| --- | :---: | :---: |
| Voir et rechercher la collection | ✓ | ✓ |
| Jouer des échantillons d'écoute dans le tableau de bord | ✓ | ✓ |
| Tonies Supprimer | ✓ | ✓ |
| Tonies Ajouter manuellement | ✓ | — |
| Exporter et importer la bibliothèque | ✓ | — |
| Modifier le titre, l'exécution et les images | ✓ | — |

Tous les utilisateurs enregistrés voient la même collection commune. Les modifications s'appliquent à l'ensemble du système d'aide à domicile. les droits de traitement sont vérifiés du côté serveur ; les utilisateurs anonymes n'ont pas accès.

La collecte provient des données de reconnaissance reçues. Un historique d'utilisation complet de la Toniebox ne peut être lu ultérieurement. Vous pouvez configurer à nouveau les chiffres manquants ou les ajouter manuellement en tant qu'administrateur. L'information propre n'est pas écrasée par les données du catalogue.

<a name="mqtt-und-ohrtasten"></a>

## MQTT et boutons d'oreille

Les Toniebox communiquer leurs données sur: TeddyCloud et les MQTT- Courtier à Home Assistant. Les thèmes suivent ce schéma:

```text
<MQTT-Präfix>/box/<Box-ID>/<Feld>
```

Exemple : `teddyCloud/box/DEINE_BOX_ID/Playback`. Le préfixe est détecté lors de la recherche ou défini manuellement; la norme est: `teddyCloud`.

Pro Box fournit l'intégration d'un lecteur multimédia de lecture, les paramètres pour la limite de l'enceinte, la limite du casque et LED ainsi que des capteurs pour le volume de courant et les deux boutons d'oreille prêts. Nom et couleur peuvent être utilisés sous **Paramètres → Appareils et services → TeddyCloud Home Assistant Intégration → Configuration** changer.

| Bouton d'oreille | MQTTChamp |
| --- | --- |
| Grande oreille | `VolUp` |
| Petite oreille | `VolDown` |

Les capteurs de boutons d'oreille changent brièvement sur une actionnement détectée `pressed` et après une seconde `released`. Les messages conservés ne déclenchent pas une frappe. L'affichage n'utilise pas de compteurs ou d'horodatage. Les capteurs signalent l'opération sur la boîte; Leur volume actuel ne peut pas être contrôlé à distance.

<a name="bilder-und-laufzeit"></a>

## Images et durée

L'intégration recherche des images, des runtimes et des échantillons d'écoute dans l'ID audio [ToniesCatalogue](https://github.com/toniebox-reverse-engineering/tonies-json). Si une touche claire est manquante, une image de remplacement ou **Durée inconnue**. Les administrateurs peuvent compléter l'information dans la bibliothèque.

<a name="geschützte-bildspeicherung"></a>

### Stockage d'images protégé

Les images et les téléchargements de la bibliothèque sont sous `/config/.storage/teddycloud_homeassistant/images/` et ne sont pas publiques `/local/` fourni. L'intégration les fournit via un paramètre d'aide à domicile authentifié. Les cartes du tableau de bord utilisent des adresses d'image signées à courte durée de vie et les renouvellent automatiquement.

La recherche d'image pour MQTT et les indicateurs d'état fonctionnent avec un index de mémoire. Les accès au fichier s'exécutent dans l'exécuteur d'accueil pour que les supports de stockage lents ne bloquent pas la boucle d'événement de l'assistant d'accueil.

Adresses d'images externes stockées en connaissance de cause et propres `/local/`Les fichiers en dehors des répertoires d'intégration restent sous votre contrôle et ne seront pas modifiés.

Si TeddyCloud adresses d'images inaccessibles telles que `http://localhost/...` Signaler, vérifier les options d'intégration **TeddyCloudAdresse pour les images de couverture**.

<a name="fehlerbehebung"></a>

## Correction d'erreur

<a name="verbindung-prüfen-und-diagnose-herunterladen"></a>

### Vérifiez la connexion et le diagnostic de téléchargement

Ouverture **Paramètres → Appareils et services → TeddyCloud → Configurer → Vérifier la connexion**. Le test montre le courant MQTT- État de connexion, nouveaux messages, état du catalogue et disponibilité de l'image de la figure enregistrée séparément. Une boîte de couchage n'est pas traitée comme une erreur de courtier. Les adresses d'images externes sont marquées comme non vérifiées et ne sont pas téléchargées à titre d'essai.

Pour le dépannage aussi **Télécharger un diagnostic** disponible dans le menu de l'entrée d'intégration. Le diagnostic comprend des numéros de version, des valeurs d'état technique et des tailles de bibliothèque. Il ne contient pas de noms de boîte, d'ID audio, de titres de lecture radio, d'adresses de serveur, MQTT-Sujets, accès aux données ou adresses d'images signées.

Les paramètres normaux peuvent être trouvés sous **Configuration → Toniebox et mettre la lumière**.

<a name="erkennung-beim-figurenwechsel"></a>

### Reconnaissance du changement de chiffres

Les messages de titre et d'image sont recueillis brièvement afin d'arriver à différentes vitesses MQTTLes messages sont traités ensemble. Pendant la perte de poids, l'affectation actuelle est vidée; les caractères stockés restent dans la bibliothèque. Les titres propres et les résultats du catalogue sont prioritaires. Inconvénient ou contradictoire MQTTLes messages n'écrasent pas les missions connues.

Si un ID audio n'est pas uniquement reconnu, il peut apparaître temporairement sans titre ou image. Les mêmes titres ne conduisent pas à la fusion ou à la suppression des entrées.

<a name="toniebox-offline"></a>

### Toniebox hors ligne

La reconnaissance hors ligne utilise TeddyCloud Date indiquée **Lastlakes**. Les messages répétés avec le même temps ne gardent pas la boîte en ligne. Si une valeur de LastSeen valide est manquante, la réception sert frais MQTT- Avis de remplacement.

Lors d'un début de lecture nouvellement reconnu, la boîte reste avec un Tonie- Durée **fin estimée plus 2 minutes tampon** en ligne. Les messages répétés ne redémarrent pas cette période. Lors de la suppression de la figure ou pendant un message d'arrêt, la protection d'exécution se termine.

Le temps d'attente normal est **5 minutes** et peut être placé par boîte sous **Paramètres → Appareils et services → TeddyCloud Home Assistant Intégration → Configurer → Hors ligne après l'activité de boîte manquante** le **1 à 120 minutes** recrutement. Puis la carte montre **Toniebox hors ligne**. La couleur de la boîte sélectionnée est conservée dans l'affichage hors ligne.

L'affichage est une estimation. Si la boîte est désactivée lors d'un jeu radio, elle peut apparaître en ligne jusqu'à la fin estimée. Sans terme connu, seule la période d'activité définie s'applique.

<a name="toniebox-wird-nicht-gefunden"></a>

### Toniebox est introuvable

Activez la boîte ou créez une figure. Vérifiez que : MQTT-Les messages arrivent sous le préfixe approprié et l'identifiant de la case correcte. Si nécessaire, vous pouvez ajouter l'identifiant de la boîte manuellement.

<a name="karte-fehlt-oder-wird-nicht-geladen"></a>

### Carte manquante ou non chargée

Décollage Home Assistant Recharger après installation et recharger le tableau de bord. Avec les tableaux de bord de stockage, l'intégration gère automatiquement sa ressource de carte. En YAMLLes ressources gérées doivent entrer manuellement l'adresse du module JavaScript fournie par l'intégration.

Pour la bibliothèque, le type de carte est `custom:teddycloud-tonie-library-card`, pour laquelle Toniebox `custom:teddycloud-homeassistant-card`.

<a name="bibliothek-bleibt-leer"></a>

### La bibliothèque reste vide

Placer une figure sur un allumé Toniebox. Essai en **Outils de développement → Conditions**si l'entité de lecteur multimédia est une `content_audio_id` reçoit. Sans données de reconnaissance, l'intégration ne peut Tonie enregistrer automatiquement.

<a name="bild-titel-oder-laufzeit-fehlen"></a>

### Image, titre ou durée manquante

Vérifiez les attributs du lecteur multimédia `content_audio_id`, `catalog_status`, `catalog_match`, `cover_url`, `media_duration` et `duration_source`. Plus d'informations sont fournies sous **Paramètres → Système → Protocoles**. L ' état d ' ensemble ne remplace pas les données reçues MQTTdonnées.

<a name="einstellungen-werden-nicht-sofort-übernommen"></a>

### Les paramètres ne sont pas adoptés immédiatement

Les contrôleurs changent les limites de volume et LED- Génial. Les commandes ne peuvent pas être données avant la prochaine *Vérification de la fraîcheur* devenir efficace. La rétroaction de la boîte confirme le changement.

<a name="updates-und-support"></a>

## Mises à jour et soutien

**Versions disponibles (au 12 décembre 2026) :**

| Version | État |
| --- | --- |
| [v0.7.0](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.7.0) | Version stable actuelle de l'état mentionné |
| [v0.6.11](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/tag/v0.6.11) | Version Fallback |
| v0.6.10 et plus | N'est plus disponible sous forme d'étiquette de version ou de version |

La dernière version stable se trouve sous [Publication actuelle](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest). Lors du retour à une version plus ancienne, une sauvegarde d'aide à domicile est recommandée à l'avance. Les anciennes versions déjà installées ne sont pas automatiquement désinstallées en supprimant les versions.

**Mise à jour :** Arrêt Home Assistant 2026.11 vous trouverez les mises à jour à **Paramètres → Mises à jour**. Pour les anciennes versions, installez la mise à jour HACS. Décollage Home Assistant puis recharger le tableau de bord sur les appareils utilisés.

**Supprimer complètement :** En tant qu'administrateur, supprimer TeddyCloudIntégration **Paramètres → Appareils et services** et ensuite les désinstaller sur le marché (à partir de 2026.11) ou HACS (jusqu'en 2026.10). Lors de la suppression de la dernière boîte configurée, la bibliothèque, ses propres titres, téléchargements, figurine archive, métadonnées d'intégration, et géré automatiquement TeddyCloud-Ressources de cartes supprimées. Les tâches de base en cours sont terminées au préalable. Si d'autres cases sont mises en place, les données requises conjointement demeurent.

Configurations et manuels du tableau de bord créé personnellement YAMLLes ressources ne sont pas automatiquement modifiées. Des images et des ressources étrangères sont conservées.

**Questions et erreurs :** [GitHubOuverture - Numéro](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/issues). S'il vous plaît Assistant à la maison, TeddyCloud- et la version d'intégration ainsi que les messages d'erreur pertinents. Ne publiez pas de mots de passe ou de jetons.

<a name="rechtliche-hinweise--disclaimer"></a>

## Avis juridique / avertissement

Ce projet est une intégration ouverte non officielle et indépendante pour Home Assistant et TeddyCloud.

Il n'existe aucun lien commercial avec la société Tonies GmbH ou d'autres titulaires de droits concernés. Le projet n'est pas un produit officiel de tonies ou TeddyCloud.

Toutes les marques, noms de produits, photos de figures et échantillons d'écoute appartiennent à leurs titulaires de droits respectifs.

L'intégration sert la gestion et la visualisation de Tonieboxen et TonieRecouvrement. Il ne vise pas à contourner les mesures de protection des copies ni à distribuer des contenus protégés par le droit d'auteur.

Les GPL-2.0-only-License de ce projet ne s'étend pas aux marques étrangères, images, fichiers audio ou données de catalogue.

Plus âgé, à l'origine MIT les versions publiées du projet sont mirkohd1999 en plus ci-dessous GPL-2.0-only à condition que les droits nécessaires soient disponibles. Ceux déjà accordés MIT- Les droits demeurent; Pour ces anciennes versions, la licence respective peut être sélectionnée. L'élimination des anciennes versions et des anciennes versions ne modifie pas ces droits existants. Le contenu de tiers et ses conditions de licence restent inchangés. Les détails sont donnés dans le [Avis de licence](NOTICE).

Les titulaires de droits peuvent répondre à des questions ou à des plaintes concernant les possibilités de contact de ma GitHubContactez-moi.

**Droit d'auteur :** © 2026 [mirkohd1999](https://github.com/mirkohd1999)

**Licence:** [Licence publique générale GNU v2.0 seulementGPL-2.0-only)](LICENSE) · [Avis de licence](NOTICE) · **Téléchargements :** [Publication actuelle](https://github.com/mirkohd1999/TeddyCloud-Home-Assistant-Integration/releases/latest)
