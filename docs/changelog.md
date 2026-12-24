# 更新日志

本页记录 mmWave Insight 文档站点的重要变更。版本遵循 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.1.0/) 规范。

## [1.3.0] — 2026-12-23

### ✨ 新增
- **互动游乐场 100% 真交互**：补齐模块 5（测距精度 CRLB 实时分析器 + SNR 对比柱状图）与模块 6（全参数四合一快速计算工具箱），全部 6/6 模块实现纯原生零外链交互。
- **互动题库升级至 7 题 + 重置功能**：为高速 ACC 综合案例补加 2 道数值判分题，并在进度条新增“重置进度”按钮。
- **硬件可视化与工具链速查**：在 `iwr1443/hardware.md` 新增零外链自适应深浅色内联 SVG（3TX×4RX 12 虚拟天线阵列拓扑）；在 `iwr1443/development.md` 顶部补充 SDK / CCS / UniFlash 版本兼容矩阵与国内下载提示。

### 🔧 架构与体验优化
- **打通全站知识网**：在主页 Hero 区和 4 篇核心理论页挂载直达游乐场的调参按钮；为术语表与图片库补充正文章节互链。
- **单页减负与去重**：精简 `target-detection.md` 中与 `mimo-doa.md` 重复的 DOA 推导并导向专章，大幅降低单页 HTML 体积。
- **样式与排版全面重构（`extra.css`）**：修复 `h1` 渐变破坏 Emoji、行内公式灰底药丸、危险 `div:has(> .mermaid)` 与无效 CSS 选择器；补全深色模式下表单控件与正文技术图浅底托盘、块级公式移动端横向滚动及中文长文行高。
- **门禁强化**：`contributing.md` 同步 `verify_site.py` PR 检查清单；`verify_site.py` 新增 6 交互组件与 7 判分题回归断言。

## [1.2.0] — 2026-12-23

### ✨ 新增
- **互动游乐场真交互升级**：新增纯原生 JS + HTML5 Canvas 零外链交互引擎（`docs/javascripts/playground.js`），上线 FMCW 测距/测速实时波形模拟器（含 IWR1443 ADC 带宽预警）、雷达方程 $R_{\max}$ 滑块计算器、多普勒模拟器及 128 点 FFT 频谱与窗函数对比模拟器。
- **互动题库升级**：接入 5 道数值填空即时判分组件与 `localStorage` 进度条，新增 CA-CFAR 门限与 MIMO 虚拟阵列角度分辨率两道练习题，并补齐 3 道进阶挑战参考思路。
- **自动化质量与大陆零外链门禁**：新增 `scripts/verify_site.py` 并集成至 CI，自动检查工作流唯一性、相对链接、安全配置及全站零境外 CDN 资源加载。

### 🐛 修复
- 删除与 `deploy.yml` 冲突的冗余工作流 `.github/workflows/deploy-docs.yml`。
- 修复 `docs/exercises.md` 底部按钮因缺少 `markdown` 属性导致原样输出源码及 `../` 死链的双重 Bug。
- 修正 `docs/interactive-playground.md` 与 `docs/exercises.md` 中两处 1000 倍拍频量级错误（`kHz` → `MHz`）。
- 修复 `mathjax.js` 与 `mermaid-init.js` 在弱网下载期间 SPA 切页导致公式/图表漏渲染的异步竞态，并支持加载失败自动重试。

### 🔧 优化与安全
- 删除废弃的 `tex-mml-chtml.js`（1.15 MB）与全局 `polyfill.min.js`（102 KB），CI 发布前自动清理 `.js.map`。
- 收紧 Mermaid `securityLevel` 为 `antiscript`；为首屏遮罩 `#mm-loader` 增加超时兜底、`<noscript>`、`prefers-reduced-motion` 及仅首屏显示策略。
- 将 10 张既有本地技术图回填嵌入 `fmcw.md`、`signal-processing.md`、`target-detection.md` 与 `mimo-doa.md`。
- 忽略并移除 `.cache/` 跟踪，锁定 `requirements.txt` 主版本上限，同步更新 `README.md` 与 `AGENTS.md`。

## [1.1.0] — 2026-04-23

### ✨ 新增
- **进阶理论**：《MIMO 与 DOA 估计》专章，涵盖 TDM / BPM / DDMA-MIMO、虚拟阵列构造、Capon / MUSIC / ESPRIT 完整实现。
- **进阶理论**：《高级主题》专章，涵盖相位噪声、发射泄漏对消、STAP、非线性 Chirp 校准、点云、微多普勒、SDK 实时预算。
- **目标检测**：补齐 MUSIC 算法的 Python 可运行实现与超分辨率验证案例。
- **附加资源**：新增术语表、贡献指南、更新日志。
- **站点**：GitHub Actions 自动部署（`.github/workflows/deploy.yml`）、LICENSE (MIT)。

### 🔧 站点改进
- `mkdocs.yml` 启用 `git-revision-date-localized`、`glightbox`、`minify` 插件。
- 主题新增 `navigation.footer`、`navigation.indexes`、`content.action.edit`、`search.share` 等功能。
- 扩展 markdown：`abbr`、`def_list`、`tasklist`、`keys`、`caret/mark/tilde`、`smartsymbols`、`critic`。
- 样式：深色模式图片适配、打印样式、自定义滚动条、标题渐入动画。
- MathJax：移除 CDN 依赖（已使用本地 bundle），启动更快且不受外网波动影响。
- Mermaid：主题切换 **不再刷新页面**，改为动态重渲染。

### 🗑 移除
- `requirements.txt` 中过窄的版本下限，替换为完整锁定范围。

---

## [1.0.0] — 2025 初始发布

### 内容
- 雷达基础：概述、雷达方程、多普勒效应
- 毫米波雷达：FMCW 原理、信号处理、目标检测
- 硬件：IWR1443 硬件规格、开发环境搭建
- 互动：交互式游乐场、练习题、图片库、参考资料

### 站点
- MkDocs Material 主题
- MathJax 数学公式渲染
- Mermaid 图表
- 中英双语搜索
