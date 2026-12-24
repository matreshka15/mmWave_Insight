# 🎮 互动游乐场

!!! abstract "欢迎来到交互区"
    在这里，你可以通过可视化的交互式工具，直观地理解毫米波雷达的关键概念。动手调整参数，观察结果变化，让学习变得更有趣！

---

## 🎯 1. FMCW 雷达测距模拟器 { #sim-fmcw }

!!! tip "学习目标"
    理解 FMCW 雷达的测距原理，观察 Chirp 信号和拍频的关系

### 📊 交互式参数调整（实时计算 + Canvas 波形）

<div class="mm-widget" data-mm-widget="fmcw">
  <div class="mm-controls">
    <div class="mm-ctrl"><label>起始频率 f₀ <span data-v="f0">77 GHz</span></label><input type="range" data-k="f0" min="76" max="81" step="1" value="77"></div>
    <div class="mm-ctrl"><label>扫频带宽 B <span data-v="B">1.0 GHz</span></label><input type="range" data-k="B" min="0.5" max="4.0" step="0.1" value="1.0"></div>
    <div class="mm-ctrl"><label>Chirp 时间 Tc <span data-v="Tc">60 μs</span></label><input type="range" data-k="Tc" min="20" max="120" step="5" value="60"></div>
    <div class="mm-ctrl"><label>目标距离 R <span data-v="R">50 m</span></label><input type="range" data-k="R" min="5" max="200" step="1" value="50"></div>
    <div class="mm-ctrl"><label>目标速度 v <span data-v="v">+15 m/s</span></label><input type="range" data-k="v" min="-40" max="40" step="1" value="15"></div>
  </div>
  <div class="mm-metrics">
    <div class="mm-metric"><div class="mm-metric-k">调频斜率 S</div><div class="mm-metric-v" data-out="S">-</div></div>
    <div class="mm-metric"><div class="mm-metric-k">拍频 f_beat</div><div class="mm-metric-v" data-out="fbeat">-</div></div>
    <div class="mm-metric"><div class="mm-metric-k">距离分辨率 ΔR</div><div class="mm-metric-v" data-out="dR">-</div></div>
    <div class="mm-metric"><div class="mm-metric-k">多普勒频移 f_d</div><div class="mm-metric-v" data-out="fd">-</div></div>
    <div class="mm-metric"><div class="mm-metric-k">最大不模糊速度</div><div class="mm-metric-v" data-out="vmax">-</div></div>
  </div>
  <div class="mm-warn-box"></div>
  <canvas class="mm-canvas" aria-label="FMCW Tx/Rx 频率-时间实时波形图"></canvas>
</div>


<div class="interactive-section" markdown>

试着调整下面的参数，观察测距结果的变化：

| 参数 | 符号 | 默认值 | 调整范围 |
|------|------|--------|----------|
| 起始频率 | $f_0$ | 77 GHz | 76-81 GHz |
| 带宽 | $B$ | 4 GHz | 1-4 GHz |
| Chirp 时间 | $T_c$ | 40 μs | 20-100 μs |
| 目标距离 | $R$ | 50 m | 1-200 m |

</div>

??? example "模拟步骤"
    **步骤 1：计算斜率**

    $$
    S = \frac{B}{T_c} = \frac{4 \times 10^9}{40 \times 10^{-6}} = 10^{14} \text{ Hz/s}
    $$

    **步骤 2：计算延迟时间**

    $$
    \tau = \frac{2R}{c} = \frac{2 \times 50}{3 \times 10^8} = 3.33 \times 10^{-7} \text{ s}
    $$

    **步骤 3：计算拍频**

    $$
    f_{beat} = S \tau = 10^{14} \times 3.33 \times 10^{-7} = 33.3 \text{ MHz}
    $$

    **步骤 4：验证距离**

    $$
    R = \frac{c \cdot f_{beat}}{2S} = \frac{3 \times 10^8 \times 33.3 \times 10^6}{2 \times 10^{14}} = 50 \text{ m} \quad \checkmark
    $$

### 🎨 可视化频率-时间图

```mermaid
graph TD
    A[发射信号 Tx<br/>频率线性增加] -->|延迟 τ| B[接收信号 Rx<br/>频率延迟增加]
    B --> C[混频器]
    A --> C
    C --> D[拍频信号<br/>频率 = S×τ]
    D --> E[FFT 处理]
    E --> F[距离信息]

    style A fill:#e3f2fd
    style B fill:#ffebee
    style D fill:#fff9c4
    style F fill:#c8e6c9
```

