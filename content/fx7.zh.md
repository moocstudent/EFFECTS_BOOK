## 核心讲义

### 阴影是页面的「海拔」

界面里没有真实的光,但人眼会用阴影**反推高度**:影子越大越散,物体离「地面」越高。Material Design 的 elevation 体系就是把这条物理直觉做成了规范。

```css
box-shadow: <offset-x> <offset-y> <blur> <spread> <color>;
box-shadow: 0 12px 28px -8px rgba(0, 0, 0, 0.35);
```

四个长度值的分工:

- **offset-x / offset-y**:影子的位移。光通常「从上面来」,所以 x 给 0、y 给正值;
- **blur**:模糊半径,决定影子边缘的柔和度——海拔感的主力;
- **spread**:先把影子放大/缩小再模糊。**负值**让影子比元素小一圈,藏在卡片正下方——「柔和悬浮」的关键;
- **color**:永远用 `rgba()`,靠透明度控制浓淡;纯黑实色阴影是最常见的廉价感来源。

### 多层阴影:近实远虚

真实的影子由「接触阴影 + 环境阴影」组成,单层很难兼顾。惯用两三层叠加:

```css
box-shadow:
  0 1px 2px rgba(0, 0, 0, 0.24),    /* 近:小而锐,贴地 */
  0 8px 24px rgba(0, 0, 0, 0.18),   /* 中:主投影 */
  0 24px 48px -12px rgba(0, 0, 0, 0.16); /* 远:大而散 */
```

`inset` 关键字把影子翻进内部,用于凹陷的输入框、被按下的按钮。

### 玻璃拟态三件套

```css
.glass {
  background: rgba(255, 255, 255, 0.14);  /* ① 半透明底 */
  backdrop-filter: blur(8px);             /* ② 背景模糊 */
  border: 1px solid rgba(255, 255, 255, 0.3); /* ③ 高光细边 */
}
```

**`filter` 模糊元素自己,`backdrop-filter` 模糊元素背后的内容**——这是本章最重要的一句话。玻璃拟态的「磨砂」感全部来自 ②:透过卡片看到的背景被实时模糊了。

细节:

- 背景必须**足够花**(渐变、图片),纯色背景上看不出玻璃;
- 深色主题下把白色透明度调低(0.06–0.1),边框同理;
- Safari 需要 `-webkit-backdrop-filter` 前缀。

### 性能提醒

blur 是逐像素卷积,半径越大越贵;`backdrop-filter` 还要求每帧重采样背后内容。**不要给大面积元素上大半径 backdrop 模糊再做动画**;必要时用 `will-change: backdrop-filter` 或缩小玻璃区域。

## 代码剖析

演示的舞台底是两团彩色 radial-gradient + 斜纹——刻意做花,让玻璃卡片的磨砂效果可见。左卡片只吃 `box-shadow` 滑块,右卡片只吃 `backdrop blur` 滑块,两种「深度错觉」互相独立。

## 练习与自测

1. 用三层阴影给按钮做「默认 / hover(升起)/ active(按下)」三档海拔,hover 用 transition 过渡。
2. 做一个玻璃导航栏:`position: sticky` + 玻璃三件套,滚动时内容从底下滑过。
3. 解释:为什么负 spread 能让影子「藏」在卡片下面?
4. 自测:`filter: blur(8px)` 与 `backdrop-filter: blur(8px)` 各模糊了什么?

**参考答案要点.** 1) 海拔越高 y 与 blur 越大、alpha 越低;active 反向缩小;2) 玻璃 header 让页面内容透出磨砂;3) spread 先把影子整体收缩,再被 blur 柔化,边缘就不会露出卡片轮廓外;4) 前者糊自己,后者糊背后内容。
