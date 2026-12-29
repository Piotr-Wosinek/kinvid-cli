# Kinvid CLI · Cursor

Salve as regras no arquivo `.cursor/rules/kinvid.mdc`

O usuário executa kinvid login fora do chat. Nunca leia ou mostre a chave da API.

Confira saldo, modelos e opções. Peça autorização para enviar arquivos privados, inclusive na cotação.

    kinvid balance
    kinvid models list --json
    kinvid models show muse-image-2
    kinvid image "Summer collection" --model muse-image-2 -o hero.png --json
    kinvid compare "Summer collection" --models muse-image-2,nano-banana-3 -o results
    kinvid templates fitting --lang pt

Mostre total_credits, tempo estimado e destinos. Aguarde aprovação antes de adicionar --yes --max-credits N com o limite do lote. Confirme os direitos de imagem antes de --consent.

Se a conexão cair, confira o histórico e recupere o resultado sem repetir o pedido.

    kinvid jobs
    kinvid wait JOB_ID

Apresentação do produto · Só o produto (`--presentation product`) · Com modelo (`--presentation model`) · Automática (`--presentation auto`). Escolha uma pessoa ou deixe a IA criar uma.
