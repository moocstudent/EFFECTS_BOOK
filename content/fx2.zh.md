## 核心讲义

### transform 动的是像素,不是布局

用 `margin-left` 或 `left` 移动元素,浏览器要**重新布局**(reflow):周围元素都可能跟着动。而 `transform` 在布局完成**之后**才应用——元素在文档流里的位置纹丝不动(演示里的虚线框),只有**画出来的像素**被平移/旋转/缩放了。

这带来两个结论:

1. **邻居不受影响**——适合做纯视觉动效;
2. **性能极好**——变换可以完全交给合成器(compositor)线程,跳过布局与绘制。

### 四种 2D 变换函数

```css
transform: translate(40px, -10px);  /* 平移:px / % (相对自身尺寸) */
transform: rotate(30deg);           /* 旋转:deg */
transform: scale(1.2);              /* 缩放:无单位倍数,可 scale(x, y) */
transform: skewX(15deg);            /* 斜切:deg */
```

注意 `translate(-50%, -50%)` 的百分比是**相对元素自身**宽高——这就是经典居中技巧的原理:

```css
.center {
  position: absolute;
  left: 50%; top: 50%;          /* 参考父元素 */
  transform: translate(-50%, -50%);  /* 参考自身 */
}
```

### 顺序有影响

变换函数从**左到右依次应用**,矩阵乘法不满足交换律:

```css
transform: translateX(100px) rotate(45deg);
/* 先右移 100px,再原地转 45° */

transform: rotate(45deg) translateX(100px);
/* 先转 45°,坐标系也转了——再「沿斜线」移 100px */
```

拿不准时,在演示里把 rotate 与 translate 都拉大,交换心算一遍。

### transform-origin:轴心在哪

旋转与缩放都围绕一个**基准点**,默认 `center`。改成 `top left`,元素就绕左上角转;做「翻书」「钟摆」「从按钮处展开菜单」都靠它:

```css
.pendulum { transform-origin: top center; }
```

### 渲染管线:transform 为什么快

浏览器每帧的工作大致分三步:

**Layout(布局)→ Paint(绘制)→ Composite(合成)**

- 改 `width` / `margin`:三步全做,最贵;
- 改 `background` / `box-shadow`:跳过布局,仍要重绘;
- 改 `transform` / `opacity`:**只做合成**——图层已经画好,GPU 挪一下位置即可。

所以动画尽量**只动 transform 与 opacity**,这是流畅 60fps 的第一原则。

## 代码剖析

演示生成的代码就是答案本身:

```css
.box {
  transform-origin: center;
  transform: translate(40px, 0px)
             rotate(30deg)
             scale(1.2)
             skewX(0deg);
}
```

四个函数写在一条 `transform` 里**一次性**应用;若分成两条 `transform` 声明,后者会**整条覆盖**前者——这是新手最常犯的错误。

## 练习与自测

1. 只用 transform 实现「卡片 hover 时轻微右倾并放大」:`rotate(2deg) scale(1.03)`,并解释为什么不用 `width` 放大。
2. 把 `transform-origin` 改为 `bottom center`,做一个「橡皮泥被按扁」的 `scaleY(0.8)` 效果。
3. 解释 `translate(-50%, -50%)` 居中法中,两个 50% 分别相对什么。
4. 自测:`rotate(90deg) translateX(50px)` 后,元素实际向哪个方向移动了?

**参考答案要点.** 1) 改 width 触发重排且撑开邻居;2) origin 在底部,缩放向下压;3) left/top 的 50% 相对父级,translate 的 50% 相对自身;4) 坐标系已旋转 90°,向下移动 50px。
