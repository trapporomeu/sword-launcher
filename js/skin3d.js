/* A skin in 3D on a plain 2D canvas (no WebGL, same result in every browser):
   const v = Skin3D(box, 5); v.set(skinCanvas, slim); v.turn(0.5)
   Drag or the arrow keys turn it; a plain click shows the other side. */
(function () {
  /* part: base x y, overlay x y, w h d, centre x y (in skin pixels, from the middle of the body) */
  const parts = s => { const a = s ? 3 : 4; return {head: [0, 0, 32, 0, 8, 8, 8, 0, -12], body: [16, 16, 16, 32, 8, 12, 4, 0, -2], ra: [40, 16, 40, 32, a, 12, 4, -4 - a / 2, -2], la: [32, 48, 48, 48, a, 12, 4, 4 + a / 2, -2], rl: [0, 16, 0, 32, 4, 12, 4, -2, 10], ll: [16, 48, 0, 48, 4, 12, 4, 2, 10]}; };
  window.Skin3D = function (box, K) {
    const cv = document.createElement("canvas"), R = Math.min(3, Math.max(2, Math.ceil(window.devicePixelRatio || 1))), W = 30 * K, H = 40 * K, g = cv.getContext("2d");
    cv.className = "sk3d"; cv.width = W * R; cv.height = H * R; cv.style.width = W + "px"; cv.style.height = H + "px"; box.append(cv);
    let yaw = -.45, pitch = .14, held = null, moved = 0, skin = null, slim = false;
    function draw() {
      g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); if (!skin) return;
      const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), S = K * R;
      /* x right, y down, z towards you */
      const rot = ([x, y, z]) => { const X = x * cy + z * sy, Z = z * cy - x * sy; return [X, y * cp + Z * sp, Z * cp - y * sp]; };
      const box3 = ([bx, by, ox, oy, w, h, d, cx, cY]) => {
        const layer = (x, y, G, front) => {
          const a = w / 2 + G, b = h / 2 + G, c = d / 2 + G;
          /* texture x y w h, shade, then the corner at the texture's top left, its right and its down direction, and the normal */
          for (const [fx, fy, fw, fh, sh, o, r, n, m] of [
            [d, d, w, h, 0, [-a, -b, c], [2 * a, 0, 0], [0, 2 * b, 0], [0, 0, 1]], [2 * d + w, d, w, h, .1, [a, -b, -c], [-2 * a, 0, 0], [0, 2 * b, 0], [0, 0, -1]],
            [0, d, d, h, .16, [-a, -b, -c], [0, 0, 2 * c], [0, 2 * b, 0], [-1, 0, 0]], [d + w, d, d, h, .16, [a, -b, c], [0, 0, -2 * c], [0, 2 * b, 0], [1, 0, 0]],
            [d, 0, w, d, 0, [-a, -b, -c], [2 * a, 0, 0], [0, 0, 2 * c], [0, -1, 0]], [d + w, 0, w, d, .3, [-a, b, c], [2 * a, 0, 0], [0, 0, -2 * c], [0, 1, 0]]]) {
            if (rot(m)[2] > 0 !== front) continue;
            const O = rot([o[0] + cx, o[1] + cY, o[2]]), U = rot(r), V = rot(n);
            g.setTransform(U[0] / fw * S, U[1] / fw * S, V[0] / fh * S, V[1] / fh * S, cv.width / 2 + O[0] * S, cv.height / 2 + O[1] * S);
            g.imageSmoothingEnabled = false; g.drawImage(skin, x + fx, y + fy, fw, fh, 0, 0, fw + .04, fh + .04);
            if (sh && !G) { g.fillStyle = `rgba(0,0,0,${sh})`; g.fillRect(0, 0, fw + .04, fh + .04); }
          }
        };
        layer(ox, oy, .5, false); layer(bx, by, 0, true); layer(ox, oy, .5, true);
      };
      const P = parts(slim), z = p => -p[7] * sy, far = a => a.sort((p, q) => z(p) - z(q)), low = far([P.rl, P.ll]), mid = far([P.ra, P.body, P.la]);
      (pitch >= 0 ? [...low, ...mid, P.head] : [P.head, ...mid, ...low]).forEach(box3);
    }
    const turn = a => { yaw += a; draw(); };
    box.addEventListener("pointerdown", e => { held = [e.clientX, e.clientY]; moved = 0; try { box.setPointerCapture(e.pointerId); } catch (x) {} });
    box.addEventListener("pointermove", e => { if (!held) return; const dx = e.clientX - held[0], dy = e.clientY - held[1]; held = [e.clientX, e.clientY]; moved += Math.abs(dx) + Math.abs(dy); yaw += dx * .012; pitch = Math.max(-.5, Math.min(.7, pitch + dy * .008)); draw(); });
    box.addEventListener("pointerup", () => { if (held && moved < 6) turn(Math.PI); held = null; }); box.addEventListener("pointercancel", () => { held = null; });
    box.addEventListener("keydown", e => { const k = {ArrowLeft: -.3, ArrowRight: .3, Enter: Math.PI, " ": Math.PI}[e.key]; if (k) { e.preventDefault(); turn(k); } });
    return {set(c, s) { skin = c; slim = !!s; draw(); }, turn, front() { yaw = -.45; pitch = .14; draw(); }, get yaw() { return yaw; }};
  };
})();
