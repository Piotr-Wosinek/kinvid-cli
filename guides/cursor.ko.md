# Kinvid CLI · Cursor

규칙을 저장할 파일 `.cursor/rules/kinvid.mdc`

사용자가 채팅 밖에서 kinvid login 을 직접 실행합니다. API 키를 읽거나 표시하지 마세요.

잔액과 모델 옵션을 확인하세요. 견적 단계에서도 개인 파일을 전송하기 전에 허락을 받으세요.

    kinvid balance
    kinvid models list --json
    kinvid models show muse-image-2
    kinvid image "Summer collection" --model muse-image-2 -o hero.png --json
    kinvid compare "Summer collection" --models muse-image-2,nano-banana-3 -o results
    kinvid templates fitting --lang ko

total_credits, 예상 시간과 저장 경로를 안내하세요. 승인 후에만 전체 한도로 --yes --max-credits N 을 추가하세요. --consent 전에 초상권 사용 동의를 확인하세요.

연결이 끊기면 다시 주문하지 말고 기록에서 결과를 받으세요.

    kinvid jobs
    kinvid wait JOB_ID

제품 연출 · 제품만 (`--presentation product`) · 모델과 함께 (`--presentation model`) · 자동 (`--presentation auto`). 인물을 선택하거나 AI가 생성하도록 하세요.
