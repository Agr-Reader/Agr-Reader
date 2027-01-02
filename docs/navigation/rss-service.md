---
title: "RSS Service Setup Guide"
description: "Step-by-step setup guides for FreshRSS, Miniflux, Tiny Tiny RSS, Feedly, Feedbin, Folo, The Old Reader, Bazqux, and Google Reader or Fever APIs."
---

# RSS Service Integration Guide

Agr Reader supports **11 active backends**: Local mode (no account), FreshRSS, Miniflux, Tiny Tiny RSS, Feedly, Feedbin, Folo, The Old Reader, Bazqux, Google Reader API, and Fever API. For a quick side-by-side matrix, see [Self-Hosted RSS Client & Sync Overview](/integrations/self-hosted).

## Local Mode (No Account Required)
Choose **Local** when adding an account to store all subscriptions and offline articles directly on your device—no cloud service required. Pair it with [OPML export or WebDAV backup](/navigation/webdav) to migrate across devices.

## Cloud RSS Services

### Feedly, Feedbin, Folo & Bazqux
Open **Add Account** in Agr Reader and select your service:
- **Feedly / Folo**: Sign in through the guided account authentication flow.
- **Feedbin / Bazqux**: Enter your account email/username and password (or app password if enabled on your account).

### [The Old Reader](https://theoldreader.com/)
Integrating The Old Reader is straightforward.
::: tip
- Host: `https://theoldreader.com/`
- Username: Your email address
- Password: Your account login password
:::

## Generic Protocols (Google Reader API & Fever API)
If you run another self-hosted RSS server (such as Wallabag-compatible feeds, CommaFeed, or custom services) that exposes a **Google Reader API** or **Fever API** endpoint, select the matching API option in Add Account and enter the server endpoint URL, username, and API password.

## [Fresh RSS](https://freshrss.org/)
> FreshRSS uses the Google Reader API for integration by default.

Go to Settings -> Account Management.
![FreshRSS Account Management](/images/freshrss1.png)

Enter the API password and click "Submit Update." Then, click the link below to navigate to the FreshRSS API endpoints page.

![FreshRSS Account Management](/images/freshrss2.png)

::: tip
- Host：The URL ending with greader.php found on the FreshRSS API endpoints page under "Google Reader compatible API."
- Username: Your account username
- Password: API Password.(**Note: This is not your account password**）
:::

## [Miniflux](https://miniflux.app/)
> Miniflux uses the Google Reader API for integration by default.

Go to Settings -> Integrations, then expand the Google Reader section.

![Miniflux Integration](/images/miniflux1.png)


Check "Enable Google Reader API" and set the Google Reader username and password.
::: tip
- Host：Google Reader API endpoint URL
- Username：Google Reader username
- Password：Google Reader password
:::
## [Tiny Tiny RSS](https://tt-rss.org/)
> Tiny Tiny RSS currently only supports the Fever API and requires enabling the corresponding plugin. The setup can be cumbersome, and Fever API functionality is limited, so it is not highly recommended.

1. Open the plugin list, search for "Fever," and enable the Fever plugin.
![Fever Plugins](/images/tinytinyrss2.png)

2. In Preferences, enable the API by checking "Allow external clients to access this account through the API."
![Enable API](/images/tinytinyrss1.png)

3. After installing the Fever plugin, go to Preferences -> Fever Emulation Settings, set up the Fever API password, and use the highlighted link as the domain (**remove ".local" from the URL**), e.g: https://ttrss.xxx/plugins/fever/.
![Fever Setting](/images/tinytinyrss3.png)

::: tip
- Host：Provided in Fever Emulation Settings, e.g: https://ttrss.xxx/plugins/fever/ (**remove ".local" from the URL**)
- Username：The username used to log in
- Password：The Fever API password set in Fever Emulation Settings
:::
