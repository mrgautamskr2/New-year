/* ============================================================
   HAPPY NEW YEAR — fireworks wish + shareable link
   ------------------------------------------------------------
   • Neeche PRESETS mein apne messages badal sakte ho.
   • Form bharo → link / WhatsApp share karo.
   • Link kholne par recipient ke liye wish page khulta hai.
   ============================================================ */
(() => {
  "use strict";

  /* ---------------------------------------------------------
     1) PRESETS — apne messages yahan edit karo
     --------------------------------------------------------- */
  const PRESETS = {
    friends: {
      name: "Doston",
      message: "Doston, purane saal ke saare gile-shikwe bhool jao — naya saal sirf dhamaka hone wala hai! 🎉",
      shape: "ring",
      palette: [45, 190, 275, 120],
    },
    girlfriend: {
      name: "Meri Jaan",
      message: "Tumhare saath toh har din hi naya saal hai. Happy New Year, meri jaan ❤️",
      shape: "heart",
      palette: [330, 345, 310, 285],
    },
    crush: {
      name: "Tum",
      message: "Bas ek hi wish hai — ye naya saal tumhare saath shuru ho. 😊✨",
      shape: "star",
      palette: [45, 330, 15, 200],
    },
    custom: {
      name: "Dost",
      message: "Naya saal mubarak ho! Ye saal tumhare naam ✨",
      shape: "mixed",
      palette: [45, 190, 330, 275, 120],
    },
  };

  const VIBES = {
    friends: { shape: "ring", palette: [45, 190, 275, 120] },
    girlfriend: { shape: "heart", palette: [330, 345, 310, 285] },
    crush: { shape: "star", palette: [45, 330, 15, 200] },
    custom: { shape: "mixed", palette: [45, 190, 330, 275, 120] },
  };

  const PALETTES = [
    [45, 30, 15],
    [330, 345, 310],
    [190, 210, 170],
    [275, 250, 300],
    [0, 20, 350],
    [120, 90, 160],
    [45, 330, 15],
    [190, 275, 210],
    [45, 190, 330],
    [285, 190, 45],
  ];

  const MIXED_SHAPES = [
    "peony", "ring", "heart", "star", "willow", "spiral",
    "double", "saturn", "chrysanthemum", "palm", "multi",
  ];

  /* ---------------------------------------------------------
     2) Helpers + DOM
     --------------------------------------------------------- */
  const TAU = Math.PI * 2;
  const STORE_KEY = "happy-new-year-wish-v2";
  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const rand = (a, b) => a + Math.random() * (b - a);
  const pick = (arr) => arr[(Math.random() * arr.length) | 0];
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const $ = (id) => document.getElementById(id);

  const bg = $("bg");
  const fx = $("fx");
  const bgc = bg.getContext("2d");
  const fxc = fx.getContext("2d");

  const el = {
    stage: $("stage"),
    dateLine: $("dateLine"),
    toName: $("toName"),
    message: $("message"),
    fromLine: $("fromLine"),
    fromName: $("fromName"),
    dd: $("cd-d"),
    dh: $("cd-h"),
    dm: $("cd-m"),
    ds: $("cd-s"),
    sound: $("soundBtn"),
    composer: $("composer"),
    form: $("composerForm"),
    toggle: $("composerToggle"),
    close: $("composerClose"),
    name: $("nameInput"),
    from: $("fromInput"),
    msg: $("msgInput"),
    toast: $("toast"),
    pills: Array.from(document.querySelectorAll(".pill")),
    /* share modal */
    shareModal: $("shareModal"),
    shareBackdrop: $("shareBackdrop"),
    shareClose: $("shareClose"),
    shareLink: $("shareLink"),
    copyLink: $("copyLink"),
    shareWa: $("shareWa"),
    shareNative: $("shareNative"),
    sharePreview: $("sharePreview"),
    shareEdit: $("shareEdit"),
    shareNote: $("shareNote"),
    spTo: $("spTo"),
    spMsg: $("spMsg"),
    /* recipient gate */
    gate: $("gate"),
    envelope: $("envelope"),
    gateSeal: $("gateSeal"),
    gateFrom: $("gateFrom"),
    gateFromName: $("gateFromName"),
    gateBtn: $("gateBtn"),
  };

  const state = { vibe: "friends" };
  let formVibe = "friends";
  let W = 0;
  let H = 0;
  let dpr = 1;

  /* ---------------------------------------------------------
     3) Sky, stars, aurora, skyline
     --------------------------------------------------------- */
  let skyGrad = null;
  let horizonGrad = null;
  let moonGrad = null;
  let stars = [];
  let cityBack = [];
  let cityFront = [];
  const dust = [];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    W = window.innerWidth;
    H = window.innerHeight;

    for (const c of [bg, fx]) {
      c.width = Math.round(W * dpr);
      c.height = Math.round(H * dpr);
      c.style.width = W + "px";
      c.style.height = H + "px";
    }
    bgc.setTransform(dpr, 0, 0, dpr, 0, 0);
    fxc.setTransform(dpr, 0, 0, dpr, 0, 0);

    buildSky();
    initDust();
  }

  function makeCityLayer(minH, maxH, wMin, wMax, winChance, gapMin, gapMax) {
    const arr = [];
    let x = -34;
    while (x < W + 34) {
      const w = rand(wMin, wMax);
      const h = rand(H * minH, H * maxH);
      const b = { x, w, h, windows: [] };
      const stepY = rand(13, 17);
      const stepX = rand(11, 15);
      for (let wy = 12; wy < h - 8; wy += stepY) {
        for (let wx = 8; wx < w - 9; wx += stepX) {
          if (Math.random() < winChance) {
            b.windows.push({
              x: wx,
              y: wy,
              warm: Math.random() < 0.72,
              a: rand(0.2, 0.85),
              ph: rand(0, TAU),
            });
          }
        }
      }
      arr.push(b);
      x += w + rand(gapMin, gapMax);
    }
    return arr;
  }

  function buildSky() {
    skyGrad = bgc.createLinearGradient(0, 0, 0, H);
    skyGrad.addColorStop(0, "#04050e");
    skyGrad.addColorStop(0.5, "#070a1b");
    skyGrad.addColorStop(1, "#0c1230");

    horizonGrad = bgc.createRadialGradient(
      W * 0.5, H * 1.04, 0,
      W * 0.5, H * 1.04, Math.max(W, H) * 0.62
    );
    horizonGrad.addColorStop(0, "rgba(122,92,220,0.22)");
    horizonGrad.addColorStop(0.5, "rgba(70,60,160,0.08)");
    horizonGrad.addColorStop(1, "rgba(70,60,160,0)");

    const mr = Math.max(16, Math.min(W, H) * 0.028);
    moonGrad = bgc.createRadialGradient(W * 0.8, H * 0.16, mr * 0.2, W * 0.8, H * 0.16, mr * 5);
    moonGrad.addColorStop(0, "rgba(255,246,220,0.9)");
    moonGrad.addColorStop(0.12, "rgba(255,240,200,0.35)");
    moonGrad.addColorStop(0.5, "rgba(255,230,180,0.06)");
    moonGrad.addColorStop(1, "rgba(255,230,180,0)");

    stars = [];
    const count = Math.min(220, Math.round((W * H) / 9000));
    for (let i = 0; i < count; i++) {
      const big = Math.random() < 0.12;
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H * 0.82,
        r: big ? rand(1.2, 1.9) : rand(0.35, 1.15),
        a: big ? rand(0.6, 0.95) : rand(0.25, 0.85),
        tw: rand(0, TAU),
        sp: rand(0.5, 2.1),
        tint: Math.random() < 0.3 ? "255,224,190" : Math.random() < 0.5 ? "200,226,255" : "255,250,240",
      });
    }

    cityBack = makeCityLayer(0.035, 0.13, 26, 70, 0.16, 2, 10);
    cityFront = makeCityLayer(0.055, 0.2, 34, 96, 0.3, 3, 16);
  }

  let shoot = null;
  let nextShoot = rand(3, 7);

  function updateShootingStar(dt) {
    if (shoot) {
      shoot.life -= dt;
      shoot.x += shoot.vx * dt;
      shoot.y += shoot.vy * dt;
      if (shoot.life <= 0) shoot = null;
    } else {
      nextShoot -= dt;
      if (nextShoot <= 0) {
        nextShoot = rand(6, 14);
        const dir = Math.random() < 0.5 ? 1 : -1;
        shoot = {
          x: dir > 0 ? rand(W * 0.05, W * 0.55) : rand(W * 0.45, W * 0.95),
          y: rand(H * 0.04, H * 0.24),
          vx: dir * rand(520, 760),
          vy: rand(150, 230),
          life: 0.85,
          max: 0.85,
        };
      }
    }
  }

  function drawShootingStar() {
    if (!shoot) return;
    const k = shoot.life / shoot.max;
    const tx = shoot.x - shoot.vx * 0.15;
    const ty = shoot.y - shoot.vy * 0.15;
    const g = bgc.createLinearGradient(shoot.x, shoot.y, tx, ty);
    g.addColorStop(0, "rgba(255,248,230," + (0.9 * k).toFixed(3) + ")");
    g.addColorStop(1, "rgba(255,248,230,0)");
    bgc.strokeStyle = g;
    bgc.lineWidth = 2;
    bgc.lineCap = "round";
    bgc.beginPath();
    bgc.moveTo(shoot.x, shoot.y);
    bgc.lineTo(tx, ty);
    bgc.stroke();
  }

  function drawAurora(t) {
    const R = Math.max(W, H) * 0.46;
    const blobs = [
      [W * 0.28 + Math.sin(t * 0.11) * W * 0.1, H * 0.2 + Math.cos(t * 0.08) * H * 0.05, R, "120,90,255", 0.11],
      [W * 0.72 + Math.cos(t * 0.09) * W * 0.12, H * 0.26 + Math.sin(t * 0.1) * H * 0.05, R * 0.85, "40,190,220", 0.085],
      [W * 0.5 + Math.sin(t * 0.07 + 1.2) * W * 0.16, H * 0.1, R * 0.8, "255,110,170", 0.075],
    ];
    for (let i = 0; i < blobs.length; i++) {
      const b = blobs[i];
      const g = bgc.createRadialGradient(b[0], b[1], 0, b[0], b[1], b[2]);
      g.addColorStop(0, "rgba(" + b[3] + "," + b[4] + ")");
      g.addColorStop(0.55, "rgba(" + b[3] + "," + (b[4] * 0.35).toFixed(3) + ")");
      g.addColorStop(1, "rgba(" + b[3] + ",0)");
      bgc.fillStyle = g;
      bgc.fillRect(b[0] - b[2], b[1] - b[2], b[2] * 2, b[2] * 2);
    }
  }

  function drawCity(layer, fill, winAlpha, coolAlpha, baseY, t) {
    for (let i = 0; i < layer.length; i++) {
      const b = layer[i];
      const y = baseY - b.h;
      bgc.fillStyle = fill;
      bgc.fillRect(b.x, y, b.w, b.h);
      bgc.fillStyle = "rgba(255,255,255,0.045)";
      bgc.fillRect(b.x, y, b.w, 1);
      for (let j = 0; j < b.windows.length; j++) {
        const wd = b.windows[j];
        const a = wd.a * (0.78 + 0.22 * Math.sin(t * 1.2 + wd.ph));
        bgc.fillStyle = wd.warm
          ? "rgba(255,205,130," + (a * winAlpha).toFixed(3) + ")"
          : "rgba(150,220,255," + (a * coolAlpha).toFixed(3) + ")";
        bgc.fillRect(b.x + wd.x, y + wd.y, 2, 3);
      }
    }
  }

  function drawSky(t) {
    bgc.fillStyle = skyGrad;
    bgc.fillRect(0, 0, W, H);

    drawAurora(t);

    for (let i = 0; i < stars.length; i++) {
      const s = stars[i];
      const a = s.a * (0.55 + 0.45 * Math.sin(t * s.sp + s.tw));
      bgc.fillStyle = "rgba(" + s.tint + "," + a.toFixed(3) + ")";
      bgc.beginPath();
      bgc.arc(s.x, s.y, s.r, 0, TAU);
      bgc.fill();
    }

    drawShootingStar();

    const mr = Math.max(16, Math.min(W, H) * 0.028);
    bgc.fillStyle = moonGrad;
    bgc.fillRect(W * 0.8 - mr * 5, H * 0.16 - mr * 5, mr * 10, mr * 10);
    bgc.fillStyle = "rgba(255,249,230,0.92)";
    bgc.beginPath();
    bgc.arc(W * 0.8, H * 0.16, mr, 0, TAU);
    bgc.fill();

    bgc.fillStyle = horizonGrad;
    bgc.fillRect(0, H * 0.35, W, H * 0.65);

    drawCity(cityBack, "#080c1f", 0.34, 0.26, H - 5, t);
    drawCity(cityFront, "#04060e", 0.62, 0.45, H, t);

    bgc.fillStyle = "#03040a";
    bgc.fillRect(0, H - 5, W, 5);
  }

  /* ---------------------------------------------------------
     4) Fireworks engine
     --------------------------------------------------------- */
  const ROCKET_G = 900;
  const MAX_SPARKS = 1900;
  const rockets = [];
  const sparks = [];

  function emit(x, y, dx, dy, speed, hue, life, size, grav, drag, crackleChance) {
    if (sparks.length >= MAX_SPARKS) return;
    const h = ((hue + rand(-9, 9)) % 360 + 360) % 360;
    sparks.push({
      x, y, px: x, py: y,
      vx: dx * speed,
      vy: dy * speed,
      life, max: life, size, grav, drag,
      color: "hsl(" + h.toFixed(0) + ", 100%, " + (60 + Math.random() * 26).toFixed(0) + "%)",
      tw: rand(0, TAU),
      tws: rand(6, 16),
      crackle: crackleChance ? Math.random() < crackleChance : false,
      crackled: false,
    });
  }

  function dirsFor(shape, count) {
    const out = [];

    if (shape === "heart") {
      for (let i = 0; i < count; i++) {
        const t = (i / count) * TAU;
        const x = 16 * Math.pow(Math.sin(t), 3);
        const y = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
        const m = Math.hypot(x, y) || 1;
        out.push([x / m, y / m]);
      }
      return out;
    }

    if (shape === "star") {
      const verts = [];
      for (let i = 0; i < 10; i++) {
        const rr = i % 2 ? 0.46 : 1;
        const a = -Math.PI / 2 + (i * Math.PI) / 5;
        verts.push([Math.cos(a) * rr, Math.sin(a) * rr]);
      }
      for (let i = 0; i < count; i++) {
        const t = (i / count) * verts.length;
        const k = Math.floor(t);
        const f = t - k;
        const a = verts[k % verts.length];
        const b = verts[(k + 1) % verts.length];
        const x = a[0] + (b[0] - a[0]) * f;
        const y = a[1] + (b[1] - a[1]) * f;
        const m = Math.hypot(x, y) || 1;
        out.push([x / m, y / m]);
      }
      return out;
    }

    const offset = rand(0, TAU);
    const jitter = shape === "ring" ? 0.012 : 0.03;
    for (let i = 0; i < count; i++) {
      const a = offset + (i / count) * TAU + rand(-jitter, jitter);
      out.push([Math.cos(a), Math.sin(a)]);
    }
    return out;
  }

  function explodeSimple(x, y, shape, palette, power) {
    const P = power || 1;

    if (shape === "heart" || shape === "star") {
      const isHeart = shape === "heart";
      const count = isHeart ? 160 : 142;
      const dirs = dirsFor(shape, count);
      for (let i = 0; i < count; i++) {
        const speed = (isHeart ? rand(185, 228) : rand(212, 252)) * P;
        const life = isHeart ? rand(1.75, 2.3) : rand(1.45, 2.0);
        emit(x, y, dirs[i][0], dirs[i][1], speed, pick(palette), life, rand(1.15, 2.0),
          isHeart ? 22 : 40, isHeart ? 1.5 : 1.38, 0);
      }
      return;
    }

    if (shape === "ring") {
      const count = 130;
      const dirs = dirsFor("ring", count);
      for (let i = 0; i < count; i++) {
        emit(x, y, dirs[i][0], dirs[i][1], rand(238, 268) * P, pick(palette),
          rand(1.2, 1.72), rand(1.1, 1.9), 50, 1.34, 0);
      }
      return;
    }

    if (shape === "double") {
      const count = 132;
      const dirs = dirsFor("ring", count);
      for (let i = 0; i < count; i++) {
        const outer = i % 2 === 0;
        const speed = (outer ? rand(255, 286) : rand(145, 175)) * P;
        const hue = outer ? palette[0] : palette[1 % palette.length];
        const life = outer ? rand(1.25, 1.75) : rand(1.15, 1.6);
        emit(x, y, dirs[i][0], dirs[i][1], speed, hue + rand(-6, 6), life,
          rand(1.05, 1.85), 48, 1.34, 0);
      }
      return;
    }

    if (shape === "chrysanthemum") {
      const count = 165;
      const dirs = dirsFor("radial", count);
      for (let i = 0; i < count; i++) {
        emit(x, y, dirs[i][0], dirs[i][1], rand(150, 330) * P, pick(palette),
          rand(1.85, 2.7), rand(1.1, 1.85), 68, 0.98, 0.07);
      }
      return;
    }

    if (shape === "palm") {
      const arms = 46;
      const dirs = dirsFor("radial", arms);
      for (let i = 0; i < arms; i++) {
        const a = Math.atan2(dirs[i][1], dirs[i][0]);
        const speed = rand(225, 330) * P;
        const hue = pick(palette);
        const life = rand(1.7, 2.35);
        for (let b = -1; b <= 1; b++) {
          const ang = a + b * 0.085;
          emit(x, y, Math.cos(ang), Math.sin(ang), speed * (b === 0 ? 1 : 0.72),
            hue + rand(-6, 6), life * (b === 0 ? 1 : 0.85),
            b === 0 ? rand(2.4, 3.3) : rand(1.6, 2.3), 96, 0.95, 0);
        }
      }
      return;
    }

    if (shape === "willow") {
      const count = 125;
      const dirs = dirsFor("ring", count);
      const golds = [45, 38, 30];
      for (let i = 0; i < count; i++) {
        emit(x, y, dirs[i][0], dirs[i][1], rand(115, 188) * P, pick(golds) + rand(-4, 4),
          rand(2.3, 3.1), rand(1.0, 1.75), 112, 0.98, 0);
      }
      return;
    }

    if (shape === "spiral") {
      const count = 144;
      const offset = rand(0, TAU);
      for (let i = 0; i < count; i++) {
        const arm = i % 2;
        const k = Math.floor(i / 2) / (count / 2);
        const a = arm * Math.PI + k * Math.PI * 2.6 + offset;
        emit(x, y, Math.cos(a), Math.sin(a), (92 + k * 215) * P, pick(palette),
          rand(1.3, 2.05), rand(1.1, 1.85), 40, 1.15, 0.08);
      }
      return;
    }

    if (shape === "saturn") {
      const ring = dirsFor("ring", 122);
      const inner = dirsFor("radial", 66);
      const ringHue = palette[0];
      const innerHue = palette[1 % palette.length];
      for (let i = 0; i < ring.length; i++) {
        emit(x, y, ring[i][0], ring[i][1] * 0.42, rand(228, 256) * P, ringHue + rand(-5, 5),
          rand(1.45, 1.95), rand(1.15, 2.0), 16, 1.32, 0);
      }
      for (let i = 0; i < inner.length; i++) {
        emit(x, y, inner[i][0], inner[i][1], rand(58, 150) * P, innerHue + rand(-6, 6),
          rand(0.95, 1.5), rand(0.95, 1.6), 48, 1.4, 0.1);
      }
      return;
    }

    /* peony (default) */
    const count = 150;
    const dirs = dirsFor("radial", count);
    for (let i = 0; i < count; i++) {
      emit(x, y, dirs[i][0], dirs[i][1], rand(85, 320) * P, pick(palette),
        rand(1.05, 1.88), rand(1.0, 2.0), 58, 1.28, 0.14);
    }
  }

  function flash(x, y, hue, power) {
    fxc.globalCompositeOperation = "lighter";
    const r = 70 * power;
    const g = fxc.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "hsla(" + hue + ", 100%, 91%, 0.95)");
    g.addColorStop(0.35, "hsla(" + hue + ", 100%, 72%, 0.32)");
    g.addColorStop(1, "hsla(" + hue + ", 100%, 60%, 0)");
    fxc.globalAlpha = 0.6;
    fxc.fillStyle = g;
    fxc.beginPath();
    fxc.arc(x, y, r, 0, TAU);
    fxc.fill();
    fxc.globalAlpha = 1;
  }

  function explode(x, y, shapeIn, palette, power) {
    power = power || 1;
    let shape = shapeIn;
    if (!shape || shape === "mixed") shape = pick(MIXED_SHAPES);

    if (shape === "multi") {
      explodeSimple(x, y, "peony", palette, 0.72 * power);
      flash(x, y, palette[0], power * 0.9);
      boom(0.17);
      for (let i = 0; i < 3; i++) {
        const a = rand(0, TAU);
        const dist = rand(34, 64) * power;
        const sx = x + Math.cos(a) * dist;
        const sy = y + Math.sin(a) * dist * 0.72;
        const sub = pick(["ring", "heart", "star", "peony", "spiral"]);
        const subPal = Math.random() < 0.6 ? palette : pick(PALETTES);
        setTimeout(() => {
          explodeSimple(sx, sy, sub, subPal, 0.6 * power);
          flash(sx, sy, subPal[0], 0.55);
          boom(0.12);
        }, 240 + i * 110);
      }
      return;
    }

    explodeSimple(x, y, shape, palette, power);
    flash(x, y, palette[0], power);
    boom(shape === "willow" ? 0.14 : 0.19);
  }

  function pickBurstShape(vibe) {
    const v = VIBES[vibe] || VIBES.custom;
    if (v.shape === "mixed") {
      return pick(["peony", "ring", "heart", "star", "willow", "spiral", "double", "saturn", "chrysanthemum", "palm"]);
    }
    if (Math.random() < 0.7) return v.shape;
    return pick(["peony", "ring", "chrysanthemum", "willow", "spiral", "double", "palm", "saturn"]);
  }

  function launchRocket(x, targetY, opts) {
    opts = opts || {};
    const vibe = VIBES[state.vibe] || VIBES.custom;
    const sx = typeof x === "number" ? x : rand(W * 0.08, W * 0.92);
    const ty = clamp(
      typeof targetY === "number" ? targetY : rand(H * 0.1, H * 0.42),
      H * 0.07, H * 0.72
    );
    const shape = opts.shape || pickBurstShape(state.vibe);
    const palette = opts.palette || (Math.random() < 0.68 ? vibe.palette : pick(PALETTES));
    const dist = Math.max(80, H + 12 - ty);

    rockets.push({
      x: sx,
      y: H + 12,
      vx: rand(-26, 26),
      vy: -Math.sqrt(2 * ROCKET_G * dist),
      targetY: ty,
      hue: palette[0],
      shape,
      palette,
      trail: [],
      emitT: 0,
    });
  }

  function updateRockets(dt) {
    for (let i = rockets.length - 1; i >= 0; i--) {
      const r = rockets[i];
      r.vy += ROCKET_G * dt;
      r.x += r.vx * dt;
      r.y += r.vy * dt;

      /* exhaust embers */
      r.emitT += dt;
      while (r.emitT > 0.03) {
        r.emitT -= 0.03;
        emit(r.x + rand(-1.2, 1.2), r.y + rand(0, 2), rand(-0.45, 0.45), rand(0.3, 0.9),
          rand(40, 90), r.hue, rand(0.28, 0.55), rand(0.8, 1.4), 55, 1.3, 0);
      }

      r.trail.push(r.x, r.y);
      if (r.trail.length > 30) r.trail.splice(0, 2);

      for (let j = 0; j < r.trail.length - 2; j += 2) {
        const a = (j / r.trail.length) * 0.55;
        fxc.fillStyle = "hsla(" + r.hue + ", 100%, 76%, " + a.toFixed(3) + ")";
        fxc.beginPath();
        fxc.arc(r.trail[j], r.trail[j + 1], 1.6, 0, TAU);
        fxc.fill();
      }

      fxc.fillStyle = "hsl(" + r.hue + ", 100%, 92%)";
      fxc.beginPath();
      fxc.arc(r.x, r.y, 2.6, 0, TAU);
      fxc.fill();

      if (r.vy >= -30 || r.y <= r.targetY) {
        explode(r.x, r.y, r.shape, r.palette, 1);
        rockets.splice(i, 1);
      }
    }
  }

  function updateSparks(dt, t) {
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.life -= dt;
      if (s.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }

      s.vy += s.grav * dt;
      const d = Math.exp(-s.drag * dt);
      s.vx *= d;
      s.vy *= d;

      const k = s.life / s.max;

      /* crackling glitter near the end */
      if (s.crackle && !s.crackled && k < 0.42) {
        s.crackled = true;
        for (let c = 0; c < 3; c++) {
          const a = rand(0, TAU);
          emit(s.x, s.y, Math.cos(a), Math.sin(a), rand(30, 95), 45 + rand(-8, 8),
            rand(0.22, 0.45), rand(0.7, 1.1), 30, 1.6, 0);
        }
      }

      s.px = s.x;
      s.py = s.y;
      s.x += s.vx * dt;
      s.y += s.vy * dt;

      let a = k * k;
      if (k < 0.85) a *= 0.7 + 0.3 * Math.sin(t * s.tws + s.tw);

      fxc.globalAlpha = clamp(a, 0, 1);
      fxc.strokeStyle = s.color;
      fxc.lineWidth = s.size * (0.45 + 0.55 * k);
      fxc.beginPath();
      fxc.moveTo(s.px, s.py);
      fxc.lineTo(s.x + 0.01, s.y);
      fxc.stroke();
    }
    fxc.globalAlpha = 1;
  }

  function initDust() {
    dust.length = 0;
    const n = Math.max(18, Math.min(46, Math.round(W / 26)));
    for (let i = 0; i < n; i++) {
      dust.push({
        x: rand(0, W),
        y: rand(0, H),
        r: rand(0.7, 1.9),
        vy: rand(-16, -4),
        vx: rand(-5, 5),
        ph: rand(0, TAU),
        sp: rand(0.5, 1.3),
        hue: pick([45, 42, 330, 200]),
      });
    }
  }

  function drawDust(t, dt) {
    for (let i = 0; i < dust.length; i++) {
      const d = dust[i];
      d.y += d.vy * dt;
      d.x += (Math.sin(t * d.sp + d.ph) * 9 + d.vx) * dt;
      if (d.y < -8) {
        d.y = H + 8;
        d.x = rand(0, W);
      }
      const a = 0.18 + 0.22 * Math.sin(t * d.sp * 2 + d.ph);
      if (a <= 0.01) continue;
      fxc.fillStyle = "hsla(" + d.hue + ", 100%, 76%, " + a.toFixed(3) + ")";
      fxc.beginPath();
      fxc.arc(d.x, d.y, d.r, 0, TAU);
      fxc.fill();
    }
  }

  /* ---------------------------------------------------------
     5) Frame loop
     --------------------------------------------------------- */
  let last = 0;
  let autoTimer = 1.2;
  let bgSkip = 0;

  function frame(now) {
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
    last = now;
    const t = now / 1000;

    updateShootingStar(dt);
    /* sky is drawn at ~30fps — plenty for twinkles, saves a lot of GPU time */
    if ((bgSkip++ & 1) === 0) drawSky(t);

    /* fade old trails */
    fxc.globalCompositeOperation = "destination-out";
    fxc.fillStyle = "rgba(0,0,0," + (1 - Math.pow(0.86, dt * 60)).toFixed(4) + ")";
    fxc.fillRect(0, 0, W, H);

    fxc.globalCompositeOperation = "lighter";
    fxc.lineCap = "round";
    updateRockets(dt);
    updateSparks(dt, t);
    drawDust(t, dt);
    fxc.globalCompositeOperation = "source-over";

    autoTimer -= dt;
    if (autoTimer <= 0) {
      if (!document.hidden) launchRocket();
      autoTimer = REDUCED ? rand(4, 7) : rand(1.1, 2.5);
      if (!REDUCED && Math.random() < 0.2) {
        setTimeout(() => launchRocket(), 180);
      }
    }

    requestAnimationFrame(frame);
  }

  /* ---------------------------------------------------------
     6) Sound (optional, Web Audio — no files)
     --------------------------------------------------------- */
  let audio = null;
  let noiseBuf = null;
  let soundOn = false;

  function ensureAudio() {
    if (!audio) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try { audio = new AC(); } catch (_) { return; }
    }
    if (audio.state === "suspended") audio.resume();
  }

  function makeNoise() {
    if (noiseBuf || !audio) return noiseBuf;
    const len = Math.floor(audio.sampleRate * 0.6);
    noiseBuf = audio.createBuffer(1, len, audio.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.2);
    }
    return noiseBuf;
  }

  function boom(vol) {
    if (!soundOn || !audio) return;
    const buf = makeNoise();
    if (!buf) return;

    const t0 = audio.currentTime;
    const src = audio.createBufferSource();
    src.buffer = buf;

    const lp = audio.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.setValueAtTime(1500, t0);
    lp.frequency.exponentialRampToValueAtTime(220, t0 + 0.5);

    const gain = audio.createGain();
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(vol, t0 + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.55);

    src.connect(lp).connect(gain).connect(audio.destination);
    src.start(t0);
    src.stop(t0 + 0.6);
  }

  function setSoundUI() {
    el.sound.textContent = soundOn ? "🔊" : "🔇";
    el.sound.classList.toggle("on", soundOn);
    el.sound.setAttribute("aria-label", soundOn ? "Sound off" : "Sound on");
  }

  /* ---------------------------------------------------------
     7) Wish rendering + finales
     --------------------------------------------------------- */
  let typeToken = 0;

  function setMessage(text, instant) {
    const token = ++typeToken;
    el.message.textContent = "";
    el.message.classList.remove("typing");

    if (instant || REDUCED) {
      el.message.textContent = text;
      return;
    }

    el.message.classList.add("typing");
    let i = 0;
    const step = () => {
      if (token !== typeToken) return;
      i += 1;
      el.message.textContent = text.slice(0, i);
      if (i < text.length) {
        setTimeout(step, 16 + Math.random() * 20);
      } else {
        el.message.classList.remove("typing");
      }
    };
    step();
  }

  function applyWish(wish, opts) {
    opts = opts || {};
    const p = PRESETS[wish.vibe] || PRESETS.custom;
    state.vibe = wish.vibe;

    const name = (wish.name || p.name || "Dost").trim();
    const message = (wish.message || p.message || "").trim();
    const from = (wish.from || "").trim();

    el.toName.textContent = name;
    setMessage(message, !!opts.instant);

    if (from) {
      el.fromName.textContent = from;
      el.fromLine.hidden = false;
    } else {
      el.fromLine.hidden = true;
    }

    if (opts.celebrate) finale(wish.vibe, !!opts.grand);
  }

  function finale(vibe, grand) {
    const v = VIBES[vibe] || VIBES.custom;
    const pal = v.palette;
    const main = v.shape === "mixed" ? pick(["heart", "star", "ring", "spiral"]) : v.shape;
    const cx = W * 0.5;
    const heroY = H * 0.33;
    const heroPower = main === "heart" ? 1.45 : main === "star" ? 1.35 : main === "ring" ? 1.28 : 1.2;

    const steps = [
      [0, cx, heroY, main, pal, heroPower],
      [300, W * 0.22, H * 0.44, "ring", pick(PALETTES), 0.95],
      [520, W * 0.78, H * 0.4, "double", pick(PALETTES), 0.95],
      [820, W * 0.12, H * 0.26, "spiral", pal, 0.8],
      [980, W * 0.88, H * 0.26, "peony", pick(PALETTES), 0.85],
      [1220, cx, H * 0.16, "willow", [45, 38, 30], 1.0],
    ];

    if (grand) {
      steps.push(
        [1480, W * 0.34, H * 0.22, "heart", [330, 345, 310], 1.05],
        [1650, W * 0.66, H * 0.22, "star", [45, 330, 15], 1.0],
        [1900, cx, H * 0.36, "chrysanthemum", pal, 1.05],
        [2140, W * 0.26, H * 0.5, "palm", pick(PALETTES), 0.85],
        [2300, W * 0.74, H * 0.5, "palm", pick(PALETTES), 0.85]
      );
    }

    steps.forEach((s) => {
      setTimeout(() => explode(s[1], s[2], s[3], s[4], s[5]), s[0]);
    });

    const rocketsN = grand ? 6 : 4;
    for (let i = 0; i < rocketsN; i++) {
      setTimeout(() => launchRocket(), (grand ? 1100 : 900) + i * 420);
    }
  }

  /* ---------------------------------------------------------
     8) Toast + share helpers
     --------------------------------------------------------- */
  let toastTimer = 0;
  function toast(text) {
    el.toast.textContent = text;
    el.toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove("show"), 2000);
  }

  function shareBaseUrl() {
    try {
      const u = new URL(location.href);
      u.hash = "";
      u.search = "";
      return u;
    } catch (_) {
      return null;
    }
  }

  function buildLink(wish) {
    const p = new URLSearchParams();
    p.set("to", wish.name);
    p.set("msg", wish.message);
    p.set("vibe", wish.vibe);
    if (wish.from) p.set("from", wish.from);

    const u = shareBaseUrl();
    if (u) {
      u.search = p.toString();
      return u.toString();
    }
    return location.href.split("?")[0].split("#")[0] + "?" + p.toString();
  }

  function shareText(wish, link) {
    const lines = ["🎆 *Happy New Year, " + wish.name + "!*", "", wish.message, ""];
    lines.push("✨ Ye link kholo, fireworks ke saath wish dekho:");
    lines.push(link);
    if (wish.from) {
      lines.push("");
      lines.push("— " + wish.from);
    }
    return lines.join("\n");
  }

  function copyText(text) {
    return new Promise((resolve) => {
      const fallback = () => {
        try {
          el.shareLink.focus();
          el.shareLink.select();
          el.shareLink.setSelectionRange(0, text.length);
          resolve(document.execCommand("copy"));
        } catch (_) {
          resolve(false);
        }
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(() => resolve(true), fallback);
      } else {
        fallback();
      }
    });
  }

  /* ---------------------------------------------------------
     9) Wish form (composer)
     --------------------------------------------------------- */
  function syncPills(vibe) {
    el.pills.forEach((p) => p.classList.toggle("is-active", p.dataset.vibe === vibe));
  }

  function openPanel() {
    el.composer.classList.add("open");
    if (window.matchMedia("(pointer: fine)").matches) {
      setTimeout(() => el.name.focus({ preventScroll: true }), 140);
    }
  }

  function closePanel() {
    el.composer.classList.remove("open");
  }

  el.pills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const vibe = pill.dataset.vibe;
      const p = PRESETS[vibe] || PRESETS.custom;
      formVibe = vibe;
      syncPills(vibe);

      if (vibe === "custom") {
        el.name.value = "";
        el.msg.value = "";
      } else {
        el.name.value = p.name;
        el.msg.value = p.message;
      }

      applyWish({
        vibe,
        name: el.name.value,
        message: el.msg.value,
        from: el.from.value.trim(),
      }, { celebrate: true });
      ensureAudio();
    });
  });

  el.form.addEventListener("submit", (e) => {
    e.preventDefault();
    ensureAudio();

    const vibe = PRESETS[formVibe] ? formVibe : "friends";
    const p = PRESETS[vibe];
    const wish = {
      vibe,
      name: el.name.value.trim() || p.name,
      message: el.msg.value.trim() || p.message,
      from: el.from.value.trim().slice(0, 30),
    };

    applyWish(wish, { celebrate: true, typing: true });
    saveState(wish);
    closePanel();
    openShare(wish);
  });

  el.toggle.addEventListener("click", () => {
    openPanel();
    ensureAudio();
  });
  el.close.addEventListener("click", closePanel);

  el.sound.addEventListener("click", () => {
    soundOn = !soundOn;
    setSoundUI();
    if (soundOn) {
      ensureAudio();
      boom(0.12);
    }
  });

  /* ---------------------------------------------------------
     10) Share modal
     --------------------------------------------------------- */
  let currentShare = null;

  function openShare(wish) {
    const link = buildLink(wish);
    const text = shareText(wish, link);
    currentShare = { wish, link, text };

    el.spTo.textContent = wish.name;
    el.spMsg.textContent = wish.message;
    el.shareLink.value = link;
    el.shareWa.href = "https://wa.me/?text=" + encodeURIComponent(text);
    el.sharePreview.href = link;
    el.shareNative.hidden = typeof navigator.share !== "function";

    const host = location.hostname;
    const isLocal = location.protocol === "file:" || !host || host === "localhost" ||
      host === "127.0.0.1" || host === "0.0.0.0" || host === "[::1]";
    el.shareNote.hidden = !isLocal;

    el.shareModal.hidden = false;
    document.body.classList.add("modal-open");
  }

  function closeShare() {
    el.shareModal.hidden = true;
    document.body.classList.remove("modal-open");
  }

  el.shareClose.addEventListener("click", closeShare);
  el.shareBackdrop.addEventListener("click", closeShare);

  el.shareEdit.addEventListener("click", () => {
    closeShare();
    openPanel();
  });

  el.copyLink.addEventListener("click", () => {
    if (!currentShare) return;
    copyText(currentShare.link).then((ok) => {
      el.copyLink.textContent = ok ? "Copied ✓" : "Select karo";
      toast(ok ? "Link copy ho gaya ✅" : "Copy nahi hua — link select karke copy karo");
      setTimeout(() => { el.copyLink.textContent = "Copy"; }, 1700);
    });
  });

  el.shareLink.addEventListener("focus", () => {
    el.shareLink.select();
  });

  el.shareNative.addEventListener("click", async () => {
    if (!currentShare || typeof navigator.share !== "function") return;
    try {
      await navigator.share({
        title: "Happy New Year ✨",
        text: currentShare.text,
        url: currentShare.link,
      });
    } catch (_) {
      /* user cancelled */
    }
  });

  /* ---------------------------------------------------------
     11) Recipient gate
     --------------------------------------------------------- */
  let incoming = null;
  let gateOpened = false;

  function showGate(wish) {
    incoming = wish;
    document.body.classList.add("gated");
    el.stage.hidden = true;
    el.gate.hidden = false;
    el.gate.classList.remove("hide");

    if (wish.from) {
      el.gateFromName.textContent = wish.from;
      el.gateFrom.hidden = false;
    } else {
      el.gateFrom.hidden = true;
    }

    el.gateSeal.textContent = wish.vibe === "girlfriend" ? "❤" :
      wish.vibe === "crush" ? "★" : wish.vibe === "friends" ? "✦" : "✧";
  }

  function openGate() {
    if (!incoming || gateOpened) return;
    gateOpened = true;

    ensureAudio();
    soundOn = true;
    setSoundUI();

    el.gate.classList.add("hide");
    document.body.classList.remove("gated");
    el.stage.hidden = false;

    const wish = incoming;
    incoming = null;

    applyWish(wish, { typing: true });
    finale(wish.vibe, true);

    setTimeout(() => { el.gate.hidden = true; }, 760);
  }

  el.gateBtn.addEventListener("click", openGate);
  el.envelope.addEventListener("click", openGate);
  el.envelope.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openGate();
    }
  });

  /* ---------------------------------------------------------
     12) Global interactions
     --------------------------------------------------------- */
  window.addEventListener("pointerdown", (e) => {
    if (e.target.closest(".composer, .sound-btn, .modal, .gate")) return;
    if (!el.shareModal.hidden || !el.gate.hidden) return;
    ensureAudio();
    if (typeof e.button === "number" && e.button !== 0) return;
    launchRocket(e.clientX, e.clientY, { shape: pickBurstShape(state.vibe) });
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!el.shareModal.hidden) closeShare();
      else closePanel();
    }
  });

  /* ---------------------------------------------------------
     13) Countdown
     --------------------------------------------------------- */
  function targetNewYear() {
    const now = new Date();
    return new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0, 0);
  }

  let shownYear = 0;

  function updateCountdown() {
    const target = targetNewYear();
    const year = target.getFullYear();
    if (shownYear !== year) {
      shownYear = year;
      el.dateLine.textContent = "31 · 12 · " + year;
    }

    const diff = Math.max(0, target.getTime() - Date.now());
    const total = Math.floor(diff / 1000);
    const d = Math.floor(total / 86400);
    const h = Math.floor((total % 86400) / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;

    el.dd.textContent = String(d).padStart(2, "0");
    el.dh.textContent = String(h).padStart(2, "0");
    el.dm.textContent = String(m).padStart(2, "0");
    el.ds.textContent = String(s).padStart(2, "0");
  }

  /* ---------------------------------------------------------
     14) Storage + init
     --------------------------------------------------------- */
  function saveState(wish) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(wish));
    } catch (_) { /* private mode */ }
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : null;
    } catch (_) {
      return null;
    }
  }

  function readWishFromParams(params) {
    const vibeParam = params.get("vibe");
    const vibe = PRESETS[vibeParam] ? vibeParam : "friends";
    const p = PRESETS[vibe];
    return {
      vibe,
      name: (params.get("to") || p.name).trim().slice(0, 40) || p.name,
      message: (params.get("msg") || p.message).trim().slice(0, 240) || p.message,
      from: (params.get("from") || "").trim().slice(0, 30),
    };
  }

  function init() {
    resize();
    window.addEventListener("resize", resize);

    const params = new URLSearchParams(location.search);
    const hasWish = params.has("to") || params.has("msg");

    /* prime the form either way, so "Apna wish likho" is always ready to use */
    const saved = loadState();
    const fv = saved && PRESETS[saved.vibe] ? saved.vibe : "friends";
    const draft = {
      vibe: fv,
      name: (saved && typeof saved.name === "string" && saved.name.trim()) || PRESETS[fv].name,
      message: (saved && typeof saved.message === "string" && saved.message.trim()) || PRESETS[fv].message,
      from: (saved && typeof saved.from === "string" && saved.from.trim()) || "",
    };
    formVibe = fv;
    syncPills(fv);
    el.name.value = draft.name;
    el.msg.value = draft.message;
    el.from.value = draft.from;

    if (hasWish) {
      /* shared link → recipient wish page (with reveal gate) */
      showGate(readWishFromParams(params));
    } else {
      /* create mode → open the wish form */
      state.vibe = fv;
      applyWish(draft, { instant: true });

      setTimeout(() => launchRocket(), 450);
      setTimeout(() => openPanel(), 750);
      setTimeout(() => finale(fv, false), 950);
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    requestAnimationFrame(frame);
  }

  init();
})();
