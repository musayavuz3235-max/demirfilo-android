// Dokunma: iki sanal kol + ekrana dokun = oraya uç + sürükle = bak/dön + iki parmak = yakınlaş
export class Input {
  constructor(cv, cb) {
    this.L = { x: 0, y: 0 }; this.R = { x: 0, y: 0 }; this.keys = new Set(); this.cb = cb; this.dyaw = 0; this.dpitch = 0; this.pt = new Map();
    this.stick(document.getElementById('sL'), this.L); this.stick(document.getElementById('sR'), this.R);
    cv.addEventListener('pointerdown', e => { cv.setPointerCapture?.(e.pointerId); this.pt.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: performance.now(), mv: 0 }); if (this.pt.size === 2) { this.pd = this.dist(); for (const p of this.pt.values()) p.mv = 99; } cb.touch?.(); });
    cv.addEventListener('pointermove', e => { const p = this.pt.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; p.x = e.clientX; p.y = e.clientY; p.mv = Math.max(p.mv, Math.hypot(p.x - p.x0, p.y - p.y0)); if (this.pt.size === 2) { const d = this.dist(); if (this.pd > 0) cb.zoom?.(this.pd / d); this.pd = d; return; } if (p.mv > 9) { const k = 2.6 / Math.min(innerWidth, innerHeight); this.dyaw += dx * k; this.dpitch += dy * k * .8; } });
    const up = (e, ok) => { const p = this.pt.get(e.pointerId); this.pt.delete(e.pointerId); if (ok && p && p.mv < 10 && performance.now() - p.t < 420) cb.tap?.(p.x, p.y); }; cv.addEventListener('pointerup', e => up(e, true)); cv.addEventListener('pointercancel', e => up(e, false));
    cv.addEventListener('wheel', e => { e.preventDefault(); cb.zoom?.(Math.exp(e.deltaY * .0012)); }, { passive: false }); cv.addEventListener('contextmenu', e => e.preventDefault());
    addEventListener('keydown', e => { if (e.repeat) return; this.keys.add(e.code); cb.key?.(e.code); if (/Arrow|Space/.test(e.code)) e.preventDefault(); }); addEventListener('keyup', e => this.keys.delete(e.code)); addEventListener('blur', () => this.keys.clear());
  }
  dist() { const [a, b] = [...this.pt.values()]; return Math.hypot(a.x - b.x, a.y - b.y); }
  stick(el, o) {
    const u = el.querySelector('u'); let id = null; const set = e => { const r = el.getBoundingClientRect(), R = r.width * .36; let x = (e.clientX - r.left - r.width / 2) / R, y = (e.clientY - r.top - r.height / 2) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } u.style.transform = `translate(${x * R}px,${y * R}px)`; const m = Math.min(1, l), k = m < .1 ? 0 : ((m - .1) / .9) ** 1.5 / (m || 1); const n = l > 1 ? 1 : l || 1; o.x = x * k * (l > 1 ? 1 : m / n); o.y = -y * k * (l > 1 ? 1 : m / n); };
    const end = e => { if (e.pointerId !== id) return; id = null; o.x = o.y = 0; u.style.transform = ''; el.classList.remove('on'); };
    el.addEventListener('pointerdown', e => { if (id !== null) return; id = e.pointerId; el.setPointerCapture?.(id); el.classList.add('on'); set(e); this.cb.touch?.(); e.preventDefault(); }); el.addEventListener('pointermove', e => { if (e.pointerId === id) set(e); }); el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); el.addEventListener('lostpointercapture', end);
  }
  read(swap, inv) {
    const k = c => this.keys.has(c) ? 1 : 0; let { L, R } = this; const o = swap ? { side: R.x, fwd: R.y, yaw: L.x, up: L.y } : { side: L.x, fwd: L.y, yaw: R.x, up: R.y };
    o.fwd += k('KeyW') - k('KeyS'); o.side += k('KeyD') - k('KeyA'); o.yaw += k('ArrowRight') - k('ArrowLeft') + k('KeyE') - k('KeyQ'); o.up += k('ArrowUp') - k('ArrowDown') + k('Space') - k('KeyC');
    const g = navigator.getGamepads?.()?.[0]; if (g) { const z = v => Math.abs(v) < .14 ? 0 : v; o.side += z(g.axes[0] || 0); o.fwd -= z(g.axes[1] || 0); o.yaw += z(g.axes[2] || 0); o.up -= z(g.axes[3] || 0); }
    for (const q in o) o[q] = Math.max(-1, Math.min(1, o[q])); if (inv) o.up = -o.up; const d = [this.dyaw, this.dpitch]; this.dyaw = this.dpitch = 0; o.look = d; return o;
  }
}
