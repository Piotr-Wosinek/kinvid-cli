# Kinvid CLI · Cursor

次のルールを保存するファイル `.cursor/rules/kinvid.mdc`

ユーザー本人がチャット外で kinvid login を実行します。API キーを読み取ったり表示したりしないでください。

残高、モデル、設定を確認します。見積もり時も含め、非公開ファイルの送信前に許可を得てください。

    kinvid balance
    kinvid models list --json
    kinvid models show muse-image-2
    kinvid image "Summer collection" --model muse-image-2 -o hero.png --json
    kinvid compare "Summer collection" --models muse-image-2,nano-banana-3 -o results
    kinvid templates fitting --lang ja

total_credits、予想時間、出力先を提示します。承認後にのみ --yes --max-credits N を追加し、N に全体の上限を指定します。--consent の前に肖像の使用許可を確認してください。

切断時は履歴から結果を取得し、重複注文しないでください。

    kinvid jobs
    kinvid wait JOB_ID

商品の見せ方 · 商品のみ (`--presentation product`) · モデルあり (`--presentation model`) · 自動 (`--presentation auto`). 人物を選ぶか、AI に作成を任せます。
