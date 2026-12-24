// ===== mmWave Insight 零依赖交互式组件引擎（针对中国大陆零外链优化） =====
// 纯原生 JS + HTML5 Canvas，无任何外部 CDN 依赖；兼容 MkDocs Material SPA 切换与深浅色主题。
(function () {
  "use strict";

  const C = 3e8; // 光速 m/s

  function isDark() {
    return document.body.getAttribute("data-md-color-scheme") === "slate";
  }

  function themeColors() {
    return isDark()
      ? {
          bg: "#1e2129",
          grid: "rgba(255,255,255,0.10)",
          axis: "#b0bec5",
          text: "#e2e8f0",
          tx: "#7986cb",
          rx: "#26a69a",
          fill: "rgba(121,134,203,0.16)",
          warn: "#ffb74d",
          bar: ["#7986cb", "#26a69a", "#42a5f5", "#ff7043"],
        }
      : {
          bg: "#fafbff",
          grid: "rgba(63,81,181,0.10)",
          axis: "#455a64",
          text: "#1e293b",
          tx: "#3f51b5",
          rx: "#00897b",
          fill: "rgba(63,81,181,0.12)",
          warn: "#e65100",
          bar: ["#3f51b5", "#00897b", "#1e88e5", "#f4511e"],
        };
  }

  // ---- 1. FMCW 实时测距/测速模拟器 ----
  function initFmcwSim(root) {
    if (root.dataset.mmBound) return;
    root.dataset.mmBound = "1";

    const q = (sel) => root.querySelector(sel);
    const inF0 = q('[data-k="f0"]');
    const inB = q('[data-k="B"]');
    const inTc = q('[data-k="Tc"]');
    const inR = q('[data-k="R"]');
    const inV = q('[data-k="v"]');
    const canvas = q("canvas");
    const warnBox = q(".mm-warn-box");

    function update() {
      const f0 = parseFloat(inF0.value); // GHz
      const B = parseFloat(inB.value); // GHz
      const Tc = parseFloat(inTc.value); // us
      const R = parseFloat(inR.value); // m
      const v = parseFloat(inV.value); // m/s

      q('[data-v="f0"]').textContent = f0.toFixed(0) + " GHz";
      q('[data-v="B"]').textContent = B.toFixed(1) + " GHz";
      q('[data-v="Tc"]').textContent = Tc.toFixed(0) + " μs";
      q('[data-v="R"]').textContent = R.toFixed(0) + " m";
      q('[data-v="v"]').textContent = (v >= 0 ? "+" : "") + v.toFixed(0) + " m/s";

      const S_MHz_us = (B * 1000) / Tc; // MHz/us
      const S = (B * 1e9) / (Tc * 1e-6); // Hz/s
      const tau = (2 * R) / C; // s
      const fBeat_MHz = (S * tau) / 1e6; // MHz
      const dR_cm = (C / (2 * B * 1e9)) * 100; // cm
      const lam = C / (f0 * 1e9); // m
      const fd_kHz = ((2 * v) / lam) / 1e3; // kHz
      const vMax = lam / (4 * Tc * 1e-6); // m/s

      q('[data-out="S"]').textContent = S_MHz_us.toFixed(2) + " MHz/μs";
      q('[data-out="fbeat"]').textContent = fBeat_MHz.toFixed(2) + " MHz";
      q('[data-out="dR"]').textContent = dR_cm.toFixed(2) + " cm";
      q('[data-out="fd"]').textContent = (fd_kHz >= 0 ? "+" : "") + fd_kHz.toFixed(2) + " kHz";
      q('[data-out="vmax"]').textContent = "±" + vMax.toFixed(1) + " m/s";

      if (warnBox) {
        if (fBeat_MHz > 15) {
          warnBox.style.display = "block";
          warnBox.textContent =
            "⚠️ 工程提示：当前拍频 " +
            fBeat_MHz.toFixed(2) +
            " MHz 超过典型 TI IWR1443 芯片约 15 MHz 的中频/ADC 带宽上限。实际远距测距需降低带宽 B 或增大 Chirp 时间 Tc 以减小斜率 S。";
        } else {
          warnBox.style.display = "none";
        }
      }

      if (canvas) drawFmcwCanvas(canvas, f0, B, Tc, tau * 1e6, fBeat_MHz);
    }

    [inF0, inB, inTc, inR, inV].forEach((el) => el && el.addEventListener("input", update));
    root._mmRedraw = update;
    update();
  }

  function drawFmcwCanvas(canvas, f0, B, Tc, tauUs, fBeatMHz) {
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth || 560;
    const h = 210;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const c = themeColors();
    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, w, h);

    const padL = 52, padR = 20, padT = 24, padB = 34;
    const pw = w - padL - padR;
    const ph = h - padT - padB;

    // Grid
    ctx.strokeStyle = c.grid;
    ctx.lineWidth = 1;
    for (let i = 0; i <= 4; i++) {
      const y = padT + (ph * i) / 4;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(w - padR, y);
      ctx.stroke();
    }

    // Axes
    ctx.strokeStyle = c.axis;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + ph);
    ctx.lineTo(w - padR, padT + ph);
    ctx.stroke();

    // Normalized visual delay (clamped so user clearly sees shift)
    const delayFrac = Math.min(0.28, Math.max(0.04, (tauUs / Tc) * 8));
    const x0 = padL + 8;
    const x1 = padL + pw * 0.72;
    const xShift = (x1 - x0) * delayFrac;
    const yBot = padT + ph - 10;
    const yTop = padT + 14;

    // Shaded beat region
    ctx.fillStyle = c.fill;
    ctx.beginPath();
    ctx.moveTo(x0 + xShift, yBot);
    ctx.lineTo(x1, yTop + (yBot - yTop) * delayFrac);
    ctx.lineTo(x1, yTop);
    ctx.lineTo(x0 + xShift, yBot - (yBot - yTop) * delayFrac);
    ctx.closePath();
    ctx.fill();

    // Tx Chirp
    ctx.strokeStyle = c.tx;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(x0, yBot);
    ctx.lineTo(x1, yTop);
    ctx.stroke();

    // Rx Chirp
    ctx.strokeStyle = c.rx;
    ctx.lineWidth = 2.6;
    ctx.setLineDash([6, 4]);
    ctx.beginPath();
    ctx.moveTo(x0 + xShift, yBot);
    ctx.lineTo(x1 + xShift, yTop);
    ctx.stroke();
    ctx.setLineDash([]);

    // Labels
    ctx.fillStyle = c.text;
    ctx.font = "12px system-ui, sans-serif";
    ctx.fillText((f0 + B).toFixed(1) + "G", 6, yTop + 4);
    ctx.fillText(f0.toFixed(0) + "G", 12, yBot + 4);
    ctx.fillText("时间 t (Chirp Tc = " + Tc + " μs, 延迟 τ = " + tauUs.toFixed(2) + " μs)", padL, h - 10);

    // Legend
    ctx.fillStyle = c.tx;
    ctx.fillRect(w - 175, 8, 12, 3);
    ctx.fillStyle = c.text;
    ctx.fillText("Tx 发射", w - 158, 13);
    ctx.fillStyle = c.rx;
    ctx.fillRect(w - 95, 8, 12, 3);
    ctx.fillStyle = c.text;
    ctx.fillText("Rx 回波", w - 78, 13);

    // Beat freq annotation
    ctx.fillStyle = fBeatMHz > 15 ? c.warn : c.tx;
    ctx.font = "bold 12px system-ui, sans-serif";
    ctx.fillText("f_beat = " + fBeatMHz.toFixed(2) + " MHz", x1 - 45, (yTop + yBot) / 2 + 4);
  }

  // ---- 2. 雷达方程 R_max 实时计算器 ----
  function initRadarEqSim(root) {
    if (root.dataset.mmBound) return;
    root.dataset.mmBound = "1";

    const q = (sel) => root.querySelector(sel);
    const inPt = q('[data-k="Pt"]');
    const inG = q('[data-k="G"]');
    const inRcs = q('[data-k="rcs"]');
    const inPrmin = q('[data-k="Prmin"]');
    const inL = q('[data-k="L"]');
    const canvas = q("canvas");

    function calcRmax(Pt_dBm, G_dBi, rcs, Prmin_dBm, L_dB) {
      const Pt = Math.pow(10, (Pt_dBm - 30) / 10);
      const G = Math.pow(10, G_dBi / 10);
      const lam = C / 77e9;
      const Prmin = Math.pow(10, (Prmin_dBm - 30) / 10);
      const L = Math.pow(10, L_dB / 10);
      const num = Pt * G * G * lam * lam * rcs;
      const den = Math.pow(4 * Math.PI, 3) * Prmin * L;
      return Math.pow(num / den, 0.25);
    }

    function update() {
      const Pt = parseFloat(inPt.value);
      const G = parseFloat(inG.value);
      const rcs = parseFloat(inRcs.value);
      const Prmin = parseFloat(inPrmin.value);
      const L = parseFloat(inL.value);

      q('[data-v="Pt"]').textContent = Pt.toFixed(0) + " dBm";
      q('[data-v="G"]').textContent = G.toFixed(0) + " dBi";
      q('[data-v="rcs"]').textContent = rcs.toFixed(1) + " m²";
      q('[data-v="Prmin"]').textContent = Prmin.toFixed(0) + " dBm";
      q('[data-v="L"]').textContent = L.toFixed(0) + " dB";

      const rmax = calcRmax(Pt, G, rcs, Prmin, L);
      q('[data-out="rmax"]').textContent = rmax.toFixed(1) + " m";

      if (canvas) {
        const targets = [
          { name: "行人 (0.5 m²)", val: calcRmax(Pt, G, 0.5, Prmin, L) },
          { name: "当前设定", val: rmax },
          { name: "轿车 (10 m²)", val: calcRmax(Pt, G, 10, Prmin, L) },
          { name: "卡车 (100 m²)", val: calcRmax(Pt, G, 100, Prmin, L) },
        ];
        drawBarCanvas(canvas, targets);
      }
    }

    root.querySelectorAll("[data-preset-rcs]").forEach((btn) => {
      btn.addEventListener("click", () => {
        inRcs.value = btn.getAttribute("data-preset-rcs");
        update();
      });
    });

    [inPt, inG, inRcs, inPrmin, inL].forEach((el) => el && el.addEventListener("input", update));
    root._mmRedraw = update;
    update();
  }

  function drawBarCanvas(canvas, items) {
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth || 560;
    const h = 165;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const c = themeColors();
    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, w, h);

    const maxVal = Math.max(...items.map((x) => x.val), 10);
    const padL = 110, padR = 68, padT = 16, rowH = 34;

    items.forEach((item, idx) => {
      const y = padT + idx * rowH;
      const barW = Math.max(4, ((w - padL - padR) * item.val) / maxVal);
      ctx.fillStyle = c.text;
      ctx.font = "12px system-ui, sans-serif";
      ctx.fillText(item.name, 10, y + 16);

      ctx.fillStyle = c.bar[idx % c.bar.length];
      ctx.fillRect(padL, y + 4, barW, 18);

      ctx.fillStyle = c.text;
      ctx.font = "bold 12px system-ui, sans-serif";
      ctx.fillText(item.val.toFixed(1) + " m", padL + barW + 8, y + 17);
    });
  }

  // ---- 3. 多普勒效应实时模拟器 ----
  function initDopplerSim(root) {
    if (root.dataset.mmBound) return;
    root.dataset.mmBound = "1";

    const q = (sel) => root.querySelector(sel);
    const inF = q('[data-k="f0"]');
    const inV = q('[data-k="v"]');
    const inTf = q('[data-k="Tf"]');

    function update() {
      const f0 = parseFloat(inF.value); // GHz
      const v = parseFloat(inV.value); // m/s
      const Tf = parseFloat(inTf.value); // ms

      q('[data-v="f0"]').textContent = f0.toFixed(0) + " GHz";
      q('[data-v="v"]').textContent = (v >= 0 ? "+" : "") + v.toFixed(0) + " m/s (" + (v * 3.6).toFixed(0) + " km/h)";
      q('[data-v="Tf"]').textContent = Tf.toFixed(0) + " ms";

      const lam = C / (f0 * 1e9);
      const fd_kHz = ((2 * v) / lam) / 1e3;
      const dv = lam / (2 * Tf * 1e-3);

      q('[data-out="lam"]').textContent = (lam * 1000).toFixed(2) + " mm";
      q('[data-out="fd"]').textContent = (fd_kHz >= 0 ? "+" : "") + fd_kHz.toFixed(2) + " kHz";
      q('[data-out="dir"]').textContent = v > 0 ? "靠近雷达（正频移）" : v < 0 ? "远离雷达（负频移）" : "相对静止";
      q('[data-out="dv"]').textContent = dv.toFixed(3) + " m/s (" + (dv * 3.6).toFixed(2) + " km/h)";
    }

    [inF, inV, inTf].forEach((el) => el && el.addEventListener("input", update));
    root._mmRedraw = update;
    update();
  }


  // ---- 3.5 FFT 频谱分析与窗函数实时模拟器（纯原生 128 点 DFT） ----
  function initFftSim(root) {
    if (root.dataset.mmBound) return;
    root.dataset.mmBound = "1";

    const q = (sel) => root.querySelector(sel);
    const inF1 = q('[data-k="f1"]');
    const inF2 = q('[data-k="f2"]');
    const inSnr = q('[data-k="snr"]');
    const inWin = q('[data-k="win"]');
    const canvas = q("canvas");

    function winVal(type, n, N) {
      if (type === "hann") return 0.5 * (1 - Math.cos((2 * Math.PI * n) / (N - 1)));
      if (type === "hamming") return 0.54 - 0.46 * Math.cos((2 * Math.PI * n) / (N - 1));
      return 1.0;
    }

    function update() {
      const f1 = parseFloat(inF1.value);
      const f2 = parseFloat(inF2.value);
      const snr = parseFloat(inSnr.value);
      const win = inWin.value;

      q('[data-v="f1"]').textContent = f1.toFixed(1) + " bin";
      q('[data-v="f2"]').textContent = f2.toFixed(1) + " bin";
      q('[data-v="snr"]').textContent = snr.toFixed(0) + " dB";

      const N = 128;
      const noiseAmp = Math.pow(10, -snr / 20);
      const sig = new Float64Array(N);
      // 确定性伪随机噪声，拖动滑块时画面稳定不抖动
      let seed = 1337;
      function rand() {
        seed = (seed * 16807) % 2147483647;
        return (seed / 2147483647) * 2 - 1;
      }

      for (let n = 0; n < N; n++) {
        const w = winVal(win, n, N);
        const s =
          Math.cos((2 * Math.PI * f1 * n) / N) +
          0.45 * Math.cos((2 * Math.PI * f2 * n) / N) +
          noiseAmp * rand();
        sig[n] = s * w;
      }

      // 计算前 N/2 个正频率点的 dB 幅度谱
      const half = N / 2;
      const magDb = new Float64Array(half);
      let maxMag = 1e-9;
      const mags = new Float64Array(half);
      for (let k = 0; k < half; k++) {
        let re = 0, im = 0;
        for (let n = 0; n < N; n++) {
          const ang = (2 * Math.PI * k * n) / N;
          re += sig[n] * Math.cos(ang);
          im -= sig[n] * Math.sin(ang);
        }
        mags[k] = Math.hypot(re, im);
        if (mags[k] > maxMag) maxMag = mags[k];
      }
      for (let k = 0; k < half; k++) {
        magDb[k] = Math.max(-60, 20 * Math.log10((mags[k] + 1e-9) / maxMag));
      }

      const winNames = { rect: "矩形窗（主瓣最窄，旁瓣 -13 dB）", hann: "汉宁窗（旁瓣 -31 dB，泄漏大幅抑制）", hamming: "汉明窗（旁瓣 -43 dB，均衡推荐）" };
      q('[data-out="wdesc"]').textContent = winNames[win] || win;
      q('[data-out="df"]').textContent = Math.abs(f2 - f1).toFixed(1) + " bins";

      if (canvas) drawFftCanvas(canvas, magDb, f1, f2);
    }

    [inF1, inF2, inSnr, inWin].forEach((el) => el && el.addEventListener("input", update));
    root._mmRedraw = update;
    update();
  }

  function drawFftCanvas(canvas, magDb, f1, f2) {
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth || 560;
    const h = 200;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const c = themeColors();
    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, w, h);

    const padL = 48, padR = 16, padT = 18, padB = 30;
    const pw = w - padL - padR;
    const ph = h - padT - padB;

    // Grid (-60 dB to 0 dB)
    ctx.strokeStyle = c.grid;
    ctx.fillStyle = c.text;
    ctx.font = "11px system-ui, sans-serif";
    for (let db = 0; db >= -60; db -= 20) {
      const y = padT + ((-db) / 60) * ph;
      ctx.beginPath();
      ctx.moveTo(padL, y);
      ctx.lineTo(w - padR, y);
      ctx.stroke();
      ctx.fillText(db + " dB", 4, y + 4);
    }

    // Axes
    ctx.strokeStyle = c.axis;
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(padL, padT);
    ctx.lineTo(padL, padT + ph);
    ctx.lineTo(w - padR, padT + ph);
    ctx.stroke();

    // Spectrum curve
    ctx.strokeStyle = c.tx;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let k = 0; k < magDb.length; k++) {
      const x = padL + (k / (magDb.length - 1)) * pw;
      const y = padT + ((-magDb[k]) / 60) * ph;
      if (k === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Target markers
    [
      { f: f1, col: c.tx, lbl: "目标1" },
      { f: f2, col: c.rx, lbl: "目标2" },
    ].forEach((t) => {
      const x = padL + (t.f / (magDb.length - 1)) * pw;
      ctx.strokeStyle = t.col;
      ctx.setLineDash([4, 3]);
      ctx.beginPath();
      ctx.moveTo(x, padT);
      ctx.lineTo(x, padT + ph);
      ctx.stroke();
      ctx.setLineDash([]);
    });

    ctx.fillStyle = c.text;
    ctx.fillText("频率索引 Bin (0 ~ 63，强目标 f1=" + f1.toFixed(1) + "，弱目标 f2=" + f2.toFixed(1) + ")", padL, h - 8);
  }


  // ---- 3.6 测距精度分析器（CRLB 理论精度下界 + SNR 对比） ----
  function initAccuracySim(root) {
    if (root.dataset.mmBound) return;
    root.dataset.mmBound = "1";

    const q = (sel) => root.querySelector(sel);
    const inB = q('[data-k="B"]');
    const inSnr = q('[data-k="snr"]');
    const canvas = q("canvas");

    function calcSigmaCm(B_GHz, snr_dB) {
      const dR_cm = (C / (2 * B_GHz * 1e9)) * 100;
      const snrLin = Math.pow(10, snr_dB / 10);
      return dR_cm / Math.sqrt(2 * snrLin);
    }

    function update() {
      const B = parseFloat(inB.value);
      const snr = parseFloat(inSnr.value);
      q('[data-v="B"]').textContent = B.toFixed(1) + " GHz";
      q('[data-v="snr"]').textContent = snr.toFixed(0) + " dB";

      const dR_cm = (C / (2 * B * 1e9)) * 100;
      const sigma_cm = calcSigmaCm(B, snr);
      q('[data-out="dR"]').textContent = dR_cm.toFixed(2) + " cm";
      q('[data-out="sigma"]').textContent =
        sigma_cm < 1 ? (sigma_cm * 10).toFixed(2) + " mm" : sigma_cm.toFixed(2) + " cm";
      q('[data-out="gain"]').textContent = (dR_cm / sigma_cm).toFixed(1) + "× 优于分辨率";

      if (canvas) {
        const items = [
          { name: "SNR = 10 dB", val: calcSigmaCm(B, 10) },
          { name: "SNR = 15 dB", val: calcSigmaCm(B, 15) },
          { name: "当前 (" + snr + " dB)", val: sigma_cm },
          { name: "SNR = 30 dB", val: calcSigmaCm(B, 30) },
        ];
        drawAccBarCanvas(canvas, items);
      }
    }

    [inB, inSnr].forEach((el) => el && el.addEventListener("input", update));
    root._mmRedraw = update;
    update();
  }

  function drawAccBarCanvas(canvas, items) {
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth || 560;
    const h = 165;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const ctx = canvas.getContext("2d");
    ctx.scale(dpr, dpr);

    const c = themeColors();
    ctx.fillStyle = c.bg;
    ctx.fillRect(0, 0, w, h);

    const maxVal = Math.max(...items.map((x) => x.val), 0.1);
    const padL = 115, padR = 76, padT = 16, rowH = 34;

    items.forEach((item, idx) => {
      const y = padT + idx * rowH;
      const barW = Math.max(4, ((w - padL - padR) * item.val) / maxVal);
      ctx.fillStyle = c.text;
      ctx.font = "12px system-ui, sans-serif";
      ctx.fillText(item.name, 10, y + 16);

      ctx.fillStyle = c.bar[idx % c.bar.length];
      ctx.fillRect(padL, y + 4, barW, 18);

      ctx.fillStyle = c.text;
      ctx.font = "bold 12px system-ui, sans-serif";
      const lbl = item.val < 1 ? (item.val * 10).toFixed(2) + " mm" : item.val.toFixed(2) + " cm";
      ctx.fillText("±" + lbl, padL + barW + 8, y + 17);
    });
  }

  // ---- 3.7 快速计算工具箱（全参数四合一实时联动） ----
  function initToolboxSim(root) {
    if (root.dataset.mmBound) return;
    root.dataset.mmBound = "1";

    const q = (sel) => root.querySelector(sel);
    const inF0 = q('[data-k="f0"]');
    const inB = q('[data-k="B"]');
    const inTc = q('[data-k="Tc"]');
    const inTf = q('[data-k="Tf"]');
    const inFs = q('[data-k="fs"]');

    function update() {
      const f0 = Math.max(1, parseFloat(inF0.value) || 77); // GHz
      const B = Math.max(0.05, parseFloat(inB.value) || 4); // GHz
      const Tc = Math.max(1, parseFloat(inTc.value) || 60); // us
      const Tf = Math.max(1, parseFloat(inTf.value) || 20); // ms
      const fs = Math.max(0.5, parseFloat(inFs.value) || 10); // Msps

      const lam_mm = (C / (f0 * 1e9)) * 1000;
      const dR_cm = (C / (2 * B * 1e9)) * 100;
      const dv = (lam_mm * 1e-3) / (2 * Tf * 1e-3);
      const S = (B * 1e9) / (Tc * 1e-6);
      const rMax_m = (C * (fs * 1e6)) / (2 * S); // 复采样上限
      const vMax = (lam_mm * 1e-3) / (4 * Tc * 1e-6);

      q('[data-out="lam"]').textContent = lam_mm.toFixed(2) + " mm";
      q('[data-out="dR"]').textContent = dR_cm.toFixed(2) + " cm";
      q('[data-out="dv"]').textContent = dv.toFixed(3) + " m/s";
      q('[data-out="rmax"]').textContent = rMax_m.toFixed(1) + " m";
      q('[data-out="vmax"]').textContent = "±" + vMax.toFixed(1) + " m/s";
    }

    [inF0, inB, inTc, inTf, inFs].forEach((el) => el && el.addEventListener("input", update));
    root._mmRedraw = update;
    update();
  }

  // ---- 4. 练习题即时判分器 + 进度持久化 ----
  const QUIZ_KEY = "mmwave_quiz_done_v1";
  function loadDone() {
    try {
      return JSON.parse(localStorage.getItem(QUIZ_KEY) || "{}");
    } catch (e) {
      return {};
    }
  }
  function saveDone(obj) {
    try {
      localStorage.setItem(QUIZ_KEY, JSON.stringify(obj));
    } catch (e) {}
  }

  function updateProgressBar() {
    const bar = document.querySelector(".mm-quiz-progress");
    if (!bar) return;
    const total = document.querySelectorAll(".mm-quiz").length;
    const done = loadDone();
    const solved = Object.keys(done).filter((k) => done[k]).length;
    const pct = total ? Math.round((solved / total) * 100) : 0;
    const fill = bar.querySelector(".mm-quiz-progress-fill");
    const label = bar.querySelector(".mm-quiz-progress-text");
    if (fill) fill.style.width = pct + "%";
    if (label) label.textContent = "自测进度：" + solved + " / " + total + " 题已通过 (" + pct + "%)";
  }

  function initQuiz(box) {
    if (box.dataset.mmBound) return;
    box.dataset.mmBound = "1";

    const id = box.getAttribute("data-id");
    const ans = parseFloat(box.getAttribute("data-answer"));
    const tol = parseFloat(box.getAttribute("data-tol") || "0.05");
    const hint = box.getAttribute("data-hint") || "";
    const input = box.querySelector("input");
    const btn = box.querySelector("button");
    const msg = box.querySelector(".mm-quiz-msg");

    function check() {
      const val = parseFloat(input.value);
      if (Number.isNaN(val)) {
        msg.className = "mm-quiz-msg mm-err";
        msg.textContent = "请输入有效数值后再提交。";
        return;
      }
      const ok = Math.abs(val - ans) <= Math.max(Math.abs(ans) * tol, 1e-6);
      if (ok) {
        msg.className = "mm-quiz-msg mm-ok";
        msg.textContent = "✅ 回答正确！（参考值：" + ans + "）";
        const done = loadDone();
        done[id] = true;
        saveDone(done);
        updateProgressBar();
      } else {
        msg.className = "mm-quiz-msg mm-err";
        msg.textContent = "❌ 偏差较大。" + (hint ? "提示：" + hint : "请检查公式和单位换算。");
      }
    }

    btn.addEventListener("click", check);
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") check();
    });
  }

  function initQuizReset() {
    document.querySelectorAll(".mm-quiz-reset").forEach((btn) => {
      if (btn.dataset.mmResetBound) return;
      btn.dataset.mmResetBound = "1";
      btn.addEventListener("click", () => {
        saveDone({});
        document.querySelectorAll(".mm-quiz .mm-quiz-msg").forEach((m) => {
          m.textContent = "";
          m.className = "mm-quiz-msg";
        });
        document.querySelectorAll(".mm-quiz input").forEach((i) => {
          i.value = "";
        });
        updateProgressBar();
      });
    });
  }

  function mountAll() {
    document.querySelectorAll('[data-mm-widget="fmcw"]').forEach(initFmcwSim);
    document.querySelectorAll('[data-mm-widget="radar-eq"]').forEach(initRadarEqSim);
    document.querySelectorAll('[data-mm-widget="doppler"]').forEach(initDopplerSim);
    document.querySelectorAll('[data-mm-widget="fft"]').forEach(initFftSim);
    document.querySelectorAll('[data-mm-widget="accuracy"]').forEach(initAccuracySim);
    document.querySelectorAll('[data-mm-widget="toolbox"]').forEach(initToolboxSim);
    document.querySelectorAll(".mm-quiz").forEach(initQuiz);
    initQuizReset();
    updateProgressBar();
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(mountAll);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountAll);
  } else {
    mountAll();
  }

  // 主题切换时重绘 Canvas
  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.attributeName === "data-md-color-scheme") {
        document.querySelectorAll("[data-mm-widget]").forEach((el) => {
          if (typeof el._mmRedraw === "function") el._mmRedraw();
        });
        break;
      }
    }
  });
  observer.observe(document.body, { attributes: true });
})();
