## 核心讲义

### 为什么交错有效

八个列表项**同时**入场,视觉上是一整块「砸」下来——眼睛无处安放。给第 i 项加 `i × 80ms` 的延迟,入场变成一道**涟漪**:视线被顺序引导,信息按次序「呈上」。这利用的是人眼对**运动次序**的天然敏感。

### 核心公式

```css
.item {
  opacity: 0;
  animation: rise 0.5s ease-out forwards;
  animation-delay: calc(var(--i) * 80ms);
}
@keyframes rise {
  from { opacity: 0; transform: translateY(22px); }
  to   { opacity: 1; transform: none; }
}
```

```html
<li style="--i: 0">…</li>
<li style="--i: 1">…</li>
<li style="--i: 2">…</li>
```

**`--i` 是元素的「座位号」**,`calc()` 把它变成时间。这是三种写法里最推荐的:HTML 里只多一个数字,CSS 一条规则通吃任意数量的元素。

### 另外两种写法

```css
/* 写法二:nth-child —— 纯 CSS,但要枚举 */
.item:nth-child(1) { animation-delay: 0ms; }
.item:nth-child(2) { animation-delay: 80ms; }
/* … 项数多了就难维护 */
```

```js
// 写法三:JS 赋值 —— 动态列表最灵活
items.forEach((el, i) => el.style.setProperty("--i", i));
```

### 入场前必须「藏好」

交错动画最经典的 bug:**后面的元素在等待延迟期间「裸奔」**——它们还没开始播动画,显示的是最终样式,等轮到自己才闪一下重播。

两种修法(演示两种都用了):

1. 基础样式先写 `opacity: 0`(动画会覆盖它);
2. `animation-fill-mode: backwards`——**在 delay 期间就套用第一帧**(0% 的样式)。

推荐两个都写,`both` 顺便解决结尾停留。

### 节奏参数经验值

- **单项时长** 0.4–0.7s,`ease-out` 系;
- **间隔** 60–120ms:小于 40ms 几乎看不出交错,大于 200ms 显得拖沓;
- **总时长**(最后一项开始时间)不宜超过 1s,项目太多时把间隔压小:`delay = min(i × 80, 600)ms`。

## 代码剖析

演示里每一项的内联样式即:

```
animation-duration: 0.5s;
animation-delay: <i × gap>ms;
```

配合样式表里的 `fxRise` 关键帧与 `forwards` 填充。把间隔拉到 0 与 300ms 各看一遍,再回到 80ms——「节奏感」是调出来的,不是算出来的。

## 练习与自测

1. 给一个 3×3 网格做交错入场,延迟按 `(row + col) × 60ms`——观察「对角线波浪」。
2. 把交错方向反过来(最后一项先入场),不改 HTML,只改 CSS。
3. 解释为什么没有 `backwards` 填充时,带延迟的项会「先显示终态再闪回」。
4. 自测:12 个项、间隔 100ms、单项 0.5s,最后一项何时结束?

**参考答案要点.** 1) 行列号相加即「反对角线序」;2) `animation-delay: calc((var(--n) - var(--i)) * 80ms)`,--n 为总数;3) delay 期间动画未开始,元素显示的是无动画的基础/终态样式;4) 11×100ms + 500ms = 1.6s。
