// 联系页（EN/ZH）文案与数据的单一数据源。
// 与 data/home.ts 保持一致，避免两份 contact/index.md 文案漂移。

export interface ContactLink {
  label: string
  href: string
  external?: boolean
}

export interface ContactData {
  title: string
  subtitle: string
  emailLabel: string
  email: string
  sendButtonText: string
  copyButtonText: string
  copyAriaLabel: string
  copiedText: string
  copyFailedText: string
  otherLabel: string
  otherLinks: ContactLink[]
  officialNotice: string
}

export const CONTACT_EMAIL = 'support@agrreader.com'
export const CONTACT_URL = 'https://agrreader.com/contact'

export const contactData: Record<'root' | 'zh', ContactData> = {
  root: {
    title: 'Contact Us',
    subtitle:
      'If you have any questions regarding the use of Agr Reader, please contact us directly via email.',
    emailLabel: 'Email',
    email: CONTACT_EMAIL,
    sendButtonText: 'Send Email',
    copyButtonText: 'Copy',
    copyAriaLabel: 'Copy contact email address',
    copiedText: 'Copied',
    copyFailedText: 'Copy failed',
    otherLabel: 'More:',
    otherLinks: [
      {
        label: 'GitHub Issues',
        href: 'https://github.com/Agr-Reader/Agr-Reader/issues',
        external: true
      },
      {
        label: 'Privacy Policy',
        href: '/privacy'
      }
    ],
    officialNotice:''
  },
  zh: {
    title: '联系我们',
    subtitle:
      '如有关于 Agr Reader 的使用问题，请直接通过邮箱联系。',
    emailLabel: '联系邮箱',
    email: CONTACT_EMAIL,
    sendButtonText: '发送邮件',
    copyButtonText: '复制',
    copyAriaLabel: '复制联系邮箱',
    copiedText: '已复制',
    copyFailedText: '复制失败',
    otherLabel: '其他：',
    otherLinks: [
      {
        label: 'GitHub Issues',
        href: 'https://github.com/Agr-Reader/Agr-Reader/issues',
        external: true
      },
      {
        label: '隐私政策',
        href: '/zh/privacy'
      }
    ],
    officialNotice: ''
  }
}
