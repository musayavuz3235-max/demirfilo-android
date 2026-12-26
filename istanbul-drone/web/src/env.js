// Günün saatine göre ışık ve gökyüzü renkleri
import * as THREE from 'three';
import { U } from './shaders.js';
const P = {
  day: { sun: [-.40, .52, .76], sunCol: [.80, .72, .60], sky: [.72, .79, .92], gnd: [.33, .35, .39], hor: [.70, .765, .83], zen: [.27, .37, .50], glow: [.42, .33, .22], night: 0, fog: 1 / 4700 },
  dusk: { sun: [-.86, .20, .30], sunCol: [.95, .46, .22], sky: [.40, .42, .58], gnd: [.20, .18, .22], hor: [.86, .52, .40], zen: [.17, .22, .38], glow: [.95, .42, .16], night: .55, fog: 1 / 4700 },
  night: { sun: [.35, .60, .45], sunCol: [.055, .07, .11], sky: [.060, .082, .135], gnd: [.030, .036, .055], hor: [.120, .112, .140], zen: [.014, .024, .058], glow: [.03, .035, .05], night: 1, fog: 1 / 4500 },
};
const st = {}; let cur = null;
export let snowK = 1;
export function setSnow(k) { snowK = k; }
export function setTime(name, now = false) { cur = P[name]; if (now || !st.sun) { for (const k in cur) st[k] = Array.isArray(cur[k]) ? [...cur[k]] : cur[k]; } }
export function updateEnv(dt) {
  const f = 1 - Math.exp(-dt * 1.4); for (const k in cur) if (Array.isArray(cur[k])) for (let i = 0; i < 3; i++) st[k][i] += (cur[k][i] - st[k][i]) * f; else st[k] += (cur[k] - st[k]) * f;
  U.uSun.value.set(...st.sun).normalize(); U.uSunCol.value.setRGB(...st.sunCol, THREE.LinearSRGBColorSpace); U.uSkyAmb.value.setRGB(...st.sky, THREE.LinearSRGBColorSpace); U.uGndAmb.value.setRGB(...st.gnd, THREE.LinearSRGBColorSpace);
  U.uHorizon.value.setRGB(...st.hor, THREE.LinearSRGBColorSpace); U.uZenith.value.setRGB(...st.zen, THREE.LinearSRGBColorSpace); U.uGlow.value.setRGB(...st.glow, THREE.LinearSRGBColorSpace); U.uNight.value = st.night; U.uFogK.value = st.fog * (.72 + .5 * snowK);
}
