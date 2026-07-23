/* =========================================================
   viz.jsx — live, interactive effect demos ("效果")
   ---------------------------------------------------------
   Dependency-free. Each chapter sets `viz: "<name>"` in
   data.jsx; the chapter page renders <Viz name={...} />.
   Every demo is the *real* effect built with plain CSS/JS,
   driven by sliders, and it prints the code it generates.
   ========================================================= */

function cssvar(name, fb) {
  try { const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim(); return v || fb; }
  catch (e) { return fb; }
}
const round = (x, n) => { const p = Math.pow(10, n || 0); return Math.round(x * p) / p; };

// Bilingual inline label helper (viz-local; the site language context).
function useL() {
  const lang = useLang();
  return (zh, en) => (lang === "zh" ? zh : en);
}

// A labelled slider.
function Slider({ label, min, max, step, value, onChange, unit, fmt }) {
  return (
    <label>
      <span>{label}</span>
      <input type="range" min={min} max={max} step={step || 1} value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))} />
      <span className="val">{fmt ? fmt(value) : value}{unit || ""}</span>
    </label>
  );
}
// A labelled <select>.
function Choice({ label, value, onChange, options }) {
  return (
    <label>
      <span>{label}</span>
      <select className="fx-select" value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((o) => <option key={o} value={o}>{o}</option>)}
      </select>
    </label>
  );
}
// Generated-code readout.
function CodeOut({ code }) {
  return <pre className="fx-code mono">{code}</pre>;
}

/* ============================================================
   TT1 · transitionLab — hover transition with tunable timing
   ============================================================ */
function TransitionLabViz() {
  const L = useL();
  const [dur, setDur] = React.useState(0.4);
  const [delay, setDelay] = React.useState(0);
  const [easing, setEasing] = React.useState("ease");
  const [hover, setHover] = React.useState(false);
  const style = {
    transition: `all ${dur}s ${easing} ${delay}s`,
    transform: hover ? "translateY(-10px) scale(1.04)" : "none",
    background: hover ? "var(--accent)" : "var(--primary)",
    color: hover ? "var(--accent-ink)" : "var(--primary-ink)",
    boxShadow: hover ? "0 18px 36px -14px rgba(0,0,0,.45)" : "0 2px 6px rgba(0,0,0,.15)",
  };
  const code = `.card {
  background: teal;
  transition: all ${dur}s ${easing}${delay ? ` ${delay}s` : ""};
}
.card:hover {
  background: orangered;
  transform: translateY(-10px) scale(1.04);
}`;
  return (
    <div>
      <div className="fx-stage">
        <div className="fx-tcard" style={style}
          onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}>
          {hover ? L("正在过渡……", "transitioning…") : L("把鼠标放上来", "hover me")}
        </div>
      </div>
      <div className="viz-ctrl">
        <Slider label="duration" min={0} max={2} step={0.05} value={dur} onChange={setDur} unit=" s" />
        <Slider label="delay" min={0} max={1} step={0.05} value={delay} onChange={setDelay} unit=" s" />
        <Choice label="easing" value={easing} onChange={setEasing}
          options={["ease", "linear", "ease-in", "ease-out", "ease-in-out", "cubic-bezier(.34,1.56,.64,1)"]} />
      </div>
      <CodeOut code={code} />
      <div className="viz-readout">
        {L("把 duration 拉到 0 秒——这就是没有 transition 时的「跳变」。", "Drag duration to 0 s — that snap is what no transition looks like.")}
      </div>
    </div>
  );
}

/* ============================================================
   TT2 · transform2d — compose translate/rotate/scale/skew
   ============================================================ */
