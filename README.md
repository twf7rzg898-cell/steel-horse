# Steel Horse

Installierbare PWA für Fahrzeuge. Die gehosteten Dateien enthalten nur die App. Fahrzeuge, Daten, Bilder und Handbücher bleiben lokal auf dem jeweiligen Gerät; es gibt kein Konto und keinen Datensynchronisationsserver.

## Starten

Service Worker und Installation benötigen HTTPS oder `localhost`. Stelle den Ordner `outputs` über einen statischen Host bereit oder starte einen lokalen Webserver daraus. Öffne die Adresse in Safari auf dem iPhone und wähle **Teilen → Zum Home-Bildschirm**. Die App-Oberfläche und PDF.js werden beim ersten Online-Laden lokal zwischengespeichert; danach funktioniert die App offline.

## Wartung und Belege

Im Bereich **Wartung** kannst du Arbeiten mit Datum, Kilometerstand, Kosten, Textnotiz und mehreren Bildern oder PDFs protokollieren. Lege wiederkehrende Maßnahmen mit Handbuchintervall nach Kilometern und/oder Monaten an. Die nächste Fälligkeit wird in der Übersicht angezeigt. **Erledigt** protokolliert die Arbeit und setzt das Intervall anhand des neuen Datums und Kilometerstands zurück.

**Kosten** zeigt eine kompakte Liste von Posten. Über **Rechnung / Beleg** kannst du Betrag, Händler, Notiz sowie mehrere PDF- oder Bildbelege hinzufügen. Ein Kostenposten führt per Klick zu den vollständigen Details.

## Handbücher und technische Daten

PDF-Handbücher können in der App geöffnet, durchgeblättert, vergrößert und lokal im Volltext durchsucht werden. Treffer zeigen Ausschnitte und Seitenzahlen; ein Klick springt direkt zur Seite. Die Suche und Darstellung laufen mit der lokal gebündelten Mozilla PDF.js Bibliothek. Lizenz: `vendor/LICENSE` (Apache License 2.0). Die PDFs verlassen das Gerät nicht.

Technische Daten kannst du einzeln mit Beschreibung, Quelle und Seite anlegen oder als JSON/CSV importieren. Die JSON-Importvorlage liegt unter `technical-data-template.json`. CSV-Spalten: `bikeId,make,model,year,variant,name,value,unit,description,source,page`. Für die automatische Zuordnung müssen Modell, Baujahr und Variante genau mit einem angelegten Motorrad übereinstimmen, oder die passende `bikeId` muss in der Datei stehen.

## Motorräder und Backup

Fahrzeuge legst du selbst im jeweiligen Bereich an. Auf der Fahrzeugkarte kannst du Bild, Kilometerstand, Baujahr, Variante, Kennzeichen, VIN und Farbe pflegen.

Die frische Installation startet ohne angelegte Fahrzeuge, Einträge und Begrüßungstexte. Fahrzeugbereiche sind vorbereitet und können in **Einstellungen** angepasst werden. JSON-Backup enthält Fahrzeuge, Wartungsintervalle, Einträge, Teile, technische Daten und Dateianhänge. In iOS über **Teilen → In Dateien sichern** in Dateien/iCloud Drive speichern. Import ersetzt nach Bestätigung den lokalen Datenbestand.

Browserdaten können durch Browserbereinigung oder das Entfernen der Web-App verloren gehen. Deshalb regelmäßig ein Backup exportieren.

Für einen öffentlichen statischen Host nur diese App-Dateien bereitstellen. Keine persönlichen Backups, Motorradbilder oder Handbücher in das Repository hochladen.
