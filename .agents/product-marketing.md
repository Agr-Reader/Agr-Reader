# Product Marketing Context

**Document version:** v3
**Last updated:** 2027-01-02

## Product Overview
**One-liner:** Cross-platform AI RSS reader with summaries, bilingual translation, TTS read aloud, and offline full text across Android, iOS, macOS, Windows, and Linux.
**What it does:** Agr Reader gathers blogs, newsletters, news feeds, and RSSHub routes into a calm, chronological Material You inbox. Readers can extract full text offline, listen via a global floating TTS player, translate foreign feeds side by side, and run summaries, Sync Highlights, digests, weekly reports, and custom prompts using their own AI API key.
**Product category:** AI RSS Reader / Feed Reader / News Aggregator
**Product type:** Cross-platform consumer & prosumer app (Kotlin Multiplatform / Compose Multiplatform)
**Business model:** Freemium — free to download and use for everyday RSS reading, with optional Pro in-app purchases on supported stores (no public `/pricing` page on the website for now).

## Target Audience
**Primary market:** Global English organic search and AI search (GEO) users funneling to Google Play, App Store, and Microsoft Store; Chinese (`/zh/`) as secondary support.
**Primary use case:** Escaping noisy algorithmic feeds and finishing long-form or foreign-language reading faster with AI and TTS.
**Jobs to be done:**
- Consolidate scattered blogs, news, and websites into one chronological, ad-free reading inbox
- Read full articles offline or listen on commutes using background TTS
- Translate foreign-language sources seamlessly with bilingual views
- Distill long feeds into key takeaways using bring-your-own-key AI prompts and Sync Highlights
- Sync seamlessly across phones, tablets, and desktops with existing cloud or self-hosted RSS services

## Problems & Pain Points
**Core problem:** Information overload across algorithmic social feeds, truncated RSS snippets, language barriers, and fragmented apps across mobile and desktop.
**Why alternatives fall short:**
- Legacy cloud readers gate key features behind heavy subscriptions and lack flexible BYO-key AI workflows
- Many minimalist readers skip Android, Windows, or Linux, or omit TTS and bilingual immersive views
- Self-hosted clients rarely pair modern Material You design with AI digests and built-in RSSHub acceleration

## Competitive Landscape
**Direct:** Feedly, Inoreader, Folo, FeedFlow, SmartRSS, Capy Reader, NetNewsWire, Unread, Newsify
**Secondary:** Read-it-later apps, algorithmic news aggregators
**Indirect:** Browser bookmarks, social feeds, manual copy-pasting into ChatGPT

## Differentiation
**Key differentiators:**
- **Bring-your-own-key AI workflows**: Summaries, Sync Highlights, unread digests, weekly reports, explanations, and custom prompts (OpenAI, Claude, Gemini, DeepSeek, etc.)
- **Bilingual + TTS combo**: Bilingual titles, immersive side-by-side translation, and global floating TTS player
- **True 5-platform reach**: Android, iOS, macOS, Windows, and Linux with adaptive tablet/foldable dual-pane UI and widgets
- **Privacy & zero bloat**: Local-first mode, zero third-party analytics/tracking SDKs, direct device-to-provider AI requests
- **11 verified active backends**: Local mode, Feedly, Feedbin, Folo, The Old Reader, Bazqux, FreshRSS, Miniflux, Tiny Tiny RSS, Google Reader API, Fever API *(Inoreader account sync is not built in — use OPML migration)*; plus OPML group preview, WebDAV backup, and self-hosted RSSHub

## Brand Voice
**Tone:** Calm, clear, modern, honest, non-hype
**Style:** Direct, practical, feature-backed; highlight real capabilities without unverified marketing claims
**Personality:** Minimalist, thoughtful, cross-platform, privacy-respecting
**Latest visual & copy source of truth:** `D:\Projects\AgrReaderKMP\store-assets` — **Editorial Journal** style + **07b · Terracotta Dot** icon (`#EDE9DE` cotton paper, `#214030` deep pine ink, `#57826B` sage leaf, `#B9633D` terracotta). Note from `store-assets/config.js`: avoid Material 3 copy on iOS, highlight `No Ads` / `BYO Key` / `Optional Lifetime`, and verify active backend list (11 active backends) before claiming unlinked services.

## Proof Points
**Verified store baseline (2027-01-02 via ASO Beast, US):**
- Google Play: 4.18★ / 109 ratings; ranking `#4` for `ai rss` and `ai rss feed`, `#9` for `material you rss`, `#11` for `ai rss reader`
- App Store: live on iOS & macOS (`id6760940767`)
- Active release cadence: v2.0.7 (2026-12-24)

## Goals
**Business goal:** Grow global English organic search visibility and AI search citations/recommendations driving installs across Google Play, App Store, and Microsoft Store.
**Conversion action:** Store downloads (Google Play / App Store / Microsoft Store / GitHub Releases; China direct APK on `/zh/`).
**Core landing page matrix (live as of 2027-01-02):**
1. `/features/ai-rss`
2. `/features/bilingual-tts`
3. `/download`
4. `/integrations/self-hosted`
5. `/alternatives/feedly`
6. `/alternatives/inoreader`

## Changelog
*Newest first. One line per revision: what changed and why.*
- v3 (2027-01-02) — Corrected active backend count to 11 verified backends (removed unlinked Inoreader sync claim) and marked all 6 EN landing pages live.
- v2 (2027-01-02) — Adopted `D:\Projects\AgrReaderKMP\store-assets` (Editorial Journal + 07b-terracotta) as the latest visual and copy source of truth.
- v1 (2027-01-02) — Initial context captured from SEO/GEO/ASO review and confirmed product decisions.