!!! question "互动练习"
    **挑战 1**：如果目标距离加倍（100 m），拍频会如何变化？
    **挑战 2**：如果带宽减半（2 GHz），距离分辨率会受到什么影响？

    ??? success "答案"
        **挑战 1**：拍频加倍，变为 66.6 kHz（因为 $f_{beat} \propto R$）
        **挑战 2**：距离分辨率变差，从 3.75 cm 变为 7.5 cm（因为 $\Delta R = \frac{c}{2B}$）

---

## 📐 2. 雷达方程计算器 { #sim-radar-eq }

!!! tip "学习目标"
    直观理解各参数对雷达性能的影响，计算实际探测距离

### 🔧 参数输入区（实时 R_max 计算 + RCS 对比）

<div class="mm-widget" data-mm-widget="radar-eq">
  <div class="mm-presets">
    <button type="button" data-preset-rcs="0.5">🚶 行人 (0.5 m²)</button>
    <button type="button" data-preset-rcs="2.0">🚲 自行车 (2 m²)</button>
    <button type="button" data-preset-rcs="10">🚗 轿车 (10 m²)</button>
    <button type="button" data-preset-rcs="100">🚛 卡车 (100 m²)</button>
  </div>
  <div class="mm-controls">
    <div class="mm-ctrl"><label>发射功率 Pt <span data-v="Pt">12 dBm</span></label><input type="range" data-k="Pt" min="0" max="20" step="1" value="12"></div>
    <div class="mm-ctrl"><label>天线增益 G <span data-v="G">15 dBi</span></label><input type="range" data-k="G" min="5" max="25" step="1" value="15"></div>
    <div class="mm-ctrl"><label>目标 RCS σ <span data-v="rcs">10.0 m²</span></label><input type="range" data-k="rcs" min="0.5" max="100" step="0.5" value="10"></div>
    <div class="mm-ctrl"><label>接收灵敏度 Pr,min <span data-v="Prmin">-95 dBm</span></label><input type="range" data-k="Prmin" min="-110" max="-80" step="1" value="-95"></div>
    <div class="mm-ctrl"><label>系统损耗 L <span data-v="L">6 dB</span></label><input type="range" data-k="L" min="2" max="12" step="1" value="6"></div>
  </div>
  <div class="mm-metrics">
    <div class="mm-metric"><div class="mm-metric-k">最大探测距离 R_max（77 GHz）</div><div class="mm-metric-v" data-out="rmax">-</div></div>
  </div>
  <canvas class="mm-canvas" aria-label="不同 RCS 目标最大探测距离对比图"></canvas>
</div>


<div class="calculator-section" markdown>

**系统参数**：

| 参数 | 数值 | 单位 | 说明 |
|------|------|------|------|
| 发射功率 $P_t$ | 10 | mW | 典型值 10-100 mW |
| 天线增益 $G_t$ | 20 | dBi | 高增益定向天线 |
| 接收增益 $G_r$ | 20 | dBi | 与发射天线相同 |
| 工作频率 $f$ | 77 | GHz | 汽车雷达频段 |
| 目标 RCS $\sigma$ | 10 | m² | 轿车典型值 |
| 系统损耗 $L$ | 6 | dB | 包含各种损耗 |

**环境参数**：

| 参数 | 数值 | 说明 |
|------|------|------|
| 距离 $R$ | 100 | 测试距离（m）|
| 接收灵敏度 | -100 | 最小可检测功率（dBm）|

</div>

??? example "计算过程"
    **应用雷达方程**：

    $$
    P_r = \frac{P_t G_t G_r \lambda^2 \sigma}{(4\pi)^3 R^4 L}
    $$

    **代入数值**：

    - 波长：$\lambda = \frac{c}{f} = \frac{3 \times 10^8}{77 \times 10^9} = 3.9$ mm
    - 线性增益：$G_t = G_r = 10^{20/10} = 100$
    - 线性损耗：$L = 10^{6/10} = 4$

    $$
    P_r = \frac{0.01 \times 100 \times 100 \times (0.0039)^2 \times 10}{(4\pi)^3 \times (100)^4 \times 4}
    $$

    $$
    P_r \approx 2.4 \times 10^{-12} \text{ W} = -86.2 \text{ dBm}
    $$

    ✅ **结论**：接收功率 -86.2 dBm > 灵敏度 -100 dBm，**可以检测**！

### 📊 探测距离可视化

