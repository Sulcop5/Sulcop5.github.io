---
order: 10
title: "理论控也能记住的热学公式"
folder: "热学"
tags: []
created: "2025-06-14"
updated: "2026-03-17"
pdf: "files/理论控也能记住的热学公式 v1.0.pdf"
summary: "用热力学第一、第二定律描述宏观过程，再从分子速率分布出发，整理气体输运和相变的常用公式。"
---
$$
\begin{gather}
\textbf{因 果 交 流 电 灯}\\
\because \quad \therefore \quad \sim \quad \otimes
\end{gather}
$$
更多公式参阅: https://sulcop5.github.io/

## 1 第一章 热学基础知识

### 1.1 压强公式

$$
p=nk_BT=\frac{1}{3}nm\overline{v^2}=\frac{2}{3}n\bar{\varepsilon}
$$

### 1.2 碰壁数

$$
\Gamma=\dfrac{1}{6}n\bar{v}
$$

为量级估计，实际上系数为 $\dfrac{1}{4}$

### 1.3 碰撞数

$$
z=\pi d^2 n \sqrt{2}\bar{v}\approx 10^{27}
$$

其中 $\sqrt{2}\bar{v}$ 为“平均相对速度”

### 1.4 自由程

$$
\bar{\lambda}=\dfrac{\bar{v}}{z}=\dfrac{1}{\sqrt{2}n\pi d^2}\approx 5\times 10^{-6}
$$

### 1.5 平均动能

$$
\bar{\varepsilon}=\dfrac{3}{2}k_BT
$$

### 1.6 玻尔兹曼常数

$$
R=N_A\cdot k_B
$$

### 1.7 范德瓦尔斯

$$
(p+\dfrac{a}{V_{mol}^2})(V_{mol}-b)=RT
$$

- **a**：分子间作用力的修正量
- **b**：分子体积的修正量

## 2 第二章 热力学第一定律

### 2.1 状态方程与响应函数

$$
\alpha=\frac{1}{V}\left(\frac{\partial V}{\partial T}\right)_p,\quad
\kappa_T=-\frac{1}{V}\left(\frac{\partial V}{\partial p}\right)_T,\quad
\beta=\frac{1}{p}\left(\frac{\partial p}{\partial T}\right)_V
$$

- **$\alpha$**：体膨胀系数
- **$\kappa_T$**：等温压缩系数（注意负号，考试常考符号）
- **$\beta$**：等体压强系数

三者关系：$\alpha=\kappa_T\cdot\beta p$

### 2.2 热力学第一定律

$$
dU=\delta Q-pdV
$$

还有一些其他形式：

$$
dU=TdS-pdV+\mu dN\cdots
$$

### 2.3 焓

$$
H=U+pV
$$

### 2.4 定体热容 $C_V$ 和定压热容 $C_p$

$$
\begin{aligned}
C_p-C_V&=\nu R \qquad\text{(理想气体)}\\
\gamma &=\dfrac{C_p}{C_V}\\
dU&=C_V\,dT \qquad\text{(理想气体)}\\
dH&=C_p\,dT \qquad\text{(理想气体)}\\
\end{aligned}
$$

> **提醒**：$dU=C_V dT$ 和 $dH=C_p dT$ 只有理想气体才普遍成立；对一般系统仅分别在等体和等压过程中成立。

### 2.5 绝热系数 $\gamma$<br>

绝热过程中，$pV^\gamma$ 为常数

## 3 第三章 热力学第二定律

### 3.1 内能与物态方程（由 Maxwell 关系导出）

$$
\left(\dfrac{\partial U}{\partial V}\right)_T=T\left(\dfrac{\partial p}{\partial T}\right)_V-p
$$

### 3.2 克劳修斯不等式

- 不可逆过程 $\displaystyle\oint \dfrac{\delta Q}{T}<0$
- 可逆过程 $\displaystyle\oint \dfrac{\delta Q}{T}=0$

### 3.3 熵的公式

