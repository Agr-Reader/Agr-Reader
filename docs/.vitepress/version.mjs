// 发版信息单一数据源。每次发版只改这里。
// 消费方：
//   - docs/.vitepress/theme/components/HomeHeroActions.vue（ZH 首页 APK 下载按钮）
//   - version.js（发版辅助脚本，stdout JSON）
// 注意：docs/public/resources/version.json 是应用内更新端点，仍需手动保持同步。
export const versionName = '2.0.4'

export const versionCode = 102000004

export const changelog = `- 新增 AI 设置中的模型自动获取、输入联想过滤与下拉选择功能，配置模型更便捷。
- 优化 Pro 会员页面的移动端排版，精简顶部账号状态栏并将权益按类别分组展示，浏览更清晰。
- 修复在 Pro 页面滑动触底时回弹动画卡住的问题。
- 修复网络不佳的订阅源超时导致后续订阅源同步被阻塞的问题。
- 修复 Feedly 等来源的订阅源与文章标题出现原始编码字符的问题。`

export const apkFileKey = `Agr_Reader_${versionName}.apk`

export const apkUrl = `https://resource.agrreader.com/f/d/VNFj/${apkFileKey}`