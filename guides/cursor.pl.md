# Kinvid CLI · Cursor

Zapisz poniższe reguły w pliku `.cursor/rules/kinvid.mdc`

Użytkownik sam wykonuje kinvid login poza czatem. Nie odczytuj ani nie wyświetlaj klucza API.

Sprawdź saldo, modele i parametry. Przed przesłaniem prywatnych plików uzyskaj zgodę, także podczas wyceny.

    kinvid balance
    kinvid models list --json
    kinvid models show muse-image-2
    kinvid image "Summer collection" --model muse-image-2 -o hero.png --json
    kinvid compare "Summer collection" --models muse-image-2,nano-banana-3 -o results
    kinvid templates fitting --lang pl

Pokaż total_credits, szacowany czas i pliki wynikowe. Poczekaj na zgodę. Dopiero wtedy dodaj --yes --max-credits N z zatwierdzonym limitem całej serii. Przed --consent potwierdź prawa do wizerunku.

Po przerwaniu połączenia sprawdź historię i odbierz wynik bez ponownego zlecania.

    kinvid jobs
    kinvid wait JOB_ID

Prezentacja produktu · Sam produkt (`--presentation product`) · Z modelką / modelem (`--presentation model`) · Automatycznie (`--presentation auto`). Wybierz osobę lub pozwól AI stworzyć postać.
