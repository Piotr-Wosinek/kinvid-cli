# Kinvid CLI 1.0.2

[English](#english) · [Polski](#polski) · [Español](#español) · [Português](#português) · [Deutsch](#deutsch) · [Français](#français) · [Italiano](#italiano) · [日本語](#日本語) · [한국어](#한국어)

## English

**Node.js 22+** · macOS · Linux · Windows · [kinvid.app/cli](https://kinvid.app/cli?lang=en)

### 1. Choose one method

#### A · Install from GitHub with npm

Run in any folder. No npm account required. Already installed? Start by checking the version.

~~~sh
npm install -g https://github.com/Piotr-Wosinek/kinvid-cli/releases/download/v1.0.2/kinvid-1.0.2.tgz
~~~

Check the version · `1.0.2`

~~~sh
kinvid --version
~~~

#### B · [Download ZIP from GitHub](https://github.com/Piotr-Wosinek/kinvid-cli/archive/refs/tags/v1.0.2.zip)

Extract the ZIP. Open a terminal in the folder containing `kinvid.mjs` and run all commands there.

Check the version · `1.0.2`

~~~sh
node kinvid.mjs --version
~~~

### 2. [API keys](https://kinvid.app/app?tab=account&card=keys&lang=en)

Sign in to Kinvid and open Account → API keys. Enter a name such as MacBook CLI and click “Create key”. Copy the key immediately. It appears only once.

### 3. Sign in from the terminal

At “`Kinvid API key (hidden)`”, paste the key and press Enter. The characters stay hidden. The CLI saves the key on your computer. Never share it in chat.

**A · GitHub / npm**

~~~sh
kinvid login
~~~

**B · ZIP**

~~~sh
node kinvid.mjs login
~~~

### 4. Check your balance and list models

Successful login shows your credit balance. (`balance_credits`)

**A · GitHub / npm**

~~~sh
kinvid balance
kinvid models list
~~~

**B · ZIP**

~~~sh
node kinvid.mjs balance
node kinvid.mjs models list
~~~

### 5. Keys and ZIP usage

No extra runtime packages are required. For ZIP, run commands in the extracted folder and replace `kinvid` with `node kinvid.mjs`.

The CLI stores the key in plain text in `~/.kinvid/key` (owner only on POSIX). In CI, supply `KINVID_API_KEY` from a secret manager. `kinvid logout` only removes the local file. Revoke exposed keys in Kinvid. Keep keys out of prompts and version control.

### 6. Prices and generation

~~~sh
kinvid models list
kinvid models show muse-image-2
kinvid balance
~~~

Generation commands return a quote by default. Files may upload before the quote and local Studio products are saved in your private library. Use only trusted files and batches.

Check the total, then add `--yes --max-credits N` to order. N limits credits for the entire invocation. For people in Studio, confirm rights with `--consent`. Kinvid chooses a provider based on availability, cost and latency. Times in seconds are estimates.

Give each order a unique `--key REQUEST_ID`. After a network interruption, reuse it only for the identical plan. Studio jobs may queue separately. Check `kinvid jobs` before retrying partial failures. Paid POST requests are never retried automatically.

~~~sh
kinvid image "Studio portrait of @Lena" --model muse-image-2 --variant 2K
kinvid video "Gentle pan" --image still.png --model muse-video-2 --duration 5
kinvid models list --type audio
kinvid audio "Hello" --model MODEL_ID --voice VOICE_ID
kinvid 3d --image product.jpg --model img-3d-trellis
kinvid generate --model MODEL_ID --input video=clip.mp4 --input audio=voice.wav
kinvid compare "Editorial product photo" --models muse-image-2,nano-banana-3 -o results
~~~

### 7. Batches and results

Replace sample URLs, file names and IDs with your own. For automation, use `--json`. Save this array of API requests as `batch.json`. For local inputs in named slots, use e.g. `"files": {"video":"clip.mp4"}`.

~~~json
[
  {
    "model": "muse-image-2",
    "prompt": "Side view",
    "images": [
      "product.jpg"
    ]
  },
  {
    "model": "muse-video-2",
    "duration": 5,
    "prompt": "Zoom out",
    "images": [
      "still.jpg"
    ]
  }
]
~~~

~~~sh
kinvid batch batch.json --variants 2 --output results
kinvid jobs
kinvid status JOB_ID
kinvid wait JOB_ID -o result.png
~~~

Jobs run sequentially unless you set `--no-wait`. Track queued jobs with `kinvid jobs` and `kinvid wait JOB_ID`. Use unique names. For multiple results, use a folder or numbered files. Native formats are preserved without transcoding.

Completed comparisons include a local HTML gallery. Use `--output results` to keep the reported HTML file and its media together, then open the HTML file.

### 8. Fitting Room Studio

Import has its own quote and spending cap. Choose `--scope single` for one item or `--scope set` for a set. Wait for the product cover before fitting. Cached links can be passed directly.

~~~sh
kinvid personas
kinvid templates fitting --lang en
kinvid import https://shop.example/item --scope single
kinvid products PRODUCT_ID
~~~

Match each `--product` in order with `--who A`, `--who B` or `--who AB`. `kinvid save` saves a private template. Reload it with `--preset`.

~~~sh
kinvid fitting --person @Lena --product PRODUCT_ID --who A --scene "Summer in Paris" --lang en
kinvid save Summer --job FITTING_JOB_ID
kinvid fitting --preset Summer
kinvid recreate FITTING_JOB_ID
~~~

### 9. Marketing Studio

`--brand` adds the brand to the brief. In both Studios, reuse `library:ID` after the initial upload to avoid duplicates. Supply extra fields such as `shoot` or `wardrobe` with `--data studio.json`. List options with `kinvid --help`.

Product presentation · Product only (`--presentation product`) · With a model (`--presentation model`) · Automatic (`--presentation auto`). Select a person or let AI create one.

~~~sh
kinvid templates marketing --lang en
kinvid marketing --product PRODUCT_ID --presentation product --lang en
kinvid marketing --product PRODUCT_ID --presentation model --person @Lena --lang en
kinvid marketing --brand Kinvid --product product.png --variants 10 --lang en
kinvid marketing --template TEMPLATE_ID --product PRODUCT_ID --lang en
kinvid guide codex --lang en
kinvid --help
~~~

### 10. License

The CLI uses the Apache-2.0 license. Kinvid service usage is billed separately.

## Polski

**Node.js 22+** · macOS · Linux · Windows · [kinvid.app/cli](https://kinvid.app/cli?lang=pl)

### 1. Wybierz jedną metodę

#### A · Instalacja z GitHuba przez npm

Uruchom w dowolnym folderze. Konto npm nie jest potrzebne. Jeśli instalacja już się udała, zacznij od sprawdzenia wersji.

~~~sh
npm install -g https://github.com/Piotr-Wosinek/kinvid-cli/releases/download/v1.0.2/kinvid-1.0.2.tgz
~~~

Sprawdź wersję · `1.0.2`

~~~sh
kinvid --version
~~~

#### B · [Pobierz ZIP z GitHuba](https://github.com/Piotr-Wosinek/kinvid-cli/archive/refs/tags/v1.0.2.zip)

Rozpakuj ZIP. Otwórz terminal w folderze, w którym widzisz plik `kinvid.mjs`. Wszystkie polecenia wykonuj w tym folderze.

Sprawdź wersję · `1.0.2`

~~~sh
node kinvid.mjs --version
~~~

### 2. [Klucze API](https://kinvid.app/app?tab=account&card=keys&lang=pl)

Zaloguj się do Kinvid i otwórz Konto → Klucze API. Wpisz nazwę, np. MacBook CLI, i kliknij „Utwórz klucz”. Skopiuj sam klucz od razu. Zobaczysz go tylko raz.

### 3. Zaloguj się w terminalu

Gdy pojawi się „`Kinvid API key (hidden)`”, wklej klucz i naciśnij Enter. Znaki pozostaną niewidoczne. CLI zapisze klucz na komputerze. Nie udostępniaj go na czacie.

**A · GitHub / npm**

~~~sh
kinvid login
~~~

**B · ZIP**

~~~sh
node kinvid.mjs login
~~~

### 4. Sprawdź saldo i wyświetl modele

Po udanym logowaniu zobaczysz saldo w kredytach. (`balance_credits`)

**A · GitHub / npm**

~~~sh
kinvid balance
kinvid models list
~~~

**B · ZIP**

~~~sh
node kinvid.mjs balance
node kinvid.mjs models list
~~~

### 5. Klucz i wersja ZIP

CLI nie wymaga dodatkowych pakietów. Po pobraniu ZIP-a wykonuj polecenia w rozpakowanym folderze i zastąp `kinvid` przez `node kinvid.mjs`.

CLI zapisuje klucz jawnym tekstem w `~/.kinvid/key` (w systemach POSIX dostęp ma tylko właściciel). W CI ustaw `KINVID_API_KEY` za pomocą menedżera sekretów. `kinvid logout` usuwa tylko lokalny plik. Ujawniony klucz unieważnij w Kinvid. Nie wpisuj kluczy w promptach ani w repozytorium.

### 6. Koszty i generowanie

~~~sh
kinvid models list
kinvid models show muse-image-2
kinvid balance
~~~

Polecenia generowania domyślnie zwracają wycenę. Pliki mogą zostać przesłane przed wyceną, a zdjęcia produktów z dysku trafią do prywatnej Biblioteki Studia. Używaj tylko zaufanych plików i serii.

Sprawdź sumę i dodaj `--yes --max-credits N`, aby złożyć zamówienie. N ogranicza liczbę kredytów na całe wywołanie. Gdy w Studiu używasz wizerunku osoby, potwierdź prawa za pomocą `--consent`. Kinvid dobiera dostawcę według dostępności, kosztu i czasu odpowiedzi. Podany czas w sekundach jest orientacyjny.

Każdemu zamówieniu nadaj unikalny identyfikator przez `--key REQUEST_ID`. Po utracie połączenia użyj go ponownie tylko przy identycznym zamówieniu. Zadania Studia mogą trafić do kolejki osobno. Jeśli część się nie uda, przed ponowieniem sprawdź `kinvid jobs`. CLI nie ponawia automatycznie płatnych żądań POST.

~~~sh
kinvid image "Portret studyjny @Lena" --model muse-image-2 --variant 2K
kinvid video "Powolna panorama" --image still.png --model muse-video-2 --duration 5
kinvid models list --type audio
kinvid audio "Dzień dobry" --model MODEL_ID --voice VOICE_ID
kinvid 3d --image product.jpg --model img-3d-trellis
kinvid generate --model MODEL_ID --input video=clip.mp4 --input audio=voice.wav
kinvid compare "Zdjęcie produktu do magazynu" --models muse-image-2,nano-banana-3 -o results
~~~

### 7. Serie i wyniki

Podstaw własne adresy URL, pliki i identyfikatory. Do automatyzacji użyj `--json`. Zapisz tę tablicę żądań API jako `batch.json`. Pliki lokalne przypiszesz do nazwanych wejść np. przez `"files": {"video":"clip.mp4"}`.

~~~json
[
  {
    "model": "muse-image-2",
    "prompt": "Widok z boku",
    "images": [
      "product.jpg"
    ]
  },
  {
    "model": "muse-video-2",
    "duration": 5,
    "prompt": "Oddalenie kamery",
    "images": [
      "still.jpg"
    ]
  }
]
~~~

~~~sh
kinvid batch batch.json --variants 2 --output results
kinvid jobs
kinvid status JOB_ID
kinvid wait JOB_ID -o result.png
~~~

Zadania są wykonywane kolejno, chyba że dodasz `--no-wait`. Kolejkę sprawdzisz przez `kinvid jobs`, a na wynik poczekasz przez `kinvid wait JOB_ID`. Nadawaj plikom unikalne nazwy. Przy wielu wynikach użyj folderu lub numerowanych nazw. CLI zachowuje oryginalne formaty bez ponownego kodowania.

Po zakończeniu porównania otrzymasz lokalną galerię HTML. Użyj `--output results`, aby plik HTML i multimedia trafiły do jednego folderu. Otwórz wskazany plik HTML.

### 8. Wirtualna Przymierzalnia

Import wymaga osobnej wyceny i zatwierdzenia limitu. Wybierz `--scope single` dla jednej rzeczy lub `--scope set` dla zestawu. Przed przymiarką poczekaj na okładkę produktu. Zapisane w pamięci podręcznej linki możesz podać bezpośrednio.

~~~sh
kinvid personas
kinvid templates fitting --lang pl
kinvid import https://shop.example/item --scope single
kinvid products PRODUCT_ID
~~~

Każdemu `--product` przypisz w tej samej kolejności `--who A`, `--who B` lub `--who AB`. `kinvid save` zapisuje prywatny szablon. Wczytasz go przez `--preset`.

~~~sh
kinvid fitting --person @Lena --product PRODUCT_ID --who A --scene "Lato w Paryżu" --lang pl
kinvid save Lato --job FITTING_JOB_ID
kinvid fitting --preset Lato
kinvid recreate FITTING_JOB_ID
~~~

### 9. Studio Marketingowe

`--brand` dodaje markę do opisu kampanii. W obu Studiach po pierwszym przesłaniu używaj `library:ID`, aby uniknąć kopii. Dodatkowe pola, np. `shoot` i `wardrobe`, przekaż przez `--data studio.json`. Listę opcji wyświetlisz przez `kinvid --help`.

Prezentacja produktu · Sam produkt (`--presentation product`) · Z modelką / modelem (`--presentation model`) · Automatycznie (`--presentation auto`). Wybierz osobę lub pozwól AI stworzyć postać.

~~~sh
kinvid templates marketing --lang pl
kinvid marketing --product PRODUCT_ID --presentation product --lang pl
kinvid marketing --product PRODUCT_ID --presentation model --person @Lena --lang pl
kinvid marketing --brand Kinvid --product product.png --variants 10 --lang pl
kinvid marketing --template TEMPLATE_ID --product PRODUCT_ID --lang pl
kinvid guide codex --lang pl
kinvid --help
~~~

### 10. Licencja

CLI jest dostępny na licencji Apache-2.0. Korzystanie z usług Kinvid jest rozliczane osobno.

## Español

**Node.js 22+** · macOS · Linux · Windows · [kinvid.app/cli](https://kinvid.app/cli?lang=es)

### 1. Elige un método

#### A · Instalar desde GitHub con npm

Ejecuta el comando en cualquier carpeta. No necesitas cuenta de npm. Si ya lo instalaste, empieza por comprobar la versión.

~~~sh
npm install -g https://github.com/Piotr-Wosinek/kinvid-cli/releases/download/v1.0.2/kinvid-1.0.2.tgz
~~~

Comprueba la versión · `1.0.2`

~~~sh
kinvid --version
~~~

#### B · [Descargar ZIP de GitHub](https://github.com/Piotr-Wosinek/kinvid-cli/archive/refs/tags/v1.0.2.zip)

Descomprime el ZIP. Abre la terminal en la carpeta que contiene `kinvid.mjs` y ejecuta allí todos los comandos.

Comprueba la versión · `1.0.2`

~~~sh
node kinvid.mjs --version
~~~

### 2. [Claves API](https://kinvid.app/app?tab=account&card=keys&lang=es)

Inicia sesión en Kinvid y abre Cuenta → Claves API. Escribe un nombre, por ejemplo MacBook CLI, y pulsa «Crear clave». Copia la clave de inmediato. Solo se muestra una vez.

### 3. Inicia sesión en la terminal

Cuando aparezca «`Kinvid API key (hidden)`», pega la clave y pulsa Enter. Los caracteres permanecerán ocultos. La CLI guarda la clave en tu equipo. No la compartas en el chat.

**A · GitHub / npm**

~~~sh
kinvid login
~~~

**B · ZIP**

~~~sh
node kinvid.mjs login
~~~

### 4. Consulta el saldo y la lista de modelos

Al iniciar sesión verás tu saldo de créditos. (`balance_credits`)

**A · GitHub / npm**

~~~sh
kinvid balance
kinvid models list
~~~

**B · ZIP**

~~~sh
node kinvid.mjs balance
node kinvid.mjs models list
~~~

### 5. Clave y versión ZIP

No se necesitan paquetes adicionales. Con el ZIP, ejecuta los comandos en la carpeta extraída y sustituye `kinvid` por `node kinvid.mjs`.

La clave se guarda en texto plano en `~/.kinvid/key` (solo el propietario en POSIX). En CI, configura `KINVID_API_KEY` desde un gestor de secretos. `kinvid logout` solo borra el archivo local. Revoca las claves expuestas en Kinvid. No las incluyas en prompts ni repositorios.

### 6. Precios y generación

~~~sh
kinvid models list
kinvid models show muse-image-2
kinvid balance
~~~

Por defecto, los comandos de generación muestran un presupuesto. Los archivos pueden subirse antes y las fotos locales de productos se guardan en la biblioteca privada del estudio. Usa solo archivos y lotes de confianza.

Revisa el total y añade `--yes --max-credits N` para confirmar. N limita los créditos de toda la ejecución. Para usar la imagen de una persona en el estudio, confirma los derechos con `--consent`. Kinvid elige proveedor según disponibilidad, coste y latencia. Los tiempos en segundos son estimaciones.

Asigna a cada pedido un identificador único con `--key REQUEST_ID`. Tras un corte de red, reutilízalo solo para el mismo pedido. Las tareas del estudio pueden entrar por separado en la cola. Ante fallos parciales, consulta `kinvid jobs` antes de reintentar. Las solicitudes POST de pago no se repiten automáticamente.

~~~sh
kinvid image "Retrato de estudio de @Lena" --model muse-image-2 --variant 2K
kinvid video "Paneo suave" --image still.png --model muse-video-2 --duration 5
kinvid models list --type audio
kinvid audio "Hola" --model MODEL_ID --voice VOICE_ID
kinvid 3d --image product.jpg --model img-3d-trellis
kinvid generate --model MODEL_ID --input video=clip.mp4 --input audio=voice.wav
kinvid compare "Foto editorial de producto" --models muse-image-2,nano-banana-3 -o results
~~~

### 7. Lotes y resultados

Usa tus propias URL, archivos e identificadores. Para automatizar, usa `--json`. Guarda esta lista de solicitudes API como `batch.json`. Para asignar archivos locales a entradas con nombre, usa por ejemplo `"files": {"video":"clip.mp4"}`.

~~~json
[
  {
    "model": "muse-image-2",
    "prompt": "Vista lateral",
    "images": [
      "product.jpg"
    ]
  },
  {
    "model": "muse-video-2",
    "duration": 5,
    "prompt": "Alejar la cámara",
    "images": [
      "still.jpg"
    ]
  }
]
~~~

~~~sh
kinvid batch batch.json --variants 2 --output results
kinvid jobs
kinvid status JOB_ID
kinvid wait JOB_ID -o result.png
~~~

Las tareas se ejecutan en serie salvo que uses `--no-wait`. Consulta la cola con `kinvid jobs` y espera el resultado con `kinvid wait JOB_ID`. Usa nombres únicos y, para varios resultados, una carpeta o nombres numerados. Se conservan los formatos originales sin transcodificar.

Las comparaciones completadas incluyen una galería HTML local. Usa `--output results` para guardar juntos el HTML y los archivos multimedia. Abre el HTML indicado.

### 8. Probador virtual

La importación requiere presupuesto y límite propios. Elige `--scope single` para un artículo o `--scope set` para un conjunto. Espera la portada del producto antes de probarlo. Puedes pasar enlaces en caché directamente.

~~~sh
kinvid personas
kinvid templates fitting --lang es
kinvid import https://shop.example/item --scope single
kinvid products PRODUCT_ID
~~~

Asigna a cada `--product` en orden `--who A`, `--who B` o `--who AB`. `kinvid save` guarda una plantilla privada. Cárgala con `--preset`.

~~~sh
kinvid fitting --person @Lena --product PRODUCT_ID --who A --scene "Verano en París" --lang es
kinvid save Verano --job FITTING_JOB_ID
kinvid fitting --preset Verano
kinvid recreate FITTING_JOB_ID
~~~

### 9. Estudio de marketing

`--brand` añade la marca al encargo. En ambos estudios, reutiliza `library:ID` después de la primera subida para evitar duplicados. Añade campos como `shoot` o `wardrobe` con `--data studio.json`. Consulta las opciones con `kinvid --help`.

Presentación del producto · Solo el producto (`--presentation product`) · Con modelo (`--presentation model`) · Automática (`--presentation auto`). Elige a una persona o deja que la IA la cree.

~~~sh
kinvid templates marketing --lang es
kinvid marketing --product PRODUCT_ID --presentation product --lang es
kinvid marketing --product PRODUCT_ID --presentation model --person @Lena --lang es
kinvid marketing --brand Kinvid --product product.png --variants 10 --lang es
kinvid marketing --template TEMPLATE_ID --product PRODUCT_ID --lang es
kinvid guide codex --lang es
kinvid --help
~~~

### 10. Licencia

La CLI tiene licencia Apache-2.0. El uso de los servicios de Kinvid se factura por separado.

## Português

**Node.js 22+** · macOS · Linux · Windows · [kinvid.app/cli](https://kinvid.app/cli?lang=pt)

### 1. Escolha um método

#### A · Instalar pelo GitHub com npm

Execute em qualquer pasta. Não é preciso ter uma conta npm. Se já instalou, comece pela versão.

~~~sh
npm install -g https://github.com/Piotr-Wosinek/kinvid-cli/releases/download/v1.0.2/kinvid-1.0.2.tgz
~~~

Confira a versão · `1.0.2`

~~~sh
kinvid --version
~~~

#### B · [Baixar ZIP do GitHub](https://github.com/Piotr-Wosinek/kinvid-cli/archive/refs/tags/v1.0.2.zip)

Extraia o ZIP. Abra o terminal na pasta que contém `kinvid.mjs` e execute todos os comandos nela.

Confira a versão · `1.0.2`

~~~sh
node kinvid.mjs --version
~~~

### 2. [Chaves de API](https://kinvid.app/app?tab=account&card=keys&lang=pt)

Entre no Kinvid e abra Conta → Chaves de API. Digite um nome como MacBook CLI e clique em “Criar chave”. Copie a chave imediatamente. Ela só aparece uma vez.

### 3. Entre pelo terminal

Quando aparecer “`Kinvid API key (hidden)`”, cole a chave e pressione Enter. Os caracteres ficam ocultos. A CLI salva a chave no computador. Não a compartilhe no chat.

**A · GitHub / npm**

~~~sh
kinvid login
~~~

**B · ZIP**

~~~sh
node kinvid.mjs login
~~~

### 4. Consulte o saldo e liste os modelos

Após o login, você verá seu saldo de créditos. (`balance_credits`)

**A · GitHub / npm**

~~~sh
kinvid balance
kinvid models list
~~~

**B · ZIP**

~~~sh
node kinvid.mjs balance
node kinvid.mjs models list
~~~

### 5. Chave e versão ZIP

Não são necessários pacotes adicionais. Com o ZIP, execute os comandos na pasta extraída e troque `kinvid` por `node kinvid.mjs`.

A chave fica em texto simples em `~/.kinvid/key` (acesso exclusivo do proprietário em POSIX). Em CI, defina `KINVID_API_KEY` por meio de um gerenciador de segredos. `kinvid logout` apaga apenas o arquivo local. Revogue chaves expostas no Kinvid. Nunca as inclua em prompts ou repositórios.

### 6. Preços e geração

~~~sh
kinvid models list
kinvid models show muse-image-2
kinvid balance
~~~

Por padrão, os comandos de geração retornam uma cotação. Os arquivos podem ser enviados antes da cotação e as imagens locais de produtos ficam na biblioteca privada do estúdio. Use apenas arquivos e lotes confiáveis.

Confira o total e acrescente `--yes --max-credits N` para confirmar. N limita os créditos da execução inteira. Para usar a imagem de uma pessoa no estúdio, confirme os direitos com `--consent`. O Kinvid escolhe o provedor conforme disponibilidade, custo e latência. Os tempos em segundos são estimativas.

Dê a cada pedido um identificador exclusivo com `--key REQUEST_ID`. Após uma falha de rede, reutilize-o apenas para o mesmo pedido. As tarefas do estúdio podem entrar na fila separadamente. Em caso de falha parcial, confira `kinvid jobs` antes de tentar novamente. Requisições POST pagas não são repetidas automaticamente.

~~~sh
kinvid image "Retrato de estúdio de @Lena" --model muse-image-2 --variant 2K
kinvid video "Panorâmica suave" --image still.png --model muse-video-2 --duration 5
kinvid models list --type audio
kinvid audio "Olá" --model MODEL_ID --voice VOICE_ID
kinvid 3d --image product.jpg --model img-3d-trellis
kinvid generate --model MODEL_ID --input video=clip.mp4 --input audio=voice.wav
kinvid compare "Foto editorial de produto" --models muse-image-2,nano-banana-3 -o results
~~~

### 7. Lotes e resultados

Use seus próprios URLs, arquivos e identificadores. Para automatizar, use `--json`. Salve esta lista de requisições da API como `batch.json`. Para associar arquivos locais a entradas nomeadas, use por exemplo `"files": {"video":"clip.mp4"}`.

~~~json
[
  {
    "model": "muse-image-2",
    "prompt": "Vista lateral",
    "images": [
      "product.jpg"
    ]
  },
  {
    "model": "muse-video-2",
    "duration": 5,
    "prompt": "Afastar a câmera",
    "images": [
      "still.jpg"
    ]
  }
]
~~~

~~~sh
kinvid batch batch.json --variants 2 --output results
kinvid jobs
kinvid status JOB_ID
kinvid wait JOB_ID -o result.png
~~~

As tarefas são sequenciais, a menos que você use `--no-wait`. Consulte a fila com `kinvid jobs` e aguarde o resultado com `kinvid wait JOB_ID`. Use nomes exclusivos e, para vários resultados, uma pasta ou nomes numerados. Os formatos originais são preservados sem transcodificação.

Comparações concluídas incluem uma galeria HTML local. Use `--output results` para manter o HTML e a mídia na mesma pasta. Abra o HTML indicado.

### 8. Provador virtual

A importação exige cotação e limite próprios. Escolha `--scope single` para uma peça ou `--scope set` para um conjunto. Aguarde a capa do produto antes de experimentar. Links em cache podem ser usados diretamente.

~~~sh
kinvid personas
kinvid templates fitting --lang pt
kinvid import https://shop.example/item --scope single
kinvid products PRODUCT_ID
~~~

Associe cada `--product` na ordem a `--who A`, `--who B` ou `--who AB`. `kinvid save` salva um modelo privado. Carregue-o com `--preset`.

~~~sh
kinvid fitting --person @Lena --product PRODUCT_ID --who A --scene "Verão em Paris" --lang pt
kinvid save Verão --job FITTING_JOB_ID
kinvid fitting --preset Verão
kinvid recreate FITTING_JOB_ID
~~~

### 9. Estúdio de marketing

`--brand` inclui a marca no briefing. Nos dois estúdios, reutilize `library:ID` após o primeiro envio para evitar cópias. Passe campos como `shoot` ou `wardrobe` com `--data studio.json`. Consulte as opções com `kinvid --help`.

Apresentação do produto · Só o produto (`--presentation product`) · Com modelo (`--presentation model`) · Automática (`--presentation auto`). Escolha uma pessoa ou deixe a IA criar uma.

~~~sh
kinvid templates marketing --lang pt
kinvid marketing --product PRODUCT_ID --presentation product --lang pt
kinvid marketing --product PRODUCT_ID --presentation model --person @Lena --lang pt
kinvid marketing --brand Kinvid --product product.png --variants 10 --lang pt
kinvid marketing --template TEMPLATE_ID --product PRODUCT_ID --lang pt
kinvid guide codex --lang pt
kinvid --help
~~~

### 10. Licença

A CLI usa a licença Apache-2.0. O uso dos serviços Kinvid é cobrado à parte.

## Deutsch

**Node.js 22+** · macOS · Linux · Windows · [kinvid.app/cli](https://kinvid.app/cli?lang=de)

### 1. Wähle eine Methode

#### A · Von GitHub mit npm installieren

In jedem Ordner ausführbar. Du brauchst kein npm-Konto. Schon installiert? Prüfe zuerst die Version.

~~~sh
npm install -g https://github.com/Piotr-Wosinek/kinvid-cli/releases/download/v1.0.2/kinvid-1.0.2.tgz
~~~

Version prüfen · `1.0.2`

~~~sh
kinvid --version
~~~

#### B · [ZIP von GitHub herunterladen](https://github.com/Piotr-Wosinek/kinvid-cli/archive/refs/tags/v1.0.2.zip)

Entpacke die ZIP-Datei. Öffne das Terminal im Ordner mit `kinvid.mjs` und führe dort alle Befehle aus.

Version prüfen · `1.0.2`

~~~sh
node kinvid.mjs --version
~~~

### 2. [API-Schlüssel](https://kinvid.app/app?tab=account&card=keys&lang=de)

Melde dich bei Kinvid an und öffne Konto → API-Schlüssel. Gib einen Namen wie MacBook CLI ein und klicke auf „Schlüssel erstellen“. Kopiere den Schlüssel sofort. Er wird nur einmal angezeigt.

### 3. Im Terminal anmelden

Füge bei „`Kinvid API key (hidden)`“ den Schlüssel ein und drücke Enter. Die Eingabe bleibt unsichtbar. Die CLI speichert den Schlüssel auf deinem Computer. Teile ihn nie im Chat.

**A · GitHub / npm**

~~~sh
kinvid login
~~~

**B · ZIP**

~~~sh
node kinvid.mjs login
~~~

### 4. Guthaben prüfen und Modelle auflisten

Nach erfolgreicher Anmeldung siehst du dein Guthaben in Credits. (`balance_credits`)

**A · GitHub / npm**

~~~sh
kinvid balance
kinvid models list
~~~

**B · ZIP**

~~~sh
node kinvid.mjs balance
node kinvid.mjs models list
~~~

### 5. Schlüssel und ZIP-Version

Zusätzliche Laufzeitpakete sind nicht erforderlich. Führe bei der ZIP-Version alle Befehle im entpackten Ordner aus und ersetze `kinvid` durch `node kinvid.mjs`.

Der Schlüssel liegt im Klartext in `~/.kinvid/key` (unter POSIX nur für den Eigentümer zugänglich). Setze `KINVID_API_KEY` in CI über eine Geheimnisverwaltung. `kinvid logout` löscht nur die lokale Datei. Widerrufe offengelegte Schlüssel in Kinvid. Schlüssel gehören weder in Prompts noch ins Repository.

### 6. Kosten und Generierung

~~~sh
kinvid models list
kinvid models show muse-image-2
kinvid balance
~~~

Generierungsbefehle liefern standardmäßig einen Kostenvoranschlag. Dateien können schon vorher hochgeladen werden. Lokale Produktbilder werden in der privaten Studiobibliothek gespeichert. Nutze nur vertrauenswürdige Dateien und Stapel.

Prüfe die Summe und bestelle mit `--yes --max-credits N`. N begrenzt die Credits für den gesamten Aufruf. Bestätige bei Personen im Studio die Bildrechte mit `--consent`. Kinvid wählt Anbieter nach Verfügbarkeit, Kosten und Latenz. Zeitangaben in Sekunden sind Schätzungen.

Vergib mit `--key REQUEST_ID` eine eindeutige Auftragskennung. Verwende sie nach einem Verbindungsabbruch nur für denselben Auftrag erneut. Studioaufgaben können einzeln in die Warteschlange gelangen. Prüfe bei Teilausfällen zuerst `kinvid jobs`. Kostenpflichtige POST-Anfragen werden nicht automatisch wiederholt.

~~~sh
kinvid image "Studioporträt von @Lena" --model muse-image-2 --variant 2K
kinvid video "Sanfter Kameraschwenk" --image still.png --model muse-video-2 --duration 5
kinvid models list --type audio
kinvid audio "Hallo" --model MODEL_ID --voice VOICE_ID
kinvid 3d --image product.jpg --model img-3d-trellis
kinvid generate --model MODEL_ID --input video=clip.mp4 --input audio=voice.wav
kinvid compare "Produktfotografie für ein Magazin" --models muse-image-2,nano-banana-3 -o results
~~~

### 7. Stapel und Ergebnisse

Ersetze URLs, Dateien und IDs durch eigene Werte. Nutze `--json` für Automatisierungen. Speichere diese Liste von API-Anfragen als `batch.json`. Ordne lokale Dateien benannten Eingängen zu, etwa mit `"files": {"video":"clip.mp4"}`.

~~~json
[
  {
    "model": "muse-image-2",
    "prompt": "Seitenansicht",
    "images": [
      "product.jpg"
    ]
  },
  {
    "model": "muse-video-2",
    "duration": 5,
    "prompt": "Herauszoomen",
    "images": [
      "still.jpg"
    ]
  }
]
~~~

~~~sh
kinvid batch batch.json --variants 2 --output results
kinvid jobs
kinvid status JOB_ID
kinvid wait JOB_ID -o result.png
~~~

Aufgaben laufen nacheinander, außer bei `--no-wait`. Prüfe die Warteschlange mit `kinvid jobs` und warte mit `kinvid wait JOB_ID` auf das Ergebnis. Nutze eindeutige Namen und bei mehreren Ergebnissen einen Ordner oder nummerierte Dateien. Die Originalformate bleiben ohne Transkodierung erhalten.

Abgeschlossene Vergleiche enthalten eine lokale HTML-Galerie. Speichere HTML und Medien mit `--output results` im selben Ordner und öffne die angegebene HTML-Datei.

### 8. Virtuelle Umkleide

Der Import hat eine eigene Kostenschätzung und ein eigenes Limit. Wähle `--scope single` für ein Einzelstück oder `--scope set` für ein Set. Warte vor der Anprobe auf das Produktbild. Bereits zwischengespeicherte Links kannst du direkt verwenden.

~~~sh
kinvid personas
kinvid templates fitting --lang de
kinvid import https://shop.example/item --scope single
kinvid products PRODUCT_ID
~~~

Ordne jedem `--product` der Reihe nach `--who A`, `--who B` oder `--who AB` zu. `kinvid save` speichert eine private Vorlage. Lade sie mit `--preset`.

~~~sh
kinvid fitting --person @Lena --product PRODUCT_ID --who A --scene "Sommer in Paris" --lang de
kinvid save Sommer --job FITTING_JOB_ID
kinvid fitting --preset Sommer
kinvid recreate FITTING_JOB_ID
~~~

### 9. Marketingstudio

`--brand` ergänzt das Briefing um die Marke. Verwende nach dem ersten Upload in beiden Studios `library:ID` zur Vermeidung von Kopien. Übergib Felder wie `shoot` oder `wardrobe` mit `--data studio.json`. Alle Optionen zeigt `kinvid --help`.

Produktpräsentation · Nur Produkt (`--presentation product`) · Mit Model (`--presentation model`) · Automatisch (`--presentation auto`). Wähle eine Person oder lass die KI eine erstellen.

~~~sh
kinvid templates marketing --lang de
kinvid marketing --product PRODUCT_ID --presentation product --lang de
kinvid marketing --product PRODUCT_ID --presentation model --person @Lena --lang de
kinvid marketing --brand Kinvid --product product.png --variants 10 --lang de
kinvid marketing --template TEMPLATE_ID --product PRODUCT_ID --lang de
kinvid guide codex --lang de
kinvid --help
~~~

### 10. Lizenz

Die CLI steht unter der Lizenz Apache-2.0. Kinvid-Dienste werden gesondert abgerechnet.

## Français

**Node.js 22+** · macOS · Linux · Windows · [kinvid.app/cli](https://kinvid.app/cli?lang=fr)

### 1. Choisissez une méthode

#### A · Installer depuis GitHub avec npm

Exécutez la commande dans le dossier de votre choix. Aucun compte npm requis. Si la CLI est déjà installée, vérifiez directement la version.

~~~sh
npm install -g https://github.com/Piotr-Wosinek/kinvid-cli/releases/download/v1.0.2/kinvid-1.0.2.tgz
~~~

Vérifier la version · `1.0.2`

~~~sh
kinvid --version
~~~

#### B · [Télécharger le ZIP depuis GitHub](https://github.com/Piotr-Wosinek/kinvid-cli/archive/refs/tags/v1.0.2.zip)

Décompressez le ZIP. Ouvrez le terminal dans le dossier contenant `kinvid.mjs` et exécutez toutes les commandes dans ce dossier.

Vérifier la version · `1.0.2`

~~~sh
node kinvid.mjs --version
~~~

### 2. [Clés API](https://kinvid.app/app?tab=account&card=keys&lang=fr)

Connectez-vous à Kinvid et ouvrez Compte → Clés API. Saisissez un nom comme MacBook CLI et cliquez sur « Créer la clé ». Copiez la clé immédiatement. Elle ne s’affiche qu’une fois.

### 3. Se connecter dans le terminal

À l’invite « `Kinvid API key (hidden)` », collez la clé et appuyez sur Entrée. La saisie reste invisible. La CLI enregistre la clé sur votre ordinateur. Ne la partagez jamais dans le chat.

**A · GitHub / npm**

~~~sh
kinvid login
~~~

**B · ZIP**

~~~sh
node kinvid.mjs login
~~~

### 4. Consulter le solde et afficher les modèles

Une fois connecté, vous verrez votre solde de crédits. (`balance_credits`)

**A · GitHub / npm**

~~~sh
kinvid balance
kinvid models list
~~~

**B · ZIP**

~~~sh
node kinvid.mjs balance
node kinvid.mjs models list
~~~

### 5. Clé et version ZIP

Aucun paquet supplémentaire n’est requis. Avec le ZIP, exécutez les commandes dans le dossier extrait et remplacez `kinvid` par `node kinvid.mjs`.

La clé est enregistrée en clair dans `~/.kinvid/key` (accès réservé au propriétaire sous POSIX). En CI, définissez `KINVID_API_KEY` via un gestionnaire de secrets. `kinvid logout` supprime uniquement le fichier local. Révoquez toute clé exposée dans Kinvid. Gardez les clés hors des prompts et des dépôts.

### 6. Tarifs et génération

~~~sh
kinvid models list
kinvid models show muse-image-2
kinvid balance
~~~

Par défaut, les commandes de génération fournissent un devis. Les fichiers peuvent être envoyés avant le devis et les photos locales des produits sont enregistrées dans la bibliothèque privée du studio. Utilisez uniquement des fichiers et lots fiables.

Vérifiez le total et ajoutez `--yes --max-credits N` pour commander. N limite les crédits pour toute l’exécution. Pour les personnes en studio, confirmez les droits à l’image avec `--consent`. Kinvid choisit le fournisseur selon la disponibilité, le coût et la latence. Les durées en secondes sont indicatives.

Attribuez un identifiant unique à chaque commande avec `--key REQUEST_ID`. Après une coupure réseau, réutilisez-le uniquement pour une commande identique. Les tâches du studio peuvent être mises en file séparément. En cas d’échec partiel, vérifiez `kinvid jobs` avant de réessayer. Les requêtes POST payantes ne sont jamais relancées automatiquement.

~~~sh
kinvid image "Portrait en studio de @Lena" --model muse-image-2 --variant 2K
kinvid video "Panoramique lent" --image still.png --model muse-video-2 --duration 5
kinvid models list --type audio
kinvid audio "Bonjour" --model MODEL_ID --voice VOICE_ID
kinvid 3d --image product.jpg --model img-3d-trellis
kinvid generate --model MODEL_ID --input video=clip.mp4 --input audio=voice.wav
kinvid compare "Photo de produit pour un magazine" --models muse-image-2,nano-banana-3 -o results
~~~

### 7. Lots et résultats

Utilisez vos propres URL, fichiers et identifiants. Pour automatiser, utilisez `--json`. Enregistrez ce tableau de requêtes API dans `batch.json`. Pour associer un fichier local à une entrée nommée, utilisez par exemple `"files": {"video":"clip.mp4"}`.

~~~json
[
  {
    "model": "muse-image-2",
    "prompt": "Vue de côté",
    "images": [
      "product.jpg"
    ]
  },
  {
    "model": "muse-video-2",
    "duration": 5,
    "prompt": "Zoom arrière",
    "images": [
      "still.jpg"
    ]
  }
]
~~~

~~~sh
kinvid batch batch.json --variants 2 --output results
kinvid jobs
kinvid status JOB_ID
kinvid wait JOB_ID -o result.png
~~~

Les tâches se suivent sauf avec `--no-wait`. Consultez la file avec `kinvid jobs` et attendez le résultat avec `kinvid wait JOB_ID`. Utilisez des noms uniques et, pour plusieurs résultats, un dossier ou des noms numérotés. Les formats d’origine sont conservés sans transcodage.

Chaque comparaison terminée comprend une galerie HTML locale. Regroupez le fichier HTML et les médias avec `--output results`, puis ouvrez le HTML indiqué.

### 8. Cabine d’essayage virtuelle

L’importation exige son propre devis et son propre plafond. Choisissez `--scope single` pour un article ou `--scope set` pour un ensemble. Attendez l’image principale du produit avant l’essayage. Les liens en cache sont utilisables directement.

~~~sh
kinvid personas
kinvid templates fitting --lang fr
kinvid import https://shop.example/item --scope single
kinvid products PRODUCT_ID
~~~

Associez chaque `--product` dans l’ordre à `--who A`, `--who B` ou `--who AB`. `kinvid save` enregistre un modèle privé. Rechargez-le avec `--preset`.

~~~sh
kinvid fitting --person @Lena --product PRODUCT_ID --who A --scene "Été à Paris" --lang fr
kinvid save Été --job FITTING_JOB_ID
kinvid fitting --preset Été
kinvid recreate FITTING_JOB_ID
~~~

### 9. Studio marketing

`--brand` ajoute la marque au brief. Dans les deux studios, réutilisez `library:ID` après le premier envoi pour éviter les doublons. Passez des champs comme `shoot` ou `wardrobe` avec `--data studio.json`. Affichez les options avec `kinvid --help`.

Présentation du produit · Produit seul (`--presentation product`) · Avec modèle (`--presentation model`) · Automatique (`--presentation auto`). Choisissez une personne ou laissez l’IA en créer une.

~~~sh
kinvid templates marketing --lang fr
kinvid marketing --product PRODUCT_ID --presentation product --lang fr
kinvid marketing --product PRODUCT_ID --presentation model --person @Lena --lang fr
kinvid marketing --brand Kinvid --product product.png --variants 10 --lang fr
kinvid marketing --template TEMPLATE_ID --product PRODUCT_ID --lang fr
kinvid guide codex --lang fr
kinvid --help
~~~

### 10. Licence

La CLI est sous licence Apache-2.0. Les services Kinvid sont facturés séparément.

## Italiano

**Node.js 22+** · macOS · Linux · Windows · [kinvid.app/cli](https://kinvid.app/cli?lang=it)

### 1. Scegli un metodo

#### A · Installa da GitHub con npm

Esegui il comando in qualsiasi cartella. Non serve un account npm. Se hai già installato la CLI, controlla direttamente la versione.

~~~sh
npm install -g https://github.com/Piotr-Wosinek/kinvid-cli/releases/download/v1.0.2/kinvid-1.0.2.tgz
~~~

Controlla la versione · `1.0.2`

~~~sh
kinvid --version
~~~

#### B · [Scarica lo ZIP da GitHub](https://github.com/Piotr-Wosinek/kinvid-cli/archive/refs/tags/v1.0.2.zip)

Estrai lo ZIP. Apri il terminale nella cartella che contiene `kinvid.mjs` ed esegui lì tutti i comandi.

Controlla la versione · `1.0.2`

~~~sh
node kinvid.mjs --version
~~~

### 2. [Chiavi API](https://kinvid.app/app?tab=account&card=keys&lang=it)

Accedi a Kinvid e apri Account → Chiavi API. Inserisci un nome come MacBook CLI e fai clic su «Crea chiave». Copia subito la chiave. Viene mostrata una sola volta.

### 3. Accedi dal terminale

Quando appare «`Kinvid API key (hidden)`», incolla la chiave e premi Invio. I caratteri restano nascosti. La CLI salva la chiave sul computer. Non condividerla in chat.

**A · GitHub / npm**

~~~sh
kinvid login
~~~

**B · ZIP**

~~~sh
node kinvid.mjs login
~~~

### 4. Controlla il saldo ed elenca i modelli

Dopo l’accesso vedrai il saldo dei crediti. (`balance_credits`)

**A · GitHub / npm**

~~~sh
kinvid balance
kinvid models list
~~~

**B · ZIP**

~~~sh
node kinvid.mjs balance
node kinvid.mjs models list
~~~

### 5. Chiave e versione ZIP

Non servono pacchetti aggiuntivi. Con lo ZIP, esegui i comandi nella cartella estratta e sostituisci `kinvid` con `node kinvid.mjs`.

La chiave viene salvata in chiaro in `~/.kinvid/key` (accessibile solo al proprietario su POSIX). In CI imposta `KINVID_API_KEY` tramite un gestore di segreti. `kinvid logout` elimina solo il file locale. Revoca le chiavi esposte in Kinvid. Non inserirle nei prompt o nei repository.

### 6. Prezzi e generazione

~~~sh
kinvid models list
kinvid models show muse-image-2
kinvid balance
~~~

Per impostazione predefinita i comandi di generazione restituiscono un preventivo. I file possono essere caricati prima del preventivo e le foto locali dei prodotti vengono salvate nella libreria privata dello studio. Usa solo file e lotti affidabili.

Verifica il totale e aggiungi `--yes --max-credits N` per ordinare. N limita i crediti per l’intera esecuzione. Per le persone nello studio, conferma i diritti d’immagine con `--consent`. Kinvid seleziona il fornitore in base a disponibilità, costo e latenza. I tempi in secondi sono indicativi.

Assegna a ogni ordine un identificatore univoco con `--key REQUEST_ID`. Dopo un’interruzione di rete, riutilizzalo solo per un ordine identico. Le attività dello studio possono entrare in coda separatamente. In caso di errore parziale, controlla `kinvid jobs` prima di riprovare. Le richieste POST a pagamento non vengono ripetute automaticamente.

~~~sh
kinvid image "Ritratto in studio di @Lena" --model muse-image-2 --variant 2K
kinvid video "Panoramica lenta" --image still.png --model muse-video-2 --duration 5
kinvid models list --type audio
kinvid audio "Ciao" --model MODEL_ID --voice VOICE_ID
kinvid 3d --image product.jpg --model img-3d-trellis
kinvid generate --model MODEL_ID --input video=clip.mp4 --input audio=voice.wav
kinvid compare "Foto editoriale di prodotto" --models muse-image-2,nano-banana-3 -o results
~~~

### 7. Lotti e risultati

Usa i tuoi URL, file e identificatori. Per automatizzare, usa `--json`. Salva questo elenco di richieste API come `batch.json`. Per assegnare file locali a ingressi con nome, usa ad esempio `"files": {"video":"clip.mp4"}`.

~~~json
[
  {
    "model": "muse-image-2",
    "prompt": "Vista laterale",
    "images": [
      "product.jpg"
    ]
  },
  {
    "model": "muse-video-2",
    "duration": 5,
    "prompt": "Allontana la fotocamera",
    "images": [
      "still.jpg"
    ]
  }
]
~~~

~~~sh
kinvid batch batch.json --variants 2 --output results
kinvid jobs
kinvid status JOB_ID
kinvid wait JOB_ID -o result.png
~~~

Le attività vengono eseguite in sequenza salvo con `--no-wait`. Controlla la coda con `kinvid jobs` e attendi il risultato con `kinvid wait JOB_ID`. Usa nomi univoci e, per più risultati, una cartella o nomi numerati. I formati originali restano invariati senza transcodifica.

I confronti completati includono una galleria HTML locale. Usa `--output results` per tenere insieme HTML e contenuti multimediali, poi apri il file HTML indicato.

### 8. Camerino virtuale

L’importazione richiede preventivo e limite separati. Scegli `--scope single` per un capo o `--scope set` per un completo. Attendi l’immagine principale del prodotto prima della prova. Puoi usare direttamente i link in cache.

~~~sh
kinvid personas
kinvid templates fitting --lang it
kinvid import https://shop.example/item --scope single
kinvid products PRODUCT_ID
~~~

Associa ogni `--product` in ordine a `--who A`, `--who B` o `--who AB`. `kinvid save` salva un modello privato. Ricaricalo con `--preset`.

~~~sh
kinvid fitting --person @Lena --product PRODUCT_ID --who A --scene "Estate a Parigi" --lang it
kinvid save Estate --job FITTING_JOB_ID
kinvid fitting --preset Estate
kinvid recreate FITTING_JOB_ID
~~~

### 9. Studio di marketing

`--brand` aggiunge il marchio al brief. In entrambi gli studi riutilizza `library:ID` dopo il primo caricamento per evitare duplicati. Passa campi come `shoot` o `wardrobe` con `--data studio.json`. Vedi le opzioni con `kinvid --help`.

Presentazione del prodotto · Solo prodotto (`--presentation product`) · Con modello o modella (`--presentation model`) · Automatica (`--presentation auto`). Scegli una persona o lascia che la crei l’IA.

~~~sh
kinvid templates marketing --lang it
kinvid marketing --product PRODUCT_ID --presentation product --lang it
kinvid marketing --product PRODUCT_ID --presentation model --person @Lena --lang it
kinvid marketing --brand Kinvid --product product.png --variants 10 --lang it
kinvid marketing --template TEMPLATE_ID --product PRODUCT_ID --lang it
kinvid guide codex --lang it
kinvid --help
~~~

### 10. Licenza

La CLI è distribuita con licenza Apache-2.0. I servizi Kinvid vengono fatturati separatamente.

## 日本語

**Node.js 22+** · macOS · Linux · Windows · [kinvid.app/cli](https://kinvid.app/cli?lang=ja)

### 1. 方法を1つ選択

#### A · npm で GitHub からインストール

どのフォルダーでも実行できます。npm アカウントは不要です。インストール済みの場合はバージョン確認から始めてください。

~~~sh
npm install -g https://github.com/Piotr-Wosinek/kinvid-cli/releases/download/v1.0.2/kinvid-1.0.2.tgz
~~~

バージョンを確認 · `1.0.2`

~~~sh
kinvid --version
~~~

#### B · [GitHub から ZIP をダウンロード](https://github.com/Piotr-Wosinek/kinvid-cli/archive/refs/tags/v1.0.2.zip)

ZIP を展開し、`kinvid.mjs` があるフォルダーでターミナルを開きます。すべてのコマンドをそこで実行してください。

バージョンを確認 · `1.0.2`

~~~sh
node kinvid.mjs --version
~~~

### 2. [APIキー](https://kinvid.app/app?tab=account&card=keys&lang=ja)

Kinvid にログインし、アカウント → APIキーを開きます。MacBook CLI などの名前を入力し、「キーを作成」をクリックします。キーは一度しか表示されないため、すぐにコピーしてください。

### 3. ターミナルでログイン

「`Kinvid API key (hidden)`」が表示されたらキーを貼り付けて Enter を押します。入力した文字は表示されません。キーはパソコンに保存されます。チャットで共有しないでください。

**A · GitHub / npm**

~~~sh
kinvid login
~~~

**B · ZIP**

~~~sh
node kinvid.mjs login
~~~

### 4. 残高とモデル一覧を確認

ログインに成功するとクレジット残高が表示されます。 (`balance_credits`)

**A · GitHub / npm**

~~~sh
kinvid balance
kinvid models list
~~~

**B · ZIP**

~~~sh
node kinvid.mjs balance
node kinvid.mjs models list
~~~

### 5. キーと ZIP 版の使い方

追加の実行用パッケージは不要です。ZIP 版では展開先でコマンドを実行し、`kinvid` を `node kinvid.mjs` に置き換えてください。

キーは `~/.kinvid/key` に平文で保存されます。POSIX では所有者のみアクセスできます。CI ではシークレット管理ツールから `KINVID_API_KEY` を設定します。`kinvid logout` はローカルファイルだけを削除します。漏えいしたキーは Kinvid で失効させてください。プロンプトやリポジトリには含めないでください。

### 6. 料金と生成

~~~sh
kinvid models list
kinvid models show muse-image-2
kinvid balance
~~~

生成コマンドは既定で見積もりを返します。見積もり前にファイルがアップロードされる場合があります。端末上の商品画像はスタジオの非公開ライブラリに保存されます。信頼できるファイルとバッチのみを使用してください。

合計を確認し、`--yes --max-credits N` を付けて注文します。N はコマンド全体のクレジット上限です。スタジオで人物を使う場合は肖像の使用権を確認し、`--consent` を指定します。Kinvid は空き状況、費用、応答時間に応じて提供元を選びます。秒単位の所要時間は目安です。

`--key REQUEST_ID` で注文ごとに固有の識別子を指定します。通信が切れた場合、同一の注文に限り再利用できます。スタジオの各処理は個別にキューに入ることがあります。一部が失敗した場合は再試行前に `kinvid jobs` を確認してください。有料の POST リクエストは自動再送されません。

~~~sh
kinvid image "@Lena のスタジオポートレート" --model muse-image-2 --variant 2K
kinvid video "ゆっくりとカメラを横に振る" --image still.png --model muse-video-2 --duration 5
kinvid models list --type audio
kinvid audio "こんにちは" --model MODEL_ID --voice VOICE_ID
kinvid 3d --image product.jpg --model img-3d-trellis
kinvid generate --model MODEL_ID --input video=clip.mp4 --input audio=voice.wav
kinvid compare "雑誌向けの商品写真" --models muse-image-2,nano-banana-3 -o results
~~~

### 7. 一括処理と結果

URL、ファイル名、ID は自分のものに置き換えます。自動化には `--json` を使います。次の API リクエストの配列を `batch.json` として保存します。名前付き入力にローカルファイルを指定する例は `"files": {"video":"clip.mp4"}` です。

~~~json
[
  {
    "model": "muse-image-2",
    "prompt": "横からの構図",
    "images": [
      "product.jpg"
    ]
  },
  {
    "model": "muse-video-2",
    "duration": 5,
    "prompt": "ズームアウト",
    "images": [
      "still.jpg"
    ]
  }
]
~~~

~~~sh
kinvid batch batch.json --variants 2 --output results
kinvid jobs
kinvid status JOB_ID
kinvid wait JOB_ID -o result.png
~~~

`--no-wait` を指定しない限り順番に処理されます。`kinvid jobs` でキューを確認し、`kinvid wait JOB_ID` で完了を待ちます。ファイル名は重複を避け、複数の結果にはフォルダーか連番を使います。結果は再エンコードせず元の形式で保存されます。

比較が完了するとローカル HTML ギャラリーが作成されます。`--output results` で HTML とメディアを同じフォルダーに保存し、表示された HTML ファイルを開きます。

### 8. バーチャル試着室

インポートには別途見積もりと上限の承認が必要です。単品は `--scope single`、セットは `--scope set` を選びます。商品画像ができてから試着してください。キャッシュ済みのリンクは直接指定できます。

~~~sh
kinvid personas
kinvid templates fitting --lang ja
kinvid import https://shop.example/item --scope single
kinvid products PRODUCT_ID
~~~

各 `--product` に順番に `--who A`、`--who B`、`--who AB` のいずれかを対応させます。`kinvid save` で非公開テンプレートを保存し、`--preset` で読み込みます。

~~~sh
kinvid fitting --person @Lena --product PRODUCT_ID --who A --scene "パリの夏" --lang ja
kinvid save 夏 --job FITTING_JOB_ID
kinvid fitting --preset 夏
kinvid recreate FITTING_JOB_ID
~~~

### 9. マーケティングスタジオ

`--brand` でブランド名を制作指示に追加します。両スタジオで初回アップロード後に `library:ID` を再利用すると重複を防げます。`shoot` や `wardrobe` などの追加項目は `--data studio.json` で渡します。`kinvid --help` でオプションを確認できます。

商品の見せ方 · 商品のみ (`--presentation product`) · モデルあり (`--presentation model`) · 自動 (`--presentation auto`). 人物を選ぶか、AI に作成を任せます。

~~~sh
kinvid templates marketing --lang ja
kinvid marketing --product PRODUCT_ID --presentation product --lang ja
kinvid marketing --product PRODUCT_ID --presentation model --person @Lena --lang ja
kinvid marketing --brand Kinvid --product product.png --variants 10 --lang ja
kinvid marketing --template TEMPLATE_ID --product PRODUCT_ID --lang ja
kinvid guide codex --lang ja
kinvid --help
~~~

### 10. ライセンス

CLI のライセンスは Apache-2.0 です。Kinvid のサービス利用料は別途請求されます。

## 한국어

**Node.js 22+** · macOS · Linux · Windows · [kinvid.app/cli](https://kinvid.app/cli?lang=ko)

### 1. 방법 하나를 선택하세요

#### A · npm으로 GitHub에서 설치

어느 폴더에서나 실행할 수 있습니다. npm 계정은 필요 없습니다. 이미 설치했다면 버전 확인부터 시작하세요.

~~~sh
npm install -g https://github.com/Piotr-Wosinek/kinvid-cli/releases/download/v1.0.2/kinvid-1.0.2.tgz
~~~

버전 확인 · `1.0.2`

~~~sh
kinvid --version
~~~

#### B · [GitHub에서 ZIP 다운로드](https://github.com/Piotr-Wosinek/kinvid-cli/archive/refs/tags/v1.0.2.zip)

ZIP 압축을 풀고 `kinvid.mjs` 파일이 있는 폴더에서 터미널을 여세요. 모든 명령은 이 폴더에서 실행하세요.

버전 확인 · `1.0.2`

~~~sh
node kinvid.mjs --version
~~~

### 2. [API 키](https://kinvid.app/app?tab=account&card=keys&lang=ko)

Kinvid에 로그인하고 계정 → API 키를 여세요. MacBook CLI 같은 이름을 입력하고 ‘키 만들기’를 클릭하세요. 키는 한 번만 표시되므로 바로 복사하세요.

### 3. 터미널에서 로그인

‘`Kinvid API key (hidden)`’이 표시되면 키를 붙여넣고 Enter를 누르세요. 입력한 문자는 보이지 않습니다. CLI는 컴퓨터에 키를 저장합니다. 채팅에서 공유하지 마세요.

**A · GitHub / npm**

~~~sh
kinvid login
~~~

**B · ZIP**

~~~sh
node kinvid.mjs login
~~~

### 4. 잔액 및 모델 목록 확인

로그인에 성공하면 크레딧 잔액이 표시됩니다. (`balance_credits`)

**A · GitHub / npm**

~~~sh
kinvid balance
kinvid models list
~~~

**B · ZIP**

~~~sh
node kinvid.mjs balance
node kinvid.mjs models list
~~~

### 5. 키와 ZIP 버전 사용법

추가 실행 패키지는 필요 없습니다. ZIP 버전은 압축을 푼 폴더에서 `kinvid` 대신 `node kinvid.mjs` 를 사용하세요.

키는 `~/.kinvid/key` 에 일반 텍스트로 저장됩니다. POSIX에서는 소유자만 접근할 수 있습니다. CI에서는 비밀 관리 도구로 `KINVID_API_KEY` 를 설정하세요. `kinvid logout` 은 로컬 파일만 삭제합니다. 노출된 키는 Kinvid에서 폐기하세요. 키를 프롬프트나 저장소에 넣지 마세요.

### 6. 요금 및 생성

~~~sh
kinvid models list
kinvid models show muse-image-2
kinvid balance
~~~

생성 명령은 기본적으로 견적을 반환합니다. 견적 전에 파일이 업로드될 수 있으며 로컬 제품 사진은 스튜디오의 비공개 라이브러리에 저장됩니다. 신뢰할 수 있는 파일과 일괄 작업만 사용하세요.

총액을 확인한 후 `--yes --max-credits N` 을 추가해 주문하세요. N은 한 번의 명령 전체에 적용되는 크레딧 한도입니다. 스튜디오에서 인물을 사용할 때는 초상 사용 권한을 확인하고 `--consent` 를 지정하세요. Kinvid는 가용성, 비용, 응답 시간에 따라 공급자를 선택합니다. 초 단위 소요 시간은 예상치입니다.

`--key REQUEST_ID` 로 주문마다 고유한 식별자를 지정하세요. 연결이 끊긴 뒤에는 동일한 주문에만 재사용하세요. 스튜디오 작업은 각각 대기열에 들어갈 수 있습니다. 일부 작업이 실패하면 재시도 전에 `kinvid jobs` 를 확인하세요. 유료 POST 요청은 자동으로 재시도하지 않습니다.

~~~sh
kinvid image "@Lena 스튜디오 인물 사진" --model muse-image-2 --variant 2K
kinvid video "천천히 카메라를 옆으로 이동" --image still.png --model muse-video-2 --duration 5
kinvid models list --type audio
kinvid audio "안녕하세요" --model MODEL_ID --voice VOICE_ID
kinvid 3d --image product.jpg --model img-3d-trellis
kinvid generate --model MODEL_ID --input video=clip.mp4 --input audio=voice.wav
kinvid compare "잡지용 제품 사진" --models muse-image-2,nano-banana-3 -o results
~~~

### 7. 일괄 처리 및 결과

URL, 파일 이름, ID는 실제 값으로 바꾸세요. 자동화에는 `--json` 을 사용하세요. 다음 API 요청 배열을 `batch.json` 으로 저장하세요. 이름이 지정된 입력에 로컬 파일을 연결하는 예는 `"files": {"video":"clip.mp4"}` 입니다.

~~~json
[
  {
    "model": "muse-image-2",
    "prompt": "측면 보기",
    "images": [
      "product.jpg"
    ]
  },
  {
    "model": "muse-video-2",
    "duration": 5,
    "prompt": "줌 아웃",
    "images": [
      "still.jpg"
    ]
  }
]
~~~

~~~sh
kinvid batch batch.json --variants 2 --output results
kinvid jobs
kinvid status JOB_ID
kinvid wait JOB_ID -o result.png
~~~

`--no-wait` 을 지정하지 않으면 순서대로 실행됩니다. `kinvid jobs` 로 대기열을 확인하고 `kinvid wait JOB_ID` 로 완료를 기다리세요. 파일 이름은 중복되지 않게 정하고 결과가 여러 개면 폴더나 일련번호를 사용하세요. 결과는 변환 없이 원래 형식으로 저장됩니다.

비교가 완료되면 로컬 HTML 갤러리가 생성됩니다. `--output results` 로 HTML과 미디어를 같은 폴더에 저장한 뒤 안내된 HTML 파일을 여세요.

### 8. 가상 피팅룸

가져오기는 별도 견적과 한도 승인이 필요합니다. 단품은 `--scope single`, 세트는 `--scope set` 을 선택하세요. 제품 대표 이미지가 준비되면 피팅을 시작하세요. 캐시된 링크는 직접 사용할 수 있습니다.

~~~sh
kinvid personas
kinvid templates fitting --lang ko
kinvid import https://shop.example/item --scope single
kinvid products PRODUCT_ID
~~~

각 `--product` 에 순서대로 `--who A`, `--who B` 또는 `--who AB` 를 지정하세요. `kinvid save` 로 비공개 템플릿을 저장하고 `--preset` 으로 불러오세요.

~~~sh
kinvid fitting --person @Lena --product PRODUCT_ID --who A --scene "파리의 여름" --lang ko
kinvid save 여름 --job FITTING_JOB_ID
kinvid fitting --preset 여름
kinvid recreate FITTING_JOB_ID
~~~

### 9. 마케팅 스튜디오

`--brand` 로 브랜드 이름을 제작 지시에 추가합니다. 두 스튜디오 모두 처음 업로드한 뒤 `library:ID` 를 재사용하면 중복을 방지할 수 있습니다. `shoot`, `wardrobe` 같은 추가 필드는 `--data studio.json` 로 전달하세요. `kinvid --help` 로 옵션을 확인하세요.

제품 연출 · 제품만 (`--presentation product`) · 모델과 함께 (`--presentation model`) · 자동 (`--presentation auto`). 인물을 선택하거나 AI가 생성하도록 하세요.

~~~sh
kinvid templates marketing --lang ko
kinvid marketing --product PRODUCT_ID --presentation product --lang ko
kinvid marketing --product PRODUCT_ID --presentation model --person @Lena --lang ko
kinvid marketing --brand Kinvid --product product.png --variants 10 --lang ko
kinvid marketing --template TEMPLATE_ID --product PRODUCT_ID --lang ko
kinvid guide codex --lang ko
kinvid --help
~~~

### 10. 라이선스

CLI는 Apache-2.0 라이선스를 따릅니다. Kinvid 서비스 이용료는 별도로 청구됩니다.
