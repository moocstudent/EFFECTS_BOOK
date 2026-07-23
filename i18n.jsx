/* =========================================================
   i18n — Chinese / English switching
   ---------------------------------------------------------
   UI            : dictionary of interface strings { key: {zh, en} }
   LangContext   : current language ("zh" | "en")
   useLangState(): App-level state hook (persists to localStorage)
   useLang()     : read current language inside any component
   useT()        : returns t(key) -> localized UI string
   pick(lang,obj): localize a content object { zh, en } (or a plain string)
   ========================================================= */

const LANG_KEY = "fx_book_lang";

const LangContext = React.createContext("zh");

function useLangState() {
  const [lang, setLangRaw] = React.useState(() => {
    try { return localStorage.getItem(LANG_KEY) || "zh"; } catch (e) { return "zh"; }
  });
  React.useEffect(() => {
    document.documentElement.lang = lang === "zh" ? "zh-Hans" : "en";
    document.documentElement.setAttribute("data-lang", lang);
  }, [lang]);
  const setLang = (l) => {
    try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
    setLangRaw(l);
  };
  const toggle = () => setLang(lang === "zh" ? "en" : "zh");
  return [lang, setLang, toggle];
}

function useLang() { return React.useContext(LangContext); }

function useT() {
  const lang = React.useContext(LangContext);
  return (key) => {
    const e = UI[key];
    if (e === undefined) return key;
    if (typeof e === "object") return e[lang] !== undefined ? e[lang] : e.zh;
    return e;
  };
}

// Localize a { zh, en } object; a bare string is returned as-is.
function pick(lang, obj) {
  if (obj == null) return "";
  if (typeof obj === "string") return obj;
  return obj[lang] !== undefined ? obj[lang] : (obj.zh !== undefined ? obj.zh : obj.en);
}
// The "other" language for a content object (used for the sub-title lines).
function other(lang, obj) { return pick(lang === "zh" ? "en" : "zh", obj); }

// "{n} 章" -> fmt("{n} 章", {n: 3})
function fmt(str, map) {
  return String(str).replace(/\{(\w+)\}/g, (_, k) => (map[k] !== undefined ? map[k] : `{${k}}`));
}