function Transform2dViz() {
  const L = useL();
  const [tx, setTx] = React.useState(0);
  const [ty, setTy] = React.useState(0);
  const [rot, setRot] = React.useState(0);
  const [sc, setSc] = React.useState(1);
  const [skew, setSkew] = React.useState(0);
  const [origin, setOrigin] = React.useState("center");
  const tf = `translate(${tx}px, ${ty}px) rotate(${rot}deg) scale(${sc}) skewX(${skew}deg)`;
  const code = `.box {
  transform-origin: ${origin};
  transform: translate(${tx}px, ${ty}px)
             rotate(${rot}deg)
             scale(${sc})
             skewX(${skew}deg);
}`;
  return (
    <div>
      <div className="fx-stage fx-grid-bg" style={{ overflow: "hidden" }}>
        <div className="fx-ghost" />
        <div className="fx-tcard fx-abs" style={{ transform: tf, transformOrigin: origin, background: "var(--accent)", color: "var(--accent-ink)" }}>
          transform
        </div>
      </div>
      <div className="viz-ctrl">
        <Slider label="translateX" min={-120} max={120} value={tx} onChange={setTx} unit=" px" />
        <Slider label="translateY" min={-60} max={60} value={ty} onChange={setTy} unit=" px" />
        <Slider label="rotate" min={-180} max={180} value={rot} onChange={setRot} unit="°" />
        <Slider label="scale" min={0.3} max={2} step={0.05} value={sc} onChange={setSc} />
        <Slider label="skewX" min={-40} max={40} value={skew} onChange={setSkew} unit="°" />
        <Choice label="origin" value={origin} onChange={setOrigin}
          options={["center", "top left", "top right", "bottom left", "bottom right"]} />
      </div>
      <CodeOut code={code} />
      <div className="viz-readout">
        {L("虚线框是元素在文档流里的原位:transform 只动「画出来的像素」,不动布局。", "The dashed outline is the element's place in flow: transform moves the painted pixels, never the layout.")}
      </div>
    </div>
  );
}

/* ============================================================
   TT3 · flip3d — perspective + rotateY flip card
   ============================================================ */
function Flip3dViz() {
  const L = useL();
  const [persp, setPersp] = React.useState(800);
  const [deg, setDeg] = React.useState(0);
  const [auto, setAuto] = React.useState(true);
  const [flipped, setFlipped] = React.useState(false);
  const angle = auto ? (flipped ? 180 : 0) : deg;
  const code = `.scene { perspective: ${persp}px; }
.card {
  transform-style: preserve-3d;
  transition: transform .8s cubic-bezier(.34,1.2,.4,1);
  transform: rotateY(${auto ? (flipped ? 180 : 0) : deg}deg);
}
.face { backface-visibility: hidden; }
.face.back { transform: rotateY(180deg); }`;
  return (
    <div>
      <div className="fx-stage" style={{ perspective: persp + "px" }}>
        <div className="fx-flip" style={{ transform: `rotateY(${angle}deg)`, transition: auto ? "transform .8s cubic-bezier(.34,1.2,.4,1)" : "none" }}
          onClick={() => auto && setFlipped((f) => !f)}>
          <div className="fx-face fx-front">
            <span className="mono" style={{ fontSize: 11, letterSpacing: ".18em" }}>FRONT</span>
            <strong>{L("正面", "The front")}</strong>
            <span style={{ fontSize: 12, opacity: 0.75 }}>{auto ? L("点我翻转", "click to flip") : L("拖 rotateY 滑块", "drag rotateY")}</span>
          </div>
          <div className="fx-face fx-back">
            <span className="mono" style={{ fontSize: 11, letterSpacing: ".18em" }}>BACK</span>
            <strong>{L("背面", "The back")}</strong>
            <span style={{ fontSize: 12, opacity: 0.75 }}>backface-visibility: hidden</span>
          </div>
        </div>
      </div>
      <div className="viz-ctrl">
        <Slider label="perspective" min={200} max={2000} step={50} value={persp} onChange={setPersp} unit=" px" />
        <label>
          <span>{L("模式", "mode")}</span>
          <button className="btn fx-minibtn" onClick={() => setAuto((a) => !a)}>
            {auto ? L("点击翻转(自动)", "click-to-flip (auto)") : L("手动拖角度", "manual angle")}
          </button>
        </label>
        {!auto && <Slider label="rotateY" min={0} max={360} value={deg} onChange={setDeg} unit="°" />}
      </div>
      <CodeOut code={code} />
      <div className="viz-readout">
        {L("perspective 越小,镜头越贴近,3D 越夸张;拉到 2000px 几乎变成平行投影。", "Smaller perspective = camera closer = wilder 3D; at 2000 px it's nearly a parallel projection.")}
      </div>
    </div>
  );
}

/* ============================================================
   KA1 · keyframes — named animations with playback controls
   ============================================================ */
