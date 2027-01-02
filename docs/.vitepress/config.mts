import { defineConfig } from 'vitepress'
import { versionName } from './version.mjs'

const HOSTNAME = 'https://agrreader.com'
const OG_IMAGE_EN = `${HOSTNAME}/og-cover.png`
const OG_IMAGE_ZH = `${HOSTNAME}/og-cover-zh.png`
const OG_ALT_EN = 'Agr Reader - Cross-platform AI RSS reader for Android, iOS, macOS, Windows, and Linux'
const OG_ALT_ZH = 'Agr Reader - 跨平台 AI RSS 阅读器（Android、iOS、macOS、Windows、Linux）'
const GOOGLE_PLAY_URL = 'https://play.google.com/store/apps/details?id=com.lowae.agrreader'
const APP_STORE_URL = 'https://apps.apple.com/app/agr-reader/id6760940767'
const MS_STORE_URL = 'https://apps.microsoft.com/detail/9NLQHVGWG5D2'
const GITHUB_URL = 'https://github.com/Agr-Reader/Agr-Reader'

const SAME_AS_LINKS = [
  GOOGLE_PLAY_URL,
  APP_STORE_URL,
  MS_STORE_URL,
  GITHUB_URL,
  'https://mastodon.social/@Lowae',
  'https://bsky.app/profile/lowae.bsky.social',
  'https://www.producthunt.com/products/agr-reader'
]

const ZH_ONLY_PATHS = new Set(['navigation/wechat'])
const EN_ONLY_PATHS = new Set([
  'features/ai-rss',
  'features/bilingual-tts',
  'download',
  'integrations/self-hosted',
  'alternatives/feedly',
  'alternatives/inoreader'
])

