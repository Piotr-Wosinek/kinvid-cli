# Kinvid CLI · Cursor

Enregistrez les règles dans le fichier `.cursor/rules/kinvid.mdc`

L’utilisateur exécute kinvid login hors du chat. Ne lisez et ne montrez jamais la clé API.

Vérifiez le solde, les modèles et les options. Demandez la permission avant tout envoi de fichiers privés, même pour un devis.

    kinvid balance
    kinvid models list --json
    kinvid models show muse-image-2
    kinvid image "Summer collection" --model muse-image-2 -o hero.png --json
    kinvid compare "Summer collection" --models muse-image-2,nano-banana-3 -o results
    kinvid templates fitting --lang fr

Présentez total_credits, le délai estimé et les destinations. Attendez l’accord avant d’ajouter --yes --max-credits N avec le plafond du lot. Confirmez le droit à l’image avant --consent.

En cas de coupure, consultez l’historique et récupérez le résultat sans renouveler la commande.

    kinvid jobs
    kinvid wait JOB_ID

Présentation du produit · Produit seul (`--presentation product`) · Avec modèle (`--presentation model`) · Automatique (`--presentation auto`). Choisissez une personne ou laissez l’IA en créer une.
