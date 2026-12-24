# 📝 互动练习与案例

<div class="mm-quiz-progress">
  <div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;">
    <div class="mm-quiz-progress-text">自测进度：0 / 7 题已通过 (0%)</div>
    <button type="button" class="mm-quiz-reset" style="padding:0.2rem 0.6rem;border-radius:6px;border:1px solid rgba(63,81,181,0.35);background:transparent;color:inherit;font-size:0.78rem;cursor:pointer;">重置进度</button>
  </div>
  <div class="mm-quiz-progress-bar"><div class="mm-quiz-progress-fill"></div></div>
</div>

!!! abstract "练习说明"
    本页面提供一系列互动练习，帮助你巩固所学知识。每个练习都包含详细的解答过程。

---

## 🎯 练习 1：雷达参数计算

### 题目

某汽车防撞雷达系统参数如下：

| 参数 | 数值 |
|------|------|
| 工作频率 | 77 GHz |
| 发射功率 | 10 mW |
| 天线增益（发射） | 20 dBi |
| 天线增益（接收） | 20 dBi |
| 目标 RCS | 10 m² |
| 系统损耗 | 6 dB |

**问题**：

1. 计算在 100 m 距离上的接收功率
2. 若接收机灵敏度为 -100 dBm，判断是否能检测到目标
3. 计算最大探测距离（假设 SNR 需要 10 dB）

<div class="mm-quiz" data-id="ex1_pr" data-answer="-107.2" data-tol="0.02" data-hint="先算线性接收功率 P_r（约 1.92×10⁻¹⁴ W），再换算为 10·log10(P_r/1mW) dBm">
  <strong>⚡ 快速自测（第 1 问）：</strong>接收功率 $P_r$ ≈
  <input type="number" step="0.1" placeholder="输入数值"> dBm
  <button type="button">验证答案</button>
  <div class="mm-quiz-msg"></div>
</div>

??? success "解答过程"
    **第 1 问：计算接收功率**
    
    **步骤 1**：转换单位
    
    - $P_t = 10$ mW = 10 dBm
    - $G_t = G_r = 20$ dBi → $G_t = G_r = 100$
    - $f = 77$ GHz → $\lambda = c/f = 3.9$ mm
    - $L = 6$ dB → $L = 4$ (线性)
    
    **步骤 2**：应用雷达方程
    
    $$
    P_r = \frac{P_t G_t G_r \lambda^2 \sigma}{(4\pi)^3 R^4 L}
    $$
    
    $$
    P_r = \frac{0.01 \times 100 \times 100 \times (0.0039)^2 \times 10}{(4\pi)^3 \times 100^4 \times 4}
    $$
    
    $$
    P_r = \frac{0.01 \times 10^4 \times 1.52 \times 10^{-5} \times 10}{1984.4 \times 10^8 \times 4}
    $$
    
    $$
    P_r \approx 1.92 \times 10^{-14} \text{ W} = -107.2 \text{ dBm}
    $$
    
    **第 2 问：判断检测能力**
    
    - 接收功率：**-107.2 dBm**
    - 灵敏度：**-100 dBm**
    - **结论**：接收功率 < 灵敏度，**无法检测** ❌
    
    **第 3 问：计算最大距离**
    
    需要的最小接收功率（考虑 10 dB SNR）：
    $$
    P_{r,min} = -100 + 10 = -90 \text{ dBm}
    $$
    
    使用雷达方程求距离：
    $$
    R_{max} = \left[\frac{P_t G_t G_r \lambda^2 \sigma}{(4\pi)^3 P_{r,min} L}\right]^{1/4}
    $$
    
    $$
    R_{max} \approx 59.6 \text{ m}
    $$
    
    **结论**：在当前参数下，最大探测距离约为 **60 m**

---

## 🚗 练习 2：多普勒速度测量

### 题目

一辆车以 108 km/h (30 m/s) 的速度正面驶向雷达，雷达工作频率为 77 GHz。

**问题**：

1. 计算多普勒频移
2. 如果雷达观测时间为 20 ms，速度分辨率是多少？
3. 能否区分速度为 110 km/h 和 108 km/h 的两个目标？

<div class="mm-quiz" data-id="ex2_fd" data-answer="15.4" data-tol="0.03" data-hint="使用 f_d = 2 v_r f_0 / c，注意换算为 kHz">
  <strong>⚡ 快速自测（第 1 问）：</strong>多普勒频移 $f_d$ =
  <input type="number" step="0.1" placeholder="输入数值"> kHz
  <button type="button">验证答案</button>
  <div class="mm-quiz-msg"></div>