```mermaid
graph LR
    A[发射功率<br/>↑ 增加] --> E[探测距离<br/>↑ 增加]
    B[天线增益<br/>↑ 提高] --> E
    C[目标 RCS<br/>↑ 增大] --> E
    D[系统损耗<br/>↓ 减小] --> E

    style A fill:#e3f2fd
    style B fill:#f3e5f5
    style C fill:#fff9c4
    style D fill:#ffebee
    style E fill:#c8e6c9
```

!!! question "互动挑战"
    **场景 1**：如果发射功率提高到 20 mW，最大探测距离会增加多少？
    **场景 2**：天线增益每增加 3 dB，探测距离增加多少倍？

    ??? success "答案提示"
        **场景 1**：功率加倍 → 距离增加约 $\sqrt[4]{2} \approx 1.19$ 倍（根据 $R \propto P_t^{1/4}$）
        **场景 2**：3 dB ≈ 2 倍 → 距离增加约 $\sqrt{2} \approx 1.41$ 倍（因为 $R \propto \sqrt{G}$）

---

## 🌊 3. 多普勒效应模拟器 { #sim-doppler }

!!! tip "学习目标"
    体验多普勒频移，理解速度测量原理

### 🚗 场景设置（实时多普勒频移与速度分辨率）

<div class="mm-widget" data-mm-widget="doppler">
  <div class="mm-controls">
    <div class="mm-ctrl"><label>工作频率 f₀ <span data-v="f0">77 GHz</span></label><input type="range" data-k="f0" min="24" max="81" step="1" value="77"></div>
    <div class="mm-ctrl"><label>目标径向速度 v <span data-v="v">+30 m/s</span></label><input type="range" data-k="v" min="-50" max="50" step="1" value="30"></div>
    <div class="mm-ctrl"><label>相干积累帧长 Tf <span data-v="Tf">20 ms</span></label><input type="range" data-k="Tf" min="5" max="100" step="5" value="20"></div>
  </div>
  <div class="mm-metrics">
    <div class="mm-metric"><div class="mm-metric-k">雷达波长 λ</div><div class="mm-metric-v" data-out="lam">-</div></div>
    <div class="mm-metric"><div class="mm-metric-k">多普勒频移 f_d</div><div class="mm-metric-v" data-out="fd">-</div></div>
    <div class="mm-metric"><div class="mm-metric-k">运动方向判定</div><div class="mm-metric-v" data-out="dir">-</div></div>
    <div class="mm-metric"><div class="mm-metric-k">速度分辨率 Δv</div><div class="mm-metric-v" data-out="dv">-</div></div>
  </div>
</div>


<div class="doppler-section" markdown>

**移动目标参数**：

| 参数 | 数值 | 说明 |
|------|------|------|
| 雷达频率 $f_0$ | 77 GHz | 毫米波频段 |
| 目标速度 $v$ | 30 m/s | 约 108 km/h |
| 运动方向 | 接近/远离 | 影响频移正负 |

**计算多普勒频移**：

$$
f_d = \frac{2v}{\lambda} = \frac{2v \cdot f_0}{c} = \frac{2 \times 30 \times 77 \times 10^9}{3 \times 10^8} = 15.4 \text{ kHz}
$$

</div>

### 🎭 不同场景对比

| 场景 | 速度 (km/h) | 多普勒频移 (kHz) | 备注 |
|------|------------|-----------------|------|
| 🚶 行人 | 5 | 0.86 | 低速移动 |
| 🚴 自行车 | 20 | 3.43 | 中速移动 |
| 🚗 轿车 | 60 | 10.28 | 城市道路 |
| 🏎️ 跑车 | 120 | 20.57 | 高速公路 |
| ✈️ 飞机 | 250 | 42.86 | 航空应用 |

```mermaid
graph TD
    A[目标接近雷达] -->|正多普勒| B[频率上移<br/>fd > 0]
    C[目标远离雷达] -->|负多普勒| D[频率下移<br/>fd < 0]
    E[目标横向运动] -->|零多普勒| F[频率不变<br/>fd = 0]

    B --> G[速度 v = fd·λ/2]
    D --> G

    style A fill:#c8e6c9
    style C fill:#ffebee
    style E fill:#e0e0e0
    style G fill:#fff9c4
```

!!! question "互动挑战"
    **问题 1**：两辆车相向而行，各以 60 km/h 行驶，雷达测得的相对速度是多少？
    **问题 2**：如果目标以 45° 角接近雷达，实际测得的多普勒频移会有什么变化？

    ??? success "答案"
        **问题 1**：相对速度 = 60 + 60 = 120 km/h，多普勒频移 ≈ 20.57 kHz
        **问题 2**：测得频移 = $f_d \cos(45°) = 0.707 f_d$（径向速度分量）

