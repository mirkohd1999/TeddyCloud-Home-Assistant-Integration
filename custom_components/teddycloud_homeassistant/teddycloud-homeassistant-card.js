// SPDX-FileCopyrightText: 2026 mirkohd1999 (https://github.com/mirkohd1999)
// SPDX-License-Identifier: GPL-2.0-only
const TEDDY_CARD_VERSION = '0.7.4';
const TEDDY_UNKNOWN_ART = '/teddycloud-homeassistant/unknown-tonie.png';
function teddyLanguage(hass) {
  const language = (hass?.locale?.language || hass?.language || 'de').toLowerCase().split(/[-_]/)[0];
  const normalized = language === 'no' ? 'nb' : language;
  return normalized === 'de' || Object.hasOwn(TEDDY_LOCALIZED, normalized) ? normalized : 'en';
}
const TEDDY_EN = {
  "Bibliothek sichern und wiederherstellen": "Back up and restore library",
  "ZIP mit Figuren, eigenen Angaben und gespeicherten Bildern. Maximal 32 MB. Vorhandene Angaben bleiben standardmäßig erhalten.": "ZIP with figures, custom metadata and stored images. Maximum 32 MB. Existing data is kept by default.",
  "Sicherung herunterladen": "Download backup",
  "Sicherung importieren": "Import backup",
  "Sicherung wird verarbeitet …": "Processing backup…",
  "Import-Vorschau": "Import preview",
  "neu": "new",
  "vorhanden": "existing",
  "Konflikte": "conflicts",
  "Bilder": "images",
  "Bisher wurde nichts verändert. Ohne Überschreiben werden nur neue Figuren und fehlende Angaben ergänzt.": "Nothing has been changed. Without overwriting, only new figures and missing fields are added.",
  "Vorhandene Angaben ausdrücklich mit der Sicherung überschreiben": "Explicitly overwrite existing fields with the backup",
  "Import jetzt anwenden": "Apply import now",
  "Erneut prüfen": "Check again",
  "Sicherung erfolgreich importiert": "Backup imported successfully",

  "Licht": "Light",
  "Tonie-Farbe": "Tonie color",
  "Lichtfarbe": "Light color",
  "Noch keine Tonie-Farbe verfügbar": "No Tonie color available yet",
  "Automatik ist aus – die Tonie-Farbe wird nicht übernommen": "Automatic lighting is off – Tonie colors are not applied",
  "Automatik ist eingeschaltet": "Automatic lighting is enabled",
  "Die ausgewählten Lampen unterstützen keine Farben": "The selected lights do not support colors",
  "Lichtautomatik nicht erreichbar": "Automatic lighting unavailable",
  "Licht einschalten": "Turn light on",
  "Licht ausschalten": "Turn light off",
  "Helligkeit": "Brightness",
  "Tonie-Lichtautomatik": "Automatic Tonie lighting",
  "Automatik einschalten": "Enable automatic lighting",
  "Automatik ausschalten": "Disable automatic lighting",
  "Licht nicht erreichbar": "Light unavailable",
  "Keine dimmbare Lampe ausgewählt": "No dimmable light selected",
  "Licht in den Integrationseinstellungen auswählen": "Select lights in the integration settings",
  "Lichtsteuerung fehlgeschlagen": "Light control failed",
  "Tonie-Bild oder Toniebox": "Tonie image or Toniebox",
  "Titel und Boxname": "Title and box name",
  "Wiedergabestatus": "Playback status",
  "Ladestation": "Charging station",
  "Laufzeit / Fortschritt": "Duration / progress",
  "Aktuelle Lautstärke": "Current volume",
  "Lautsprecher-Limit": "Speaker limit",
  "Kopfhörer-Limit": "Headphone limit",
  "LED-Helligkeit": "LED brightness",
  "Ohrtasten-Ereignisse": "Ear button events",
  "Toniebox offline": "Toniebox offline",
  "Keine Figur aufgestellt": "No figurine placed",
  "Toniebox auswählen": "Select Toniebox",
  "Noch keine Titelinformationen": "No title information yet",
  "Keine aktuellen Meldungen": "No recent updates",
  "Auf Ladestation": "On charging station",
  "Nicht auf Ladestation": "Not on charging station",
  "Ladestatus unbekannt": "Charging status unknown",
  "Unbekannter Tonie": "Unknown Tonie",
  "Unbekannt": "Unknown",
  "unbekannt": "unknown",
  "Aus": "Off",
  "Gedimmt": "Dimmed",
  "An": "On",
  "Tonie-Cover": "Tonie cover",
  "Toniebox mit Tonie-Figur": "Toniebox with Tonie figurine",
  "Erkanntes Tonie-Bild": "Detected Tonie image",
  "Tonie-Bild": "Tonie image",
  "Einfach": "Single",
  "Doppelt": "Double",
  "Dreifach": "Triple",
  "Noch kein Tastendruck": "No button press yet",
  "Figur abgenommen": "Figurine removed",
  "Keine Wiedergabe gemeldet": "No playback reported",
  "Wiedergabe gemeldet": "Playback reported",
  "Fortschritt geschätzt": "Estimated progress",
  "Laufzeit unbekannt – kann im Figurenkatalog ergänzt werden.": "Duration unknown – you can add it to the figurine catalog.",
  "Laufzeit unbekannt": "Duration unknown",
  "Großes Ohr": "Large ear",
  "Kleines Ohr": "Small ear",
  "Keine Bausteine ausgewählt – im Karteneditor auswählen.": "No sections selected – choose them in the card editor.",
  "Laufzeitfortschritt geschätzt ab MQTT-Ereignis, kein echter Abspielpositionswert": "Progress estimated from the MQTT event, not an actual playback position",
  "Toniebox-Einstellungen": "Toniebox settings",
  "Alles": "All",
  "Toniebox und Einstellungen": "Toniebox and settings",
  "Musik": "Music",
  "Bild und Titel": "Image and title",
  "Kompakt": "Compact",
  "Schmale Leiste": "Slim bar",
  "Großes Bild": "Large image",
  "Tonie im Mittelpunkt": "Focus on the Tonie",
  "Übersichtliche Kacheln": "Clear tiles",
  "Kacheln": "Tiles",
  "Alle wichtigen Infos": "All key information",
  "Einstellungen": "Settings",
  "Lautstärkelimits und LED": "Volume limits and LED",
  "Selbst gestalten": "Customize",
  "Eigene Bausteine wählen": "Choose your sections",
  "1. Deine Toniebox": "1. Your Toniebox",
  "Wähle die Toniebox aus. Mehr musst du dafür nicht einstellen.": "Select your Toniebox. No other settings are needed.",
  "Keine Toniebox erkannt? Unten unter „Weitere Einstellungen“ kannst du die Entitäts-ID eingeben.": "No Toniebox detected? Enter its entity ID under “More settings” below.",
  "2. So soll deine Karte aussehen": "2. Choose your card layout",
  "Einfach eine Ansicht antippen – rechts siehst du sofort die Vorschau.": "Tap a layout to preview it on the right.",
  "Dashboard-Ansicht wählen": "Choose dashboard layout",
  "3. Deine Bausteine": "3. Your sections",
  "Wähle nur das aus, was du sehen möchtest.": "Select only what you want to see.",
  "Bausteine aktiv.": "sections enabled.",
  "Für jeden Baustein kannst du rechts die Breite einstellen.": "Set each section’s width on the right.",
  "Für eigene Breiten „Kacheln“ auswählen.": "Select “Tiles” to customize widths.",
  "Anordnung": "Arrangement",
  "Untereinander": "Stacked",
  "Spalten": "Columns",
  "Weitere Einstellungen (optional)": "More settings (optional)",
  "Eigener Anzeigename": "Custom display name",
  "z. B. Kinderzimmer": "e.g. Kids’ room",
  "Toniebox-Farbe": "Toniebox color",
  "Bild anzeigen als": "Display image as",
  "Automatisch": "Automatic",
  "Figur auf Toniebox": "Figurine on Toniebox",
  "Nur Coverbild": "Cover image only",
  "Toniebox mit Figur anzeigen": "Show Toniebox with figurine",
  "Entitäts-ID manuell eingeben (nur bei Bedarf)": "Enter entity ID manually (only if needed)",
  "TeddyCloud Karteneditor · Auswahl wird automatisch in die Kartenvorschau übernommen": "TeddyCloud card editor · Changes appear automatically in the preview",
  "Volle Breite": "Full width",
  " Spalte": " column",
  " Spalten": " columns",
  " Breite": " width",
  " nach oben": " move up",
  " nach unten": " move down",
  "Bitte ein JPG-, PNG- oder WebP-Bild unter 2 MB auswählen.": "Please select a JPG, PNG or WebP image under 2 MB.",
  "Bild ausgewählt: ": "Image selected: ",
  "Bild konnte nicht geladen werden": "Could not load image",
  "Bibliothek nicht erreichbar. Ist die Integration aktualisiert und Home Assistant neu gestartet? ": "Library unavailable. Have you updated the integration and restarted Home Assistant? ",
  "Bitte eine gültige Audio-ID eingeben.": "Please enter a valid audio ID.",
  "Bitte eine Laufzeit zwischen 0 und 1440 Minuten eingeben.": "Please enter a duration between 0 and 1440 minutes.",
  "Tonie bearbeiten": "Edit Tonie",
  "Tonie hinzufügen": "Add Tonie",
  "Technische Details": "Technical details",
  "Audio-ID des Tonies": "Tonie audio ID",
  "Audio-ID": "Audio ID",
  "Titel des Hörspiels": "Audio story title",
  "Titel": "Title",
  "Hörspiellänge in Minuten": "Duration in minutes",
  "z. B. 45": "e.g. 45",
  "Figurenbild (Bildadresse, optional)": "Figurine image (image URL, optional)",
  "https://… oder /local/…": "https://… or /local/…",
  "Oder Bild direkt vom Gerät auswählen": "Or select an image from your device",
  "JPG, PNG oder WebP · maximal 2 MB": "JPG, PNG or WebP · up to 2 MB",
  "Abbrechen": "Cancel",
  "Änderungen speichern": "Save changes",
  "Tonie suchen": "Search Tonies",
  "Tonies suchen …": "Search Tonies …",
  "Bibliothek wird geladen …": "Loading library …",
  "Noch keine Tonies gespeichert. Stelle eine Figur auf die Toniebox, damit sie automatisch hier erscheint.": "No Tonies saved yet. Place a figurine on your Toniebox to add it automatically.",
  "Zuletzt gehört: ": "Last played: ",
  "Schon ": "Detected ",
  "× erkannt": "×",
  "Zuletzt erkannt: ": "Last detected: ",
  "Tonie wirklich aus deiner Bibliothek löschen? Er wird beim erneuten Auflegen wieder hinzugefügt.": "Delete this Tonie from your library? It will be added again when you place it on the box.",
  "Ja, löschen": "Yes, delete",
  "Bearbeiten": "Edit",
  "Löschen": "Delete",
  "Meine Tonie-Bibliothek": "My Tonie library",
  "Deine Figuren – automatisch gesammelt": "Your figurines – collected automatically",
  " – Bearbeiten möglich": " – Editing available",
  "Die Tonie-Bibliothek wird direkt in der Dashboard-Karte verwaltet. Hier musst du nichts einstellen.": "Manage your Tonie library directly in the dashboard card. No settings are needed here.",
  " Min.": " min"
};
Object.assign(TEDDY_EN, {
  "Hörproben aktualisieren": "Refresh audio samples",
  "Hörproben werden im Katalog geprüft …": "Checking the catalog for audio samples …",
  "Hörproben-Katalog vorübergehend nicht erreichbar. Ein neuer Versuch folgt automatisch.": "The audio sample catalog is temporarily unavailable. It will be retried automatically.",
  "Für diese Tonies ist im Katalog derzeit keine zugeordnete Hörprobe verfügbar.": "The catalog currently has no matching audio samples for these Tonies.",
  "Bitte die Integration in HACS aktualisieren und Home Assistant neu starten.": "Please update the integration in HACS and restart Home Assistant.",
  "Karte konnte nicht aktualisiert werden. Dashboard bitte neu öffnen.": "Could not update the card. Please reopen the dashboard.",
  "Hörprobe": "Audio sample",
  "Hörprobe derzeit nicht erreichbar.": "Audio sample is currently unavailable.",
  "Tonie-Bibliothek nicht bereit": "Tonie library is not ready",
  "Nur Administratoren dürfen Tonies hinzufügen oder bearbeiten": "Only administrators can add or edit Tonies",
  "Bildspeicher nicht bereit": "Image storage is not ready",
  "Bild zu groß (maximal 2 MB)": "Image too large (maximum 2 MB)",
  "Bitte ein JPG-, PNG- oder WebP-Bild auswählen": "Please select a JPG, PNG or WebP image",
  "Bilddatei konnte nicht gelesen werden": "Could not read the image file",
  "Bild muss kleiner als 2 MB sein": "Image must be smaller than 2 MB",
  "Ungültige Bilddatei": "Invalid image file",
  "Ungültige Audio-ID": "Invalid audio ID",
  "Titel darf maximal 200 Zeichen haben": "Title must not exceed 200 characters",
  "Bildadresse muss http(s) oder /local/ verwenden": "Image URL must use http(s) or /local/",
  "Laufzeit muss zwischen 0 und 86400 Sekunden liegen": "Duration must be between 0 and 86400 seconds"
});
const TEDDY_BACKUP_ERRORS = {"invalid_backup": ["Ungültige oder beschädigte Sicherung. Bitte eine TeddyCloud-ZIP-Sicherung auswählen.", "Invalid or damaged backup. Select a TeddyCloud ZIP backup."], "backup_too_large": ["Sicherung zu groß. Maximal 32 MB ZIP und 64 MB entpackte Daten.", "Backup too large. Maximum 32 MB ZIP and 64 MB expanded data."], "backup_image_missing": ["Ein gespeichertes Bild fehlt. Bitte den betroffenen Bildeintrag korrigieren und erneut sichern.", "A stored image is missing. Correct the affected image entry and retry the backup."], "backup_busy": ["Zu viele Vorschauen. Bitte später erneut versuchen.", "Too many previews. Please try again later."], "backup_preview_expired": ["Vorschau abgelaufen. Sicherung erneut prüfen.", "Preview expired. Check the backup again."], "backup_library_changed": ["Die Bibliothek wurde seit der Vorschau geändert. Bitte erneut prüfen.", "The library changed after the preview. Please check again."], "not_ready": ["Bibliothek noch nicht bereit. Bitte erneut versuchen.", "Library not ready yet. Please retry."], "backup_not_available": ["Sicherung erfordert eine aktuelle Administrator-Sitzung.", "Backup requires a current administrator session."], "backup_failed": ["Sicherung fehlgeschlagen. Bitte die Protokolle prüfen.", "Backup failed. Please check the logs."]};
const TEDDY_LOCALIZED = {
  "fr": {
    "Licht": "Éclairage",
    "Tonie-Farbe": "Couleur du Tonie",
    "Lichtfarbe": "Couleur de la lumière",
    "Helligkeit": "Luminosité",
    "Licht einschalten": "Allumer",
    "Licht ausschalten": "Éteindre",
    "Tonie-Lichtautomatik": "Éclairage automatique Tonie",
    "Automatik einschalten": "Activer l’automatisme",
    "Automatik ausschalten": "Désactiver l’automatisme",
    "Wiedergabestatus": "État de lecture",
    "Ladestation": "Station de charge",
    "Laufzeit / Fortschritt": "Durée / progression",
    "Aktuelle Lautstärke": "Volume actuel",
    "Lautsprecher-Limit": "Limite du haut-parleur",
    "Kopfhörer-Limit": "Limite du casque",
    "LED-Helligkeit": "Luminosité LED",
    "Toniebox offline": "Toniebox hors ligne",
    "Keine Figur aufgestellt": "Aucune figurine posée",
    "Toniebox auswählen": "Sélectionner la Toniebox",
    "Unbekannter Tonie": "Tonie inconnu",
    "Unbekannt": "Inconnu",
    "unbekannt": "inconnu",
    "Aus": "Éteint",
    "Gedimmt": "Atténué",
    "An": "Allumé",
    "Laufzeit unbekannt": "Durée inconnue",
    "Großes Ohr": "Grande oreille",
    "Kleines Ohr": "Petite oreille",
    "Toniebox-Einstellungen": "Paramètres de la Toniebox",
    "Alles": "Tout",
    "Musik": "Musique",
    "Bild und Titel": "Image et titre",
    "Kompakt": "Compact",
    "Großes Bild": "Grande image",
    "Kacheln": "Tuiles",
    "Einstellungen": "Paramètres",
    "Selbst gestalten": "Personnaliser",
    "Anordnung": "Disposition",
    "Untereinander": "Empilé",
    "Spalten": "Colonnes",
    "Automatisch": "Automatique",
    "Nur Coverbild": "Couverture uniquement",
    "Volle Breite": "Pleine largeur",
    "Tonie bearbeiten": "Modifier le Tonie",
    "Tonie hinzufügen": "Ajouter un Tonie",
    "Technische Details": "Détails techniques",
    "Titel": "Titre",
    "Abbrechen": "Annuler",
    "Änderungen speichern": "Enregistrer les modifications",
    "Tonie suchen": "Rechercher un Tonie",
    "Bearbeiten": "Modifier",
    "Löschen": "Supprimer",
    "Meine Tonie-Bibliothek": "Ma bibliothèque Tonie",
    "Hörprobe": "Extrait audio",
    "Hörproben aktualisieren": "Actualiser les extraits",
    "Sicherung herunterladen": "Télécharger la sauvegarde",
    "Sicherung importieren": "Importer une sauvegarde",
    "Import-Vorschau": "Aperçu de l’import",
    "Erneut prüfen": "Vérifier à nouveau",
    "Import jetzt anwenden": "Appliquer l’import",
    "Gedrückt": "Appuyé",
    "Nicht gedrückt": "Relâché",
    "Als Duplikat zusammenführen mit": "Fusionner comme doublon avec",
    " Min.": " min",
    "Bibliothek sichern und wiederherstellen": "Sauvegarder et restaurer la bibliothèque",
    "ZIP mit Figuren, eigenen Angaben und gespeicherten Bildern. Maximal 32 MB. Vorhandene Angaben bleiben standardmäßig erhalten.": "ZIP avec figurines, données personnalisées et images enregistrées. Maximum 32 Mo. Les données existantes sont conservées par défaut.",
    "Sicherung wird verarbeitet …": "Traitement de la sauvegarde…",
    "neu": "nouveau",
    "vorhanden": "existant",
    "Konflikte": "conflits",
    "Bilder": "images",
    "Bisher wurde nichts verändert. Ohne Überschreiben werden nur neue Figuren und fehlende Angaben ergänzt.": "Aucune modification effectuée. Sans écrasement, seuls les nouvelles figurines et les champs manquants sont ajoutés.",
    "Vorhandene Angaben ausdrücklich mit der Sicherung überschreiben": "Écraser explicitement les données existantes avec la sauvegarde",
    "Sicherung erfolgreich importiert": "Sauvegarde importée avec succès",
    "Noch keine Tonie-Farbe verfügbar": "Aucune couleur Tonie disponible",
    "Automatik ist aus – die Tonie-Farbe wird nicht übernommen": "Automatisme désactivé – la couleur Tonie n’est pas appliquée",
    "Automatik ist eingeschaltet": "Automatisme activé",
    "Die ausgewählten Lampen unterstützen keine Farben": "Les lampes sélectionnées ne prennent pas en charge les couleurs",
    "Lichtautomatik nicht erreichbar": "Éclairage automatique indisponible",
    "Licht nicht erreichbar": "Éclairage indisponible",
    "Keine dimmbare Lampe ausgewählt": "Aucune lampe à intensité variable sélectionnée",
    "Licht in den Integrationseinstellungen auswählen": "Sélectionnez les lampes dans les paramètres de l’intégration",
    "Lichtsteuerung fehlgeschlagen": "Échec de la commande d’éclairage",
    "Tonie-Bild oder Toniebox": "Image Tonie ou Toniebox",
    "Titel und Boxname": "Titre et nom de la box",
    "Ohrtasten-Ereignisse": "Événements des boutons d’oreille",
    "Noch keine Titelinformationen": "Aucune information de titre",
    "Keine aktuellen Meldungen": "Aucune mise à jour récente",
    "Auf Ladestation": "Sur la station de charge",
    "Nicht auf Ladestation": "Hors de la station de charge",
    "Ladestatus unbekannt": "État de charge inconnu",
    "Tonie-Cover": "Couverture Tonie",
    "Toniebox mit Tonie-Figur": "Toniebox avec figurine",
    "Erkanntes Tonie-Bild": "Image Tonie détectée",
    "Tonie-Bild": "Image Tonie",
    "Einfach": "Simple",
    "Doppelt": "Double",
    "Dreifach": "Triple",
    "Noch kein Tastendruck": "Aucun appui détecté",
    "Figur abgenommen": "Figurine retirée",
    "Keine Wiedergabe gemeldet": "Aucune lecture signalée",
    "Wiedergabe gemeldet": "Lecture signalée",
    "Fortschritt geschätzt": "Progression estimée",
    "Laufzeit unbekannt – kann im Figurenkatalog ergänzt werden.": "Durée inconnue – vous pouvez la compléter dans le catalogue.",
    "Keine Bausteine ausgewählt – im Karteneditor auswählen.": "Aucune section sélectionnée – choisissez-les dans l’éditeur.",
    "Laufzeitfortschritt geschätzt ab MQTT-Ereignis, kein echter Abspielpositionswert": "Progression estimée à partir de l’événement MQTT, et non de la position réelle",
    "Toniebox und Einstellungen": "Toniebox et paramètres",
    "Schmale Leiste": "Barre étroite",
    "Tonie im Mittelpunkt": "Tonie au premier plan",
    "Übersichtliche Kacheln": "Tuiles lisibles",
    "Alle wichtigen Infos": "Toutes les informations essentielles",
    "Lautstärkelimits und LED": "Limites de volume et LED",
    "Eigene Bausteine wählen": "Choisir vos sections",
    "1. Deine Toniebox": "1. Votre Toniebox",
    "Wähle die Toniebox aus. Mehr musst du dafür nicht einstellen.": "Sélectionnez votre Toniebox. Aucun autre réglage nécessaire.",
    "Keine Toniebox erkannt? Unten unter „Weitere Einstellungen“ kannst du die Entitäts-ID eingeben.": "Aucune Toniebox détectée ? Saisissez son identifiant d’entité dans « Plus de paramètres » ci-dessous.",
    "2. So soll deine Karte aussehen": "2. Choisissez la disposition de votre carte",
    "Einfach eine Ansicht antippen – rechts siehst du sofort die Vorschau.": "Touchez une disposition pour afficher son aperçu à droite.",
    "Dashboard-Ansicht wählen": "Choisir la disposition du tableau de bord",
    "3. Deine Bausteine": "3. Vos sections",
    "Wähle nur das aus, was du sehen möchtest.": "Sélectionnez uniquement ce que vous souhaitez voir.",
    "Bausteine aktiv.": "sections activées.",
    "Für jeden Baustein kannst du rechts die Breite einstellen.": "Réglez la largeur de chaque section à droite.",
    "Für eigene Breiten „Kacheln“ auswählen.": "Sélectionnez « Tuiles » pour personnaliser les largeurs.",
    "Weitere Einstellungen (optional)": "Plus de paramètres (facultatif)",
    "Eigener Anzeigename": "Nom d’affichage personnalisé",
    "z. B. Kinderzimmer": "p. ex. chambre d’enfant",
    "Toniebox-Farbe": "Couleur de la Toniebox",
    "Bild anzeigen als": "Afficher l’image comme",
    "Figur auf Toniebox": "Figurine sur la Toniebox",
    "Toniebox mit Figur anzeigen": "Afficher la Toniebox avec figurine",
    "Entitäts-ID manuell eingeben (nur bei Bedarf)": "Saisir manuellement l’identifiant d’entité (si nécessaire)",
    "TeddyCloud Karteneditor · Auswahl wird automatisch in die Kartenvorschau übernommen": "Éditeur TeddyCloud · Les modifications apparaissent automatiquement dans l’aperçu",
    " Spalte": " colonne",
    " Spalten": " colonnes",
    " Breite": " largeur",
    " nach oben": " monter",
    " nach unten": " descendre",
    "Bitte ein JPG-, PNG- oder WebP-Bild unter 2 MB auswählen.": "Sélectionnez une image JPG, PNG ou WebP de moins de 2 Mo.",
    "Bild ausgewählt: ": "Image sélectionnée : ",
    "Bild konnte nicht geladen werden": "Impossible de charger l’image",
    "Bibliothek nicht erreichbar. Ist die Integration aktualisiert und Home Assistant neu gestartet? ": "Bibliothèque indisponible. Avez-vous mis à jour l’intégration et redémarré Home Assistant ? ",
    "Bitte eine gültige Audio-ID eingeben.": "Saisissez un identifiant audio valide.",
    "Bitte eine Laufzeit zwischen 0 und 1440 Minuten eingeben.": "Saisissez une durée entre 0 et 1440 minutes.",
    "Audio-ID des Tonies": "Identifiant audio du Tonie",
    "Audio-ID": "Identifiant audio",
    "Titel des Hörspiels": "Titre de l’histoire audio",
    "Hörspiellänge in Minuten": "Durée en minutes",
    "z. B. 45": "p. ex. 45",
    "Figurenbild (Bildadresse, optional)": "Image de figurine (URL, facultatif)",
    "https://… oder /local/…": "https://… ou /local/…",
    "Oder Bild direkt vom Gerät auswählen": "Ou sélectionnez une image sur votre appareil",
    "JPG, PNG oder WebP · maximal 2 MB": "JPG, PNG ou WebP · 2 Mo maximum",
    "Tonies suchen …": "Rechercher des Tonies…",
    "Bibliothek wird geladen …": "Chargement de la bibliothèque…",
    "Noch keine Tonies gespeichert. Stelle eine Figur auf die Toniebox, damit sie automatisch hier erscheint.": "Aucun Tonie enregistré. Posez une figurine sur votre Toniebox pour l’ajouter automatiquement.",
    "Zuletzt gehört: ": "Dernière lecture : ",
    "Schon ": "Détecté ",
    "× erkannt": "×",
    "Zuletzt erkannt: ": "Dernière détection : ",
    "Tonie wirklich aus deiner Bibliothek löschen? Er wird beim erneuten Auflegen wieder hinzugefügt.": "Supprimer ce Tonie de votre bibliothèque ? Il sera ajouté à nouveau lorsque vous le poserez sur la box.",
    "Ja, löschen": "Oui, supprimer",
    "Deine Figuren – automatisch gesammelt": "Vos figurines – collection automatique",
    " – Bearbeiten möglich": " – Modification possible",
    "Die Tonie-Bibliothek wird direkt in der Dashboard-Karte verwaltet. Hier musst du nichts einstellen.": "Gérez votre bibliothèque Tonie directement dans la carte du tableau de bord. Aucun réglage nécessaire ici.",
    "Hörproben werden im Katalog geprüft …": "Recherche des extraits audio dans le catalogue…",
    "Hörproben-Katalog vorübergehend nicht erreichbar. Ein neuer Versuch folgt automatisch.": "Catalogue des extraits temporairement indisponible. Nouvelle tentative automatique.",
    "Für diese Tonies ist im Katalog derzeit keine zugeordnete Hörprobe verfügbar.": "Le catalogue ne propose actuellement aucun extrait correspondant à ces Tonies.",
    "Bitte die Integration in HACS aktualisieren und Home Assistant neu starten.": "Mettez à jour l’intégration dans HACS et redémarrez Home Assistant.",
    "Karte konnte nicht aktualisiert werden. Dashboard bitte neu öffnen.": "Impossible d’actualiser la carte. Rouvrez le tableau de bord.",
    "Hörprobe derzeit nicht erreichbar.": "Extrait audio indisponible actuellement.",
    "Tonie-Bibliothek nicht bereit": "Bibliothèque Tonie non prête",
    "Nur Administratoren dürfen Tonies hinzufügen oder bearbeiten": "Seuls les administrateurs peuvent ajouter ou modifier des Tonies",
    "Bildspeicher nicht bereit": "Stockage des images non prêt",
    "Bild zu groß (maximal 2 MB)": "Image trop grande (2 Mo maximum)",
    "Bitte ein JPG-, PNG- oder WebP-Bild auswählen": "Sélectionnez une image JPG, PNG ou WebP",
    "Bilddatei konnte nicht gelesen werden": "Impossible de lire le fichier image",
    "Bild muss kleiner als 2 MB sein": "L’image doit faire moins de 2 Mo",
    "Ungültige Bilddatei": "Fichier image invalide",
    "Ungültige Audio-ID": "Identifiant audio invalide",
    "Titel darf maximal 200 Zeichen haben": "Le titre ne doit pas dépasser 200 caractères",
    "Bildadresse muss http(s) oder /local/ verwenden": "L’URL de l’image doit utiliser http(s) ou /local/",
    "Laufzeit muss zwischen 0 und 86400 Sekunden liegen": "La durée doit être comprise entre 0 et 86400 secondes",
    "invalid_backup": "Sauvegarde invalide ou endommagée. Sélectionnez une sauvegarde ZIP TeddyCloud.",
    "backup_too_large": "Sauvegarde trop volumineuse. Maximum 32 Mo ZIP et 64 Mo décompressés.",
    "backup_image_missing": "Une image enregistrée manque. Corrigez l’entrée et relancez la sauvegarde.",
    "backup_busy": "Trop d’aperçus. Réessayez plus tard.",
    "backup_preview_expired": "Aperçu expiré. Vérifiez à nouveau la sauvegarde.",
    "backup_library_changed": "La bibliothèque a changé depuis l’aperçu. Vérifiez à nouveau.",
    "not_ready": "Bibliothèque non prête. Réessayez.",
    "backup_not_available": "Une session administrateur active est nécessaire.",
    "backup_failed": "Échec de la sauvegarde. Consultez les journaux."
  },
  "es": {
    "Licht": "Luz",
    "Tonie-Farbe": "Color del Tonie",
    "Lichtfarbe": "Color de luz",
    "Helligkeit": "Brillo",
    "Licht einschalten": "Encender luz",
    "Licht ausschalten": "Apagar luz",
    "Tonie-Lichtautomatik": "Iluminación automática Tonie",
    "Automatik einschalten": "Activar automatización",
    "Automatik ausschalten": "Desactivar automatización",
    "Wiedergabestatus": "Estado de reproducción",
    "Ladestation": "Estación de carga",
    "Laufzeit / Fortschritt": "Duración / progreso",
    "Aktuelle Lautstärke": "Volumen actual",
    "Lautsprecher-Limit": "Límite del altavoz",
    "Kopfhörer-Limit": "Límite de auriculares",
    "LED-Helligkeit": "Brillo LED",
    "Toniebox offline": "Toniebox sin conexión",
    "Keine Figur aufgestellt": "Ninguna figura colocada",
    "Toniebox auswählen": "Seleccionar Toniebox",
    "Unbekannter Tonie": "Tonie desconocido",
    "Unbekannt": "Desconocido",
    "unbekannt": "desconocido",
    "Aus": "Apagado",
    "Gedimmt": "Atenuado",
    "An": "Encendido",
    "Laufzeit unbekannt": "Duración desconocida",
    "Großes Ohr": "Oreja grande",
    "Kleines Ohr": "Oreja pequeña",
    "Toniebox-Einstellungen": "Ajustes de Toniebox",
    "Alles": "Todo",
    "Musik": "Música",
    "Bild und Titel": "Imagen y título",
    "Kompakt": "Compacto",
    "Großes Bild": "Imagen grande",
    "Kacheln": "Mosaicos",
    "Einstellungen": "Ajustes",
    "Selbst gestalten": "Personalizar",
    "Anordnung": "Disposición",
    "Untereinander": "Apilado",
    "Spalten": "Columnas",
    "Automatisch": "Automático",
    "Nur Coverbild": "Solo portada",
    "Volle Breite": "Ancho completo",
    "Tonie bearbeiten": "Editar Tonie",
    "Tonie hinzufügen": "Añadir Tonie",
    "Technische Details": "Detalles técnicos",
    "Titel": "Título",
    "Abbrechen": "Cancelar",
    "Änderungen speichern": "Guardar cambios",
    "Tonie suchen": "Buscar Tonies",
    "Bearbeiten": "Editar",
    "Löschen": "Eliminar",
    "Meine Tonie-Bibliothek": "Mi biblioteca Tonie",
    "Hörprobe": "Muestra de audio",
    "Hörproben aktualisieren": "Actualizar muestras",
    "Sicherung herunterladen": "Descargar copia de seguridad",
    "Sicherung importieren": "Importar copia de seguridad",
    "Import-Vorschau": "Vista previa de importación",
    "Erneut prüfen": "Comprobar de nuevo",
    "Import jetzt anwenden": "Aplicar importación",
    "Gedrückt": "Pulsado",
    "Nicht gedrückt": "Sin pulsar",
    "Als Duplikat zusammenführen mit": "Fusionar como duplicado de",
    " Min.": " min",
    "Bibliothek sichern und wiederherstellen": "Copia de seguridad y restauración de la biblioteca",
    "ZIP mit Figuren, eigenen Angaben und gespeicherten Bildern. Maximal 32 MB. Vorhandene Angaben bleiben standardmäßig erhalten.": "ZIP con figuras, datos personalizados e imágenes guardadas. Máximo 32 MB. Los datos existentes se conservan por defecto.",
    "Sicherung wird verarbeitet …": "Procesando copia de seguridad…",
    "neu": "nuevo",
    "vorhanden": "existente",
    "Konflikte": "conflictos",
    "Bilder": "imágenes",
    "Bisher wurde nichts verändert. Ohne Überschreiben werden nur neue Figuren und fehlende Angaben ergänzt.": "No se ha cambiado nada. Sin sobrescribir, solo se añaden figuras nuevas y datos que faltan.",
    "Vorhandene Angaben ausdrücklich mit der Sicherung überschreiben": "Sobrescribir explícitamente los datos existentes con la copia",
    "Sicherung erfolgreich importiert": "Copia importada correctamente",
    "Noch keine Tonie-Farbe verfügbar": "Todavía no hay color del Tonie",
    "Automatik ist aus – die Tonie-Farbe wird nicht übernommen": "Automatización desactivada – no se aplica el color del Tonie",
    "Automatik ist eingeschaltet": "Automatización activada",
    "Die ausgewählten Lampen unterstützen keine Farben": "Las luces seleccionadas no admiten colores",
    "Lichtautomatik nicht erreichbar": "Iluminación automática no disponible",
    "Licht nicht erreichbar": "Luz no disponible",
    "Keine dimmbare Lampe ausgewählt": "No se ha seleccionado ninguna luz regulable",
    "Licht in den Integrationseinstellungen auswählen": "Selecciona luces en los ajustes de la integración",
    "Lichtsteuerung fehlgeschlagen": "Error al controlar la luz",
    "Tonie-Bild oder Toniebox": "Imagen del Tonie o Toniebox",
    "Titel und Boxname": "Título y nombre de la caja",
    "Ohrtasten-Ereignisse": "Eventos de los botones de las orejas",
    "Noch keine Titelinformationen": "Todavía no hay información del título",
    "Keine aktuellen Meldungen": "No hay actualizaciones recientes",
    "Auf Ladestation": "En la estación de carga",
    "Nicht auf Ladestation": "Fuera de la estación de carga",
    "Ladestatus unbekannt": "Estado de carga desconocido",
    "Tonie-Cover": "Portada del Tonie",
    "Toniebox mit Tonie-Figur": "Toniebox con figura",
    "Erkanntes Tonie-Bild": "Imagen del Tonie detectada",
    "Tonie-Bild": "Imagen del Tonie",
    "Einfach": "Simple",
    "Doppelt": "Doble",
    "Dreifach": "Triple",
    "Noch kein Tastendruck": "Todavía no hay pulsaciones",
    "Figur abgenommen": "Figura retirada",
    "Keine Wiedergabe gemeldet": "No se ha informado de reproducción",
    "Wiedergabe gemeldet": "Reproducción notificada",
    "Fortschritt geschätzt": "Progreso estimado",
    "Laufzeit unbekannt – kann im Figurenkatalog ergänzt werden.": "Duración desconocida – puedes añadirla al catálogo de figuras.",
    "Keine Bausteine ausgewählt – im Karteneditor auswählen.": "No hay secciones seleccionadas – elígelas en el editor.",
    "Laufzeitfortschritt geschätzt ab MQTT-Ereignis, kein echter Abspielpositionswert": "Progreso estimado desde el evento MQTT, no una posición real de reproducción",
    "Toniebox und Einstellungen": "Toniebox y ajustes",
    "Schmale Leiste": "Barra estrecha",
    "Tonie im Mittelpunkt": "Tonie como protagonista",
    "Übersichtliche Kacheln": "Mosaicos claros",
    "Alle wichtigen Infos": "Toda la información importante",
    "Lautstärkelimits und LED": "Límites de volumen y LED",
    "Eigene Bausteine wählen": "Elegir secciones propias",
    "1. Deine Toniebox": "1. Tu Toniebox",
    "Wähle die Toniebox aus. Mehr musst du dafür nicht einstellen.": "Selecciona tu Toniebox. No necesitas configurar nada más.",
    "Keine Toniebox erkannt? Unten unter „Weitere Einstellungen“ kannst du die Entitäts-ID eingeben.": "¿No se detectó ninguna Toniebox? Introduce el ID de entidad en «Más ajustes» abajo.",
    "2. So soll deine Karte aussehen": "2. Elige el diseño de tu tarjeta",
    "Einfach eine Ansicht antippen – rechts siehst du sofort die Vorschau.": "Toca un diseño para ver la vista previa a la derecha.",
    "Dashboard-Ansicht wählen": "Elegir diseño del panel",
    "3. Deine Bausteine": "3. Tus secciones",
    "Wähle nur das aus, was du sehen möchtest.": "Selecciona solo lo que quieras ver.",
    "Bausteine aktiv.": "secciones activadas.",
    "Für jeden Baustein kannst du rechts die Breite einstellen.": "Ajusta el ancho de cada sección a la derecha.",
    "Für eigene Breiten „Kacheln“ auswählen.": "Selecciona «Mosaicos» para personalizar los anchos.",
    "Weitere Einstellungen (optional)": "Más ajustes (opcional)",
    "Eigener Anzeigename": "Nombre visible personalizado",
    "z. B. Kinderzimmer": "p. ej. habitación infantil",
    "Toniebox-Farbe": "Color de Toniebox",
    "Bild anzeigen als": "Mostrar imagen como",
    "Figur auf Toniebox": "Figura sobre Toniebox",
    "Toniebox mit Figur anzeigen": "Mostrar Toniebox con figura",
    "Entitäts-ID manuell eingeben (nur bei Bedarf)": "Introducir ID de entidad manualmente (si es necesario)",
    "TeddyCloud Karteneditor · Auswahl wird automatisch in die Kartenvorschau übernommen": "Editor TeddyCloud · Los cambios aparecen automáticamente en la vista previa",
    " Spalte": " columna",
    " Spalten": " columnas",
    " Breite": " ancho",
    " nach oben": " subir",
    " nach unten": " bajar",
    "Bitte ein JPG-, PNG- oder WebP-Bild unter 2 MB auswählen.": "Selecciona una imagen JPG, PNG o WebP de menos de 2 MB.",
    "Bild ausgewählt: ": "Imagen seleccionada: ",
    "Bild konnte nicht geladen werden": "No se pudo cargar la imagen",
    "Bibliothek nicht erreichbar. Ist die Integration aktualisiert und Home Assistant neu gestartet? ": "Biblioteca no disponible. ¿Has actualizado la integración y reiniciado Home Assistant? ",
    "Bitte eine gültige Audio-ID eingeben.": "Introduce un ID de audio válido.",
    "Bitte eine Laufzeit zwischen 0 und 1440 Minuten eingeben.": "Introduce una duración entre 0 y 1440 minutos.",
    "Audio-ID des Tonies": "ID de audio del Tonie",
    "Audio-ID": "ID de audio",
    "Titel des Hörspiels": "Título del cuento de audio",
    "Hörspiellänge in Minuten": "Duración en minutos",
    "z. B. 45": "p. ej. 45",
    "Figurenbild (Bildadresse, optional)": "Imagen de figura (URL, opcional)",
    "https://… oder /local/…": "https://… o /local/…",
    "Oder Bild direkt vom Gerät auswählen": "O selecciona una imagen de tu dispositivo",
    "JPG, PNG oder WebP · maximal 2 MB": "JPG, PNG o WebP · máximo 2 MB",
    "Tonies suchen …": "Buscar Tonies…",
    "Bibliothek wird geladen …": "Cargando biblioteca…",
    "Noch keine Tonies gespeichert. Stelle eine Figur auf die Toniebox, damit sie automatisch hier erscheint.": "Todavía no hay Tonies guardados. Coloca una figura sobre la Toniebox para añadirla automáticamente.",
    "Zuletzt gehört: ": "Última reproducción: ",
    "Schon ": "Detectado ",
    "× erkannt": "×",
    "Zuletzt erkannt: ": "Última detección: ",
    "Tonie wirklich aus deiner Bibliothek löschen? Er wird beim erneuten Auflegen wieder hinzugefügt.": "¿Eliminar este Tonie de la biblioteca? Se añadirá otra vez al colocarlo sobre la caja.",
    "Ja, löschen": "Sí, eliminar",
    "Deine Figuren – automatisch gesammelt": "Tus figuras – recopiladas automáticamente",
    " – Bearbeiten möglich": " – Edición disponible",
    "Die Tonie-Bibliothek wird direkt in der Dashboard-Karte verwaltet. Hier musst du nichts einstellen.": "Gestiona la biblioteca Tonie directamente en la tarjeta del panel. No necesitas configurar nada aquí.",
    "Hörproben werden im Katalog geprüft …": "Buscando muestras de audio en el catálogo…",
    "Hörproben-Katalog vorübergehend nicht erreichbar. Ein neuer Versuch folgt automatisch.": "Catálogo de muestras temporalmente no disponible. Se volverá a intentar automáticamente.",
    "Für diese Tonies ist im Katalog derzeit keine zugeordnete Hörprobe verfügbar.": "El catálogo no tiene muestras asociadas a estos Tonies.",
    "Bitte die Integration in HACS aktualisieren und Home Assistant neu starten.": "Actualiza la integración en HACS y reinicia Home Assistant.",
    "Karte konnte nicht aktualisiert werden. Dashboard bitte neu öffnen.": "No se pudo actualizar la tarjeta. Abre de nuevo el panel.",
    "Hörprobe derzeit nicht erreichbar.": "Muestra de audio no disponible actualmente.",
    "Tonie-Bibliothek nicht bereit": "Biblioteca Tonie no preparada",
    "Nur Administratoren dürfen Tonies hinzufügen oder bearbeiten": "Solo los administradores pueden añadir o editar Tonies",
    "Bildspeicher nicht bereit": "Almacenamiento de imágenes no preparado",
    "Bild zu groß (maximal 2 MB)": "Imagen demasiado grande (máximo 2 MB)",
    "Bitte ein JPG-, PNG- oder WebP-Bild auswählen": "Selecciona una imagen JPG, PNG o WebP",
    "Bilddatei konnte nicht gelesen werden": "No se pudo leer el archivo de imagen",
    "Bild muss kleiner als 2 MB sein": "La imagen debe ser inferior a 2 MB",
    "Ungültige Bilddatei": "Archivo de imagen no válido",
    "Ungültige Audio-ID": "ID de audio no válido",
    "Titel darf maximal 200 Zeichen haben": "El título no debe superar los 200 caracteres",
    "Bildadresse muss http(s) oder /local/ verwenden": "La URL de imagen debe usar http(s) o /local/",
    "Laufzeit muss zwischen 0 und 86400 Sekunden liegen": "La duración debe estar entre 0 y 86400 segundos",
    "invalid_backup": "Copia no válida o dañada. Selecciona una copia ZIP de TeddyCloud.",
    "backup_too_large": "Copia demasiado grande. Máximo 32 MB ZIP y 64 MB descomprimidos.",
    "backup_image_missing": "Falta una imagen guardada. Corrige la entrada y vuelve a realizar la copia.",
    "backup_busy": "Demasiadas vistas previas. Inténtalo más tarde.",
    "backup_preview_expired": "Vista previa caducada. Comprueba la copia de nuevo.",
    "backup_library_changed": "La biblioteca cambió tras la vista previa. Compruébala de nuevo.",
    "not_ready": "Biblioteca no preparada. Inténtalo de nuevo.",
    "backup_not_available": "La copia requiere una sesión de administrador activa.",
    "backup_failed": "Error de copia de seguridad. Consulta los registros."
  },
  "it": {
    "Licht": "Luce",
    "Tonie-Farbe": "Colore del Tonie",
    "Lichtfarbe": "Colore della luce",
    "Helligkeit": "Luminosità",
    "Licht einschalten": "Accendi luce",
    "Licht ausschalten": "Spegni luce",
    "Tonie-Lichtautomatik": "Illuminazione automatica Tonie",
    "Automatik einschalten": "Attiva automazione",
    "Automatik ausschalten": "Disattiva automazione",
    "Wiedergabestatus": "Stato riproduzione",
    "Ladestation": "Base di ricarica",
    "Laufzeit / Fortschritt": "Durata / avanzamento",
    "Aktuelle Lautstärke": "Volume attuale",
    "Lautsprecher-Limit": "Limite altoparlante",
    "Kopfhörer-Limit": "Limite cuffie",
    "LED-Helligkeit": "Luminosità LED",
    "Toniebox offline": "Toniebox offline",
    "Keine Figur aufgestellt": "Nessuna statuina posizionata",
    "Toniebox auswählen": "Seleziona Toniebox",
    "Unbekannter Tonie": "Tonie sconosciuto",
    "Unbekannt": "Sconosciuto",
    "unbekannt": "sconosciuto",
    "Aus": "Spento",
    "Gedimmt": "Attenuato",
    "An": "Acceso",
    "Laufzeit unbekannt": "Durata sconosciuta",
    "Großes Ohr": "Orecchio grande",
    "Kleines Ohr": "Orecchio piccolo",
    "Toniebox-Einstellungen": "Impostazioni Toniebox",
    "Alles": "Tutto",
    "Musik": "Musica",
    "Bild und Titel": "Immagine e titolo",
    "Kompakt": "Compatto",
    "Großes Bild": "Immagine grande",
    "Kacheln": "Riquadri",
    "Einstellungen": "Impostazioni",
    "Selbst gestalten": "Personalizza",
    "Anordnung": "Disposizione",
    "Untereinander": "In verticale",
    "Spalten": "Colonne",
    "Automatisch": "Automatico",
    "Nur Coverbild": "Solo copertina",
    "Volle Breite": "Larghezza intera",
    "Tonie bearbeiten": "Modifica Tonie",
    "Tonie hinzufügen": "Aggiungi Tonie",
    "Technische Details": "Dettagli tecnici",
    "Titel": "Titolo",
    "Abbrechen": "Annulla",
    "Änderungen speichern": "Salva modifiche",
    "Tonie suchen": "Cerca Tonie",
    "Bearbeiten": "Modifica",
    "Löschen": "Elimina",
    "Meine Tonie-Bibliothek": "La mia biblioteca Tonie",
    "Hörprobe": "Anteprima audio",
    "Hörproben aktualisieren": "Aggiorna anteprime",
    "Sicherung herunterladen": "Scarica backup",
    "Sicherung importieren": "Importa backup",
    "Import-Vorschau": "Anteprima importazione",
    "Erneut prüfen": "Verifica di nuovo",
    "Import jetzt anwenden": "Applica importazione",
    "Gedrückt": "Premuto",
    "Nicht gedrückt": "Rilasciato",
    "Als Duplikat zusammenführen mit": "Unisci come duplicato di",
    " Min.": " min",
    "Bibliothek sichern und wiederherstellen": "Backup e ripristino della biblioteca",
    "ZIP mit Figuren, eigenen Angaben und gespeicherten Bildern. Maximal 32 MB. Vorhandene Angaben bleiben standardmäßig erhalten.": "ZIP con statuine, dati personalizzati e immagini salvate. Massimo 32 MB. I dati esistenti vengono conservati per impostazione predefinita.",
    "Sicherung wird verarbeitet …": "Elaborazione del backup…",
    "neu": "nuovo",
    "vorhanden": "esistente",
    "Konflikte": "conflitti",
    "Bilder": "immagini",
    "Bisher wurde nichts verändert. Ohne Überschreiben werden nur neue Figuren und fehlende Angaben ergänzt.": "Nessuna modifica effettuata. Senza sovrascrittura vengono aggiunte solo nuove statuine e informazioni mancanti.",
    "Vorhandene Angaben ausdrücklich mit der Sicherung überschreiben": "Sovrascrivi esplicitamente i dati esistenti con il backup",
    "Sicherung erfolgreich importiert": "Backup importato correttamente",
    "Noch keine Tonie-Farbe verfügbar": "Nessun colore Tonie disponibile",
    "Automatik ist aus – die Tonie-Farbe wird nicht übernommen": "Automazione disattivata – il colore Tonie non viene applicato",
    "Automatik ist eingeschaltet": "Automazione attiva",
    "Die ausgewählten Lampen unterstützen keine Farben": "Le luci selezionate non supportano i colori",
    "Lichtautomatik nicht erreichbar": "Illuminazione automatica non disponibile",
    "Licht nicht erreichbar": "Luce non disponibile",
    "Keine dimmbare Lampe ausgewählt": "Nessuna luce dimmerabile selezionata",
    "Licht in den Integrationseinstellungen auswählen": "Seleziona le luci nelle impostazioni dell’integrazione",
    "Lichtsteuerung fehlgeschlagen": "Controllo luci non riuscito",
    "Tonie-Bild oder Toniebox": "Immagine Tonie o Toniebox",
    "Titel und Boxname": "Titolo e nome della box",
    "Ohrtasten-Ereignisse": "Eventi dei pulsanti sulle orecchie",
    "Noch keine Titelinformationen": "Nessuna informazione sul titolo",
    "Keine aktuellen Meldungen": "Nessun aggiornamento recente",
    "Auf Ladestation": "Sulla base di ricarica",
    "Nicht auf Ladestation": "Non sulla base di ricarica",
    "Ladestatus unbekannt": "Stato di carica sconosciuto",
    "Tonie-Cover": "Copertina Tonie",
    "Toniebox mit Tonie-Figur": "Toniebox con statuina",
    "Erkanntes Tonie-Bild": "Immagine Tonie rilevata",
    "Tonie-Bild": "Immagine Tonie",
    "Einfach": "Singolo",
    "Doppelt": "Doppio",
    "Dreifach": "Triplo",
    "Noch kein Tastendruck": "Nessuna pressione rilevata",
    "Figur abgenommen": "Statuina rimossa",
    "Keine Wiedergabe gemeldet": "Nessuna riproduzione segnalata",
    "Wiedergabe gemeldet": "Riproduzione segnalata",
    "Fortschritt geschätzt": "Avanzamento stimato",
    "Laufzeit unbekannt – kann im Figurenkatalog ergänzt werden.": "Durata sconosciuta – puoi aggiungerla al catalogo delle statuine.",
    "Keine Bausteine ausgewählt – im Karteneditor auswählen.": "Nessuna sezione selezionata – scegli nell’editor.",
    "Laufzeitfortschritt geschätzt ab MQTT-Ereignis, kein echter Abspielpositionswert": "Avanzamento stimato dall’evento MQTT, non dalla posizione effettiva",
    "Toniebox und Einstellungen": "Toniebox e impostazioni",
    "Schmale Leiste": "Barra sottile",
    "Tonie im Mittelpunkt": "Tonie in primo piano",
    "Übersichtliche Kacheln": "Riquadri ordinati",
    "Alle wichtigen Infos": "Tutte le informazioni importanti",
    "Lautstärkelimits und LED": "Limiti volume e LED",
    "Eigene Bausteine wählen": "Scegli le tue sezioni",
    "1. Deine Toniebox": "1. La tua Toniebox",
    "Wähle die Toniebox aus. Mehr musst du dafür nicht einstellen.": "Seleziona la Toniebox. Non servono altre impostazioni.",
    "Keine Toniebox erkannt? Unten unter „Weitere Einstellungen“ kannst du die Entitäts-ID eingeben.": "Nessuna Toniebox rilevata? Inserisci l’ID entità in «Altre impostazioni» qui sotto.",
    "2. So soll deine Karte aussehen": "2. Scegli il layout della scheda",
    "Einfach eine Ansicht antippen – rechts siehst du sofort die Vorschau.": "Tocca un layout per vedere l’anteprima a destra.",
    "Dashboard-Ansicht wählen": "Scegli il layout della dashboard",
    "3. Deine Bausteine": "3. Le tue sezioni",
    "Wähle nur das aus, was du sehen möchtest.": "Seleziona solo ciò che vuoi vedere.",
    "Bausteine aktiv.": "sezioni attive.",
    "Für jeden Baustein kannst du rechts die Breite einstellen.": "Imposta la larghezza di ogni sezione a destra.",
    "Für eigene Breiten „Kacheln“ auswählen.": "Seleziona «Riquadri» per personalizzare le larghezze.",
    "Weitere Einstellungen (optional)": "Altre impostazioni (facoltative)",
    "Eigener Anzeigename": "Nome visualizzato personalizzato",
    "z. B. Kinderzimmer": "es. cameretta",
    "Toniebox-Farbe": "Colore della Toniebox",
    "Bild anzeigen als": "Mostra immagine come",
    "Figur auf Toniebox": "Statuina sulla Toniebox",
    "Toniebox mit Figur anzeigen": "Mostra Toniebox con statuina",
    "Entitäts-ID manuell eingeben (nur bei Bedarf)": "Inserisci manualmente l’ID entità (se necessario)",
    "TeddyCloud Karteneditor · Auswahl wird automatisch in die Kartenvorschau übernommen": "Editor TeddyCloud · Le modifiche appaiono automaticamente nell’anteprima",
    " Spalte": " colonna",
    " Spalten": " colonne",
    " Breite": " larghezza",
    " nach oben": " sposta su",
    " nach unten": " sposta giù",
    "Bitte ein JPG-, PNG- oder WebP-Bild unter 2 MB auswählen.": "Seleziona un’immagine JPG, PNG o WebP inferiore a 2 MB.",
    "Bild ausgewählt: ": "Immagine selezionata: ",
    "Bild konnte nicht geladen werden": "Impossibile caricare l’immagine",
    "Bibliothek nicht erreichbar. Ist die Integration aktualisiert und Home Assistant neu gestartet? ": "Biblioteca non disponibile. Hai aggiornato l’integrazione e riavviato Home Assistant? ",
    "Bitte eine gültige Audio-ID eingeben.": "Inserisci un ID audio valido.",
    "Bitte eine Laufzeit zwischen 0 und 1440 Minuten eingeben.": "Inserisci una durata tra 0 e 1440 minuti.",
    "Audio-ID des Tonies": "ID audio del Tonie",
    "Audio-ID": "ID audio",
    "Titel des Hörspiels": "Titolo della storia audio",
    "Hörspiellänge in Minuten": "Durata in minuti",
    "z. B. 45": "es. 45",
    "Figurenbild (Bildadresse, optional)": "Immagine statuina (URL, facoltativo)",
    "https://… oder /local/…": "https://… o /local/…",
    "Oder Bild direkt vom Gerät auswählen": "Oppure seleziona un’immagine dal dispositivo",
    "JPG, PNG oder WebP · maximal 2 MB": "JPG, PNG o WebP · massimo 2 MB",
    "Tonies suchen …": "Cerca Tonie…",
    "Bibliothek wird geladen …": "Caricamento biblioteca…",
    "Noch keine Tonies gespeichert. Stelle eine Figur auf die Toniebox, damit sie automatisch hier erscheint.": "Nessun Tonie salvato. Posiziona una statuina sulla Toniebox per aggiungerla automaticamente.",
    "Zuletzt gehört: ": "Ultimo ascolto: ",
    "Schon ": "Rilevato ",
    "× erkannt": "×",
    "Zuletzt erkannt: ": "Ultimo rilevamento: ",
    "Tonie wirklich aus deiner Bibliothek löschen? Er wird beim erneuten Auflegen wieder hinzugefügt.": "Eliminare questo Tonie dalla biblioteca? Verrà aggiunto di nuovo quando lo posizioni sulla box.",
    "Ja, löschen": "Sì, elimina",
    "Deine Figuren – automatisch gesammelt": "Le tue statuine – raccolte automaticamente",
    " – Bearbeiten möglich": " – Modifica disponibile",
    "Die Tonie-Bibliothek wird direkt in der Dashboard-Karte verwaltet. Hier musst du nichts einstellen.": "Gestisci la biblioteca Tonie direttamente nella scheda della dashboard. Non servono impostazioni qui.",
    "Hörproben werden im Katalog geprüft …": "Ricerca delle anteprime audio nel catalogo…",
    "Hörproben-Katalog vorübergehend nicht erreichbar. Ein neuer Versuch folgt automatisch.": "Catalogo delle anteprime temporaneamente non disponibile. Nuovo tentativo automatico.",
    "Für diese Tonies ist im Katalog derzeit keine zugeordnete Hörprobe verfügbar.": "Il catalogo non contiene anteprime associate a questi Tonie.",
    "Bitte die Integration in HACS aktualisieren und Home Assistant neu starten.": "Aggiorna l’integrazione in HACS e riavvia Home Assistant.",
    "Karte konnte nicht aktualisiert werden. Dashboard bitte neu öffnen.": "Impossibile aggiornare la scheda. Riapri la dashboard.",
    "Hörprobe derzeit nicht erreichbar.": "Anteprima audio non disponibile al momento.",
    "Tonie-Bibliothek nicht bereit": "Biblioteca Tonie non pronta",
    "Nur Administratoren dürfen Tonies hinzufügen oder bearbeiten": "Solo gli amministratori possono aggiungere o modificare Tonie",
    "Bildspeicher nicht bereit": "Archivio immagini non pronto",
    "Bild zu groß (maximal 2 MB)": "Immagine troppo grande (massimo 2 MB)",
    "Bitte ein JPG-, PNG- oder WebP-Bild auswählen": "Seleziona un’immagine JPG, PNG o WebP",
    "Bilddatei konnte nicht gelesen werden": "Impossibile leggere il file immagine",
    "Bild muss kleiner als 2 MB sein": "L’immagine deve essere inferiore a 2 MB",
    "Ungültige Bilddatei": "File immagine non valido",
    "Ungültige Audio-ID": "ID audio non valido",
    "Titel darf maximal 200 Zeichen haben": "Il titolo non deve superare 200 caratteri",
    "Bildadresse muss http(s) oder /local/ verwenden": "L’URL dell’immagine deve usare http(s) o /local/",
    "Laufzeit muss zwischen 0 und 86400 Sekunden liegen": "La durata deve essere tra 0 e 86400 secondi",
    "invalid_backup": "Backup non valido o danneggiato. Seleziona un backup ZIP TeddyCloud.",
    "backup_too_large": "Backup troppo grande. Massimo 32 MB ZIP e 64 MB decompressi.",
    "backup_image_missing": "Manca un’immagine salvata. Correggi la voce e ripeti il backup.",
    "backup_busy": "Troppe anteprime. Riprova più tardi.",
    "backup_preview_expired": "Anteprima scaduta. Controlla di nuovo il backup.",
    "backup_library_changed": "La biblioteca è cambiata dopo l’anteprima. Controlla di nuovo.",
    "not_ready": "Biblioteca non pronta. Riprova.",
    "backup_not_available": "Il backup richiede una sessione amministratore attiva.",
    "backup_failed": "Backup non riuscito. Controlla i registri."
  },
  "nl": {
    "Licht": "Licht",
    "Tonie-Farbe": "Tonie-kleur",
    "Lichtfarbe": "Lichtkleur",
    "Helligkeit": "Helderheid",
    "Licht einschalten": "Licht inschakelen",
    "Licht ausschalten": "Licht uitschakelen",
    "Tonie-Lichtautomatik": "Automatische Tonie-verlichting",
    "Automatik einschalten": "Automatisering inschakelen",
    "Automatik ausschalten": "Automatisering uitschakelen",
    "Wiedergabestatus": "Afspeelstatus",
    "Ladestation": "Laadstation",
    "Laufzeit / Fortschritt": "Duur / voortgang",
    "Aktuelle Lautstärke": "Huidig volume",
    "Lautsprecher-Limit": "Luidsprekerlimiet",
    "Kopfhörer-Limit": "Hoofdtelefoonlimiet",
    "LED-Helligkeit": "LED-helderheid",
    "Toniebox offline": "Toniebox offline",
    "Keine Figur aufgestellt": "Geen figuurtje geplaatst",
    "Toniebox auswählen": "Toniebox selecteren",
    "Unbekannter Tonie": "Onbekende Tonie",
    "Unbekannt": "Onbekend",
    "unbekannt": "onbekend",
    "Aus": "Uit",
    "Gedimmt": "Gedimd",
    "An": "Aan",
    "Laufzeit unbekannt": "Duur onbekend",
    "Großes Ohr": "Groot oor",
    "Kleines Ohr": "Klein oor",
    "Toniebox-Einstellungen": "Toniebox-instellingen",
    "Alles": "Alles",
    "Musik": "Muziek",
    "Bild und Titel": "Afbeelding en titel",
    "Kompakt": "Compact",
    "Großes Bild": "Grote afbeelding",
    "Kacheln": "Tegels",
    "Einstellungen": "Instellingen",
    "Selbst gestalten": "Aanpassen",
    "Anordnung": "Indeling",
    "Untereinander": "Onder elkaar",
    "Spalten": "Kolommen",
    "Automatisch": "Automatisch",
    "Nur Coverbild": "Alleen omslag",
    "Volle Breite": "Volledige breedte",
    "Tonie bearbeiten": "Tonie bewerken",
    "Tonie hinzufügen": "Tonie toevoegen",
    "Technische Details": "Technische details",
    "Titel": "Titel",
    "Abbrechen": "Annuleren",
    "Änderungen speichern": "Wijzigingen opslaan",
    "Tonie suchen": "Tonies zoeken",
    "Bearbeiten": "Bewerken",
    "Löschen": "Verwijderen",
    "Meine Tonie-Bibliothek": "Mijn Tonie-bibliotheek",
    "Hörprobe": "Audiofragment",
    "Hörproben aktualisieren": "Audiofragmenten vernieuwen",
    "Sicherung herunterladen": "Back-up downloaden",
    "Sicherung importieren": "Back-up importeren",
    "Import-Vorschau": "Importvoorbeeld",
    "Erneut prüfen": "Opnieuw controleren",
    "Import jetzt anwenden": "Import toepassen",
    "Gedrückt": "Ingedrukt",
    "Nicht gedrückt": "Losgelaten",
    "Als Duplikat zusammenführen mit": "Samenvoegen als duplicaat van",
    " Min.": " min",
    "Bibliothek sichern und wiederherstellen": "Bibliotheek back-uppen en herstellen",
    "ZIP mit Figuren, eigenen Angaben und gespeicherten Bildern. Maximal 32 MB. Vorhandene Angaben bleiben standardmäßig erhalten.": "ZIP met figuren, eigen gegevens en opgeslagen afbeeldingen. Maximaal 32 MB. Bestaande gegevens blijven standaard behouden.",
    "Sicherung wird verarbeitet …": "Back-up wordt verwerkt…",
    "neu": "nieuw",
    "vorhanden": "bestaand",
    "Konflikte": "conflicten",
    "Bilder": "afbeeldingen",
    "Bisher wurde nichts verändert. Ohne Überschreiben werden nur neue Figuren und fehlende Angaben ergänzt.": "Er is niets gewijzigd. Zonder overschrijven worden alleen nieuwe figuren en ontbrekende gegevens toegevoegd.",
    "Vorhandene Angaben ausdrücklich mit der Sicherung überschreiben": "Bestaande gegevens expliciet overschrijven met de back-up",
    "Sicherung erfolgreich importiert": "Back-up succesvol geïmporteerd",
    "Noch keine Tonie-Farbe verfügbar": "Nog geen Tonie-kleur beschikbaar",
    "Automatik ist aus – die Tonie-Farbe wird nicht übernommen": "Automatisering uit – Tonie-kleur wordt niet toegepast",
    "Automatik ist eingeschaltet": "Automatisering ingeschakeld",
    "Die ausgewählten Lampen unterstützen keine Farben": "De geselecteerde lampen ondersteunen geen kleuren",
    "Lichtautomatik nicht erreichbar": "Automatische verlichting niet beschikbaar",
    "Licht nicht erreichbar": "Licht niet beschikbaar",
    "Keine dimmbare Lampe ausgewählt": "Geen dimbare lamp geselecteerd",
    "Licht in den Integrationseinstellungen auswählen": "Selecteer lampen in de integratie-instellingen",
    "Lichtsteuerung fehlgeschlagen": "Lichtbediening mislukt",
    "Tonie-Bild oder Toniebox": "Tonie-afbeelding of Toniebox",
    "Titel und Boxname": "Titel en boxnaam",
    "Ohrtasten-Ereignisse": "Oorknopgebeurtenissen",
    "Noch keine Titelinformationen": "Nog geen titelinformatie",
    "Keine aktuellen Meldungen": "Geen recente meldingen",
    "Auf Ladestation": "Op laadstation",
    "Nicht auf Ladestation": "Niet op laadstation",
    "Ladestatus unbekannt": "Laadstatus onbekend",
    "Tonie-Cover": "Tonie-omslag",
    "Toniebox mit Tonie-Figur": "Toniebox met figuurtje",
    "Erkanntes Tonie-Bild": "Herkende Tonie-afbeelding",
    "Tonie-Bild": "Tonie-afbeelding",
    "Einfach": "Enkel",
    "Doppelt": "Dubbel",
    "Dreifach": "Drievoudig",
    "Noch kein Tastendruck": "Nog geen knopdruk",
    "Figur abgenommen": "Figuurtje verwijderd",
    "Keine Wiedergabe gemeldet": "Geen afspelen gemeld",
    "Wiedergabe gemeldet": "Afspelen gemeld",
    "Fortschritt geschätzt": "Geschatte voortgang",
    "Laufzeit unbekannt – kann im Figurenkatalog ergänzt werden.": "Duur onbekend – je kunt deze in de figurencatalogus aanvullen.",
    "Keine Bausteine ausgewählt – im Karteneditor auswählen.": "Geen onderdelen geselecteerd – kies ze in de kaarteditor.",
    "Laufzeitfortschritt geschätzt ab MQTT-Ereignis, kein echter Abspielpositionswert": "Voortgang geschat vanaf MQTT-gebeurtenis, niet de echte afspeelpositie",
    "Toniebox und Einstellungen": "Toniebox en instellingen",
    "Schmale Leiste": "Smalle balk",
    "Tonie im Mittelpunkt": "Tonie centraal",
    "Übersichtliche Kacheln": "Overzichtelijke tegels",
    "Alle wichtigen Infos": "Alle belangrijke informatie",
    "Lautstärkelimits und LED": "Volumelimieten en LED",
    "Eigene Bausteine wählen": "Eigen onderdelen kiezen",
    "1. Deine Toniebox": "1. Je Toniebox",
    "Wähle die Toniebox aus. Mehr musst du dafür nicht einstellen.": "Selecteer je Toniebox. Meer instellingen zijn niet nodig.",
    "Keine Toniebox erkannt? Unten unter „Weitere Einstellungen“ kannst du die Entitäts-ID eingeben.": "Geen Toniebox gevonden? Voer de entiteits-ID in bij ‘Meer instellingen’ hieronder.",
    "2. So soll deine Karte aussehen": "2. Kies je kaartindeling",
    "Einfach eine Ansicht antippen – rechts siehst du sofort die Vorschau.": "Tik op een indeling voor een voorbeeld rechts.",
    "Dashboard-Ansicht wählen": "Dashboardindeling kiezen",
    "3. Deine Bausteine": "3. Je onderdelen",
    "Wähle nur das aus, was du sehen möchtest.": "Selecteer alleen wat je wilt zien.",
    "Bausteine aktiv.": "onderdelen actief.",
    "Für jeden Baustein kannst du rechts die Breite einstellen.": "Stel rechts de breedte van elk onderdeel in.",
    "Für eigene Breiten „Kacheln“ auswählen.": "Kies ‘Tegels’ om breedtes aan te passen.",
    "Weitere Einstellungen (optional)": "Meer instellingen (optioneel)",
    "Eigener Anzeigename": "Eigen weergavenaam",
    "z. B. Kinderzimmer": "bijv. kinderkamer",
    "Toniebox-Farbe": "Toniebox-kleur",
    "Bild anzeigen als": "Afbeelding weergeven als",
    "Figur auf Toniebox": "Figuurtje op Toniebox",
    "Toniebox mit Figur anzeigen": "Toniebox met figuurtje tonen",
    "Entitäts-ID manuell eingeben (nur bei Bedarf)": "Entiteits-ID handmatig invoeren (indien nodig)",
    "TeddyCloud Karteneditor · Auswahl wird automatisch in die Kartenvorschau übernommen": "TeddyCloud-kaarteditor · Wijzigingen verschijnen automatisch in het voorbeeld",
    " Spalte": " kolom",
    " Spalten": " kolommen",
    " Breite": " breedte",
    " nach oben": " omhoog",
    " nach unten": " omlaag",
    "Bitte ein JPG-, PNG- oder WebP-Bild unter 2 MB auswählen.": "Selecteer een JPG-, PNG- of WebP-afbeelding kleiner dan 2 MB.",
    "Bild ausgewählt: ": "Afbeelding geselecteerd: ",
    "Bild konnte nicht geladen werden": "Afbeelding kon niet worden geladen",
    "Bibliothek nicht erreichbar. Ist die Integration aktualisiert und Home Assistant neu gestartet? ": "Bibliotheek niet beschikbaar. Heb je de integratie bijgewerkt en Home Assistant herstart? ",
    "Bitte eine gültige Audio-ID eingeben.": "Voer een geldige audio-ID in.",
    "Bitte eine Laufzeit zwischen 0 und 1440 Minuten eingeben.": "Voer een duur tussen 0 en 1440 minuten in.",
    "Audio-ID des Tonies": "Audio-ID van Tonie",
    "Audio-ID": "Audio-ID",
    "Titel des Hörspiels": "Titel van het luisterverhaal",
    "Hörspiellänge in Minuten": "Duur in minuten",
    "z. B. 45": "bijv. 45",
    "Figurenbild (Bildadresse, optional)": "Figuurafbeelding (URL, optioneel)",
    "https://… oder /local/…": "https://… of /local/…",
    "Oder Bild direkt vom Gerät auswählen": "Of selecteer een afbeelding op je apparaat",
    "JPG, PNG oder WebP · maximal 2 MB": "JPG, PNG of WebP · maximaal 2 MB",
    "Tonies suchen …": "Tonies zoeken…",
    "Bibliothek wird geladen …": "Bibliotheek laden…",
    "Noch keine Tonies gespeichert. Stelle eine Figur auf die Toniebox, damit sie automatisch hier erscheint.": "Nog geen Tonies opgeslagen. Plaats een figuurtje op de Toniebox om het automatisch toe te voegen.",
    "Zuletzt gehört: ": "Laatst afgespeeld: ",
    "Schon ": "Herkend ",
    "× erkannt": "×",
    "Zuletzt erkannt: ": "Laatst herkend: ",
    "Tonie wirklich aus deiner Bibliothek löschen? Er wird beim erneuten Auflegen wieder hinzugefügt.": "Deze Tonie uit je bibliotheek verwijderen? Hij wordt opnieuw toegevoegd zodra je hem op de box plaatst.",
    "Ja, löschen": "Ja, verwijderen",
    "Deine Figuren – automatisch gesammelt": "Je figuren – automatisch verzameld",
    " – Bearbeiten möglich": " – Bewerken mogelijk",
    "Die Tonie-Bibliothek wird direkt in der Dashboard-Karte verwaltet. Hier musst du nichts einstellen.": "Beheer je Tonie-bibliotheek rechtstreeks in de dashboardkaart. Hier zijn geen instellingen nodig.",
    "Hörproben werden im Katalog geprüft …": "Audiofragmenten in de catalogus zoeken…",
    "Hörproben-Katalog vorübergehend nicht erreichbar. Ein neuer Versuch folgt automatisch.": "Catalogus tijdelijk niet beschikbaar. Er volgt automatisch een nieuwe poging.",
    "Für diese Tonies ist im Katalog derzeit keine zugeordnete Hörprobe verfügbar.": "De catalogus bevat momenteel geen bijbehorende fragmenten.",
    "Bitte die Integration in HACS aktualisieren und Home Assistant neu starten.": "Werk de integratie bij in HACS en herstart Home Assistant.",
    "Karte konnte nicht aktualisiert werden. Dashboard bitte neu öffnen.": "Kaart kon niet worden bijgewerkt. Open het dashboard opnieuw.",
    "Hörprobe derzeit nicht erreichbar.": "Audiofragment momenteel niet beschikbaar.",
    "Tonie-Bibliothek nicht bereit": "Tonie-bibliotheek niet gereed",
    "Nur Administratoren dürfen Tonies hinzufügen oder bearbeiten": "Alleen beheerders mogen Tonies toevoegen of bewerken",
    "Bildspeicher nicht bereit": "Afbeeldingsopslag niet gereed",
    "Bild zu groß (maximal 2 MB)": "Afbeelding te groot (maximaal 2 MB)",
    "Bitte ein JPG-, PNG- oder WebP-Bild auswählen": "Selecteer een JPG-, PNG- of WebP-afbeelding",
    "Bilddatei konnte nicht gelesen werden": "Afbeeldingsbestand kon niet worden gelezen",
    "Bild muss kleiner als 2 MB sein": "Afbeelding moet kleiner zijn dan 2 MB",
    "Ungültige Bilddatei": "Ongeldig afbeeldingsbestand",
    "Ungültige Audio-ID": "Ongeldige audio-ID",
    "Titel darf maximal 200 Zeichen haben": "Titel mag maximaal 200 tekens bevatten",
    "Bildadresse muss http(s) oder /local/ verwenden": "Afbeeldings-URL moet http(s) of /local/ gebruiken",
    "Laufzeit muss zwischen 0 und 86400 Sekunden liegen": "Duur moet tussen 0 en 86400 seconden liggen",
    "invalid_backup": "Ongeldige of beschadigde back-up. Selecteer een TeddyCloud ZIP-back-up.",
    "backup_too_large": "Back-up te groot. Maximaal 32 MB ZIP en 64 MB uitgepakt.",
    "backup_image_missing": "Een opgeslagen afbeelding ontbreekt. Corrigeer de invoer en probeer opnieuw.",
    "backup_busy": "Te veel voorbeelden. Probeer later opnieuw.",
    "backup_preview_expired": "Voorbeeld verlopen. Controleer de back-up opnieuw.",
    "backup_library_changed": "Bibliotheek gewijzigd sinds het voorbeeld. Controleer opnieuw.",
    "not_ready": "Bibliotheek nog niet gereed. Probeer opnieuw.",
    "backup_not_available": "Back-up vereist een actieve beheerderssessie.",
    "backup_failed": "Back-up mislukt. Controleer de logboeken."
  },
  "pl": {
    "Licht": "Światło",
    "Tonie-Farbe": "Kolor Tonie",
    "Lichtfarbe": "Kolor światła",
    "Helligkeit": "Jasność",
    "Licht einschalten": "Włącz światło",
    "Licht ausschalten": "Wyłącz światło",
    "Tonie-Lichtautomatik": "Automatyczne oświetlenie Tonie",
    "Automatik einschalten": "Włącz automatykę",
    "Automatik ausschalten": "Wyłącz automatykę",
    "Wiedergabestatus": "Stan odtwarzania",
    "Ladestation": "Stacja ładowania",
    "Laufzeit / Fortschritt": "Czas / postęp",
    "Aktuelle Lautstärke": "Bieżąca głośność",
    "Lautsprecher-Limit": "Limit głośnika",
    "Kopfhörer-Limit": "Limit słuchawek",
    "LED-Helligkeit": "Jasność LED",
    "Toniebox offline": "Toniebox offline",
    "Keine Figur aufgestellt": "Nie ustawiono figurki",
    "Toniebox auswählen": "Wybierz Toniebox",
    "Unbekannter Tonie": "Nieznany Tonie",
    "Unbekannt": "Nieznany",
    "unbekannt": "nieznany",
    "Aus": "Wył.",
    "Gedimmt": "Przyciemnione",
    "An": "Wł.",
    "Laufzeit unbekannt": "Nieznany czas",
    "Großes Ohr": "Duże ucho",
    "Kleines Ohr": "Małe ucho",
    "Toniebox-Einstellungen": "Ustawienia Toniebox",
    "Alles": "Wszystko",
    "Musik": "Muzyka",
    "Bild und Titel": "Obraz i tytuł",
    "Kompakt": "Kompaktowy",
    "Großes Bild": "Duży obraz",
    "Kacheln": "Kafelki",
    "Einstellungen": "Ustawienia",
    "Selbst gestalten": "Dostosuj",
    "Anordnung": "Układ",
    "Untereinander": "Pionowo",
    "Spalten": "Kolumny",
    "Automatisch": "Automatycznie",
    "Nur Coverbild": "Tylko okładka",
    "Volle Breite": "Pełna szerokość",
    "Tonie bearbeiten": "Edytuj Tonie",
    "Tonie hinzufügen": "Dodaj Tonie",
    "Technische Details": "Szczegóły techniczne",
    "Titel": "Tytuł",
    "Abbrechen": "Anuluj",
    "Änderungen speichern": "Zapisz zmiany",
    "Tonie suchen": "Szukaj Tonie",
    "Bearbeiten": "Edytuj",
    "Löschen": "Usuń",
    "Meine Tonie-Bibliothek": "Moja biblioteka Tonie",
    "Hörprobe": "Próbka audio",
    "Hörproben aktualisieren": "Odśwież próbki",
    "Sicherung herunterladen": "Pobierz kopię zapasową",
    "Sicherung importieren": "Importuj kopię zapasową",
    "Import-Vorschau": "Podgląd importu",
    "Erneut prüfen": "Sprawdź ponownie",
    "Import jetzt anwenden": "Zastosuj import",
    "Gedrückt": "Naciśnięty",
    "Nicht gedrückt": "Zwolniony",
    "Als Duplikat zusammenführen mit": "Połącz jako duplikat",
    " Min.": " min",
    "Bibliothek sichern und wiederherstellen": "Kopia zapasowa i przywracanie biblioteki",
    "ZIP mit Figuren, eigenen Angaben und gespeicherten Bildern. Maximal 32 MB. Vorhandene Angaben bleiben standardmäßig erhalten.": "ZIP z figurkami, własnymi danymi i zapisanymi obrazami. Maksymalnie 32 MB. Istniejące dane są domyślnie zachowywane.",
    "Sicherung wird verarbeitet …": "Przetwarzanie kopii zapasowej…",
    "neu": "nowe",
    "vorhanden": "istniejące",
    "Konflikte": "konflikty",
    "Bilder": "obrazy",
    "Bisher wurde nichts verändert. Ohne Überschreiben werden nur neue Figuren und fehlende Angaben ergänzt.": "Nic nie zmieniono. Bez nadpisywania dodawane są tylko nowe figurki i brakujące dane.",
    "Vorhandene Angaben ausdrücklich mit der Sicherung überschreiben": "Jawnie nadpisz istniejące dane kopią zapasową",
    "Sicherung erfolgreich importiert": "Kopia zapasowa zaimportowana pomyślnie",
    "Noch keine Tonie-Farbe verfügbar": "Brak koloru Tonie",
    "Automatik ist aus – die Tonie-Farbe wird nicht übernommen": "Automatyka wyłączona – kolor Tonie nie jest stosowany",
    "Automatik ist eingeschaltet": "Automatyka włączona",
    "Die ausgewählten Lampen unterstützen keine Farben": "Wybrane lampy nie obsługują kolorów",
    "Lichtautomatik nicht erreichbar": "Automatyczne oświetlenie niedostępne",
    "Licht nicht erreichbar": "Oświetlenie niedostępne",
    "Keine dimmbare Lampe ausgewählt": "Nie wybrano lampy z regulacją jasności",
    "Licht in den Integrationseinstellungen auswählen": "Wybierz lampy w ustawieniach integracji",
    "Lichtsteuerung fehlgeschlagen": "Sterowanie światłem nie powiodło się",
    "Tonie-Bild oder Toniebox": "Obraz Tonie lub Toniebox",
    "Titel und Boxname": "Tytuł i nazwa urządzenia",
    "Ohrtasten-Ereignisse": "Zdarzenia przycisków uszu",
    "Noch keine Titelinformationen": "Brak informacji o tytule",
    "Keine aktuellen Meldungen": "Brak aktualnych wiadomości",
    "Auf Ladestation": "Na stacji ładowania",
    "Nicht auf Ladestation": "Poza stacją ładowania",
    "Ladestatus unbekannt": "Nieznany stan ładowania",
    "Tonie-Cover": "Okładka Tonie",
    "Toniebox mit Tonie-Figur": "Toniebox z figurką",
    "Erkanntes Tonie-Bild": "Wykryty obraz Tonie",
    "Tonie-Bild": "Obraz Tonie",
    "Einfach": "Pojedyncze",
    "Doppelt": "Podwójne",
    "Dreifach": "Potrójne",
    "Noch kein Tastendruck": "Brak naciśnięć przycisku",
    "Figur abgenommen": "Figurka zdjęta",
    "Keine Wiedergabe gemeldet": "Brak zgłoszenia odtwarzania",
    "Wiedergabe gemeldet": "Zgłoszono odtwarzanie",
    "Fortschritt geschätzt": "Szacowany postęp",
    "Laufzeit unbekannt – kann im Figurenkatalog ergänzt werden.": "Nieznany czas – można uzupełnić go w katalogu figurek.",
    "Keine Bausteine ausgewählt – im Karteneditor auswählen.": "Nie wybrano sekcji – wybierz je w edytorze.",
    "Laufzeitfortschritt geschätzt ab MQTT-Ereignis, kein echter Abspielpositionswert": "Postęp szacowany od zdarzenia MQTT, nie rzeczywista pozycja odtwarzania",
    "Toniebox und Einstellungen": "Toniebox i ustawienia",
    "Schmale Leiste": "Wąski pasek",
    "Tonie im Mittelpunkt": "Tonie w centrum",
    "Übersichtliche Kacheln": "Przejrzyste kafelki",
    "Alle wichtigen Infos": "Wszystkie ważne informacje",
    "Lautstärkelimits und LED": "Limity głośności i LED",
    "Eigene Bausteine wählen": "Wybierz własne sekcje",
    "1. Deine Toniebox": "1. Twój Toniebox",
    "Wähle die Toniebox aus. Mehr musst du dafür nicht einstellen.": "Wybierz Toniebox. Inne ustawienia nie są potrzebne.",
    "Keine Toniebox erkannt? Unten unter „Weitere Einstellungen“ kannst du die Entitäts-ID eingeben.": "Nie wykryto Toniebox? Wpisz ID encji w sekcji „Więcej ustawień” poniżej.",
    "2. So soll deine Karte aussehen": "2. Wybierz układ karty",
    "Einfach eine Ansicht antippen – rechts siehst du sofort die Vorschau.": "Dotknij układu, aby zobaczyć podgląd po prawej.",
    "Dashboard-Ansicht wählen": "Wybierz układ panelu",
    "3. Deine Bausteine": "3. Twoje sekcje",
    "Wähle nur das aus, was du sehen möchtest.": "Wybierz tylko to, co chcesz widzieć.",
    "Bausteine aktiv.": "aktywnych sekcji.",
    "Für jeden Baustein kannst du rechts die Breite einstellen.": "Ustaw szerokość każdej sekcji po prawej.",
    "Für eigene Breiten „Kacheln“ auswählen.": "Wybierz „Kafelki”, aby dostosować szerokości.",
    "Weitere Einstellungen (optional)": "Więcej ustawień (opcjonalnie)",
    "Eigener Anzeigename": "Własna nazwa wyświetlana",
    "z. B. Kinderzimmer": "np. pokój dziecięcy",
    "Toniebox-Farbe": "Kolor Toniebox",
    "Bild anzeigen als": "Wyświetl obraz jako",
    "Figur auf Toniebox": "Figurka na Toniebox",
    "Toniebox mit Figur anzeigen": "Pokaż Toniebox z figurką",
    "Entitäts-ID manuell eingeben (nur bei Bedarf)": "Wpisz ID encji ręcznie (w razie potrzeby)",
    "TeddyCloud Karteneditor · Auswahl wird automatisch in die Kartenvorschau übernommen": "Edytor kart TeddyCloud · Zmiany automatycznie pojawiają się w podglądzie",
    " Spalte": " kolumna",
    " Spalten": " kolumny",
    " Breite": " szerokość",
    " nach oben": " w górę",
    " nach unten": " w dół",
    "Bitte ein JPG-, PNG- oder WebP-Bild unter 2 MB auswählen.": "Wybierz obraz JPG, PNG lub WebP mniejszy niż 2 MB.",
    "Bild ausgewählt: ": "Wybrany obraz: ",
    "Bild konnte nicht geladen werden": "Nie można wczytać obrazu",
    "Bibliothek nicht erreichbar. Ist die Integration aktualisiert und Home Assistant neu gestartet? ": "Biblioteka niedostępna. Czy zaktualizowano integrację i uruchomiono ponownie Home Assistant? ",
    "Bitte eine gültige Audio-ID eingeben.": "Wprowadź prawidłowy identyfikator audio.",
    "Bitte eine Laufzeit zwischen 0 und 1440 Minuten eingeben.": "Wprowadź czas od 0 do 1440 minut.",
    "Audio-ID des Tonies": "Identyfikator audio Tonie",
    "Audio-ID": "Identyfikator audio",
    "Titel des Hörspiels": "Tytuł słuchowiska",
    "Hörspiellänge in Minuten": "Czas w minutach",
    "z. B. 45": "np. 45",
    "Figurenbild (Bildadresse, optional)": "Obraz figurki (URL, opcjonalnie)",
    "https://… oder /local/…": "https://… lub /local/…",
    "Oder Bild direkt vom Gerät auswählen": "Lub wybierz obraz z urządzenia",
    "JPG, PNG oder WebP · maximal 2 MB": "JPG, PNG lub WebP · maksymalnie 2 MB",
    "Tonies suchen …": "Szukaj Tonie…",
    "Bibliothek wird geladen …": "Wczytywanie biblioteki…",
    "Noch keine Tonies gespeichert. Stelle eine Figur auf die Toniebox, damit sie automatisch hier erscheint.": "Brak zapisanych Tonie. Postaw figurkę na Toniebox, aby dodać ją automatycznie.",
    "Zuletzt gehört: ": "Ostatnio odtwarzane: ",
    "Schon ": "Wykryto ",
    "× erkannt": "×",
    "Zuletzt erkannt: ": "Ostatnio wykryto: ",
    "Tonie wirklich aus deiner Bibliothek löschen? Er wird beim erneuten Auflegen wieder hinzugefügt.": "Usunąć Tonie z biblioteki? Zostanie dodany ponownie po ustawieniu na urządzeniu.",
    "Ja, löschen": "Tak, usuń",
    "Deine Figuren – automatisch gesammelt": "Twoje figurki – zbierane automatycznie",
    " – Bearbeiten möglich": " – Możliwa edycja",
    "Die Tonie-Bibliothek wird direkt in der Dashboard-Karte verwaltet. Hier musst du nichts einstellen.": "Zarządzaj biblioteką Tonie bezpośrednio na karcie panelu. Tutaj nie trzeba nic ustawiać.",
    "Hörproben werden im Katalog geprüft …": "Sprawdzanie próbek audio w katalogu…",
    "Hörproben-Katalog vorübergehend nicht erreichbar. Ein neuer Versuch folgt automatisch.": "Katalog próbek tymczasowo niedostępny. Próba zostanie automatycznie ponowiona.",
    "Für diese Tonies ist im Katalog derzeit keine zugeordnete Hörprobe verfügbar.": "Katalog nie zawiera obecnie pasujących próbek.",
    "Bitte die Integration in HACS aktualisieren und Home Assistant neu starten.": "Zaktualizuj integrację w HACS i uruchom ponownie Home Assistant.",
    "Karte konnte nicht aktualisiert werden. Dashboard bitte neu öffnen.": "Nie można zaktualizować karty. Otwórz ponownie panel.",
    "Hörprobe derzeit nicht erreichbar.": "Próbka audio obecnie niedostępna.",
    "Tonie-Bibliothek nicht bereit": "Biblioteka Tonie niegotowa",
    "Nur Administratoren dürfen Tonies hinzufügen oder bearbeiten": "Tylko administratorzy mogą dodawać lub edytować Tonie",
    "Bildspeicher nicht bereit": "Magazyn obrazów niegotowy",
    "Bild zu groß (maximal 2 MB)": "Obraz za duży (maksymalnie 2 MB)",
    "Bitte ein JPG-, PNG- oder WebP-Bild auswählen": "Wybierz obraz JPG, PNG lub WebP",
    "Bilddatei konnte nicht gelesen werden": "Nie można odczytać pliku obrazu",
    "Bild muss kleiner als 2 MB sein": "Obraz musi być mniejszy niż 2 MB",
    "Ungültige Bilddatei": "Nieprawidłowy plik obrazu",
    "Ungültige Audio-ID": "Nieprawidłowy identyfikator audio",
    "Titel darf maximal 200 Zeichen haben": "Tytuł może mieć maksymalnie 200 znaków",
    "Bildadresse muss http(s) oder /local/ verwenden": "URL obrazu musi używać http(s) lub /local/",
    "Laufzeit muss zwischen 0 und 86400 Sekunden liegen": "Czas musi wynosić od 0 do 86400 sekund",
    "invalid_backup": "Nieprawidłowa lub uszkodzona kopia. Wybierz kopię ZIP TeddyCloud.",
    "backup_too_large": "Kopia za duża. Maksymalnie 32 MB ZIP i 64 MB po rozpakowaniu.",
    "backup_image_missing": "Brakuje zapisanego obrazu. Popraw wpis i ponów tworzenie kopii.",
    "backup_busy": "Za dużo podglądów. Spróbuj później.",
    "backup_preview_expired": "Podgląd wygasł. Sprawdź kopię ponownie.",
    "backup_library_changed": "Biblioteka zmieniła się od podglądu. Sprawdź ponownie.",
    "not_ready": "Biblioteka niegotowa. Spróbuj ponownie.",
    "backup_not_available": "Kopia wymaga aktywnej sesji administratora.",
    "backup_failed": "Tworzenie kopii nie powiodło się. Sprawdź dzienniki."
  },
  "pt": {
    "Licht": "Luz",
    "Tonie-Farbe": "Cor do Tonie",
    "Lichtfarbe": "Cor da luz",
    "Helligkeit": "Luminosidade",
    "Licht einschalten": "Ligar luz",
    "Licht ausschalten": "Desligar luz",
    "Tonie-Lichtautomatik": "Iluminação automática Tonie",
    "Automatik einschalten": "Ativar automatismo",
    "Automatik ausschalten": "Desativar automatismo",
    "Wiedergabestatus": "Estado de reprodução",
    "Ladestation": "Base de carregamento",
    "Laufzeit / Fortschritt": "Duração / progresso",
    "Aktuelle Lautstärke": "Volume atual",
    "Lautsprecher-Limit": "Limite do altifalante",
    "Kopfhörer-Limit": "Limite dos auscultadores",
    "LED-Helligkeit": "Luminosidade LED",
    "Toniebox offline": "Toniebox offline",
    "Keine Figur aufgestellt": "Nenhuma figura colocada",
    "Toniebox auswählen": "Selecionar Toniebox",
    "Unbekannter Tonie": "Tonie desconhecido",
    "Unbekannt": "Desconhecido",
    "unbekannt": "desconhecido",
    "Aus": "Desligado",
    "Gedimmt": "Atenuado",
    "An": "Ligado",
    "Laufzeit unbekannt": "Duração desconhecida",
    "Großes Ohr": "Orelha grande",
    "Kleines Ohr": "Orelha pequena",
    "Toniebox-Einstellungen": "Definições da Toniebox",
    "Alles": "Tudo",
    "Musik": "Música",
    "Bild und Titel": "Imagem e título",
    "Kompakt": "Compacto",
    "Großes Bild": "Imagem grande",
    "Kacheln": "Mosaicos",
    "Einstellungen": "Definições",
    "Selbst gestalten": "Personalizar",
    "Anordnung": "Disposição",
    "Untereinander": "Em coluna",
    "Spalten": "Colunas",
    "Automatisch": "Automático",
    "Nur Coverbild": "Apenas capa",
    "Volle Breite": "Largura total",
    "Tonie bearbeiten": "Editar Tonie",
    "Tonie hinzufügen": "Adicionar Tonie",
    "Technische Details": "Detalhes técnicos",
    "Titel": "Título",
    "Abbrechen": "Cancelar",
    "Änderungen speichern": "Guardar alterações",
    "Tonie suchen": "Pesquisar Tonies",
    "Bearbeiten": "Editar",
    "Löschen": "Eliminar",
    "Meine Tonie-Bibliothek": "A minha biblioteca Tonie",
    "Hörprobe": "Amostra de áudio",
    "Hörproben aktualisieren": "Atualizar amostras",
    "Sicherung herunterladen": "Transferir cópia de segurança",
    "Sicherung importieren": "Importar cópia de segurança",
    "Import-Vorschau": "Pré-visualização da importação",
    "Erneut prüfen": "Verificar novamente",
    "Import jetzt anwenden": "Aplicar importação",
    "Gedrückt": "Premido",
    "Nicht gedrückt": "Libertado",
    "Als Duplikat zusammenführen mit": "Unir como duplicado de",
    " Min.": " min",
    "Bibliothek sichern und wiederherstellen": "Cópia de segurança e restauro da biblioteca",
    "ZIP mit Figuren, eigenen Angaben und gespeicherten Bildern. Maximal 32 MB. Vorhandene Angaben bleiben standardmäßig erhalten.": "ZIP com figuras, dados personalizados e imagens guardadas. Máximo 32 MB. Os dados existentes são mantidos por predefinição.",
    "Sicherung wird verarbeitet …": "A processar cópia de segurança…",
    "neu": "novo",
    "vorhanden": "existente",
    "Konflikte": "conflitos",
    "Bilder": "imagens",
    "Bisher wurde nichts verändert. Ohne Überschreiben werden nur neue Figuren und fehlende Angaben ergänzt.": "Nada foi alterado. Sem substituição, apenas são acrescentadas figuras novas e informações em falta.",
    "Vorhandene Angaben ausdrücklich mit der Sicherung überschreiben": "Substituir explicitamente os dados existentes pelos da cópia",
    "Sicherung erfolgreich importiert": "Cópia importada com sucesso",
    "Noch keine Tonie-Farbe verfügbar": "Ainda não há cor Tonie disponível",
    "Automatik ist aus – die Tonie-Farbe wird nicht übernommen": "Automatismo desligado – a cor Tonie não é aplicada",
    "Automatik ist eingeschaltet": "Automatismo ativado",
    "Die ausgewählten Lampen unterstützen keine Farben": "As luzes selecionadas não suportam cores",
    "Lichtautomatik nicht erreichbar": "Iluminação automática indisponível",
    "Licht nicht erreichbar": "Luz indisponível",
    "Keine dimmbare Lampe ausgewählt": "Nenhuma luz regulável selecionada",
    "Licht in den Integrationseinstellungen auswählen": "Selecione as luzes nas definições da integração",
    "Lichtsteuerung fehlgeschlagen": "Falha no controlo da luz",
    "Tonie-Bild oder Toniebox": "Imagem Tonie ou Toniebox",
    "Titel und Boxname": "Título e nome da caixa",
    "Ohrtasten-Ereignisse": "Eventos dos botões das orelhas",
    "Noch keine Titelinformationen": "Ainda não há informações sobre o título",
    "Keine aktuellen Meldungen": "Sem atualizações recentes",
    "Auf Ladestation": "Na base de carregamento",
    "Nicht auf Ladestation": "Fora da base de carregamento",
    "Ladestatus unbekannt": "Estado de carregamento desconhecido",
    "Tonie-Cover": "Capa Tonie",
    "Toniebox mit Tonie-Figur": "Toniebox com figura",
    "Erkanntes Tonie-Bild": "Imagem Tonie detetada",
    "Tonie-Bild": "Imagem Tonie",
    "Einfach": "Simples",
    "Doppelt": "Duplo",
    "Dreifach": "Triplo",
    "Noch kein Tastendruck": "Nenhum botão premido ainda",
    "Figur abgenommen": "Figura retirada",
    "Keine Wiedergabe gemeldet": "Nenhuma reprodução comunicada",
    "Wiedergabe gemeldet": "Reprodução comunicada",
    "Fortschritt geschätzt": "Progresso estimado",
    "Laufzeit unbekannt – kann im Figurenkatalog ergänzt werden.": "Duração desconhecida – pode adicioná-la ao catálogo de figuras.",
    "Keine Bausteine ausgewählt – im Karteneditor auswählen.": "Nenhuma secção selecionada – escolha no editor.",
    "Laufzeitfortschritt geschätzt ab MQTT-Ereignis, kein echter Abspielpositionswert": "Progresso estimado a partir do evento MQTT, não a posição real de reprodução",
    "Toniebox und Einstellungen": "Toniebox e definições",
    "Schmale Leiste": "Barra estreita",
    "Tonie im Mittelpunkt": "Tonie em destaque",
    "Übersichtliche Kacheln": "Mosaicos organizados",
    "Alle wichtigen Infos": "Todas as informações importantes",
    "Lautstärkelimits und LED": "Limites de volume e LED",
    "Eigene Bausteine wählen": "Escolher as suas secções",
    "1. Deine Toniebox": "1. A sua Toniebox",
    "Wähle die Toniebox aus. Mehr musst du dafür nicht einstellen.": "Selecione a Toniebox. Não são necessárias outras definições.",
    "Keine Toniebox erkannt? Unten unter „Weitere Einstellungen“ kannst du die Entitäts-ID eingeben.": "Nenhuma Toniebox detetada? Introduza o ID de entidade em «Mais definições» abaixo.",
    "2. So soll deine Karte aussehen": "2. Escolha o esquema do cartão",
    "Einfach eine Ansicht antippen – rechts siehst du sofort die Vorschau.": "Toque num esquema para ver a pré-visualização à direita.",
    "Dashboard-Ansicht wählen": "Escolher esquema do painel",
    "3. Deine Bausteine": "3. As suas secções",
    "Wähle nur das aus, was du sehen möchtest.": "Selecione apenas o que pretende ver.",
    "Bausteine aktiv.": "secções ativas.",
    "Für jeden Baustein kannst du rechts die Breite einstellen.": "Defina a largura de cada secção à direita.",
    "Für eigene Breiten „Kacheln“ auswählen.": "Selecione «Mosaicos» para personalizar as larguras.",
    "Weitere Einstellungen (optional)": "Mais definições (opcional)",
    "Eigener Anzeigename": "Nome de apresentação personalizado",
    "z. B. Kinderzimmer": "p. ex. quarto das crianças",
    "Toniebox-Farbe": "Cor da Toniebox",
    "Bild anzeigen als": "Apresentar imagem como",
    "Figur auf Toniebox": "Figura sobre a Toniebox",
    "Toniebox mit Figur anzeigen": "Mostrar Toniebox com figura",
    "Entitäts-ID manuell eingeben (nur bei Bedarf)": "Introduzir ID de entidade manualmente (se necessário)",
    "TeddyCloud Karteneditor · Auswahl wird automatisch in die Kartenvorschau übernommen": "Editor TeddyCloud · As alterações aparecem automaticamente na pré-visualização",
    " Spalte": " coluna",
    " Spalten": " colunas",
    " Breite": " largura",
    " nach oben": " mover para cima",
    " nach unten": " mover para baixo",
    "Bitte ein JPG-, PNG- oder WebP-Bild unter 2 MB auswählen.": "Selecione uma imagem JPG, PNG ou WebP com menos de 2 MB.",
    "Bild ausgewählt: ": "Imagem selecionada: ",
    "Bild konnte nicht geladen werden": "Não foi possível carregar a imagem",
    "Bibliothek nicht erreichbar. Ist die Integration aktualisiert und Home Assistant neu gestartet? ": "Biblioteca indisponível. Atualizou a integração e reiniciou o Home Assistant? ",
    "Bitte eine gültige Audio-ID eingeben.": "Introduza um ID de áudio válido.",
    "Bitte eine Laufzeit zwischen 0 und 1440 Minuten eingeben.": "Introduza uma duração entre 0 e 1440 minutos.",
    "Audio-ID des Tonies": "ID de áudio do Tonie",
    "Audio-ID": "ID de áudio",
    "Titel des Hörspiels": "Título da história áudio",
    "Hörspiellänge in Minuten": "Duração em minutos",
    "z. B. 45": "p. ex. 45",
    "Figurenbild (Bildadresse, optional)": "Imagem da figura (URL, opcional)",
    "https://… oder /local/…": "https://… ou /local/…",
    "Oder Bild direkt vom Gerät auswählen": "Ou selecione uma imagem do dispositivo",
    "JPG, PNG oder WebP · maximal 2 MB": "JPG, PNG ou WebP · máximo 2 MB",
    "Tonies suchen …": "Pesquisar Tonies…",
    "Bibliothek wird geladen …": "A carregar biblioteca…",
    "Noch keine Tonies gespeichert. Stelle eine Figur auf die Toniebox, damit sie automatisch hier erscheint.": "Ainda não há Tonies guardados. Coloque uma figura na Toniebox para a adicionar automaticamente.",
    "Zuletzt gehört: ": "Última reprodução: ",
    "Schon ": "Detetado ",
    "× erkannt": "×",
    "Zuletzt erkannt: ": "Última deteção: ",
    "Tonie wirklich aus deiner Bibliothek löschen? Er wird beim erneuten Auflegen wieder hinzugefügt.": "Eliminar este Tonie da biblioteca? Será adicionado novamente quando o colocar na caixa.",
    "Ja, löschen": "Sim, eliminar",
    "Deine Figuren – automatisch gesammelt": "As suas figuras – recolhidas automaticamente",
    " – Bearbeiten möglich": " – Edição disponível",
    "Die Tonie-Bibliothek wird direkt in der Dashboard-Karte verwaltet. Hier musst du nichts einstellen.": "Faça a gestão da biblioteca Tonie diretamente no cartão do painel. Não precisa de configurar nada aqui.",
    "Hörproben werden im Katalog geprüft …": "A procurar amostras de áudio no catálogo…",
    "Hörproben-Katalog vorübergehend nicht erreichbar. Ein neuer Versuch folgt automatisch.": "Catálogo de amostras temporariamente indisponível. Será feita uma nova tentativa automática.",
    "Für diese Tonies ist im Katalog derzeit keine zugeordnete Hörprobe verfügbar.": "O catálogo não contém amostras associadas a estes Tonies.",
    "Bitte die Integration in HACS aktualisieren und Home Assistant neu starten.": "Atualize a integração no HACS e reinicie o Home Assistant.",
    "Karte konnte nicht aktualisiert werden. Dashboard bitte neu öffnen.": "Não foi possível atualizar o cartão. Abra novamente o painel.",
    "Hörprobe derzeit nicht erreichbar.": "Amostra de áudio indisponível de momento.",
    "Tonie-Bibliothek nicht bereit": "Biblioteca Tonie não está pronta",
    "Nur Administratoren dürfen Tonies hinzufügen oder bearbeiten": "Apenas administradores podem adicionar ou editar Tonies",
    "Bildspeicher nicht bereit": "Armazenamento de imagens não está pronto",
    "Bild zu groß (maximal 2 MB)": "Imagem demasiado grande (máximo 2 MB)",
    "Bitte ein JPG-, PNG- oder WebP-Bild auswählen": "Selecione uma imagem JPG, PNG ou WebP",
    "Bilddatei konnte nicht gelesen werden": "Não foi possível ler o ficheiro de imagem",
    "Bild muss kleiner als 2 MB sein": "A imagem deve ter menos de 2 MB",
    "Ungültige Bilddatei": "Ficheiro de imagem inválido",
    "Ungültige Audio-ID": "ID de áudio inválido",
    "Titel darf maximal 200 Zeichen haben": "O título não pode exceder 200 caracteres",
    "Bildadresse muss http(s) oder /local/ verwenden": "O URL da imagem deve usar http(s) ou /local/",
    "Laufzeit muss zwischen 0 und 86400 Sekunden liegen": "A duração deve estar entre 0 e 86400 segundos",
    "invalid_backup": "Cópia inválida ou danificada. Selecione uma cópia ZIP TeddyCloud.",
    "backup_too_large": "Cópia demasiado grande. Máximo 32 MB ZIP e 64 MB descomprimidos.",
    "backup_image_missing": "Falta uma imagem guardada. Corrija a entrada e repita a cópia.",
    "backup_busy": "Demasiadas pré-visualizações. Tente novamente mais tarde.",
    "backup_preview_expired": "Pré-visualização expirada. Verifique novamente a cópia.",
    "backup_library_changed": "A biblioteca mudou após a pré-visualização. Verifique novamente.",
    "not_ready": "Biblioteca ainda não está pronta. Tente novamente.",
    "backup_not_available": "A cópia requer uma sessão de administrador ativa.",
    "backup_failed": "Falha na cópia de segurança. Consulte os registos."
  },
  "cs": {
    "Licht": "Světlo",
    "Tonie-Farbe": "Barva Tonie",
    "Lichtfarbe": "Barva světla",
    "Helligkeit": "Jas",
    "Licht einschalten": "Zapnout světlo",
    "Licht ausschalten": "Vypnout světlo",
    "Tonie-Lichtautomatik": "Automatické osvětlení Tonie",
    "Automatik einschalten": "Zapnout automatiku",
    "Automatik ausschalten": "Vypnout automatiku",
    "Wiedergabestatus": "Stav přehrávání",
    "Ladestation": "Nabíjecí stanice",
    "Laufzeit / Fortschritt": "Délka / průběh",
    "Aktuelle Lautstärke": "Aktuální hlasitost",
    "Lautsprecher-Limit": "Limit reproduktoru",
    "Kopfhörer-Limit": "Limit sluchátek",
    "LED-Helligkeit": "Jas LED",
    "Toniebox offline": "Toniebox offline",
    "Keine Figur aufgestellt": "Žádná figurka",
    "Toniebox auswählen": "Vybrat Toniebox",
    "Unbekannter Tonie": "Neznámý Tonie",
    "Unbekannt": "Neznámý",
    "unbekannt": "neznámý",
    "Aus": "Vypnuto",
    "Gedimmt": "Ztlumeno",
    "An": "Zapnuto",
    "Laufzeit unbekannt": "Neznámá délka",
    "Großes Ohr": "Velké ucho",
    "Kleines Ohr": "Malé ucho",
    "Toniebox-Einstellungen": "Nastavení Tonieboxu",
    "Alles": "Vše",
    "Musik": "Hudba",
    "Bild und Titel": "Obrázek a název",
    "Kompakt": "Kompaktní",
    "Großes Bild": "Velký obrázek",
    "Kacheln": "Dlaždice",
    "Einstellungen": "Nastavení",
    "Selbst gestalten": "Přizpůsobit",
    "Anordnung": "Rozložení",
    "Untereinander": "Pod sebou",
    "Spalten": "Sloupce",
    "Automatisch": "Automaticky",
    "Nur Coverbild": "Pouze obal",
    "Volle Breite": "Plná šířka",
    "Tonie bearbeiten": "Upravit Tonie",
    "Tonie hinzufügen": "Přidat Tonie",
    "Technische Details": "Technické údaje",
    "Titel": "Název",
    "Abbrechen": "Zrušit",
    "Änderungen speichern": "Uložit změny",
    "Tonie suchen": "Hledat Tonie",
    "Bearbeiten": "Upravit",
    "Löschen": "Odstranit",
    "Meine Tonie-Bibliothek": "Moje knihovna Tonie",
    "Hörprobe": "Zvuková ukázka",
    "Hörproben aktualisieren": "Obnovit ukázky",
    "Sicherung herunterladen": "Stáhnout zálohu",
    "Sicherung importieren": "Importovat zálohu",
    "Import-Vorschau": "Náhled importu",
    "Erneut prüfen": "Zkontrolovat znovu",
    "Import jetzt anwenden": "Použít import",
    "Gedrückt": "Stisknuto",
    "Nicht gedrückt": "Uvolněno",
    "Als Duplikat zusammenführen mit": "Sloučit jako duplikát s",
    " Min.": " min",
    "Bibliothek sichern und wiederherstellen": "Zálohování a obnovení knihovny",
    "ZIP mit Figuren, eigenen Angaben und gespeicherten Bildern. Maximal 32 MB. Vorhandene Angaben bleiben standardmäßig erhalten.": "ZIP s figurkami, vlastními údaji a uloženými obrázky. Maximálně 32 MB. Stávající údaje se ve výchozím nastavení zachovají.",
    "Sicherung wird verarbeitet …": "Zpracování zálohy…",
    "neu": "nové",
    "vorhanden": "existující",
    "Konflikte": "konflikty",
    "Bilder": "obrázky",
    "Bisher wurde nichts verändert. Ohne Überschreiben werden nur neue Figuren und fehlende Angaben ergänzt.": "Nic nebylo změněno. Bez přepsání se přidají pouze nové figurky a chybějící údaje.",
    "Vorhandene Angaben ausdrücklich mit der Sicherung überschreiben": "Výslovně přepsat stávající údaje zálohou",
    "Sicherung erfolgreich importiert": "Záloha úspěšně importována",
    "Noch keine Tonie-Farbe verfügbar": "Barva Tonie zatím není k dispozici",
    "Automatik ist aus – die Tonie-Farbe wird nicht übernommen": "Automatika vypnuta – barva Tonie se nepoužije",
    "Automatik ist eingeschaltet": "Automatika zapnuta",
    "Die ausgewählten Lampen unterstützen keine Farben": "Vybraná světla nepodporují barvy",
    "Lichtautomatik nicht erreichbar": "Automatické osvětlení není dostupné",
    "Licht nicht erreichbar": "Světlo není dostupné",
    "Keine dimmbare Lampe ausgewählt": "Není vybráno žádné stmívatelné světlo",
    "Licht in den Integrationseinstellungen auswählen": "Vyberte světla v nastavení integrace",
    "Lichtsteuerung fehlgeschlagen": "Ovládání světla selhalo",
    "Tonie-Bild oder Toniebox": "Obrázek Tonie nebo Toniebox",
    "Titel und Boxname": "Název a jméno zařízení",
    "Ohrtasten-Ereignisse": "Události tlačítek na uších",
    "Noch keine Titelinformationen": "Zatím žádné informace o názvu",
    "Keine aktuellen Meldungen": "Žádné aktuální zprávy",
    "Auf Ladestation": "Na nabíjecí stanici",
    "Nicht auf Ladestation": "Mimo nabíjecí stanici",
    "Ladestatus unbekannt": "Neznámý stav nabíjení",
    "Tonie-Cover": "Obal Tonie",
    "Toniebox mit Tonie-Figur": "Toniebox s figurkou",
    "Erkanntes Tonie-Bild": "Rozpoznaný obrázek Tonie",
    "Tonie-Bild": "Obrázek Tonie",
    "Einfach": "Jednoduché",
    "Doppelt": "Dvojité",
    "Dreifach": "Trojité",
    "Noch kein Tastendruck": "Zatím žádné stisknutí tlačítka",
    "Figur abgenommen": "Figurka sejmuta",
    "Keine Wiedergabe gemeldet": "Přehrávání nenahlášeno",
    "Wiedergabe gemeldet": "Přehrávání nahlášeno",
    "Fortschritt geschätzt": "Odhadovaný průběh",
    "Laufzeit unbekannt – kann im Figurenkatalog ergänzt werden.": "Neznámá délka – lze ji doplnit v katalogu figurek.",
    "Keine Bausteine ausgewählt – im Karteneditor auswählen.": "Nejsou vybrány žádné sekce – vyberte je v editoru.",
    "Laufzeitfortschritt geschätzt ab MQTT-Ereignis, kein echter Abspielpositionswert": "Průběh odhadnutý od události MQTT, nikoli skutečná pozice přehrávání",
    "Toniebox und Einstellungen": "Toniebox a nastavení",
    "Schmale Leiste": "Úzká lišta",
    "Tonie im Mittelpunkt": "Tonie v centru pozornosti",
    "Übersichtliche Kacheln": "Přehledné dlaždice",
    "Alle wichtigen Infos": "Všechny důležité informace",
    "Lautstärkelimits und LED": "Limity hlasitosti a LED",
    "Eigene Bausteine wählen": "Vybrat vlastní sekce",
    "1. Deine Toniebox": "1. Váš Toniebox",
    "Wähle die Toniebox aus. Mehr musst du dafür nicht einstellen.": "Vyberte Toniebox. Další nastavení není potřeba.",
    "Keine Toniebox erkannt? Unten unter „Weitere Einstellungen“ kannst du die Entitäts-ID eingeben.": "Toniebox nebyl nalezen? Zadejte ID entity níže v části „Další nastavení“.",
    "2. So soll deine Karte aussehen": "2. Vyberte rozložení karty",
    "Einfach eine Ansicht antippen – rechts siehst du sofort die Vorschau.": "Klepnutím na rozložení zobrazíte náhled vpravo.",
    "Dashboard-Ansicht wählen": "Vybrat rozložení panelu",
    "3. Deine Bausteine": "3. Vaše sekce",
    "Wähle nur das aus, was du sehen möchtest.": "Vyberte jen to, co chcete vidět.",
    "Bausteine aktiv.": "aktivních sekcí.",
    "Für jeden Baustein kannst du rechts die Breite einstellen.": "Vpravo nastavte šířku jednotlivých sekcí.",
    "Für eigene Breiten „Kacheln“ auswählen.": "Pro vlastní šířky vyberte „Dlaždice“.",
    "Weitere Einstellungen (optional)": "Další nastavení (volitelné)",
    "Eigener Anzeigename": "Vlastní zobrazovaný název",
    "z. B. Kinderzimmer": "např. dětský pokoj",
    "Toniebox-Farbe": "Barva Tonieboxu",
    "Bild anzeigen als": "Zobrazit obrázek jako",
    "Figur auf Toniebox": "Figurka na Tonieboxu",
    "Toniebox mit Figur anzeigen": "Zobrazit Toniebox s figurkou",
    "Entitäts-ID manuell eingeben (nur bei Bedarf)": "Zadat ID entity ručně (v případě potřeby)",
    "TeddyCloud Karteneditor · Auswahl wird automatisch in die Kartenvorschau übernommen": "Editor karet TeddyCloud · Změny se automaticky projeví v náhledu",
    " Spalte": " sloupec",
    " Spalten": " sloupce",
    " Breite": " šířka",
    " nach oben": " nahoru",
    " nach unten": " dolů",
    "Bitte ein JPG-, PNG- oder WebP-Bild unter 2 MB auswählen.": "Vyberte obrázek JPG, PNG nebo WebP menší než 2 MB.",
    "Bild ausgewählt: ": "Vybraný obrázek: ",
    "Bild konnte nicht geladen werden": "Obrázek se nepodařilo načíst",
    "Bibliothek nicht erreichbar. Ist die Integration aktualisiert und Home Assistant neu gestartet? ": "Knihovna není dostupná. Aktualizovali jste integraci a restartovali Home Assistant? ",
    "Bitte eine gültige Audio-ID eingeben.": "Zadejte platné ID zvuku.",
    "Bitte eine Laufzeit zwischen 0 und 1440 Minuten eingeben.": "Zadejte délku od 0 do 1440 minut.",
    "Audio-ID des Tonies": "ID zvuku Tonie",
    "Audio-ID": "ID zvuku",
    "Titel des Hörspiels": "Název audiopříběhu",
    "Hörspiellänge in Minuten": "Délka v minutách",
    "z. B. 45": "např. 45",
    "Figurenbild (Bildadresse, optional)": "Obrázek figurky (URL, volitelné)",
    "https://… oder /local/…": "https://… nebo /local/…",
    "Oder Bild direkt vom Gerät auswählen": "Nebo vyberte obrázek ze zařízení",
    "JPG, PNG oder WebP · maximal 2 MB": "JPG, PNG nebo WebP · maximálně 2 MB",
    "Tonies suchen …": "Hledat Tonie…",
    "Bibliothek wird geladen …": "Načítání knihovny…",
    "Noch keine Tonies gespeichert. Stelle eine Figur auf die Toniebox, damit sie automatisch hier erscheint.": "Zatím nejsou uloženy žádné Tonie. Položte figurku na Toniebox a automaticky se přidá.",
    "Zuletzt gehört: ": "Naposledy přehráno: ",
    "Schon ": "Rozpoznáno ",
    "× erkannt": "×",
    "Zuletzt erkannt: ": "Naposledy rozpoznáno: ",
    "Tonie wirklich aus deiner Bibliothek löschen? Er wird beim erneuten Auflegen wieder hinzugefügt.": "Odstranit tento Tonie z knihovny? Po položení na zařízení se znovu přidá.",
    "Ja, löschen": "Ano, odstranit",
    "Deine Figuren – automatisch gesammelt": "Vaše figurky – automaticky shromážděné",
    " – Bearbeiten möglich": " – Úpravy dostupné",
    "Die Tonie-Bibliothek wird direkt in der Dashboard-Karte verwaltet. Hier musst du nichts einstellen.": "Spravujte knihovnu Tonie přímo na kartě panelu. Zde není třeba nic nastavovat.",
    "Hörproben werden im Katalog geprüft …": "Vyhledávání zvukových ukázek v katalogu…",
    "Hörproben-Katalog vorübergehend nicht erreichbar. Ein neuer Versuch folgt automatisch.": "Katalog ukázek je dočasně nedostupný. Pokus se automaticky zopakuje.",
    "Für diese Tonies ist im Katalog derzeit keine zugeordnete Hörprobe verfügbar.": "Katalog momentálně nemá odpovídající ukázky pro tyto Tonie.",
    "Bitte die Integration in HACS aktualisieren und Home Assistant neu starten.": "Aktualizujte integraci v HACS a restartujte Home Assistant.",
    "Karte konnte nicht aktualisiert werden. Dashboard bitte neu öffnen.": "Kartu se nepodařilo aktualizovat. Otevřete panel znovu.",
    "Hörprobe derzeit nicht erreichbar.": "Zvuková ukázka momentálně není dostupná.",
    "Tonie-Bibliothek nicht bereit": "Knihovna Tonie není připravena",
    "Nur Administratoren dürfen Tonies hinzufügen oder bearbeiten": "Pouze správci mohou přidávat nebo upravovat Tonie",
    "Bildspeicher nicht bereit": "Úložiště obrázků není připraveno",
    "Bild zu groß (maximal 2 MB)": "Obrázek je příliš velký (maximálně 2 MB)",
    "Bitte ein JPG-, PNG- oder WebP-Bild auswählen": "Vyberte obrázek JPG, PNG nebo WebP",
    "Bilddatei konnte nicht gelesen werden": "Soubor obrázku se nepodařilo přečíst",
    "Bild muss kleiner als 2 MB sein": "Obrázek musí být menší než 2 MB",
    "Ungültige Bilddatei": "Neplatný soubor obrázku",
    "Ungültige Audio-ID": "Neplatné ID zvuku",
    "Titel darf maximal 200 Zeichen haben": "Název smí mít maximálně 200 znaků",
    "Bildadresse muss http(s) oder /local/ verwenden": "URL obrázku musí používat http(s) nebo /local/",
    "Laufzeit muss zwischen 0 und 86400 Sekunden liegen": "Délka musí být od 0 do 86400 sekund",
    "invalid_backup": "Neplatná nebo poškozená záloha. Vyberte zálohu TeddyCloud ZIP.",
    "backup_too_large": "Záloha je příliš velká. Maximálně 32 MB ZIP a 64 MB po rozbalení.",
    "backup_image_missing": "Chybí uložený obrázek. Opravte položku a zálohujte znovu.",
    "backup_busy": "Příliš mnoho náhledů. Zkuste to později.",
    "backup_preview_expired": "Platnost náhledu vypršela. Zkontrolujte zálohu znovu.",
    "backup_library_changed": "Knihovna se od náhledu změnila. Zkontrolujte znovu.",
    "not_ready": "Knihovna není připravena. Zkuste znovu.",
    "backup_not_available": "Záloha vyžaduje aktivní relaci správce.",
    "backup_failed": "Zálohování selhalo. Zkontrolujte protokoly."
  },
  "da": {
    "Licht": "Lys",
    "Tonie-Farbe": "Tonie-farve",
    "Lichtfarbe": "Lysfarve",
    "Helligkeit": "Lysstyrke",
    "Licht einschalten": "Tænd lys",
    "Licht ausschalten": "Sluk lys",
    "Tonie-Lichtautomatik": "Automatisk Tonie-belysning",
    "Automatik einschalten": "Aktivér automatik",
    "Automatik ausschalten": "Deaktivér automatik",
    "Wiedergabestatus": "Afspilningsstatus",
    "Ladestation": "Ladestation",
    "Laufzeit / Fortschritt": "Varighed / fremdrift",
    "Aktuelle Lautstärke": "Aktuel lydstyrke",
    "Lautsprecher-Limit": "Højttalergrænse",
    "Kopfhörer-Limit": "Hovedtelefongrænse",
    "LED-Helligkeit": "LED-lysstyrke",
    "Toniebox offline": "Toniebox offline",
    "Keine Figur aufgestellt": "Ingen figur påsat",
    "Toniebox auswählen": "Vælg Toniebox",
    "Unbekannter Tonie": "Ukendt Tonie",
    "Unbekannt": "Ukendt",
    "unbekannt": "ukendt",
    "Aus": "Slukket",
    "Gedimmt": "Dæmpet",
    "An": "Tændt",
    "Laufzeit unbekannt": "Ukendt varighed",
    "Großes Ohr": "Stort øre",
    "Kleines Ohr": "Lille øre",
    "Toniebox-Einstellungen": "Toniebox-indstillinger",
    "Alles": "Alt",
    "Musik": "Musik",
    "Bild und Titel": "Billede og titel",
    "Kompakt": "Kompakt",
    "Großes Bild": "Stort billede",
    "Kacheln": "Fliser",
    "Einstellungen": "Indstillinger",
    "Selbst gestalten": "Tilpas",
    "Anordnung": "Layout",
    "Untereinander": "Under hinanden",
    "Spalten": "Kolonner",
    "Automatisch": "Automatisk",
    "Nur Coverbild": "Kun cover",
    "Volle Breite": "Fuld bredde",
    "Tonie bearbeiten": "Rediger Tonie",
    "Tonie hinzufügen": "Tilføj Tonie",
    "Technische Details": "Tekniske detaljer",
    "Titel": "Titel",
    "Abbrechen": "Annuller",
    "Änderungen speichern": "Gem ændringer",
    "Tonie suchen": "Søg Tonies",
    "Bearbeiten": "Rediger",
    "Löschen": "Slet",
    "Meine Tonie-Bibliothek": "Mit Tonie-bibliotek",
    "Hörprobe": "Lydprøve",
    "Hörproben aktualisieren": "Opdater lydprøver",
    "Sicherung herunterladen": "Download sikkerhedskopi",
    "Sicherung importieren": "Importér sikkerhedskopi",
    "Import-Vorschau": "Importforhåndsvisning",
    "Erneut prüfen": "Kontrollér igen",
    "Import jetzt anwenden": "Anvend import",
    "Gedrückt": "Trykket",
    "Nicht gedrückt": "Sluppet",
    "Als Duplikat zusammenführen mit": "Flet som dublet af",
    " Min.": " min",
    "Bibliothek sichern und wiederherstellen": "Sikkerhedskopiér og gendan biblioteket",
    "ZIP mit Figuren, eigenen Angaben und gespeicherten Bildern. Maximal 32 MB. Vorhandene Angaben bleiben standardmäßig erhalten.": "ZIP med figurer, egne oplysninger og gemte billeder. Maksimalt 32 MB. Eksisterende oplysninger bevares som standard.",
    "Sicherung wird verarbeitet …": "Behandler sikkerhedskopi…",
    "neu": "nye",
    "vorhanden": "eksisterende",
    "Konflikte": "konflikter",
    "Bilder": "billeder",
    "Bisher wurde nichts verändert. Ohne Überschreiben werden nur neue Figuren und fehlende Angaben ergänzt.": "Intet er ændret. Uden overskrivning tilføjes kun nye figurer og manglende oplysninger.",
    "Vorhandene Angaben ausdrücklich mit der Sicherung überschreiben": "Overskriv udtrykkeligt eksisterende oplysninger med sikkerhedskopien",
    "Sicherung erfolgreich importiert": "Sikkerhedskopi importeret",
    "Noch keine Tonie-Farbe verfügbar": "Ingen Tonie-farve tilgængelig endnu",
    "Automatik ist aus – die Tonie-Farbe wird nicht übernommen": "Automatik er slået fra – Tonie-farven anvendes ikke",
    "Automatik ist eingeschaltet": "Automatik er aktiveret",
    "Die ausgewählten Lampen unterstützen keine Farben": "De valgte lamper understøtter ikke farver",
    "Lichtautomatik nicht erreichbar": "Automatisk belysning er ikke tilgængelig",
    "Licht nicht erreichbar": "Lys er ikke tilgængeligt",
    "Keine dimmbare Lampe ausgewählt": "Ingen dæmpbar lampe valgt",
    "Licht in den Integrationseinstellungen auswählen": "Vælg lamper i integrationsindstillingerne",
    "Lichtsteuerung fehlgeschlagen": "Lysstyring mislykkedes",
    "Tonie-Bild oder Toniebox": "Tonie-billede eller Toniebox",
    "Titel und Boxname": "Titel og boksnavn",
    "Ohrtasten-Ereignisse": "Øreknaphændelser",
    "Noch keine Titelinformationen": "Ingen titeloplysninger endnu",
    "Keine aktuellen Meldungen": "Ingen nye beskeder",
    "Auf Ladestation": "På ladestation",
    "Nicht auf Ladestation": "Ikke på ladestation",
    "Ladestatus unbekannt": "Ukendt ladestatus",
    "Tonie-Cover": "Tonie-cover",
    "Toniebox mit Tonie-Figur": "Toniebox med figur",
    "Erkanntes Tonie-Bild": "Registreret Tonie-billede",
    "Tonie-Bild": "Tonie-billede",
    "Einfach": "Enkelt",
    "Doppelt": "Dobbelt",
    "Dreifach": "Tredobbelt",
    "Noch kein Tastendruck": "Intet knaptryk endnu",
    "Figur abgenommen": "Figur fjernet",
    "Keine Wiedergabe gemeldet": "Ingen afspilning rapporteret",
    "Wiedergabe gemeldet": "Afspilning rapporteret",
    "Fortschritt geschätzt": "Anslået fremdrift",
    "Laufzeit unbekannt – kann im Figurenkatalog ergänzt werden.": "Ukendt varighed – kan tilføjes i figurkataloget.",
    "Keine Bausteine ausgewählt – im Karteneditor auswählen.": "Ingen sektioner valgt – vælg dem i korteditoren.",
    "Laufzeitfortschritt geschätzt ab MQTT-Ereignis, kein echter Abspielpositionswert": "Fremdrift anslået fra MQTT-hændelse, ikke faktisk afspilningsposition",
    "Toniebox und Einstellungen": "Toniebox og indstillinger",
    "Schmale Leiste": "Smal bjælke",
    "Tonie im Mittelpunkt": "Tonie i centrum",
    "Übersichtliche Kacheln": "Overskuelige fliser",
    "Alle wichtigen Infos": "Alle vigtige oplysninger",
    "Lautstärkelimits und LED": "Lydstyrkegrænser og LED",
    "Eigene Bausteine wählen": "Vælg egne sektioner",
    "1. Deine Toniebox": "1. Din Toniebox",
    "Wähle die Toniebox aus. Mehr musst du dafür nicht einstellen.": "Vælg din Toniebox. Ingen andre indstillinger er nødvendige.",
    "Keine Toniebox erkannt? Unten unter „Weitere Einstellungen“ kannst du die Entitäts-ID eingeben.": "Ingen Toniebox fundet? Angiv entitets-ID under »Flere indstillinger« nedenfor.",
    "2. So soll deine Karte aussehen": "2. Vælg kortets layout",
    "Einfach eine Ansicht antippen – rechts siehst du sofort die Vorschau.": "Tryk på et layout for at se forhåndsvisning til højre.",
    "Dashboard-Ansicht wählen": "Vælg dashboardlayout",
    "3. Deine Bausteine": "3. Dine sektioner",
    "Wähle nur das aus, was du sehen möchtest.": "Vælg kun det, du vil se.",
    "Bausteine aktiv.": "aktive sektioner.",
    "Für jeden Baustein kannst du rechts die Breite einstellen.": "Indstil bredden på hver sektion til højre.",
    "Für eigene Breiten „Kacheln“ auswählen.": "Vælg »Fliser« for at tilpasse bredder.",
    "Weitere Einstellungen (optional)": "Flere indstillinger (valgfrit)",
    "Eigener Anzeigename": "Eget visningsnavn",
    "z. B. Kinderzimmer": "f.eks. børneværelse",
    "Toniebox-Farbe": "Toniebox-farve",
    "Bild anzeigen als": "Vis billede som",
    "Figur auf Toniebox": "Figur på Toniebox",
    "Toniebox mit Figur anzeigen": "Vis Toniebox med figur",
    "Entitäts-ID manuell eingeben (nur bei Bedarf)": "Indtast entitets-ID manuelt (om nødvendigt)",
    "TeddyCloud Karteneditor · Auswahl wird automatisch in die Kartenvorschau übernommen": "TeddyCloud-korteditor · Ændringer vises automatisk i forhåndsvisningen",
    " Spalte": " kolonne",
    " Spalten": " kolonner",
    " Breite": " bredde",
    " nach oben": " flyt op",
    " nach unten": " flyt ned",
    "Bitte ein JPG-, PNG- oder WebP-Bild unter 2 MB auswählen.": "Vælg et JPG-, PNG- eller WebP-billede under 2 MB.",
    "Bild ausgewählt: ": "Valgt billede: ",
    "Bild konnte nicht geladen werden": "Billedet kunne ikke indlæses",
    "Bibliothek nicht erreichbar. Ist die Integration aktualisiert und Home Assistant neu gestartet? ": "Bibliotek utilgængeligt. Har du opdateret integrationen og genstartet Home Assistant? ",
    "Bitte eine gültige Audio-ID eingeben.": "Indtast et gyldigt lyd-ID.",
    "Bitte eine Laufzeit zwischen 0 und 1440 Minuten eingeben.": "Indtast en varighed mellem 0 og 1440 minutter.",
    "Audio-ID des Tonies": "Tonies lyd-ID",
    "Audio-ID": "Lyd-ID",
    "Titel des Hörspiels": "Lydbogens titel",
    "Hörspiellänge in Minuten": "Varighed i minutter",
    "z. B. 45": "f.eks. 45",
    "Figurenbild (Bildadresse, optional)": "Figurbillede (URL, valgfrit)",
    "https://… oder /local/…": "https://… eller /local/…",
    "Oder Bild direkt vom Gerät auswählen": "Eller vælg et billede fra din enhed",
    "JPG, PNG oder WebP · maximal 2 MB": "JPG, PNG eller WebP · højst 2 MB",
    "Tonies suchen …": "Søg efter Tonies…",
    "Bibliothek wird geladen …": "Indlæser bibliotek…",
    "Noch keine Tonies gespeichert. Stelle eine Figur auf die Toniebox, damit sie automatisch hier erscheint.": "Ingen Tonies gemt endnu. Sæt en figur på Toniebox for at tilføje den automatisk.",
    "Zuletzt gehört: ": "Senest afspillet: ",
    "Schon ": "Registreret ",
    "× erkannt": "×",
    "Zuletzt erkannt: ": "Senest registreret: ",
    "Tonie wirklich aus deiner Bibliothek löschen? Er wird beim erneuten Auflegen wieder hinzugefügt.": "Vil du slette denne Tonie fra biblioteket? Den tilføjes igen, når den sættes på boksen.",
    "Ja, löschen": "Ja, slet",
    "Deine Figuren – automatisch gesammelt": "Dine figurer – indsamlet automatisk",
    " – Bearbeiten möglich": " – Redigering mulig",
    "Die Tonie-Bibliothek wird direkt in der Dashboard-Karte verwaltet. Hier musst du nichts einstellen.": "Administrer Tonie-biblioteket direkte i dashboardkortet. Ingen indstillinger er nødvendige her.",
    "Hörproben werden im Katalog geprüft …": "Søger efter lydprøver i kataloget…",
    "Hörproben-Katalog vorübergehend nicht erreichbar. Ein neuer Versuch folgt automatisch.": "Lydprøvekataloget er midlertidigt utilgængeligt. Der forsøges automatisk igen.",
    "Für diese Tonies ist im Katalog derzeit keine zugeordnete Hörprobe verfügbar.": "Kataloget har ingen tilknyttede lydprøver til disse Tonies.",
    "Bitte die Integration in HACS aktualisieren und Home Assistant neu starten.": "Opdater integrationen i HACS, og genstart Home Assistant.",
    "Karte konnte nicht aktualisiert werden. Dashboard bitte neu öffnen.": "Kortet kunne ikke opdateres. Åbn dashboardet igen.",
    "Hörprobe derzeit nicht erreichbar.": "Lydprøven er ikke tilgængelig i øjeblikket.",
    "Tonie-Bibliothek nicht bereit": "Tonie-biblioteket er ikke klar",
    "Nur Administratoren dürfen Tonies hinzufügen oder bearbeiten": "Kun administratorer kan tilføje eller redigere Tonies",
    "Bildspeicher nicht bereit": "Billedlageret er ikke klar",
    "Bild zu groß (maximal 2 MB)": "Billede for stort (maksimalt 2 MB)",
    "Bitte ein JPG-, PNG- oder WebP-Bild auswählen": "Vælg et JPG-, PNG- eller WebP-billede",
    "Bilddatei konnte nicht gelesen werden": "Billedfilen kunne ikke læses",
    "Bild muss kleiner als 2 MB sein": "Billedet skal være mindre end 2 MB",
    "Ungültige Bilddatei": "Ugyldig billedfil",
    "Ungültige Audio-ID": "Ugyldigt lyd-ID",
    "Titel darf maximal 200 Zeichen haben": "Titlen må højst have 200 tegn",
    "Bildadresse muss http(s) oder /local/ verwenden": "Billed-URL skal bruge http(s) eller /local/",
    "Laufzeit muss zwischen 0 und 86400 Sekunden liegen": "Varigheden skal være mellem 0 og 86400 sekunder",
    "invalid_backup": "Ugyldig eller beskadiget sikkerhedskopi. Vælg en TeddyCloud ZIP-sikkerhedskopi.",
    "backup_too_large": "Sikkerhedskopi for stor. Højst 32 MB ZIP og 64 MB udpakket.",
    "backup_image_missing": "Et gemt billede mangler. Ret posten og prøv igen.",
    "backup_busy": "For mange forhåndsvisninger. Prøv igen senere.",
    "backup_preview_expired": "Forhåndsvisning udløbet. Kontrollér sikkerhedskopien igen.",
    "backup_library_changed": "Biblioteket er ændret siden forhåndsvisningen. Kontrollér igen.",
    "not_ready": "Biblioteket er ikke klar. Prøv igen.",
    "backup_not_available": "Sikkerhedskopi kræver en aktiv administratorsession.",
    "backup_failed": "Sikkerhedskopiering mislykkedes. Kontrollér logfilerne."
  },
  "sv": {
    "Licht": "Belysning",
    "Tonie-Farbe": "Tonie-färg",
    "Lichtfarbe": "Ljusfärg",
    "Helligkeit": "Ljusstyrka",
    "Licht einschalten": "Tänd ljuset",
    "Licht ausschalten": "Släck ljuset",
    "Tonie-Lichtautomatik": "Automatisk Tonie-belysning",
    "Automatik einschalten": "Aktivera automatik",
    "Automatik ausschalten": "Inaktivera automatik",
    "Wiedergabestatus": "Uppspelningsstatus",
    "Ladestation": "Laddstation",
    "Laufzeit / Fortschritt": "Speltid / förlopp",
    "Aktuelle Lautstärke": "Aktuell volym",
    "Lautsprecher-Limit": "Högtalargräns",
    "Kopfhörer-Limit": "Hörlursgräns",
    "LED-Helligkeit": "LED-ljusstyrka",
    "Toniebox offline": "Toniebox offline",
    "Keine Figur aufgestellt": "Ingen figur placerad",
    "Toniebox auswählen": "Välj Toniebox",
    "Unbekannter Tonie": "Okänd Tonie",
    "Unbekannt": "Okänd",
    "unbekannt": "okänd",
    "Aus": "Av",
    "Gedimmt": "Dämpad",
    "An": "På",
    "Laufzeit unbekannt": "Okänd speltid",
    "Großes Ohr": "Stort öra",
    "Kleines Ohr": "Litet öra",
    "Toniebox-Einstellungen": "Toniebox-inställningar",
    "Alles": "Allt",
    "Musik": "Musik",
    "Bild und Titel": "Bild och titel",
    "Kompakt": "Kompakt",
    "Großes Bild": "Stor bild",
    "Kacheln": "Rutor",
    "Einstellungen": "Inställningar",
    "Selbst gestalten": "Anpassa",
    "Anordnung": "Layout",
    "Untereinander": "Under varandra",
    "Spalten": "Kolumner",
    "Automatisch": "Automatiskt",
    "Nur Coverbild": "Endast omslag",
    "Volle Breite": "Full bredd",
    "Tonie bearbeiten": "Redigera Tonie",
    "Tonie hinzufügen": "Lägg till Tonie",
    "Technische Details": "Tekniska detaljer",
    "Titel": "Titel",
    "Abbrechen": "Avbryt",
    "Änderungen speichern": "Spara ändringar",
    "Tonie suchen": "Sök Tonies",
    "Bearbeiten": "Redigera",
    "Löschen": "Ta bort",
    "Meine Tonie-Bibliothek": "Mitt Tonie-bibliotek",
    "Hörprobe": "Ljudprov",
    "Hörproben aktualisieren": "Uppdatera ljudprov",
    "Sicherung herunterladen": "Hämta säkerhetskopia",
    "Sicherung importieren": "Importera säkerhetskopia",
    "Import-Vorschau": "Förhandsvisa import",
    "Erneut prüfen": "Kontrollera igen",
    "Import jetzt anwenden": "Verkställ import",
    "Gedrückt": "Nedtryckt",
    "Nicht gedrückt": "Släppt",
    "Als Duplikat zusammenführen mit": "Slå ihop som dubblett av",
    " Min.": " min",
    "Bibliothek sichern und wiederherstellen": "Säkerhetskopiera och återställ biblioteket",
    "ZIP mit Figuren, eigenen Angaben und gespeicherten Bildern. Maximal 32 MB. Vorhandene Angaben bleiben standardmäßig erhalten.": "ZIP med figurer, egna uppgifter och sparade bilder. Max 32 MB. Befintliga uppgifter behålls som standard.",
    "Sicherung wird verarbeitet …": "Bearbetar säkerhetskopia…",
    "neu": "nya",
    "vorhanden": "befintliga",
    "Konflikte": "konflikter",
    "Bilder": "bilder",
    "Bisher wurde nichts verändert. Ohne Überschreiben werden nur neue Figuren und fehlende Angaben ergänzt.": "Inget har ändrats. Utan överskrivning läggs endast nya figurer och saknade uppgifter till.",
    "Vorhandene Angaben ausdrücklich mit der Sicherung überschreiben": "Skriv uttryckligen över befintliga uppgifter med säkerhetskopian",
    "Sicherung erfolgreich importiert": "Säkerhetskopian importerades",
    "Noch keine Tonie-Farbe verfügbar": "Ingen Tonie-färg tillgänglig ännu",
    "Automatik ist aus – die Tonie-Farbe wird nicht übernommen": "Automatiken är av – Tonie-färgen används inte",
    "Automatik ist eingeschaltet": "Automatiken är aktiverad",
    "Die ausgewählten Lampen unterstützen keine Farben": "De valda lamporna stöder inte färger",
    "Lichtautomatik nicht erreichbar": "Automatisk belysning är inte tillgänglig",
    "Licht nicht erreichbar": "Belysning inte tillgänglig",
    "Keine dimmbare Lampe ausgewählt": "Ingen dimbar lampa vald",
    "Licht in den Integrationseinstellungen auswählen": "Välj lampor i integrationens inställningar",
    "Lichtsteuerung fehlgeschlagen": "Ljusstyrningen misslyckades",
    "Tonie-Bild oder Toniebox": "Tonie-bild eller Toniebox",
    "Titel und Boxname": "Titel och boxnamn",
    "Ohrtasten-Ereignisse": "Händelser för öronknappar",
    "Noch keine Titelinformationen": "Ingen titelinformation ännu",
    "Keine aktuellen Meldungen": "Inga nya meddelanden",
    "Auf Ladestation": "På laddstation",
    "Nicht auf Ladestation": "Inte på laddstation",
    "Ladestatus unbekannt": "Okänd laddningsstatus",
    "Tonie-Cover": "Tonie-omslag",
    "Toniebox mit Tonie-Figur": "Toniebox med figur",
    "Erkanntes Tonie-Bild": "Identifierad Tonie-bild",
    "Tonie-Bild": "Tonie-bild",
    "Einfach": "Enkel",
    "Doppelt": "Dubbel",
    "Dreifach": "Trippel",
    "Noch kein Tastendruck": "Ingen knapptryckning ännu",
    "Figur abgenommen": "Figuren borttagen",
    "Keine Wiedergabe gemeldet": "Ingen uppspelning rapporterad",
    "Wiedergabe gemeldet": "Uppspelning rapporterad",
    "Fortschritt geschätzt": "Uppskattat förlopp",
    "Laufzeit unbekannt – kann im Figurenkatalog ergänzt werden.": "Okänd speltid – kan kompletteras i figurkatalogen.",
    "Keine Bausteine ausgewählt – im Karteneditor auswählen.": "Inga sektioner valda – välj dem i kortredigeraren.",
    "Laufzeitfortschritt geschätzt ab MQTT-Ereignis, kein echter Abspielpositionswert": "Förlopp uppskattat från MQTT-händelse, inte faktisk uppspelningsposition",
    "Toniebox und Einstellungen": "Toniebox och inställningar",
    "Schmale Leiste": "Smal list",
    "Tonie im Mittelpunkt": "Tonie i fokus",
    "Übersichtliche Kacheln": "Överskådliga rutor",
    "Alle wichtigen Infos": "All viktig information",
    "Lautstärkelimits und LED": "Volymgränser och LED",
    "Eigene Bausteine wählen": "Välj egna sektioner",
    "1. Deine Toniebox": "1. Din Toniebox",
    "Wähle die Toniebox aus. Mehr musst du dafür nicht einstellen.": "Välj din Toniebox. Inga andra inställningar behövs.",
    "Keine Toniebox erkannt? Unten unter „Weitere Einstellungen“ kannst du die Entitäts-ID eingeben.": "Ingen Toniebox hittad? Ange entitets-ID under ”Fler inställningar” nedan.",
    "2. So soll deine Karte aussehen": "2. Välj kortets layout",
    "Einfach eine Ansicht antippen – rechts siehst du sofort die Vorschau.": "Tryck på en layout för att förhandsgranska den till höger.",
    "Dashboard-Ansicht wählen": "Välj instrumentpanelens layout",
    "3. Deine Bausteine": "3. Dina sektioner",
    "Wähle nur das aus, was du sehen möchtest.": "Välj bara det du vill se.",
    "Bausteine aktiv.": "aktiva sektioner.",
    "Für jeden Baustein kannst du rechts die Breite einstellen.": "Ställ in bredden på varje sektion till höger.",
    "Für eigene Breiten „Kacheln“ auswählen.": "Välj ”Rutor” för att anpassa bredderna.",
    "Weitere Einstellungen (optional)": "Fler inställningar (valfritt)",
    "Eigener Anzeigename": "Eget visningsnamn",
    "z. B. Kinderzimmer": "t.ex. barnrum",
    "Toniebox-Farbe": "Tonieboxens färg",
    "Bild anzeigen als": "Visa bild som",
    "Figur auf Toniebox": "Figur på Toniebox",
    "Toniebox mit Figur anzeigen": "Visa Toniebox med figur",
    "Entitäts-ID manuell eingeben (nur bei Bedarf)": "Ange entitets-ID manuellt (vid behov)",
    "TeddyCloud Karteneditor · Auswahl wird automatisch in die Kartenvorschau übernommen": "TeddyCloud-kortredigerare · Ändringar visas automatiskt i förhandsgranskningen",
    " Spalte": " kolumn",
    " Spalten": " kolumner",
    " Breite": " bredd",
    " nach oben": " flytta upp",
    " nach unten": " flytta ned",
    "Bitte ein JPG-, PNG- oder WebP-Bild unter 2 MB auswählen.": "Välj en JPG-, PNG- eller WebP-bild under 2 MB.",
    "Bild ausgewählt: ": "Vald bild: ",
    "Bild konnte nicht geladen werden": "Bilden kunde inte läsas in",
    "Bibliothek nicht erreichbar. Ist die Integration aktualisiert und Home Assistant neu gestartet? ": "Biblioteket är inte tillgängligt. Har du uppdaterat integrationen och startat om Home Assistant? ",
    "Bitte eine gültige Audio-ID eingeben.": "Ange ett giltigt ljud-ID.",
    "Bitte eine Laufzeit zwischen 0 und 1440 Minuten eingeben.": "Ange en speltid mellan 0 och 1440 minuter.",
    "Audio-ID des Tonies": "Tonies ljud-ID",
    "Audio-ID": "Ljud-ID",
    "Titel des Hörspiels": "Ljudberättelsens titel",
    "Hörspiellänge in Minuten": "Speltid i minuter",
    "z. B. 45": "t.ex. 45",
    "Figurenbild (Bildadresse, optional)": "Figurbild (URL, valfritt)",
    "https://… oder /local/…": "https://… eller /local/…",
    "Oder Bild direkt vom Gerät auswählen": "Eller välj en bild från din enhet",
    "JPG, PNG oder WebP · maximal 2 MB": "JPG, PNG eller WebP · högst 2 MB",
    "Tonies suchen …": "Sök efter Tonies…",
    "Bibliothek wird geladen …": "Läser in bibliotek…",
    "Noch keine Tonies gespeichert. Stelle eine Figur auf die Toniebox, damit sie automatisch hier erscheint.": "Inga Tonies sparade ännu. Ställ en figur på Toniebox för att lägga till den automatiskt.",
    "Zuletzt gehört: ": "Senast spelad: ",
    "Schon ": "Identifierad ",
    "× erkannt": "×",
    "Zuletzt erkannt: ": "Senast identifierad: ",
    "Tonie wirklich aus deiner Bibliothek löschen? Er wird beim erneuten Auflegen wieder hinzugefügt.": "Ta bort denna Tonie från biblioteket? Den läggs till igen när den ställs på boxen.",
    "Ja, löschen": "Ja, ta bort",
    "Deine Figuren – automatisch gesammelt": "Dina figurer – samlas automatiskt",
    " – Bearbeiten möglich": " – Redigering möjlig",
    "Die Tonie-Bibliothek wird direkt in der Dashboard-Karte verwaltet. Hier musst du nichts einstellen.": "Hantera Tonie-biblioteket direkt i instrumentpanelens kort. Inga inställningar behövs här.",
    "Hörproben werden im Katalog geprüft …": "Söker efter ljudprov i katalogen…",
    "Hörproben-Katalog vorübergehend nicht erreichbar. Ein neuer Versuch folgt automatisch.": "Ljudprovskatalogen är tillfälligt otillgänglig. Ett nytt försök görs automatiskt.",
    "Für diese Tonies ist im Katalog derzeit keine zugeordnete Hörprobe verfügbar.": "Katalogen har inga tillhörande ljudprov för dessa Tonies.",
    "Bitte die Integration in HACS aktualisieren und Home Assistant neu starten.": "Uppdatera integrationen i HACS och starta om Home Assistant.",
    "Karte konnte nicht aktualisiert werden. Dashboard bitte neu öffnen.": "Kortet kunde inte uppdateras. Öppna instrumentpanelen igen.",
    "Hörprobe derzeit nicht erreichbar.": "Ljudprovet är inte tillgängligt just nu.",
    "Tonie-Bibliothek nicht bereit": "Tonie-biblioteket är inte redo",
    "Nur Administratoren dürfen Tonies hinzufügen oder bearbeiten": "Endast administratörer får lägga till eller redigera Tonies",
    "Bildspeicher nicht bereit": "Bildlagringen är inte redo",
    "Bild zu groß (maximal 2 MB)": "Bilden är för stor (max 2 MB)",
    "Bitte ein JPG-, PNG- oder WebP-Bild auswählen": "Välj en JPG-, PNG- eller WebP-bild",
    "Bilddatei konnte nicht gelesen werden": "Bildfilen kunde inte läsas",
    "Bild muss kleiner als 2 MB sein": "Bilden måste vara mindre än 2 MB",
    "Ungültige Bilddatei": "Ogiltig bildfil",
    "Ungültige Audio-ID": "Ogiltigt ljud-ID",
    "Titel darf maximal 200 Zeichen haben": "Titeln får vara högst 200 tecken",
    "Bildadresse muss http(s) oder /local/ verwenden": "Bildens URL måste använda http(s) eller /local/",
    "Laufzeit muss zwischen 0 und 86400 Sekunden liegen": "Speltiden måste vara mellan 0 och 86400 sekunder",
    "invalid_backup": "Ogiltig eller skadad säkerhetskopia. Välj en TeddyCloud ZIP-säkerhetskopia.",
    "backup_too_large": "Säkerhetskopian är för stor. Max 32 MB ZIP och 64 MB uppackat.",
    "backup_image_missing": "En sparad bild saknas. Rätta posten och försök säkerhetskopiera igen.",
    "backup_busy": "För många förhandsgranskningar. Försök igen senare.",
    "backup_preview_expired": "Förhandsgranskningen har upphört. Kontrollera säkerhetskopian igen.",
    "backup_library_changed": "Biblioteket har ändrats sedan förhandsgranskningen. Kontrollera igen.",
    "not_ready": "Biblioteket är inte redo. Försök igen.",
    "backup_not_available": "Säkerhetskopiering kräver en aktiv administratörssession.",
    "backup_failed": "Säkerhetskopiering misslyckades. Kontrollera loggarna."
  },
  "nb": {
    "Licht": "Lys",
    "Tonie-Farbe": "Tonie-farge",
    "Lichtfarbe": "Lysfarge",
    "Helligkeit": "Lysstyrke",
    "Licht einschalten": "Slå på lys",
    "Licht ausschalten": "Slå av lys",
    "Tonie-Lichtautomatik": "Automatisk Tonie-belysning",
    "Automatik einschalten": "Aktiver automatikk",
    "Automatik ausschalten": "Deaktiver automatikk",
    "Wiedergabestatus": "Avspillingsstatus",
    "Ladestation": "Ladestasjon",
    "Laufzeit / Fortschritt": "Varighet / fremdrift",
    "Aktuelle Lautstärke": "Gjeldende volum",
    "Lautsprecher-Limit": "Høyttalergrense",
    "Kopfhörer-Limit": "Hodetelefongrense",
    "LED-Helligkeit": "LED-lysstyrke",
    "Toniebox offline": "Toniebox frakoblet",
    "Keine Figur aufgestellt": "Ingen figur plassert",
    "Toniebox auswählen": "Velg Toniebox",
    "Unbekannter Tonie": "Ukjent Tonie",
    "Unbekannt": "Ukjent",
    "unbekannt": "ukjent",
    "Aus": "Av",
    "Gedimmt": "Dempet",
    "An": "På",
    "Laufzeit unbekannt": "Ukjent varighet",
    "Großes Ohr": "Stort øre",
    "Kleines Ohr": "Lite øre",
    "Toniebox-Einstellungen": "Toniebox-innstillinger",
    "Alles": "Alt",
    "Musik": "Musikk",
    "Bild und Titel": "Bilde og tittel",
    "Kompakt": "Kompakt",
    "Großes Bild": "Stort bilde",
    "Kacheln": "Fliser",
    "Einstellungen": "Innstillinger",
    "Selbst gestalten": "Tilpass",
    "Anordnung": "Oppsett",
    "Untereinander": "Under hverandre",
    "Spalten": "Kolonner",
    "Automatisch": "Automatisk",
    "Nur Coverbild": "Kun omslag",
    "Volle Breite": "Full bredde",
    "Tonie bearbeiten": "Rediger Tonie",
    "Tonie hinzufügen": "Legg til Tonie",
    "Technische Details": "Tekniske detaljer",
    "Titel": "Tittel",
    "Abbrechen": "Avbryt",
    "Änderungen speichern": "Lagre endringer",
    "Tonie suchen": "Søk etter Tonies",
    "Bearbeiten": "Rediger",
    "Löschen": "Slett",
    "Meine Tonie-Bibliothek": "Mitt Tonie-bibliotek",
    "Hörprobe": "Lydprøve",
    "Hörproben aktualisieren": "Oppdater lydprøver",
    "Sicherung herunterladen": "Last ned sikkerhetskopi",
    "Sicherung importieren": "Importer sikkerhetskopi",
    "Import-Vorschau": "Forhåndsvis import",
    "Erneut prüfen": "Kontroller igjen",
    "Import jetzt anwenden": "Bruk import",
    "Gedrückt": "Trykket",
    "Nicht gedrückt": "Sluppet",
    "Als Duplikat zusammenführen mit": "Slå sammen som duplikat av",
    " Min.": " min",
    "Bibliothek sichern und wiederherstellen": "Sikkerhetskopier og gjenopprett biblioteket",
    "ZIP mit Figuren, eigenen Angaben und gespeicherten Bildern. Maximal 32 MB. Vorhandene Angaben bleiben standardmäßig erhalten.": "ZIP med figurer, egne opplysninger og lagrede bilder. Maks 32 MB. Eksisterende opplysninger beholdes som standard.",
    "Sicherung wird verarbeitet …": "Behandler sikkerhetskopi…",
    "neu": "nye",
    "vorhanden": "eksisterende",
    "Konflikte": "konflikter",
    "Bilder": "bilder",
    "Bisher wurde nichts verändert. Ohne Überschreiben werden nur neue Figuren und fehlende Angaben ergänzt.": "Ingenting er endret. Uten overskriving legges bare nye figurer og manglende opplysninger til.",
    "Vorhandene Angaben ausdrücklich mit der Sicherung überschreiben": "Overskriv uttrykkelig eksisterende opplysninger med sikkerhetskopien",
    "Sicherung erfolgreich importiert": "Sikkerhetskopien ble importert",
    "Noch keine Tonie-Farbe verfügbar": "Ingen Tonie-farge tilgjengelig ennå",
    "Automatik ist aus – die Tonie-Farbe wird nicht übernommen": "Automatikken er av – Tonie-fargen brukes ikke",
    "Automatik ist eingeschaltet": "Automatikken er aktivert",
    "Die ausgewählten Lampen unterstützen keine Farben": "De valgte lampene støtter ikke farger",
    "Lichtautomatik nicht erreichbar": "Automatisk belysning er utilgjengelig",
    "Licht nicht erreichbar": "Lys er utilgjengelig",
    "Keine dimmbare Lampe ausgewählt": "Ingen dimbar lampe valgt",
    "Licht in den Integrationseinstellungen auswählen": "Velg lamper i integrasjonsinnstillingene",
    "Lichtsteuerung fehlgeschlagen": "Lysstyring mislyktes",
    "Tonie-Bild oder Toniebox": "Tonie-bilde eller Toniebox",
    "Titel und Boxname": "Tittel og boksnavn",
    "Ohrtasten-Ereignisse": "Hendelser for øreknapper",
    "Noch keine Titelinformationen": "Ingen tittelinformasjon ennå",
    "Keine aktuellen Meldungen": "Ingen nye meldinger",
    "Auf Ladestation": "På ladestasjon",
    "Nicht auf Ladestation": "Ikke på ladestasjon",
    "Ladestatus unbekannt": "Ukjent ladestatus",
    "Tonie-Cover": "Tonie-omslag",
    "Toniebox mit Tonie-Figur": "Toniebox med figur",
    "Erkanntes Tonie-Bild": "Registrert Tonie-bilde",
    "Tonie-Bild": "Tonie-bilde",
    "Einfach": "Enkelt",
    "Doppelt": "Dobbelt",
    "Dreifach": "Trippelt",
    "Noch kein Tastendruck": "Ingen knappetrykk ennå",
    "Figur abgenommen": "Figur fjernet",
    "Keine Wiedergabe gemeldet": "Ingen avspilling rapportert",
    "Wiedergabe gemeldet": "Avspilling rapportert",
    "Fortschritt geschätzt": "Anslått fremdrift",
    "Laufzeit unbekannt – kann im Figurenkatalog ergänzt werden.": "Ukjent varighet – kan legges til i figurkatalogen.",
    "Keine Bausteine ausgewählt – im Karteneditor auswählen.": "Ingen seksjoner valgt – velg dem i kortredigereren.",
    "Laufzeitfortschritt geschätzt ab MQTT-Ereignis, kein echter Abspielpositionswert": "Fremdrift anslått fra MQTT-hendelsen, ikke faktisk avspillingsposisjon",
    "Toniebox und Einstellungen": "Toniebox og innstillinger",
    "Schmale Leiste": "Smal linje",
    "Tonie im Mittelpunkt": "Tonie i sentrum",
    "Übersichtliche Kacheln": "Oversiktlige fliser",
    "Alle wichtigen Infos": "All viktig informasjon",
    "Lautstärkelimits und LED": "Volumgrenser og LED",
    "Eigene Bausteine wählen": "Velg egne seksjoner",
    "1. Deine Toniebox": "1. Din Toniebox",
    "Wähle die Toniebox aus. Mehr musst du dafür nicht einstellen.": "Velg din Toniebox. Ingen andre innstillinger er nødvendige.",
    "Keine Toniebox erkannt? Unten unter „Weitere Einstellungen“ kannst du die Entitäts-ID eingeben.": "Ingen Toniebox funnet? Angi entitets-ID under «Flere innstillinger» nedenfor.",
    "2. So soll deine Karte aussehen": "2. Velg kortets oppsett",
    "Einfach eine Ansicht antippen – rechts siehst du sofort die Vorschau.": "Trykk på et oppsett for å se forhåndsvisning til høyre.",
    "Dashboard-Ansicht wählen": "Velg dashbordoppsett",
    "3. Deine Bausteine": "3. Dine seksjoner",
    "Wähle nur das aus, was du sehen möchtest.": "Velg bare det du vil se.",
    "Bausteine aktiv.": "aktive seksjoner.",
    "Für jeden Baustein kannst du rechts die Breite einstellen.": "Angi bredden på hver seksjon til høyre.",
    "Für eigene Breiten „Kacheln“ auswählen.": "Velg «Fliser» for å tilpasse bredder.",
    "Weitere Einstellungen (optional)": "Flere innstillinger (valgfritt)",
    "Eigener Anzeigename": "Eget visningsnavn",
    "z. B. Kinderzimmer": "f.eks. barnerom",
    "Toniebox-Farbe": "Toniebox-farge",
    "Bild anzeigen als": "Vis bilde som",
    "Figur auf Toniebox": "Figur på Toniebox",
    "Toniebox mit Figur anzeigen": "Vis Toniebox med figur",
    "Entitäts-ID manuell eingeben (nur bei Bedarf)": "Angi entitets-ID manuelt (ved behov)",
    "TeddyCloud Karteneditor · Auswahl wird automatisch in die Kartenvorschau übernommen": "TeddyCloud-kortredigerer · Endringer vises automatisk i forhåndsvisningen",
    " Spalte": " kolonne",
    " Spalten": " kolonner",
    " Breite": " bredde",
    " nach oben": " flytt opp",
    " nach unten": " flytt ned",
    "Bitte ein JPG-, PNG- oder WebP-Bild unter 2 MB auswählen.": "Velg et JPG-, PNG- eller WebP-bilde under 2 MB.",
    "Bild ausgewählt: ": "Valgt bilde: ",
    "Bild konnte nicht geladen werden": "Bildet kunne ikke lastes inn",
    "Bibliothek nicht erreichbar. Ist die Integration aktualisiert und Home Assistant neu gestartet? ": "Biblioteket er utilgjengelig. Har du oppdatert integrasjonen og startet Home Assistant på nytt? ",
    "Bitte eine gültige Audio-ID eingeben.": "Angi en gyldig lyd-ID.",
    "Bitte eine Laufzeit zwischen 0 und 1440 Minuten eingeben.": "Angi en varighet mellom 0 og 1440 minutter.",
    "Audio-ID des Tonies": "Tonies lyd-ID",
    "Audio-ID": "Lyd-ID",
    "Titel des Hörspiels": "Lydfortellingens tittel",
    "Hörspiellänge in Minuten": "Varighet i minutter",
    "z. B. 45": "f.eks. 45",
    "Figurenbild (Bildadresse, optional)": "Figurbilde (URL, valgfritt)",
    "https://… oder /local/…": "https://… eller /local/…",
    "Oder Bild direkt vom Gerät auswählen": "Eller velg et bilde fra enheten din",
    "JPG, PNG oder WebP · maximal 2 MB": "JPG, PNG eller WebP · maks 2 MB",
    "Tonies suchen …": "Søk etter Tonies…",
    "Bibliothek wird geladen …": "Laster bibliotek…",
    "Noch keine Tonies gespeichert. Stelle eine Figur auf die Toniebox, damit sie automatisch hier erscheint.": "Ingen Tonies lagret ennå. Sett en figur på Toniebox for å legge den til automatisk.",
    "Zuletzt gehört: ": "Sist spilt: ",
    "Schon ": "Registrert ",
    "× erkannt": "×",
    "Zuletzt erkannt: ": "Sist registrert: ",
    "Tonie wirklich aus deiner Bibliothek löschen? Er wird beim erneuten Auflegen wieder hinzugefügt.": "Slette denne Tonie fra biblioteket? Den legges til igjen når den settes på boksen.",
    "Ja, löschen": "Ja, slett",
    "Deine Figuren – automatisch gesammelt": "Dine figurer – samlet automatisk",
    " – Bearbeiten möglich": " – Redigering mulig",
    "Die Tonie-Bibliothek wird direkt in der Dashboard-Karte verwaltet. Hier musst du nichts einstellen.": "Administrer Tonie-biblioteket direkte i dashbordkortet. Ingen innstillinger er nødvendige her.",
    "Hörproben werden im Katalog geprüft …": "Søker etter lydprøver i katalogen…",
    "Hörproben-Katalog vorübergehend nicht erreichbar. Ein neuer Versuch folgt automatisch.": "Lydprøvekatalogen er midlertidig utilgjengelig. Et nytt forsøk gjøres automatisk.",
    "Für diese Tonies ist im Katalog derzeit keine zugeordnete Hörprobe verfügbar.": "Katalogen har ingen tilhørende lydprøver for disse Tonies.",
    "Bitte die Integration in HACS aktualisieren und Home Assistant neu starten.": "Oppdater integrasjonen i HACS og start Home Assistant på nytt.",
    "Karte konnte nicht aktualisiert werden. Dashboard bitte neu öffnen.": "Kortet kunne ikke oppdateres. Åpne dashbordet igjen.",
    "Hörprobe derzeit nicht erreichbar.": "Lydprøven er for øyeblikket utilgjengelig.",
    "Tonie-Bibliothek nicht bereit": "Tonie-biblioteket er ikke klart",
    "Nur Administratoren dürfen Tonies hinzufügen oder bearbeiten": "Bare administratorer kan legge til eller redigere Tonies",
    "Bildspeicher nicht bereit": "Bildelagringen er ikke klar",
    "Bild zu groß (maximal 2 MB)": "Bildet er for stort (maks 2 MB)",
    "Bitte ein JPG-, PNG- oder WebP-Bild auswählen": "Velg et JPG-, PNG- eller WebP-bilde",
    "Bilddatei konnte nicht gelesen werden": "Bildefilen kunne ikke leses",
    "Bild muss kleiner als 2 MB sein": "Bildet må være mindre enn 2 MB",
    "Ungültige Bilddatei": "Ugyldig bildefil",
    "Ungültige Audio-ID": "Ugyldig lyd-ID",
    "Titel darf maximal 200 Zeichen haben": "Tittelen kan ha maks 200 tegn",
    "Bildadresse muss http(s) oder /local/ verwenden": "Bilde-URL må bruke http(s) eller /local/",
    "Laufzeit muss zwischen 0 und 86400 Sekunden liegen": "Varigheten må være mellom 0 og 86400 sekunder",
    "invalid_backup": "Ugyldig eller skadet sikkerhetskopi. Velg en TeddyCloud ZIP-sikkerhetskopi.",
    "backup_too_large": "Sikkerhetskopien er for stor. Maks 32 MB ZIP og 64 MB utpakket.",
    "backup_image_missing": "Et lagret bilde mangler. Rett oppføringen og prøv igjen.",
    "backup_busy": "For mange forhåndsvisninger. Prøv igjen senere.",
    "backup_preview_expired": "Forhåndsvisningen er utløpt. Kontroller sikkerhetskopien igjen.",
    "backup_library_changed": "Biblioteket er endret siden forhåndsvisningen. Kontroller igjen.",
    "not_ready": "Biblioteket er ikke klart. Prøv igjen.",
    "backup_not_available": "Sikkerhetskopiering krever en aktiv administratorøkt.",
    "backup_failed": "Sikkerhetskopiering mislyktes. Kontroller loggene."
  },
  "fi": {
    "Licht": "Valo",
    "Tonie-Farbe": "Tonien väri",
    "Lichtfarbe": "Valon väri",
    "Helligkeit": "Kirkkaus",
    "Licht einschalten": "Sytytä valo",
    "Licht ausschalten": "Sammuta valo",
    "Tonie-Lichtautomatik": "Automaattinen Tonie-valaistus",
    "Automatik einschalten": "Ota automatiikka käyttöön",
    "Automatik ausschalten": "Poista automatiikka käytöstä",
    "Wiedergabestatus": "Toiston tila",
    "Ladestation": "Latausasema",
    "Laufzeit / Fortschritt": "Kesto / edistyminen",
    "Aktuelle Lautstärke": "Nykyinen äänenvoimakkuus",
    "Lautsprecher-Limit": "Kaiuttimen raja",
    "Kopfhörer-Limit": "Kuulokkeiden raja",
    "LED-Helligkeit": "LED-kirkkaus",
    "Toniebox offline": "Toniebox offline",
    "Keine Figur aufgestellt": "Ei hahmoa",
    "Toniebox auswählen": "Valitse Toniebox",
    "Unbekannter Tonie": "Tuntematon Tonie",
    "Unbekannt": "Tuntematon",
    "unbekannt": "tuntematon",
    "Aus": "Pois",
    "Gedimmt": "Himmennetty",
    "An": "Päällä",
    "Laufzeit unbekannt": "Kesto tuntematon",
    "Großes Ohr": "Iso korva",
    "Kleines Ohr": "Pieni korva",
    "Toniebox-Einstellungen": "Toniebox-asetukset",
    "Alles": "Kaikki",
    "Musik": "Musiikki",
    "Bild und Titel": "Kuva ja nimi",
    "Kompakt": "Kompakti",
    "Großes Bild": "Suuri kuva",
    "Kacheln": "Ruudut",
    "Einstellungen": "Asetukset",
    "Selbst gestalten": "Mukauta",
    "Anordnung": "Asettelu",
    "Untereinander": "Allekkain",
    "Spalten": "Sarakkeet",
    "Automatisch": "Automaattinen",
    "Nur Coverbild": "Vain kansikuva",
    "Volle Breite": "Täysi leveys",
    "Tonie bearbeiten": "Muokkaa Tonieta",
    "Tonie hinzufügen": "Lisää Tonie",
    "Technische Details": "Tekniset tiedot",
    "Titel": "Nimi",
    "Abbrechen": "Peruuta",
    "Änderungen speichern": "Tallenna muutokset",
    "Tonie suchen": "Etsi Tonieita",
    "Bearbeiten": "Muokkaa",
    "Löschen": "Poista",
    "Meine Tonie-Bibliothek": "Oma Tonie-kirjastoni",
    "Hörprobe": "Ääninäyte",
    "Hörproben aktualisieren": "Päivitä ääninäytteet",
    "Sicherung herunterladen": "Lataa varmuuskopio",
    "Sicherung importieren": "Tuo varmuuskopio",
    "Import-Vorschau": "Tuonnin esikatselu",
    "Erneut prüfen": "Tarkista uudelleen",
    "Import jetzt anwenden": "Toteuta tuonti",
    "Gedrückt": "Painettu",
    "Nicht gedrückt": "Vapautettu",
    "Als Duplikat zusammenführen mit": "Yhdistä kaksoiskappaleena kohteeseen",
    " Min.": " min",
    "Bibliothek sichern und wiederherstellen": "Kirjaston varmuuskopiointi ja palautus",
    "ZIP mit Figuren, eigenen Angaben und gespeicherten Bildern. Maximal 32 MB. Vorhandene Angaben bleiben standardmäßig erhalten.": "ZIP-tiedosto, jossa on hahmot, omat tiedot ja tallennetut kuvat. Enintään 32 Mt. Olemassa olevat tiedot säilytetään oletuksena.",
    "Sicherung wird verarbeitet …": "Käsitellään varmuuskopiota…",
    "neu": "uudet",
    "vorhanden": "olemassa olevat",
    "Konflikte": "ristiriidat",
    "Bilder": "kuvat",
    "Bisher wurde nichts verändert. Ohne Überschreiben werden nur neue Figuren und fehlende Angaben ergänzt.": "Mitään ei ole muutettu. Ilman korvaamista lisätään vain uudet hahmot ja puuttuvat tiedot.",
    "Vorhandene Angaben ausdrücklich mit der Sicherung überschreiben": "Korvaa olemassa olevat tiedot nimenomaisesti varmuuskopiolla",
    "Sicherung erfolgreich importiert": "Varmuuskopio tuotu onnistuneesti",
    "Noch keine Tonie-Farbe verfügbar": "Tonien väri ei ole vielä saatavilla",
    "Automatik ist aus – die Tonie-Farbe wird nicht übernommen": "Automatiikka pois käytöstä – Tonien väriä ei käytetä",
    "Automatik ist eingeschaltet": "Automatiikka käytössä",
    "Die ausgewählten Lampen unterstützen keine Farben": "Valitut valot eivät tue värejä",
    "Lichtautomatik nicht erreichbar": "Automaattinen valaistus ei ole käytettävissä",
    "Licht nicht erreichbar": "Valo ei ole käytettävissä",
    "Keine dimmbare Lampe ausgewählt": "Himmennettävää valoa ei ole valittu",
    "Licht in den Integrationseinstellungen auswählen": "Valitse valot integraation asetuksissa",
    "Lichtsteuerung fehlgeschlagen": "Valojen ohjaus epäonnistui",
    "Tonie-Bild oder Toniebox": "Tonien kuva tai Toniebox",
    "Titel und Boxname": "Otsikko ja laitteen nimi",
    "Ohrtasten-Ereignisse": "Korvapainikkeiden tapahtumat",
    "Noch keine Titelinformationen": "Ei vielä otsikkotietoja",
    "Keine aktuellen Meldungen": "Ei uusia viestejä",
    "Auf Ladestation": "Latausasemalla",
    "Nicht auf Ladestation": "Ei latausasemalla",
    "Ladestatus unbekannt": "Lataustila tuntematon",
    "Tonie-Cover": "Tonien kansikuva",
    "Toniebox mit Tonie-Figur": "Toniebox ja hahmo",
    "Erkanntes Tonie-Bild": "Tunnistettu Tonien kuva",
    "Tonie-Bild": "Tonien kuva",
    "Einfach": "Yksittäinen",
    "Doppelt": "Kaksinkertainen",
    "Dreifach": "Kolminkertainen",
    "Noch kein Tastendruck": "Ei vielä painalluksia",
    "Figur abgenommen": "Hahmo poistettu",
    "Keine Wiedergabe gemeldet": "Toistosta ei ilmoitusta",
    "Wiedergabe gemeldet": "Toistosta ilmoitettu",
    "Fortschritt geschätzt": "Arvioitu eteneminen",
    "Laufzeit unbekannt – kann im Figurenkatalog ergänzt werden.": "Kesto tuntematon – sen voi lisätä hahmoluetteloon.",
    "Keine Bausteine ausgewählt – im Karteneditor auswählen.": "Osioita ei ole valittu – valitse ne korttieditorissa.",
    "Laufzeitfortschritt geschätzt ab MQTT-Ereignis, kein echter Abspielpositionswert": "Eteneminen arvioitu MQTT-tapahtumasta, ei todellinen toistokohta",
    "Toniebox und Einstellungen": "Toniebox ja asetukset",
    "Schmale Leiste": "Kapea palkki",
    "Tonie im Mittelpunkt": "Tonie keskipisteessä",
    "Übersichtliche Kacheln": "Selkeät ruudut",
    "Alle wichtigen Infos": "Kaikki tärkeät tiedot",
    "Lautstärkelimits und LED": "Äänenvoimakkuusrajat ja LED",
    "Eigene Bausteine wählen": "Valitse omat osiot",
    "1. Deine Toniebox": "1. Oma Toniebox",
    "Wähle die Toniebox aus. Mehr musst du dafür nicht einstellen.": "Valitse Toniebox. Muita asetuksia ei tarvita.",
    "Keine Toniebox erkannt? Unten unter „Weitere Einstellungen“ kannst du die Entitäts-ID eingeben.": "Tonieboxia ei löydy? Anna entiteettitunnus alla kohdassa ”Lisää asetuksia”.",
    "2. So soll deine Karte aussehen": "2. Valitse kortin asettelu",
    "Einfach eine Ansicht antippen – rechts siehst du sofort die Vorschau.": "Napauta asettelua nähdäksesi esikatselun oikealla.",
    "Dashboard-Ansicht wählen": "Valitse hallintapaneelin asettelu",
    "3. Deine Bausteine": "3. Omat osiot",
    "Wähle nur das aus, was du sehen möchtest.": "Valitse vain haluamasi tiedot.",
    "Bausteine aktiv.": "osiota käytössä.",
    "Für jeden Baustein kannst du rechts die Breite einstellen.": "Aseta kunkin osion leveys oikealla.",
    "Für eigene Breiten „Kacheln“ auswählen.": "Valitse ”Ruudut” mukauttaaksesi leveyksiä.",
    "Weitere Einstellungen (optional)": "Lisää asetuksia (valinnainen)",
    "Eigener Anzeigename": "Oma näyttönimi",
    "z. B. Kinderzimmer": "esim. lastenhuone",
    "Toniebox-Farbe": "Tonieboxin väri",
    "Bild anzeigen als": "Näytä kuva muodossa",
    "Figur auf Toniebox": "Hahmo Tonieboxin päällä",
    "Toniebox mit Figur anzeigen": "Näytä Toniebox hahmon kanssa",
    "Entitäts-ID manuell eingeben (nur bei Bedarf)": "Anna entiteettitunnus käsin (tarvittaessa)",
    "TeddyCloud Karteneditor · Auswahl wird automatisch in die Kartenvorschau übernommen": "TeddyCloud-korttieditori · Muutokset näkyvät automaattisesti esikatselussa",
    " Spalte": " sarake",
    " Spalten": " saraketta",
    " Breite": " leveys",
    " nach oben": " siirrä ylös",
    " nach unten": " siirrä alas",
    "Bitte ein JPG-, PNG- oder WebP-Bild unter 2 MB auswählen.": "Valitse alle 2 Mt:n JPG-, PNG- tai WebP-kuva.",
    "Bild ausgewählt: ": "Valittu kuva: ",
    "Bild konnte nicht geladen werden": "Kuvan lataaminen epäonnistui",
    "Bibliothek nicht erreichbar. Ist die Integration aktualisiert und Home Assistant neu gestartet? ": "Kirjasto ei ole käytettävissä. Oletko päivittänyt integraation ja käynnistänyt Home Assistantin uudelleen? ",
    "Bitte eine gültige Audio-ID eingeben.": "Anna kelvollinen äänitunnus.",
    "Bitte eine Laufzeit zwischen 0 und 1440 Minuten eingeben.": "Anna kesto väliltä 0–1440 minuuttia.",
    "Audio-ID des Tonies": "Tonien äänitunnus",
    "Audio-ID": "Äänitunnus",
    "Titel des Hörspiels": "Äänitarinan otsikko",
    "Hörspiellänge in Minuten": "Kesto minuutteina",
    "z. B. 45": "esim. 45",
    "Figurenbild (Bildadresse, optional)": "Hahmon kuva (URL, valinnainen)",
    "https://… oder /local/…": "https://… tai /local/…",
    "Oder Bild direkt vom Gerät auswählen": "Tai valitse kuva laitteeltasi",
    "JPG, PNG oder WebP · maximal 2 MB": "JPG, PNG tai WebP · enintään 2 Mt",
    "Tonies suchen …": "Etsi Tonieita…",
    "Bibliothek wird geladen …": "Ladataan kirjastoa…",
    "Noch keine Tonies gespeichert. Stelle eine Figur auf die Toniebox, damit sie automatisch hier erscheint.": "Tonieita ei ole vielä tallennettu. Aseta hahmo Tonieboxin päälle lisätäksesi sen automaattisesti.",
    "Zuletzt gehört: ": "Viimeksi toistettu: ",
    "Schon ": "Tunnistettu ",
    "× erkannt": "×",
    "Zuletzt erkannt: ": "Viimeksi tunnistettu: ",
    "Tonie wirklich aus deiner Bibliothek löschen? Er wird beim erneuten Auflegen wieder hinzugefügt.": "Poistetaanko tämä Tonie kirjastosta? Se lisätään uudelleen, kun se asetetaan laitteen päälle.",
    "Ja, löschen": "Kyllä, poista",
    "Deine Figuren – automatisch gesammelt": "Hahmosi – kerätään automaattisesti",
    " – Bearbeiten möglich": " – Muokkaus mahdollista",
    "Die Tonie-Bibliothek wird direkt in der Dashboard-Karte verwaltet. Hier musst du nichts einstellen.": "Hallitse Tonie-kirjastoa suoraan hallintapaneelin kortissa. Tässä ei tarvita asetuksia.",
    "Hörproben werden im Katalog geprüft …": "Etsitään ääninäytteitä luettelosta…",
    "Hörproben-Katalog vorübergehend nicht erreichbar. Ein neuer Versuch folgt automatisch.": "Ääninäyteluettelo ei ole tilapäisesti käytettävissä. Yritetään automaattisesti uudelleen.",
    "Für diese Tonies ist im Katalog derzeit keine zugeordnete Hörprobe verfügbar.": "Luettelossa ei ole tällä hetkellä näille Tonieille vastaavia ääninäytteitä.",
    "Bitte die Integration in HACS aktualisieren und Home Assistant neu starten.": "Päivitä integraatio HACSissa ja käynnistä Home Assistant uudelleen.",
    "Karte konnte nicht aktualisiert werden. Dashboard bitte neu öffnen.": "Kortin päivittäminen epäonnistui. Avaa hallintapaneeli uudelleen.",
    "Hörprobe derzeit nicht erreichbar.": "Ääninäyte ei ole tällä hetkellä käytettävissä.",
    "Tonie-Bibliothek nicht bereit": "Tonie-kirjasto ei ole valmis",
    "Nur Administratoren dürfen Tonies hinzufügen oder bearbeiten": "Vain ylläpitäjät voivat lisätä tai muokata Tonieita",
    "Bildspeicher nicht bereit": "Kuvatallennus ei ole valmis",
    "Bild zu groß (maximal 2 MB)": "Kuva on liian suuri (enintään 2 Mt)",
    "Bitte ein JPG-, PNG- oder WebP-Bild auswählen": "Valitse JPG-, PNG- tai WebP-kuva",
    "Bilddatei konnte nicht gelesen werden": "Kuvatiedostoa ei voitu lukea",
    "Bild muss kleiner als 2 MB sein": "Kuvan on oltava alle 2 Mt",
    "Ungültige Bilddatei": "Virheellinen kuvatiedosto",
    "Ungültige Audio-ID": "Virheellinen äänitunnus",
    "Titel darf maximal 200 Zeichen haben": "Otsikko saa olla enintään 200 merkkiä",
    "Bildadresse muss http(s) oder /local/ verwenden": "Kuvan URL-osoitteen on käytettävä http(s)-osoitetta tai /local/-polkua",
    "Laufzeit muss zwischen 0 und 86400 Sekunden liegen": "Keston on oltava 0–86400 sekuntia",
    "invalid_backup": "Virheellinen tai vioittunut varmuuskopio. Valitse TeddyCloudin ZIP-varmuuskopio.",
    "backup_too_large": "Varmuuskopio on liian suuri. Enintään 32 Mt ZIP ja 64 Mt purettuna.",
    "backup_image_missing": "Tallennettu kuva puuttuu. Korjaa kyseinen merkintä ja yritä varmuuskopiointia uudelleen.",
    "backup_busy": "Liikaa esikatseluja. Yritä myöhemmin uudelleen.",
    "backup_preview_expired": "Esikatselu vanhentui. Tarkista varmuuskopio uudelleen.",
    "backup_library_changed": "Kirjasto on muuttunut esikatselun jälkeen. Tarkista uudelleen.",
    "not_ready": "Kirjasto ei ole vielä valmis. Yritä uudelleen.",
    "backup_not_available": "Varmuuskopiointi edellyttää aktiivista ylläpitäjän istuntoa.",
    "backup_failed": "Varmuuskopiointi epäonnistui. Tarkista lokit."
  },
  "tr": {
    "Licht": "Işık",
    "Tonie-Farbe": "Tonie rengi",
    "Lichtfarbe": "Işık rengi",
    "Helligkeit": "Parlaklık",
    "Licht einschalten": "Işığı aç",
    "Licht ausschalten": "Işığı kapat",
    "Tonie-Lichtautomatik": "Otomatik Tonie aydınlatması",
    "Automatik einschalten": "Otomasyonu etkinleştir",
    "Automatik ausschalten": "Otomasyonu devre dışı bırak",
    "Wiedergabestatus": "Oynatma durumu",
    "Ladestation": "Şarj istasyonu",
    "Laufzeit / Fortschritt": "Süre / ilerleme",
    "Aktuelle Lautstärke": "Mevcut ses seviyesi",
    "Lautsprecher-Limit": "Hoparlör sınırı",
    "Kopfhörer-Limit": "Kulaklık sınırı",
    "LED-Helligkeit": "LED parlaklığı",
    "Toniebox offline": "Toniebox çevrimdışı",
    "Keine Figur aufgestellt": "Figür yerleştirilmedi",
    "Toniebox auswählen": "Toniebox seç",
    "Unbekannter Tonie": "Bilinmeyen Tonie",
    "Unbekannt": "Bilinmiyor",
    "unbekannt": "bilinmiyor",
    "Aus": "Kapalı",
    "Gedimmt": "Kısık",
    "An": "Açık",
    "Laufzeit unbekannt": "Süre bilinmiyor",
    "Großes Ohr": "Büyük kulak",
    "Kleines Ohr": "Küçük kulak",
    "Toniebox-Einstellungen": "Toniebox ayarları",
    "Alles": "Tümü",
    "Musik": "Müzik",
    "Bild und Titel": "Görsel ve başlık",
    "Kompakt": "Kompakt",
    "Großes Bild": "Büyük görsel",
    "Kacheln": "Kutucuklar",
    "Einstellungen": "Ayarlar",
    "Selbst gestalten": "Özelleştir",
    "Anordnung": "Düzen",
    "Untereinander": "Alt alta",
    "Spalten": "Sütunlar",
    "Automatisch": "Otomatik",
    "Nur Coverbild": "Yalnızca kapak",
    "Volle Breite": "Tam genişlik",
    "Tonie bearbeiten": "Tonie düzenle",
    "Tonie hinzufügen": "Tonie ekle",
    "Technische Details": "Teknik ayrıntılar",
    "Titel": "Başlık",
    "Abbrechen": "İptal",
    "Änderungen speichern": "Değişiklikleri kaydet",
    "Tonie suchen": "Tonie ara",
    "Bearbeiten": "Düzenle",
    "Löschen": "Sil",
    "Meine Tonie-Bibliothek": "Tonie kütüphanem",
    "Hörprobe": "Ses örneği",
    "Hörproben aktualisieren": "Ses örneklerini güncelle",
    "Sicherung herunterladen": "Yedeği indir",
    "Sicherung importieren": "Yedeği içe aktar",
    "Import-Vorschau": "İçe aktarma önizlemesi",
    "Erneut prüfen": "Tekrar kontrol et",
    "Import jetzt anwenden": "İçe aktarmayı uygula",
    "Gedrückt": "Basılı",
    "Nicht gedrückt": "Bırakıldı",
    "Als Duplikat zusammenführen mit": "Şunun kopyası olarak birleştir",
    " Min.": " dk",
    "Bibliothek sichern und wiederherstellen": "Kitaplığı yedekle ve geri yükle",
    "ZIP mit Figuren, eigenen Angaben und gespeicherten Bildern. Maximal 32 MB. Vorhandene Angaben bleiben standardmäßig erhalten.": "Figürleri, özel bilgileri ve kayıtlı görselleri içeren ZIP. En fazla 32 MB. Mevcut bilgiler varsayılan olarak korunur.",
    "Sicherung wird verarbeitet …": "Yedek işleniyor…",
    "neu": "yeni",
    "vorhanden": "mevcut",
    "Konflikte": "çakışmalar",
    "Bilder": "görseller",
    "Bisher wurde nichts verändert. Ohne Überschreiben werden nur neue Figuren und fehlende Angaben ergänzt.": "Hiçbir şey değiştirilmedi. Üzerine yazılmadığında yalnızca yeni figürler ve eksik bilgiler eklenir.",
    "Vorhandene Angaben ausdrücklich mit der Sicherung überschreiben": "Mevcut bilgilerin üzerine açıkça yedekteki bilgileri yaz",
    "Sicherung erfolgreich importiert": "Yedek başarıyla içe aktarıldı",
    "Noch keine Tonie-Farbe verfügbar": "Henüz Tonie rengi yok",
    "Automatik ist aus – die Tonie-Farbe wird nicht übernommen": "Otomasyon kapalı – Tonie rengi uygulanmıyor",
    "Automatik ist eingeschaltet": "Otomasyon etkin",
    "Die ausgewählten Lampen unterstützen keine Farben": "Seçilen ışıklar renkleri desteklemiyor",
    "Lichtautomatik nicht erreichbar": "Otomatik aydınlatma kullanılamıyor",
    "Licht nicht erreichbar": "Işık kullanılamıyor",
    "Keine dimmbare Lampe ausgewählt": "Kısılabilir ışık seçilmedi",
    "Licht in den Integrationseinstellungen auswählen": "Entegrasyon ayarlarından ışıkları seçin",
    "Lichtsteuerung fehlgeschlagen": "Işık kontrolü başarısız",
    "Tonie-Bild oder Toniebox": "Tonie görseli veya Toniebox",
    "Titel und Boxname": "Başlık ve kutu adı",
    "Ohrtasten-Ereignisse": "Kulak düğmesi olayları",
    "Noch keine Titelinformationen": "Henüz başlık bilgisi yok",
    "Keine aktuellen Meldungen": "Yeni mesaj yok",
    "Auf Ladestation": "Şarj istasyonunda",
    "Nicht auf Ladestation": "Şarj istasyonunda değil",
    "Ladestatus unbekannt": "Şarj durumu bilinmiyor",
    "Tonie-Cover": "Tonie kapağı",
    "Toniebox mit Tonie-Figur": "Figürlü Toniebox",
    "Erkanntes Tonie-Bild": "Algılanan Tonie görseli",
    "Tonie-Bild": "Tonie görseli",
    "Einfach": "Tek",
    "Doppelt": "Çift",
    "Dreifach": "Üçlü",
    "Noch kein Tastendruck": "Henüz düğmeye basılmadı",
    "Figur abgenommen": "Figür kaldırıldı",
    "Keine Wiedergabe gemeldet": "Oynatma bildirilmedi",
    "Wiedergabe gemeldet": "Oynatma bildirildi",
    "Fortschritt geschätzt": "Tahmini ilerleme",
    "Laufzeit unbekannt – kann im Figurenkatalog ergänzt werden.": "Süre bilinmiyor – figür kataloğuna eklenebilir.",
    "Keine Bausteine ausgewählt – im Karteneditor auswählen.": "Bölüm seçilmedi – kart düzenleyicisinden seçin.",
    "Laufzeitfortschritt geschätzt ab MQTT-Ereignis, kein echter Abspielpositionswert": "İlerleme MQTT olayından tahmin edilir, gerçek oynatma konumu değildir",
    "Toniebox und Einstellungen": "Toniebox ve ayarlar",
    "Schmale Leiste": "Dar çubuk",
    "Tonie im Mittelpunkt": "Tonie odakta",
    "Übersichtliche Kacheln": "Düzenli kutucuklar",
    "Alle wichtigen Infos": "Tüm önemli bilgiler",
    "Lautstärkelimits und LED": "Ses sınırları ve LED",
    "Eigene Bausteine wählen": "Kendi bölümlerinizi seçin",
    "1. Deine Toniebox": "1. Toniebox'ınız",
    "Wähle die Toniebox aus. Mehr musst du dafür nicht einstellen.": "Toniebox'ınızı seçin. Başka ayar gerekmez.",
    "Keine Toniebox erkannt? Unten unter „Weitere Einstellungen“ kannst du die Entitäts-ID eingeben.": "Toniebox bulunamadı mı? Aşağıdaki “Diğer ayarlar” bölümünde varlık kimliğini girin.",
    "2. So soll deine Karte aussehen": "2. Kart düzeninizi seçin",
    "Einfach eine Ansicht antippen – rechts siehst du sofort die Vorschau.": "Sağda önizlemek için bir düzene dokunun.",
    "Dashboard-Ansicht wählen": "Pano düzenini seçin",
    "3. Deine Bausteine": "3. Bölümleriniz",
    "Wähle nur das aus, was du sehen möchtest.": "Yalnızca görmek istediklerinizi seçin.",
    "Bausteine aktiv.": "bölüm etkin.",
    "Für jeden Baustein kannst du rechts die Breite einstellen.": "Her bölümün genişliğini sağda ayarlayın.",
    "Für eigene Breiten „Kacheln“ auswählen.": "Genişlikleri özelleştirmek için “Kutucuklar”ı seçin.",
    "Weitere Einstellungen (optional)": "Diğer ayarlar (isteğe bağlı)",
    "Eigener Anzeigename": "Özel görünen ad",
    "z. B. Kinderzimmer": "ör. çocuk odası",
    "Toniebox-Farbe": "Toniebox rengi",
    "Bild anzeigen als": "Görseli şu şekilde göster",
    "Figur auf Toniebox": "Toniebox üzerinde figür",
    "Toniebox mit Figur anzeigen": "Toniebox'ı figürle göster",
    "Entitäts-ID manuell eingeben (nur bei Bedarf)": "Varlık kimliğini elle gir (gerektiğinde)",
    "TeddyCloud Karteneditor · Auswahl wird automatisch in die Kartenvorschau übernommen": "TeddyCloud kart düzenleyicisi · Değişiklikler önizlemeye otomatik yansır",
    " Spalte": " sütun",
    " Spalten": " sütun",
    " Breite": " genişlik",
    " nach oben": " yukarı taşı",
    " nach unten": " aşağı taşı",
    "Bitte ein JPG-, PNG- oder WebP-Bild unter 2 MB auswählen.": "2 MB'den küçük bir JPG, PNG veya WebP görseli seçin.",
    "Bild ausgewählt: ": "Seçilen görsel: ",
    "Bild konnte nicht geladen werden": "Görsel yüklenemedi",
    "Bibliothek nicht erreichbar. Ist die Integration aktualisiert und Home Assistant neu gestartet? ": "Kitaplık kullanılamıyor. Entegrasyonu güncelleyip Home Assistant'ı yeniden başlattınız mı? ",
    "Bitte eine gültige Audio-ID eingeben.": "Geçerli bir ses kimliği girin.",
    "Bitte eine Laufzeit zwischen 0 und 1440 Minuten eingeben.": "0 ile 1440 dakika arasında bir süre girin.",
    "Audio-ID des Tonies": "Tonie ses kimliği",
    "Audio-ID": "Ses kimliği",
    "Titel des Hörspiels": "Sesli hikâyenin başlığı",
    "Hörspiellänge in Minuten": "Dakika cinsinden süre",
    "z. B. 45": "ör. 45",
    "Figurenbild (Bildadresse, optional)": "Figür görseli (URL, isteğe bağlı)",
    "https://… oder /local/…": "https://… veya /local/…",
    "Oder Bild direkt vom Gerät auswählen": "Ya da cihazınızdan bir görsel seçin",
    "JPG, PNG oder WebP · maximal 2 MB": "JPG, PNG veya WebP · en fazla 2 MB",
    "Tonies suchen …": "Tonie ara…",
    "Bibliothek wird geladen …": "Kitaplık yükleniyor…",
    "Noch keine Tonies gespeichert. Stelle eine Figur auf die Toniebox, damit sie automatisch hier erscheint.": "Henüz Tonie kaydedilmedi. Otomatik eklemek için Toniebox üzerine bir figür yerleştirin.",
    "Zuletzt gehört: ": "Son oynatma: ",
    "Schon ": "Algılandı ",
    "× erkannt": "×",
    "Zuletzt erkannt: ": "Son algılama: ",
    "Tonie wirklich aus deiner Bibliothek löschen? Er wird beim erneuten Auflegen wieder hinzugefügt.": "Bu Tonie kitaplığınızdan silinsin mi? Kutuya tekrar yerleştirildiğinde yeniden eklenir.",
    "Ja, löschen": "Evet, sil",
    "Deine Figuren – automatisch gesammelt": "Figürleriniz – otomatik olarak toplanır",
    " – Bearbeiten möglich": " – Düzenleme mümkün",
    "Die Tonie-Bibliothek wird direkt in der Dashboard-Karte verwaltet. Hier musst du nichts einstellen.": "Tonie kitaplığını doğrudan pano kartında yönetin. Burada ayar gerekmez.",
    "Hörproben werden im Katalog geprüft …": "Katalogda ses örnekleri aranıyor…",
    "Hörproben-Katalog vorübergehend nicht erreichbar. Ein neuer Versuch folgt automatisch.": "Ses örneği kataloğu geçici olarak kullanılamıyor. Otomatik olarak yeniden denenecek.",
    "Für diese Tonies ist im Katalog derzeit keine zugeordnete Hörprobe verfügbar.": "Katalogda şu anda bu Tonie'lere ait ses örnekleri yok.",
    "Bitte die Integration in HACS aktualisieren und Home Assistant neu starten.": "Entegrasyonu HACS'ta güncelleyin ve Home Assistant'ı yeniden başlatın.",
    "Karte konnte nicht aktualisiert werden. Dashboard bitte neu öffnen.": "Kart güncellenemedi. Panoyu yeniden açın.",
    "Hörprobe derzeit nicht erreichbar.": "Ses örneği şu anda kullanılamıyor.",
    "Tonie-Bibliothek nicht bereit": "Tonie kitaplığı hazır değil",
    "Nur Administratoren dürfen Tonies hinzufügen oder bearbeiten": "Yalnızca yöneticiler Tonie ekleyebilir veya düzenleyebilir",
    "Bildspeicher nicht bereit": "Görsel deposu hazır değil",
    "Bild zu groß (maximal 2 MB)": "Görsel çok büyük (en fazla 2 MB)",
    "Bitte ein JPG-, PNG- oder WebP-Bild auswählen": "JPG, PNG veya WebP görseli seçin",
    "Bilddatei konnte nicht gelesen werden": "Görsel dosyası okunamadı",
    "Bild muss kleiner als 2 MB sein": "Görsel 2 MB'den küçük olmalıdır",
    "Ungültige Bilddatei": "Geçersiz görsel dosyası",
    "Ungültige Audio-ID": "Geçersiz ses kimliği",
    "Titel darf maximal 200 Zeichen haben": "Başlık en fazla 200 karakter olabilir",
    "Bildadresse muss http(s) oder /local/ verwenden": "Görsel URL'si http(s) veya /local/ kullanmalıdır",
    "Laufzeit muss zwischen 0 und 86400 Sekunden liegen": "Süre 0 ile 86400 saniye arasında olmalıdır",
    "invalid_backup": "Geçersiz veya bozuk yedek. Bir TeddyCloud ZIP yedeği seçin.",
    "backup_too_large": "Yedek çok büyük. En fazla 32 MB ZIP ve 64 MB açılmış veri.",
    "backup_image_missing": "Kayıtlı bir görsel eksik. İlgili kaydı düzeltip yeniden yedekleyin.",
    "backup_busy": "Çok fazla önizleme. Daha sonra tekrar deneyin.",
    "backup_preview_expired": "Önizlemenin süresi doldu. Yedeği tekrar kontrol edin.",
    "backup_library_changed": "Kitaplık önizlemeden sonra değişti. Tekrar kontrol edin.",
    "not_ready": "Kitaplık henüz hazır değil. Tekrar deneyin.",
    "backup_not_available": "Yedekleme aktif bir yönetici oturumu gerektirir.",
    "backup_failed": "Yedekleme başarısız. Günlükleri kontrol edin."
  }
};
Object.assign(TEDDY_EN, {"Gedrückt":"Pressed","Nicht gedrückt":"Released","Als Duplikat zusammenführen mit":"Link as duplicate of"});
function teddyText(hass, key) {
  const lang = teddyLanguage(hass);
  if (Object.hasOwn(TEDDY_BACKUP_ERRORS, key)) return TEDDY_LOCALIZED[lang]?.[key] ?? TEDDY_BACKUP_ERRORS[key][lang === 'de' ? 0 : 1];
  if (lang === 'de') return key;
  return (Object.hasOwn(TEDDY_LOCALIZED, lang) ? TEDDY_LOCALIZED[lang][key] : undefined) ?? TEDDY_EN[key] ?? key;
}
// Private image URLs are never used as anonymous <img> sources. Sign them
// through this user's authenticated HA connection and keep signatures in memory.
function teddyPrivateImagePath(url) {
  return typeof url === 'string' && /^\/api\/teddycloud_homeassistant\/images\/(figures|library)\/[a-z0-9_-]{1,80}\.(png|jpg|webp)(\?v=[0-9]+)?$/i.test(url);
}
class TeddyImageSigner {
  constructor(owner) {
    this.owner = owner;
    this.cache = new Map();
    this.failures = new Map();
    this.disposed = false;
    this.onError = event => {
      if (this.disposed) return;
      const source = event.target?.getAttribute?.('src');
      for (const [path, item] of this.cache) {
        if (item.signed !== source) continue;
        // A HA restart invalidates signatures. Retry once immediately, then
        // rate-limit missing/invalid files instead of looping on img errors.
        if (Date.now() - (this.failures.get(path) || 0) < 30000) {
          item.signed = '';
          item.until = Date.now() + 30000;
          this.schedule();
          this.changed();
          return;
        }
        if (this.failures.size >= 1024) this.failures.delete(this.failures.keys().next().value);
        this.failures.set(path, Date.now());
        this.cache.delete(path);
        this.changed();
        break;
      }
    };
    owner.shadowRoot?.addEventListener('error', this.onError, true);
  }
  changed() {
    if (this.queued || this.disposed) return;
    this.queued = true;
    Promise.resolve().then(() => {
      this.queued = false;
      if (!this.disposed && !this.owner._edit) this.owner.render();
    });
  }
  schedule() {
    if (this.timer) clearTimeout(this.timer);
    const times = [...this.cache.values()].map(item => item.until).filter(Boolean);
    if (!times.length || this.disposed) return;
    this.timer = setTimeout(() => {
      this.timer = null;
      for (const [path, item] of this.cache) if (item.until <= Date.now()) this.cache.delete(path);
      this.changed();
    }, Math.max(1, Math.min(...times) - Date.now()));
  }
  url(path, hass) {
    if (this.disposed || !hass?.callWS) return '';
    if (this.connection !== hass.connection || this.userId !== hass.user?.id) {
      this.cache.clear();
      this.failures.clear();
      this.connection = hass.connection;
      this.userId = hass.user?.id;
      if (this.timer) clearTimeout(this.timer);
    }
    let item = this.cache.get(path);
    if (item?.until && item.until <= Date.now()) { this.cache.delete(path); item = null; }
    if (item) return item.signed || '';
    if (this.cache.size >= 2048) return '';
    item = {};
    this.cache.set(path, item);
    Promise.resolve().then(() => hass.callWS({type:'auth/sign_path', path, expires:300})).then(result => {
      if (this.disposed || this.cache.get(path) !== item) return;
      const signed = result?.path;
      if (typeof signed !== 'string' || signed.split('?')[0] !== path.split('?')[0] || !/[?&]authSig=[a-z0-9._~-]+(?:&|$)/i.test(signed)) throw Error('Invalid signed image path');
      item.signed = signed;
      item.until = Date.now() + 240000;
      this.schedule();
      this.changed();
    }).catch(() => {
      if (this.disposed || this.cache.get(path) !== item) return;
      item.until = Date.now() + 30000;
      this.schedule();
    });
    return '';
  }
  dispose() {
    this.disposed = true;
    this.owner.shadowRoot?.removeEventListener?.('error', this.onError, true);
    if (this.timer) clearTimeout(this.timer);
    this.cache.clear();
    this.failures.clear();
  }
}
function teddySafeImageURL(value) {
  if (typeof value !== 'string' || /[\\\u0000-\u0020\u007f]/.test(value)) return '';
  if (value.startsWith('/local/') || value.startsWith('/teddycloud-homeassistant/')) {
    if (/(?:^|\/)(?:\.{1,2}|%2e[^/]*)(?:\/|$)/i.test(value) || /%(?:2f|5c|00|25)/i.test(value)) return '';
    return value;
  }
  if (!/^https?:\/\//i.test(value)) return '';
  try {
    const parsed = new URL(value);
    return parsed.hostname && !parsed.username && !parsed.password && ['http:', 'https:'].includes(parsed.protocol) ? value : '';
  } catch (_) { return ''; }
}
function teddyImageURL(owner, url) {
  if (!teddyPrivateImagePath(url)) return teddySafeImageURL(url);
  const generation = owner._imageGeneration || owner._hass?.states?.[owner.config?.entity]?.attributes?.image_generation;
  if (owner._imageSigner && owner._imageSigner.generation !== generation) teddyDisposeImages(owner);
  owner._imageSigner ||= new TeddyImageSigner(owner);
  owner._imageSigner.generation = generation;
  return owner._imageSigner.url(url, owner._hass);
}
function teddyDisposeImages(owner) {
  owner._imageSigner?.dispose();
  owner._imageSigner = null;
}

/* Dashboard building blocks. Older card configurations keep their original layout. */
const TEDDY_SECTIONS = [
  ['artwork', '🧸 Tonie-Bild oder Toniebox'],
  ['title', '🎵 Titel und Boxname'],
  ['playback', '▶️ Wiedergabestatus'],
  ['charger', '🔌 Ladestation'],
  ['progress', '⏱️ Laufzeit / Fortschritt'],
  ['volume', '🔊 Aktuelle Lautstärke'],
  ['speaker', '🔊 Lautsprecher-Limit'],
  ['headphone', '🎧 Kopfhörer-Limit'],
  ['led', '💡 LED-Helligkeit'],
  ['ears', '👂 Ohrtasten-Ereignisse']
];
for (const [, label] of TEDDY_SECTIONS) {
  const text = label.slice(label.indexOf(' ') + 1);
  const prefix = label.slice(0, label.indexOf(' ') + 1);
  if (TEDDY_EN[text]) TEDDY_EN[label] = prefix + TEDDY_EN[text];
  for (const dictionary of Object.values(TEDDY_LOCALIZED)) {
    if (Object.hasOwn(dictionary, text)) dictionary[label] = prefix + dictionary[text];
  }
}
const TEDDY_SECTION_IDS = TEDDY_SECTIONS.map(([id]) => id);
const TEDDY_DEFAULT_SECTIONS = [...TEDDY_SECTION_IDS];
const TEDDY_MODE_SECTIONS = {
  all: ['artwork','title','playback','charger','progress','volume','speaker','headphone','led'],
  player: ['artwork','title','playback','charger','progress'],
  settings: ['speaker','headphone','led'],
  compact: ['artwork', 'title', 'playback', 'volume'],
  artwork: ['artwork', 'title', 'progress'],
  status: ['title', 'playback', 'charger', 'volume', 'ears'],
  tiles: ['artwork', 'title', 'playback', 'charger', 'volume', 'ears']
};
function teddyPresetSections(config, mode) {
  const defaults = TEDDY_MODE_SECTIONS[mode] || TEDDY_MODE_SECTIONS.all;
  const visible = config?.preset_sections?.[mode];
  return Array.isArray(visible) ? [...new Set(visible.filter(id => TEDDY_SECTION_IDS.includes(id)))] : [...defaults];
}
function teddySelectedSections(config) {
  if (!Array.isArray(config?.sections)) return [...TEDDY_DEFAULT_SECTIONS];
  return [...new Set(config.sections.filter(id => TEDDY_SECTION_IDS.includes(id)))];
}
/* TeddyCloud Home Assistant Integration — custom Lovelace card (no build tooling). */
class TeddyCloudNowPlayingCard extends HTMLElement {
  _t(key) { return teddyText(this._hass, key); }
  setConfig(config) {
    // Allow editing and saving the card while the Toniebox is offline.
    this.config = config;
    if (!this.shadowRoot) this.attachShadow({mode:'open'});
    if (!this._controlListenerInstalled) {
      this._controlListenerInstalled = true;
      this.shadowRoot.addEventListener('change', event => {
        const el = event.target;
        if (!el.matches('input[data-control]') || !this._hass) return;
        const entityId = el.dataset.entity;
        const value = Number(el.value);
        if (!entityId || !Number.isFinite(value)) return;
        this._hass.callService('number', 'set_value', {entity_id: entityId, value})
          .catch(err => { console.error('TeddyCloud Home Assistant Integration: Einstellung fehlgeschlagen', err); this.render(); });
      });
    }
    this.render();
  }
  set hass(hass) {
    const previous = this._hass;
    this._hass = hass;
    if (!previous || previous.states !== hass?.states || previous.connection !== hass?.connection || previous.user?.id !== hass?.user?.id || teddyLanguage(previous) !== teddyLanguage(hass)) this.render();
  }
  connectedCallback() {
    clearInterval(this._timer);
    this._timer = setInterval(() => {
      const e = this._hass?.states?.[this.config?.entity];
      if (e?.state === "playing" && Number(e.attributes?.media_duration) > 0) this.render();
    }, 1000);
  }
  disconnectedCallback() { clearInterval(this._timer); this._timer = null; teddyDisposeImages(this); }
  static getConfigElement() {
    return document.createElement('teddycloud-homeassistant-card-editor');
  }
  static getStubConfig(hass) {
    const players = Object.entries(hass?.states || {}).filter(([id]) => id.startsWith('media_player.'));
    const candidate = players.find(([id, state]) =>
      state.attributes?.box_color !== undefined ||
      state.attributes?.content_audio_id !== undefined ||
      /tonie|teddy/i.test(id + ' ' + (state.attributes?.friendly_name || '')));
    return {entity: candidate?.[0] || '', mode: 'all', composition: true};
  }
  getCardSize() {
    const mode = this.config?.mode || 'all';
    if (mode === 'compact') return 2;
    if (mode === 'artwork') return 5;
    if (mode === 'status') return 4;
    if (mode === 'tiles') return 6;
    if (mode === 'custom') {
      const n = teddySelectedSections(this.config).length;
      return Math.max(2, Math.min(12, Math.ceil(n / (this.config?.layout === 'grid' ? 2 : 1)) * 2));
    }
    return 8;
  }
  fmt(t) {
    const s = Math.max(0, Math.floor(t || 0));
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2,'0')}`;
  }
  resolveNumber(configKey, nameSuffix) {
    const configured = this.config[configKey];
    if (configured) return this._hass?.states?.[configured] ? configured : null;
    const baseName = this._hass?.states?.[this.config.entity]?.attributes?.friendly_name || '';
    const boxName = baseName.replace(/ Now Playing$/, '');
    return Object.keys(this._hass?.states || {}).find(id => {
      const e = this._hass.states[id];
      return id.startsWith('number.') && e.attributes?.friendly_name === boxName + ' ' + nameSuffix;
    }) || null;
  }
  _roomLightInfo() {
    const attr = this._hass?.states?.[this.config?.entity]?.attributes || {};
    const ids = Array.isArray(attr.room_lights) ? [...new Set(attr.room_lights.filter(id => typeof id === 'string' && id.startsWith('light.')))] : [];
    const lights = ids.map(id => [id, this._hass?.states?.[id]]).filter(([, s]) => s && !['unknown', 'unavailable'].includes(s.state));
    const dimmable = lights.filter(([, s]) => (s.attributes?.supported_color_modes || []).some(mode => !['onoff','unknown'].includes(mode)));
    const on = lights.some(([, s]) => s.state === 'on');
    const brightnessState = dimmable.find(([, s]) => s.state === 'on')?.[1] || dimmable[0]?.[1];
    const raw = brightnessState?.attributes?.brightness;
    const brightness = Number.isFinite(raw) ? Math.round(raw / 255 * 100) : 100;
    const autoId = typeof attr.room_light_auto_entity === 'string' && attr.room_light_auto_entity.startsWith('switch.') ? attr.room_light_auto_entity : null;
    const autoState = autoId ? this._hass?.states?.[autoId]?.state : null;
    const colorId = attr.room_light_color_entity;
    const colorState = typeof colorId === 'string' && colorId.startsWith('sensor.') ? this._hass?.states?.[colorId] : null;
    const color = /^#[0-9a-f]{6}$/i.test(colorState?.state || '') ? colorState.state.toUpperCase() : '';
    const colorCapable = lights.some(([, s]) => (s.attributes?.supported_color_modes || []).some(mode => ['hs','xy','rgb','rgbw','rgbww'].includes(mode)));
    return {ids, lights, dimmable, on, brightness, autoId, autoState, color, colorCapable};
  }
  _installRoomLightControls() {
    if (this._roomLightListenerInstalled) return;
    this._roomLightListenerInstalled = true;
    this.shadowRoot.addEventListener('change', event => {
      if (event.target.matches?.('input[data-room-brightness]')) {
        this._roomLightAction('brightness', Number(event.target.value));
      }
    });
    this.shadowRoot.addEventListener('click', event => {
      const button = event.target.closest?.('button[data-room-action]');
      if (button && !button.disabled) this._roomLightAction(button.dataset.roomAction);
    });
  }
  async _roomLightAction(action, value) {
    if (!this._hass) return;
    const info = this._roomLightInfo();
    let domain = 'light', service, data;
    if (action === 'auto' && ['on','off'].includes(info.autoState)) {
      domain = 'switch'; service = info.autoState === 'on' ? 'turn_off' : 'turn_on';
      data = {entity_id: info.autoId};
    } else if (action === 'toggle' && info.lights.length) {
      service = info.on ? 'turn_off' : 'turn_on'; data = {entity_id: info.lights.map(([id]) => id)};
    } else if (action === 'brightness' && info.dimmable.length && Number.isFinite(value) && value >= 0 && value <= 100) {
      service = value === 0 ? 'turn_off' : 'turn_on';
      data = {entity_id: info.dimmable.map(([id]) => id)};
      if (value > 0) data.brightness_pct = Math.round(value);
    } else return;
    try {
      await this._hass.callService(domain, service, data);
      this._roomLightError = false;
    } catch (err) {
      this._roomLightError = true;
      console.error('TeddyCloud room light', err);
    }
    this.render();
  }
  _roomLightMarkup() {
    const info = this._roomLightInfo();
    if (!info.ids.length) return '<p>' + this._t('Licht in den Integrationseinstellungen auswählen') + '</p>';
    const t = key => this._t(key);
    return `<div class="room-light"><div class="setting-head"><strong>💡 ${t('Licht')}</strong>
      <button type="button" data-room-action="toggle" aria-pressed="${info.on}" ${info.lights.length ? '' : 'disabled'}>${t(info.on ? 'Licht ausschalten' : 'Licht einschalten')}</button></div>
      <div class="setting"><label class="setting-head"><span>${t('Helligkeit')}</span><strong>${info.on ? info.brightness : 0} %</strong></label>
      <input type="range" style="--tc-color:${info.color || "#efbd58"};--tc-pct:${info.on ? info.brightness : 0}%" data-room-brightness aria-label="${t('Helligkeit')}" min="0" max="100" step="1" value="${info.on ? info.brightness : 0}" ${info.dimmable.length ? '' : 'disabled'}>
      ${!info.lights.length ? `<div class="foot">${t('Licht nicht erreichbar')}</div>` : !info.dimmable.length ? `<div class="foot">${t('Keine dimmbare Lampe ausgewählt')}</div>` : ''}</div>
      ${['on','off'].includes(info.autoState) ? `<button type="button" data-room-action="auto" aria-pressed="${info.autoState === 'on'}">${t(info.autoState === 'on' ? 'Automatik ausschalten' : 'Automatik einschalten')}</button>` : ''}
      <div class="light-status">${t(info.autoState === 'on' ? 'Automatik ist eingeschaltet' : info.autoState === 'off' ? 'Automatik ist aus – die Tonie-Farbe wird nicht übernommen' : 'Lichtautomatik nicht erreichbar')}</div>
      <div class="light-color">${info.color ? `<span class="color-swatch" style="background:${info.color}" aria-hidden="true"></span>${t('Lichtfarbe')}: ${info.color}` : t('Noch keine Tonie-Farbe verfügbar')}</div>
      ${info.lights.length && !info.colorCapable ? `<div class="light-status">${t('Die ausgewählten Lampen unterstützen keine Farben')}</div>` : ''}
      ${this._roomLightError ? `<div role="alert">${t('Lichtsteuerung fehlgeschlagen')}</div>` : ''}</div>`;
  }
  render() {
    if (!this.shadowRoot || !this.config) return;
    if (!this._designInputListener) {
      this._designInputListener = true;
      this.shadowRoot.addEventListener('input', event => {
        const el = event.target;
        if (!el.matches?.('input[data-control],input[data-room-brightness]')) return;
        const min = Number(el.min), max = Number(el.max), value = Number(el.value);
        if (!Number.isFinite(value) || max <= min) return;
        el.style.setProperty('--tc-pct', Math.max(0,Math.min(100,(value-min)/(max-min)*100)) + '%');
        const output = el.closest('.setting')?.querySelector('.setting-head strong');
        if (output) output.textContent = value + ' %';
      });
    }
    if (this.shadowRoot.querySelector?.('input[type=range]:active')) return;
    const e = this._hass?.states?.[this.config.entity];
    const attr = e?.attributes || {};
    const offline = e?.state === 'unavailable' || attr.box_online === false;
    const title = offline ? this._t("Toniebox offline") : attr.figure_present === false ? this._t("Keine Figur aufgestellt") : ((attr.media_title_is_fallback ? this._t('Unbekannter Tonie') : attr.media_title) || (!e ? this._t("Toniebox auswählen") : this._t("Noch keine Titelinformationen")));
    const color = /^#[0-9a-f]{6}$/i.test(this.config.color || attr.box_color || '') ? (this.config.color || attr.box_color) : '#8f77c7';
    const url = offline || attr.figure_present === false ? '' : (this.config.figure_image || attr.cover_url || attr.entity_picture || attr.fallback_cover || this.config.fallback_cover || (attr.figure_present === true ? TEDDY_UNKNOWN_ART : ''));
    // Optionally use an actual Toniebox photo, otherwise a themed stylized box.
    const models = {red:'#e53935', green:'#9eae22', blue:'#65b7da', pink:'#ee508c', purple:'#a52b78', grey:'#808080'};
    const rgb = hex => [1,3,5].map(i => parseInt(hex.slice(i,i+2),16));
    const nearest = Object.keys(models).reduce((best, key) => {
      const distance = name => rgb(models[name]).reduce((sum, value, i) => sum + (value-rgb(color)[i]) ** 2, 0);
      return distance(key) < distance(best) ? key : best;
    }, 'red');
    const model = Object.hasOwn(models, attr.box_model) || attr.box_model === 'disney' ? attr.box_model : nearest;
    const boxImage = this.config.box_image || '/teddycloud-homeassistant/boxes/' + model + '.png';
    const composition = this.config.composition !== false;
    const artworkMode = ['auto','figure','cover'].includes(this.config.artwork_mode) ? this.config.artwork_mode : 'auto';
    // Online catalog images can be covers, not cut-out figurines. In auto,
    // only an explicitly supplied figure image is known to be intended as a figurine.
    const showFigure = artworkMode !== 'cover';
    const mode = ['cover_tonie', 'cover_box'].includes(this.config.mode) ? 'player' : ['all', 'player', 'settings', 'compact', 'artwork', 'status', 'tiles', 'custom'].includes(this.config.mode) ? this.config.mode : 'all';
    const charger = String(attr.charger ?? '').trim().toUpperCase();
    const chargerText = offline ? this._t("Keine aktuellen Meldungen") : ['ON','1','TRUE'].includes(charger) ? '🔌 ' + this._t("Auf Ladestation") + '' : ['OFF','0','FALSE'].includes(charger) ? '🔋 ' + this._t("Nicht auf Ladestation") + '' : '🔋 ' + this._t("Ladestatus unbekannt") + '';
    const playing = !offline && e?.state === 'playing';
    const started = attr.estimated_playback_started ? Date.parse(attr.estimated_playback_started) : NaN;
    const elapsed = playing && Number.isFinite(started) ? Math.max(0,(Date.now()-started)/1000) : null;
    const dur = Number(attr.media_duration) > 0 ? Number(attr.media_duration) : null;
    const progress = dur && elapsed !== null ? Math.min(100, elapsed / dur * 100) : 0;
    const safeAttr = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const safe = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const imageURL = teddyImageURL(this, url);
    const safeURL = imageURL === TEDDY_UNKNOWN_ART || /^(https?:\/\/|\/local\/|\/api\/teddycloud_homeassistant\/images\/)/i.test(imageURL) ? safe(imageURL) : '';
    const boxURL = teddyImageURL(this, boxImage);
    const safeBoxURL = /^\/teddycloud-homeassistant\/boxes\/(red|green|blue|pink|purple|grey|disney)\.png$/.test(boxURL) || /^(https?:\/\/|\/local\/|\/api\/teddycloud_homeassistant\/images\/)/i.test(boxURL) ? safe(boxURL) : '';
    const showCover = Boolean(safeURL) && (artworkMode === 'cover' || !showFigure);
    const controlRows = [
      ['speaker_entity', 'Lautsprecher-Lautstärkelimit', this._t("Lautsprecher-Limit"), [25,50,75,100], '🔊'],
      ['headphone_entity', 'Kopfhörer-Lautstärkelimit', this._t("Kopfhörer-Limit"), [25,50,75,100], '🎧'],
      ['led_entity', 'LED-Helligkeit', 'LED-Helligkeit', [0,50,100], '☀️']
    ].map(([key, suffix, label, values, icon]) => {
      const id = this.resolveNumber(key, suffix);
      const state = id ? this._hass?.states?.[id] : null;
      const value = state && Number(state.state);
      const valid = state && state.state !== 'unknown' && state.state !== 'unavailable' && Number.isFinite(value);
      const labels = values.map(v => key === 'led_entity' ? ({0:this._t("Aus"),50:this._t("Gedimmt"),100:this._t("An")}[v]) : v+' %');
      return `<div class="setting"><div class="setting-head"><span>${icon} ${safe(this._t(label))}</span><strong>${valid ? value+' %' : this._t("Unbekannt")}</strong></div>
      <input type="range" aria-label="${safe(this._t(label))}" style="--tc-color:${color};--tc-pct:${valid ? Math.max(0,Math.min(100,(value-values[0])/(values[values.length-1]-values[0])*100)) : 0}%" data-control="${safe(key)}" data-entity="${safe(id || '')}" min="${values[0]}" max="${values[values.length-1]}" step="${values[1]-values[0]}" value="${valid ? value : values[0]}" ${valid ? '' : 'disabled'}>
      <div class="ticks">${labels.map(x => `<span>${safe(x)}</span>`).join('')}</div></div>`;
    });
    const controls = controlRows.join('');
    const artBlock = showCover ? `<img class="art cover-art" src="${safeURL}" alt="${this._t("Tonie-Cover")}" loading="eager" onerror="this.onerror=null;this.src='${TEDDY_UNKNOWN_ART}'">` : composition ? `<div class="stage" aria-label="${this._t("Toniebox mit Tonie-Figur")}">
      ${safeBoxURL ? `<img class="box-photo" src="${safeBoxURL}" alt="Toniebox" loading="lazy">` : `<div class="toy-box" style="--box-color:${color}"><div class="ear left"></div><div class="ear right"></div><div class="speaker"></div></div>`}
      ${safeURL ? `<img class="figure-photo ${imageURL === TEDDY_UNKNOWN_ART ? 'unknown-figure' : ''}" src="${safeURL}" alt="${this._t("Erkanntes Tonie-Bild")}" loading="eager" onerror="this.onerror=null;this.classList.add('unknown-figure');this.src='${TEDDY_UNKNOWN_ART}'">` : ''}
      <div class="figure-fallback" style="display:${offline || attr.figure_present === false ? 'grid' : 'none'}">🧸</div>
    </div>` : (safeURL ? `<img class="art" src="${safeURL}" alt="${this._t("Tonie-Bild")}">` : `<div class="art placeholder">🧸</div>`);

    // Additional presets and the configurable dashboard builder. Legacy
    // all/player/settings are intentionally left untouched for existing cards.
    if (['compact', 'artwork', 'status', 'tiles', 'custom'].includes(mode) || Array.isArray(this.config.preset_sections?.[mode])) {
      const volumeRaw = attr.volume_level_raw;
      const volumeNumber = Number(volumeRaw);
      const volumeText = !offline && volumeRaw !== null && volumeRaw !== undefined &&
        String(volumeRaw).trim() !== '' && Number.isInteger(volumeNumber) &&
        volumeNumber >= 0 && volumeNumber <= 16
        ? Math.round(volumeNumber * 100 / 16) + ' %' : this._t("Unbekannt");
      const boxName = String(e?.attributes?.friendly_name || '').replace(/ Now Playing$/, '');
      const resolveEar = (suffix) => {
        const match = Object.entries(this._hass?.states || {}).find(([id, state]) =>
          id.startsWith('sensor.') && state.attributes?.friendly_name === boxName + ' ' + suffix);
        return match?.[1] || null;
      };
      const earRow = (suffix, label) => {
        const state = resolveEar(suffix);
        const labelText = offline || !state || ['unknown','unavailable'].includes(state.state) ? this._t('Unbekannt') : state.state === 'pressed' ? teddyText(this._hass, 'Gedrückt') : teddyText(this._hass, 'Nicht gedrückt');
        return '<div class="ear-row"><span>' + safe(this._t(label)) + '</span><span>' +
          safe(labelText) + '</span></div>';
      };
      const smallArt = safeURL
        ? '<img class="small-art" src="' + safeURL + '" alt="' + this._t("Tonie-Bild") + '" loading="lazy">'
        : '<div class="small-art fallback-art">🧸</div>';
      const titleMarkup = '<div class="board-name">' + safe(this.config.name || e?.attributes?.friendly_name || 'Toniebox') +
        '</div><div class="board-track">' + safe(title) + '</div>';
      const playText = offline ? this._t("Toniebox offline") : attr.figure_present === false ? this._t("Figur abgenommen") :
        playing ? this._t("Wiedergabe gemeldet") : this._t("Keine Wiedergabe gemeldet");
      const progressMarkup = offline || attr.figure_present === false ? '<div class="board-note">—</div>' : dur
        ? '<div class="board-bar"><div class="board-fill" style="width:' + progress.toFixed(2) +
          '%"></div></div><div class="board-times"><span>' + (elapsed===null?'–':this.fmt(Math.min(elapsed,dur))) +
          '</span><span>' + this.fmt(dur) + '</span></div><div class="board-note">' + this._t("Fortschritt geschätzt") + '</div>'
        : '<div class="board-note">' + this._t("Laufzeit unbekannt") + '</div>';
      const modules = {
        artwork: mode === 'compact' ? smallArt : '<div class="board-artwork-media">' + artBlock + '</div>',
        title: titleMarkup,
        playback: '<div class="board-value"><span class="board-dot"></span>' + safe(playText) + '</div>',
        charger: '<div class="board-value">' + safe(chargerText) + '</div>',
        progress: progressMarkup,
        volume: '<div class="board-value strong">' + safe(volumeText) + '</div>',
        speaker: controlRows[0],
        headphone: controlRows[1],
        led: controlRows[2],
        ears: '<div class="ear-list">' +
          earRow('Großes Ohr (lauter)', this._t("Großes Ohr")) +
          earRow('Kleines Ohr (leiser)', this._t("Kleines Ohr")) + '</div>'
      };
      const selected = mode === 'custom' ? teddySelectedSections(this.config) :
        teddyPresetSections(this.config, mode);
      const layout = mode === 'compact' ? 'compact' :
        (mode === 'tiles' || mode === 'status' || (mode === 'custom' && this.config.layout === 'grid'))
          ? 'grid' : 'stack';
      const cols = mode === 'custom' ? Math.min(3, Math.max(1, parseInt(this.config.columns, 10) || 2)) : 2;
      const items = selected.filter(id => !(id === 'playback' && selected.includes('title') && offline)).map(id => {
        const label = TEDDY_SECTIONS.find(([name]) => name === id)?.[1] || id;
        // User-defined width of every module in grid mode, clamped to the
        // current number of columns. Old cards without widths stay 1-column.
        const requestedWidth = this.config?.section_widths?.[id];
        const parsedWidth = Number(requestedWidth);
        const span = Number.isInteger(parsedWidth) && parsedWidth >= 1
          ? Math.min(cols, parsedWidth) : 1;
        const widthStyle = mode === 'custom' && layout === 'grid'
          ? ' style="--section-span:' + span + '"' : '';
        // An artwork heading used to push the image sideways because the
        // artwork container and section shared one CSS class.
        const labelHtml = ['artwork','title','speaker','headphone','led'].includes(id) ? '' :
          '<div class="section-label">' + safe(this._t(label)) + '</div>';
        return '<section class="board-section board-' + id + '"' + widthStyle +
          '>' + labelHtml + modules[id] + '</section>';
      }).join('');
      this.shadowRoot.innerHTML = `<style>
        :host{display:block}
        ha-card{padding:16px;border-radius:18px;overflow:hidden;background:linear-gradient(135deg,${color}20,transparent 73%),var(--ha-card-background,var(--card-background-color,#fff))}
        .board{display:grid;gap:12px;min-width:0}
        .board.grid{grid-template-columns:repeat(var(--board-cols),minmax(0,1fr))}
        .board.grid .board-section{grid-column:span var(--section-span,1)}
        .board.compact{display:flex;align-items:center;flex-wrap:wrap;gap:9px}
        .board-section{min-width:0;padding:13px;border-radius:13px;border:1px solid var(--divider-color,#ddd);background:color-mix(in srgb,var(--card-background-color,#fff),${color} 5%)}
        .board.compact .board-section{padding:0;border:0;background:none}
        .board.compact .board-artwork{width:72px}
        .board.compact .board-title{flex:1 1 120px}
        .board.compact .section-label{display:none}
        .board.compact .board-track{font-size:16px}
        .board.compact .board-playback,.board.compact .board-volume{font-size:12px}
        .section-label{font-size:11px;opacity:.63;margin-bottom:7px}
        .board-name{font-size:12px;opacity:.72;margin-bottom:4px;overflow-wrap:anywhere}
        .board-track{font-size:19px;font-weight:700;line-height:1.3;overflow-wrap:anywhere}
        .board-value{font-size:14px;line-height:1.5;overflow-wrap:anywhere}
        .board-value.strong{font-size:20px;font-weight:650}
        .board-dot{display:inline-block;width:9px;height:9px;border-radius:50%;background:${playing?'#36ad68':'#999'};margin-right:8px}
        .board-bar{height:8px;background:var(--divider-color,#ddd);border-radius:9px;overflow:hidden;margin-top:6px}
        .board-fill{height:100%;background:${color}}
        .board-times,.ear-row{display:flex;justify-content:space-between;gap:12px}
        .board-times{font-size:12px;margin-top:6px;opacity:.8}
        .board-note{font-size:11px;opacity:.7;margin-top:6px}
        .ear-list{display:grid;gap:9px}.ear-row{font-size:12px;flex-wrap:wrap}
        .ear-row span:last-child{font-weight:600}
        .small-art{display:block;width:64px;height:64px;object-fit:contain;border-radius:12px;background:${color}23}
        .fallback-art{display:grid;place-items:center;font-size:32px}
        .board-artwork-media{display:flex;justify-content:center;align-items:center;min-width:0;overflow:hidden}
        .board-artwork-media .art{width:min(100%,205px);height:205px;object-fit:contain;border-radius:14px}
        .board-artwork-media .placeholder{display:grid;place-items:center;font-size:52px;background:${color}25}
        .stage{position:relative;width:205px;max-width:100%;height:210px;overflow:hidden;border-radius:16px;flex-shrink:1;background:radial-gradient(circle at 45% 37%,#ffffff15,transparent 70%)}
        .toy-box{position:absolute;left:18px;top:35px;width:170px;height:156px;border-radius:19px 24px 10px 12px;background:var(--box-color);box-shadow:inset -14px -6px 23px #0003,inset 12px 11px 20px #fff3,9px 10px 14px #0002;transform:skewY(-2deg)}
        .toy-box::before{content:'';position:absolute;left:13px;top:-10px;width:144px;height:30px;border-radius:70% 65% 35% 35%;background:color-mix(in srgb,var(--box-color),white 35%);transform:skewY(2deg)}
        .ear{position:absolute;top:-24px;width:26px;height:31px;background:#929294;clip-path:polygon(50% 0,100% 100%,0 100%);z-index:1}.ear.left{left:39px}.ear.right{right:34px}
        .speaker{position:absolute;left:28px;top:49px;width:111px;height:80px;opacity:.6;background-image:radial-gradient(#18181a 2.4px,transparent 2.5px);background-size:12px 12px;clip-path:ellipse(50% 49%)}
        .box-photo{position:absolute;inset:4px 0 0;width:100%;height:91%;object-fit:contain}
        .figure-photo{position:absolute;inset:auto 0 0 auto;width:85%;height:85%;object-fit:contain;z-index:2}
        .figure-photo.unknown-figure{width:38%;height:38%;right:9%;bottom:8%}
        .figure-fallback{position:absolute;bottom:8px;left:77px;place-items:center;width:63px;height:76px;font-size:57px;z-index:2}
        .setting{padding:2px 0 4px}.setting-head{display:flex;justify-content:space-between;gap:7px;font-size:12px;margin-bottom:8px}
        .setting input{width:100%;accent-color:${color};cursor:pointer}
        .setting input:disabled{opacity:.45;cursor:not-allowed}
        .ticks{display:flex;justify-content:space-between;font-size:10px;opacity:.7;margin-top:4px}
        @media(max-width:640px){.board.grid{grid-template-columns:1fr}.board.grid .board-section{grid-column:1/-1}}
        @media(max-width:370px){ha-card{padding:9px}.board-section{padding:9px}.board-track{font-size:16px}}
      :host{--tc-radius:14px;--tc-inset:color-mix(in srgb,var(--card-background-color,#fff) 97%,var(--primary-text-color,#20242b) 3%);--tc-line:color-mix(in srgb,var(--primary-text-color,#20242b) 12%,transparent);container-type:inline-size}
ha-card{box-sizing:border-box;padding:18px;border-radius:var(--tc-radius);border:1px solid var(--tc-line);background:var(--ha-card-background,var(--card-background-color,#fff));box-shadow:none}
button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color,#168cbe);outline-offset:3px}
button,input,select{touch-action:manipulation}
.board{gap:14px}.board-section{padding:14px;border:0;border-radius:16px;background:var(--tc-inset);overflow-wrap:anywhere}.board-track{font-size:21px}.section-label{font-size:12px;opacity:1;color:var(--secondary-text-color)}.board-bar{height:9px}.board.compact .board-section{padding:0;background:none}.board-section .stage{max-width:100%}.board-artwork-media .art{height:auto;aspect-ratio:1}@container(max-width:340px){.board.grid{grid-template-columns:1fr}.board.grid .board-section{grid-column:1/-1}}.setting-head{align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:3px;font-size:14px}.setting-head strong{font-variant-numeric:tabular-nums}
.setting input[type=range]{appearance:none;-webkit-appearance:none;display:block;width:100%;height:44px;margin:0;padding:0;border:0;background:transparent;cursor:pointer;--tc-track:color-mix(in srgb,var(--primary-text-color,#20242b) 22%,transparent)}
.setting input[type=range]::-webkit-slider-runnable-track{height:9px;border-radius:20px;background:linear-gradient(to right,var(--tc-color) var(--tc-pct),var(--tc-track) var(--tc-pct))}
.setting input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;margin-top:-4.5px;border:2px solid var(--card-background-color,#fff);border-radius:50%;background:var(--tc-color);box-shadow:0 0 0 1px var(--tc-color)}
.setting input[type=range]::-moz-range-track{height:9px;border-radius:20px;background:var(--tc-track)}
.setting input[type=range]::-moz-range-progress{height:9px;border-radius:20px;background:var(--tc-color)}
.setting input[type=range]::-moz-range-thumb{width:14px;height:14px;border:2px solid var(--card-background-color,#fff);border-radius:50%;background:var(--tc-color)}
.setting input[type=range]:disabled{opacity:.45;cursor:not-allowed}.ticks{gap:4px;flex-wrap:wrap}

.board-section{padding:10px;background:var(--tc-inset);border-radius:14px}.board-track{font-size:19px}.board-name{font-size:13px}.board-section .setting{padding:0}.board-section .setting input[type=range]{height:32px}.board-section .stage{height:185px}.board.grid{gap:10px}.board-section.board-title{align-content:center}.board-section.board-artwork{background:none}.board-section .board-note{margin-top:3px}
:host{--tc-radius:14px;--tc-inset:color-mix(in srgb,var(--card-background-color,#fff) 97%,var(--primary-text-color,#20242b) 3%);--tc-line:color-mix(in srgb,var(--primary-text-color,#20242b) 14%,transparent)}ha-card{border-radius:var(--tc-radius);box-shadow:none;padding:14px;color:var(--primary-text-color)}button,select,input:not([type=range]):not([type=checkbox]){border-radius:8px}button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid var(--primary-color,#168cbe);outline-offset:2px}.setting{padding:7px 0}.setting input[type=range]{height:32px}.panel,.step,.board-section,.status-item,.light-status,.light-color,.backup-preview{border-radius:10px;box-shadow:none}.panel{background:none;border:0}.board-section{background:var(--tc-inset)}.board-section.board-artwork{background:none}.setting-head{font-size:14px}.ticks{font-size:11px}
</style><ha-card><div class="board ${layout}" style="--board-cols:${cols}">${items ||
        '<div class="board-note">' + this._t("Keine Bausteine ausgewählt – im Karteneditor auswählen.") + '</div>'}</div></ha-card>`;
      return;
    }
    this.shadowRoot.innerHTML = `<style>
    :host{display:block}ha-card{padding:20px;background:linear-gradient(135deg,${color}24,transparent 70%),var(--ha-card-background,var(--card-background-color,#fff));border-radius:18px}
    .flex{display:flex;gap:16px;align-items:center}
    .stage{position:relative;width:205px;height:210px;flex:0 0 205px;overflow:hidden;border-radius:16px;background:radial-gradient(circle at 45% 37%,#ffffff15,transparent 70%)}
    .toy-box{position:absolute;left:18px;top:35px;width:170px;height:156px;border-radius:19px 24px 10px 12px;background:var(--box-color);box-shadow:inset -14px -6px 23px #0003,inset 12px 11px 20px #fff3,9px 10px 14px #0002;transform:skewY(-2deg)}
    .toy-box::before{content:'';position:absolute;left:13px;top:-10px;width:144px;height:30px;border-radius:70% 65% 35% 35%;background:color-mix(in srgb,var(--box-color),white 35%);transform:skewY(2deg)}
    .ear{position:absolute;top:-24px;width:26px;height:31px;background:#929294;clip-path:polygon(50% 0,100% 100%,0 100%);z-index:1}.ear.left{left:39px}.ear.right{right:34px}
    .speaker{position:absolute;left:28px;top:49px;width:111px;height:80px;opacity:.6;background-image:radial-gradient(#18181a 2.4px,transparent 2.5px);background-size:12px 12px;clip-path:ellipse(50% 49%)}
    .box-photo{position:absolute;inset:4px 0 0 0;width:100%;height:91%;object-fit:contain}
    .figure-photo{position:absolute;inset:auto 0 0 auto;width:85%;height:85%;object-fit:contain;object-position:center;filter:drop-shadow(1px 4px 5px #0006);z-index:2}
    .figure-photo.unknown-figure{width:38%;height:38%;right:9%;bottom:8%}
    .figure-fallback{position:absolute;bottom:8px;left:77px;place-items:center;width:63px;height:76px;font-size:57px;z-index:2;filter:drop-shadow(2px 5px 3px #0003)}
    .stage + .detail{min-width:0;flex:1}
    @media(max-width:440px){.flex{flex-direction:column;align-items:stretch}.stage{align-self:center}.title{font-size:19px}}.art{width:122px;height:122px;border-radius:16px;flex-shrink:0;object-fit:contain;object-position:center;background:${color}40}
    .cover-art{width:205px;height:205px;object-fit:contain;object-position:center;background:transparent}
    .placeholder{display:grid;place-items:center;font-size:50px}.eyebrow{opacity:.7;font-size:12px}.title{font-size:21px;font-weight:700;line-height:1.3;margin-top:6px;overflow-wrap:anywhere}
    .state{margin-top:10px;font-size:13px}.dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:${playing?'#36ad68':'#888'};margin-right:5px}
    .bar{height:8px;background:var(--divider-color,#ddd);border-radius:12px;overflow:hidden;margin-top:20px}.fill{height:100%;background:${color};width:${progress.toFixed(2)}%}
    .times{display:flex;justify-content:space-between;opacity:.72;font-size:12px;margin-top:6px}.foot{font-size:12px;opacity:.75;margin-top:12px}
    @media(max-width:350px){.art{width:85px;height:85px}.title{font-size:17px}}
    .panel{margin-top:18px;padding-top:14px;border-top:1px solid var(--divider-color,#ddd)}
    .panel-title{font-weight:700;margin-bottom:15px}.setting{padding:10px 0 16px}
    .setting + .setting{border-top:1px solid var(--divider-color,#ddd)}
    .setting-head{display:flex;justify-content:space-between;gap:12px;font-size:14px;margin-bottom:12px}
    .setting input{width:100%;accent-color:var(--primary-color,#8f77c7);cursor:pointer}
    .setting input:disabled{opacity:.45;cursor:not-allowed}.ticks{display:flex;justify-content:space-between;font-size:11px;opacity:.7;margin-top:4px}
    .player .panel,.player .status-foot{display:none}
    .settings .flex,.settings .bar,.settings .times,.settings .duration-foot{display:none}
    .settings .panel{margin-top:0;padding-top:0;border-top:0}
    :host{--tc-radius:14px;--tc-inset:color-mix(in srgb,var(--card-background-color,#fff) 97%,var(--primary-text-color,#20242b) 3%);--tc-line:color-mix(in srgb,var(--primary-text-color,#20242b) 12%,transparent);container-type:inline-size}
ha-card{box-sizing:border-box;padding:18px;border-radius:var(--tc-radius);border:1px solid var(--tc-line);background:var(--ha-card-background,var(--card-background-color,#fff));box-shadow:none}
button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color,#168cbe);outline-offset:3px}
button,input,select{touch-action:manipulation}
.flex{gap:14px;flex-wrap:wrap}.detail{flex:1 1 150px;min-width:0}.stage,.art{max-width:100%;border-radius:18px}.cover-art{height:auto;aspect-ratio:1}.title{font-size:22px}.panel{padding:14px;border:0;border-radius:16px;background:var(--tc-inset)}.settings .panel{padding:0;background:transparent}.setting+.setting{border:0}.setting{padding:8px 0}.bar{height:9px}.times{font-variant-numeric:tabular-nums}.setting-head{align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:3px;font-size:14px}.setting-head strong{font-variant-numeric:tabular-nums}
.setting input[type=range]{appearance:none;-webkit-appearance:none;display:block;width:100%;height:44px;margin:0;padding:0;border:0;background:transparent;cursor:pointer;--tc-track:color-mix(in srgb,var(--primary-text-color,#20242b) 22%,transparent)}
.setting input[type=range]::-webkit-slider-runnable-track{height:9px;border-radius:20px;background:linear-gradient(to right,var(--tc-color) var(--tc-pct),var(--tc-track) var(--tc-pct))}
.setting input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;margin-top:-4.5px;border:2px solid var(--card-background-color,#fff);border-radius:50%;background:var(--tc-color);box-shadow:0 0 0 1px var(--tc-color)}
.setting input[type=range]::-moz-range-track{height:9px;border-radius:20px;background:var(--tc-track)}
.setting input[type=range]::-moz-range-progress{height:9px;border-radius:20px;background:var(--tc-color)}
.setting input[type=range]::-moz-range-thumb{width:14px;height:14px;border:2px solid var(--card-background-color,#fff);border-radius:50%;background:var(--tc-color)}
.setting input[type=range]:disabled{opacity:.45;cursor:not-allowed}.ticks{gap:4px;flex-wrap:wrap}

.flex{display:grid;grid-template-columns:minmax(0,42%) minmax(0,1fr);align-items:center;gap:12px}.stage{width:205px;max-width:100%;height:180px}.stage .box-photo{height:91%}.art{max-width:100%;height:auto;aspect-ratio:1}.detail{min-width:0}.eyebrow{font-size:13px;opacity:1;color:var(--secondary-text-color)}.title{font-size:20px;margin-top:3px}.state{margin-top:6px}.status-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}.status-item{background:var(--tc-inset);padding:11px;border-radius:12px;min-width:0;overflow-wrap:anywhere}.status-item span{display:block;color:var(--secondary-text-color);font-size:12px;margin-bottom:4px}.status-item strong{font-size:14px}.panel{background:none;padding:0;margin-top:14px;border:0}.panel-title{margin-bottom:5px}.setting{padding:5px 0}.setting input[type=range]{height:32px}.ticks{margin-top:0}.duration-foot{margin-top:5px}.player .status-grid .volume-status{display:none}.settings .status-grid{display:none}.settings .panel{margin-top:0}@container(max-width:290px){.flex{grid-template-columns:1fr}.stage,.art{justify-self:center}.status-grid{grid-template-columns:1fr}}
:host{--tc-radius:14px;--tc-inset:color-mix(in srgb,var(--card-background-color,#fff) 97%,var(--primary-text-color,#20242b) 3%);--tc-line:color-mix(in srgb,var(--primary-text-color,#20242b) 14%,transparent)}ha-card{border-radius:var(--tc-radius);box-shadow:none;padding:14px;color:var(--primary-text-color)}button,select,input:not([type=range]):not([type=checkbox]){border-radius:8px}button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid var(--primary-color,#168cbe);outline-offset:2px}.setting{padding:7px 0}.setting input[type=range]{height:32px}.panel,.step,.board-section,.status-item,.light-status,.light-color,.backup-preview{border-radius:10px;box-shadow:none}.panel{background:none;border:0}.board-section{background:var(--tc-inset)}.board-section.board-artwork{background:none}.setting-head{font-size:14px}.ticks{font-size:11px}
</style><ha-card class="${mode}"><div class="flex">${artBlock}
    <div class="detail"><div class="eyebrow">${safe(this.config.name || e?.attributes?.friendly_name || 'TeddyCloud Home Assistant Integration')}</div><div class="title">${safe(title)}</div>
    ${offline || attr.figure_present === false ? '' : `<div class="state"><i class="dot"></i>${playing?this._t("Wiedergabe gemeldet"):this._t("Keine Wiedergabe gemeldet")}</div>`}</div></div>
    ${!offline && attr.figure_present !== false && dur ? `<div class="bar"><div class="fill"></div></div><div class="times"><span>${elapsed===null?'–':this.fmt(Math.min(elapsed,dur))}</span><span>${this.fmt(dur)}</span></div><div class="foot duration-foot">${this._t("Fortschritt geschätzt")}</div>` : ''}
    <div class="status-grid"><div class="status-item"><span>${this._t("Ladestation")}</span><strong>${safe(chargerText)}</strong></div><div class="status-item volume-status"><span>${this._t("Aktuelle Lautstärke")}</span><strong>${!offline && Number.isInteger(Number(attr.volume_level_raw)) && attr.volume_level_raw !== null && attr.volume_level_raw !== undefined && String(attr.volume_level_raw).trim() !== '' && Number(attr.volume_level_raw)>=0 && Number(attr.volume_level_raw)<=16 ? Math.round(Number(attr.volume_level_raw)*100/16)+' %' : this._t("Unbekannt")}</strong></div></div>
    <div class="panel"><div class="panel-title">⚙️ ${this._t("Toniebox-Einstellungen")}</div>${controls}</div>
    </ha-card>`;
  }
}

/* Visual editor: includes unavailable entities so the box need not be running. */
/* Simple visual editor for people who don't want to edit YAML. */
class TeddyCloudHomeAssistantCardEditor extends HTMLElement {
  _t(key) { return teddyText(this._hass, key); }
  constructor() {
    super();
    this.attachShadow({mode:'open'});
    this._advancedOpen = false;
    this._fingerprint = null;
  }
  setConfig(config) {
    this._config = {...config};
    this.render();
  }
  _availableBoxes() {
    const all = Object.entries(this._hass?.states || {})
      .filter(([id]) => id.startsWith('media_player.'))
      .sort(([a], [b]) => a.localeCompare(b, 'de'));
    const matches = all.filter(([id, state]) =>
      /tonie|teddy/i.test(id + ' ' + (state.attributes?.friendly_name || '')) ||
      state.attributes?.box_color !== undefined ||
      state.attributes?.content_audio_id !== undefined);
    const boxes = matches.length ? matches : all;
    // An existing, customized entity must stay selectable even when offline.
    const selected = this._config?.entity;
    if (selected && !boxes.some(([id]) => id === selected)) {
      const old = all.find(([id]) => id === selected);
      if (old) boxes.unshift(old);
    }
    return boxes;
  }
  set hass(value) {
    this._hass = value;
    const boxes = this._availableBoxes();
    const fingerprint = teddyLanguage(value) + ':' + boxes.map(([id, state]) =>
      id + ':' + (state.attributes?.friendly_name || '')).join('|');
    if (fingerprint === this._fingerprint) return;
    this._fingerprint = fingerprint;
    // Automatically choose the sole detected Toniebox for new cards. Don't
    // replace a user's explicit choice or a temporarily offline entity.
    const current = this._config?.entity;
    const oneToniebox = boxes.length === 1 && (
      /tonie|teddy/i.test(boxes[0][0] + ' ' + (boxes[0][1].attributes?.friendly_name || '')) ||
      boxes[0][1].attributes?.box_color !== undefined ||
      boxes[0][1].attributes?.content_audio_id !== undefined);
    if (this._config && oneToniebox &&
        (!current || (current === 'media_player.meine_toniebox_now_playing' &&
          !this._hass?.states?.[current]))) {
      if (current !== boxes[0][0]) {
        this._config = {...this._config, entity: boxes[0][0]};
        this._notify();
      }
    }
    this.render();
  }
  _notify() {
    this.dispatchEvent(new CustomEvent('config-changed', {
      detail:{config:this._config}, bubbles:true, composed:true
    }));
  }
  render() {
    if (!this.shadowRoot || !this._config) return;
    const escape = value => String(value ?? '').replace(/[&<>"']/g,
      char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
    const mode = this._config.mode || 'all';
    const box = this._config.entity || '';
    const choices = this._availableBoxes();
    const options = choices.map(([id, state]) =>
      "<option value='" + escape(id) + "'" + (id === box ? " selected" : "") + ">" +
      escape(state.attributes?.friendly_name || id) + "</option>").join('');
    const presets = [
      ['all','🧸',this._t("Alles"),this._t("Toniebox und Einstellungen")],
      ['player','🎵',this._t("Musik"),this._t("Bild und Titel")],
      ['compact','▬',this._t("Kompakt"),this._t("Schmale Leiste")],
      ['artwork','🖼️',this._t("Großes Bild"),this._t("Tonie im Mittelpunkt")],
      ['tiles','▦',this._t("Kacheln"),this._t("Übersichtliche Kacheln")],
      ['status','📊','Status',this._t("Alle wichtigen Infos")],
      ['settings','⚙️',this._t("Einstellungen"),this._t("Lautstärkelimits und LED")],
      ['custom','🧩',this._t("Selbst gestalten"),this._t("Eigene Bausteine wählen")]
    ];
    const presetHtml = presets.map(([id, icon, name, description]) =>
      "<button type='button' class='preset" + (mode === id ? " selected" : "") +
      "' data-preset='" + escape(id) + "' aria-pressed='" + (mode === id) + "'>" +
      "<span class='preset-icon'>" + escape(icon) + "</span>" +
      "<span class='preset-body'><strong>" + escape(name) + "</strong>" +
      "<small>" + escape(description) + "</small></span>" +
      "<span class='preset-check'>" + (mode === id ? "✓" : "") + "</span></button>"
    ).join('');
    const custom = mode === 'custom';
    const layout = this._config.layout === 'stack' ? 'stack' : 'grid';
    const columns = Math.min(3, Math.max(1, Number(this._config.columns) || 2));
    const color = /^#[0-9a-f]{6}$/i.test(this._config.color || '') ?
      this._config.color : '#8f77c7';
    const selected = teddySelectedSections(this._config).length;
    const showDetails = this._advancedOpen ||
      Boolean(this.shadowRoot.querySelector?.('details')?.open);
    this.shadowRoot.innerHTML = [
      "<style>",
      ":host{display:block;color:var(--primary-text-color)}",
      ".step{margin:0 0 22px}.step h3{font-size:16px;font-weight:650;margin:0 0 5px}",
      ".help{font-size:12px;line-height:1.4;color:var(--secondary-text-color);margin:5px 0 10px}",
      "select,input[type=text],input[type=color]{box-sizing:border-box;width:100%;padding:10px;border:1px solid var(--divider-color,#777);border-radius:10px;background:var(--card-background-color,#222);color:var(--primary-text-color);font:inherit}",
      ".preset-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin-top:12px}",
      ".preset{display:flex;text-align:left;align-items:center;gap:8px;min-width:0;min-height:70px;padding:10px;border:2px solid var(--divider-color,#777);border-radius:12px;background:var(--card-background-color,#222);color:inherit;cursor:pointer;font:inherit}",
      ".preset.selected{border-color:var(--primary-color,#03a9f4);background:color-mix(in srgb,var(--primary-color,#03a9f4) 12%,var(--card-background-color,#222))}",
      ".preset:focus-visible,.actions button:focus-visible{outline:2px solid var(--primary-color,#03a9f4);outline-offset:2px}",
      ".preset-icon{font-size:23px;flex:none}.preset-body{display:grid;gap:3px;flex:1;min-width:0}",
      ".preset-body strong{font-size:13px}.preset-body small{font-size:11px;color:var(--secondary-text-color);line-height:1.3}",
      ".preset-check{color:var(--primary-color,#03a9f4);font-weight:bold;font-size:18px;flex:none}",
      ".section-editor{display:grid;gap:7px;margin-top:10px}.section-row{display:flex;align-items:center;gap:5px;padding:7px;border:1px solid var(--divider-color,#777);border-radius:9px}",
      ".section-row label{display:flex;align-items:center;gap:8px;flex:1;min-width:0;font-size:13px;cursor:pointer}",
      ".section-row input{width:17px;height:17px;accent-color:var(--primary-color,#03a9f4);flex:none}",
      ".section-row button,.actions button{border:1px solid var(--divider-color,#777);border-radius:7px;padding:7px 10px;background:transparent;color:inherit;cursor:pointer;font:inherit}",
      ".section-row .width-choice{width:auto;max-width:120px;min-width:100px;padding:7px 5px;font-size:12px;flex-shrink:0}",
      ".section-width-label{font-size:11px;color:var(--secondary-text-color);white-space:nowrap}",
      ".section-row button:disabled{opacity:.35;cursor:default}",
      ".field{margin:12px 0}.field label{display:block;font-size:13px;font-weight:500;margin-bottom:5px}",
      ".custom-tools{display:grid;grid-template-columns:1fr 1fr;gap:10px}",
      "details{border-top:1px solid var(--divider-color,#777);padding:14px 0 4px}",
      "summary{font-weight:550;cursor:pointer;user-select:none}",
      ".version{opacity:.55;font-size:10px;margin-top:12px}",
      ".missing{font-size:12px;color:var(--warning-color,#d18b2f)}",
      "@media(max-width:380px){.preset-grid{grid-template-columns:1fr}.custom-tools{grid-template-columns:1fr}}",
      ":host{--tc-radius:14px;--tc-inset:color-mix(in srgb,var(--card-background-color,#fff) 97%,var(--primary-text-color,#20242b) 3%);--tc-line:color-mix(in srgb,var(--primary-text-color,#20242b) 12%,transparent);container-type:inline-size}\nha-card{box-sizing:border-box;padding:18px;border-radius:var(--tc-radius);border:1px solid var(--tc-line);background:var(--ha-card-background,var(--card-background-color,#fff));box-shadow:none}\nbutton:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color,#168cbe);outline-offset:3px}\nbutton,input,select{touch-action:manipulation}\n.step{padding:14px;border:1px solid var(--tc-line);border-radius:16px;background:var(--tc-inset)}.preset{min-height:76px;border-radius:14px;border-width:1px}.preset.selected{box-shadow:inset 0 0 0 1px var(--primary-color)}.preset-body strong,.preset-body small{overflow-wrap:anywhere}.section-row{flex-wrap:wrap;gap:8px;padding:10px;border-radius:14px;background:var(--card-background-color,#fff)}.section-row label{min-height:44px;min-width:130px;overflow-wrap:anywhere}.section-row button{min-width:44px;min-height:44px}.section-row input{width:20px;height:20px}select,input[type=text],input[type=color]{min-height:44px;border-radius:12px}@container(max-width:380px){.preset-grid,.custom-tools{grid-template-columns:1fr}.section-row label{flex:1 0 100%}}",
      ":host{--tc-radius:14px;--tc-inset:color-mix(in srgb,var(--card-background-color,#fff) 97%,var(--primary-text-color,#20242b) 3%);--tc-line:color-mix(in srgb,var(--primary-text-color,#20242b) 14%,transparent)}ha-card{border-radius:var(--tc-radius);box-shadow:none;padding:14px;color:var(--primary-text-color)}button,select,input:not([type=range]):not([type=checkbox]){border-radius:8px}button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid var(--primary-color,#168cbe);outline-offset:2px}.setting{padding:7px 0}.setting input[type=range]{height:32px}.panel,.step,.board-section,.status-item,.light-status,.light-color,.backup-preview{border-radius:10px;box-shadow:none}.panel{background:none;border:0}.board-section{background:var(--tc-inset)}.board-section.board-artwork{background:none}.setting-head{font-size:14px}.ticks{font-size:11px}.step{padding:12px;border:1px solid var(--tc-line);background:var(--tc-inset)}.preset,.section-row{border-radius:8px;background:var(--card-background-color,#fff)}.preset.selected{border-color:var(--primary-color,#168cbe)}",
      "</style>",
      "<section class='step'><h3>" + this._t("1. Deine Toniebox") + "</h3>",
      "<div class='help'>" + this._t("Wähle die Toniebox aus. Mehr musst du dafür nicht einstellen.") + "</div>",
      "<select id='entity' aria-label='" + this._t("Toniebox auswählen") + "'><option value=''>– " + this._t("Toniebox auswählen") + " –</option>",
      options,"</select>",
      choices.length === 0 ? "<div class='missing'>" + this._t("Keine Toniebox erkannt? Unten unter „Weitere Einstellungen“ kannst du die Entitäts-ID eingeben.") + "</div>" : "",
      "</section>",
      "<section class='step'><h3>" + this._t("2. So soll deine Karte aussehen") + "</h3>",
      "<div class='help'>" + this._t("Einfach eine Ansicht antippen – rechts siehst du sofort die Vorschau.") + "</div>",
      "<div class='preset-grid' role='group' aria-label='" + this._t("Dashboard-Ansicht wählen") + "'>",
      presetHtml,"</div></section>",
      !custom ? ["<section class='step'><h3>" + this._t("3. Deine Bausteine") + "</h3>",
        "<div class='help'>" + this._t("Wähle nur das aus, was du sehen möchtest.") + "</div>",
        "<div class='section-editor'>", this.sectionEditorRows(escape), "</div></section>"].join('') : "",
      custom ? [
        "<section class='step'><h3>" + this._t("3. Deine Bausteine") + "</h3>",
        "<div class='help'>" + this._t("Wähle nur das aus, was du sehen möchtest.") + " ",
        selected, " " + this._t("Bausteine aktiv.") + " ",layout === 'grid' ?
          this._t("Für jeden Baustein kannst du rechts die Breite einstellen.") :
          this._t("Für eigene Breiten „Kacheln“ auswählen."),"</div>",
        "<div class='custom-tools'><div class='field'><label for='layout'>" + this._t("Anordnung") + "</label>",
        "<select id='layout'><option value='grid'", layout === 'grid' ? " selected" : "",
        ">" + this._t("Kacheln") + "</option><option value='stack'",layout === 'stack' ? " selected" : "",
        ">" + this._t("Untereinander") + "</option></select></div>",
        layout === 'grid' ? [
          "<div class='field'><label for='columns'>" + this._t("Spalten") + "</label><select id='columns'>",
          [1,2,3].map(n => "<option value='" + n + "'" +
            (columns === n ? " selected" : "") + ">" + n + "</option>").join(''),
          "</select></div>"
        ].join('') : "",
        "</div><div class='section-editor'>", this.sectionEditorRows(escape), "</div></section>"
      ].join('') : "",
      "<details id='advanced'",showDetails ? " open" : "","><summary>⚙️ " + this._t("Weitere Einstellungen (optional)") + "</summary>",
      "<div class='field'><label for='name'>" + this._t("Eigener Anzeigename") + "</label>",
      "<input type='text' id='name' placeholder='" + this._t("z. B. Kinderzimmer") + "' value='",escape(this._config.name || ''),"'></div>",
      "<div class='field'><label for='color'>" + this._t("Toniebox-Farbe") + "</label>",
      "<input type='color' id='color' value='",escape(color),"'></div>",
      "<div class='field'><label for='artwork_mode'>" + this._t("Bild anzeigen als") + "</label>",
      "<select id='artwork_mode'>",
      [['auto',this._t("Automatisch")],['figure',this._t("Figur auf Toniebox")],['cover',this._t("Nur Coverbild")]].map(([id,name]) =>
        "<option value='" + id + "'" + ((this._config.artwork_mode || 'auto') === id ? " selected" : "") + ">" +
        name + "</option>").join(''),
      "</select></div>",
      "<div class='field'><label><input type='checkbox' id='composition' ",
      this._config.composition !== false ? "checked" : "",
      "> " + this._t("Toniebox mit Figur anzeigen") + "</label></div>",
      "<div class='field'><label for='manual'>" + this._t("Entitäts-ID manuell eingeben (nur bei Bedarf)") + "</label>",
      "<input type='text' id='manual' placeholder='media_player.meine_toniebox' value='",escape(box),"'></div>",
      "</details>",
      "<div class='version'>" + this._t("TeddyCloud Karteneditor · Auswahl wird automatisch in die Kartenvorschau übernommen") + "</div>"
    ].join('');
    const element = id => this.shadowRoot.getElementById(id);
    element('entity').addEventListener('change', e => this.change('entity', e.target.value));
    this.shadowRoot.querySelectorAll('button[data-preset]').forEach(button =>
      button.addEventListener('click', e => this.choosePreset(e.currentTarget.dataset.preset)));
    element('layout')?.addEventListener('change', e => this.change('layout', e.target.value));
    element('columns')?.addEventListener('change', e => this.change('columns', Number(e.target.value)));
    this.shadowRoot.querySelectorAll('input[data-section]').forEach(input =>
      input.addEventListener('change', e => this.changeSections(e.target.dataset.section, e.target.checked)));
    this.shadowRoot.querySelectorAll('select[data-width]').forEach(input =>
      input.addEventListener('change', e => this.changeSectionWidth(e.target.dataset.width, Number(e.target.value))));
    this.shadowRoot.querySelectorAll('button[data-move]').forEach(button =>
      button.addEventListener('click', e => this.moveSection(e.currentTarget.dataset.move, Number(e.currentTarget.dataset.step))));
    for (const field of ['name','color','artwork_mode']) {
      element(field)?.addEventListener('change', e => this.change(field, e.target.value));
    }
    element('composition')?.addEventListener('change', e => this.change('composition', e.target.checked));
    element('manual')?.addEventListener('change', e => this.change('entity',e.target.value.trim()));
    element('advanced')?.addEventListener('toggle', e => {this._advancedOpen = e.target.open;});
  }
  choosePreset(mode) {
    if (!['all','player','compact','artwork','tiles','status','settings','custom'].includes(mode)) return;
    // New self-built cards start with a useful selection, not 10 busy boxes.
    const extra = mode === 'custom' && !Array.isArray(this._config.sections) ?
      {layout:'grid',columns:2,sections:['artwork','title','playback','charger','volume']} : {};
    this._config = {...this._config,mode,...extra};
    this._notify();
    this.render();
  }
  sectionEditorRows(escape) {
    const preset = (this._config.mode || 'all') !== 'custom';
    const selected = preset ? teddyPresetSections(this._config, ['cover_tonie','cover_box'].includes(this._config.mode) ? 'player' : (this._config.mode || 'all')) : teddySelectedSections(this._config);
    const ordered = [...selected, ...TEDDY_SECTION_IDS.filter(id => !selected.includes(id))];
    const grid = !preset && this._config.layout !== 'stack';
    const columns = Math.min(3, Math.max(1, Number(this._config.columns) || 2));
    return ordered.map(id => {
      const label = TEDDY_SECTIONS.find(([key]) => key === id)?.[1] || id;
      const index = selected.indexOf(id);
      // Each enabled block gets its own width control. A span is relative to
      // the whole card grid, not a fixed pixel width.
      const configured = Number(this._config.section_widths?.[id]);
      const current = Number.isInteger(configured) && configured > 0
        ? Math.min(columns, configured) : 1;
      const widthSelect = grid && index >= 0 ? (
        "<select class='width-choice' data-width='" + escape(id) +
        "' aria-label='" + escape(this._t(label)) + "" + this._t(" Breite") + "'>" +
        Array.from({length:columns}, (_, i) => {
          const n = i + 1;
          const option = n === columns && n > 1 ? this._t("Volle Breite") :
            n + (n === 1 ? this._t(" Spalte") : this._t(" Spalten"));
          return "<option value='" + n + "'" + (n === current ? ' selected' : '') +
            ">" + option + "</option>";
        }).join('') + "</select>"
      ) : '';
      return "<div class='section-row'><label><input type='checkbox' data-section='" +
        escape(id) + "'" + (index>=0 ? " checked" : "") + "> " + escape(this._t(label)) +
        "</label>" + (preset ? '' : widthSelect +
        "<button type='button' data-move='" + escape(id) +
        "' data-step='-1' aria-label='" + escape(this._t(label)) + "" + this._t(" nach oben") + "'" +
        (index<1 ? " disabled" : "") + ">↑</button><button type='button' data-move='" +
        escape(id) + "' data-step='1' aria-label='" + escape(this._t(label)) + "" + this._t(" nach unten") + "'" +
        (index<0 || index>=selected.length-1 ? " disabled" : "") + ">↓</button>") + "</div>";
    }).join('');
  }
  changeSectionWidth(id, width) {
    if (!TEDDY_SECTION_IDS.includes(id) || !teddySelectedSections(this._config).includes(id)) return;
    const columns = Math.min(3, Math.max(1, Number(this._config.columns) || 2));
    if (!Number.isInteger(width) || width < 1 || width > columns) return;
    this.change('section_widths', {...this._config.section_widths, [id]:width});
  }
  changeSections(id, enabled) {
    if (!TEDDY_SECTION_IDS.includes(id)) return;
    const mode = ['cover_tonie','cover_box'].includes(this._config.mode) ? 'player' : (this._config.mode || 'all');
    if (mode !== 'custom') {
      const current = teddyPresetSections(this._config, mode).filter(key => key !== id);
      if (enabled) current.push(id);
      const ordered = [...new Set([...(TEDDY_MODE_SECTIONS[mode] || TEDDY_MODE_SECTIONS.all), ...TEDDY_SECTION_IDS])].filter(key => current.includes(key));
      this.change('preset_sections', {...this._config.preset_sections, [mode]:ordered});
      return;
    }
    let sections = teddySelectedSections(this._config).filter(key => key !== id);
    if (enabled) sections.push(id);
    this.change('sections',sections);
  }
  moveSection(id, step) {
    const sections = teddySelectedSections(this._config);
    const from = sections.indexOf(id), to = from + step;
    if (from < 0 || to < 0 || to >= sections.length) return;
    [sections[from], sections[to]] = [sections[to], sections[from]];
    this.change('sections',sections);
  }
  change(field, value) {
    this._config = {...this._config,[field]:value};
    this._notify();
    this.render();
  }
}

class TeddyCloudRoomLightCard extends TeddyCloudNowPlayingCard {
  static getConfigElement() {
    return document.createElement('teddycloud-room-light-editor');
  }
  static getStubConfig(hass) {
    return {entity: TeddyCloudNowPlayingCard.getStubConfig(hass).entity};
  }
  getCardSize() { return 3; }
  connectedCallback() {}
  render() {
    if (!this.shadowRoot || !this.config) return;
    if (!this._designInputListener) {
      this._designInputListener = true;
      this.shadowRoot.addEventListener('input', event => {
        const el = event.target;
        if (!el.matches?.('input[data-control],input[data-room-brightness]')) return;
        const min = Number(el.min), max = Number(el.max), value = Number(el.value);
        if (!Number.isFinite(value) || max <= min) return;
        el.style.setProperty('--tc-pct', Math.max(0,Math.min(100,(value-min)/(max-min)*100)) + '%');
        const output = el.closest('.setting')?.querySelector('.setting-head strong');
        if (output) output.textContent = value + ' %';
      });
    }
    if (this.shadowRoot.querySelector?.('input[type=range]:active')) return;
    this._installRoomLightControls();
    const escape = value => String(value ?? '').replace(/[&<>"']/g,
      c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const name = this.config.name || this._hass?.states?.[this.config.entity]?.attributes?.friendly_name || this._t('Toniebox auswählen');
    this.shadowRoot.innerHTML = `<style>
      :host{display:block}ha-card{display:block;padding:20px;border-radius:18px;color:var(--primary-text-color);background:var(--ha-card-background,var(--card-background-color,#fff))}
      .box-name{font-size:12px;opacity:.7;margin-bottom:14px;overflow-wrap:anywhere}
      .setting-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap}
      .setting{padding:20px 0}.setting label{margin-bottom:12px;font-size:14px}
      input{width:100%;accent-color:var(--primary-color,#03a9f4);cursor:pointer}
      button{font:inherit;color:inherit;background:var(--secondary-background-color,#8882);border:1px solid var(--divider-color,#888);border-radius:12px;padding:10px 14px;cursor:pointer}
      button[aria-pressed="true"]{border-color:var(--primary-color,#03a9f4)}button:disabled,input:disabled{opacity:.45;cursor:not-allowed}
      .light-status,.light-color,.foot{font-size:12px;line-height:1.5;margin-top:12px;opacity:.8;overflow-wrap:anywhere}
      .light-color{display:flex;align-items:center;gap:8px}.color-swatch{width:20px;height:20px;border-radius:50%;border:1px solid var(--divider-color,#888);flex:none}
      [role=alert]{margin-top:12px;color:var(--error-color,#db4437)}
    :host{--tc-radius:14px;--tc-inset:color-mix(in srgb,var(--card-background-color,#fff) 97%,var(--primary-text-color,#20242b) 3%);--tc-line:color-mix(in srgb,var(--primary-text-color,#20242b) 12%,transparent);container-type:inline-size}
ha-card{box-sizing:border-box;padding:18px;border-radius:var(--tc-radius);border:1px solid var(--tc-line);background:var(--ha-card-background,var(--card-background-color,#fff));box-shadow:none}
button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color,#168cbe);outline-offset:3px}
button,input,select{touch-action:manipulation}
.box-name{font-size:16px;font-weight:700;opacity:1}.setting{padding:12px 0}button{min-height:44px;border-radius:14px}button[aria-pressed=true]{background:var(--tc-inset)}.light-color,.light-status{padding:10px;border-radius:14px;background:var(--tc-inset)}.color-swatch{width:28px;height:28px}.setting-head{align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:3px;font-size:14px}.setting-head strong{font-variant-numeric:tabular-nums}
.setting input[type=range]{appearance:none;-webkit-appearance:none;display:block;width:100%;height:44px;margin:0;padding:0;border:0;background:transparent;cursor:pointer;--tc-track:color-mix(in srgb,var(--primary-text-color,#20242b) 22%,transparent)}
.setting input[type=range]::-webkit-slider-runnable-track{height:9px;border-radius:20px;background:linear-gradient(to right,var(--tc-color) var(--tc-pct),var(--tc-track) var(--tc-pct))}
.setting input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:18px;height:18px;margin-top:-4.5px;border:2px solid var(--card-background-color,#fff);border-radius:50%;background:var(--tc-color);box-shadow:0 0 0 1px var(--tc-color)}
.setting input[type=range]::-moz-range-track{height:9px;border-radius:20px;background:var(--tc-track)}
.setting input[type=range]::-moz-range-progress{height:9px;border-radius:20px;background:var(--tc-color)}
.setting input[type=range]::-moz-range-thumb{width:14px;height:14px;border:2px solid var(--card-background-color,#fff);border-radius:50%;background:var(--tc-color)}
.setting input[type=range]:disabled{opacity:.45;cursor:not-allowed}.ticks{gap:4px;flex-wrap:wrap}

:host{--tc-radius:14px;--tc-inset:color-mix(in srgb,var(--card-background-color,#fff) 97%,var(--primary-text-color,#20242b) 3%);--tc-line:color-mix(in srgb,var(--primary-text-color,#20242b) 14%,transparent)}ha-card{border-radius:var(--tc-radius);box-shadow:none;padding:14px;color:var(--primary-text-color)}button,select,input:not([type=range]):not([type=checkbox]){border-radius:8px}button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid var(--primary-color,#168cbe);outline-offset:2px}.setting{padding:7px 0}.setting input[type=range]{height:32px}.panel,.step,.board-section,.status-item,.light-status,.light-color,.backup-preview{border-radius:10px;box-shadow:none}.panel{background:none;border:0}.board-section{background:var(--tc-inset)}.board-section.board-artwork{background:none}.setting-head{font-size:14px}.ticks{font-size:11px}
</style><ha-card><div class="box-name">${escape(name)}</div>${this._roomLightMarkup()}</ha-card>`;
  }
}

class TeddyCloudRoomLightEditor extends TeddyCloudHomeAssistantCardEditor {
  render() {
    if (!this.shadowRoot || !this._config) return;
    const escape = value => String(value ?? '').replace(/[&<>"']/g,
      c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
    const box = this._config.entity || '';
    const options = this._availableBoxes().map(([id, state]) => `<option value="${escape(id)}" ${id === box ? 'selected' : ''}>${escape(state.attributes?.friendly_name || id)}</option>`).join('');
    this.shadowRoot.innerHTML = `<style>:host{display:block}select,input{box-sizing:border-box;width:100%;padding:12px;margin:8px 0 16px;border:1px solid var(--divider-color,#888);border-radius:10px;background:var(--card-background-color);color:var(--primary-text-color);font:inherit}p{font-size:13px;line-height:1.5}:host{--tc-radius:14px;--tc-inset:color-mix(in srgb,var(--card-background-color,#fff) 97%,var(--primary-text-color,#20242b) 3%);--tc-line:color-mix(in srgb,var(--primary-text-color,#20242b) 12%,transparent);container-type:inline-size}
ha-card{box-sizing:border-box;padding:18px;border-radius:var(--tc-radius);border:1px solid var(--tc-line);background:var(--ha-card-background,var(--card-background-color,#fff));box-shadow:none}
button:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color,#168cbe);outline-offset:3px}
button,input,select{touch-action:manipulation}
select,input{min-height:44px;border-radius:8px}:host{--tc-radius:14px;--tc-inset:color-mix(in srgb,var(--card-background-color,#fff) 97%,var(--primary-text-color,#20242b) 3%);--tc-line:color-mix(in srgb,var(--primary-text-color,#20242b) 14%,transparent)}ha-card{border-radius:var(--tc-radius);box-shadow:none;padding:14px;color:var(--primary-text-color)}button,select,input:not([type=range]):not([type=checkbox]){border-radius:8px}button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid var(--primary-color,#168cbe);outline-offset:2px}.setting{padding:7px 0}.setting input[type=range]{height:32px}.panel,.step,.board-section,.status-item,.light-status,.light-color,.backup-preview{border-radius:10px;box-shadow:none}.panel{background:none;border:0}.board-section{background:var(--tc-inset)}.board-section.board-artwork{background:none}.setting-head{font-size:14px}.ticks{font-size:11px}</style>
      <label for="entity">${this._t('Toniebox auswählen')}</label><select id="entity"><option value="">– ${this._t('Toniebox auswählen')} –</option>${options}</select>
      <label for="manual">${this._t('Entitäts-ID manuell eingeben (nur bei Bedarf)')}</label><input id="manual" value="${escape(box)}" placeholder="media_player.meine_toniebox">
      <p>${this._t('Licht in den Integrationseinstellungen auswählen')}</p>`;
    this.shadowRoot.getElementById('entity')?.addEventListener('change', event => this.change('entity', event.target.value));
    this.shadowRoot.getElementById('manual')?.addEventListener('change', event => this.change('entity', event.target.value.trim()));
  }
}

if (!customElements.get('teddycloud-room-light-editor')) {
  customElements.define('teddycloud-room-light-editor', TeddyCloudRoomLightEditor);
}
teddyRegisterLibraryCard(TeddyCloudRoomLightCard, 'teddycloud-room-light-card');

if (!customElements.get('teddycloud-homeassistant-card-editor')) {
  customElements.define('teddycloud-homeassistant-card-editor',TeddyCloudHomeAssistantCardEditor);
}

teddyRegisterLibraryCard(TeddyCloudNowPlayingCard, 'teddycloud-homeassistant-card');
window.customCards = window.customCards || [];
if (!window.customCards.some(item => item.type === 'teddycloud-room-light-card')) {
  window.customCards.push({type:'teddycloud-room-light-card',name:'TeddyCloud Licht',description:'Separate light controls · 14 languages',preview:true});
}
if (!window.customCards.some(item => item.type === 'teddycloud-homeassistant-card')) {
  window.customCards.push({type:'teddycloud-homeassistant-card',name:'TeddyCloud Home Assistant Integration',description:'TeddyCloud Toniebox · 14 languages', preview:true});
}


/* Separate Tonie library card. Editing happens here, not in dashboard edit mode. */
// A resource URL update can load a new module into an already-open dashboard.
// Existing custom elements cannot be defined twice: upgrade compatible methods
// in place, so the old registration cannot retain the previous sample player.
const teddyCardUpdates = new Map();
function teddyLoadCardUpdate(data, loader = url => import(url)) {
  const version = data?.card_version;
  if (typeof version !== 'string' || !/^\d+\.\d+\.\d+$/.test(version)) return;
  const target = version.split('.').map(Number), current = TEDDY_CARD_VERSION.split('.').map(Number);
  const difference = target.map((part, index) => part - current[index]).find(part => part !== 0) || 0;
  if (difference <= 0) return;
  const url = data.card_url;
  if (typeof url !== 'string' || !/^\/teddycloud-homeassistant\/card-v[0-9]+\.js\?v=\d+\.\d+\.\d+&build=[a-f0-9]{12}$/.test(url)) return;
  if (!url.startsWith('/teddycloud-homeassistant/card-v' + version.replace(/\./g, '') + '.js?v=' + version + '&')) return;
  if (!teddyCardUpdates.has(url)) {
    const pending = Promise.resolve().then(() => loader(url)).catch(error => {
      teddyCardUpdates.delete(url);
      throw error;
    });
    teddyCardUpdates.set(url, pending);
  }
  return teddyCardUpdates.get(url);
}
function teddyRegisterLibraryCard(Card, name = 'teddycloud-tonie-library-card') {
  const registered = customElements.get(name);
  if (!registered) {
    Card.teddyCardVersion = TEDDY_CARD_VERSION;
    customElements.define(name, Card);
    return;
  }
  if (typeof registered.teddyCardVersion === 'string') {
    const previous = registered.teddyCardVersion.split('.').map(Number);
    const current = TEDDY_CARD_VERSION.split('.').map(Number);
    const difference = previous.map((part, index) => part - current[index]).find(part => part !== 0) || 0;
    if (difference >= 0) return;
  }
  const instances = [];
  const visit = root => {
    for (const node of root?.querySelectorAll?.('*') || []) {
      if (node.localName === name) instances.push(node);
      if (node.shadowRoot) visit(node.shadowRoot);
    }
  };
  if (typeof document !== 'undefined') visit(document);
  // Release old native players before replacing their lifecycle methods.
  for (const instance of instances) { instance._stopPreview?.(false); teddyDisposeImages(instance); }
  for (const key of Object.getOwnPropertyNames(Card.prototype)) {
    if (key !== 'constructor') Object.defineProperty(registered.prototype, key,
      Object.getOwnPropertyDescriptor(Card.prototype, key));
  }
  registered.teddyCardVersion = TEDDY_CARD_VERSION;
  // Keep an unsaved admin form intact; its next normal render uses the new methods.
  for (const instance of instances) if (!instance._edit) instance.render();
}

// Only one library sample may play across dashboard cards.
let teddyPreviewOwner = null;

class TeddyCloudTonieLibraryCard extends HTMLElement {
  _t(key) { return teddyText(this._hass, key); }
  constructor() {
    super();
    this.attachShadow({mode:'open'});
    this._entries = null;
    this._edit = null;
    this._saving = false;
    this._error = '';
    this._upload = null;
    this._query = '';
    this._connected = false;
    this._subscribePromise = null;
    this._previewAudio = null;
    this._previewId = null;
    this._previewError = null;
    this._previewCatalogStatus = "loading";
    this._refreshingPreviews = false;
    this._listen();
  }
  static getStubConfig() { return {}; }
  static getConfigElement() {
    return document.createElement('teddycloud-tonie-library-editor');
  }
  getCardSize() { return 7; }
  get _isAdmin() { return this._hass?.user?.is_admin === true; }
  setConfig(config) {
    this._config = {...config};
    this.render();
  }
  set hass(hass) {
    const wasAdmin = this._isAdmin;
    const changedConnection = this._hass?.connection !== hass?.connection || this._hass?.user?.id !== hass?.user?.id;
    if (changedConnection) {
      this._stopPreview(false);
      teddyDisposeImages(this); this._backupPreview = null; this._backupFile = null;
      if (this._unsubscribe) { this._unsubscribe(); this._unsubscribe = null; }
      this._entries = null;
    }
    const oldLanguage = teddyLanguage(this._hass);
    this._hass = hass;
    if (!this._isAdmin) { this._edit = null; this._upload = null; this._backupPreview = null; this._backupFile = null; }
    this._subscribe();
    if (wasAdmin !== this._isAdmin || oldLanguage !== teddyLanguage(hass) || changedConnection) this.render();
  }
  connectedCallback() {
    this._connected = true;
    this._subscribe();
    this.render();
  }
  disconnectedCallback() {
    this._connected = false;
    if (this._unsubscribe) {
      this._unsubscribe();
      this._unsubscribe = null;
    }
    this._stopPreview(false);
    teddyDisposeImages(this);
    // A subscription pending during removal is cleaned up when resolved.
  }
  _listen() {
    this.shadowRoot.addEventListener('click', event => {
      const button = event.target.closest('button[data-action]');
      if (!button) return;
      const action = button.dataset.action;
      const id = button.dataset.id || '';
      if (action === 'refresh-previews') this._refreshPreviews();
      else if (action === 'preview') this._togglePreview(id);
      else if (action === 'edit') this._openEdit(id);
      else if (action === 'add') this._openEdit('');
      else if (action === 'cancel') { this._edit = null; this._error = ''; this._upload = null; this.render(); }
      else if (action === 'save') this._save();
      else if (action === 'delete') { this._deleteId = id; this.render(); }
      else if (action === 'cancel-delete') { this._deleteId = null; this.render(); }
      else if (action === 'confirm-delete') this._delete(id);
    });
    this.shadowRoot.addEventListener('input', event => {
      if (event.target.id !== 'library-search') return;
      this._query = event.target.value.toLocaleLowerCase();
      this._applySearch();
    });
    this.shadowRoot.addEventListener('change', event => {
      if (event.target.id !== 'library-upload') return;
      const file = event.target.files?.[0];
      if (!file) { this._upload = null; return; }
      if (!['image/jpeg','image/png','image/webp'].includes(file.type) || file.size > 2097152) {
        this._error = "Bitte ein JPG-, PNG- oder WebP-Bild unter 2 MB auswählen.";
        this._upload = null;
        this.render();
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        this._upload = reader.result;
        const label = this.shadowRoot.getElementById('library-upload-label');
        if (label) label.textContent = this._t("Bild ausgewählt: ") + file.name;
      };
      reader.onerror = () => { this._error = "Bild konnte nicht geladen werden"; this.render(); };
      reader.readAsDataURL(file);
    });
  }
  _installBackupControls() {
    if (this._backupControlsInstalled) return;
    this._backupControlsInstalled = true;
    this.shadowRoot.addEventListener('click', event => {
      const action = event.target.closest?.('button[data-backup-action]')?.dataset.backupAction;
      if (!action || !this._isAdmin || this._backupBusy) return;
      if (action === 'export') this._exportBackup();
      if (action === 'apply') this._applyBackup();
      if (action === 'retry') this._previewBackup(this._backupFile);
      if (action === 'cancel') { this._backupPreview = null; this._backupFile = null; this._backupError = ''; this.render(); }
    });
    this.shadowRoot.addEventListener('change', event => {
      if (event.target.id === 'library-backup-file' && this._isAdmin && !this._backupBusy) this._previewBackup(event.target.files?.[0]);
    });
  }
  async _backupRequest(action, file, headers={}) {
    if (!this._isAdmin || !this._hass?.fetchWithAuth) throw Error('backup_not_available');
    const connection = this._hass.connection, user = this._hass.user?.id;
    const response = await this._hass.fetchWithAuth('/api/teddycloud_homeassistant/library/backup' + (action ? '?action=' + action : ''),
      file ? {method:'POST', body:file, headers:{'Content-Type':'application/zip',...headers}} : {method:'GET'});
    if (!this._isAdmin || this._hass.connection !== connection || this._hass.user?.id !== user) throw Error('backup_not_available');
    if (!response.ok) {
      let code = 'backup_failed';
      try { code = (await response.json()).error || code; } catch (_) {}
      throw Error(code);
    }
    return response;
  }
  async _exportBackup() {
    if (this._backupBusy || !this._isAdmin) return;
    this._backupBusy = true; this._backupError = ''; this.render();
    try {
      const response = await this._backupRequest('');
      const blob = await response.blob();
      if (!this._isAdmin) return;
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a'); a.href = url; a.download = 'teddycloud-library.zip';
      a.click(); setTimeout(() => URL.revokeObjectURL(url), 10000);
    } catch (err) { this._backupError = Object.hasOwn(TEDDY_BACKUP_ERRORS, err.message) ? err.message : 'backup_failed'; }
    finally { this._backupBusy = false; this.render(); }
  }
  async _previewBackup(file) {
    if (this._backupBusy || !this._isAdmin || !file) return;
    this._backupPreview = null; this._backupError = '';
    if (!file.size || file.size > 33554432) { this._backupError = 'backup_too_large'; this.render(); return; }
    this._backupBusy = true; this._backupFile = file; this.render();
    try {
      const response = await this._backupRequest('preview', file);
      const result = await response.json();
      if (this._isAdmin) this._backupPreview = result;
    } catch (err) { this._backupError = Object.hasOwn(TEDDY_BACKUP_ERRORS, err.message) ? err.message : 'backup_failed'; }
    finally { this._backupBusy = false; this.render(); }
  }
  async _applyBackup() {
    if (this._backupBusy || !this._isAdmin || !this._backupFile || !this._backupPreview) return;
    const overwrite = this.shadowRoot.getElementById('backup-overwrite')?.checked === true;
    const headers = {'X-TeddyCloud-Preview':this._backupPreview.token,'X-TeddyCloud-Mode':overwrite?'overwrite':'merge'};
    this._backupBusy = true; this._backupError = ''; this._backupSuccess = false; this.render();
    try {
      await this._backupRequest('import', this._backupFile, headers);
      this._backupFile = null; this._backupPreview = null; this._backupSuccess = true;
    } catch (err) { this._backupError = Object.hasOwn(TEDDY_BACKUP_ERRORS, err.message) ? err.message : 'backup_failed'; }
    finally { this._backupBusy = false; this.render(); }
  }
  _backupMarkup() {
    if (!this._isAdmin || this._edit) return '';
    const e = value => this._escape(value), t = key => this._t(key), preview = this._backupPreview;
    return '<details class="library-backup"' + (preview || this._backupBusy || this._backupError || this._backupSuccess ? ' open' : '') + '><summary>' + t('Bibliothek sichern und wiederherstellen') + '</summary>' +
      '<p class="hint">' + t('ZIP mit Figuren, eigenen Angaben und gespeicherten Bildern. Maximal 32 MB. Vorhandene Angaben bleiben standardmäßig erhalten.') + '</p>' +
      '<button type="button" data-backup-action="export"' + (this._backupBusy?' disabled':'') + '>' + t('Sicherung herunterladen') + '</button>' +
      '<label class="field">' + t('Sicherung importieren') + '<input id="library-backup-file" type="file" accept=".zip,application/zip"' + (this._backupBusy?' disabled':'') + '></label>' +
      (this._backupBusy ? '<p role="status">' + t('Sicherung wird verarbeitet …') + '</p>' : '') +
      (preview ? '<section class="backup-preview"><strong>' + t('Import-Vorschau') + '</strong><p>' +
        e(preview.new) + ' ' + t('neu') + ' · ' + e(preview.existing) + ' ' + t('vorhanden') + ' · ' + e(preview.conflicts.length) + ' ' + t('Konflikte') + ' · ' + e(preview.images) + ' ' + t('Bilder') + '</p>' +
        '<ul>' + preview.conflicts.slice(0,20).map(item => '<li>' + e(item.title) + '</li>').join('') + '</ul>' +
        '<p class="hint">' + t('Bisher wurde nichts verändert. Ohne Überschreiben werden nur neue Figuren und fehlende Angaben ergänzt.') + '</p>' +
        '<label><input id="backup-overwrite" type="checkbox"> ' + t('Vorhandene Angaben ausdrücklich mit der Sicherung überschreiben') + '</label>' +
        '<p><button type="button" data-backup-action="apply"' + (this._backupBusy?' disabled':'') + '>' + t('Import jetzt anwenden') + '</button> ' +
        '<button type="button" data-backup-action="cancel"' + (this._backupBusy?' disabled':'') + '>' + t('Abbrechen') + '</button></p></section>' : '') +
      (this._backupError ? '<p class="error" role="alert">' + e(t(this._backupError)) + '</p>' + (this._backupFile ? '<button type="button" data-backup-action="retry">' + t('Erneut prüfen') + '</button>' : '') : '') +
      (this._backupSuccess ? '<p role="status">' + t('Sicherung erfolgreich importiert') + '</p>' : '') + '</details>';
  }
  _subscribe() {
    if (!this._hass || this._subscribePromise || this._unsubscribe) return;
    const connection = this._hass.connection;
    const userId = this._hass.user?.id;
    if (!connection?.subscribeMessage || !this._connected) return;
    // A single authenticated WebSocket subscription shares updates between
    // family members, even if they cannot edit the Home Assistant dashboard.
    this._subscribePromise = connection.subscribeMessage(
      data => { if (this._connected && this._hass?.connection === connection && this._hass?.user?.id === userId) this._acceptLibraryData(data); },
      {type:'teddycloud_homeassistant/library/subscribe'}
    ).then(unsubscribe => {
      this._subscribePromise = null;
      if (this._connected && this._hass?.connection === connection && this._hass?.user?.id === userId) this._unsubscribe = unsubscribe;
      else { unsubscribe(); if (this._connected) this._subscribe(); }
    }).catch(error => {
      this._subscribePromise = null;
      if (!this._connected) return;
      if (this._hass?.connection !== connection || this._hass?.user?.id !== userId) { this._subscribe(); return; }
      this._error = this._t("Bibliothek nicht erreichbar. Ist die Integration aktualisiert und Home Assistant neu gestartet? ") +
        String(error?.message || error);
      this.render();
    });
  }
  _acceptLibraryData(data) {
    if (!Array.isArray(data?.entries)) return;
    this._entries = data.entries;
    this._previewCatalogStatus = data.preview_catalog_status || 'unknown';
    if (data.image_generation && data.image_generation !== this._imageGeneration) {
      teddyDisposeImages(this);
      this._imageGeneration = data.image_generation;
    }
    teddyLoadCardUpdate(data)?.catch(() => {
      this._error = 'Karte konnte nicht aktualisiert werden. Dashboard bitte neu öffnen.';
      this.render();
    });
    if (!this._edit) this.render();
  }
  _escape(value) {
    return String(value ?? '').replace(/[&<>"']/g,
      char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  }
  _safeImage(url) {
    if (typeof url !== 'string') return '';
    const value = url.trim();
    if (teddyPrivateImagePath(value)) return teddyImageURL(this, value);
    return teddySafeImageURL(value);
  }
  _image(url, className='cover') {
    const safeURL = this._safeImage(url) || TEDDY_UNKNOWN_ART;
    return `<img class="${this._escape(className)}" src="${this._escape(safeURL)}" alt="${this._t("Tonie-Bild")}" loading="lazy" onerror="this.onerror=null;this.src='${TEDDY_UNKNOWN_ART}'">`;
  }
  async _refreshPreviews() {
    if (!this._hass || this._refreshingPreviews) return;
    this._refreshingPreviews = true;
    this._error = '';
    this.render();
    try {
      const data = await this._hass.callWS({type:'teddycloud_homeassistant/library/refresh'});
      this._acceptLibraryData(data);
    } catch (error) {
      this._error = error?.code === 'unknown_command'
        ? 'Bitte die Integration in HACS aktualisieren und Home Assistant neu starten.'
        : String(error?.message || error);
    } finally {
      this._refreshingPreviews = false;
      this.render();
    }
  }
  _previewStatus() {
    if (!this._entries?.length) return '';
    if (this._refreshingPreviews || this._previewCatalogStatus === 'loading') return 'Hörproben werden im Katalog geprüft …';
    if (this._previewCatalogStatus === 'unavailable') return 'Hörproben-Katalog vorübergehend nicht erreichbar. Ein neuer Versuch folgt automatisch.';
    if (this._previewCatalogStatus === 'ready' && !this._entries.some(item => this._safePreview(item.preview_url))) return 'Für diese Tonies ist im Katalog derzeit keine zugeordnete Hörprobe verfügbar.';
    return '';
  }
  _safePreview(url) {
    return typeof url === 'string' &&
      /^https:\/\/cdn\.tonies\.de\/o\/audio_samples\/[a-z0-9_./%-]+\.(mp3|wav|m4a|ogg)$/i.test(url) &&
      !url.includes('/../') ? url : '';
  }
  _stopPreview(render = true) {
    const audio = this._previewAudio;
    this._previewAudio = null;
    this._previewId = null;
    if (teddyPreviewOwner === this) teddyPreviewOwner = null;
    if (audio) {
      audio.pause();
      audio.removeAttribute('src');
      audio.load();
      audio.remove();
    }
    if (render) this.render();
  }
  async _togglePreview(id) {
    const item = (this._entries || []).find(entry => entry.audio_id === id);
    const url = this._safePreview(item?.preview_url);
    if (!url) return;
    this._previewError = null;
    if (this._previewId === id && this._previewAudio?.getAttribute('src') === url) {
      this._stopPreview();
      return;
    } else {
      this._stopPreview(false);
      const audio = document.createElement('audio');
      // Playback stays detached: only the tile Play/Stop button is visible.
      audio.controls = false;
      audio.preload = 'none';
      audio.setAttribute('src', url);
      audio.addEventListener('play', () => {
        if (this._previewAudio !== audio) return;
        if (teddyPreviewOwner && teddyPreviewOwner !== this) teddyPreviewOwner._stopPreview();
        teddyPreviewOwner = this;
        this._updatePreviewButtons();
      });
      audio.addEventListener('ended', () => {
        if (this._previewAudio === audio) this._stopPreview();
      });
      audio.addEventListener('error', () => this._previewFailed(audio, id));
      this._previewAudio = audio;
      this._previewId = id;
    }
    if (teddyPreviewOwner && teddyPreviewOwner !== this) teddyPreviewOwner._stopPreview();
    teddyPreviewOwner = this;
    const audio = this._previewAudio;
    this.render();
    try { await audio.play(); }
    catch (error) {
      // Pausing a still-loading sample can reject play() without a network error.
      if (!(error?.name === 'AbortError' && audio.paused)) this._previewFailed(audio, id);
    }
  }
  _previewFailed(audio, id) {
    // A rejected play() from an already replaced sample is harmless.
    if (this._previewAudio !== audio) return;
    this._stopPreview(false);
    this._previewError = id;
    this.render();
  }
  _updatePreviewButtons() {
    this.shadowRoot.querySelectorAll('button[data-action="preview"]').forEach(button => {
      const playing = button.dataset.id === this._previewId && Boolean(this._previewAudio);
      button.textContent = playing ? '■ Stop' : '▶ ' + this._t('Hörprobe');
      button.setAttribute('aria-pressed', playing ? 'true' : 'false');
      button.setAttribute('aria-label', playing ? 'Stop' : this._t('Hörprobe'));
      button.setAttribute('title', playing ? 'Stop' : this._t('Hörprobe'));
    });
  }
  _mins(seconds) {
    const number = Number(seconds);
    return Number.isFinite(number) && number > 0
      ? (number / 60).toLocaleString(teddyLanguage(this._hass),{maximumFractionDigits:1}) + this._t(" Min.")
      : this._t("Laufzeit unbekannt");
  }
  _openEdit(id) {
    if (!this._isAdmin) return;
    this._stopPreview(false);
    const found = (this._entries || []).find(item => item.audio_id === id);
    this._edit = {
      audio_id: found?.audio_id || '',
      title: found?.custom?.title ?? found?.title ?? '',
      image: found?.custom?.image ?? found?.image ?? '',
      duration_seconds: found?.custom?.duration_seconds ?? found?.duration_seconds ?? null,
      color: found?.custom?.color ?? '',
    };
    this._upload = null;
    this._error = '';
    this._deleteId = null;
    this.render();
  }
  async _save() {
    if (this._saving || !this._hass || !this._isAdmin) return;
    const get = id => this.shadowRoot.getElementById(id)?.value ?? '';
    const audioId = get('library-audio').trim();
    const duration = get('library-duration').trim();
    if (!/^[a-z0-9_-]{1,80}$/i.test(audioId)) {
      this._error = "Bitte eine gültige Audio-ID eingeben.";
      this.render();
      return;
    }
    const minutes = duration ? Number(duration.replace(',','.')) : 0;
    const seconds = Math.round(minutes * 60);
    if (!Number.isFinite(seconds) || seconds < 0 || seconds > 86400) {
      this._error = "Bitte eine Laufzeit zwischen 0 und 1440 Minuten eingeben.";
      this.render();
      return;
    }
    this._saving = true;
    const data = {
      type:'teddycloud_homeassistant/library/save',
      audio_id:audioId,
      title:get('library-title').trim(),
      image:get('library-image').trim(),
      duration_seconds: seconds,
      color: get('library-color').trim(),
    };
    const duplicateOf = get('library-duplicate');
    if (duplicateOf) data.duplicate_of = duplicateOf;
    if (this._upload) data.image_data = this._upload;
    try {
      await this._hass.callWS(data);
      this._error = '';
      this._edit = null;
      this._upload = null;
    } catch (error) {
      this._error = String(error?.message || error);
    } finally {
      this._saving = false;
      this.render();
    }
  }
  async _delete(audioId) {
    if (!this._hass || this._saving) return;
    this._saving = true;
    try {
      await this._hass.callWS({
        type:'teddycloud_homeassistant/library/delete',audio_id:audioId
      });
      this._deleteId = null;
      this._error = '';
    } catch (error) {
      this._error = String(error?.message || error);
    } finally {
      this._saving = false;
      this.render();
    }
  }
  _applySearch() {
    const q = this._query;
    this.shadowRoot.querySelectorAll('[data-library-entry]').forEach(item => {
      item.hidden = !item.dataset.search.includes(q);
    });
  }
  render() {
    if (!this.shadowRoot || !this._config) return;
    this._installBackupControls();
    const e = value => this._escape(value);
    const entries = this._entries || [];
    const preview = entries.find(item => item.audio_id === this._previewId);
    if (this._previewAudio && (!preview || this._safePreview(preview.preview_url) !== this._previewAudio.getAttribute('src'))) this._stopPreview(false);
    const view = this._edit && this._isAdmin ? (() => {
      const item = this._edit;
      const editing = Boolean(item.audio_id);
      const minutes = item.duration_seconds ? Math.round(Number(item.duration_seconds) / 6) / 10 : '';
      return '<section class="form-panel"><h3>' +
        (editing ? this._t("Tonie bearbeiten") : this._t("Tonie hinzufügen")) +
        '</h3>' + (editing ? '<details class="technical"><summary>' + this._t("Technische Details") + '</summary>' : '') +
        '<div class="field"><label for="library-audio">' + this._t("Audio-ID") + '</label><input id="library-audio" maxlength="80"' +
        (editing ? ' readonly' : '') + ' value="' + e(item.audio_id) +
        '" placeholder="' + this._t("Audio-ID des Tonies") + '"></div>' + (editing ? '</details>' : '') +
        '<div class="field"><label for="library-title">' + this._t("Titel") + '</label><input id="library-title" maxlength="200" value="' +
        e(item.title) + '" placeholder="' + this._t("Titel des Hörspiels") + '"></div>' +
        '<div class="field"><label for="library-duration">' + this._t("Hörspiellänge in Minuten") + '</label>' +
        '<input type="number" id="library-duration" min="0" max="1440" step="0.1" value="' +
        e(minutes) + '" placeholder="' + this._t("z. B. 45") + '"></div>' +
        '<div class="field"><label for="library-color">' +
        (this._hass?.language?.startsWith('en') ? 'Figure color (optional)' : 'Figurenfarbe (optional)') +
        '</label><input id="library-color" maxlength="7" placeholder="#808080" value="' + e(item.color || '') + '"></div>' +
        '<div class="field"><label for="library-image">' + this._t("Figurenbild (Bildadresse, optional)") + '</label>' +
        '<input id="library-image" maxlength="2048" value="' + e(item.image) +
        '" placeholder="' + this._t("https://… oder /local/…") + '"></div>' +
        '<div class="field"><label for="library-upload">' + this._t("Oder Bild direkt vom Gerät auswählen") + '</label>' +
        '<input type="file" id="library-upload" accept="image/png,image/jpeg,image/webp">' +
        '<p class="hint" id="library-upload-label">' + this._t("JPG, PNG oder WebP · maximal 2 MB") + '</p></div>' +
        (editing ? '<div class="field"><label for="library-duplicate">' +
          teddyText(this._hass, 'Als Duplikat zusammenführen mit') +
          '</label><select id="library-duplicate"><option value="">—</option>' +
          (this._entries || []).filter(other => other.audio_id !== item.audio_id).map(other =>
            '<option value="' + e(other.audio_id) + '">' + e(other.title) + '</option>'
          ).join('') + '</select></div>' : '') +
        '<div class="edit-actions"><button data-action="cancel" type="button">' + this._t("Abbrechen") + '</button>' +
        '<button class="primary" data-action="save" type="button"' +
        (this._saving ? ' disabled' : '') + '>' + this._t("Änderungen speichern") + '</button></div></section>';
    })() : (
      '<div class="toolbar"><input id="library-search" aria-label="' + this._t("Tonie suchen") + '" placeholder="🔎 ' + this._t("Tonies suchen …") + '" value="' +
      e(this._query) + '"><button type="button" data-action="refresh-previews"' + (this._refreshingPreviews ? ' disabled' : '') + '>' + this._t('Hörproben aktualisieren') + '</button>' + (this._isAdmin ? '<button class="primary" type="button" data-action="add">+ ' + this._t("Tonie hinzufügen") + '</button>' : '') + '</div>' +
      (!this._entries ? '<p class="hint">' + this._t("Bibliothek wird geladen …") + '</p>' :
        !entries.length ? '<p class="empty-library">' + this._t("Noch keine Tonies gespeichert. Stelle eine Figur auf die Toniebox, damit sie automatisch hier erscheint.") + '</p>' :
          '<div class="library-grid">' + entries.map(item => {
            const title = item.title || this._t("Unbekannter Tonie");
            const removed = this._deleteId === item.audio_id;
            const recent = (item.last_heard_boxes || []).filter(box => /^#[0-9a-f]{6}$/i.test(box.color || ''));
            const rings = recent.map((box, index) => '0 0 0 ' + ((index + 1) * 3) + 'px ' + box.color).join(',');
            const highlight = rings ? ' style="box-shadow:' + rings + '"' : '';
            const recentLabel = recent.length ? '<span class="recent">' + this._t("Zuletzt gehört: ") + e(recent.map(box => box.name).join(', ')) + '</span>' : '';
            const previewButton = (this._safePreview(item.preview_url) ? '<button class="preview-button" data-action="preview" aria-pressed="false" aria-label="' + e(this._t('Hörprobe') + ': ' + title) + '" data-id="' + e(item.audio_id) + '">▶ ' + this._t('Hörprobe') + '</button>' : '');
            return '<article class="tonie"' + highlight + ' data-library-entry data-search="' +
              e((title + ' ' + item.audio_id).toLocaleLowerCase()) + '">' +
              this._image(item.image) +
              '<div class="tonie-body"><strong>' + e(title) + '</strong>' + recentLabel +
              '<span class="duration">' + e(this._mins(item.duration_seconds)) +
              (Number(item.times_seen) > 0 ? ' · ' + e(item.times_seen) + this._t("× erkannt") : '') + '</span>' +
              (item.last_seen ? '<span class="id">' + this._t("Zuletzt erkannt: ") + e(new Date(item.last_seen).toLocaleDateString(teddyLanguage(this._hass))) + '</span>' : '') +
              (this._previewError === item.audio_id ? '<span class="error" role="alert">' + this._t('Hörprobe derzeit nicht erreichbar.') + '</span>' : '') +
              (removed ?
                '<p class="warning">' + this._t("Tonie wirklich aus deiner Bibliothek löschen? Er wird beim erneuten Auflegen wieder hinzugefügt.") + '</p>' +
                '<div class="actions">' + previewButton + '<button data-action="cancel-delete">' + this._t("Abbrechen") + '</button>' +
                '<button class="danger" data-action="confirm-delete" data-id="' + e(item.audio_id) + '">' + this._t("Ja, löschen") + '</button></div>' :
                '<div class="actions icon-actions">' + previewButton + (this._isAdmin ? '<button data-action="edit" data-id="' + e(item.audio_id) +
                '" aria-label="' + e(this._t("Bearbeiten")) + '" title="' + e(this._t("Bearbeiten")) + '">' + this._t("Bearbeiten") + '</button>' : '') + '<button data-action="delete" data-id="' +
                e(item.audio_id) + '" aria-label="' + e(this._t("Löschen")) + '" title="' + e(this._t("Löschen")) + '">' + this._t("Löschen") + '</button></div>') +
              '</div></article>';
          }).join('') + '</div>')
    );
    this.shadowRoot.innerHTML = [
      '<style>',
      ':host{display:block}',
      'ha-card{padding:18px;border-radius:18px}',
      '.header{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:6px;flex-wrap:wrap}',
      'h2{font-size:20px;margin:0}h3{font-size:18px;margin:0 0 16px}',
      '.subtitle{font-size:12px;color:var(--secondary-text-color);margin:0 0 16px}',
      '.toolbar{display:flex;gap:9px;margin-bottom:16px;flex-wrap:wrap}',
      '.toolbar input{flex:1;min-width:130px}',
      '.library-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:12px}',
      '.tonie{min-width:0;border:1px solid var(--divider-color,#777);border-radius:14px;overflow:hidden;display:flex;flex-direction:column}',
      '.tonie[hidden]{display:none}',
      '.cover{width:100%;height:165px;object-fit:contain;background:var(--secondary-background-color,#282828)}',
      '.cover.empty{display:grid;place-items:center;font-size:52px}',
      '.tonie-body{padding:12px;display:flex;flex-direction:column;gap:8px;min-width:0;flex:1}',
      '.recent{font-size:12px;font-weight:600}',
      '.tonie-body strong{font-size:14px;overflow-wrap:anywhere;line-height:1.3}',
      '.duration,.id,.hint{font-size:12px;color:var(--secondary-text-color)}',
      '.id{overflow-wrap:anywhere}',
      '.technical{margin-bottom:15px;font-size:12px;color:var(--secondary-text-color)}.technical summary{cursor:pointer;margin-bottom:8px}',
      '.actions{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:6px;margin-top:auto}.actions>button{min-width:0;padding:9px 5px;overflow-wrap:anywhere}',
      '.edit-actions{display:flex;align-items:center;gap:7px;flex-wrap:wrap;margin-top:auto}',
      'button{border:1px solid var(--divider-color,#777);border-radius:9px;padding:9px 12px;background:transparent;color:var(--primary-text-color);font:inherit;font-size:12px;cursor:pointer}',
      'button.primary{background:var(--primary-color,#03a9f4);color:var(--text-primary-color,#fff);border-color:transparent;font-weight:600}',
      'button.danger{border-color:var(--error-color,#e53935);color:var(--error-color,#e53935)}',
      'button:disabled{opacity:.5;cursor:not-allowed}',
      'input{box-sizing:border-box;border:1px solid var(--divider-color,#777);border-radius:9px;padding:10px;background:var(--card-background-color,#222);color:var(--primary-text-color);font:inherit;width:100%}',
      'input[readonly]{opacity:.65}',
      '.form-panel{max-width:560px}.field{margin:0 0 15px}',
      '.library-backup{margin-top:20px;border-top:1px solid var(--divider-color,#777);padding-top:14px}.library-backup summary{cursor:pointer;font-weight:600}.library-backup .field{display:block;margin-top:14px}.library-backup input[type=checkbox]{width:auto}.backup-preview{margin-top:14px;padding:14px;border:1px solid var(--divider-color,#777);border-radius:12px}',
      '.field label{display:block;margin-bottom:6px;font-size:13px;font-weight:600}',
      '.warning,.error{font-size:12px;color:var(--error-color,#e53935)}',
      '.empty-library{font-size:14px;opacity:.8;text-align:center;padding:26px 10px}',
      '.edit-actions{justify-content:flex-end;padding-top:12px}',
      ":host{--tc-radius:14px;--tc-inset:color-mix(in srgb,var(--card-background-color,#fff) 97%,var(--primary-text-color,#20242b) 3%);--tc-line:color-mix(in srgb,var(--primary-text-color,#20242b) 12%,transparent);container-type:inline-size}\nha-card{box-sizing:border-box;padding:18px;border-radius:var(--tc-radius);border:1px solid var(--tc-line);background:var(--ha-card-background,var(--card-background-color,#fff));box-shadow:none}\nbutton:focus-visible,input:focus-visible,select:focus-visible,summary:focus-visible{outline:2px solid var(--primary-color,#168cbe);outline-offset:3px}\nbutton,input,select{touch-action:manipulation}\n.library-grid{grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr));gap:14px}.tonie{border:1px solid var(--tc-line);border-radius:18px;background:var(--tc-inset)}.cover{height:auto;aspect-ratio:1;padding:8px;box-sizing:border-box;background:var(--card-background-color,#fff)}.tonie-body{padding:13px}.tonie-body strong{font-size:15px}.actions{display:flex;flex-wrap:wrap}.actions>button{flex:1 1 72px}button,input,select{min-height:44px;border-radius:12px}.library-backup input[type=checkbox]{min-height:0}.library-backup summary{padding:10px 0}.field select{max-width:100%;font:inherit;color:inherit;background:var(--card-background-color);border:1px solid var(--tc-line)}.form-panel{max-width:100%}",
      ".library-grid{gap:10px;grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr))}.tonie{border:0;border-radius:14px;background:var(--tc-inset);overflow:hidden}.cover{padding:0;border-radius:12px;object-fit:contain;aspect-ratio:1;height:auto;background:var(--card-background-color,#fff)}.tonie-body{gap:5px;padding:12px}.tonie-body strong{font-size:14px;line-height:1.35}.duration,.id{line-height:1.4}.icon-actions{display:flex;flex-wrap:nowrap;justify-content:space-between;border-top:1px solid var(--tc-line);padding-top:5px;margin-top:auto;gap:0}.icon-actions>button{display:grid;place-items:center;flex:0 0 44px;width:44px;min-width:0;min-height:44px;padding:0;border:0;background:transparent;font-size:0;color:var(--primary-text-color)}.icon-actions>button::before{content:'';display:block;width:17px;height:17px;background:currentColor;mask-repeat:no-repeat;mask-size:contain;mask-position:center}.icon-actions>[data-action=preview]{color:var(--primary-color,#168cbe);margin-right:auto}.icon-actions>[data-action=preview]::before{mask-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M8 5v14l11-7z'/%3E%3C/svg%3E\")}.icon-actions>[data-action=preview][aria-pressed=true]::before{mask-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect x='6' y='6' width='12' height='12' rx='2'/%3E%3C/svg%3E\")}.icon-actions>[data-action=edit]::before{mask-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 16L16 4l4 4L8 20H4z' fill='none' stroke='black' stroke-width='2'/%3E%3C/svg%3E\")}.icon-actions>[data-action=delete]::before{mask-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7' fill='none' stroke='black' stroke-width='2'/%3E%3C/svg%3E\")}",
      ":host{--tc-radius:14px;--tc-inset:color-mix(in srgb,var(--card-background-color,#fff) 97%,var(--primary-text-color,#20242b) 3%);--tc-line:color-mix(in srgb,var(--primary-text-color,#20242b) 14%,transparent)}ha-card{border-radius:var(--tc-radius);box-shadow:none;padding:14px;color:var(--primary-text-color)}button,select,input:not([type=range]):not([type=checkbox]){border-radius:8px}button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid var(--primary-color,#168cbe);outline-offset:2px}.setting{padding:7px 0}.setting input[type=range]{height:32px}.panel,.step,.board-section,.status-item,.light-status,.light-color,.backup-preview{border-radius:10px;box-shadow:none}.panel{background:none;border:0}.board-section{background:var(--tc-inset)}.board-section.board-artwork{background:none}.setting-head{font-size:14px}.ticks{font-size:11px}.library-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.tonie{border:1px solid var(--tc-line);border-radius:12px;background:var(--card-background-color,#fff);overflow:hidden;box-shadow:none}.tonie>.cover{display:block;width:100%;height:auto;aspect-ratio:1;object-fit:contain;box-sizing:border-box;padding:0;border-radius:0;background:var(--card-background-color,#fff)}.tonie-body{background:transparent;border-radius:0;padding:10px 12px 0;gap:5px;flex:1}.tonie-body strong{font-size:14px;font-weight:650;line-height:1.35}.duration,.id{font-size:12px;line-height:1.4}.icon-actions{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));align-items:center;justify-items:center;gap:0;border-radius:0;background:transparent;border-top:1px solid var(--tc-line);padding:3px 0;margin-top:auto;box-shadow:none}.icon-actions>button{width:100%;max-width:44px;min-height:44px;border-radius:8px;background:transparent;border:0;box-shadow:none}.icon-actions>[data-action=preview]{grid-column:1;margin:0;color:#168cda}.icon-actions>[data-action=edit]{grid-column:2}.icon-actions>[data-action=delete]{grid-column:3}.icon-actions>[data-action=preview]::before{width:25px;height:25px;mask-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill-rule='evenodd' d='M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zM9 6.5v11l9-5.5z'/%3E%3C/svg%3E\")}.icon-actions>[data-action=preview][aria-pressed=true]::before{mask-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath fill-rule='evenodd' d='M12 1a11 11 0 1 0 0 22 11 11 0 0 0 0-22zM8 8h8v8H8z'/%3E%3C/svg%3E\")}.library-backup{border-radius:0}.edit-actions{border-top:1px solid var(--tc-line);border-radius:0;background:transparent}.form-panel{max-width:100%}@container(min-width:650px){.library-grid{grid-template-columns:repeat(auto-fit,minmax(190px,1fr))}}@container(max-width:270px){.library-grid{grid-template-columns:1fr}}",
      '</style><ha-card>',
      '<header class="header"><h2>🧸 ' + this._t("Meine Tonie-Bibliothek") + '</h2>',
      '<span class="hint">' + entries.length + ' Tonies</span></header>',
      '<p class="subtitle">' + this._t("Deine Figuren – automatisch gesammelt") + '' +
      (this._isAdmin ? this._t(" – Bearbeiten möglich") : '') + '</p>',
      this._error ? '<p class="error" role="alert">' + e(this._t(this._error)) + '</p>' : '',
      this._previewStatus() ? '<p class="hint" role="status">' + e(this._t(this._previewStatus())) + '</p>' : '',
      view, this._backupMarkup(), '</ha-card>'
    ].join('');
    this._updatePreviewButtons();
    if (!this._edit) this._applySearch();
  }
}
class TeddyCloudLibraryEditor extends HTMLElement {
  _t(key) { return teddyText(this._hass, key); }
  setConfig() {
    this.textContent = this._t("Die Tonie-Bibliothek wird direkt in der Dashboard-Karte verwaltet. Hier musst du nichts einstellen.");
    this.style.display = 'block';
    this.style.padding = '12px';
    this.style.borderRadius = '10px';
    this.style.background = 'var(--card-background-color)';
    this.style.color = 'var(--primary-text-color)';
  }
  set hass(hass) { this._hass = hass; this.setConfig(); }
}
if (!customElements.get('teddycloud-tonie-library-editor')) {
  customElements.define('teddycloud-tonie-library-editor', TeddyCloudLibraryEditor);
}
teddyRegisterLibraryCard(TeddyCloudTonieLibraryCard);
if (!window.customCards.some(item => item.type === 'teddycloud-tonie-library-card')) {
  window.customCards.push({
  type:'teddycloud-tonie-library-card',
  name:'TeddyCloud Tonie Library',
  description:'TeddyCloud Tonie Library · 14 languages',
  preview:true});
}