</div>

??? success "解答过程"
    **第 1 问：多普勒频移**
    
    $$
    f_d = \frac{2v_r}{\lambda} = \frac{2v_r f_0}{c}
    $$
    
    $$
    f_d = \frac{2 \times 30 \times 77 \times 10^9}{3 \times 10^8} = 15400 \text{ Hz} = 15.4 \text{ kHz}
    $$
    
    **第 2 问：速度分辨率**
    
    $$
    \Delta f_d = \frac{1}{T} = \frac{1}{0.02} = 50 \text{ Hz}
    $$
    
    $$
    \Delta v = \frac{\lambda \Delta f_d}{2} = \frac{c \Delta f_d}{2f_0} = \frac{3 \times 10^8 \times 50}{2 \times 77 \times 10^9}
    $$
    
    $$
    \Delta v = 0.097 \text{ m/s} \approx 0.35 \text{ km/h}
    $$
    
    **第 3 问：目标分辨**
    
    速度差：$110 - 108 = 2$ km/h = 0.56 m/s
    
    $$
    \frac{0.56}{0.097} \approx 5.8
    $$
    
    **结论**：速度差约为分辨率的 5.8 倍，**可以区分** ✅

---

## 📊 练习 3：FMCW 参数设计

### 题目

设计一个短程雷达系统，要求：

- 最大探测距离：50 m
- 距离分辨率：10 cm
- 速度测量范围：±50 m/s
- 工作频率：77 GHz

**问题**：

1. 确定所需的信号带宽
2. 设计合适的 Chirp 时间
3. 计算所需的采样率
4. 设计 Frame 结构（Chirp 数量）以满足速度要求

<div class="mm-quiz" data-id="ex3_bw" data-answer="1.5" data-tol="0.03" data-hint="由 ΔR = c / (2B) 反推 B，单位 GHz">
  <strong>⚡ 快速自测（带宽）：</strong>所需扫频带宽 $B$ =
  <input type="number" step="0.1" placeholder="输入数值"> GHz
  <button type="button">验证答案</button>
  <div class="mm-quiz-msg"></div>
</div>

??? success "解答过程"
    **第 1 问：信号带宽**
    
    由距离分辨率决定：
    $$
    B = \frac{c}{2\Delta R} = \frac{3 \times 10^8}{2 \times 0.1} = 1.5 \text{ GHz}
    $$
    
    **第 2 问：Chirp 时间**
    
    选择 $T_c = 40$ μs（经验值，确保信号处理可行）
    
    **第 3 问：采样率**
    
    $$
    f_s = \frac{4BR_{max}}{cT_c} = \frac{4 \times 1.5 \times 10^9 \times 50}{3 \times 10^8 \times 40 \times 10^{-6}}
    $$
    
    $$
    f_s = 25 \text{ MHz}
    $$
    
    **第 4 问：Frame 设计**
    
    最大速度对应的多普勒频移：
    $$
    f_{d,max} = \frac{2v_{max}}{\lambda} = \frac{2 \times 50 \times 77 \times 10^9}{3 \times 10^8} = 25667 \text{ Hz}
    $$
    
    为避免速度模糊，Chirp 间隔必须满足：
    $$
    T_c < \frac{1}{2f_{d,max}} = \frac{1}{2 \times 25667} = 19.5 \text{ μs}
    $$
    
    由于我们选择了 40 μs，会有速度模糊。需要使用更复杂的处理算法。
    
    假设 Frame 时间 $T_f = 40$ ms，Chirp 数量：
    $$
    N_c = \frac{T_f}{T_c} = \frac{40 \times 10^{-3}}{40 \times 10^{-6}} = 1000
    $$
    
    !!! success "设计总结"
        | 参数 | 数值 |
        |------|------|
        | 带宽 | 1.5 GHz |
        | Chirp 时间 | 40 μs |
        | 采样率 | 25 MHz |
        | Chirp 数量 | 1000 |
        | Frame 时间 | 40 ms |
        | 更新率 | 25 Hz |

---

## 🎮 互动挑战：真实场景分析

### 场景：高速公路自适应巡航

你正在开发一个 ACC（自适应巡航控制）系统，需要同时跟踪前方多个目标。

**环境条件**：

- 你的车速：120 km/h
- 前车 1：距离 50 m，速度 110 km/h
- 前车 2：距离 120 m，速度 125 km/h
- 大卡车：距离 200 m，速度 90 km/h

**雷达参数**：