const UI = {
  /* nav */
  nav_home:    { zh: "首页", en: "Home" },
  nav_about:   { zh: "关于", en: "About" },
  nav_modules: { zh: "模块", en: "Modules" },
  lang_title:  { zh: "切换语言", en: "Switch language" },
  theme_title: { zh: "切换主题", en: "Toggle theme" },

  /* hero */
  hero_badge:  { zh: "开源 · 中英双语 · 网页特效自学", en: "Open · bilingual · self-taught web effects" },
  hero_l1:     { zh: "先看到效果,", en: "First see the effect," },
  hero_l2a:    { zh: "再讲清", en: "then nail the" },
  hero_l2b:    { zh: "解释。", en: "explanation." },
  hero_sub:    {
    zh: "一站式网页特效自学地图:从 transition 与 transform,到 @keyframes 与缓动函数,再到滤镜、混合模式、滚动触发、鼠标交互与 Canvas 粒子。每一章都是同一个套路——先玩「可交互的效果」,拖动参数亲眼看变化;再读「解释」,弄懂浏览器到底做了什么、代码为什么这样写。共 {M} 个模块、{C} 章。",
    en: "A single self-study map for web effects: from transition and transform, through @keyframes and easing functions, to filters, blend modes, scroll triggers, pointer interaction and canvas particles. Every chapter follows the same drill — first play with a live effect, dragging parameters to watch it change; then read the explanation of what the browser actually does and why the code is written that way. {M} modules, {C} chapters.",
  },
  cta_start:   { zh: "从第一章开始 →", en: "Start chapter 1 →" },
  cta_howto:   { zh: "如何使用", en: "How it works" },
  cta_roadmap: { zh: "查看路线图", en: "See the roadmap" },

  meta_modules:  { zh: "模块", en: "Modules" },
  meta_chapters: { zh: "章", en: "Chapters" },
  meta_demos:    { zh: "交互演示", en: "Live demos" },
  meta_hours:    { zh: "小时", en: "Hours" },

  your_progress: { zh: "你的进度", en: "Your progress" },
  synced:        { zh: "本地保存 · 无需登录", en: "Saved locally · no login" },

  /* sections */
  sec01:       { zh: "学习路线图", en: "Learning roadmap" },
  sec01_aside: { zh: "从一次 hover 过渡到 Canvas 粒子", en: "From one hover transition to canvas particles" },
  sec02:       { zh: "四大模块", en: "Four modules" },
  sec02_aside: { zh: "点击进入任意模块", en: "Click any module to enter" },
  sec03:       { zh: "学习方法", en: "The method" },
  sec03_aside: { zh: "先效果,再解释,后重写", en: "Effect, then explanation, then rebuild" },

  rm_notstarted: { zh: "未开始", en: "Not started" },
  rm_done:       { zh: "已完成", en: "Done" },

  hours_unit:    { zh: "小时", en: "h" },
  modules_count: { zh: "章", en: "chapters" },
  done_word:     { zh: "完成", en: "done" },
  enter_word:    { zh: "进入 →", en: "Enter →" },

  phil1_zh: { zh: "先玩效果", en: "Play the effect" },
  phil1_b:  {
    zh: "每一章开头就是一个可交互的真实特效:拖动时长、缓动、模糊半径、粒子数量,立刻看到画面怎么变。特效不是背出来的,是「手感」出来的。",
    en: "Every chapter opens with a real, interactive effect: drag the duration, easing, blur radius or particle count and watch the result change instantly. You don't memorize effects — you develop a feel for them.",
  },
  phil2_zh: { zh: "再读解释", en: "Read the explanation" },
  phil2_b:  {
    zh: "效果背后是原理:浏览器如何插值、合成器为什么只喜欢 transform 与 opacity、缓动函数在数学上是什么。「解释」部分把每一行代码的动机讲清楚。",
    en: "Behind the effect sits the principle: how the browser interpolates, why the compositor only loves transform and opacity, what an easing function is mathematically. The explanation section motivates every line of code.",
  },
  phil3_zh: { zh: "最后重写", en: "Rebuild it yourself" },
  phil3_b:  {
    zh: "每章的演示都会生成对应的 CSS/JS 代码,练习会要求你脱离本站、从空白文件把效果重写一遍——能重写,才算真的懂。",
    en: "Each demo generates its matching CSS/JS. The exercises then ask you to rebuild the effect from a blank file, away from this site — if you can rebuild it, you truly understand it.",
  },

  footer_tag:  { zh: "self-taught effects · 特效自学 · 2026", en: "self-taught effects · 2026" },
  footer_sync: { zh: "进度本地保存", en: "progress saved locally" },

  /* module page */
  bc_home:    { zh: "首页", en: "Home" },
  bc_modules: { zh: "模块", en: "Modules" },
  module_word:{ zh: "模块", en: "Module" },
  of_word:    { zh: "共", en: "of" },
  m_meta_chapters: { zh: "章数", en: "Chapters" },
  m_meta_hours:    { zh: "预计小时", en: "Est. hours" },
  m_meta_level:    { zh: "难度", en: "Level" },
  m_meta_progress: { zh: "进度", en: "Progress" },
  chapter_list: { zh: "本模块章节", en: "Chapters in this module" },
  click_enter:  { zh: "点击任意章节进入", en: "Click a chapter to enter" },
  no_prereq:    { zh: "无先修", en: "No prereq" },
  prereq_n:     { zh: "{n} 项先修", en: "{n} prereq" },
  not_found_m:  { zh: "未找到该模块。", en: "Module not found." },

  diff_1: { zh: "入门", en: "Intro" },
  diff_2: { zh: "进阶", en: "Core" },
  diff_3: { zh: "挑战", en: "Advanced" },

  /* chapter page */
  ch_sec_intro:   { zh: "本章导读", en: "Overview" },
  ch_sec_obj:     { zh: "学习目标", en: "Objectives" },
  ch_sec_outline: { zh: "内容大纲", en: "Outline" },
  ch_sec_viz:     { zh: "效果 · 可交互演示", en: "The effect · live demo" },
  ch_sec_notes:   { zh: "解释 · 核心讲义", en: "The explanation · core notes" },
  viz_hint:     { zh: "拖动参数,亲眼看效果如何变化;下方同步生成对应代码。", en: "Drag the parameters and watch the effect respond; the matching code is generated below." },
  key_badge:    { zh: "重点", en: "Key" },
  loading_notes:{ zh: "正在加载讲义……", en: "Loading notes…" },
  notes_soon:   { zh: "本章深度讲义正在编写中。以上目标与大纲即为本章脉络,先把上面的演示玩透。", en: "The deep-dive notes for this chapter are being written. Use the objectives and outline above as your map — and play with the demo first." },
  back_to:      { zh: "返回", en: "Back to" },
  est_word:     { zh: "预计", en: "Est." },
  level_word:   { zh: "难度", en: "Level" },
  props_word:   { zh: "涉及特性", en: "Features" },
  mark_done_btn:{ zh: "标记为已完成", en: "Mark as complete" },
  marked_done:  { zh: "已完成", en: "Completed" },
  not_found_c:  { zh: "未找到该章节。", en: "Chapter not found." },

  /* about */
  about_kicker: { zh: "关于本站", en: "About" },
  about_q:      { zh: "为什么造这个站?", en: "Why this site?" },
  about_sub:    { zh: "把特效讲成「效果 + 解释」,而不只是可复制的代码片段。", en: "Teach effects as effect + explanation, not just copy-paste snippets." },
  about_h1: { zh: "这是什么", en: "What this is" },
  about_p1: {
    zh: "一个面向自学者的网页特效教程,共 {M} 个模块、{C} 章。从最基础的 transition 过渡,到 transform 变换、关键帧动画与缓动函数,再到滤镜混合、滚动与鼠标驱动的交互特效,最后落到 Canvas 粒子系统。",
    en: "A self-study course in web effects — {M} modules and {C} chapters. It builds from the humble transition, through transforms, keyframe animation and easing functions, to filters and blend modes, scroll- and pointer-driven effects, and finally a canvas particle system.",
  },
  about_p1b: { zh: "全部内容中英双语,支持浅色/深色主题,进度保存在你自己的浏览器里,无需注册。", en: "Everything is bilingual (Chinese/English), supports light and dark themes, and keeps your progress in your own browser — no signup." },
  about_h2: { zh: "「效果与解释」是什么意思", en: "What 'effect & explanation' means" },
  about_p2: {
    zh: "网上的特效教程大多只给一段可复制的代码——好看,但学不会。本站每章都拆成两半:「效果」是一个可交互的演示,你拖动参数就能看到画面怎么变;「解释」讲清浏览器在背后做了什么:插值、合成、重排与重绘、时间函数的数学。看得见的效果 + 讲得清的解释,才构成理解。",
    en: "Most effect tutorials online hand you a snippet to copy — pretty, but unlearnable. Every chapter here splits in two: the effect is an interactive demo where dragging parameters shows you how the result changes; the explanation covers what the browser does underneath — interpolation, compositing, reflow vs. repaint, the math of timing functions. A visible effect plus a clear explanation is what understanding is made of.",
  },
  about_h3: { zh: "只用平台自带的能力", en: "Platform features only" },
  about_p3: {
    zh: "全站演示不依赖任何动画库:只用 CSS transition/animation、Web 标准 API(IntersectionObserver、requestAnimationFrame)与原生 Canvas。学会平台本身,再看 GSAP、Framer Motion 这类库就只是「更顺手的封装」。",
    en: "No animation library anywhere: only CSS transitions/animations, standard web APIs (IntersectionObserver, requestAnimationFrame) and raw canvas. Learn the platform itself, and libraries like GSAP or Framer Motion become mere conveniences.",
  },
  about_h4: { zh: "如何使用", en: "How to use it" },
  about_p4: {
    zh: "按路线图从上到下学:先在模块一、二打好过渡、变换与关键帧的地基,再进入视觉效果与 JS 驱动的交互。每章先玩演示,再读讲义,最后做练习把效果从零重写。读完一章就点「标记为已完成」,进度保存在本地。",
    en: "Follow the roadmap top to bottom: lay the transition/transform/keyframe foundations in modules one and two, then move into visual effects and JS-driven interaction. In each chapter, play the demo, read the notes, then rebuild the effect from scratch in the exercises. Mark a chapter complete when done — progress is stored locally.",
  },
};

window.LangContext = LangContext;
window.useLangState = useLangState;
window.useLang = useLang;
window.useT = useT;
window.pick = pick;
window.other = other;
window.fmt = fmt;
window.UI = UI;
