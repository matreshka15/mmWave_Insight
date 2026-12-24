// ===== MathJax 按需懒加载（SVG 输出模式，针对中国大陆弱网优化） =====
// 使用本地 tex-svg.js：所有字形内嵌为 SVG path，零外部 CDN 依赖；
// 严格维护 idle / loading / ready 状态机，规避弱网下载期间 SPA 切页导致的公式漏渲染，
// 并在网络抖动加载失败时重置状态以支持下次自动重试。
(function () {
  "use strict";

  var _me = document.currentScript;
  var _base = _me
    ? _me.src.replace(/javascripts\/mathjax\.js.*$/, "")
    : "";

  // MathJax 全局配置 —— 必须在 tex-svg.js 加载前设置
  window.MathJax = {
    tex: {
      inlineMath: [["\\(", "\\)"]],
      displayMath: [["\\[", "\\]"]],
      processEscapes: true,
      processEnvironments: true,
    },
    svg: {
      fontCache: "global",
    },
    options: {
      ignoreHtmlClass: ".*|",
      processHtmlClass: "arithmatex",
    },
    startup: {
      pageReady: function () {
        _coreState = "ready";
        return window.MathJax.startup.defaultPageReady().then(function () {
          if (_pendingTypeset) {
            _pendingTypeset = false;
            typesetIfReady();
          }
        });
      },
    },
  };

  function hasMath() {
    return document.querySelector(".arithmatex") !== null;
  }

  var _coreState = "idle"; // "idle" | "loading" | "ready"
  var _pendingTypeset = false;

  function loadCore() {
    if (_coreState !== "idle") return;
    _coreState = "loading";
    var s = document.createElement("script");
    s.src = _base + "javascripts/libs/tex-svg.js";
    s.async = true;
    s.onerror = function () {
      _coreState = "idle";
      console.warn("[mathjax] tex-svg.js failed to load; will retry on next navigation.");
    };
    document.head.appendChild(s);
  }

  function typesetIfReady() {
    if (!window.MathJax || !MathJax.typesetPromise) {
      _pendingTypeset = true;
      return;
    }
    try {
      if (MathJax.startup && MathJax.startup.document) {
        MathJax.startup.document.clear();
        MathJax.startup.document.updateDocument();
      }
      MathJax.typesetPromise().catch(function (e) {
        console.warn("[mathjax] typeset error:", e);
      });
    } catch (e) {
      console.warn("[mathjax] typesetIfReady error:", e);
    }
  }

  function initForPage() {
    if (!hasMath()) return;
    if (_coreState === "ready") {
      typesetIfReady();
    } else if (_coreState === "loading") {
      // 弱网下脚本仍在下载，标记待渲染，就绪后自动补渲当前页
      _pendingTypeset = true;
    } else {
      loadCore();
    }
  }

  if (typeof document$ !== "undefined") {
    document$.subscribe(initForPage);
  } else if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initForPage);
  } else {
    initForPage();
  }
})();