- 频率：77 GHz
- 带宽：4 GHz
- Chirp 时间：60 μs
- Chirp 数量：256

??? question "挑战任务"
    
    **任务 1**：计算每个目标的拍频
    
    **任务 2**：计算每个目标相对于你的车的径向速度
    
    **任务 3**：计算多普勒频移
    
    **任务 4**：判断雷达能否同时分辨这三个目标

??? tip "提示"
    - 注意速度是相对速度！
    - 前车 1：120 - 110 = 10 km/h 接近
    - 前车 2：120 - 125 = -5 km/h 远离
    - 大卡车：120 - 90 = 30 km/h 接近

<div class="mm-quiz" data-id="ex6_acc_fbeat" data-answer="22.2" data-tol="0.03" data-hint="使用 f_beat = 2SR/c，S = 66.67 MHz/μs，R = 50 m，注意单位为 MHz">
  <strong>⚡ ACC 综合自测 1：</strong>前车 1（50 m）的拍频 $f_{\text{beat}}$ ≈
  <input type="number" step="0.1" placeholder="输入数值"> MHz
  <button type="button">验证答案</button>
  <div class="mm-quiz-msg"></div>
</div>

<div class="mm-quiz" data-id="ex7_acc_dr" data-answer="3.75" data-tol="0.03" data-hint="使用 ΔR = c / (2B)，B = 4 GHz，换算为 cm">
  <strong>⚡ ACC 综合自测 2：</strong>4 GHz 带宽下的距离分辨率 $\Delta R$ =
  <input type="number" step="0.05" placeholder="输入数值"> cm
  <button type="button">验证答案</button>
  <div class="mm-quiz-msg"></div>
</div>

??? success "完整解答"
    **任务 1：拍频计算**
    
    调频斜率：$S = B/T_c = 4 \times 10^9 / 60 \times 10^{-6} = 66.67$ MHz/μs
    
    - 前车 1：$f_{beat} = 2SR/c = 2 \times 66.67 \times 10^{12} \times 50 / 3 \times 10^8 = 22.2$ MHz
    - 前车 2：$f_{beat} = 53.3$ MHz
    - 大卡车：$f_{beat} = 88.9$ MHz

    > **工程注意**：上述拍频已显著超过常规车载芯片（如 TI IWR1443 约 5–15 MHz）的中频带宽，因此实际高速远距雷达通常会降低调频斜率 $S$（如减小带宽至 1 GHz 或加长 $T_c$）。
    
    **任务 2：相对速度**
    
    - 前车 1：+10 km/h = +2.78 m/s（接近）
    - 前车 2：-5 km/h = -1.39 m/s（远离）
    - 大卡车：+30 km/h = +8.33 m/s（接近）
    
    **任务 3：多普勒频移**
    
    $\lambda = c/f = 3.9$ mm
    
    - 前车 1：$f_d = 2v_r/\lambda = 2 \times 2.78 / 0.0039 = 1426$ Hz
    - 前车 2：$f_d = -713$ Hz
    - 大卡车：$f_d = 4274$ Hz
    
    **任务 4：目标分辨能力**
    
    **距离分辨率**：
    $$
    \Delta R = c/(2B) = 3 \times 10^8 / (2 \times 4 \times 10^9) = 3.75 \text{ cm}
    $$
    
    三个目标距离差都远大于 3.75 cm，**距离维度可分辨** ✅
    
    **速度分辨率**：
    $$
    \Delta v = \lambda/(2T_f) = \lambda/(2N_cT_c) = 0.0039/(2 \times 256 \times 60 \times 10^{-6})
    $$
    $$
    \Delta v = 0.127 \text{ m/s} = 0.457 \text{ km/h}
    $$
    
    三个目标相对速度差都远大于 0.457 km/h，**速度维度可分辨** ✅
    
    !!! success "结论"
        该雷达系统能够清晰地分辨和跟踪这三个目标！

---

## 💡 实战技巧总结

!!! tip "参数设计经验法则"
    
    **1. 带宽选择**
    
    - 城市道路（精细检测）：2-4 GHz
    - 高速公路（远距离）：1-2 GHz
    - 停车辅助（高精度）：4-8 GHz
    
    **2. Chirp 时间**
    
    - 短距离应用：20-50 μs
    - 中距离应用：50-100 μs
    - 长距离应用：100-200 μs
    
    **3. Frame 设计**
    
    - 快速更新（追踪）：10-20 ms
    - 标准更新：40-50 ms
    - 节能模式：100 ms
    
    **4. Chirp 数量**
    
    - 基础速度测量：64-128
    - 标准应用：128-256
    - 高精度速度：256-512

