const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function phoneRect() {
  return document.getElementById("phone").getBoundingClientRect();
}

function rel(rect) {
  const p = phoneRect();
  return {
    left: rect.left - p.left,
    top: rect.top - p.top,
    width: rect.width,
    height: rect.height,
  };
}

export function openGlass({ source, html, kind = "sheet", onClose }) {
  const root = document.getElementById("sheetRoot");
  closeGlass(true);
  const overlay = document.createElement("div");
  overlay.className = "glass-overlay";
  overlay.innerHTML = `<div class="glass-scrim" data-close></div><div class="glass-panel glass-${kind}" role="dialog" aria-modal="true">${html}</div>`;
  root.appendChild(overlay);

  const panel = overlay.querySelector(".glass-panel");
  const src = source ? rel(source.getBoundingClientRect()) : { left: 160, top: 80, width: 44, height: 44 };

  requestAnimationFrame(() => {
    const dest = rel(panel.getBoundingClientRect());
    if (reduced()) {
      overlay.classList.add("open");
      return;
    }
    panel.style.transformOrigin = "top left";
    panel.style.transition = "none";
    panel.style.transform = `translate(${src.left - dest.left}px, ${src.top - dest.top}px) scale(${Math.max(0.12, src.width / dest.width)}, ${Math.max(0.12, src.height / dest.height)})`;
    panel.style.borderRadius = "22px";
    panel.style.opacity = "0.4";
    overlay.classList.add("open");
    requestAnimationFrame(() => {
      panel.style.transition = "transform 520ms cubic-bezier(.18,1.25,.32,1), opacity 280ms ease, border-radius 420ms ease";
      panel.style.transform = "translate(0,0) scale(1)";
      panel.style.opacity = "1";
      panel.style.borderRadius = "";
    });
  });

  const close = () => closeGlass(false, source, onClose);
  overlay.querySelector("[data-close]").addEventListener("click", close);
  overlay._close = close;
  overlay._source = source;
  overlay._onClose = onClose;
  return overlay;
}

export function closeGlass(instant = false, source, onClose) {
  const overlay = document.querySelector(".glass-overlay");
  if (!overlay) return;
  const panel = overlay.querySelector(".glass-panel");
  const srcEl = source || overlay._source;
  const done = () => {
    overlay.remove();
    if (onClose || overlay._onClose) (onClose || overlay._onClose)();
  };
  if (instant || reduced() || !srcEl) {
    done();
    return;
  }
  const dest = rel(panel.getBoundingClientRect());
  const src = rel(srcEl.getBoundingClientRect());
  panel.style.transition = "transform 380ms cubic-bezier(.4,0,.2,1), opacity 240ms ease";
  panel.style.transform = `translate(${src.left - dest.left}px, ${src.top - dest.top}px) scale(${Math.max(0.12, src.width / dest.width)}, ${Math.max(0.12, src.height / dest.height)})`;
  panel.style.opacity = "0.2";
  overlay.classList.remove("open");
  setTimeout(done, 380);
}

export function toast(msg) {
  const root = document.getElementById("toastRoot");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = msg;
  root.appendChild(el);
  setTimeout(() => el.remove(), 2200);
}