function KeyframesViz() {
  const L = useL();
  const [name, setName] = React.useState("fxBounce");
  const [dur, setDur] = React.useState(1.2);
  const [count, setCount] = React.useState("infinite");
  const [dir, setDir] = React.useState("normal");
  const [runId, setRunId] = React.useState(0);
  const code = `.ball {
  animation: ${name.replace("fx", "").toLowerCase()} ${dur}s ease-in-out ${count} ${dir};
}
@keyframes ${name.replace("fx", "").toLowerCase()} { /* ${L("见讲义", "see notes")} */ }`;
  return (
    <div>
      <div className="fx-stage" style={{ minHeight: 180 }}>
        <div key={runId} className="fx-ball" style={{ animation: `${name} ${dur}s ease-in-out ${count} ${dir}` }} />
      </div>
      <div className="viz-ctrl">
        <Choice label="@keyframes" value={name} onChange={setName} options={["fxBounce", "fxPulse", "fxSpin", "fxShake"]} />
        <Slider label="duration" min={0.2} max={4} step={0.1} value={dur} onChange={setDur} unit=" s" />
        <Choice label="iteration" value={count} onChange={setCount} options={["1", "3", "infinite"]} />
        <Choice label="direction" value={dir} onChange={setDir} options={["normal", "reverse", "alternate", "alternate-reverse"]} />
        <label>
          <span>{L("重播", "replay")}</span>
          <button className="btn fx-minibtn" onClick={() => setRunId((x) => x + 1)}>▶ {L("重新播放", "restart")}</button>
        </label>
      </div>
      <CodeOut code={code} />
      <div className="viz-readout">
        {L("把 iteration 设为 1 再点重播:动画结束会「跳回」初始态——这正是 fill-mode 要解决的问题。", "Set iteration to 1 and hit restart: the ball snaps back when done — exactly the problem fill-mode solves.")}
      </div>
    </div>
  );
}

/* ============================================================
   KA2 · easing — cubic-bezier editor with curve + live race
   ============================================================ */
