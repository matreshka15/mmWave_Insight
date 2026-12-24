// ===== Mermaid 按需懒加载（针对中国大陆弱网与安全加固优化） =====
// 仅当页面包含 .mermaid 元素时才加载本地 mermaid.min.js（~2.8 MB）；
// 严格维护 idle / loading / ready 状态机，避免下载期间切页漏渲染，
// 同时将 securityLevel 收紧为 antiscript（保留 <br/> 换行并阻断脚本注入）。
(function () {
  "use strict";

  const _me = document.currentScript;
  const _base = _me
    ? _me.src.replace(/javascripts\/mermaid-init\.js.*$/, "")
    : "";

  const schemeTheme = () =>
    document.body.getAttribute("data-md-color-scheme") === "slate"
      ? "dark"
      : "default";

  function buildConfig() {
    return {
      startOnLoad: false,
      theme: schemeTheme(),
      securityLevel: "antiscript",
      themeVariables: {
        primaryColor: "#3f51b5",
        primaryTextColor: "#fff",
        primaryBorderColor: "#7c4dff",
        lineColor: "#b0bec5",
        secondaryColor: "#009688",
        tertiaryColor: "#ff9800",
      },
      fontFamily: '"Noto Sans SC", "Roboto", sans-serif',
      flowchart: { useMaxWidth: true, htmlLabels: true },
      sequence: { useMaxWidth: true },
      gantt: { useMaxWidth: true },
    };
  }

  function renderAll() {
    if (!window.mermaid) return;
    const blocks = document.querySelectorAll(".mermaid");
    if (!blocks.length) return;
    blocks.forEach((el) => {
      if (el.dataset.source) el.innerHTML = el.dataset.source;
      else el.dataset.source = el.innerHTML;
      el.removeAttribute("data-processed");
    });
    try {
      window.mermaid.initialize(buildConfig());
      if (typeof window.mermaid.run === "function") {
        window.mermaid.run({ querySelector: ".mermaid" });
      } else if (typeof window.mermaid.init === "function") {
        window.mermaid.init(undefined, ".mermaid");
      }
    } catch (err) {
      console.warn("[mermaid-init] render failed:", err);
    }
  }

  function hasDiagrams() {
    return document.querySelector(".mermaid") !== null;
  }

  let _coreState = "idle"; // "idle" | "loading" | "ready"
  let _pendingRender = false;

  function loadMermaid() {
    if (window.mermaid) {
      _coreState = "ready";
      renderAll();
      return;
    }
    if (_coreState === "loading") {
      _pendingRender = true;
      return;
    }
    _coreState = "loading";
    _pendingRender = true;
    const s = document.createElement("script");
    s.src = _base + "javascripts/libs/mermaid.min.js";
    s.async = true;
    s.onload = function () {
      _coreState = "ready";
      if (_pendingRender) {
        _pendingRender = false;
        renderAll();
      }
    };
    s.onerror = function () {
      _coreState = "idle";
      _pendingRender = false;
      console.warn("[mermaid-init] mermaid.min.js failed to load; will retry on next navigation.");
    };
    document.head.appendChild(s);
  }

  function initForPage() {
    if (!hasDiagrams()) return;
    if (_coreState === "ready" && window.mermaid) {
      renderAll();
    } else {
      loadMermaid();
    }
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(initForPage);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initForPage);
  } else {
    initForPage();
  }

  // 主题切换监听：仅重渲 Mermaid，不刷新页面
  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      if (m.attributeName === "data-md-color-scheme") {
        if (hasDiagrams()) initForPage();
        break;
      }
    }
  });
  observer.observe(document.body, { attributes: true });
})();