---

## 📡 4. FFT 频谱分析工具 { #sim-fft }

!!! tip "学习目标"
    理解 FFT 在雷达信号处理中的作用，观察时域信号转换为频域

### 🎵 信号合成与实时 FFT 频谱对比

<div class="mm-widget" data-mm-widget="fft">
  <div class="mm-controls">
    <div class="mm-ctrl"><label>强目标频率 f₁ <span data-v="f1">12.5 bin</span></label><input type="range" data-k="f1" min="4" max="56" step="0.5" value="12.5"></div>
    <div class="mm-ctrl"><label>弱目标频率 f₂ <span data-v="f2">18.0 bin</span></label><input type="range" data-k="f2" min="4" max="56" step="0.5" value="18.0"></div>
    <div class="mm-ctrl"><label>信噪比 SNR <span data-v="snr">20 dB</span></label><input type="range" data-k="snr" min="0" max="40" step="2" value="20"></div>
    <div class="mm-ctrl"><label>窗函数选择</label>
      <select data-k="win" style="width:100%;padding:0.35rem;border-radius:6px;">
        <option value="rect">矩形窗 (Rectangular)</option>
        <option value="hann" selected>汉宁窗 (Hann)</option>
        <option value="hamming">汉明窗 (Hamming)</option>
      </select>
    </div>
  </div>
  <div class="mm-metrics">
    <div class="mm-metric"><div class="mm-metric-k">当前窗函数特性</div><div class="mm-metric-v" data-out="wdesc" style="font-size:0.86rem;">-</div></div>
    <div class="mm-metric"><div class="mm-metric-k">双目标频率间隔</div><div class="mm-metric-v" data-out="df">-</div></div>
  </div>
  <canvas class="mm-canvas" aria-label="128 点实时 FFT 幅度谱与窗函数对比图"></canvas>
</div>


<div class="fft-section" markdown>

**合成三个目标的回波信号**：

| 目标 | 距离 (m) | 拍频 (kHz) | 振幅 | 颜色 |
|------|---------|-----------|------|------|
| 目标 1 | 30 | 20 | 1.0 | 🔴 红色 |
| 目标 2 | 50 | 33.3 | 0.8 | 🔵 蓝色 |
| 目标 3 | 80 | 53.3 | 0.5 | 🟢 绿色 |

**时域信号**：

$$
s(t) = 1.0 \cos(2\pi \times 20000 t) + 0.8 \cos(2\pi \times 33300 t) + 0.5 \cos(2\pi \times 53300 t)
$$

</div>

### 📈 FFT 变换过程

```mermaid
graph LR
    A[时域信号<br/>混合波形] -->|FFT| B[频域频谱<br/>三个峰值]
    B --> C[峰值检测<br/>20, 33.3, 53.3 kHz]
    C --> D[距离计算<br/>30, 50, 80 m]

    style A fill:#e3f2fd
    style B fill:#fff9c4
    style C fill:#f3e5f5
    style D fill:#c8e6c9
```

!!! example "频谱特征"
    **FFT 点数**：1024 点
    **采样率**：200 kHz
    **频率分辨率**：200/1024 ≈ 195.3 Hz
    **距离分辨率**：$\Delta R = \frac{c}{2B} = 3.75$ cm

!!! question "互动练习"
    **挑战**：如果再加入一个距离 31 m 的目标（拍频 20.67 kHz），能否被正确分辨？

    ??? success "分析"
        **频率间隔**：20.67 - 20 = 0.67 kHz > 195.3 Hz（频率分辨率）
        **距离间隔**：31 - 30 = 1 m > 3.75 cm（距离分辨率）
        **结论**：✅ 可以分辨！两个目标的峰值会清晰分开

---

## 🎯 5. 测距精度分析器

!!! tip "学习目标"
    理解影响测距精度的各种因素，优化系统设计

### 📊 精度影响因素（实时 CRLB 精度下界计算）

