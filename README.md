<div align="center">

# 📡 mmWave Insight

## **mmWave Radar Insight | 毫米波雷达洞察**

*Deep Dive into mmWave Radar Technology | 深入毫米波雷达技术*

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Online-brightgreen)](https://matreshka15.github.io/mmWave_Insight/)
[![MkDocs](https://img.shields.io/badge/MkDocs-Material-blue)](https://squidfunk.github.io/mkdocs-material/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

[📖 在线阅读](https://matreshka15.github.io/mmWave_Insight/) | [❓ 常见问题](#-常见问题) | [💡 贡献指南](#-如何贡献)

</div>

> [!TIP]
> **推荐直接访问在线网站获得最佳阅读体验** → [👉 点击访问 mmWave Insight](https://matreshka15.github.io/mmWave_Insight/)
>
> - 📐 本地化 SVG 数学公式与 Mermaid 图表（按需懒加载，零境外 CDN 依赖）
> - 🔍 中英文全文搜索与深色/浅色主题切换
> - 📱 桌面与移动端自适应排版

## 👋 欢迎

欢迎来到 **mmWave Insight**！这是一个专注于毫米波雷达技术的开源学习平台，旨在为工程师、研究人员和学生提供系统、深入的毫米波雷达知识。

无论你是雷达领域的新手，还是希望深化理解 FMCW 信号处理的工程师，本手册都将为你提供：

- 📚 **系统化的知识体系**：从雷达基础理论到 MIMO 与前沿专题
- 🔬 **深入的技术讲解**：包含完整的数学推导与算法分析
- 💻 **实用的代码示例**：Python、MATLAB 实现参考
- 🎮 **互动学习与练习**：交互式游乐场与分层练习题库
- 🎯 **TI IWR1443 实战**：硬件架构与开发环境搭建指南

## 📖 手册内容

本手册内容与在线站点导航完全同步，共分为五大板块：

### 📚 第一部分：基础入门

- **[雷达原理概述](docs/radar-basics/overview.md)**：雷达的工作原理、分类与应用
- **[雷达方程详解](docs/radar-basics/radar-equation.md)**：雷达性能分析的数学基础
- **[多普勒效应](docs/radar-basics/doppler-effect.md)**：速度测量原理与应用

### 🔬 第二部分：进阶理论

- **[FMCW 调制原理](docs/mmwave/fmcw.md)**：调频连续波雷达测距测速原理
- **[信号处理技术](docs/mmwave/signal-processing.md)**：FFT、Range-Doppler 等核心处理链路
- **[目标检测算法](docs/mmwave/target-detection.md)**：CFAR 检测与门限估计方法
- **[MIMO 与 DOA 估计](docs/mmwave/mimo-doa.md)**：虚拟阵列、波束成形与 MUSIC 等测角算法
- **[高级主题](docs/mmwave/advanced-topics.md)**：干扰抑制、4D 成像雷达等进阶方向

### 🎮 第三部分：互动学习

- **[交互式游乐场](docs/interactive-playground.md)**：可视化信号流程与交互实验
- **[练习题库](docs/exercises.md)**：分阶段自测题与进阶思考

### 🛠️ 第四部分：硬件平台（TI IWR1443）

- **[IWR1443 硬件](docs/iwr1443/hardware.md)**：芯片架构与 MIMO 配置
- **[开发环境搭建](docs/iwr1443/development.md)**：SDK、CCS、UniFlash 使用指南

### 📖 第五部分：附加资源

- **[图片库](docs/image-gallery.md)**：技术图表汇总
- **[参考资料](docs/references.md)**：经典教材、重要论文与在线课程
- **[术语表](docs/glossary.md)**：中英文毫米波雷达核心术语速查
- **[贡献指南](docs/contributing.md)** 与 **[更新日志](docs/changelog.md)**

## 🎓 适合人群

- 🎯 **雷达工程师**：系统梳理毫米波雷达与信号处理体系
- 🔬 **科研人员**：快速查阅 FMCW、CFAR、MIMO/DOA 数学推导
- 🎓 **在校学生**：自动驾驶、通信与信号处理课程辅助
- 💼 **产品经理**：理解毫米波雷达核心性能指标与硬件边界
- 🚗 **自动驾驶从业者**：掌握车载毫米波雷达工作原理

## 🗺️ 学习路线建议

1. **入门路径（1–2 周）**：雷达原理概述 → 雷达方程详解 → 多普勒效应 → FMCW 调制原理
2. **进阶路径（2–4 周）**：信号处理技术 → 目标检测算法 → MIMO 与 DOA 估计 → 互动学习与练习题库
3. **实战路径（4–8 周）**：IWR1443 硬件 → 开发环境搭建 → 高级主题与参考资料

## ❓ 常见问题

### 🌏 中国大陆访问速度或公式/图表加载慢怎么办？

> [!NOTE]
> 本站已完成**全站静态资源本地化**（已禁用 Google Fonts CDN，MathJax SVG 引擎与 Mermaid 均托管于站内并按需懒加载），无需依赖境外第三方 CDN。

由于站点托管在 GitHub Pages，中国大陆部分运营商网络在首次加载含大量公式（`tex-svg.js`）或流程图（`mermaid.min.js`）的页面时，可能需要等待数秒，浏览器缓存后再次访问会显著变快。如需完全离线阅读，可本地运行：

```bash
git clone https://github.com/matreshka15/mmWave_Insight.git
cd mmWave_Insight
pip install -r requirements.txt
mkdocs serve
```

## 👥 关于作者与致谢

- **原始内容作者**：[matreshka15](https://github.com/matreshka15)（原始 LaTeX 笔记项目：[mmwave_radar_learning_notebook](https://github.com/matreshka15/mmwave_radar_learning_notebook)）
- **网站构建与优化**：将 LaTeX 内容转换为在线 MkDocs Material 文档站并持续维护优化
- **致谢**：[MkDocs Material](https://squidfunk.github.io/mkdocs-material/)、[GitHub Pages](https://pages.github.com/)、[MathJax](https://www.mathjax.org/)、Texas Instruments IWR1443 技术文档

## 💡 如何贡献

欢迎通过 [GitHub Issues](https://github.com/matreshka15/mmWave_Insight/issues) 报告问题，或提交 Pull Request 补充章节与修正错误。提交前请在本地执行严格构建与质量校验：

```bash
mkdocs build --strict
python3 scripts/verify_site.py
```

详细规范请参阅 [贡献指南](docs/contributing.md)。

## 📄 许可与版权

- **内容许可**：基于 [matreshka15/mmwave_radar_learning_notebook](https://github.com/matreshka15/mmwave_radar_learning_notebook) 整理，遵循原项目许可协议。
- **代码许可**：网站框架代码（MkDocs 配置、自定义样式与脚本等）采用 **MIT License** 开源。