$$
\begin{aligned}
S(T,V)&=S_0+C_V\ln T+\nu R\ln V_m \\
S(T,p)&=S_0+C_p\ln T-\nu R\ln p \\
S(V,p)&=S_0+C_V\ln p+C_p\ln V
\end{aligned}
$$

### 3.4 卡诺循环

- **等温膨胀**：$\displaystyle Q_1=\nu RT_1 \ln\frac{V_B}{V_A}$
- **绝热膨胀**：$T_1V_B^{\gamma-1}=T_2V_C^{\gamma-1}$
- **等温压缩**：$\displaystyle Q_2=\nu RT_2 \ln\frac{V_C}{V_D}$
- **绝热压缩**：$T_2V_D^{\gamma-1}=T_1V_A^{\gamma-1}$

由 $\dfrac{V_B}{V_A}=\dfrac{V_C}{V_D}$ 得卡诺定理：

$$
\eta=1-\frac{T_2}{T_1}
$$

### 3.5 自由能

$$
\begin{aligned}
F&=U-TS \quad (\text{亥姆霍兹自由能})\\
G&=H-TS \quad (\text{吉布斯自由能})\\
dF&=-S\,dT-p\,dV\\
dG&=-S\,dT+V\,dp
\end{aligned}
$$

### 3.6 麦克斯韦关系

由 $dU=TdS-pdV$ 等全微分条件 $\left(\dfrac{\partial^2 U}{\partial S\partial V}=\dfrac{\partial^2 U}{\partial V\partial S}\right)$ 导出：

$$
\begin{aligned}
\left(\dfrac{\partial T}{\partial V}\right)_S &= -\left(\dfrac{\partial p}{\partial S}\right)_V \qquad (U,\ \text{左上右下})\\[6pt]
\left(\dfrac{\partial T}{\partial p}\right)_S &= \left(\dfrac{\partial V}{\partial S}\right)_p \qquad\;\; (H)\\[6pt]
\left(\dfrac{\partial S}{\partial V}\right)_T &= \left(\dfrac{\partial p}{\partial T}\right)_V \qquad\;\; (F)\\[6pt]
\left(\dfrac{\partial S}{\partial p}\right)_T &= -\left(\dfrac{\partial V}{\partial T}\right)_p \qquad (G)
\end{aligned}
$$

## 4 第四章 麦克斯韦-玻尔兹曼分布

### 4.1 麦克斯韦分布律

$$
f(\vec{v}) = \left( \frac{m}{2\pi k_B T} \right)^{3/2} e^{- \frac{mv^2}{2k_B T}}
$$

### 4.2 麦克斯韦速率分布律

$$
g(v)=4\pi v^2 f(\vec{v}) = 4\pi \left( \frac{m}{2\pi k_B T} \right)^{3/2} v^2 e^{- \frac{mv^2}{2k_B T}}
$$

### 4.3 三种速度

- **最概然速率**：

  $$
  v_{\text{mp}} = \sqrt{ \frac{2k_B T}{m} }
  $$

- **平均速率**：

  $$
  \bar{v} = \int_0^{\infty} v\,g(v) \, dv = \sqrt{ \frac{8k_B T}{\pi m} }
  $$

- **方均根速率**（和动能相关）：
  $$
  v_{\text{rms}}= \sqrt{ \int_0^{\infty} v^2\,g(v) \, dv } = \sqrt{ \frac{3k_B T}{m} }
  $$

可知：

$$
v_{\mathrm{mp}}:\bar{v}:v_{\mathrm{rms}}=\sqrt2:\sqrt{\frac{8}{\pi}}:\sqrt3\approx1.41:1.60:1.73
$$

### 4.4 泄流速度分布

$$

h(v)=2v^3(\frac{m}{2k_BT})^2e^{-\frac{mv^2}{2k_BT}}\propto vg(v)


$$

### 4.5 泄流速率

$$

\frac{r_1}{r_2}=\sqrt{\frac{M_2}{M_1}}


$$

### 4.6 泄流分布的三种速度

- **最概然速率**：

  $$
  v_{\text{mp}}^{\text{(eff)}} = \sqrt{ \frac{3k_B T}{m} }
  $$

