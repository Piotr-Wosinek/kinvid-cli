# Kinvid CLI 1.0.1

Node.js 22+ on macOS, Windows or Linux. No runtime package dependencies.
Install from GitHub with `npm install -g https://github.com/Piotr-Wosinek/kinvid-cli/releases/download/v1.0.1/kinvid-1.0.1.tgz`. No npm account required. Alternatively download and extract the source ZIP, then run `node kinvid.mjs --help` in the extracted folder. Replace `kinvid` with `node kinvid.mjs` in the examples below for this method.
Run `kinvid login` in your own terminal. The token is stored as plain text in ~/.kinvid/key with owner-only permissions on POSIX. Use KINVID_API_KEY from a secret manager in CI. Logout deletes only the local file. Revoke compromised keys in Kinvid. Never paste secrets into prompts or version control.

## Prices and output

Run `kinvid models list`, `kinvid models show muse-image-2` and `kinvid balance`.
By default generation commands request a quote. They can still upload files and Studio product images are saved in your private library. Only pass trusted files and batches.
After checking the total, add `--yes --max-credits N`. N is the cap for this invocation in Kinvid credits. For a person in Studio confirm rights with --consent. Routing follows Kinvid's availability, cost and latency rules. Estimates are in seconds, not deadlines.
Use --key with a unique order identifier and reuse only for the exact same plan after a network interruption. Some Studio jobs may be queued separately. For partial failures inspect jobs before retrying. No automatic retries of paid POST requests.

    kinvid image "Studio portrait of @Lena" --model muse-image-2 --variant 2K
    kinvid video "Gentle pan" --image still.png --model muse-video-2 --duration 5
    kinvid models list --type audio
    kinvid audio "Hello" --model MODEL_ID --voice VOICE_ID
    kinvid 3d --image product.jpg --model img-3d-trellis
    kinvid generate --model MODEL_ID --input video=clip.mp4 --input audio=voice.wav
    kinvid compare "Editorial product photo" --models muse-image-2,nano-banana-3 -o results
    kinvid batch batch.json --variants 2 --output results
    kinvid status JOB_ID
    kinvid wait JOB_ID -o result.png

Use --json for automation. A batch is an array of API request objects, e.g.
`[{"model":"muse-image-2","prompt":"Side view","images":["product.jpg"]},{"model":"muse-video-2","duration":5,"prompt":"Zoom out","images":["still.jpg"]}]`.
Use "files" for local tool slots, e.g. {"video":"clip.mp4"}. Jobs run sequentially unless --no-wait is set. Use unique output names. Multiple results use a directory or numbered file names. Results are saved in their native formats. No transcoding.

## Studios

    kinvid personas
    kinvid templates fitting --lang en
    kinvid import https://shop.example/item --scope single
    kinvid products PRODUCT_ID
    kinvid fitting --person @Lena --product PRODUCT_ID --who A --scene "Summer in Paris"
    kinvid marketing --brand Kinvid --product product.png --variants 10
    kinvid templates marketing
    kinvid marketing --template TEMPLATE_ID --product PRODUCT_ID
    kinvid save Summer --job FITTING_JOB_ID
    kinvid fitting --preset Summer
    kinvid recreate FITTING_JOB_ID
    kinvid guide codex

Import is a separate quoted action. Choose single or set and approve its own maximum. Wait for the product cover before fitting. Cached links can be passed directly. For local Studio images use a library:ID after the initial upload to avoid copies. Brand names are part of the marketing brief. Use --data studio.json for additional Studio fields such as shoot or wardrobe. --who A, B or AB maps each repeated --product to the corresponding person in order. Save writes a private template. For no-wait or queued results use jobs and wait. Run kinvid --help for flags.

The CLI is licensed under Apache-2.0. Kinvid service usage is billed separately.

Completed comparison orders include a local HTML gallery. Open the reported .html file alongside its media. Use --output with a directory to keep the files together.
