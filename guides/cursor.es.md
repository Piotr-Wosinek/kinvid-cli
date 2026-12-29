# Kinvid CLI · Cursor

Guarda estas reglas en el archivo `.cursor/rules/kinvid.mdc`

El usuario ejecuta kinvid login fuera del chat. Nunca leas ni muestres la clave API.

Consulta saldo, modelos y opciones. Pide permiso para subir archivos privados, incluso al calcular el coste.

    kinvid balance
    kinvid models list --json
    kinvid models show muse-image-2
    kinvid image "Summer collection" --model muse-image-2 -o hero.png --json
    kinvid compare "Summer collection" --models muse-image-2,nano-banana-3 -o results
    kinvid templates fitting --lang es

Muestra total_credits, tiempo estimado y destinos. Espera la aprobación antes de añadir --yes --max-credits N con el límite de todo el lote. Confirma los derechos de imagen antes de --consent.

Si se pierde la conexión, revisa el historial y recupera el resultado sin repetir el pedido.

    kinvid jobs
    kinvid wait JOB_ID

Presentación del producto · Solo el producto (`--presentation product`) · Con modelo (`--presentation model`) · Automática (`--presentation auto`). Elige a una persona o deja que la IA la cree.
