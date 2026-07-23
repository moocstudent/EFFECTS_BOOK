## 核心讲义

### 没有 transition 时,浏览器在做什么

CSS 是**状态描述**:`.btn` 是一个状态,`.btn:hover` 是另一个状态。默认情况下,状态切换是**瞬间完成**的——上一帧还是灰色,下一帧已经是橙色。这就是「跳变」。

`transition` 告诉浏览器:**当某个属性的值发生变化时,不要瞬间切换,而是在一段时间内插值(interpolate)过去**。

```css
.btn {
  background: #0e3a3a;
  transition: background 0.3s ease;
}
.btn:hover { background: #ff4d1f; }
```

浏览器会在 0.3 秒内,每一帧计算一个介于两种颜色之间的中间色。60Hz 屏幕上,0.3 秒 ≈ 18 帧,即 18 个中间状态。

### 四段简写

```css
transition: <property> <duration> <timing-function> <delay>;
/*            过渡什么    多长时间      速度曲线        等多久再开始 */
transition: transform 0.4s ease-out 0.1s;
```

- **property**:要过渡的属性,`all` 表示全部(方便,但可能误伤,生产环境建议点名)。
- **duration**:必写,否则没有过渡。两个时间值中**第一个是 duration,第二个是 delay**。
- **timing-function**:默认 `ease`。详见 KA2 章。
- **delay**:延迟开始,可用来编排先后。

多个属性用逗号分隔,可以各配各的节奏:

```css
transition: background 0.2s ease, transform 0.4s ease-out;
```

### 哪些属性能过渡

只有**可插值**的属性才能过渡:两个值之间要能算出「中间值」。

| 能过渡 | 不能过渡 |
| --- | --- |
| 颜色(color、background) | `display: none → block` |
| 长度(width、margin、font-size) | `height: auto`(没有具体数字) |
| 数字(opacity、z-index) | `font-family` |
| transform、filter | 大部分关键字属性 |

`display` 与 `auto` 高度是最常见的两个坑:前者可用 `opacity + visibility` 或新的 `transition-behavior: allow-discrete` 绕过;后者常用 `max-height` 或 `grid-template-rows: 0fr → 1fr` 技巧。

### transition 写在哪一侧

写在**基础状态**上,而不是 `:hover` 上:

```css
/* ✅ 进入与离开 hover 都平滑 */
.btn { transition: all 0.3s; }
.btn:hover { transform: translateY(-6px); }

/* ⚠️ 只有进入平滑,移开鼠标时瞬间跳回 */
.btn:hover { transition: all 0.3s; transform: translateY(-6px); }
```

原因:移开鼠标时 `:hover` 规则整体失效,写在它里面的 `transition` 也一起消失了。

## 代码剖析

演示中的悬浮卡片,完整代码:

```css
.card {
  background: #0e3a3a;
  color: #f3efe6;
  box-shadow: 0 2px 6px rgba(0, 0, 0, .15);
  transition: all 0.4s ease;
}
.card:hover {
  background: #ff4d1f;
  transform: translateY(-10px) scale(1.04);
  box-shadow: 0 18px 36px -14px rgba(0, 0, 0, .45);
}
```

三个属性(背景色、变换、阴影)在同一句 `transition: all` 下同步插值——**上浮 + 变色 + 影子变大**共同构成「被拿起来」的错觉。

## 练习与自测

1. 只用 `transition`,做一个链接下划线「从左向右生长」的效果(提示:`background-size` 或缩放一个伪元素)。
2. 把演示里的 delay 调到 0.5s,体会「迟疑感」——什么场景下延迟反而是好设计?
3. 为什么 `transition: height 0.3s` 对 `height: auto` 的元素无效?写出两种替代方案。
4. 自测:`transition: 0.3s 0.1s` 里,哪个是 duration,哪个是 delay?

**参考答案要点.** 1) 伪元素 `scaleX(0) → scaleX(1)` + `transform-origin: left`;2) 菜单展开等「防误触」场景;3) auto 无法插值;用 `max-height` 足够大值,或 `grid-template-rows: 0fr→1fr`;4) 第一个时间值是 duration(0.3s),第二个是 delay(0.1s)。
