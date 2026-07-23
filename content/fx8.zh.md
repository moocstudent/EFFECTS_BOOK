## 核心讲义

### filter:像素后处理管线

`filter` 在元素**画完之后**对像素做后处理,与图像编辑器的调整图层同源:

```css
filter: blur(4px) saturate(1.4) hue-rotate(90deg) contrast(1.2) grayscale(0.5);
```

| 函数 | 取值 | 直觉 |
| --- | --- | --- |
| `blur(px)` | ≥0 | 高斯模糊 |
| `brightness(x)` | 1 为原样 | 乘法调亮/调暗 |
| `contrast(x)` | 1 为原样 | 拉开/压缩明暗差 |
| `saturate(x)` | 0 为灰 | 饱和度 |
| `hue-rotate(deg)` | 0–360° | 沿色轮转色相 |
| `grayscale(x)` / `sepia(x)` | 0–1 | 去色 / 做旧 |
| `invert(x)` | 0–1 | 反色 |
| `drop-shadow(...)` | 同阴影 | **沿透明轮廓**的影子 |

两个要点:

1. **滤镜链从左到右依次执行**,`grayscale(1) sepia(1)` 与 `sepia(1) grayscale(1)` 结果不同;
2. `drop-shadow` ≠ `box-shadow`:前者贴合 PNG/SVG 的**不透明轮廓**,后者只会画矩形框影。

### hue-rotate 与色轮

把颜色放到 HSL 色轮上,`hue-rotate(120deg)` 让每个像素的色相前进 120°:红→绿、绿→蓝。演示里拖 hue 滑块,「海报」整体换色但明暗关系不变——**换肤不换结构**,这是主题变色的廉价方案。

### mix-blend-mode:图层间的像素运算

滤镜处理单个元素,混合模式处理**上下图层的关系**。每个像素按通道(0–1)做运算:

```
multiply : C = A × B          越叠越深(颜料)
screen   : C = 1 − (1−A)(1−B) 越叠越亮(光)
overlay  : 暗处 multiply,亮处 screen —— 提对比
difference: C = |A − B|       反差/互补,做故障风
```

演示右侧三个纯色圆:`multiply` 时交叠处像颜料混合变深;`screen` 时像三束光打在一起变亮——**颜料模型 vs 光模型**,记住这一对直觉即可推出大半模式。

### isolation:别混到外面去

混合默认作用于**整个层叠上下文**,圆可能连页面背景一起运算。给容器加:

```css
.blend-box { isolation: isolate; }
```

创建独立的混合边界,效果被「关」在容器里(演示容器正是这么做的)。

## 代码剖析

双色调(duotone)海报的经典配方,可对照演示滑块复现:

```css
.duotone {
  filter: grayscale(1) contrast(1.2) sepia(1) hue-rotate(170deg) saturate(3);
}
/* 先去色定结构 → 提对比 → sepia 铺底色 → 转到目标色相 → 加饱和 */
```

## 练习与自测

1. 给头像列表做「未激活灰色、hover 恢复彩色」:`grayscale(1) → 0` + transition。
2. 用 `difference` 做一个文字与背景互补色的「故障标题」。
3. 解释为什么 `drop-shadow` 能给 PNG 图标投「异形」影子而 `box-shadow` 不能。
4. 自测:`multiply` 模式下,白色图层与任何颜色叠加,结果是什么?

**参考答案要点.** 1) 注意同时过渡 filter;2) 文字层 `mix-blend-mode: difference` 置于彩色背景上;3) drop-shadow 基于 alpha 通道轮廓,box-shadow 基于盒模型矩形;4) 白 = 1,C = 1×B = B,即完全透明不改变下层。
