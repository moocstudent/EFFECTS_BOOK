## 核心讲义

### 三种渐变

```css
background: linear-gradient(100deg, #ff4d1f, #ffb347, #4fbab1);
background: radial-gradient(circle at 30% 30%, #fff, transparent 70%);
background: conic-gradient(from 0deg, red, yellow, green, red);
```

- **linear**:角度 `0deg` 朝上、`90deg` 朝右(顺时针);色标可带位置:`#f40 20%, #fb4 60%`;
- **radial**:从中心向外,`at x% y%` 指定圆心——聚光灯、光晕的原料(JS2 章会用它做追光);
- **conic**:绕圆心扫一圈——饼图、色轮、旋转边框光。

### 渐变为什么不能过渡

`background-image` 是**图像**,不是数值——两张渐变图之间没有定义插值,所以 `transition: background 1s` 对渐变无效(跳变)。三条出路:

1. **动 background-position**(本章主角):渐变画大,窗口滑动;
2. 叠两层渐变,过渡上层 `opacity`;
3. 用 `@property` 把渐变里的颜色/角度注册为可插值的自定义属性(新特性,渐进增强)。

### 主角配方:超宽渐变 + 滑动窗口

```css
.shimmer {
  background: linear-gradient(100deg, #ff4d1f, #ffb347, #4fbab1, #ff4d1f);
  background-size: 300% 100%;               /* 画布放大三倍 */
  animation: slide 3s linear infinite;
}
@keyframes slide { to { background-position: 300% 0; } }
```

要点:

- **首尾同色**(#ff4d1f…#ff4d1f),循环才无缝;
- `background-size: 300%` 把渐变画在三倍宽的画布上,元素只是一扇窗;
- 动的是 `background-position`——它可插值,且不触发布局。

### 把渐变灌进文字

```css
.gradient-text {
  background: linear-gradient(...);
  -webkit-background-clip: text;   /* Chrome/Safari 仍需前缀 */
  background-clip: text;
  color: transparent;              /* 让文字露出背景 */
}
```

`background-clip: text` 把背景**裁剪成文字形状**,再把 `color` 设为透明,渐变就「流」进了字里。与滑动窗口配方叠加 = 演示里的流光标题。

### 骨架屏 shimmer

同一招的灰阶版,做加载占位:

```css
.skeleton {
  background: linear-gradient(90deg, #eee 25%, #f7f7f7 50%, #eee 75%);
  background-size: 200% 100%;
  animation: shimmer 1.4s linear infinite;
}
@keyframes shimmer { to { background-position: -200% 0; } }
```

## 代码剖析

演示的 `background-size` 滑块值得体会:100% 时窗口即画布,动画只是原地打转看不出流动;拉到 300%+ 才有「光从字上扫过」的感觉——**流光的本质是窗口小于画布**。

## 练习与自测

1. 做一个「彩虹描边按钮」:conic-gradient 作为父层背景,内层用纯色盖出边框效果,再让 conic 旋转。
2. 把 shimmer 骨架屏改成深色主题配色。
3. 解释:为什么渐变动画首尾必须同色才能无缝循环?
4. 自测:`background-clip: text` 之后如果不设 `color: transparent`,会看到什么?

**参考答案要点.** 1) 外层 conic + `@property --angle` 或包一层旋转伪元素;内层 `inset: 2px` 纯色;2) 把三档灰换成 `#222/#2a2a2a/#222`;3) 位置 0% 与 300% 显示的是同一相位,颜色不同衔接处会闪;4) 正常的文字颜色盖在裁剪后的背景上——渐变被字色挡住看不见。
