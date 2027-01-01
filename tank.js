(() => {
  // 右侧六组发束沿各自的曲线起伏，发梢延迟回摆。
  const flowSettings = [
    // 长度、纵向锚点、深度、延时、纵向振幅、横向摆幅
    [590, 400, 0.22, 0.28, 15, 6],
    [531, 435, 0.74, 1.08, 16, 13],
    [585, 462, 0.38, 0.63, 19, 7],
    [411, 382, 0.61, 0.2, 14, 9],
    [425, 262, 0.05, -0.41, 15, 7],
    [351, 260, 0.15, 0.68, 12, 5],
  ];
  function flow(t, group, x, y) {
    const [length, base, depth, phase, height, width] = flowSettings[group];
    const dx = x - 1076,
      dy = y - base;
    const reach = Math.max(0, Math.min(1.18, Math.hypot(dx, dy * depth) / length));
    const gain = reach * reach * (2.35 - 1.35 * reach);
    const wave = (t * Math.PI) / 6;
    // 卷曲的发梢比水平投影更长，换向再晚一些。
    const tipY = [466, 842, 701, 646, 388, 349][group],
      tipX = [1633, 1427, 1548, 1347, 1412, 1397][group];
    const returnBend = Math.exp(-(((x - tipX) / 138) ** 2 + ((y - tipY) / 112) ** 2));
    const delay = phase + 2.74 * reach + 0.00168 * dy + returnBend * [0.43, 1.02, 0.87, 0.96, 0.37, 0.18][group];
    const a = wave * 2 - delay,
      b = wave * 3 - delay * 1.39 + 0.54;
    const sin = Math.sin,
      cos = Math.cos;
    const lift =
      0.76 * sin(a) + 0.22 * sin(b) + 0.19 * sin(wave - 0.46 * delay) + 0.07 * sin(wave * 5 - delay * 1.9);
    const sweep = 0.78 * cos(a - 0.32) + 0.29 * sin(b - 0.93) + 0.16 * cos(wave + 0.9);
    const curl = Math.min(1, Math.max(-1, dy / 240));
    const vx = width * gain * (1 + 0.29 * returnBend) * (sweep - 0.39 * curl * lift);
    const vy = height * gain * (1 + 0.2 * returnBend) * (lift + 0.14 * curl * sweep);
    return [vx, vy];
  }
  function flowTable(parts) {
    // 预采样一轮动作，帧间用三次插值保持速度连续。
    const count = 72;
    return parts.map(({ group, parts, xy }) => {
      const positions = Array.from({ length: count }, (_, i) => {
        const buffer = new Float32Array(xy.length * 2);
        xy.forEach(([x, y], j) => {
          const [vx, vy] = flow((12 * i) / count, group, x, y);
          buffer[j * 2] = x + vx;
          buffer[j * 2 + 1] = y + vy;
        });
        return buffer;
      });
      return (t) => {
        const time = ((((t % 12) + 12) % 12) * count) / 12,
          i = Math.floor(time),
          u = time - i;
        const a = positions[(i + count - 1) % count],
          b = positions[i % count],
          c = positions[(i + 1) % count],
          d = positions[(i + 2) % count];
        function coord(j) {
          const v =
            b[j] +
            0.5 *
              u *
              (c[j] - a[j] + u * (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j] + u * (3 * (b[j] - c[j]) + d[j] - a[j])));
          return Math.round(v * 100) / 100;
        }
        let path = '',
          n = 0;
        for (const s of parts) path += s || coord(n++) + ' ' + coord(n++) + ' ';
        return path.trim();
      };
    });
  }
  const T = (x, y) => 'translate(' + x + ' ' + y + ')',
    R = (a, x, y) => 'rotate(' + a + ' ' + x + ' ' + y + ')';
  function pose(bend, t, x = 0, y = 0, touch = 0, pat = 0) {
    const z = (t * Math.PI) / 6,
      w = Math.sin,
      c = Math.cos,
      pulse = (a, b) => Math.exp(-((t - a) ** 2) / (b * b));
    const smile = Math.max(touch, pulse(7.5, 0.66)),
      joy = Math.max(pat, pulse(7.5, 0.41)),
      b = Math.min(1, Math.max(...[1.86, 5.12, 5.48, 10.4].map((a) => pulse(a, 0.09)), joy * 1.65));
    const speak = Math.max(0, smile * (0.6 + 0.4 * w(21 * t))),
      q = w(z * 3),
      lean = w(z) * 1.5 + smile * 1.6;
    const o = {},
      put = (id, v, k = 'transform') => (o[id] = { [k]: v }),
      d = (id, v) => put(id, v, 'd'),
      op = (id, v) => put(id, v, 'opacity');
    for (const s of [-1, 1]) {
      let a = 8 + 5 * b,
        h = -5 + 16 * b,
        m = -37 + 49 * b - 17 * b * joy;
      let curve = 'M-40 ' + a + ' Q-6 ' + m + ' 43 ' + h;
      d('opening' + s, curve + ' Q38 ' + (18 - 4 * b) + ' 0 ' + (14 - 2 * b) + ' Q-18 11 -39 ' + a + 'Z');
      op('socket' + s, Math.min(1, (1 - b) * 6));
      d('lash' + s, curve + ' L48 ' + (h + 10 - 2 * b) + ' Q-6 ' + (m + 12) + ' -39 ' + (a + 2) + 'Z');
      d('crease' + s, 'M-36 ' + (a - 5) + ' Q-13 ' + (m - 10) + ' 29 ' + (h - 12));
      d('lower' + s, 'M-29 ' + (11 + b) + ' Q12 ' + (14 - 2 * b) + ' 32 ' + (15 + b));
      op('corner' + s, 1 - b);
      d('sheen' + s, 'M-28 ' + (a - 7) + ' Q-4 ' + (m + 1) + ' 34 ' + (h + 2));
      put('tips' + s, T(0, b * 17));
      put('brow' + s, T(0, -smile * 2 + 0.3 * q));
      put('iris' + s, T(s * (x * 6 + 2 * w(z * 2) + pulse(3.6, 0.47) * -6), -1 + y * 4 + 2 * pulse(3.6, 0.47)));
      put('flash' + s, T(w(z * 5) * 0.7, c(z * 4) * 0.7));
    }
    let width = 31,
      depth = 0.8 + 24 * speak,
      top = 10 - 14 * smile;
    d('smile', 'M-' + width + ' 0 Q0 ' + top + ' ' + width + ' 0Q0 ' + (top + depth * 2) + ' -' + width + ' 0Z');
    d(
      'tongue',
      'M-' +
        width * 0.6 +
        ' ' +
        (top * 0.32 + depth * 0.63) +
        ' Q0 ' +
        (top * 0.6 + depth * 0.18) +
        ' ' +
        width * 0.6 +
        ' ' +
        (top * 0.32 + depth * 0.63) +
        ' Q0 ' +
        (top * 0.68 + depth * 1.31) +
        ' -' +
        width * 0.6 +
        ' ' +
        (top * 0.32 + depth * 0.63),
    );
    d('lipLight', 'M-4 ' + (top * 0.5 + depth + 4) + 'q6 2 11 0q-5 4 -11 0');
    put('head', R(-lean * 0.51 + 0.73 * x, 765, 421));
    put('baby', R(w(z * 4) * 1.8 + pat * 4, 828, 89));
    put('bangs', R(w(z * 3 + 0.5) * 0.65, 790, 130));
    put('torso', T(0, -3 * q));
    put('arm', R(-0.42 * q, 792, 715));
    put('drop', R(w(z * 6) * 8 + 4 * q + touch * 12, 1002, 648));
    put('starGlint', 0.1 + 0.9 * c(4 * z) ** 12, 'opacity');
    for (const [id, path] of bend) d(id, path(t));
    put('whales', T(5 * w(z), 2 * c(z)));
    put('fish', T(74 * w(z + 0.35), 13 * w(2 * z)));
    put('bubbles', T(8 * w(z * 3), 35 * c(z)));
    op('rays', 0.65 + 0.32 * w(z * 2));
    put('fizz', T(3 * w(z * 4), 18 * c(z * 3)));
    op('glassGlint', 0.18 + 0.82 * c(z * 4) ** 6);
    op('light', 0.8 + 0.2 * c(z * 3));
    put('dust', T(24 * w(z), 35 * c(z)));
    op('spark', 0.18 + 0.8 * w(z * 3) ** 4);
    return o;
  }
  // 读取画稿中的静止发束，沿用各组原有的控制点和相位。
  function readLock(path) {
    const parts = [],
      xy = [];
    let x;
    for (const token of path.getAttribute('d').match(/[MLQCZ]|-?\d+(?:\.\d+)?/g)) {
      if (/[MLQCZ]/.test(token)) parts.push(token);
      else if (x === undefined) x = +token;
      else {
        xy.push([x, +token]);
        parts.push('');
        x = undefined;
      }
    }
    return { group: +path.dataset.flow, parts, xy };
  }

  // 直接打开 index.html 时，浏览器会限制 fetch 本地 SVG。用普通脚本按需载入同一份画稿。
  function loadArtwork() {
    const script = document.createElement('script');
    script.src = 'assets/tank-art.js';
    return new Promise((resolve, reject) => {
      script.onload = () => resolve(script.artwork);
      script.onerror = () => reject(new Error('无法读取鱼缸画稿'));
      document.head.append(script);
    }).finally(() => script.remove());
  }

  class FishTank extends HTMLElement {
    // 从眯眼微笑前一秒开始，首次进入就能看到招呼动作。
    time = 6.5;
    touched = -Infinity;
    count = 0;
    x = 0;
    y = 0;
    aimX = 0;
    aimY = 0;

    connectedCallback() {
      if (this.art) this.start();
      else if (!this.loading) this.load();
    }

    disconnectedCallback() {
      cancelAnimationFrame(this.frame);
      this.touched = -Infinity;
      this.aimX = this.aimY = 0;
      if (this.line) this.line.textContent = '';
    }

    async load() {
      this.loading = true;
      this.setAttribute('aria-busy', 'true');
      try {
        const button = document.createElement('button');
        button.type = 'button';
        button.setAttribute('aria-label', '和大肥鱼互动');
        button.innerHTML = await loadArtwork();
        const art = button.querySelector('svg');
        // 绘制顺序取决于发束之间的遮挡，不能用它推算发束编号。
        const locks = [...art.querySelectorAll('[data-flow]')];
        const paths = flowTable(locks.map(readLock));
        this.bend = locks.map((lock, i) => [lock.id, paths[i]]);
        this.nodes = Object.fromEntries([...art.querySelectorAll('[id]')].map((node) => [node.id, node]));
        this.art = art;
        this.line = document.createElement('div');
        this.line.className = 'tank-line';
        this.line.setAttribute('role', 'status');
        button.onpointermove = (e) => this.track(e);
        button.onpointerleave = () => {
          this.aimX = this.aimY = 0;
        };
        button.onclick = (e) => this.react(e);
        this.replaceChildren(button, this.line);
        if (this.isConnected) this.start();
      } catch (error) {
        console.warn('鱼缸动画加载失败', error);
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.textContent = '鱼缸加载失败，点击重试';
        retry.onclick = () => this.load();
        this.replaceChildren(retry);
      } finally {
        this.loading = false;
        this.removeAttribute('aria-busy');
      }
    }

    track(event) {
      // SVG 使用 xMidYMid slice，指针坐标须换回未裁切的画稿空间。
      const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(this.art.getScreenCTM().inverse());
      this.aimX = Math.max(-1, Math.min(1, (point.x - 877) / 570));
      this.aimY = Math.max(-1, Math.min(1, (point.y - 358) / 365));
      return point;
    }

    react(event) {
      if (this.inert) return;
      const { x, y } = event.detail ? this.track(event) : { x: 877, y: 358 };
      this.touched = this.time;
      this.pat = y < 275 && x > 564 && x < 1111;
      const drink = x > 276 && x < 510 && y > 466;
      const greetings = [
        '你来啦。我特意留了靠窗的位置。',
        '再坐一会儿吧，下一群鲸就快到了。',
        '诶？奶油沾到脸上了吗？',
      ];
      this.line.textContent = this.pat
        ? '嘘，头顶这只刚刚睡着。'
        : drink
          ? '这杯「蓝鲸苏打」，请慢用。'
          : greetings[this.count++ % greetings.length];
    }

    start() {
      let last = performance.now();
      const draw = (now) => {
        const dt = Math.max(0, Math.min(0.06, (now - last) / 1000));
        last = now;
        this.time += dt;
        this.x += (this.aimX - this.x) * (1 - Math.exp(-dt * 5));
        this.y += (this.aimY - this.y) * (1 - Math.exp(-dt * 5));
        const t = this.time - this.touched;
        if (t > 2.8 && this.line.textContent) this.line.textContent = '';
        const reaction = Math.min(1, t * 6) * Math.max(0, Math.min(1, (2.04 - t) * 2.3));
        const joy = this.pat ? reaction : reaction * Math.max(0, 1 - Math.abs(t - 0.55) * 3);
        const settings = pose(this.bend, this.time % 12, this.x, this.y, reaction, joy);
        for (const id in settings) {
          for (const key in settings[id]) this.nodes[id].setAttribute(key, settings[id][key]);
        }
        this.frame = requestAnimationFrame(draw);
      };
      this.frame = requestAnimationFrame(draw);
    }
  }
  customElements.define('fish-tank', FishTank);
})();