<div class="mm-widget" data-mm-widget="accuracy">
  <div class="mm-controls">
    <div class="mm-ctrl"><label>扫频带宽 B <span data-v="B">2.0 GHz</span></label><input type="range" data-k="B" min="0.5" max="4.0" step="0.1" value="2.0"></div>
    <div class="mm-ctrl"><label>信噪比 SNR <span data-v="snr">20 dB</span></label><input type="range" data-k="snr" min="5" max="40" step="1" value="20"></div>
  </div>
  <div class="mm-metrics">
    <div class="mm-metric"><div class="mm-metric-k">理论距离分辨率 ΔR</div><div class="mm-metric-v" data-out="dR">-</div></div>
    <div class="mm-metric"><div class="mm-metric-k">理论测距精度 σ_R (CRLB)</div><div class="mm-metric-v" data-out="sigma">-</div></div>
    <div class="mm-metric"><div class="mm-metric-k">精度相对分辨率增益</div><div class="mm-metric-v" data-out="gain">-</div></div>
  </div>
  <canvas class="mm-canvas" aria-label="不同信噪比下理论测距精度对比图"></canvas>
</div>


<div class="accuracy-section" markdown>

| 影响因素 | 影响机制 | 优化方法 |
|----------|----------|----------|
| **带宽 B** | 更大带宽 → 更高分辨率 | ⬆️ 增加调制带宽 |
| **采样率** | 更高采样率 → 更宽频率范围 | ⬆️ 提高 ADC 速率 |
| **SNR** | 更高信噪比 → 更准确的峰值检测 | ⬆️ 增加发射功率或积分时间 |
| **FFT 点数** | 更多点数 → 更精细的频率分辨率 | ⬆️ 增加 FFT 长度 |
| **非线性** | Chirp 非线性 → 拍频误差 | 🔧 校准 PLL |

</div>

### 🎲 精度计算

!!! example "实际案例"
    **系统配置**：

    - 带宽 $B$ = 4 GHz
    - Chirp 时间 $T_c$ = 40 μs
    - FFT 点数 $N$ = 256
    - 采样率 $f_s$ = 5 MHz

    **理论分辨率**：

    $$
    \Delta R = \frac{c}{2B} = \frac{3 \times 10^8}{2 \times 4 \times 10^9} = 3.75 \text{ cm}
    $$

    **频率分辨率**：

    $$
    \Delta f = \frac{f_s}{N} = \frac{5 \times 10^6}{256} = 19.53 \text{ kHz}
    $$

    **实际距离分辨率**：

    $$
    \Delta R_{actual} = \frac{c \Delta f}{2S} = \frac{3 \times 10^8 \times 19.53 \times 10^3}{2 \times 10^{14}} = 29.3 \text{ cm}
    $$

```mermaid
graph TD
    A[增加带宽 B] --> E[提高分辨率]
    B[增加 FFT 点数 N] --> E
    C[提高 SNR] --> F[提高精度]
    D[线性度校准] --> F
    E --> G[优秀雷达性能]
    F --> G

    style A fill:#e3f2fd
    style B fill:#f3e5f5
    style C fill:#fff9c4
    style D fill:#ffe0b2
    style G fill:#c8e6c9
```

---

## 🧮 6. 快速计算工具箱

!!! tip "实用工具"
    快速计算常用的雷达参数

### ⚡ 速查计算器（全参数四合一实时联动）

<div class="mm-widget" data-mm-widget="toolbox">
  <div class="mm-controls">
    <div class="mm-ctrl"><label>载频 f₀ (GHz)</label><input type="number" data-k="f0" value="77" step="1" min="1" max="300"></div>
    <div class="mm-ctrl"><label>带宽 B (GHz)</label><input type="number" data-k="B" value="2.0" step="0.1" min="0.1" max="10"></div>
    <div class="mm-ctrl"><label>Chirp 时间 Tc (μs)</label><input type="number" data-k="Tc" value="60" step="5" min="5" max="500"></div>
    <div class="mm-ctrl"><label>帧积累时间 Tf (ms)</label><input type="number" data-k="Tf" value="20" step="5" min="1" max="200"></div>
    <div class="mm-ctrl"><label>复采样率 fs (Msps)</label><input type="number" data-k="fs" value="10" step="1" min="1" max="50"></div>
  </div>
  <div class="mm-metrics">
    <div class="mm-metric"><div class="mm-metric-k">雷达波长 λ</div><div class="mm-metric-v" data-out="lam">-</div></div>
    <div class="mm-metric"><div class="mm-metric-k">距离分辨率 ΔR</div><div class="mm-metric-v" data-out="dR">-</div></div>
    <div class="mm-metric"><div class="mm-metric-k">速度分辨率 Δv</div><div class="mm-metric-v" data-out="dv">-</div></div>
    <div class="mm-metric"><div class="mm-metric-k">最大测距 R_max</div><div class="mm-metric-v" data-out="rmax">-</div></div>
    <div class="mm-metric"><div class="mm-metric-k">最大不模糊速度</div><div class="mm-metric-v" data-out="vmax">-</div></div>
  </div>