function EasingViz() {
  const L = useL();
  const [x1, setX1] = React.useState(0.34);
  const [y1, setY1] = React.useState(1.56);
  const [x2, setX2] = React.useState(0.64);
  const [y2, setY2] = React.useState(1);
  const [runId, setRunId] = React.useState(0);
  const ref = React.useRef(null);
  const bez = `cubic-bezier(${x1}, ${y1}, ${x2}, ${y2})`;
  const presets = {
    "ease":        [0.25, 0.1, 0.25, 1],
    "ease-in":     [0.42, 0, 1, 1],
    "ease-out":    [0, 0, 0.58, 1],
    "ease-in-out": [0.42, 0, 0.58, 1],
    "bounce":      [0.34, 1.56, 0.64, 1],
  };
  React.useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const dpr = window.devicePixelRatio || 1;
    const W = cv.clientWidth || 300, H = 220;
    cv.width = W * dpr; cv.height = H * dpr;
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    const pad = 30, gw = W - pad * 2, gh = 120;
    const oy = H - 60, ox = pad;
    const X = (t) => ox + t * gw;
    const Y = (p) => oy - p * gh;
    ctx.strokeStyle = cssvar("--hairline-strong", "#0003"); ctx.lineWidth = 1;
    ctx.strokeRect(ox, oy - gh, gw, gh);
    ctx.setLineDash([3, 4]);
    ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(1), Y(1)); ctx.stroke();
    ctx.setLineDash([]);
    // control handles
    ctx.strokeStyle = cssvar("--muted", "#888");
    ctx.beginPath(); ctx.moveTo(X(0), Y(0)); ctx.lineTo(X(x1), Y(y1)); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(X(1), Y(1)); ctx.lineTo(X(x2), Y(y2)); ctx.stroke();
    // the curve
    ctx.strokeStyle = cssvar("--accent", "#f40"); ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(X(0), Y(0));
    for (let i = 1; i <= 60; i++) {
      const t = i / 60, mt = 1 - t;
      const bx = 3 * mt * mt * t * x1 + 3 * mt * t * t * x2 + t * t * t;
      const by = 3 * mt * mt * t * y1 + 3 * mt * t * t * y2 + t * t * t;
      ctx.lineTo(X(bx), Y(by));
    }
    ctx.stroke();
    [[x1, y1], [x2, y2]].forEach(([px, py]) => {
      ctx.fillStyle = cssvar("--primary", "#155");
      ctx.beginPath(); ctx.arc(X(px), Y(py), 5, 0, Math.PI * 2); ctx.fill();
    });
    ctx.fillStyle = cssvar("--muted", "#888"); ctx.font = "11px 'JetBrains Mono', monospace";
    ctx.fillText(L("时间 →", "time →"), X(1) - 46, oy + 16);
    ctx.save(); ctx.translate(ox - 10, Y(1) + 54); ctx.rotate(-Math.PI / 2);
    ctx.fillText(L("进度 →", "progress →"), 0, 0); ctx.restore();
  }, [x1, y1, x2, y2, L]);
  return (
    <div>
      <div className="fx-easing-wrap">
        <canvas ref={ref} className="viz-canvas" style={{ width: "100%", height: 220, display: "block" }} />
        <div>
          <div className="fx-lane" key={runId}>
            <div className="fx-runner" style={{ animation: `fxRun 1.6s ${bez} infinite` }} />
          </div>
          <div className="fx-lane" key={"lin" + runId}>
            <div className="fx-runner lin" style={{ animation: "fxRun 1.6s linear infinite" }} />
            <span className="fx-lane-tag mono">linear</span>
          </div>
        </div>
      </div>
      <div className="viz-ctrl">
        <Slider label="x1" min={0} max={1} step={0.01} value={x1} onChange={setX1} />
        <Slider label="y1" min={-1} max={2} step={0.01} value={y1} onChange={setY1} />
        <Slider label="x2" min={0} max={1} step={0.01} value={x2} onChange={setX2} />
        <Slider label="y2" min={-1} max={2} step={0.01} value={y2} onChange={setY2} />
        <label>
          <span>{L("预设", "presets")}</span>
          <span style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
            {Object.entries(presets).map(([k, v]) => (
              <button key={k} className="btn fx-minibtn" onClick={() => { setX1(v[0]); setY1(v[1]); setX2(v[2]); setY2(v[3]); setRunId((x) => x + 1); }}>{k}</button>
            ))}
          </span>
        </label>
      </div>
      <CodeOut code={`transition-timing-function: ${bez};`} />
      <div className="viz-readout">
        {L("y1 或 y2 超出 0–1 时曲线冲出方框——那就是「回弹」:进度先超过 100% 再落回来。", "Push y1 or y2 outside 0–1 and the curve escapes the box — that's overshoot: progress passes 100 % and settles back.")}
      </div>
    </div>
  );
}

/* ============================================================
   KA3 · stagger — per-item delay choreography
   ============================================================ */
