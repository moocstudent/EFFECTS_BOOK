## 核心讲义

### transition 与 animation 的分界

`transition` 是**被动**的:必须有状态变化(hover、class 切换)才动,且只有起点和终点两个状态。
`animation` 是**自治**的:页面加载即可自己播放,可以定义**任意多个中间关键帧**,可以循环、往返、暂停。

一句话:**要「响应」用 transition,要「表演」用 animation。**

### @keyframes:百分比时间轴

```css
@keyframes bounce {
  0%, 100% { transform: translateY(30px); }
  50%      { transform: translateY(-30px); }
}
```

百分比是**动画时长的比例**,不是像素。浏览器在相邻关键帧之间插值——所以关键帧是「快照」,补间是浏览器的工作。`from`/`to` 等价于 `0%`/`100%`。

### animation 简写与八个子属性

```css
animation: bounce 1.2s ease-in-out 0s infinite alternate none running;
/*         name   dur  timing      delay count   direction fill  state */
```

| 子属性 | 常用值 | 作用 |
| --- | --- | --- |
| `animation-name` | 关键帧名 | 用哪套快照 |
| `animation-duration` | `1.2s` | 一轮多长 |
| `animation-timing-function` | `ease-in-out` | 每两个关键帧之间的缓动 |
| `animation-delay` | `0.3s` | 等多久开播(交错动画的核心) |
| `animation-iteration-count` | `3` / `infinite` | 播几轮 |
| `animation-direction` | `alternate` | 往返播,呼吸感的来源 |
| `animation-fill-mode` | `forwards` / `backwards` | 播完/播前停在哪 |
| `animation-play-state` | `paused` | 暂停(hover 暂停跑马灯就是它) |

### fill-mode:解决「跳回去」

演示里 iteration 设为 1 时,动画结束元素**瞬间跳回**初始样式——因为动画一结束,关键帧的样式就撤销了。

- `forwards`:结束后**停留在最后一帧**;
- `backwards`:开播**之前**就先套用第一帧(配合 delay 时至关重要,见 KA3);
- `both`:两头都要。

### 四个经典关键帧

```css
@keyframes spin  { to { transform: rotate(360deg); } }        /* 加载圈 */
@keyframes pulse { 50% { transform: scale(1.45); opacity: .55; } } /* 脉冲 */
@keyframes shake {                                             /* 错误提示 */
  20% { transform: translateX(-18px); } 40% { transform: translateX(14px); }
  60% { transform: translateX(-10px); } 80% { transform: translateX(6px);  }
}
```

`spin` 只写 `to` 也合法——`from` 缺省为元素当前样式。

## 代码剖析

演示的小球:

```css
.ball { animation: bounce 1.2s ease-in-out infinite alternate; }
```

注意 `alternate` 与关键帧写法的配合:如果关键帧本身已经是「下→上→下」(0/50/100),就用 `normal`;如果只写「下→上」(0/100),就用 `alternate` 让浏览器倒着播回来。两种写法等价,后者少一个关键帧。

## 练习与自测

1. 写一个「呼吸灯」:opacity 在 0.3–1 之间往返,2s 一轮,无限循环。
2. 把 shake 动画接到表单校验失败上(JS 加 class,动画结束后移除 class 以便下次再触发)。
3. 用 `animation-play-state: paused` 实现「hover 时暂停」的滚动跑马灯。
4. 自测:`animation-direction: alternate-reverse` 第一轮朝哪个方向播?

**参考答案要点.** 1) `@keyframes breathe { 50% { opacity: .3 } }` + `2s ease-in-out infinite`;2) 监听 `animationend` 移除 class;3) `.marquee:hover { animation-play-state: paused }`;4) 第一轮就倒着播(从 100% 到 0%)。