- **平均速率**：

  $$
  \bar{v}^{\text{(eff)}} = \sqrt{ \frac{9\pi k_B T}{8m} }
  $$

- **方均根速率**（和动能相关）：
  $$
  v_{\text{rms}}^{\text{(eff)}} = \sqrt{ \frac{4k_B T}{m} }
  $$

### 4.7 玻尔兹曼分布律

$$

n = n_0\, e^{-\frac{\varepsilon_p}{k_BT}}


$$

- $n$：数密度（注意区别于总粒子数 $N$）
- $\varepsilon_p$：势能，如重力场中 $\varepsilon_p = mgz$

## 5 第五章 气体输运

### 5.1 热传导

$$

\phi =\dfrac{\Phi}{\Delta S}=-\kappa \dfrac{dT}{dz}


$$

- **$\Phi$**：热通量
- **$\kappa$** ：热导率
- **$\phi$**：热流密度，单位面积热通量

### 5.2 粘滞现象

$$

f =-\eta (\dfrac{du}{dz})\Delta S


$$

- **$\eta$**：粘滞系数

### 5.3 扩散现象

$$

J=-D(\dfrac{d\rho }{dz})\Delta S


$$

- **$J$**：质量流

### 5.4 系数们

$$

\begin{aligned}
\kappa &=\dfrac{1}{3}C_e \bar{v} \bar{\lambda}\\
\eta &=\dfrac{1}{3}\rho \bar{v} \bar{\lambda}\\
D &=\dfrac{1}{3} \bar{v} \bar{\lambda}\\
\end{aligned}


$$

- **$C_e$**：单位体积热容，$C_e = \dfrac{C_V}{V}$（等体热容除以体积）
- **$\rho$**：质量密度

其中（可见第一章）：

$$

\begin{aligned}
\bar{v}&=\sqrt{\dfrac{8k_BT}{\pi m}} \\
\bar{\lambda}&=\dfrac{1}{\sqrt{2}n\pi d^2}
\end{aligned}


$$

或者：

$$

\begin{aligned}
\bar{v}&=\sqrt{\dfrac{8000RT}{\pi M}} \\
\bar{\lambda}&=\dfrac{k_B T}{\sqrt{2}\pi d^2p}
\end{aligned}


$$

## 6 第六章 凝聚态和相变

### 6.1 表面张力

$$
\sigma =\dfrac{f}{l}
$$

表面能增量：$dW = \sigma\,dA$

### 6.2 附加压强（单面）

$$
p=\dfrac{2\sigma }{R}
$$

### 6.3 克拉伯龙方程

$$
\dfrac{dp}{dT}\bigg|_{\text{相平衡}}=\dfrac{L_{\textit{mol}}}{T\cdot (V_{\textit{mol}}^{\beta}-V_{\textit{mol}}^{\alpha})}
$$

- **$L_{\textit{mol}}$**：摩尔潜热，1mol 物质从 $\alpha$ 相完全转变为 $\beta$ 相时吸收/放出的热量

**积分形式（克劳修斯-克拉珀龙方程）**：当 $\beta$ 为气相且 $V_g\gg V_l$，视蒸气压满足理想气体方程：

$$
\frac{d\ln p}{dT}=\frac{L_{\textit{mol}}}{RT^2}
$$

若 $L_{\textit{mol}}$ 近似为常数，积分得：

$$
\ln\frac{p_2}{p_1}=-\frac{L_{\textit{mol}}}{R}\left(\frac{1}{T_2}-\frac{1}{T_1}\right)
$$

### 6.4 临界点条件

$$
\begin{aligned}
\left(\dfrac{\partial p}{\partial V_m}\right)_{T_C} &=0\\[6pt]
\left(\dfrac{\partial^2 p}{\partial V_m^2}\right)_{T_C} &=0\\
\end{aligned}
$$

### 6.5 相平衡条件

两相平衡时，温度、压强、化学势分别相等：

$$
T^{\alpha}=T^{\beta},\qquad p^{\alpha}=p^{\beta},\qquad \mu^{\alpha}=\mu^{\beta}
$$
