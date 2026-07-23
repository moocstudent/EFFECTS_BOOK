# 特效自学 · self-taught effects

**网页特效:效果与解释**的中英双语自学网站。核心理念:每一章先玩「**效果**」——一个可交互的真实特效演示,拖参数亲眼看变化;再读「**解释**」——浏览器到底做了什么、代码为什么这样写。

内容分 **4 大模块、12 章**:过渡与变换(transition / transform / 3D 翻转)、关键帧动画(@keyframes / 缓动函数 / 交错编排)、视觉与图层效果(阴影玻璃拟态 / 滤镜混合 / 渐变流光)、JS 驱动的特效(滚动触发 / 鼠标倾斜聚光 / Canvas 粒子)。全站中英一键切换,浅色/深色主题,进度保存在本地浏览器,无需登录。

> 姊妹项目 [MATH_BOOK](../MATH_BOOK) / [HARDWARE_BOOK](../HARDWARE_BOOK) 的同款技术栈与设计系统(无构建 React SPA,米色纸感 + 大号衬线)。本项目无 Firebase、无登录门,并把「交互演示」升级为**真实 DOM/CSS/Canvas 特效 + 同步生成代码**。

---

## 本地运行

无需构建、无需安装依赖。因为章节正文用 `fetch` 加载 `content/*.md`,**不能直接双击 `index.html`**,要走 http:

```bash
# 方式一:Python
python -m http.server 5660 --directory D:/webcode/EFFECTS_BOOK
# 浏览器打开 http://localhost:5660

# 方式二:Node
npx serve D:/webcode/EFFECTS_BOOK
```

## 文件结构

```
index.html              入口:加载 CDN(React/Babel/marked)与下列脚本
styles.css              设计系统(米色纸感 + 大号衬线,与 HARDWARE_BOOK 同源)
fx.css                  特效演示专用样式与 @keyframes(fxBounce/fxRise/fxSlide…)
i18n.jsx                中英文字典 UI{} + LangContext + useLang/useT/pick
data.jsx                课程数据:MODULES(4) + CHAPTERS(12),纯双语元数据
viz.jsx                 12 个可交互特效演示(「效果」),每个都生成对应代码
pages.jsx               Home / Module / Chapter / About;Prose(marked)按需 fetch
app.jsx                 路由 · 主题 · 语言 · 进度 · 顶栏
content/<id>.<lang>.md  每章「解释」:核心讲义 + 代码剖析 + 练习(fx1–fx12 × zh/en)
```

## 章节一览

| 模块 | 章 | 演示 |
| --- | --- | --- |
| X1 过渡与变换 | TT1 transition / TT2 2D 变换 / TT3 3D 翻转卡片 | 悬浮卡片 · 变换合成器 · 翻转卡片 |
| X2 关键帧动画 | KA1 @keyframes / KA2 缓动函数 / KA3 交错动画 | 播放控制台 · 贝塞尔编辑器+赛跑 · 涟漪列表 |
| X3 视觉与图层 | VE1 阴影玻璃 / VE2 滤镜混合 / VE3 渐变流光 | 阴影实验台 · 滤镜链+混色圆 · 流光文字 |
| X4 JS 驱动 | JS1 滚动触发 / JS2 鼠标倾斜 / JS3 粒子系统 | reveal+进度条 · 3D 倾斜+聚光灯 · Canvas 粒子 |

## 写章节内容

每章「解释」放在 `content/<id>.<lang>.md`,结构(中文版):

```markdown
## 核心讲义
### 子主题…(概念、表格、代码块)

## 代码剖析
对应本章交互演示的完整代码与动机

## 练习与自测
1. …
**参考答案要点.** …
```

英文版对应 `## Core Notes / ## Code Walkthrough / ## Exercises`。

## 部署

纯静态站,推到 GitHub Pages / Netlify / Vercel 即可;`content/*.md` 与各脚本都是相对路径。

## 许可

MIT。内容供自学使用。
