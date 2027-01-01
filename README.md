# MedContent Studio · 0.2.0

A small, offline-first browser tool for clinicians and medical educators who prepare short educational videos. Russian-language early-stage project.

## Quick start / Запуск

Open `index.html` in a recent browser (Chrome, Firefox, Safari). No account, server, dependencies or API keys are needed. All application processing is local. Source links open external sites only when clicked.

Откройте `index.html` в браузере. Создайте проект, заполните тему и речевые блоки, добавьте источники и отметьте проверенные пункты. Скачайте проект JSON и откройте его позже через «Открыть проект». Для субтитров укажите длительность каждого блока и скачайте SRT: синхронизацию с реальной аудиозаписью выполняют вручную.

## Features
- Topic, platform, publication date, audience and takeaway.
- Timed script blocks, total duration, approximate words per minute, TXT, SRT and WebVTT exports.
- Claim-to-source notes and HTTPS/DOI validation (not evidence verification).
- Local video metadata: dimensions, duration, approximate 9:16 check, local playback and cue preview.
- Manual editorial and clinical checklist, JSON project export/import and a demo project.

## Boundaries
This is an editorial aid, not a medical device, diagnostic tool, generative AI, evidence checker, full video editor or automatic transcription service. It does not publish to social media. It does not assess audio quality, codecs or content. Review all medical statements independently. Do not enter patient identifiers or confidential material. JSON exports contain the entered content in plain text. The tool does not store data automatically.

## Tests
Run `npm test` with Node.js for the core tests. For the browser smoke test, run `npm install`, `npx playwright install chromium`, then `npm run test:browser`. Browser tests use a generated, non-personal WebM fixture.

## Development
The project uses plain HTML, CSS and JavaScript. No build step. Suggested next steps: optional English interface, improved subtitle editing and feedback from actual users. See CONTRIBUTING.md.

## License

MIT. See LICENSE. The license covers this software and its accompanying documentation, not private clinical or commercial materials or third-party assets. This is an early independent project; no medical certification or affiliation with OpenAI is claimed.
