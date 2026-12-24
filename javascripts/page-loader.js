// ===== 页面加载管理器（含弱网兜底保护） =====
// 1. 首次进站后尽快隐藏加载遮罩，并带超时强制移除兜底
// 2. 图片懒加载渐入（含 onerror 兜底，避免弱网图裂时整块不可见）
(function () {
  "use strict";

  // ---- 遮罩控制 ----
  function hideLoader() {
    const el = document.getElementById("mm-loader");
    if (!el) return;
    try {
      sessionStorage.setItem("mm_loader_seen", "1");
    } catch (e) {}
    el.classList.add("mm-out");
    el.addEventListener("transitionend", () => el.remove(), { once: true });
    // 兜底：若系统开启 prefers-reduced-motion 或 transitionend 未触发，450ms 后强制移除
    window.setTimeout(() => {
      if (el.parentNode) el.remove();
    }, 450);
  }

  // 3 秒绝对兜底，防止弱网下脚本阻塞导致遮罩永不消失
  window.setTimeout(hideLoader, 3000);

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", hideLoader, { once: true });
  } else {
    hideLoader();
  }
  window.addEventListener("load", hideLoader, { once: true });

  if (typeof document$ !== "undefined") {
    document$.subscribe(hideLoader);
  }

  // ---- 图片懒加载渐入 ----
  function setupImgFade() {
    document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
      const reveal = () => img.classList.add("mm-img-loaded");
      if (img.complete) {
        reveal();
      } else {
        img.addEventListener("load", reveal, { once: true });
        img.addEventListener("error", reveal, { once: true });
      }
    });
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(setupImgFade);
  } else {
    document.addEventListener("DOMContentLoaded", setupImgFade);
  }
})();
