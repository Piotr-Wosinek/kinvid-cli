# Kinvid CLI · Cursor

Speichere die Regeln in der Datei `.cursor/rules/kinvid.mdc`

Der Nutzer führt kinvid login außerhalb des Chats aus. Lies den API-Schlüssel niemals aus und zeige ihn nicht an.

Prüfe Guthaben, Modelle und Optionen. Frage vor dem Hochladen privater Dateien um Erlaubnis, auch bei der Preisabfrage.

    kinvid balance
    kinvid models list --json
    kinvid models show muse-image-2
    kinvid image "Summer collection" --model muse-image-2 -o hero.png --json
    kinvid compare "Summer collection" --models muse-image-2,nano-banana-3 -o results
    kinvid templates fitting --lang de

Zeige total_credits, geschätzte Zeit und Zielpfade an. Erst nach Freigabe --yes --max-credits N mit dem Gesamtlimit hinzufügen. Vor --consent die Bildrechte bestätigen lassen.

Bei einem Abbruch den Verlauf prüfen und das Ergebnis ohne erneuten Auftrag abrufen.

    kinvid jobs
    kinvid wait JOB_ID

Produktpräsentation · Nur Produkt (`--presentation product`) · Mit Model (`--presentation model`) · Automatisch (`--presentation auto`). Wähle eine Person oder lass die KI eine erstellen.
