## 核心讲义

### perspective:观察者离屏幕多远

3D 变换的一切「纵深感」都来自透视投影:**近大远小**。CSS 里用 `perspective` 声明观察者到 z=0 平面的距离:

```css
.scene { perspective: 800px; }
```

- 值**越小**(如 300px),镜头越贴近,3D 越夸张,边缘畸变越大;
- 值**越大**(如 2000px),越接近平行投影,旋转显得「平」。

常用区间 **600–1200px**。演示里拖动 perspective 滑块,注意卡片边缘的透视畸变如何变化。

### 两种写法,含义不同

```css
/* 写法一:父元素属性 —— 所有子元素共享同一个消失点 */
.scene { perspective: 800px; }

/* 写法二:函数 —— 每个元素有自己的消失点 */
.card { transform: perspective(800px) rotateY(30deg); }
```

多张卡片一起做 3D 时,写法一的整体感更自然;单个元素自转用写法二更省事。

### 三个旋转轴

右手坐标系:x 轴向右,y 轴向下,z 轴**指向你**。

```css
rotateX(45deg)  /* 绕水平轴,像笔记本屏幕开合 */
rotateY(45deg)  /* 绕竖直轴,像门开合 */
rotateZ(45deg)  /* 绕屏幕法线,就是 2D 的 rotate */
```

### 翻转卡片的三块拼图

**结构**:场景(perspective)→ 卡片(preserve-3d + 过渡)→ 两个面。

```html
<div class="scene">
  <div class="card">
    <div class="face front">正面</div>
    <div class="face back">背面</div>
  </div>
</div>
```

```css
.scene { perspective: 800px; }
.card {
  position: relative;
  transform-style: preserve-3d;      /* 关键 1:让子元素留在 3D 空间 */
  transition: transform 0.8s;
}
.scene:hover .card { transform: rotateY(180deg); }

.face {
  position: absolute; inset: 0;
  backface-visibility: hidden;       /* 关键 2:背对观察者时隐藏 */
}
.face.back { transform: rotateY(180deg); }  /* 关键 3:背面预先转 180° */
```

三个关键点缺一不可:

1. **preserve-3d**——默认 `flat` 会把子元素拍扁到父平面,两面永远同时可见;
2. **backface-visibility: hidden**——否则转过去时看到的是正面的镜像;
3. **背面预转 180°**——这样卡片转 180° 后,背面恰好正对观察者。

## 代码剖析

演示中的过渡用了 `cubic-bezier(.34, 1.2, .4, 1)`——y2 略超过 1,翻转到位时带一点**回弹**,比 `ease` 更有实体感(参见 KA2 缓动章)。

手动模式下直接拖 `rotateY`:观察 90° 时卡片「消失」成一条线——这正是两面切换的瞬间。

## 练习与自测

1. 把演示改成绕 X 轴翻转(rotateX),它像什么日常物件?
2. 去掉 `backface-visibility: hidden` 再翻转,描述你看到了什么,解释原因。
3. 做一个 3D 立方体的正面 + 右面(两个 face,右面 `rotateY(90deg) translateZ(...)`)。
4. 自测:perspective 300px 与 2000px,哪个 3D 效果更「猛」?

**参考答案要点.** 1) 翻日历/记分牌;2) 看到正面文字的镜像,因为背面没被隐藏;3) 右面先转 90° 再沿新 z 轴推出半边长;4) 300px——观察者更近,透视更强。
