/* Interactive formula labs for the paper detail pages.
   Each lab is a K.demo block: sliders on the left, a canvas that redraws on input. The maths on screen is the paper's
   own equation; where a curve is illustrative (not measured) the hint says so. */
(() => {
  const TAU = Math.PI * 2, DEG = Math.PI / 180;

  /* a canvas keeps the theme it was painted in: repaint every live lab when the colour scheme flips */
  const redraws = new Set();
  (() => {
    const mq = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)');
    if (!mq) return;
    const on = () => redraws.forEach(fn => { try { fn(); } catch (e) { } });
    if (mq.addEventListener) mq.addEventListener('change', on); else if (mq.addListener) mq.addListener(on);
  })();

  /* one demo + canvas + controls; redraw only when an input changed or the column resized */
  function lab(host, title, hint, h, draw) {
    const d = K.demo(host, '动手', title, hint);
    const cv = K.canvas(d, 0, h);
    const ctl = K.box(d, 'controls');
    let dirty = true, lastW = -1;
    const api = { d, cv, ctl, redraw() { dirty = true; } };
    redraws.add(api.redraw);
    K.loop(() => {
      if (!d.offsetParent) return;
      const w = cv.wrap.clientWidth || 600;
      if (!dirty && w === lastW) return;
      lastW = w; dirty = false;
      const o = cv.fit(), c = K.col();
      o.ctx.fillStyle = c.panel; o.ctx.fillRect(0, 0, o.w, o.h);
      draw(o.ctx, o.w, o.h, api, c);
    });
    return api;
  }

  function put(ctx, s, x, y, color, font, align) {
    ctx.save();
    ctx.fillStyle = color;
    ctx.font = font || '12px "Noto Sans SC", sans-serif';
    ctx.textAlign = align || 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText(s, x, y);
    ctx.restore();
  }
  function bar(ctx, x, y, w, h, color, r) {
    if (w <= 0 || h <= 0) return;
    const rr = Math.min(r == null ? 5 : r, h / 2, w / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y); ctx.lineTo(x + w - rr, y); ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr); ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h); ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr); ctx.quadraticCurveTo(x, y, x + rr, y); ctx.closePath();
    ctx.fillStyle = color; ctx.fill();
  }
  const pct = v => Math.round(v * 100) + '%';

  /* ---------- paper 2 · Hwangbo 2017 ---------- */

  /* 1. cost weights: r_t = 4e-3|p| + 2e-4|a| + 3e-4|w| + 5e-4|v| */
  K.paperLabCost = function (host) {
    const WP = 4e-3, WA = 2e-4, WW = 3e-4, WV = 5e-4;
    const st = { p: 1, v: 0.5, w: 1, a: 0.5 };
    const api = lab(host, '代价函数配比器：位置项为什么压倒一切',
      '拖动四个量，看每一步的代价 r<sub>t</sub> 里四个权重各占多少。论文的系数是固定的，你能调的是“飞机此刻处在什么状态”。', 250,
      (ctx, W, H, self, c) => {
        const terms = [
          { k: '位置 ‖p‖', v: WP * st.p, col: c.acc, txt: '4×10⁻³ · ' + st.p.toFixed(2) + ' m' },
          { k: '线速度 ‖v‖', v: WV * st.v, col: c.b, txt: '5×10⁻⁴ · ' + st.v.toFixed(2) + ' m/s' },
          { k: '角速度 ‖ω‖', v: WW * st.w, col: c.warn, txt: '3×10⁻⁴ · ' + st.w.toFixed(2) + ' rad/s' },
          { k: '动作 ‖a‖', v: WA * st.a, col: c.soft, txt: '2×10⁻⁴ · ' + st.a.toFixed(1) + ' N' },
        ];
        const total = terms.reduce((s, t) => s + t.v, 0) || 1e-9;
        const x0 = 18, bw = W - 36, y0 = 26, bh = 34;
        let x = x0;
        terms.forEach(t => {
          const w = Math.max(0, t.v / total * bw);
          bar(ctx, x, y0, w, bh, t.col, 4);
          x += w;
        });
        ctx.strokeStyle = c.line; ctx.lineWidth = 1;
        ctx.strokeRect(x0, y0, bw, bh);
        put(ctx, '每步代价 r_t = ' + total.toFixed(5), x0, y0 - 10, c.ink, '600 13px "JetBrains Mono", monospace');
        terms.forEach((t, i) => {
          const y = y0 + bh + 30 + i * 26;
          ctx.fillStyle = t.col; ctx.fillRect(x0, y - 9, 10, 10);
          put(ctx, t.k, x0 + 16, y, c.ink, '13px "Noto Sans SC", sans-serif');
          put(ctx, t.txt, x0 + 110, y, c.soft, '12px "JetBrains Mono", monospace');
          put(ctx, pct(t.v / total), W - 18, y, t.col, '600 13px "JetBrains Mono", monospace', 'right');
        });
        put(ctx, '位置项占 ' + pct(terms[0].v / total) + '：只要还有 1 m 的偏差，其它三项加起来也很难撼动它。',
          x0, H - 10, c.soft, '12.5px "Noto Sans SC", sans-serif');
      });
    const add = (id, label, key, min, max, step, value) => {
      const s = K.slider(api.ctl, { id, label, min, max, step, value, fmt: v => v.toFixed(2) });
      s.el.querySelector('input').addEventListener('input', () => { st[key] = s.v; api.redraw(); });
    };
    add('p2c-p', '位置误差 ‖p‖', 'p', 0, 3, 0.05, 1);
    add('p2c-v', '线速度 ‖v‖', 'v', 0, 3, 0.05, 0.5);
    add('p2c-w', '角速度 ‖ω‖', 'w', 0, 5, 0.1, 1);
    add('p2c-a', '动作 ‖a‖（推力）', 'a', 0, 5, 0.1, 0.5);
    const preset = (p, v, w, a) => { st.p = p; st.v = v; st.w = w; st.a = a; api.redraw(); };
    const br = K.box(api.ctl, 'btnrow');
    K.btn(br, '悬停微抖', () => preset(0.02, 0.1, 0.5, 0.2));
    K.btn(br, '高速穿过', () => preset(0.3, 3, 4, 3));
    K.btn(br, '回到原点', () => preset(0.1, 0.05, 0.2, 0.2));
    return api;
  };

  /* 2. state representation: matrix / quaternion / euler */
  K.paperLabAttitude = function (host) {
    const st = { mode: 'mat', th: 135 };
    const api = lab(host, '姿态怎么喂给网络：9 个数、4 个数、3 个数',
      '拖动角度：同一个旋转，三种表示。四元数在 180° 之后会同时出现 q 与 −q 两个输入；旋转矩阵只有一种写法，但要用 9 个数。', 270,
      (ctx, W, H, self, c) => {
        const th = st.th * DEG;
        const cx = Math.min(150, Math.max(110, W * 0.2)), cy = H * 0.44;
        // world frame
        ctx.save(); ctx.globalAlpha = 0.45; ctx.strokeStyle = c.soft; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(cx - 84, cy); ctx.lineTo(cx + 84, cy);
        ctx.moveTo(cx, cy - 84); ctx.lineTo(cx, cy + 84); ctx.stroke(); ctx.restore();
        // body, rotated about the vertical (yaw)
        ctx.save(); ctx.translate(cx, cy); ctx.rotate(th);
        ctx.strokeStyle = c.soft; ctx.lineWidth = 5; ctx.lineCap = 'round';
        [Math.PI / 4, 3 * Math.PI / 4, 5 * Math.PI / 4, 7 * Math.PI / 4].forEach(a => {
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 46, Math.sin(a) * 46); ctx.stroke();
          ctx.beginPath(); ctx.arc(Math.cos(a) * 54, Math.sin(a) * 54, 14, 0, TAU);
          ctx.strokeStyle = c.acc; ctx.lineWidth = 2.4; ctx.stroke();
          ctx.strokeStyle = c.soft; ctx.lineWidth = 5;
        });
        ctx.fillStyle = c.ink; ctx.fillRect(-8, -8, 16, 16);
        ctx.fillStyle = c.warn; ctx.beginPath(); ctx.moveTo(0, -19); ctx.lineTo(-6, -7); ctx.lineTo(6, -7); ctx.closePath(); ctx.fill();
        ctx.restore();
        // angle arc
        ctx.strokeStyle = c.warn; ctx.lineWidth = 1.4; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.arc(cx, cy, 76, 0, th, th > 0); ctx.stroke(); ctx.setLineDash([]);
        put(ctx, 'θ = ' + st.th.toFixed(0) + '°', cx + 84, cy - 84, c.warn, '600 12px "JetBrains Mono", monospace', 'center');

        const x = Math.min(300, Math.max(232, W * 0.42));
        if (st.mode === 'mat') {
          const co = Math.cos(th), si = Math.sin(th);
          const m = [co, 0, si, 0, 1, 0, -si, 0, co];
          put(ctx, '旋转矩阵 R（9 个数）', x, 30, c.ink, '600 13px "Noto Sans SC", sans-serif');
          for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
            const v = m[i * 3 + j], bx = x + j * 78, by = 48 + i * 34;
            ctx.strokeStyle = c.line; ctx.lineWidth = 1; ctx.strokeRect(bx, by, 70, 28);
            put(ctx, (v >= 0 ? ' ' : '') + v.toFixed(2), bx + 35, by + 19, v < -1e-6 ? c.warn : c.ink, '12.5px "JetBrains Mono", monospace', 'center');
          }
          put(ctx, '同一个旋转只有一种写法；冗余 6 个自由度，换来连续。', x, 48 + 3 * 34 + 18, c.soft, '12.5px "Noto Sans SC", sans-serif');
        } else if (st.mode === 'quat') {
          const q = [Math.cos(th / 2), 0, Math.sin(th / 2), 0];
          put(ctx, '单位四元数 q（4 个数）', x, 30, c.ink, '600 13px "Noto Sans SC", sans-serif');
          ['w', 'x', 'y', 'z'].forEach((n, i) => {
            const bx = x + i * 86;
            ctx.strokeStyle = c.line; ctx.lineWidth = 1; ctx.strokeRect(bx, 48, 78, 28);
            put(ctx, q[i].toFixed(2), bx + 39, 67, q[i] < -1e-6 ? c.warn : c.ink, '12.5px "JetBrains Mono", monospace', 'center');
            put(ctx, n, bx + 39, 92, c.soft, '12px "JetBrains Mono", monospace', 'center');
          });
          const flip = st.th > 180;
          put(ctx, 'q = (cos θ/2, 0, sin θ/2, 0)' + (flip ? '，w < 0' : ''), x, 124, c.ink, '12.5px "JetBrains Mono", monospace');
          put(ctx, flip ? 'θ > 180°：q 与 −q 是同一个旋转，两套符号都得学。' : 'θ ≤ 180°：还没翻转，但这只是 S³ 的一半。',
            x, 148, flip ? c.warn : c.soft, '12.5px "Noto Sans SC", sans-serif');
        } else {
          put(ctx, '欧拉角（3 个数）', x, 30, c.ink, '600 13px "Noto Sans SC", sans-serif');
          const e = [0, 0, st.th];
          ['滚转 φ', '俯仰 θ', '偏航 ψ'].forEach((n, i) => {
            const bx = x + i * 86;
            ctx.strokeStyle = c.line; ctx.lineWidth = 1; ctx.strokeRect(bx, 48, 78, 28);
            put(ctx, e[i].toFixed(0) + '°', bx + 39, 67, c.ink, '12.5px "JetBrains Mono", monospace', 'center');
            put(ctx, n, bx + 39, 92, c.soft, '12px "Noto Sans SC", sans-serif', 'center');
          });
          put(ctx, 'ψ = 360° 与 ψ = 0° 是同一个姿态，数值却跳回 0。', x, 124, c.soft, '12.5px "Noto Sans SC", sans-serif');
          put(ctx, '俯仰到 ±90° 时，滚转与偏航无法区分（万向锁）。', x, 148, c.warn, '12.5px "Noto Sans SC", sans-serif');
        }
      });
    K.seg(api.ctl, {
      label: '姿态表示', options: [['mat', '旋转矩阵 9'], ['quat', '四元数 4'], ['euler', '欧拉角 3']], value: 'mat',
      on: v => { st.mode = v; api.redraw(); }
    });
    const s = K.slider(api.ctl, { id: 'p2-at-th', label: '绕机体 z 轴转 θ', min: 0, max: 360, step: 1, value: 135, fmt: v => v.toFixed(0) + '°' });
    s.el.querySelector('input').addEventListener('input', () => { st.th = s.v; api.redraw(); });
    return api;
  };

  /* 3. PD scaffold torque */
  K.paperLabPD = function (host) {
    const st = { th: 90, w: 2.5, z: false };
    const api = lab(host, 'PD 脚手架：力矩与角度成正比',
      '拖动姿态误差与角速度：这是训练时那个辅助 PD 的输出。它没有饱和、没有记忆，只是把角度和角速度线性换成力矩。', 280,
      (ctx, W, H, self, c) => {
        const kp = 0.2, kd = 0.06, sc = st.z ? 1 / 6 : 1;
        const series = [
          { pts: [...Array(37)].map((_, i) => { const d = i * 5; return [d, (kp * d * DEG + kd * st.w) * sc]; }), color: c.acc, label: 'ω = ' + st.w.toFixed(1) + ' rad/s', w: 2.6 },
          { pts: [...Array(37)].map((_, i) => { const d = i * 5; return [d, kp * d * DEG * sc]; }), color: c.soft, label: 'ω = 0（只有 P）', w: 1.6, dash: [4, 4] },
        ];
        const ymax = st.z ? 0.19 : 1;
        const p = K.plot(ctx, 0, 0, W, H - 8, {
          x: [-4, 184], y: [0, ymax], title: 'PD 输出的力矩大小 |τ_b|', unit: 'N·m',
          series, hl: []
        });
        const v = (kp * st.th * DEG + kd * st.w) * sc;
        ctx.beginPath(); ctx.arc(p.X(st.th), p.Y(v), 5, 0, TAU); ctx.fillStyle = c.warn; ctx.fill();
        ctx.strokeStyle = c.warn; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(p.X(st.th), p.Y(v)); ctx.lineTo(p.X(st.th), p.pb); ctx.stroke(); ctx.setLineDash([]);
        put(ctx, '当前 θ = ' + st.th.toFixed(0) + '° → ' + v.toFixed(2) + ' N·m', Math.min(p.X(st.th) + 12, W - 200), p.Y(v) - 22, c.warn, '600 12px "JetBrains Mono", monospace');
      });
    const s1 = K.slider(api.ctl, { id: 'p2-pd-th', label: '姿态误差 θ', min: 0, max: 180, step: 1, value: 90, fmt: v => v.toFixed(0) + '°' });
    s1.el.querySelector('input').addEventListener('input', () => { st.th = s1.v; api.redraw(); });
    const s2 = K.slider(api.ctl, { id: 'p2-pd-w', label: '角速度 ω', min: 0, max: 8, step: 0.2, value: 2.5, fmt: v => v.toFixed(1) + ' rad/s' });
    s2.el.querySelector('input').addEventListener('input', () => { st.w = s2.v; api.redraw(); });
    K.seg(api.ctl, { label: '作用轴', options: [['x', '滚转 / 俯仰'], ['z', '偏航（增益 ×1/6）']], value: 'x', on: v => { st.z = v === 'z'; api.redraw(); } });
    return api;
  };

  /* 4. trust region: per-sample update clipping */
  K.paperLabTrust = function (host) {
    const st = { delta: 0.35, noise: 1 };
    const base = [0.18, 0.42, 0.31, 0.95, 0.52, 1.35, 0.27, 0.70, 0.38, 0.60, 1.05, 0.24];
    const api = lab(host, '信任域：为什么每一步要限幅',
      '每个样本都有自己的自然梯度 n<sub>k</sub>，范数差别很大。δ 决定单个样本最多能贡献多少：被截断的样本不再“一票决定”这一次更新。', 250,
      (ctx, W, H, self, c) => {
        const lim = Math.sqrt(st.delta) * 1.2;
        const vals = base.map(v => v * st.noise);
        const bw = (W - 60) / vals.length;
        const baseY = H - 46, top = 30;
        const ymax = Math.max(lim, ...vals) * 1.1;
        const Y = v => baseY - (v / ymax) * (baseY - top);
        vals.forEach((v, i) => {
          const x = 40 + i * bw + bw * 0.16, w = bw * 0.68;
          const over = v > lim;
          bar(ctx, x, Y(Math.min(v, lim)), w, baseY - Y(Math.min(v, lim)), over ? c.bad : c.acc, 3);
          if (over) {
            const hh = Y(lim) - Y(v);
            ctx.fillStyle = c.bad; ctx.globalAlpha = 0.25; ctx.fillRect(x, Y(v), w, hh); ctx.globalAlpha = 1;
            ctx.strokeStyle = c.bad; ctx.setLineDash([3, 3]); ctx.strokeRect(x, Y(v), w, hh); ctx.setLineDash([]);
          }
        });
        ctx.strokeStyle = c.warn; ctx.lineWidth = 1.5; ctx.setLineDash([5, 4]);
        ctx.beginPath(); ctx.moveTo(34, Y(lim)); ctx.lineTo(W - 14, Y(lim)); ctx.stroke(); ctx.setLineDash([]);
        put(ctx, '允许的步长上限 √(δ·度量)', 40, Y(lim) - 8, c.warn, '12px "JetBrains Mono", monospace');
        const cut = vals.filter(v => v > lim).length;
        put(ctx, cut + ' / ' + vals.length + ' 个样本被截断', W - 14, 20, cut ? c.bad : c.ok, '600 13px "JetBrains Mono", monospace', 'right');
        put(ctx, 'δ = ' + st.delta.toFixed(2) + '：' + (cut > 6 ? '步子很小，稳但慢' : cut > 2 ? '大部分样本都放行' : '几乎不限制，可能一步跨太远'),
          W / 2, H - 16, c.soft, '12.5px "Noto Sans SC", sans-serif', 'center');
      });
    const s1 = K.slider(api.ctl, { id: 'p2-trust-d', label: '信任域半径 δ', min: 0.05, max: 3, step: 0.05, value: 0.35, fmt: v => v.toFixed(2) });
    s1.el.querySelector('input').addEventListener('input', () => { st.delta = s1.v; api.redraw(); });
    const s2 = K.slider(api.ctl, { id: 'p2-trust-n', label: '噪声幅度（梯度尺度）', min: 0.2, max: 2, step: 0.05, value: 1, fmt: v => v.toFixed(2) + '×' });
    s2.el.querySelector('input').addEventListener('input', () => { st.noise = s2.v; api.redraw(); });
    return api;
  };

  /* 5. failure grid: 100 random initial states */
  K.paperLabFail = function (host) {
    const d = K.demo(host, '动手', '100 次随机初始状态：4 个红点对 71 个红点',
      '随机把四旋翼丢到 100 个初始状态，看它能不能回到原点。切换控制器、重播一次“试验”。', '');
    const cv = K.canvas(d, 0, 280);
    const ctl = K.box(d, 'controls');
    const st = { who: 'ours', t0: 0 };
    let lastW = -1, last = 0, need = true;
    const failSets = {
      ours: [3, 17, 46, 78],
      mpc: [2, 5, 6, 7, 9, 11, 12, 14, 16, 18, 19, 21, 22, 24, 25, 27, 28, 29, 31, 33, 34, 35, 37, 38, 39, 41, 42, 43, 44, 45, 47, 48, 49, 51, 52, 53, 54, 55, 56, 57, 58, 59, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90],
    };
    const draw = (t) => {
      const o = cv.fit(), ctx = o.ctx, c = K.col(), W = o.w, H = o.h;
      ctx.fillStyle = c.panel; ctx.fillRect(0, 0, W, H);
      const fail = new Set(failSets[st.who]);
      const cols = 10, pad = 24;
      const gx = (W - pad * 2) / cols, gy = (H - 84) / cols;
      const n = Math.min(1, t / 1.6), shown = Math.round(100 * n);
      for (let i = 0; i < 100; i++) {
        const r = Math.floor(i / cols), k = i % cols;
        const x = pad + k * gx + gx / 2, y = 26 + r * gy + gy / 2;
        ctx.beginPath(); ctx.arc(x, y, Math.min(12, gy * 0.34), 0, TAU);
        if (i >= shown) { ctx.fillStyle = c.grid; ctx.fill(); continue; }
        ctx.fillStyle = fail.has(i) ? c.bad : c.ok; ctx.fill();
      }
      const done = shown >= 100;
      const label = st.who === 'ours' ? '本文策略' : '线性 MPC';
      put(ctx, label + ' · 触碰地面 = 失败', pad, 16, c.ink, '600 13px "Noto Sans SC", sans-serif');
      put(ctx, (done ? (st.who === 'ours' ? '4' : '71') : Math.round((st.who === 'ours' ? 4 : 71) * n)) + ' / 100 失败',
        W - pad, 16, done ? c.bad : c.soft, '600 13px "JetBrains Mono", monospace', 'right');
      put(ctx, '姿态在 SO(3) 均匀采样，位置 / 速度 / 角速度在 [−1, 1] 均匀采样', pad, H - 14, c.soft, '12px "Noto Sans SC", sans-serif');
    };
    K.loop(() => {
      if (!d.offsetParent) return;
      const w = cv.wrap.clientWidth || 600;
      const t = (performance.now() - st.t0) / 1000;
      const changed = w !== lastW || (need && t !== last);
      lastW = w; last = t;
      if (!changed) return;
      if (t > 1.7) need = false;
      draw(t);
    });
    K.seg(ctl, {
      label: '控制器', options: [['ours', '本文策略'], ['mpc', '线性 MPC']], value: 'ours',
      on: v => { st.who = v; st.t0 = performance.now(); need = true; }
    });
    const br = K.box(ctl, 'btnrow');
    K.btn(br, '重播 100 次', () => { st.t0 = performance.now(); need = true; });
    st.t0 = performance.now();
    return d;
  };

  /* ---------- paper 3 · Molchanov 2019 ---------- */

  /* 1. normalized thrust → force, per airframe */
  K.paperLabThrust = function (host) {
    const craft = {
      cf: { name: 'Crazyflie 2.0', m: 0.033, r: 1.9 },
      sm: { name: 'Small', m: 0.073, r: 2.0 },
      me: { name: 'Medium', m: 0.124, r: 2.7 },
    };
    const st = { a: 0, who: 'cf' };
    const api = lab(host, '一个动作，三架飞机：归一化推力怎么变成力',
      '拖动网络输出 a（−1…1），它被映射成 f̂ = (a+1)/2，再变成推力。看同一个指令在三架推重比不同的飞机上是什么效果。', 300,
      (ctx, W, H, self, c) => {
        const fhat = (st.a + 1) / 2, uhat = Math.sqrt(fhat);
        const fmax = who => 0.25 * 9.81 * who.m * who.r;
        const who = craft[st.who];
        const series = [
          { pts: [[0, 0], [1, fmax(craft.me)]], color: c.b, label: 'Medium 124 g' },
          { pts: [[0, 0], [1, fmax(craft.sm)]], color: c.warn, label: 'Small 73 g' },
          { pts: [[0, 0], [1, fmax(craft.cf)]], color: c.acc, label: 'CF 33 g' },
        ];
        const p = K.plot(ctx, 0, 0, W, H - 46, {
          x: [-0.02, 1.02], y: [0, 0.9], title: '归一化推力 f̂ → 单桨推力 f', unit: 'N',
          series, xfmt: v => v.toFixed(2), hl: []
        });
        // hover line for the selected airframe
        const hover = who.m * 9.81 / 4;
        ctx.strokeStyle = c.ink; ctx.setLineDash([5, 4]); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(p.pl, p.Y(hover)); ctx.lineTo(p.pr, p.Y(hover)); ctx.stroke(); ctx.setLineDash([]);
        put(ctx, who.name + ' 悬停 ' + hover.toFixed(3) + ' N', p.pr - 6, p.Y(hover) + 17, c.ink, '11.5px "Noto Sans SC", sans-serif', 'right');
        ['cf', 'sm', 'me'].forEach(k => {
          const w = craft[k], f = fmax(w) * fhat;
          ctx.beginPath(); ctx.arc(p.X(fhat), p.Y(f), k === st.who ? 5 : 3.5, 0, TAU);
          ctx.fillStyle = k === st.who ? c.ink : c.soft; ctx.globalAlpha = k === st.who ? 1 : 0.7; ctx.fill(); ctx.globalAlpha = 1;
        });
        const f = fmax(who) * fhat;
        put(ctx, 'f̂ = ' + fhat.toFixed(2) + '　û = ' + uhat.toFixed(2) + '　f = ' + f.toFixed(3) + ' N',
          p.pl, H - 26, c.ink, '12.5px "JetBrains Mono", monospace');
        put(ctx, f < hover - 1e-4 ? '↑ 不足：飞机会往下掉' : f > hover * 1.02 ? '↑ 富余：飞机会爬升' : '≈ 刚好悬停',
          p.pl, H - 8, f < hover - 1e-4 ? c.bad : f > hover * 1.02 ? c.ok : c.acc, '600 12.5px "Noto Sans SC", sans-serif');
      });
    const s = K.slider(api.ctl, { id: 'p3-th-a', label: '网络输出 a', min: -1, max: 1, step: 0.01, value: 0, fmt: v => v.toFixed(2) });
    s.el.querySelector('input').addEventListener('input', () => { st.a = s.v; api.redraw(); });
    K.seg(api.ctl, {
      label: '当前飞机（悬停线）', options: [['cf', 'CF 33 g'], ['sm', 'Small 73 g'], ['me', 'Medium 124 g']], value: 'cf',
      on: v => { st.who = v; api.redraw(); }
    });
    return api;
  };

  /* 2. motor lag */
  K.paperLabLag = function (host) {
    const st = { T: 0.15, dt: 0.005 };
    const api = lab(host, '电机滞后：T 决定了策略“等多久”',
      '拖动 2% 调节时间 T：这是一阶低通 û′ 的阶跃响应（由 Eq. 7 递推，不是实测曲线）。T 越大，网络下完指令后要等得越久。', 280,
      (ctx, W, H, self, c) => {
        const N = Math.round(0.8 / st.dt), pts = [];
        let u = 0;
        for (let i = 0; i <= N; i++) {
          const t = i * st.dt;
          pts.push([t, u]);
          u = (4 * st.dt / st.T) * (1 - u) + u;
        }
        const p = K.plot(ctx, 0, 0, W, H - 46, {
          x: [-0.02, 0.84], y: [0, 1.08], title: '阶跃命令下的归一化转速 û′', unit: '',
          series: [{ pts, color: c.acc, label: 'T = ' + st.T.toFixed(2) + ' s', w: 2.6 }],
          hl: [{ v: 0.98, color: c.warn }]
        });
        put(ctx, '2% 误差带', p.pl + 6, p.Y(0.98) - 5, c.warn, '11.5px "Noto Sans SC", sans-serif');
        let ts = 0;
        for (let i = 0; i < pts.length; i++) if (Math.abs(1 - pts[i][1]) < 0.02) { ts = pts[i][0]; break; }
        ctx.strokeStyle = c.warn; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.moveTo(p.X(ts), p.pt); ctx.lineTo(p.X(ts), p.pb); ctx.stroke(); ctx.setLineDash([]);
        put(ctx, '≈ ' + ts.toFixed(2) + ' s 进入 2% 带（定义上 T ≈ ' + st.T.toFixed(2) + ' s）', p.pl, H - 8, c.warn, '600 12px "JetBrains Mono", monospace');
      });
    const s1 = K.slider(api.ctl, { id: 'p3-lag-T', label: '2% 调节时间 T', min: 0.02, max: 0.5, step: 0.01, value: 0.15, fmt: v => v.toFixed(2) + ' s' });
    s1.el.querySelector('input').addEventListener('input', () => { st.T = s1.v; api.redraw(); });
    K.seg(api.ctl, {
      label: '仿真步长 dt', options: [['0.005', '5 ms（200 Hz）'], ['0.01', '10 ms（100 Hz）']], value: '0.005',
      on: v => { st.dt = +v; api.redraw(); }
    });
    return api;
  };

  /* 3. alpha_omega ablation */
  K.paperLabAlpha = function (host) {
    const st = { aw: 0.1 };
    const sim = [[0.05, 0.05], [0.1, 0.05], [0.25, 0.05], [0.5, 0.08]];
    const real = [[0.05, 0.14], [0.1, 0.09], [0.25, 0.21], [0.5, 0.30]];
    const interp = (arr, x) => {
      for (let i = 0; i < arr.length - 1; i++) {
        if (x >= arr[i][0] && x <= arr[i + 1][0]) {
          const k = (x - arr[i][0]) / (arr[i + 1][0] - arr[i][0]);
          return arr[i][1] + k * (arr[i + 1][1] - arr[i][1]);
        }
      }
      return null;
    };
    const api = lab(host, 'α<sub>ω</sub> 扫描：仿真最优 0.25，真机最优 0.1',
      '拖动角速度权重：橙色是 RotorS 仿真的悬停误差，蓝色是 Crazyflie 真机。两端（0 和 1.0）训练直接失败。', 290,
      (ctx, W, H, self, c) => {
        const p = K.plot(ctx, 0, 0, W, H - 46, {
          x: [-0.03, 1.08], y: [0, 0.36], title: '悬停平均位置误差 e_h', unit: 'm',
          series: [
            { pts: sim, color: c.warn, label: 'RotorS 仿真', w: 2.2 },
            { pts: real, color: c.acc, label: 'Crazyflie 真机', w: 2.6 },
          ], xfmt: v => v.toFixed(2), hl: []
        });
        // failure zones, clipped to the plot box
        ctx.save(); ctx.beginPath(); ctx.rect(p.pl, p.pt - 2, p.pr - p.pl, p.pb - p.pt + 4); ctx.clip();
        ctx.fillStyle = c.bad; ctx.globalAlpha = 0.12;
        ctx.fillRect(p.pl, p.pt - 2, p.X(0.05) - p.pl, p.pb - p.pt + 4);
        ctx.fillRect(p.X(1.0), p.pt - 2, p.pr - p.X(1.0) + 2, p.pb - p.pt + 4);
        ctx.globalAlpha = 1; ctx.restore();
        sim.concat(real).forEach(([x, y]) => {
          ctx.beginPath(); ctx.arc(p.X(x), p.Y(y), 3.2, 0, TAU); ctx.fillStyle = c.soft; ctx.fill();
        });
        ctx.strokeStyle = c.line; ctx.setLineDash([3, 3]); ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.moveTo(p.X(st.aw), p.pt); ctx.lineTo(p.X(st.aw), p.pb); ctx.stroke(); ctx.setLineDash([]);
        const vs = st.aw >= 0.05 && st.aw <= 0.5 ? interp(sim, st.aw) : null;
        const vr = st.aw >= 0.05 && st.aw <= 0.5 ? interp(real, st.aw) : null;
        const head = 'αω = ' + st.aw.toFixed(2) + '　仿真 ' + (vs == null ? '失败' : vs.toFixed(2) + ' m') + '　真机 ' + (vr == null ? '失败' : vr.toFixed(2) + ' m');
        put(ctx, head, p.pl, H - 26, c.ink, '12.5px "JetBrains Mono", monospace');
        put(ctx, st.aw >= 1.0 || st.aw <= 0 ? '这个取值训练失败，表格里没有数据。' : '按仿真调参，会把真机推到一个更差的点（0.25 对 0.1）。',
          p.pl, H - 8, st.aw >= 1.0 || st.aw <= 0 ? c.bad : c.soft, '12px "Noto Sans SC", sans-serif');
      });
    const s = K.slider(api.ctl, { id: 'p3-al', label: 'α<sub>ω</sub>（角速度权重）', min: 0, max: 1.05, step: 0.01, value: 0.1, fmt: v => v.toFixed(2) });
    s.el.querySelector('input').addEventListener('input', () => { st.aw = s.v; api.redraw(); });
    return api;
  };

  /* 4. randomization width */
  K.paperLabRand = function (host) {
    const st = { i: 2 };
    const rows = ['0 %', '±10 %', '±20 %', '±30 %', '全随机'];
    const cf = [0.19, 0.30, 0.20, 0.23, 0.25];
    const sm = [0.21, 0.22, 0.21, 0.24, 0.24];
    const me = [0.47, 0.47, 0.33, 0.33, 0.35];
    const api = lab(host, '随机化幅度：不是越大越鲁棒',
      '拖动幅度档位：三架飞机在八字轨迹上的误差。±20% 把 Medium 从 0.47 拉到 0.33，而“全随机”三架都平庸。', 300,
      (ctx, W, H, self, c) => {
        const p = K.plot(ctx, 0, 0, W, H - 46, {
          x: [-0.35, 4.35], y: [0, 0.5], title: '八字轨迹平均位置误差 e_t', unit: 'm',
          series: [
            { pts: me.map((v, i) => [i, v]), color: c.b, label: 'Medium 124 g', w: 2.2 },
            { pts: sm.map((v, i) => [i, v]), color: c.warn, label: 'Small 73 g', w: 2.2 },
            { pts: cf.map((v, i) => [i, v]), color: c.acc, label: 'Crazyflie 33 g', w: 2.6 },
          ], xfmt: () => '', hl: []
        });
        rows.forEach((r, i) => put(ctx, r, p.X(i), p.pb + 16, i === st.i ? c.ink : c.soft, (i === st.i ? '600 ' : '') + '12px "Noto Sans SC", sans-serif', 'center'));
        [[0, cf], [1, sm], [2, me]].forEach(([k, arr]) => {
          arr.forEach((v, i) => {
            ctx.beginPath(); ctx.arc(p.X(i), p.Y(v), i === st.i ? 5 : 3.2, 0, TAU);
            ctx.fillStyle = i === st.i ? c.ink : c.soft; ctx.fill();
          });
        });
        ctx.strokeStyle = c.line; ctx.lineWidth = 1; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(p.X(st.i), p.pt); ctx.lineTo(p.X(st.i), p.pb); ctx.stroke(); ctx.setLineDash([]);
        put(ctx, rows[st.i] + '：CF ' + cf[st.i].toFixed(2) + ' · Small ' + sm[st.i].toFixed(2) + ' · Medium ' + me[st.i].toFixed(2),
          p.pl, H - 8, c.ink, '12.5px "JetBrains Mono", monospace');
      });
    const s = K.slider(api.ctl, { id: 'p3-rand', label: '随机化幅度', min: 0, max: 4, step: 1, value: 2, fmt: v => rows[Math.round(v)] });
    s.el.querySelector('input').addEventListener('input', () => { st.i = Math.round(s.v); api.redraw(); });
    return api;
  };
})();
