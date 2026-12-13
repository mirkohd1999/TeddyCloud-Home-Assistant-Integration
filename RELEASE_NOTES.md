# v0.7.1

## Fehlerbehebungen und Stabilität

- Verbesserte Erkennung von Custom-Tonies ohne Titel sowie Verarbeitung verspäteter MQTT-Metadaten und relativer Cover-URLs.
- Robustere Bilddownloads, private Bildspeicherung, 2-GiB-Limit für das automatische Bildarchiv und Schutz vorhandener Bilder bei Fehlern.
- Verbesserte Wiederherstellung der Tonie-Bibliothek bei Speicherfehlern und Backup-Importen.
- Zusätzliche URL-, Eingabe- und Bildformatprüfungen sowie begrenzte Hintergrundaufgaben und Caches.
- Verbesserte MQTT-Verbindungsüberwachung und Verfügbarkeit von Lautstärke- und LED-Entitäten.
- Koordinierte gemeinsame Raumbeleuchtung; physische Figurenanwesenheit und geschätztes Wiedergabeende werden getrennt behandelt. Das Attribut `estimated_playback_ended` kennzeichnet das geschätzte Ende; bisherige Automationen, die auf das automatische Ausschalten des Anwesenheitssensors angewiesen waren, müssen gegebenenfalls angepasst werden.
- Gebündelte Bibliotheksaktualisierungen und verbesserte Dashboard-Stabilität.
- Der funktionale Entwicklungsstand bestand 500 wiederholte automatisierte Regressionstestdurchläufe. Ein Hardware-Praxistest ist dadurch nicht ersetzt.

Übersetzungen und README bleiben unverändert. Nach dem Update Home Assistant neu starten und das Dashboard neu laden.
