/**
 * Pixel tab bar — adapted from the user's fluid lens pill implementation.
 * Physics, drag, rubber-banding, and reduced-motion handling are preserved.
 */
(() => {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function createFluidPill({ wrap, track, buttons, getIndex, onSelect, dragEnabled = true }) {
    const count = buttons.length;
    wrap.style.setProperty("--tab-count", String(count));
    const pill = track.querySelector(".tab-lens-pill");

    const metrics = { tw: 0, th: 0, tabW: 0 };
    const state = {
      l: 0, vl: 0, targetL: 0,
      r: 0, vr: 0, targetR: 0,
      press: 0, pressV: 0, targetPress: 0,
      isDragging: false,
      ready: false,
      raf: 0,
      lastT: 0,
    };

    function measure() {
      const w = track.clientWidth;
      const h = track.clientHeight;
      if (!w || !h) return false;
      metrics.tw = w;
      metrics.th = h;
      metrics.tabW = w / count;
      return true;
    }

    function paint() {
      if (!state.ready || !metrics.tabW || !metrics.th) return;
      const tw = metrics.tabW;
      const rawW = Math.max(tw * 0.8, state.r - state.l);
      const cx = (state.l + state.r) * 0.5;

      const volRatio = tw / rawW;
      const waterY = clamp(Math.pow(volRatio, 0.22), 0.92, 1.045);
      const pressX = 1 + state.press * 0.038;
      const pressY = 1 + state.press * 0.056;

      const sx = (rawW * pressX) / tw;
      const sy = waterY * pressY;
      pill.style.transform = `translate3d(${(cx - tw * 0.5).toFixed(2)}px,0,0) scale(${sx.toFixed(4)},${sy.toFixed(4)})`;

      for (let i = 0; i < count; i++) {
        const tc = (i + 0.5) * tw;
        const rawP = clamp(1 - Math.abs(tc - cx) / Math.max(tw * 0.85, 1), 0, 1);
        const p = rawP * rawP * (3 - 2 * rawP);
        buttons[i].style.setProperty("--p", p.toFixed(3));
        buttons[i].style.setProperty("--prox", (1 + p * (state.isDragging ? 0.13 : 0.055)).toFixed(3));
      }
    }

    function step(now) {
      const dt = Math.min((now - state.lastT) / 1000 || 0.016, 0.022);
      state.lastT = now;
      const sub = 3;
      const h = dt / sub;

      for (let s = 0; s < sub; s++) {
        const movingRight = state.targetL >= state.l;
        let kL, cL, kR, cR;

        if (state.isDragging) {
          const dragDir = (state.targetL + state.targetR) * 0.5 - (state.l + state.r) * 0.5;
          if (dragDir >= 0) { kR = 320; cR = 28; kL = 175; cL = 22; }
          else { kL = 320; cL = 28; kR = 175; cR = 22; }
        } else if (movingRight) {
          kR = 165; cR = 19.5;
          kL = 86; cL = 15.5;
        } else {
          kL = 165; cL = 19.5;
          kR = 86; cR = 15.5;
        }

        state.vl += (-kL * (state.l - state.targetL) - cL * state.vl) * h;
        state.vr += (-kR * (state.r - state.targetR) - cR * state.vr) * h;
        state.l += state.vl * h;
        state.r += state.vr * h;

        const maxSpan = metrics.tabW * 1.38;
        const span = state.r - state.l;
        if (span > maxSpan) {
          const excess = (span - maxSpan) * 0.48;
          if (movingRight) state.l += excess;
          else state.r -= excess;
        } else if (span < metrics.tabW * 0.86) {
          const mid = (state.l + state.r) * 0.5;
          state.l = mid - metrics.tabW * 0.43;
          state.r = mid + metrics.tabW * 0.43;
        }

        state.pressV += (-135 * (state.press - state.targetPress) - 18.5 * state.pressV) * h;
        state.press += state.pressV * h;
      }

      paint();

      const lOk = Math.abs(state.l - state.targetL) < 0.08 && Math.abs(state.vl) < 0.5;
      const rOk = Math.abs(state.r - state.targetR) < 0.08 && Math.abs(state.vr) < 0.5;
      const pOk = Math.abs(state.press - state.targetPress) < 0.002 && Math.abs(state.pressV) < 0.01;
      if (lOk && rOk && pOk) {
        state.l = state.targetL; state.r = state.targetR;
        state.vl = 0; state.vr = 0;
        state.press = state.targetPress; state.pressV = 0;
        paint();
        state.raf = 0;
        return;
      }
      state.raf = requestAnimationFrame(step);
    }

    function wake() {
      if (state.raf || !state.ready) return;
      state.lastT = performance.now();
      state.raf = requestAnimationFrame(step);
    }

    function setActiveButtons(index) {
      buttons.forEach((b, i) => {
        const on = i === index;
        b.classList.toggle("active", on);
        if (b.getAttribute("role") === "tab") b.setAttribute("aria-selected", String(on));
      });
    }

    function targetFor(index, instant = false) {
      if (!measure()) return;
      const tl = index * metrics.tabW;
      const tr = tl + metrics.tabW;
      const firstInit = !state.ready;
      state.ready = true;
      state.targetL = tl;
      state.targetR = tr;
      state.targetPress = 0;
      state.isDragging = false;
      if (instant || firstInit || prefersReduced.matches) {
        cancelAnimationFrame(state.raf); state.raf = 0;
        state.l = tl; state.r = tr;
        state.vl = 0; state.vr = 0;
        state.press = 0; state.pressV = 0;
        paint();
        return;
      }
      wake();
    }

    function rubberBand(val, min, max) {
      if (val < min) return min - 22 * (1 - 1 / (1 + (min - val) / 36));
      if (val > max) return max + 22 * (1 - 1 / (1 + (val - max) / 36));
      return val;
    }

    let drag = null, suppressClickUntil = 0;

    track.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      if (!measure()) return;
      if (!state.ready) targetFor(getIndex(), true);
      if (dragEnabled) {
        drag = { id: e.pointerId, startX: e.clientX, baseL: state.l, moved: false };
        try { track.setPointerCapture(e.pointerId); } catch {}
      }
      wrap.classList.add("is-pressed");
      if (!prefersReduced.matches) { state.targetPress = 1; wake(); }
    });

    track.addEventListener("pointermove", (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.startX;
      if (!drag.moved && Math.abs(dx) < 6) return;
      drag.moved = true; state.isDragging = true;
      const rawL = rubberBand(drag.baseL + dx, 0, Math.max(0, metrics.tw - metrics.tabW));
      state.targetL = rawL;
      state.targetR = rawL + metrics.tabW;
      wake();
    });

    function releasePress() {
      wrap.classList.remove("is-pressed");
      if (state.targetPress !== 0) { state.targetPress = 0; wake(); }
    }

    function finish(e) {
      if (!drag) { releasePress(); return; }
      if (e.pointerId !== drag.id) return;
      const moved = drag.moved;
      drag = null;
      wrap.classList.remove("is-pressed");
      state.isDragging = false;
      state.targetPress = 0;
      state.vl = clamp(state.vl, -850, 850);
      state.vr = clamp(state.vr, -850, 850);
      suppressClickUntil = performance.now() + 340;

      const rect = track.getBoundingClientRect();
      let target = clamp(Math.floor((e.clientX - rect.left) / metrics.tabW), 0, count - 1);
      if (moved) {
        const avgV = (state.vl + state.vr) * 0.5;
        target = clamp(Math.round((state.l + avgV * 0.095) / metrics.tabW), 0, count - 1);
      }
      const cur = getIndex();
      if (target === cur) {
        setActiveButtons(target);
        targetFor(target, false);
        if (!moved) onSelect(target, true);
      } else {
        onSelect(target, false);
      }
    }

    track.addEventListener("pointerup", finish);
    track.addEventListener("pointerleave", () => { if (!drag) releasePress(); });
    track.addEventListener("pointercancel", (e) => {
      if (drag && e.pointerId === drag.id) {
        drag = null;
        wrap.classList.remove("is-pressed");
        state.isDragging = false;
        state.targetPress = 0;
        targetFor(getIndex(), false);
      } else {
        releasePress();
      }
    });

    buttons.forEach((btn, i) => {
      btn.addEventListener("click", () => {
        if (performance.now() < suppressClickUntil) return;
        onSelect(i, i === getIndex());
      });
    });

    track.addEventListener("keydown", (e) => {
      const idx = getIndex();
      let next = idx;
      if (e.key === "ArrowRight") next = (idx + 1) % count;
      else if (e.key === "ArrowLeft") next = (idx + count - 1) % count;
      else if (e.key === "Home") next = 0;
      else if (e.key === "End") next = count - 1;
      else return;
      e.preventDefault();
      onSelect(next, false);
      buttons[next].focus();
    });

    return {
      setActive(index, instant = false) { setActiveButtons(index); targetFor(index, instant); },
      snapTo(index) { setActiveButtons(index); targetFor(index, true); },
    };
  }

  window.PixelTabBar = { createFluidPill };
})();
