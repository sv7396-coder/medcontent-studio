# MedContent Studio · 0.1.0

A small, offline-first browser tool for clinicians and medical educators who prepare short educational videos. Russian-language prototype.

## Quick start / Запуск

Open `index.html` in a recent browser (Chrome, Firefox, Safari). No account, server, dependencies or API keys are needed. All application processing is local. Source links open external sites only when clicked.

Откройте `index.html` в браузере. Создайте проект, заполните тему и речевые блоки, добавьте источники и отметьте проверенные пункты. Скачайте проект JSON и откройте его позже через «Открыть проект». Для субтитров укажите длительность каждого блока и скачайте SRT: синхронизацию с реальной аудиозаписью выполняют вручную.

## Features
- Topic, platform, publication date, audience and takeaway.
- Timed script blocks, total duration, approximate words per minute, TXT and SRT exports.
- Claim-to-source notes and HTTPS/DOI validation (not evidence verification).
- Local video metadata: dimensions, duration, approximate 9:16 check.
- Manual editorial and clinical checklist, JSON project export/import.

## Boundaries
This is an editorial aid, not a medical device, diagnostic tool, generative AI, evidence checker, full video editor or automatic transcription service. It does not publish to social media. It does not assess audio quality, codecs or content. Review all medical statements independently. Do not enter patient identifiers or confidential material. JSON exports contain the entered content in plain text. The tool does not store data automatically.

## Tests
Run `node tests/core.test.cjs` with Node.js. The test harness checks script timing, word counting, subtitle timestamps, source validation and project normalization.

## Development
The first version uses plain HTML, CSS and JavaScript. No build step. Suggested next steps: accessible editing of subtitle timing against video, optional English interface, local non-medical example projects, and feedback from actual users.

## Before publishing
The project is a private working prototype. Confirm the repository owner, a suitable open-source license, and rights to the code before public release. No claims of existing public users, adoption or open-source maintainer status should be made until verified. Do not include real patient data, credentials, private prompts, or commercial content. The open-source funding application is separate.