function getCanonicalPaths(relativePath: string) {
  const isZh = relativePath.startsWith('zh/')
  const isIndex = relativePath === 'index.md' || relativePath.endsWith('/index.md')
  const withoutLocale = relativePath.replace(/^zh\//, '')

  let suffix = ''
  if (isIndex) {
    const dir = withoutLocale.replace(/(^|\/)index\.md$/, '')
    suffix = dir ? `/${dir}/` : '/'
  } else {
    suffix = `/${withoutLocale.replace(/\.md$/, '')}`
  }

  const normalizedKey = withoutLocale.replace(/\.md$/, '')
  const enPath = suffix
  const zhPath = `/zh${suffix}`
  const currentPath = isZh ? zhPath : enPath
  const isZhOnly = isZh && ZH_ONLY_PATHS.has(normalizedKey)
  const isEnOnly = !isZh && EN_ONLY_PATHS.has(normalizedKey)

  return { isZh, isIndex, normalizedKey, enPath, zhPath, currentPath, isZhOnly, isEnOnly }
}

function buildHomeGraph(isZh: boolean) {
  const homeUrl = isZh ? `${HOSTNAME}/zh/` : `${HOSTNAME}/`
  const contactUrl = isZh ? `${HOSTNAME}/zh/contact/` : `${HOSTNAME}/contact/`

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${HOSTNAME}/#website`,
        name: 'Agr Reader',
        url: homeUrl,
        inLanguage: isZh ? 'zh-CN' : 'en',
        publisher: { '@id': `${HOSTNAME}/#author` }
      },
      {
        '@type': 'Person',
        '@id': `${HOSTNAME}/#author`,
        name: 'Lowae',
        url: 'https://github.com/Lowae',
        sameAs: [
          'https://github.com/Lowae',
          'https://mastodon.social/@Lowae',
          'https://bsky.app/profile/lowae.bsky.social'
        ]
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${HOSTNAME}/#app`,
        name: 'Agr Reader',
        url: homeUrl,
        inLanguage: isZh ? 'zh-CN' : 'en',
        softwareVersion: versionName,
        operatingSystem: 'Android, iOS, macOS, Windows, Linux',
        applicationCategory: 'NewsApplication',
        isAccessibleForFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'USD',
          description: isZh
            ? '免费下载使用，提供可选 Pro 会员/买断内购权益'
            : 'Free to download with optional Pro in-app purchases'
        },
        description: isZh
          ? '跨平台 AI 驱动的 RSS 阅读器，支持 Android、iOS、macOS、Windows 与 Linux，提供 AI 摘要、同步焦点、双语沉浸翻译、TTS 朗读、全文离线阅读、WebDAV 与自建 RSSHub。'
          : 'Cross-platform AI-powered RSS reader for Android, iOS, macOS, Windows, and Linux featuring AI summaries, Sync Highlights, custom prompts, bilingual translation, TTS read aloud, full-text offline reading, WebDAV backup, and RSSHub.',
        featureList: isZh
          ? [
              'AI 文章摘要、同步焦点、未读摘要、AI 周报与自定义 Prompt（用户自配 API Key）',
              '标题翻译与沉浸式双语对照阅读',
              '全局悬浮 TTS 朗读播放器',
              '全文解析与离线阅读',
              '11 个同步与本地源：本地模式、Feedly、Feedbin、Folo、The Old Reader、Bazqux、FreshRSS、Miniflux、Tiny Tiny RSS、Google Reader API 与 Fever API',
              'OPML 分组预览导入、WebDAV 备份恢复与自建 RSSHub 支持',
              'Android、iOS、macOS、Windows 与 Linux 跨平台体验（无广告，支持买断选项）'
            ]
          : [
              'AI article summaries, Sync Highlights, unread digests, weekly reports, and custom prompts (bring your own API key)',
              'Title translation and immersive bilingual article view',
              'Global floating text-to-speech (TTS) read-aloud player',
              'Full-text extraction and offline reading',
              '11 active backends: Local mode, Feedly, Feedbin, Folo, The Old Reader, Bazqux, FreshRSS, Miniflux, Tiny Tiny RSS, Google Reader API, and Fever API',
              'OPML group preview import, WebDAV backup and restore, and self-hosted RSSHub support',
              'Cross-platform apps for Android, iOS, macOS, Windows, and Linux (no ads, optional lifetime Pro)'
            ],
        image: isZh ? OG_IMAGE_ZH : OG_IMAGE_EN,
        screenshot: [
          `${HOSTNAME}/screenshots/gallery-iphone.webp`,
          `${HOSTNAME}/screenshots/gallery-android.webp`,
          `${HOSTNAME}/screenshots/gallery-ipad.webp`,
          `${HOSTNAME}/screenshots/gallery-macos.webp`
        ],
        downloadUrl: GOOGLE_PLAY_URL,
        installUrl: [GOOGLE_PLAY_URL, APP_STORE_URL, MS_STORE_URL],
        sameAs: SAME_AS_LINKS,
        author: { '@id': `${HOSTNAME}/#author` },
        email: 'support@agrreader.com',
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          email: 'support@agrreader.com',
          url: contactUrl
        }
      }
    ]
  }
}

function buildBreadcrumbSchema(isZh: boolean, currentPath: string, title: string) {
  const homeUrl = isZh ? `${HOSTNAME}/zh/` : `${HOSTNAME}/`
  const items: Array<{ '@type': string; position: number; name: string; item: string }> = [
    {
      '@type': 'ListItem',
      position: 1,
      name: isZh ? '主页' : 'Home',
      item: homeUrl
    }
  ]

  const clean = currentPath.replace(/^\/zh/, '').replace(/^\/|\/$/g, '')
  const segments = clean ? clean.split('/') : []

  if (segments.length >= 2) {
    const section = segments[0]
    const sectionLabels: Record<string, { en: string; zh: string; hasIndex: boolean }> = {
      articles: { en: 'Articles', zh: '文章', hasIndex: true },
      navigation: { en: 'Navigation', zh: '导航', hasIndex: true },
      features: { en: 'Features', zh: '功能', hasIndex: false },
      integrations: { en: 'Integrations', zh: '集成', hasIndex: false },
      alternatives: { en: 'Alternatives', zh: '对比与替代', hasIndex: false }
    }
    const label = sectionLabels[section]
    if (label && label.hasIndex) {
      items.push({
        '@type': 'ListItem',
        position: 2,
        name: isZh ? label.zh : label.en,
        item: isZh ? `${HOSTNAME}/zh/${section}/` : `${HOSTNAME}/${section}/`
      })
    }
  }

  items.push({
    '@type': 'ListItem',
    position: items.length + 1,
    name: title,
    item: `${HOSTNAME}${currentPath}`
  })

  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items
  }
}

