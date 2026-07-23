/* =========================================================
   Curriculum data — 4 modules / 12 chapters
   ---------------------------------------------------------
   Metadata only (bilingual). The teaching content ("解释")
   for each chapter lives in content/<id>.<lang>.md and is
   fetched on demand by the chapter page. `viz` names an
   interactive effect demo ("效果") from viz.jsx. `props`
   lists the CSS/JS features the chapter leans on.
   ========================================================= */

const MODULES = [
  {
    id: "x1", code: "X1", accent: "primary", level: 1,
    zh: "过渡与变换", en: "Transitions & Transforms",
    tagline: { zh: "一切网页动效的最小单元:从 A 状态平滑到 B 状态。", en: "The atom of all web motion: gliding smoothly from state A to state B." },
    description: {
      zh: "transition 让属性变化不再瞬间跳变,transform 提供平移、旋转、缩放这些「便宜」的几何变化,再加上 perspective 进入 3D。这一模块是后面所有特效的语法地基——也是「为什么有的动画丝滑、有的卡顿」的第一课。",
      en: "transition stops property changes from snapping, transform supplies the cheap geometric moves — translate, rotate, scale — and perspective lifts them into 3D. This module is the grammar for every effect that follows, and your first lesson in why some animations glide while others stutter.",
    },
  },
  {
    id: "x2", code: "X2", accent: "primary", level: 2,
    zh: "关键帧动画", en: "Keyframe Animation",
    tagline: { zh: "不等用户动手,让元素自己演。", en: "Motion that runs itself — no user action required." },
    description: {
      zh: "@keyframes 把动画写成「时间轴上的若干快照」,浏览器负责补间。本模块讲 animation 八个子属性的分工、缓动函数 cubic-bezier 的数学直觉,以及用 animation-delay 编排多元素交错动画的节奏感。",
      en: "@keyframes describes an animation as snapshots on a timeline and lets the browser tween between them. This module covers the division of labor among animation's sub-properties, the mathematical intuition of cubic-bezier easing, and choreographing multi-element stagger with animation-delay.",
    },
  },
  {
    id: "x3", code: "X3", accent: "primary", level: 2,
    zh: "视觉与图层效果", en: "Visual & Layer Effects",
    tagline: { zh: "不改变几何,只改变「看起来的质感」。", en: "Change nothing geometric — change how it feels to the eye." },
    description: {
      zh: "光影、模糊、混合与渐变:box-shadow 与 backdrop-filter 造出景深与玻璃拟态,filter 与 mix-blend-mode 借来了图像编辑器的图层能力,background-clip: text 让渐变流进文字。这些效果几乎不动布局,却决定了页面的高级感。",
      en: "Light, blur, blending and gradients: box-shadow and backdrop-filter create depth and glassmorphism, filter and mix-blend-mode borrow the layer tricks of an image editor, and background-clip: text pours gradients into type. None of it moves layout — all of it decides whether a page feels premium.",
    },
  },
  {
    id: "x4", code: "X4", accent: "accent", level: 3,
    zh: "JS 驱动的特效", en: "JS-driven Effects",
    tagline: { zh: "把滚动、鼠标与时间,接成特效的输入信号。", en: "Wire scroll, pointer and time in as the effect's input signals." },
    description: {
      zh: "CSS 只能响应有限的状态,真正的交互特效需要 JS 提供信号:IntersectionObserver 侦测元素入场,鼠标坐标驱动 3D 倾斜与聚光灯,requestAnimationFrame 驱动 Canvas 粒子系统逐帧运动。本模块的关键词是「信号 → 映射 → 渲染」。",
      en: "CSS reacts to only a handful of states; real interactive effects need JS to supply the signal: IntersectionObserver detects elements entering the viewport, pointer coordinates drive 3D tilt and spotlights, and requestAnimationFrame steps a canvas particle system frame by frame. The keywords of this module: signal → mapping → render.",
    },
  },
];