</div>


=== "波长计算"

    **已知频率 → 计算波长**

    $$
    \lambda = \frac{c}{f}
    $$

    | 频率 (GHz) | 波长 (mm) | 应用 |
    |-----------|----------|------|
    | 24 | 12.5 | ISM 频段 |
    | 60 | 5.0 | 短距雷达 |
    | 77 | 3.9 | 汽车雷达 |
    | 79 | 3.8 | 高分辨率雷达 |

=== "距离分辨率"

    **已知带宽 → 计算分辨率**

    $$
    \Delta R = \frac{c}{2B}
    $$

    | 带宽 (GHz) | 分辨率 (cm) | 应用场景 |
    |-----------|------------|----------|
    | 1 | 15.0 | 低分辨率 |
    | 2 | 7.5 | 中等分辨率 |
    | 4 | 3.75 | 高分辨率 |
    | 8 | 1.875 | 超高分辨率 |

=== "速度分辨率"

    **已知参数 → 计算速度分辨率**

    $$
    \Delta v = \frac{\lambda}{2 T_{frame}}
    $$

    | 帧时间 (ms) | 速度分辨率 (m/s) @ 77GHz |
    |------------|------------------------|
    | 10 | 0.195 |
    | 40 | 0.049 |
    | 100 | 0.020 |

=== "最大不模糊距离"

    **采样率 → 最大距离**

    $$
    R_{max} = \frac{c \cdot f_s}{2S}
    $$

    | 采样率 (MHz) | 最大距离 (m) | 备注 |
    |-------------|-------------|------|
    | 2.5 | 25 | 短距 |
    | 5.0 | 50 | 中距 |
    | 10.0 | 100 | 远距 |

---

## 🎓 互动学习路径

!!! success "完成进度追踪"
    勾选你已经掌握的互动模块：

    - [ ] ✅ FMCW 测距模拟器 - 理解测距原理
    - [ ] ✅ 雷达方程计算器 - 计算探测性能
    - [ ] ✅ 多普勒效应模拟器 - 理解速度测量
    - [ ] ✅ FFT 频谱分析 - 信号处理基础
    - [ ] ✅ 测距精度分析 - 系统优化
    - [ ] ✅ 快速计算工具箱 - 工程应用

---

## 🚀 进阶挑战

!!! warning "综合应用题"
    **场景**：设计一个汽车防撞雷达系统

    **要求**：

    1. 探测距离：200 m
    2. 距离分辨率：< 10 cm
    3. 速度测量范围：-50 ~ +50 m/s
    4. 速度分辨率：< 0.1 m/s

    **任务**：

    - 确定工作频率和带宽
    - 设计 Chirp 参数（Tc, B, S）
    - 计算所需天线增益
    - 选择 ADC 采样率和 FFT 点数

    ??? success "设计方案参考"
        **频率选择**：77 GHz（标准汽车雷达频段）
        **带宽**：B = 4 GHz（满足 $\Delta R = \frac{c}{2B} = 3.75$ cm < 10 cm）
        **Chirp 时间**：Tc = 40 μs
        **斜率**：S = B/Tc = 10¹⁴ Hz/s
        **采样率**：fs = 10 MHz（满足最大距离需求）
        **FFT 点数**：N = 512（平衡分辨率与计算量）
        **天线增益**：Gt = Gr = 20 dBi（满足 200 m 探测距离）

---

## 💡 学习建议

!!! tip "如何使用互动游乐场"
    1. **动手实践**：不要只是看，亲自调整参数试试
    2. **对比观察**：改变一个参数，观察所有相关结果的变化
    3. **记录总结**：把有趣的发现记录下来
    4. **举一反三**：思考这些原理在其他场景的应用
    5. **提出问题**：遇到不理解的地方，回到理论章节复习

!!! question "需要帮助？"
    如果在互动练习中遇到问题：

    - 📚 复习[雷达基础](radar-basics/overview.md)章节
    - 🔬 深入学习[FMCW 原理](mmwave/fmcw.md)
    - 💬 在 [GitHub Issues](https://github.com/matreshka15/mmWave_Insight/issues) 提问

---

<div align="center">
  <p><strong>🎉 享受探索的乐趣，在实践中掌握毫米波雷达技术！</strong></p>
</div>