// https://vitepress.dev/reference/site-config
export default defineConfig({
  cleanUrls: true,
  lastUpdated: true,
  head: [
    ['link', { rel: 'icon', href: '/logo.png' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: 'Agr Reader Changelog (EN)', href: '/rss/changelog.xml' }],
    ['link', { rel: 'alternate', type: 'application/rss+xml', title: 'Agr Reader Changelog (ZH)', href: '/rss/changelog-zh.xml' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: 'Agr Reader' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }]
  ],
  transformHead({ pageData }) {
    if (pageData.isNotFound || pageData.relativePath === '404.md') {
      return [['meta', { name: 'robots', content: 'noindex' }]]
    }

    const { isZh, enPath, zhPath, currentPath, isZhOnly, isEnOnly, normalizedKey } = getCanonicalPaths(pageData.relativePath)
    const currentCanonical = `${HOSTNAME}${currentPath}`
    const isHome = pageData.relativePath === 'index.md' || pageData.relativePath === 'zh/index.md'

    const resolvedTitle = pageData.frontmatter?.title || pageData.title || 'Agr Reader'
    const ogTitle = isHome
      ? resolvedTitle
      : resolvedTitle.includes('Agr Reader')
        ? resolvedTitle
        : `${resolvedTitle} | Agr Reader`
    const resolvedDescription =
      pageData.frontmatter?.description ||
      pageData.description ||
      (isZh
        ? 'Agr Reader 是一款跨平台 AI RSS 阅读器，支持 AI 摘要、双语对照翻译、TTS 朗读、全文离线阅读、WebDAV 与自建 RSSHub。'
        : 'Agr Reader is a cross-platform AI RSS reader for Android, iOS, macOS, Windows, and Linux with summaries, bilingual translation, TTS, and offline reading.')

    const ogImage = isZh ? OG_IMAGE_ZH : OG_IMAGE_EN
    const ogAlt = isZh ? OG_ALT_ZH : OG_ALT_EN

    const head: Array<[string, Record<string, string>]> = [
      ['link', { rel: 'canonical', href: currentCanonical }],
      ['meta', { property: 'og:url', content: currentCanonical }],
      ['meta', { property: 'og:locale', content: isZh ? 'zh_CN' : 'en_US' }],
      ['meta', { property: 'og:title', content: ogTitle }],
      ['meta', { property: 'og:description', content: resolvedDescription }],
      ['meta', { property: 'og:image', content: ogImage }],
      ['meta', { property: 'og:image:type', content: 'image/png' }],
      ['meta', { property: 'og:image:width', content: '1200' }],
      ['meta', { property: 'og:image:height', content: '630' }],
      ['meta', { property: 'og:image:alt', content: ogAlt }],
      ['meta', { name: 'twitter:title', content: ogTitle }],
      ['meta', { name: 'twitter:description', content: resolvedDescription }],
      ['meta', { name: 'twitter:image', content: ogImage }],
      ['meta', { name: 'twitter:image:alt', content: ogAlt }]
    ]

    if (!isZhOnly && !isEnOnly) {
      head.push(
        ['link', { rel: 'alternate', hreflang: 'en', href: `${HOSTNAME}${enPath}` }],
        ['link', { rel: 'alternate', hreflang: 'zh', href: `${HOSTNAME}${zhPath}` }],
        ['link', { rel: 'alternate', hreflang: 'x-default', href: `${HOSTNAME}${enPath}` }],
        ['meta', { property: 'og:locale:alternate', content: isZh ? 'en_US' : 'zh_CN' }]
      )
    }

    if (isHome) {
      head.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify(buildHomeGraph(isZh))
      ])
    } else {
      head.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify(buildBreadcrumbSchema(isZh, currentPath, resolvedTitle))
      ])

      const isArticlePage = normalizedKey.startsWith('articles/') && normalizedKey !== 'articles/index'
      if (isArticlePage) {
        const lastModIso = pageData.lastUpdated ? new Date(pageData.lastUpdated).toISOString() : undefined
        const datePublished = pageData.frontmatter?.datePublished || '2026-01-15'
        const dateModified = pageData.frontmatter?.dateModified || lastModIso?.slice(0, 10) || '2027-01-02'
        head.push([
          'script',
          { type: 'application/ld+json' },
          JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: resolvedTitle,
            description: resolvedDescription,
            inLanguage: isZh ? 'zh-CN' : 'en',
            mainEntityOfPage: currentCanonical,
            datePublished,
            dateModified,
            image: isZh ? OG_IMAGE_ZH : OG_IMAGE_EN,
            author: {
              '@type': 'Person',
              name: 'Lowae',
              url: 'https://github.com/Lowae'
            },
            publisher: {
              '@type': 'Person',
              name: 'Lowae',
              url: HOSTNAME
            }
          })
        ])
      }
      const faqItems = pageData.frontmatter?.faq
      if (Array.isArray(faqItems) && faqItems.length > 0) {
        head.push([
          'script',
          { type: 'application/ld+json' },
          JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqItems.map((item: { q: string; a: string }) => ({
              '@type': 'Question',
              name: item.q,
              acceptedAnswer: {
                '@type': 'Answer',
                text: item.a
              }
            }))
          })
        ])
      }
    }

    return head
  },
  locales: {
    root: {
      label: 'English',
      lang: 'en',
      title: 'Agr Reader',
      titleTemplate: ':title | Agr Reader',
      description:
        'Agr Reader is a cross-platform AI RSS reader for Android, iOS, macOS, Windows, and Linux with summaries, bilingual translation, TTS, and offline reading.',
      themeConfig: {
        // https://vitepress.dev/reference/default-theme-config
        logo: '/logo.png',
        nav: [
          { text: 'Home', link: '/' },
          {
            text: 'Features',
            items: [
              { text: 'AI RSS Reader', link: '/features/ai-rss' },
              { text: 'Bilingual & TTS', link: '/features/bilingual-tts' },
              { text: 'Self-Hosted & Sync', link: '/integrations/self-hosted' }
            ]
          },
          {
            text: 'Compare',
            items: [
              { text: 'vs Feedly', link: '/alternatives/feedly' },
              { text: 'vs Inoreader', link: '/alternatives/inoreader' }
            ]
          },
          { text: 'Download', link: '/download' },
          { text: 'Guides', link: '/navigation/' },
          { text: 'Articles', link: '/articles/' },
          { text: 'Changelog', link: '/changelog/' }
        ],

        sidebar: {
          '/navigation/': [
            {
              text: 'Catalog',
              items: [
                { text: 'User Guide', link: '/navigation/how-to-use' },
                { text: 'RSS Service Integration Guide', link: '/navigation/rss-service' },
                { text: 'RSS Feed Settings', link: '/navigation/feed-info' },
                { text: 'Backup Settings', link: '/navigation/webdav' }
              ]
            }
          ],
          '/features/': [
            {
              text: 'Product',
              items: [
                { text: 'AI RSS Reader', link: '/features/ai-rss' },
                { text: 'Bilingual & TTS', link: '/features/bilingual-tts' },
                { text: 'Self-Hosted & Sync', link: '/integrations/self-hosted' },
                { text: 'Download All Platforms', link: '/download' }
              ]
            }
          ],
          '/integrations/': [
            {
              text: 'Ecosystem',
              items: [
                { text: '11 Active Backends & Sync', link: '/integrations/self-hosted' },
                { text: 'RSS Service Setup Guide', link: '/navigation/rss-service' },
                { text: 'OPML & WebDAV Backup', link: '/navigation/webdav' }
              ]
            }
          ],
          '/alternatives/': [
            {
              text: 'Comparisons',
              items: [
                { text: 'Agr Reader vs Feedly', link: '/alternatives/feedly' },
                { text: 'Agr Reader vs Inoreader', link: '/alternatives/inoreader' },
                { text: 'Download All Platforms', link: '/download' }
              ]
            }
          ],
          '/articles/': [
            {
              text: 'Articles',
              items: [
                { text: 'Why Choose Agr Reader', link: '/articles/why-agr-reader' },
                { text: 'Agr Reader AI Prompt Pack', link: '/articles/ai-prompt' }
              ]
            }
          ]
        },
        socialLinks: [
          { icon: 'github', link: GITHUB_URL },
          { icon: 'mastodon', link: 'https://mastodon.social/@Lowae' },
          {
            icon: {
              svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M407.8 294.7c-3.3-.4-6.7-.8-10-1.3 3.4 .4 6.7 .9 10 1.3zM288 227.1C261.9 176.4 190.9 81.9 124.9 35.3 61.6-9.4 37.5-1.7 21.6 5.5 3.3 13.8 0 41.9 0 58.4S9.1 194 15 213.9c19.5 65.7 89.1 87.9 153.2 80.7 3.3-.5 6.6-.9 10-1.4-3.3 .5-6.6 1-10 1.4-93.9 14-177.3 48.2-67.9 169.9 120.3 124.6 164.8-26.7 187.7-103.4 22.9 76.7 49.2 222.5 185.6 103.4 102.4-103.4 28.1-156-65.8-169.9-3.3-.4-6.7-.8-10-1.3 3.4 .4 6.7 .9 10 1.3 64.1 7.1 133.6-15.1 153.2-80.7 5.9-19.9 15-138.9 15-155.5s-3.3-44.7-21.6-52.9c-15.8-7.1-40-14.9-103.2 29.8-66.1 46.6-137.1 141.1-163.2 191.8z"/></svg>'
            },
            link: 'https://bsky.app/profile/lowae.bsky.social'
          }
        ],
        footer: {
          message: '<a href="/download">Download</a> · <a href="/features/ai-rss">AI RSS</a> · <a href="/integrations/self-hosted">Sync</a> · <a href="/contact/">Contact</a> · <a href="/privacy/">Privacy</a><br>Made with ❤️ by Lowae.',
          copyright: 'Copyright © 2024-present Lowae'
        },
        lastUpdated: {
          text: 'Last updated',
          formatOptions: { dateStyle: 'medium' }
        },
        search: {
          provider: 'local'
        }
      }
    },
    zh: {
      label: '简体中文',
      lang: 'zh-CN',
      link: '/zh/',
      title: 'Agr Reader',
      titleTemplate: ':title | Agr Reader',
      description:
        'Agr Reader 是一款跨平台 AI RSS 阅读器，支持 Android、iOS、macOS、Windows 与 Linux，提供 AI 摘要、双语对照翻译、TTS 朗读、离线阅读与自建 RSSHub。',
      themeConfig: {
        // https://vitepress.dev/reference/default-theme-config
        logo: '/logo.png',
        nav: [
          { text: '主页', link: '/zh/' },
          { text: '文章', link: '/zh/articles/' },
          { text: '导航', link: '/zh/navigation/' },
          { text: '更新日志', link: '/zh/changelog/' },
          { text: '隐私政策', link: '/zh/privacy/' },
          { text: '联系我们', link: '/zh/contact/' }
        ],

        sidebar: {
          '/zh/navigation/': [
            {
              text: '目录',
              items: [
                { text: '使用教程', link: '/zh/navigation/how-to-use' },
                { text: 'RSS服务接入教程', link: '/zh/navigation/rss-service' },
                { text: '订阅源设置', link: '/zh/navigation/feed-info' },
                { text: '备份设置', link: '/zh/navigation/webdav' },
                { text: '微信公众号RSS', link: '/zh/navigation/wechat' },
                { text: '为什么选择Agr Reader', link: '/zh/articles/why-agr-reader' }
              ]
            }
          ],
          '/zh/articles/': [
            {
              text: '文章',
              items: [
                { text: '为什么选择Agr Reader', link: '/zh/articles/why-agr-reader' },
                { text: 'Agr Reader AI Prompt 套装', link: '/zh/articles/ai-prompt' }
              ]
            }
          ]
        },
        socialLinks: [
          { icon: 'github', link: GITHUB_URL },
          { icon: 'mastodon', link: 'https://mastodon.social/@Lowae' },
          {
            icon: {
              svg: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512"><!--!Font Awesome Free v7.2.0 by @fontawesome - https://fontawesome.com License - https://fontawesome.com/license/free Copyright 2026 Fonticons, Inc.--><path d="M407.8 294.7c-3.3-.4-6.7-.8-10-1.3 3.4 .4 6.7 .9 10 1.3zM288 227.1C261.9 176.4 190.9 81.9 124.9 35.3 61.6-9.4 37.5-1.7 21.6 5.5 3.3 13.8 0 41.9 0 58.4S9.1 194 15 213.9c19.5 65.7 89.1 87.9 153.2 80.7 3.3-.5 6.6-.9 10-1.4-3.3 .5-6.6 1-10 1.4-93.9 14-177.3 48.2-67.9 169.9 120.3 124.6 164.8-26.7 187.7-103.4 22.9 76.7 49.2 222.5 185.6 103.4 102.4-103.4 28.1-156-65.8-169.9-3.3-.4-6.7-.8-10-1.3 3.4 .4 6.7 .9 10 1.3 64.1 7.1 133.6-15.1 153.2-80.7 5.9-19.9 15-138.9 15-155.5s-3.3-44.7-21.6-52.9c-15.8-7.1-40-14.9-103.2 29.8-66.1 46.6-137.1 141.1-163.2 191.8z"/></svg>'
            },
            link: 'https://bsky.app/profile/lowae.bsky.social'
          }
        ],
        footer: {
          message: '<a href="/zh/contact/">联系我们</a> · <a href="/zh/privacy/">隐私政策</a><br>Made with ❤️ by Lowae.',
          copyright: 'Copyright © 2024-present Lowae'
        },
        lastUpdated: {
          text: '最后更新于',
          formatOptions: { dateStyle: 'medium' }
        },
        search: {
          provider: 'local'
        }
      }
    }
  },
  sitemap: {
    hostname: HOSTNAME,
    transformItems(items) {
      return items.map((item) => {
        if (!item.links || item.links.length < 2) {
          return item
        }
        const enLink = item.links.find((l) => l.lang === 'en')
        const normalizedLinks = item.links.map((l) => ({
          lang: l.lang.startsWith('zh') ? 'zh' : l.lang,
          url: l.url
        }))
        const hasXDefault = normalizedLinks.some((l) => l.lang === 'x-default')
        if (!hasXDefault && enLink) {
          normalizedLinks.push({ lang: 'x-default', url: enLink.url })
        }
        return { ...item, links: normalizedLinks }
      })
    }
  }
})