---

## 🎚️ 练习 4：CA-CFAR 门限因子计算

### 题目

某 1D CA-CFAR 检测器共有 $N = 16$ 个参考单元（两侧各 8 个），要求虚警概率 $P_{fa} = 10^{-4}$。计算门限缩放因子 $\alpha$（提示：$\alpha = N(P_{fa}^{-1/N} - 1)$）。

<div class="mm-quiz" data-id="ex4_cfar" data-answer="12.45" data-tol="0.05" data-hint="计算 16 * (10^(4/16) - 1) = 16 * (10^0.25 - 1)">
  <strong>⚡ 快速自测：</strong>门限因子 $\alpha$ ≈
  <input type="number" step="0.01" placeholder="输入数值">
  <button type="button">验证答案</button>
  <div class="mm-quiz-msg"></div>
</div>

??? success "解答过程"

    $$
    \alpha = N\left(P_{fa}^{-1/N} - 1\right) = 16 \times \left((10^{-4})^{-1/16} - 1\right) = 16 \times (10^{0.25} - 1) \approx 16 \times 0.7783 \approx 12.45
    $$

    对应对数门限增益约 $10\log_{10}(12.45) \approx 10.95\text{ dB}$。

---

## 📡 练习 5：MIMO 虚拟阵列与角度分辨率

### 题目

TI IWR1443 具备 **3 个发射天线（TX）** 和 **4 个接收天线（RX）**，若水平方向构成 $N_v = 8$ 个半波长（$d = \lambda/2$）均匀线阵虚拟通道，求正前方（$\theta = 0^\circ$）的理论角度分辨率 $\Delta\theta$（单位：度）。

<div class="mm-quiz" data-id="ex5_doa" data-answer="14.3" data-tol="0.05" data-hint="使用 Δθ ≈ 2/N_v 弧度，再乘 180/π 转为角度">
  <strong>⚡ 快速自测：</strong>理论角度分辨率 $\Delta\theta$ ≈
  <input type="number" step="0.1" placeholder="输入数值"> °
  <button type="button">验证答案</button>
  <div class="mm-quiz-msg"></div>
</div>

??? success "解答过程"

    对于间距 $d = \lambda/2$ 的 $N_v$ 元均匀线阵，法线方向（$\theta = 0^\circ$）的 3 dB 角度分辨率近似为：

    $$
    \Delta\theta \approx \frac{\lambda}{N_v d \cos\theta} = \frac{2}{N_v} \text{ rad} = \frac{2}{8} \times \frac{180^\circ}{\pi} \approx 14.3^\circ
    $$

---

## 🎓 进阶挑战

准备好了吗？尝试这些进阶问题：

??? question "挑战 1：2D-FFT 理解"
    给定 Range-Doppler Map，如何判断目标是在靠近还是远离？如何处理速度模糊？

    ??? success "参考思路"
        - **方向判断**：正多普勒频率（相移超前）通常对应目标靠近，负多普勒频率对应远离（取决于混频器 I/Q 极性定义）。
        - **解速度模糊**：采用交错双帧/多 Chirp 间隔（Staggered PRF）配合中国剩余定理（CRT），或借助卡尔曼跟踪跨帧预测。

??? question "挑战 2：干扰抑制"
    两部雷达相互干扰时，信号会是什么样？如何设计算法消除干扰？

    ??? success "参考思路"
        - **干扰形态**：不同斜率的交叉 Chirp 会在中频时域表现为短时宽带脉冲尖峰，进入 FFT 后抬高整个距离维底噪。
        - **抑制手段**：时域瞬态置零/插值重构、短时傅里叶变换（STFT）门限滤波、或采用随机化 Chirp 起始时间/跳频（TDM/DDMA 编码）。

??? question "挑战 3：多目标追踪"
    在 Range-Doppler Map 上有 10 个峰值，如何关联帧与帧之间的目标？

    ??? success "参考思路"
        - 先通过 DBSCAN 将同一物体的多个散射点聚类为目标质心；
        - 再用卡尔曼滤波预测下一帧位置，构建马氏距离（Mahalanobis Distance）代价矩阵，使用最近邻（GNN）或匈牙利算法完成最优数据关联。

---

<div align="center" markdown>

**🎉 完成所有练习了吗？**

恭喜！你已经掌握了毫米波雷达的核心知识！

[返回主页](index.md){ .md-button .md-button--primary }
[继续学习信号处理](mmwave/signal-processing.md){ .md-button }

</div>
