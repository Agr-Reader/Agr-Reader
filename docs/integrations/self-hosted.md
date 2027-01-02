---
title: "FreshRSS, Miniflux & Self-Hosted RSS Client"
description: "Connect FreshRSS, Miniflux, Tiny Tiny RSS, Feedly, Feedbin, Folo, Google Reader/Fever APIs, or local mode with OPML preview and WebDAV backup."
datePublished: "2027-01-02"
dateModified: "2027-01-02"
faq:
  - q: "How many RSS sync backends does Agr Reader support?"
    a: "Agr Reader currently supports 11 active backends: Local mode (no account), Feedly, Feedbin, Folo, The Old Reader, Bazqux, FreshRSS, Miniflux, Tiny Tiny RSS, Google Reader API, and Fever API."
  - q: "Does Agr Reader work with self-hosted FreshRSS and Miniflux?"
    a: "Yes. Both FreshRSS and Miniflux connect via the Google Reader compatible API endpoint so your folders, subscriptions, and read/unread states stay in sync across devices."
  - q: "Can I use Agr Reader completely offline with no sync server?"
    a: "Yes. Local mode requires no account and stores your subscriptions and extracted articles on-device, with optional OPML export and WebDAV cloud backup."
  - q: "What is OPML import preview in Agr Reader?"
    a: "Before importing an online or local OPML file, Agr Reader previews your feed groups and lets you selectively choose only the feeds you want instead of dumping duplicates."
---

# Self-Hosted RSS Client & 11 Supported Sync Backends

*By Lowae · Updated 2027-01-02*

**Agr Reader is a modern cross-platform client for FreshRSS, Miniflux, Tiny Tiny RSS, and leading cloud RSS services across Android, iOS, macOS, Windows, and Linux.** It pairs 11 active sync backends—including no-account local mode—with BYO-key AI summaries, bilingual translation, background TTS, OPML group preview, and WebDAV backup.

## Full Compatibility Matrix (11 Active Backends)

| Backend | Category | Connection Method | Setup Guide |
| --- | --- | --- | --- |
| **Local Mode** | On-device | No account required | [User Guide](/navigation/how-to-use) |
| **FreshRSS** | Self-hosted | Google Reader API (`greader.php`) | [FreshRSS Setup](/navigation/rss-service#fresh-rss) |
| **Miniflux** | Self-hosted | Google Reader API | [Miniflux Setup](/navigation/rss-service#miniflux) |
| **Tiny Tiny RSS** | Self-hosted | Fever API plugin | [TT-RSS Setup](/navigation/rss-service#tiny-tiny-rss) |
| **Feedly** | Cloud | OAuth account sign-in | In-app Add Account |
| **Feedbin** | Cloud | Account credentials | In-app Add Account |
| **Folo** | Cloud | Account sign-in | In-app Add Account |
| **The Old Reader** | Cloud | Email & password | [The Old Reader Setup](/navigation/rss-service#the-old-reader) |
| **Bazqux** | Cloud | Account credentials | In-app Add Account |
| **Google Reader API** | Open Protocol | Custom compatible endpoint | In-app Add Account |
| **Fever API** | Open Protocol | Custom compatible endpoint | In-app Add Account |

*Plus: **no vendor lock-in**—export/import OPML anytime and back up local subscriptions to any WebDAV server.*

## Built for Power Users & Self-Hosters

- **Segmented Add Feed flow**: Switch cleanly between URL/keyword search, `rsshub://` routing, and online or local OPML import.
- **OPML group preview**: Inspect folders and pick only the feeds you actually want before importing.
- **Self-hosted RSSHub integration**: Native `rsshub://` protocol support with Agr Reader's self-hosted RSSHub instance (in-app subscriptions) and optional Pro routing acceleration.
- **WebDAV backup & restore**: Back up local configurations to Nextcloud, Koofr, Jianguoyun, or any standard WebDAV endpoint. See the [OPML & WebDAV Backup Guide](/navigation/webdav).
- **Zero tracking SDKs**: Your self-hosted URL, credentials, and API keys are stored encrypted on-device.

## Why Pair Self-Hosted RSS with Agr Reader?

Self-hosted servers like FreshRSS and Miniflux excel at fast, reliable feed polling and ownership—while Agr Reader upgrades the reading experience on every screen with [AI summaries & custom prompts](/features/ai-rss), [immersive bilingual translation](/features/bilingual-tts), background TTS, and adaptive dual-pane layouts on tablets and desktops.

## Frequently Asked Questions

### How many RSS sync backends does Agr Reader support?
Agr Reader currently supports 11 active backends: Local mode (no account), Feedly, Feedbin, Folo, The Old Reader, Bazqux, FreshRSS, Miniflux, Tiny Tiny RSS, Google Reader API, and Fever API.

### Does Agr Reader work with self-hosted FreshRSS and Miniflux?
Yes. Both FreshRSS and Miniflux connect via the Google Reader compatible API endpoint so your folders, subscriptions, and read/unread states stay in sync across devices.

### Can I use Agr Reader completely offline with no sync server?
Yes. Local mode requires no account and stores your subscriptions and extracted articles on-device, with optional OPML export and WebDAV cloud backup.

### What is OPML import preview in Agr Reader?
Before importing an online or local OPML file, Agr Reader previews your feed groups and lets you selectively choose only the feeds you want instead of dumping duplicates.

## Get Started

- [Download Agr Reader for Mobile & Desktop](/download)
- [Step-by-Step RSS Service Setup Guide](/navigation/rss-service)
- [Compare Agr Reader vs Feedly](/alternatives/feedly) · [vs Inoreader](/alternatives/inoreader)
