// 发版信息单一数据源。每次发版只改这里。
// 消费方：
//   - docs/.vitepress/theme/components/HomeHeroActions.vue（ZH 首页 APK 下载按钮）
//   - version.js（发版辅助脚本，stdout JSON）
// 注意：docs/public/resources/version.json 是应用内更新端点，仍需手动保持同步。
export const versionName = '2.0.7'

export const versionCode = 102000007

export const changelog = `- 全新分段式添加订阅页，支持在线/本地 OPML 分组预览导入与 Pro RSSHub 节点加速
- 重构桌面小组件，打开文章返回后保持原有列表位置，已读内容就地弱化显示
- 升级标记已读按钮为上滑弧形菜单，新增按时间批量清理与同步焦点面板开关
- 将“本次同步焦点”调整为顶栏图标入口与可收起的底部面板。
- 修复“未读”页面顶部缺失返回/回到首页按钮的问题。`

export const apkFileKey = `Agr_Reader_${versionName}.apk`

export const apkUrl = `https://resource.agrreader.com/f/d/2aUl/${apkFileKey}`