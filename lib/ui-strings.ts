// The words the site's own code writes, in every language the site serves.
//
// Page copy lives in content/*.json. Everything else a visitor reads comes
// from here: a tool's labels, buttons, placeholders, progress and result
// states, error messages and their fixes, aria-labels, the header's and the
// footer's own words. A component never writes a sentence inline.
//
// How a page uses it: the page (a server component) knows its language
// (the resolved locale's code, or siteConfig.language) and passes
// `uiStringsFor(language)` to its "use client" tool as a prop; the tool
// renders `t.someKey`. This module imports nothing, so a client component
// that does import it ships only these strings, never lib/site-config.json.
// A new language is then a data change: add its entry below and its pages
// under /{code}/, and no component changes.

/** Every string the site's code uses, in the primary language. */
const primary = {
  // Chrome
  skipToContent: "跳到正文",
  brandLabel: "How To Update Roblox On Macbook 看下这个站 值不值得做",
  menuLabel: "菜单",
  footerGuideGroup: "指南",
  footerTrustGroup: "信任与法律",
  footerCopyright: "© {year} {name}",

  // Symptom-path finder (home tool)
  toolRegionLabel: "按症状找更新路径",
  toolFieldLabel: "你现在遇到哪种情况",
  toolFieldPlaceholder: "选一个症状，路径就地出现",
  toolRunLabel: "查找对应路径",
  toolWorkingLabel: "正在查找…",
  toolRequiredHint: "先在上方选一个症状，再点「查找对应路径」。",
  toolHint: "三条路径按顺序试，核对日期 {date}",
  toolResultTitle: "对应的修复路径",
  toolDurationLabel: "通常耗时",
  toolWhenLabel: "适用症状",
  toolSourcePrefix: "来源",
  toolSourceLinkText: "Roblox 官方帮助文档",
  toolCheckedPrefix: "核对于",
  toolOption1Label: "第一次遇到卡住的更新",
  toolOption2Label: "进度条挂住，或提示一直不消失",
  toolOption3Label: "同一条提示熬过了两次重启",
  toolNoMatch: "没有匹配的路径。先从第一条开始：启动并让它自动更新。",
  toolDataError: "路径数据暂时读不出来，直接去手动更新页照步骤重装。",

  // Home aside (来源与核对)
  asideSourceHeading: "来源与核对",
  asideCheckedLine: "最近核对 {date}",
  asideLinkText: "重装完整步骤在手动更新页",

  // Home closing band
  closingTitle: "还有没覆盖到的情况？",
  closingLine: "对照三条路径仍未解决时，把你的 macOS 版本和现象写给我们，核对后更新对应页面。",
  closingBackLabel: "回到上面的症状选择，查找对应路径",
  closingFeedbackLabel: "步骤失效？反馈给我们",
  faqHeading: "常见问题",

  // Contact form
  formRegionLabel: "联系表单",
  formEmailLabel: "你的邮箱（用于回复）",
  formEmailPlaceholder: "you@example.com",
  formMessageLabel: "留言内容",
  formMessagePlaceholder: "写清哪一页哪一步、macOS 版本、屏幕上出现了什么……",
  formSubmit: "发送留言",
  formSubmitting: "正在发送…",
  formStatusSent: "留言已保存，谢谢！核对后会更新对应页面。",
  formStatusInvalid: "请先填写邮箱和留言内容。",
  formStatusError: "发送失败，请稍后再试一次。",
  backToFormLabel: "回到留言表单",
} satisfies Record<string, string>;

export type UiStringKey = keyof typeof primary;
export type UiStrings = Record<UiStringKey, string>;

/** Each secondary language, keyed by its locale code ("es", "pt"). Written
 * for that market, not translated word for word: its examples, units and
 * genres are the ones its visitors know. A key left out shows the primary
 * text, which QA reports on that locale's pages. */
const translations: Record<string, Partial<UiStrings>> = {
};

/** The strings of one language, the primary text filling any key it lacks. */
export function uiStringsFor(language: string): UiStrings {
  const code = (language || "").trim().toLowerCase();
  const own = translations[code] ?? translations[code.split("-")[0]] ?? {};
  return { ...primary, ...own } as UiStrings;
}

/** Fill "{name}" slots: formatMessage(t.toolHint, { date: "2026-12-21" }). */
export function formatMessage(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (slot, name: string) => (name in values ? String(values[name]) : slot));
}

/** A number as this language writes it (1,234.5 or 1.234,5). */
export function formatNumber(value: number, language: string, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat(language || "en", options).format(value);
}

/** A price in its own currency, as this language writes it (R$ 29,90, 9,99 €). */
export function formatPrice(amount: number, currency: string, language: string): string {
  return new Intl.NumberFormat(language || "en", { style: "currency", currency }).format(amount);
}