const CHAPTERS = [
  /* ============ X1 过渡与变换 ============ */
  {
    id: "fx1", code: "TT1", moduleId: "x1", difficulty: 1, hours: 3, prereq: [], viz: "transitionLab",
    props: ["transition", "transition-timing-function", ":hover"],
    title: { zh: "transition:第一束特效", en: "transition: Your First Effect" },
    summary: {
      zh: "hover 变色为什么会「跳」?加一行 transition 就平滑了——理解浏览器如何在两个状态之间插值。",
      en: "Why does a hover color-change snap? One line of transition makes it glide — understand how the browser interpolates between two states.",
    },
    objectives: [
      { zh: "写出 transition 的四段简写并知道每段含义", en: "Write the four-part transition shorthand and know each part" },
      { zh: "理解「可插值属性」:哪些属性能过渡、哪些不能", en: "Understand interpolable properties: what can and cannot transition" },
      { zh: "区分 duration 与 delay,并用 delay 做出先后节奏", en: "Tell duration from delay, and sequence with delay" },
      { zh: "知道 transition 只需写在基础状态上的原因", en: "Know why transition belongs on the base state" },
    ],
    outline: [
      { zh: "状态跳变 vs 平滑插值:浏览器补间了什么", en: "Snapping vs. interpolation: what the browser tweens" },
      { zh: "transition: property duration timing-function delay", en: "transition: property duration timing-function delay" },
      { zh: "多属性过渡与 transition-property 列表", en: "Multiple properties and the transition-property list" },
      { zh: "常见坑:auto 高度、display 与不可插值的属性", en: "Pitfalls: auto height, display, non-interpolable properties" },
    ],
  },
  {
    id: "fx2", code: "TT2", moduleId: "x1", difficulty: 1, hours: 3, prereq: ["fx1"], viz: "transform2d",
    props: ["transform", "translate / rotate / scale / skew", "transform-origin"],
    title: { zh: "2D 变换:位移、旋转、缩放", en: "2D Transforms: Move, Rotate, Scale" },
    summary: {
      zh: "transform 能移动元素却不惊动布局。四种 2D 变换函数、书写顺序的影响,以及它为什么是性能最好的动画属性。",
      en: "transform moves an element without disturbing layout. The four 2D functions, why their order matters, and why transform is the best-performing property you can animate.",
    },
    objectives: [
      { zh: "熟练使用 translate / rotate / scale / skew", en: "Use translate / rotate / scale / skew fluently" },
      { zh: "理解变换不触发重排:合成器动画的概念", en: "Understand transforms skip reflow: compositor animations" },
      { zh: "掌握 transform-origin 对旋转缩放的影响", en: "Master how transform-origin changes rotate and scale" },
      { zh: "知道多个变换函数的组合顺序会改变结果", en: "Know that the order of composed functions changes the result" },
    ],
    outline: [
      { zh: "transform 不改变文档流:与 margin/left 移动的区别", en: "transform leaves flow untouched: vs. moving with margin/left" },
      { zh: "四种 2D 函数与单位(px、deg、无单位比例)", en: "The four 2D functions and their units (px, deg, unitless)" },
      { zh: "transform-origin:旋转轴心在哪里", en: "transform-origin: where the pivot sits" },
      { zh: "渲染管线:布局 → 绘制 → 合成,transform 走捷径", en: "The pipeline: layout → paint → composite; transform's shortcut" },
    ],
  },
  {
    id: "fx3", code: "TT3", moduleId: "x1", difficulty: 2, hours: 4, prereq: ["fx2"], viz: "flip3d",
    props: ["perspective", "rotateY", "backface-visibility", "transform-style"],
    title: { zh: "3D 透视与翻转卡片", en: "3D Perspective & the Flip Card" },
    summary: {
      zh: "给父元素一个 perspective,子元素的 rotateY 就有了纵深。经典翻转卡片:正面、背面与 backface-visibility。",
      en: "Give the parent a perspective and a child's rotateY gains depth. The classic flip card: front face, back face and backface-visibility.",
    },
    objectives: [
      { zh: "理解 perspective 的物理含义:观察者距离", en: "Understand perspective as the viewer's distance" },
      { zh: "区分父元素 perspective 与 transform: perspective()", en: "Distinguish parent perspective from transform: perspective()" },
      { zh: "用 backface-visibility 隐藏元素背面", en: "Hide an element's reverse side with backface-visibility" },
      { zh: "独立完成一张 hover 翻转的双面卡片", en: "Build a two-faced hover flip card on your own" },
    ],
    outline: [
      { zh: "透视投影:近大远小从哪里来", en: "Perspective projection: where 'near is big' comes from" },
      { zh: "rotateX / rotateY / rotateZ 与右手坐标系", en: "rotateX / rotateY / rotateZ and the right-hand axes" },
      { zh: "transform-style: preserve-3d 与 3D 空间嵌套", en: "transform-style: preserve-3d and nested 3D space" },
      { zh: "翻转卡片的完整结构与样式", en: "The complete flip-card structure and styles" },
    ],
  },

  /* ============ X2 关键帧动画 ============ */
  {
    id: "fx4", code: "KA1", moduleId: "x2", difficulty: 1, hours: 4, prereq: ["fx1"], viz: "keyframes",
    props: ["@keyframes", "animation", "animation-iteration-count", "animation-direction"],
    title: { zh: "@keyframes:时间轴上的快照", en: "@keyframes: Snapshots on a Timeline" },
    summary: {
      zh: "过渡需要触发,动画自己会跑。@keyframes 定义「几个时间点长什么样」,animation 决定怎么播——次数、方向、填充。",
      en: "A transition needs a trigger; an animation runs on its own. @keyframes defines what things look like at a few moments; animation decides playback — count, direction, fill.",
    },
    objectives: [
      { zh: "写出含 0% / 50% / 100% 的关键帧", en: "Write keyframes with 0% / 50% / 100% stops" },
      { zh: "掌握 animation 简写与八个子属性", en: "Master the animation shorthand and its eight sub-properties" },
      { zh: "用 alternate 与 infinite 做呼吸/脉冲效果", en: "Build breathing/pulse effects with alternate and infinite" },
      { zh: "理解 animation-fill-mode 解决「跳回去」问题", en: "Understand animation-fill-mode and the snap-back problem" },
    ],
    outline: [
      { zh: "transition vs animation:触发式与自治式", en: "transition vs. animation: triggered vs. autonomous" },
      { zh: "@keyframes 语法与百分比时间点", en: "@keyframes syntax and percentage stops" },
      { zh: "iteration-count、direction、fill-mode、play-state", en: "iteration-count, direction, fill-mode, play-state" },
      { zh: "四个经典案例:spin、pulse、bounce、shake", en: "Four classics: spin, pulse, bounce, shake" },
    ],
  },
  {
    id: "fx5", code: "KA2", moduleId: "x2", difficulty: 2, hours: 4, prereq: ["fx4"], viz: "easing",
    props: ["cubic-bezier()", "transition-timing-function", "steps()"],
    title: { zh: "缓动函数:动画的性格", en: "Easing: the Personality of Motion" },
    summary: {
      zh: "同样 0.5 秒,ease-out 干脆、ease-in 迟疑、贝塞尔回弹俏皮。缓动函数是「时间 → 进度」的映射曲线,决定动画的性格。",
      en: "The same 0.5 s feels crisp with ease-out, hesitant with ease-in, playful with a bounce bezier. An easing function maps time to progress — it is the animation's personality.",
    },
    objectives: [
      { zh: "读懂缓动曲线:横轴时间、纵轴进度", en: "Read an easing curve: time across, progress up" },
      { zh: "理解五个关键字对应的贝塞尔参数", en: "Know the bezier parameters behind the five keywords" },
      { zh: "会用 cubic-bezier() 自定义,包括 y 超出 [0,1] 的回弹", en: "Author cubic-bezier(), including overshoot with y outside [0,1]" },
      { zh: "知道 steps() 的用途:逐帧动画与打字机", en: "Know steps(): sprite animation and typewriters" },
    ],
    outline: [
      { zh: "为什么线性运动看起来「假」:现实世界有惯性", en: "Why linear motion looks fake: the real world has inertia" },
      { zh: "三次贝塞尔曲线:两个控制点如何弯曲时间", en: "The cubic bezier: two control points bending time" },
      { zh: "ease / ease-in / ease-out / ease-in-out 的选择场景", en: "Choosing among ease / ease-in / ease-out / ease-in-out" },
      { zh: "回弹、预备与 steps() 阶梯", en: "Overshoot, anticipation and the steps() staircase" },
    ],
  },
  {
    id: "fx6", code: "KA3", moduleId: "x2", difficulty: 2, hours: 3, prereq: ["fx4"], viz: "stagger",
    props: ["animation-delay", ":nth-child()", "calc()", "custom properties"],
    title: { zh: "交错动画:让群体有节奏", en: "Stagger: Rhythm for the Many" },
    summary: {
      zh: "列表项同时入场像砸下来,逐个错开 80ms 就成了涟漪。用 animation-delay 与自定义属性给群体动画排出节奏。",
      en: "List items landing all at once feel dumped; offset each by 80 ms and they ripple. Choreograph group motion with animation-delay and custom properties.",
    },
    objectives: [
      { zh: "用 --i 自定义属性 + calc() 生成递增延迟", en: "Generate incremental delays with a --i custom property and calc()" },
      { zh: "理解 fill-mode: backwards 在交错入场中的作用", en: "See why fill-mode: backwards matters for staggered entrances" },
      { zh: "掌握延迟间隔与总时长的节奏平衡", en: "Balance per-item gap against total duration" },
      { zh: "能给导航、列表、网格设计入场编排", en: "Choreograph entrances for navs, lists and grids" },
    ],
    outline: [
      { zh: "交错的感知原理:引导视线的顺序", en: "Why stagger works: guiding the eye in sequence" },
      { zh: "三种写法:nth-child、内联 --i、JS 赋值", en: "Three implementations: nth-child, inline --i, JS-assigned" },
      { zh: "入场前的隐藏:opacity: 0 与 backwards 填充", en: "Hiding before entry: opacity: 0 and backwards fill" },
      { zh: "节奏参数:间隔 60–120ms 的经验区间", en: "Rhythm parameters: the 60–120 ms sweet spot" },
    ],
  },

  /* ============ X3 视觉与图层效果 ============ */
  {
    id: "fx7", code: "VE1", moduleId: "x3", difficulty: 2, hours: 4, prereq: ["fx1"], viz: "shadowGlass",
    props: ["box-shadow", "backdrop-filter", "rgba()", "border"],
    title: { zh: "阴影层次与玻璃拟态", en: "Layered Shadows & Glassmorphism" },
    summary: {
      zh: "阴影是页面的「海拔」:偏移、模糊、扩散、透明度四个参数决定悬浮感;backdrop-filter 的背景模糊则造出磨砂玻璃。",
      en: "Shadow is a page's altitude: offset, blur, spread and alpha decide how high a card floats; backdrop-filter's background blur builds frosted glass.",
    },
    objectives: [
      { zh: "拆解 box-shadow 四个数值与颜色的作用", en: "Decompose box-shadow's four lengths plus color" },
      { zh: "用多层阴影叠出柔和自然的投影", en: "Stack multiple shadows into soft, natural depth" },
      { zh: "写出玻璃拟态卡片:半透明底 + backdrop 模糊 + 细边", en: "Build a glass card: translucent fill + backdrop blur + hairline border" },
      { zh: "理解阴影与模糊的性能成本", en: "Understand the performance cost of shadow and blur" },
    ],
    outline: [
      { zh: "光照模型:光源方向与阴影偏移的一致性", en: "The lighting model: consistent light direction and offset" },
      { zh: "box-shadow: x y blur spread color 与 inset", en: "box-shadow: x y blur spread color, and inset" },
      { zh: "多层阴影:近层锐、远层散", en: "Layered shadows: sharp near, diffuse far" },
      { zh: "backdrop-filter 与 filter 的本质区别", en: "backdrop-filter vs. filter: the essential difference" },
    ],
  },
  {
    id: "fx8", code: "VE2", moduleId: "x3", difficulty: 2, hours: 4, prereq: ["fx7"], viz: "filterBlend",
    props: ["filter", "mix-blend-mode", "hue-rotate()", "saturate()"],
    title: { zh: "滤镜与混合模式", en: "Filters & Blend Modes" },
    summary: {
      zh: "filter 把 Photoshop 的调色板搬进 CSS:模糊、对比、饱和、色相旋转;mix-blend-mode 则决定上下图层的颜色如何相乘、变亮、叠印。",
      en: "filter brings the image editor's toolbox into CSS — blur, contrast, saturation, hue rotation; mix-blend-mode decides how stacked layers multiply, lighten or overprint.",
    },
    objectives: [
      { zh: "熟悉常用滤镜函数及其取值范围", en: "Know the common filter functions and their ranges" },
      { zh: "理解滤镜链:书写顺序影响结果", en: "Understand filter chains: order changes output" },
      { zh: "掌握 multiply / screen / overlay 三大混合直觉", en: "Build intuition for multiply / screen / overlay" },
      { zh: "会做双色调海报图与发光描边效果", en: "Make duotone posters and glow effects" },
    ],
    outline: [
      { zh: "滤镜函数一览:blur 到 drop-shadow", en: "The filter functions: blur through drop-shadow" },
      { zh: "hue-rotate 与 HSL 色轮", en: "hue-rotate and the HSL color wheel" },
      { zh: "混合模式的数学:每像素的通道运算", en: "Blend-mode math: per-pixel channel arithmetic" },
      { zh: "isolation 与创建独立混合上下文", en: "isolation and stacking-context containment" },
    ],
  },
  {
    id: "fx9", code: "VE3", moduleId: "x3", difficulty: 2, hours: 3, prereq: ["fx7"], viz: "gradientText",
    props: ["linear-gradient", "background-clip: text", "background-position", "@keyframes"],
    title: { zh: "渐变动效与流光文字", en: "Animated Gradients & Shimmer Text" },
    summary: {
      zh: "渐变本身不能过渡,但 background-position 可以。把超宽渐变装进文字里再让它流动,就是标题流光与骨架屏微光的原理。",
      en: "Gradients themselves don't interpolate — but background-position does. Pour an oversized gradient into text and slide it: that's shimmer headlines and skeleton screens.",
    },
    objectives: [
      { zh: "掌握 linear-gradient 的角度与色标", en: "Master linear-gradient angles and color stops" },
      { zh: "理解「渐变不可过渡」及 background-position 替代法", en: "Know why gradients can't transition, and the background-position workaround" },
      { zh: "用 background-clip: text 做渐变文字", en: "Cut gradients into type with background-clip: text" },
      { zh: "实现骨架屏 shimmer 加载效果", en: "Implement the skeleton-screen shimmer" },
    ],
    outline: [
      { zh: "linear / radial / conic 三种渐变", en: "linear / radial / conic gradients" },
      { zh: "background-size 放大画布,position 负责移动", en: "Oversize with background-size, move with position" },
      { zh: "background-clip: text 与透明文字色", en: "background-clip: text and transparent text color" },
      { zh: "案例:流光标题、shimmer 骨架屏、彩虹边框", en: "Cases: shimmer headline, skeleton loader, rainbow border" },
    ],
  },

  /* ============ X4 JS 驱动的特效 ============ */
  {
    id: "fx10", code: "JS1", moduleId: "x4", difficulty: 2, hours: 4, prereq: ["fx4"], viz: "scrollReveal",
    props: ["IntersectionObserver", "classList", "transition", "scroll progress"],
    title: { zh: "滚动触发:入场与进度", en: "Scroll Effects: Reveal & Progress" },
    summary: {
      zh: "元素滚进视口时淡入上移——信号来自 IntersectionObserver,动画仍交给 CSS。再加一条随滚动增长的阅读进度条。",
      en: "Elements fade-and-rise as they scroll into view — IntersectionObserver supplies the signal, CSS still does the motion. Plus a reading progress bar that grows with scroll.",
    },
    objectives: [
      { zh: "用 IntersectionObserver 监听元素入场", en: "Watch elements enter the viewport with IntersectionObserver" },
      { zh: "理解「JS 只切换 class,CSS 负责动画」的分工", en: "Internalize the split: JS toggles a class, CSS animates" },
      { zh: "掌握 threshold 与 rootMargin 的调参", en: "Tune threshold and rootMargin" },
      { zh: "实现滚动进度条与视差的基本思路", en: "Build a scroll progress bar; grasp basic parallax" },
    ],
    outline: [
      { zh: "为什么不用 scroll 事件轮询:性能与时机", en: "Why not poll the scroll event: cost and timing" },
      { zh: "IntersectionObserver 的 entries 与 threshold", en: "IntersectionObserver entries and threshold" },
      { zh: "reveal 模式:初始态、入场态与一次性触发", en: "The reveal pattern: initial state, entered state, fire-once" },
      { zh: "滚动进度:scrollTop / (scrollHeight − clientHeight)", en: "Scroll progress: scrollTop / (scrollHeight − clientHeight)" },
    ],
  },
  {
    id: "fx11", code: "JS2", moduleId: "x4", difficulty: 3, hours: 4, prereq: ["fx3", "fx10"], viz: "mouseTilt",
    props: ["pointermove", "rotateX / rotateY", "radial-gradient", "custom properties"],
    title: { zh: "鼠标交互:3D 倾斜与聚光灯", en: "Pointer Effects: 3D Tilt & Spotlight" },
    summary: {
      zh: "把鼠标坐标归一化成 −1…1,映射到 rotateX/rotateY,卡片就会「跟着你看」;再把坐标写进自定义属性,radial-gradient 变成追光。",
      en: "Normalize the pointer to −1…1 and map it onto rotateX/rotateY — the card looks back at you; write the coordinates into custom properties and a radial-gradient becomes a following spotlight.",
    },
    objectives: [
      { zh: "掌握 getBoundingClientRect 与坐标归一化", en: "Master getBoundingClientRect and coordinate normalization" },
      { zh: "把输入信号线性映射到旋转角度区间", en: "Linearly map an input signal onto a rotation range" },
      { zh: "用 CSS 自定义属性作为 JS→CSS 的接口", en: "Use custom properties as the JS→CSS interface" },
      { zh: "理解 pointer 事件与 mouse/touch 的统一", en: "See how pointer events unify mouse and touch" },
    ],
    outline: [
      { zh: "信号 → 映射 → 渲染:交互特效的通用管线", en: "Signal → mapping → render: the universal pipeline" },
      { zh: "归一化:元素内坐标转 −1…1", en: "Normalization: element-local coords to −1…1" },
      { zh: "倾斜矩阵:perspective + rotateX/rotateY", en: "The tilt: perspective + rotateX/rotateY" },
      { zh: "聚光灯:--mx/--my 驱动 radial-gradient", en: "The spotlight: --mx/--my driving a radial-gradient" },
    ],
  },
  {
    id: "fx12", code: "JS3", moduleId: "x4", difficulty: 3, hours: 5, prereq: ["fx10"], viz: "particles",
    props: ["canvas 2d", "requestAnimationFrame", "velocity & bounce", "distance culling"],
    title: { zh: "Canvas 粒子系统", en: "The Canvas Particle System" },
    summary: {
      zh: "上百个粒子游走、相近的用细线相连——DOM 做不到的量级交给 Canvas:一个数组、一次循环、一帧一清屏。",
      en: "Hundreds of drifting particles, thin lines linking the near ones — a scale DOM can't touch. Canvas does it with one array, one loop, one clear per frame.",
    },
    objectives: [
      { zh: "建立 rAF 渲染循环:清屏 → 更新 → 绘制", en: "Run a rAF loop: clear → update → draw" },
      { zh: "用位置 + 速度向量模拟粒子运动与边界反弹", en: "Simulate motion with position + velocity, bounce at edges" },
      { zh: "按距离阈值连线并用距离控制透明度", en: "Link by distance threshold, fade lines by distance" },
      { zh: "理解 O(n²) 邻居检测的成本与规模上限", en: "Understand the O(n²) neighbor check and its limits" },
    ],
    outline: [
      { zh: "Canvas 与 DOM:立即模式 vs 保留模式", en: "Canvas vs. DOM: immediate vs. retained mode" },
      { zh: "粒子对象:x, y, vx, vy 与更新规则", en: "The particle: x, y, vx, vy and its update rule" },
      { zh: "requestAnimationFrame 与帧率无关的运动", en: "requestAnimationFrame and frame-rate-independent motion" },
      { zh: "连线、透明度衰减与 devicePixelRatio", en: "Linking, alpha falloff and devicePixelRatio" },
    ],
  },
];

/* Derived stats used on the home page */
const TOTAL_HOURS = CHAPTERS.reduce((s, c) => s + c.hours, 0);
const DEMO_COUNT = CHAPTERS.filter((c) => c.viz).length;
const ALL_PROPS = [...new Set(CHAPTERS.flatMap((c) => c.props || []))];

window.MODULES = MODULES;
window.CHAPTERS = CHAPTERS;
window.TOTAL_HOURS = TOTAL_HOURS;
window.DEMO_COUNT = DEMO_COUNT;
window.ALL_PROPS = ALL_PROPS;
