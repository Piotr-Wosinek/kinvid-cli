# Kinvid CLI · Cursor

Salva le regole nel file `.cursor/rules/kinvid.mdc`

L’utente esegue kinvid login fuori dalla chat. Non leggere né mostrare la chiave API.

Controlla saldo, modelli e opzioni. Chiedi il permesso prima di caricare file privati, anche per il preventivo.

    kinvid balance
    kinvid models list --json
    kinvid models show muse-image-2
    kinvid image "Summer collection" --model muse-image-2 -o hero.png --json
    kinvid compare "Summer collection" --models muse-image-2,nano-banana-3 -o results
    kinvid templates fitting --lang it

Mostra total_credits, tempo stimato e destinazioni. Attendi il consenso prima di aggiungere --yes --max-credits N con il limite del lotto. Conferma i diritti di immagine prima di --consent.

In caso di disconnessione controlla la cronologia e recupera il risultato senza ripetere l’ordine.

    kinvid jobs
    kinvid wait JOB_ID

Presentazione del prodotto · Solo prodotto (`--presentation product`) · Con modello o modella (`--presentation model`) · Automatica (`--presentation auto`). Scegli una persona o lascia che la crei l’IA.
