# v0.6.10

## Fehlerbehebung: Coverbilder von Custom-Tonies

- Individuelle Coverbilder, die TeddyCloud per MQTT als `ContentPicture` übermittelt, werden auch bei leerem `ContentTitle` automatisch übernommen.
- Titel und Bild können unabhängig voneinander eintreffen. Ohne Titel bleibt die Anzeige „Unbekannter Tonie“, das vorhandene individuelle Cover wird trotzdem angezeigt.
- Erkannte Cover werden in der Bibliothek gespeichert und bleiben nach einem Neustart verfügbar.
- Das Media-Player-Attribut `image_source` berücksichtigt jetzt die tatsächlich ausgewählte Bildquelle, auch bei gespeicherten TeddyCloud-Covern.
- Bestehende manuelle Bilder und Katalogbilder behalten ihren Vorrang. Regressionstests prüfen den gemeldeten Fehler, Neustarts und verspätete MQTT-Bilder beim Figurenwechsel.

Vielen Dank für den ausführlichen Fehlerbericht!

In HACS auf v0.6.10 aktualisieren, Home Assistant neu starten und den betroffenen Custom-Tonie erneut auf die Toniebox stellen. Bei Bedarf das Dashboard neu laden. Eine zusätzliche manuelle Coverpflege ist für den gemeldeten Fall nicht erforderlich.