function StaggerViz() {
  const L = useL();
  const [gap, setGap] = React.useState(80);
  const [dur, setDur] = React.useState(0.5);
  const [n, setN] = React.useState(8);
  const [runId, setRunId] = React.useState(0);
  const code = `.item {
  opacity: 0;
  animation: rise ${dur}s ease-out forwards;
  animation-delay: calc(var(--i) * ${gap}ms);
}
<li style="--i: 0">…</li>
<li style="--i: 1">…</li>`;
  return (
    <div>
      <div className="fx-stage" style={{ alignItems: "stretch" }}>
        <div className="fx-stagger" key={runId}>
          {Array.from({ length: n }).map((_, i) => (
            <div key={i} className="fx-sitem" style={{ animationDuration: dur + "s", animationDelay: (i * gap) + "ms" }}>
              <span className="mono" style={{ opacity: 0.5, fontSize: 11 }}>{String(i + 1).padStart(2, "0")}</span>
              <span>{L("列表项", "list item")}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="viz-ctrl">
        <Slider label={L("间隔", "gap")} min={0} max={300} step={10} value={gap} onChange={setGap} unit=" ms" />
        <Slider label="duration" min={0.2} max={1.5} step={0.05} value={dur} onChange={setDur} unit=" s" />
        <Slider label={L("数量", "items")} min={3} max={12} value={n} onChange={setN} />
        <label>
          <span>{L("重播", "replay")}</span>
          <button className="btn fx-minibtn" onClick={() => setRunId((x) => x + 1)}>▶ {L("重新入场", "re-enter")}</button>
        </label>
      </div>
      <CodeOut code={code} />
      <div className="viz-readout">
        {L("把间隔调到 0 看「一起砸下来」,调到 300ms 又太拖沓——60–120ms 是节奏的甜区。", "Gap 0 ms: everything dumps at once. 300 ms: it drags. The rhythmic sweet spot sits at 60–120 ms.")}
      </div>
    </div>
  );
}

/* ============================================================
   VE1 · shadowGlass — box-shadow lab + glassmorphism
   ============================================================ */
function ShadowGlassViz() {
  const L = useL();
  const [sy, setSy] = React.useState(12);
  const [blur, setBlur] = React.useState(28);
  const [spread, setSpread] = React.useState(-8);
  const [alpha, setAlpha] = React.useState(0.35);
  const [glass, setGlass] = React.useState(8);
  const shadow = `0 ${sy}px ${blur}px ${spread}px rgba(0,0,0,${alpha})`;
  const code = `.card  { box-shadow: ${shadow}; }
.glass {
  background: rgba(255,255,255,.14);
  backdrop-filter: blur(${glass}px);
  border: 1px solid rgba(255,255,255,.3);
}`;
  return (
    <div>
      <div className="fx-stage fx-scenic">
        <div className="fx-shadow-card" style={{ boxShadow: shadow }}>
          box-shadow
        </div>
        <div className="fx-glass-card" style={{ backdropFilter: `blur(${glass}px)`, WebkitBackdropFilter: `blur(${glass}px)` }}>
          {L("玻璃拟态", "glassmorphism")}
        </div>
      </div>
      <div className="viz-ctrl">
        <Slider label="offset-y" min={0} max={40} value={sy} onChange={setSy} unit=" px" />
        <Slider label="blur" min={0} max={80} value={blur} onChange={setBlur} unit=" px" />
        <Slider label="spread" min={-24} max={24} value={spread} onChange={setSpread} unit=" px" />
        <Slider label="alpha" min={0} max={0.8} step={0.05} value={alpha} onChange={setAlpha} />
        <Slider label="backdrop blur" min={0} max={24} value={glass} onChange={setGlass} unit=" px" />
      </div>
      <CodeOut code={code} />
      <div className="viz-readout">
        {L("负的 spread 让影子比卡片小一圈,是「柔和悬浮」的秘诀;backdrop 模糊的是卡片后面的东西,而非卡片本身。", "Negative spread keeps the shadow tucked under the card — the soft-float secret. backdrop-filter blurs what's behind the card, not the card itself.")}
      </div>
    </div>
  );
}

/* ============================================================
   VE2 · filterBlend — filter chain + mix-blend-mode
   ============================================================ */
function FilterBlendViz() {
  const L = useL();
  const [blur, setBlur] = React.useState(0);
  const [sat, setSat] = React.useState(1.2);
  const [hue, setHue] = React.useState(0);
  const [contrast, setContrast] = React.useState(1);
  const [gray, setGray] = React.useState(0);
  const [blend, setBlend] = React.useState("multiply");
  const filter = `blur(${blur}px) saturate(${sat}) hue-rotate(${hue}deg) contrast(${contrast}) grayscale(${gray})`;
  const code = `.art    { filter: ${filter}; }
.circle { mix-blend-mode: ${blend}; }`;
  return (
    <div>
      <div className="fx-stage" style={{ gap: 24, flexWrap: "wrap" }}>
        <div className="fx-art" style={{ filter }} />
        <div className="fx-blend-box">
          <div className="fx-circle c1" style={{ mixBlendMode: blend }} />
          <div className="fx-circle c2" style={{ mixBlendMode: blend }} />
          <div className="fx-circle c3" style={{ mixBlendMode: blend }} />
        </div>
      </div>
      <div className="viz-ctrl">
        <Slider label="blur" min={0} max={12} step={0.5} value={blur} onChange={setBlur} unit=" px" />
        <Slider label="saturate" min={0} max={3} step={0.1} value={sat} onChange={setSat} />
        <Slider label="hue-rotate" min={0} max={360} value={hue} onChange={setHue} unit="°" />
        <Slider label="contrast" min={0.3} max={2.5} step={0.1} value={contrast} onChange={setContrast} />
        <Slider label="grayscale" min={0} max={1} step={0.05} value={gray} onChange={setGray} />
        <Choice label="mix-blend-mode" value={blend} onChange={setBlend}
          options={["normal", "multiply", "screen", "overlay", "difference", "color-dodge", "exclusion"]} />
      </div>
      <CodeOut code={code} />
      <div className="viz-readout">
        {L("左:滤镜链作用于整块「海报」。右:三个纯色圆用混合模式互相运算——multiply 越叠越深,screen 越叠越亮。", "Left: the filter chain processes the whole 'poster'. Right: three solid circles blend with each other — multiply darkens where they stack, screen brightens.")}
      </div>
    </div>
  );
}

/* ============================================================
   VE3 · gradientText — animated gradient poured into type
   ============================================================ */
function GradientTextViz() {
  const L = useL();
  const [angle, setAngle] = React.useState(100);
  const [speed, setSpeed] = React.useState(3);
  const [size, setSize] = React.useState(300);
  const grad = `linear-gradient(${angle}deg, #ff4d1f, #ffb347, #4fbab1, #ff4d1f)`;
  const code = `.shimmer {
  background: linear-gradient(${angle}deg,
    #ff4d1f, #ffb347, #4fbab1, #ff4d1f);
  background-size: ${size}% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: slide ${speed}s linear infinite;
}
@keyframes slide { to { background-position: ${size}% 0; } }`;
  return (
    <div>
      <div className="fx-stage" style={{ flexDirection: "column", gap: 18 }}>
        <div className="fx-gtext" style={{
          backgroundImage: grad,
          backgroundSize: `${size}% 100%`,
          animationDuration: speed + "s",
        }}>
          {L("流光文字", "SHIMMER")}
        </div>
        <div className="fx-skel" style={{ animationDuration: speed + "s" }} />
      </div>
      <div className="viz-ctrl">
        <Slider label="angle" min={0} max={360} value={angle} onChange={setAngle} unit="°" />
        <Slider label="speed" min={0.5} max={8} step={0.5} value={speed} onChange={setSpeed} unit=" s" />
        <Slider label="background-size" min={100} max={600} step={20} value={size} onChange={setSize} unit=" %" />
      </div>
      <CodeOut code={code} />
      <div className="viz-readout">
        {L("下面那条灰色骨架屏用的是同一招:超宽渐变 + background-position 滑动。", "The grey skeleton bar below uses the very same trick: an oversized gradient slid with background-position.")}
      </div>
    </div>
  );
}

/* ============================================================
   JS1 · scrollReveal — IntersectionObserver + progress bar
   ============================================================ */
function ScrollRevealViz() {
  const L = useL();
  const [dist, setDist] = React.useState(28);
  const [thresh, setThresh] = React.useState(0.25);
  const [runId, setRunId] = React.useState(0);
  const boxRef = React.useRef(null);
  const [prog, setProg] = React.useState(0);
  React.useEffect(() => {
    const box = boxRef.current; if (!box) return;
    const items = box.querySelectorAll(".fx-reveal");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in"); });
    }, { root: box, threshold: thresh });
    items.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [thresh, runId]);
  const onScroll = () => {
    const el = boxRef.current; if (!el) return;
    setProg(el.scrollTop / (el.scrollHeight - el.clientHeight));
  };
  const code = `const io = new IntersectionObserver(entries => {
  for (const e of entries)
    if (e.isIntersecting) e.target.classList.add("in");
}, { threshold: ${thresh} });
/* CSS */
.reveal    { opacity: 0; transform: translateY(${dist}px);
             transition: .6s ease-out; }
.reveal.in { opacity: 1; transform: none; }`;
  return (
    <div>
      <div className="fx-scrollwrap" key={runId}>
        <div className="fx-progress"><div style={{ width: (prog * 100) + "%" }} /></div>
        <div className="fx-scrollbox" ref={boxRef} onScroll={onScroll}>
          <p className="mono" style={{ fontSize: 11, opacity: 0.5, margin: "6px 2px 14px" }}>▼ {L("在这个框里往下滚动", "scroll inside this box")}</p>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="fx-reveal" style={{ transform: `translateY(${dist}px)` }}>
              <span className="mono" style={{ opacity: 0.5 }}>{String(i + 1).padStart(2, "0")}</span>
              <div>
                <strong>{L("入场卡片", "Revealed card")} {i + 1}</strong>
                <div style={{ fontSize: 12.5, opacity: 0.65 }}>{L("滚入视口时淡入并上移。", "Fades in and rises as it enters the viewport.")}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="viz-ctrl">
        <Slider label={L("上移距离", "distance")} min={0} max={80} value={dist} onChange={setDist} unit=" px" />
        <Slider label="threshold" min={0} max={0.9} step={0.05} value={thresh} onChange={setThresh} />
        <label>
          <span>{L("重置", "reset")}</span>
          <button className="btn fx-minibtn" onClick={() => setRunId((x) => x + 1)}>↺ {L("重新开始", "start over")}</button>
        </label>
      </div>
      <CodeOut code={code} />
      <div className="viz-readout">
        {L("注意分工:JS 只加一个 class,位移与淡入仍由 CSS transition 完成。顶部细条是滚动进度。", "Note the split: JS only adds a class; the motion is still a CSS transition. The thin bar on top is scroll progress.")}
      </div>
    </div>
  );
}

/* ============================================================
   JS2 · mouseTilt — pointer-driven 3D tilt + spotlight
   ============================================================ */
function MouseTiltViz() {
  const L = useL();
  const [maxDeg, setMaxDeg] = React.useState(14);
  const [spot, setSpot] = React.useState(160);
  const ref = React.useRef(null);
  const [st, setSt] = React.useState({ rx: 0, ry: 0, mx: 50, my: 50, on: false });
  const onMove = (e) => {
    const r = ref.current.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width * 2 - 1;   // −1 … 1
    const ny = (e.clientY - r.top) / r.height * 2 - 1;
    setSt({ rx: -ny * maxDeg, ry: nx * maxDeg, mx: (nx + 1) * 50, my: (ny + 1) * 50, on: true });
  };
  const code = `el.addEventListener("pointermove", e => {
  const r = el.getBoundingClientRect();
  const nx = (e.clientX - r.left) / r.width  * 2 - 1;
  const ny = (e.clientY - r.top)  / r.height * 2 - 1;
  el.style.transform =
    \`perspective(700px) rotateX(\${-ny * ${maxDeg}}deg)
                        rotateY(\${ nx * ${maxDeg}}deg)\`;
  el.style.setProperty("--mx", \`\${(nx+1)*50}%\`);
  el.style.setProperty("--my", \`\${(ny+1)*50}%\`);
});`;
  return (
    <div>
      <div className="fx-stage" style={{ minHeight: 240 }}>
        <div ref={ref} className="fx-tilt"
          onPointerMove={onMove}
          onPointerLeave={() => setSt({ rx: 0, ry: 0, mx: 50, my: 50, on: false })}
          style={{
            transform: `perspective(700px) rotateX(${st.rx}deg) rotateY(${st.ry}deg)`,
            transition: st.on ? "transform .06s linear" : "transform .5s ease",
          }}>
          <div className="fx-spot" style={{
            background: `radial-gradient(${spot}px circle at ${st.mx}% ${st.my}%, rgba(255,255,255,.28), transparent 70%)`,
          }} />
          <span className="mono" style={{ fontSize: 11, letterSpacing: ".16em", opacity: 0.7 }}>POINTER → SIGNAL</span>
          <strong style={{ fontSize: 20 }}>{L("在卡片上移动鼠标", "Move the pointer over me")}</strong>
          <span style={{ fontSize: 12.5, opacity: 0.7 }}>rotateX {round(st.rx, 1)}° · rotateY {round(st.ry, 1)}°</span>
        </div>
      </div>
      <div className="viz-ctrl">
        <Slider label={L("最大倾角", "max tilt")} min={0} max={30} value={maxDeg} onChange={setMaxDeg} unit="°" />
        <Slider label={L("聚光半径", "spotlight")} min={60} max={320} step={10} value={spot} onChange={setSpot} unit=" px" />
      </div>
      <CodeOut code={code} />
      <div className="viz-readout">
        {L("整条管线:坐标归一化(−1…1)→ 线性映射到角度 → 写回 transform 与 --mx/--my。所有交互特效都是这三步。", "The whole pipeline: normalize (−1…1) → map linearly onto angles → write back into transform and --mx/--my. Every pointer effect is those three steps.")}
      </div>
    </div>
  );
}

/* ============================================================
   JS3 · particles — canvas particle field with linking
   ============================================================ */
function ParticlesViz() {
  const L = useL();
  const [count, setCount] = React.useState(70);
  const [speed, setSpeed] = React.useState(0.6);
  const [dist, setDist] = React.useState(110);
  const ref = React.useRef(null);
  React.useEffect(() => {
    const cv = ref.current; if (!cv) return;
    const dpr = window.devicePixelRatio || 1;
    const W = cv.clientWidth || 560, H = 300;
    cv.width = W * dpr; cv.height = H * dpr;
    const ctx = cv.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const ps = Array.from({ length: count }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      vx: (Math.random() - 0.5) * 2 * speed, vy: (Math.random() - 0.5) * 2 * speed,
    }));
    let raf;
    const step = () => {
      const accent = cssvar("--accent", "#ff4d1f");
      const ink = cssvar("--ink", "#141414");
      ctx.clearRect(0, 0, W, H);
      for (const p of ps) {
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      }
      ctx.lineWidth = 1;
      for (let i = 0; i < ps.length; i++) {
        for (let j = i + 1; j < ps.length; j++) {
          const dx = ps[i].x - ps[j].x, dy = ps[i].y - ps[j].y;
          const d = Math.hypot(dx, dy);
          if (d < dist) {
            ctx.globalAlpha = (1 - d / dist) * 0.5;
            ctx.strokeStyle = ink;
            ctx.beginPath(); ctx.moveTo(ps[i].x, ps[i].y); ctx.lineTo(ps[j].x, ps[j].y); ctx.stroke();
          }
        }
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = accent;
      for (const p of ps) { ctx.beginPath(); ctx.arc(p.x, p.y, 2.2, 0, Math.PI * 2); ctx.fill(); }
      raf = requestAnimationFrame(step);
    };
    step();
    return () => cancelAnimationFrame(raf);
  }, [count, speed, dist]);
  const code = `function step() {
  ctx.clearRect(0, 0, W, H);
  for (const p of ps) {           // update
    p.x += p.vx; p.y += p.vy;
    if (p.x < 0 || p.x > W) p.vx *= -1;
    if (p.y < 0 || p.y > H) p.vy *= -1;
  }
  /* link pairs closer than ${dist}px, alpha ∝ closeness */
  requestAnimationFrame(step);    // next frame
}`;
  return (
    <div>
      <canvas ref={ref} className="viz-canvas" style={{ width: "100%", height: 300, display: "block" }} />
      <div className="viz-ctrl">
        <Slider label={L("粒子数", "count")} min={10} max={160} value={count} onChange={setCount} />
        <Slider label={L("速度", "speed")} min={0.1} max={2} step={0.1} value={speed} onChange={setSpeed} />
        <Slider label={L("连线距离", "link dist")} min={40} max={200} value={dist} onChange={setDist} unit=" px" />
      </div>
      <CodeOut code={code} />
      <div className="viz-readout">
        {L("把粒子数拉满:连线检测是 O(n²),160 个粒子就是一万多次距离计算/帧——这就是规模上限的由来。", "Max out the count: linking is O(n²), so 160 particles already means 10 000+ distance checks per frame — that's where the scale ceiling comes from.")}
      </div>
    </div>
  );
}

/* ---------------- registry & dispatch ---------------- */
const VIZ = {
  transitionLab: () => <TransitionLabViz />,
  transform2d:   () => <Transform2dViz />,
  flip3d:        () => <Flip3dViz />,
  keyframes:     () => <KeyframesViz />,
  easing:        () => <EasingViz />,
  stagger:       () => <StaggerViz />,
  shadowGlass:   () => <ShadowGlassViz />,
  filterBlend:   () => <FilterBlendViz />,
  gradientText:  () => <GradientTextViz />,
  scrollReveal:  () => <ScrollRevealViz />,
  mouseTilt:     () => <MouseTiltViz />,
  particles:     () => <ParticlesViz />,
};

function Viz({ name }) {
  const names = (Array.isArray(name) ? name : [name]).filter((n) => VIZ[n]);
  if (!names.length) return null;
  return (
    <>
      {names.map((n) => <div className="viz" key={n}>{VIZ[n]()}</div>)}
    </>
  );
}

window.Viz = Viz;
