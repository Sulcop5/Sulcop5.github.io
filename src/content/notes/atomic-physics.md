---
order: 9
title: "理论控也能记住的原子物理公式"
folder: "原子物理"
tags: []
created: "2026-03-23"
updated: "2026-12-29"
pdf: "files/理论控也能记住的原子物理公式.pdf"
summary: "从 Rutherford 散射、黑体辐射和 Bohr 模型讲起，整理原子能级、外磁场效应、X 射线与分子光谱公式。"
---
$$
\begin{gather}
\textbf{因 果 交 流 电 灯}\\
\because \quad \therefore \quad \sim \quad \otimes
\end{gather}
$$

---
## 0 常用量
1. Planck 常数 $h=6.626\times 10^{-34}\,\mathrm{kg\cdot m^2\cdot s^{-1}}$, 量纲与角动量相同. $hc\simeq 1240\,\mathrm{eV\cdot nm}$.
2. 质量与静能
	1. $1\,\mathrm{u}\cdot c^2\simeq 931.5\,\mathrm{MeV}$.
	2. 电子 $m_e=9.10\times 10^{-31}\,\mathrm{kg}$, $m_ec^2=0.511\,\mathrm{MeV}$.
	3. 质子 $m_pc^2=938.3\,\mathrm{MeV}$, 中子 $m_nc^2=939.6\,\mathrm{MeV}$, $\mu$ 子 $m_\mu\simeq 207m_e$.
3. 精细结构常数 $\alpha=\dfrac{e^2}{4\pi\varepsilon_0\hbar c}\simeq\dfrac{1}{137}$.
4. Rydberg 能量 $hcR_\infty=\dfrac{1}{2}m_ec^2\alpha^2\simeq 13.6057\,\mathrm{eV}$.
5. Bohr 磁子 $\mu_B=\dfrac{e\hbar}{2m_e}=5.788\times 10^{-5}\,\mathrm{eV/T}=9.274\times 10^{-24}\,\mathrm{J/T}$.[^1]
6. Coulomb 相互作用 $\dfrac{e^2}{4\pi\varepsilon_0}\simeq 1.44\,\mathrm{eV\cdot nm}$.
7. Compton 波长 $\lambda_c=\dfrac{h}{m_ec}\simeq 2.43\,\mathrm{pm}$.
8. Bohr 半径 $a_0=\dfrac{\lambda_c}{2\pi\alpha}=\dfrac{4\pi\varepsilon_0\hbar^2}{m_ee^2}\simeq 0.0529\,\mathrm{nm}$.[^2]

---
## 1 Rutherford 散射
![瞄准距离与散射角](/Notes/atomic-physics/散射几何.svg)
1. 记简化因子 $D=\dfrac{Z_1Z_2e^2}{8\pi\varepsilon_0 E_k}$.[^3]
2. 瞄准距离 $b=D\cot\dfrac{\theta}{2}$, 散射角 $\theta$.
3. 最近距离 $r_m=D\left(1+\csc\dfrac{\theta}{2}\right)$. 对心碰撞 $b=0$, $r_{\min}=2D$.
4. 散射截面
	1. 微分截面 $\dfrac{\mathrm d\sigma}{\mathrm d\Omega}=\dfrac{D^2}{4\sin^4(\theta/2)}$.[^4]
	2. 积分截面 $\sigma(\theta>\theta_0)=\pi D^2\cot^2\dfrac{\theta_0}{2}$.
5. 薄靶散射概率 $P(\theta>\theta_0)\simeq nt\,\sigma(\theta>\theta_0)$, 原子数密度 $n$, 靶厚 $t$.
6. 散射粒子数 (固定 $\theta$, 入射粒子数 $J$, 探测立体角 $\Omega$)
$$
\Delta N\simeq Jnt\,\dfrac{\mathrm d\sigma}{\mathrm d\Omega}\,\Omega
\propto \dfrac{Z_1^2Z_2^2}{E_k^2}Jnt\Omega
$$
7. 量级估计 $E_k\sim 4$–$8\,\mathrm{MeV}$, $r_{\text{核}}\sim 10\,\mathrm{fm}$, $b\sim 11\,\mathrm{fm}$, $r_{\min}\sim 45\,\mathrm{fm}$. 靶厚 $t\sim 0.1\,\mu\mathrm m$, $n\sim 10^{29}\,\mathrm{m^{-3}}$.

---
## 2 黑体辐射与 Bohr 原子模型
### 2.1 黑体辐射
热统里有 $\beta=1/(k_BT)$.
1. Planck 公式
	1. 按频率 $u_\nu(\nu,T)=\dfrac{8\pi h\nu^3}{c^3}\dfrac{1}{e^{\beta h\nu}-1}$.[^5]
	2. 按波长 $u_\lambda(\lambda,T)=\dfrac{8\pi hc}{\lambda^5}\dfrac{1}{e^{\beta hc/\lambda}-1}$.[^6]
2. Wien 位移定律
	1. 峰值波长 $\lambda_m T=b=2.8978\times 10^6\,\mathrm{nm\cdot K}$.
	2. 对应光子能量 $E_m(\mathrm{eV})\simeq\dfrac{T(\mathrm K)}{2337}$.
3. Stefan - Boltzmann 定律 $M(T)=\sigma T^4$.[^7]
### 2.2 光电效应与物质波
1. 光电效应 (逸出功 $W_0$)
	1. 最大初动能 $E_{k,\max}=h\nu-W_0=\hbar\omega-W_0$.
	2. 遏止电压 $U_c(\mathrm V)=\dfrac{1240}{\lambda(\mathrm{nm})}-W_0(\mathrm{eV})$.
2. 不确定关系 $\Delta x\cdot\Delta p_x\geq\dfrac{\hbar}{2}$, $\Delta E\cdot\Delta t\gtrsim\dfrac{\hbar}{2}$.
3. de Broglie 波长 $\lambda=\dfrac{h}{p}$.
### 2.3 Bohr 原子模型
1. 轨道半径 $r_n=a_0\dfrac{n^2}{Z}$.
2. 相对速率 $v_n=\dfrac{Z\alpha c}{n}$. 注意这个速率在固定 $Z,n$ 时**与质量无关** (这个结论可以套用于同位素、$\mu$ 子原子).
3. 能级 $E_n=-\dfrac{m_ee^4}{8\varepsilon_0^2h^2}\dfrac{Z^2}{n^2}=-hcR_\infty\dfrac{Z^2}{n^2}$.
4. Rydberg 常数
	1. 核质量无限大 $R_\infty=\dfrac{m_ee^4}{8\varepsilon_0^2h^3c}$.
	2. 核质量有限 $R_M=R_\infty\dfrac{M}{M+m_e}$.
5. 幂次关系 (核电荷数 $Z$, 主量子数 $n$, 约化质量 $\mu$)[^8]
$$
r_n\propto\dfrac{n^2}{Z\mu},\qquad
v_n\propto\dfrac{Z}{n},\qquad
|E_n|\propto\dfrac{\mu Z^2}{n^2}
$$
#### 各物理量与核电荷数 $Z$ 的幂次关系

| 物理量   | 符号            | 与核电荷数 $Z$ 的比例关系  |
| ----- | ------------- | ---------------- |
| 轨道半径  | $r_n$         | $\propto Z^{-1}$ |
| 轨道速度  | $v_n$         | $\propto Z$      |
| 轨道角动量 | $L$           | 与 $Z$ 无关         |
| 动能    | $E_k$         | $\propto Z^2$    |
| 势能    | $E_p$         | $\propto Z^2$    |
| 系统总能量 | $E_n$         | $\propto Z^2$    |
| 基态电离能 | $I$           | $\propto Z^2$    |
| 轨道周期  | $T$           | $\propto Z^{-2}$ |
| 轨道频率  | $f$           | $\propto Z^2$    |
| 轨道角速度 | $\omega$      | $\propto Z^2$    |
| 光谱线波长 | $\lambda$     | $\propto Z^{-2}$ |
| 光谱线频率 | $\nu$         | $\propto Z^2$    |
| 波数    | $\tilde{\nu}$ | $\propto Z^2$    |

### 2.4 Davisson - Germer 实验
1. 电子波长 $\lambda=\dfrac{h}{\sqrt{2m_e eV}}$, 即 $\lambda(\mathrm{nm})=\dfrac{1.227}{\sqrt{V(\mathrm V)}}$. 加速电压 $V=54\,\mathrm V$.
2. Bragg 条件 $n\lambda=2d\sin\theta$, 其中 $\theta$ 为掠射角.
3. 散射角 $\varphi=2\theta$ (入射与散射波矢的夹角).

---
## 3 波函数与量子数
### 3.1 量子数
1. 主量子数 $n=1,2,3,\ldots$
2. 轨道角动量量子数 $l=0,1,\ldots,n-1$.[^9]
3. 磁量子数 $m_l=-l,-l+1,\ldots,l$.
4. 自旋量子数 $s$, 自旋磁量子数 $m_s=-s,-s+1,\ldots,s$.
### 3.2 波函数
1. 定态波函数 $\Psi(x,t)=\psi(x)e^{-iEt/\hbar}$.
2. 定态 Schrödinger 方程
$$
-\dfrac{\hbar^2}{2m}\dfrac{\mathrm d^2\psi}{\mathrm dx^2}+V(x)\psi=E\psi
$$
3. 平均值
	1. 坐标 $\langle x\rangle=\displaystyle\int x|\psi(x)|^2\,\mathrm dx$.
	2. 径向距离 $\langle r\rangle=\displaystyle\int r|\psi(\boldsymbol r)|^2\,\mathrm d^3r$.
### 3.3 势阶与势垒
![势阶与矩形势垒](/Notes/atomic-physics/势阶与势垒.svg)

1. 常势区 ($E>V_0$) 波数 $k=\dfrac{\sqrt{2m(E-V_0)}}{\hbar}$, 右行波 $Ae^{ikx}$, 左行波 $Be^{-ikx}$.
2. 势阶 ($E>V_0$, 左入射, 左侧 $V=0$, 右侧 $V=V_0$)
$$
\begin{aligned}
\psi_1&=Ae^{ik_1x}+Be^{-ik_1x},& k_1&=\dfrac{\sqrt{2mE}}{\hbar}\\
\psi_2&=Ce^{ik_2x},& k_2&=\dfrac{\sqrt{2m(E-V_0)}}{\hbar}
\end{aligned}
$$
3. 边界条件与反射
	1. $x=0$ 处 $\psi$ 连续 $A+B=C$.
	2. $x=0$ 处 $\psi'$ 连续 $ik_1(A-B)=ik_2C$.
	3. 反射振幅 $r=\dfrac BA=\dfrac{k_1-k_2}{k_1+k_2}$.
	4. 反射率 $R=\left(\dfrac{k_1-k_2}{k_1+k_2}\right)^2$.[^10]
4. 势阶 $E<V_0$ 时, $R=1$.
5. 矩形厚势垒的透射率 ($E<V_0$, 宽度 $a$, $\kappa=\dfrac{\sqrt{2m(V_0-E)}}{\hbar}$)
$$
T\simeq 16\dfrac{E}{V_0}\left(1-\dfrac{E}{V_0}\right)e^{-2\kappa a}
$$

### 3.4 Stern - Gerlach 实验
![原子束在非均匀磁场中分成两束](/Notes/atomic-physics/原子束分裂.svg)
1. 非均匀磁场中的受力 $F_z=\mu_z\dfrac{\partial B_z}{\partial z}$.[^11]
2. 磁矩的 $z$ 分量
	1. 自旋磁矩 $\mu_{sz}=-g_s\mu_Bm_s$, $m_s=\pm\dfrac12$.
	2. 总磁矩 $\mu_z=-g_J\mu_BM_J$.
3. 屏上偏移量 (磁场区长 $L$, 出口至屏距离 $D$, 纵向动能 $E_k=k_BT$)[^12]
$$
z=\dfrac{1}{2k_BT}\mu_z\dfrac{\partial B_z}{\partial z}L\left(\dfrac L2+D\right)
$$
4. 注意到固定 $\mu_z$ 和磁场梯度时, $z\propto T^{-1}$, **与原子质量无关**.
5. 电子磁子 $\mu_B=\dfrac{e\hbar}{2m_e}$. 对 $\mu$ 子取 $m_e\to m_\mu$.
### 3.5 电偶极跃迁
1. $\Delta n$ 任意.
2. $\Delta l=\pm 1$, 宇称 $(-1)^l$ 改变.
3. 不计自旋与轨道的耦合时, $\Delta m_s=0$. 偏振分量 (量子化轴 $z$)
	1. $\pi$ 分量 $\Delta m_l=0$.
	2. $\sigma^\pm$ 分量 $\Delta m_l=\pm1$, 沿 $z$ 轴观察为旋向相反的圆偏振光.
4. 计入精细结构时, 单电子总角动量量子数 $j=l\pm\tfrac12$ ($l=0$ 时只有 $j=\tfrac12$), $\Delta j=0,\pm1$, $\Delta m_j=0,\pm1$.
5. 能级宽度与寿命 $\Gamma\tau\sim\hbar$.

---
## 4 精细结构与外磁场
### 4.1 自旋与轨道的相互作用
1. $H_{LS}=\xi(r)\boldsymbol L\cdot\boldsymbol S$. 计入 Thomas 进动后
$$
\xi(r)=\dfrac{1}{2m_e^2c^2}\dfrac1r\dfrac{\mathrm dV}{\mathrm dr}
=\dfrac{Ze^2}{8\pi\varepsilon_0m_e^2c^2}\dfrac{1}{r^3}
$$
2. $\boldsymbol L\cdot\boldsymbol S=\dfrac12(\boldsymbol J^2-\boldsymbol L^2-\boldsymbol S^2)$, 本征值为 $\dfrac{\hbar^2}{2}[j(j+1)-l(l+1)-s(s+1)]$.
3. $l\ne 0$ 时, $\left\langle\dfrac{1}{r^3}\right\rangle=\dfrac{Z^3}{a_0^3n^3l(l+\frac12)(l+1)}$.
4. 自旋轨道修正. $j=l+\dfrac12$ 上移, $j=l-\dfrac12$ 下移. $l=0$ 时修正为零.
$$
\Delta E_{LS}=-E_n\dfrac{\alpha^2Z^2}{n^2}
\dfrac{n[j(j+1)-l(l+1)-s(s+1)]}{2l(l+\frac12)(l+1)}
$$

### 4.2 相对论修正
1. 动能修正 (下移)
$$
\Delta E_T=-E_n\dfrac{\alpha^2Z^2}{n^2}\left(\dfrac34-\dfrac{n}{l+\frac12}\right)
$$
2. Darwin 项 (仅 $l=0$ 上移)
$$
\Delta E_D=
\begin{cases}
-E_n\dfrac{\alpha^2Z^2}{n^2}\,n,&l=0\\
0,&l\ne 0
\end{cases}
$$
3. 总修正 $\Delta E_{nj}=\Delta E_T+\Delta E_D+\Delta E_{LS}$.[^13]
$$
\begin{aligned}
\Delta E_{nj}
&=-E_n\dfrac{\alpha^2Z^2}{n^2}\left(\dfrac34-\dfrac n{j+\frac12}\right)\\
&=\dfrac{m_ec^2\alpha^4Z^4}{2n^4}\left(\dfrac34-\dfrac n{j+\frac12}\right)
\end{aligned}
$$
4. 双重态间隔 (固定 $n,l$, $l\ne0$) $\Delta E_{\mathrm{split}}\propto Z^4$
$$
\Delta E_{\mathrm{split}}=\dfrac{Z^4\alpha^4m_ec^2}{2n^3}\dfrac{1}{l(l+1)}
$$

### 4.3 Zeeman 效应
1. 反常 Zeeman 效应 (弱场)
	1. 能级移动 $\Delta E=g_J\mu_BBM_J$, 共 $2J+1$ 个磁子能级.
	2. Lande 因子 ($J\ne0$)
$$
g_J=1+\dfrac{J(J+1)+S(S+1)-L(L+1)}{2J(J+1)}
$$
2. 特例 $L=0$, $J\ne0$ 时 $g_J=2$.
3. Paschen - Back 效应 (强场, 轨道与自旋解耦) $\Delta E=\mu_BB(m_l+2m_s)$.
### 4.4 Lamb 移位
![氢原子第二能级的精细结构与 Lamb 移位](/Notes/atomic-physics/氢原子能级.svg)

1. $2S_{1/2}$ 与 $2P_{1/2}$ 在精细结构下简并, Lamb 移位使前者更高.
2. 移位量级 $\Delta E_{\mathrm{Lamb}}\propto\dfrac{Z^4}{n^3}$. 同一 $n$ 下, $S_{1/2}$ 态的移位远大于 $j>\dfrac12$ 的态.
3. 电子自旋因子 $g_s=2(1+a_e)$, 反常磁矩系数 $a_e$.[^14]

---
## 5 碱金属与多电子原子
### 5.1 碱金属
1. 能级 $E_n=-\dfrac12\mu c^2\alpha^2\dfrac{(Z^\ast)^2}{n^2}$, 有效核电荷数 $Z^\ast$.
2. 精细结构分裂能 (有效主量子数 $n^\ast$, 有效核电荷数 $Z_{\mathrm{fs}}$)
$$
\delta E_{LS}\simeq\dfrac{\mu c^2\alpha^4Z_{\mathrm{fs}}^4}{2(n^\ast)^3}\dfrac1{l(l+1)}
$$
3. 能量与波数的换算 $1\,\mathrm{eV}\ \longleftrightarrow\ 8065.5\,\mathrm{cm^{-1}}$.
### 5.2 He 原子的能级
1. 正氦 (三重态, $S=1$) $\Delta E=K-J$. 自旋可平行, 电子较远, 排斥较弱.[^15]
2. 仲氦 (单重态, $S=0$) $\Delta E=K+J$. 自旋反平行, 电子靠近的概率较大, 排斥较强.
3. 直接积分 $K$ 与交换积分 $J$ (电子轨道 $a,b$, 电子间距 $r_{12}$)
$$
K=\dfrac{e^2}{4\pi\varepsilon_0}\left\langle ab\left|\dfrac1{r_{12}}\right|ab\right\rangle,\qquad
J=\dfrac{e^2}{4\pi\varepsilon_0}\left\langle ab\left|\dfrac1{r_{12}}\right|ba\right\rangle
$$
4. 屏蔽分裂 $\Delta E_1$, 交换分裂 $\Delta E_2=E_{\text{单}}-E_{\text{三}}=2J$ (同一组态).[^16]
![氦原子的单重态与三重态](/Notes/atomic-physics/氦原子能级.svg)

### 5.3 $LS$ 耦合与 $jj$ 耦合
使用 $\oplus$ 表示角动量相加.
1. $LS$ 耦合 (例 $2p3p$)
	1. 轨道 $L=l_1\oplus l_2$, $l_1=l_2=1$, $L=2,1,0$.
	2. 自旋 $S=s_1\oplus s_2$, $s_1=s_2=\dfrac12$, $S=0,1$.
	3. 总角动量 $J=L\oplus S$.
2. $jj$ 耦合
	1. 单电子 $j_i=l_i\oplus s_i$.
	2. 总角动量 $J=j_1\oplus j_2$.
	3. 对 $2p3p$, 依次记 $2p,3p$ 电子的总角动量量子数为 $j_1,j_2$. $(j_1,j_2)$ 可取 $(\tfrac12,\tfrac12)$, $(\tfrac12,\tfrac32)$, $(\tfrac32,\tfrac12)$, $(\tfrac32,\tfrac32)$. 能级次序不能仅由 $(j_1,j_2)$ 和 $J$ 的大小确定.
3. 两个等效电子 (如 $2p^2$) 要求 $L+S$ 为偶数.[^17]
### 5.4 间隔定则与 Hund 定则
1. Lande 间隔定则. 同一谱项内 $|E_J-E_{J-1}|\propto J$.
2. Hund 定则 (基态, 依次选取)
	1. $S$ 最大.
	2. 固定 $S$, 取最大 $L$.
	3. 未半满取最小 $J$, 过半满取最大 $J$.
3. 空穴原理. $p^4$ 与 $p^2$ 的谱项相同.
4. $3p4d$ 组态的能级分裂 ($S\to L\to J$).
![3p4d 组态的谱项与能级](/Notes/atomic-physics/组态与谱项.svg)

### 5.5 电偶极跃迁选择定则
只讨论原子的电偶极 ($\mathrm{E1}$) 跃迁, 忽略超精细结构.
#### 严格成立
1. $\Delta J=0,\pm1$, 但 $J=0\longleftrightarrow J'=0$ 禁戒.
2. $\Delta M_J=0,\pm1$. 若 $\Delta J=0$, 则 $M_J=0\longleftrightarrow M'_J=0$ 禁戒.
3. 宇称改变 $P'=-P$, 即 $\sum_i l_i$ 的奇偶性改变 (Laporte 定则).
#### 可忽略组态混合
4. 只有一个电子改变轨道, 该电子满足 $\Delta l=\pm1$, $\Delta n$ 任意.
#### 纯 $LS$ 耦合
5. 总自旋 $\Delta S=0$, 即多重度 $2S+1$ 不变.
6. 总轨道角动量 $\Delta L=0,\pm1$, 但 $L=0\longleftrightarrow L'=0$ 禁戒.

**区分 $l$ 与 $L$**. 例如 $2s2p\,{}^3P\longleftrightarrow 2p^2\,{}^3P$, 跃迁电子从 $s$ 轨道变到 $p$ 轨道或反之, 故 $|\Delta l|=1$. 两个谱项都是 $P$ 项, 故 $L=L'=1$, $\Delta L=0$.

---
## 6 X 射线
### 6.1 轫致辐射
1. 截止波长 $\lambda_{\min}=\dfrac{hc}{eU}$, 即 $\lambda_{\min}(\mathrm{nm})=\dfrac{1.24}{U(\mathrm{kV})}$.
2. 连续谱
	1. 管电压增大, 强度增大, $\lambda_{\min}$ 减小.
	2. 管电流或靶原子序数增大, 强度增大, $\lambda_{\min}$ 不变.
![管电压、管电流和靶材料对连续谱的影响](/Notes/atomic-physics/轫致辐射.svg)

### 6.2 靶材料的特征谱
1. Moseley 定律
$$
\widetilde\nu=R(Z-b)^2\left(\dfrac1{n_1^2}-\dfrac1{n_2^2}\right)
$$
2. 屏蔽常数 $b(K_\alpha)\simeq1$, $b(L_\alpha)\simeq7.4$.[^18]

---
## 7 双原子分子与 Raman 散射
### 7.1 分子的转动
1. 原子质量 $m_1,m_2$, 平衡核间距 $r_0$.
2. 约化质量 $\mu=\dfrac{m_1m_2}{m_1+m_2}$, 转动惯量 $I=\mu r_0^2$.
3. 转动常数
	1. 用波数表示 $B=\dfrac{h}{8\pi^2Ic}$.
	2. 用能量表示 $B_E=hcB$.
4. 刚性转子能级 $E_J=hcBJ(J+1)$, $J=0,1,2,\ldots$
5. 纯转动吸收谱
	1. 谱线波数 $\widetilde\nu_{J\to J+1}=\dfrac{E_{J+1}-E_J}{hc}=2B(J+1)$.
	2. 首线波数 $\widetilde\nu_{0\to1}=2B$, 相邻线间隔 $\Delta\widetilde\nu=2B$.
	3. 核间距的测定 $\Delta\widetilde\nu\to B\to I\to r_0$.
6. 转动能级布居数
$$
N_J\propto\underbrace{(2J+1)}_{\text{简并度}}
\underbrace{\exp\left[-\dfrac{hcBJ(J+1)}{k_BT}\right]}_{\text{Boltzmann 因子}}
$$
随 $J$ 增大, 简并度增大, Boltzmann 因子减小. 布居最多的能级未必是 $J=0$.

### 7.2 分子的振动
1. 振动频率 $\nu_0=\dfrac1{2\pi}\sqrt{\dfrac{k}{\mu}}$, 波数 $\widetilde\nu_0=\dfrac{\nu_0}{c}$.
2. 力常数
	1. 用频率表示 $k=4\pi^2\mu\nu_0^2$.
	2. 用波数表示 $k=4\pi^2\mu c^2\widetilde\nu_0^2$.
3. 谐振子能级 $E_v=\left(v+\dfrac12\right)h\nu_0$, 振动量子数 $v=0,1,2,\ldots$
4. 结合能为分子解离成两个原子所需的能量. 电子亲和能为原子结合一个电子释放的能量.
### 7.3 Raman 散射
入射光频率 $\nu_i$, 分子能级差 $\Delta E=h\nu_m>0$.[^19]
1. Stokes 线 $\nu_{\mathrm S}=\nu_i-\nu_m$ (分子吸能, 波长变长).
2. 反 Stokes 线 $\nu_{\mathrm{AS}}=\nu_i+\nu_m$ (分子放能, 波长变短).
3. 纯转动 Raman 谱 (刚性转子, 分子极化率具有各向异性)
	1. Stokes 线对应 $\Delta J=+2$, 反 Stokes 线对应 $\Delta J=-2$. $\Delta J=0$ 对应无频移的 Rayleigh 线.
	2. 以 $J$ 表示两个转动能级中较小的转动量子数, 则 $J\longleftrightarrow J+2$ 对应的波数位移大小为
$$
\dfrac{E_{J+2}-E_J}{hc}=B[(J+2)(J+3)-J(J+1)]=(4J+6)B
$$
	3. 各 $J$ 均可取时, 两侧谱线距 Rayleigh 线的波数差依次为 $6B,10B,14B,\ldots$
	4. **首线距中心** $6B$ ($0\longleftrightarrow 2$), **同侧相邻线间隔** $4B$, **两侧首线间隔** $12B$.
4. 振动 Raman 线强度比 (热平衡)
$$
\dfrac{I_{\mathrm{AS}}}{I_{\mathrm S}}\simeq
\left(\dfrac{\nu_i+\nu_m}{\nu_i-\nu_m}\right)^4
\exp\left(-\dfrac{\Delta E}{k_BT}\right)
$$
5. 温度越高, 激发态布居越多, 反 Stokes 线相对越强.

---
## 8 $g$ 因子与能级修正
### 8.1 单个价电子的 $g$ 因子
1. 取 $s=\dfrac12$, $g_s=2$. $S$ 态 $j=\dfrac12$, $g_j=2$.
2. $P,D,F$ 态 (同一 $l$ 下, 大 $j$ 取正号, 小 $j$ 取负号)
$$
g_j=\begin{cases}1+\dfrac{1}{2l+1},&j=l+\dfrac12\\[4pt]1-\dfrac{1}{2l+1},&j=l-\dfrac12\end{cases}
$$
3. 举例
	1. $F_{7/2}=F_{3+1/2}$ 取正号, $g_{7/2}=\frac87$.
	2. $F_{5/2}=F_{3-1/2}$ 取负号, $g_{5/2}=\frac67$.

### 8.2 氢原子的精细结构与超精细结构

| 修正      | 主要原因                     | 量级                           | 能级分裂                                                  |
| ------- | ------------------------ | ---------------------------- | ----------------------------------------------------- |
| 精细结构    | 相对论动能修正、自旋轨道耦合与 Darwin 项 | $\alpha^2 E$                 | $2P_{3/2}$ 与 $2P_{1/2}$ 分, $2S_{1/2}$ 与 $2P_{1/2}$ 简并 |
| Lamb 移位 | 电子自能与真空极化                | $\alpha^3 E$                 | $2S_{1/2}$ 高于 $2P_{1/2}$, 对应频率约 $1057\,\mathrm{MHz}$  |
| 超精细结构   | 核磁矩与电子在核处产生的磁场相互作用       | $\dfrac{m_e}{m_p}\alpha^2 E$ | 基态 $1S_{1/2}$ 分成 $F=1$ 和 $F=0$ 两级                     |

1. 超精细结构 $\boldsymbol F=\boldsymbol J+\boldsymbol I$.
2. 氢原子基态 $I=J=\dfrac12$, 其中 $F=1\to0$ 对应著名的 $21\,\mathrm{cm}$ 谱线.[^20]

### 8.3 碱金属
1. 量子数亏损 $\delta_l=n-n^\ast$. 价电子贯穿越深, 屏蔽越弱, 束缚越强.
2. 同一 $n$ 下通常有 $\delta_s>\delta_p>\delta_d>\delta_f\simeq0$. 亏损越大, 能级越低.
### 8.4 多电子原子
1. 电子组态. $2p3p$ 为非等效电子, $2p^2$ 为等效电子, 均有 $l_1=l_2=1$.
2. $LS$ 耦合. 谱项 $\;{}^{2S+1}L$, 能级 $\;{}^{2S+1}L_J$.
3. $p^2$ 与 $p^4$ 的谱项相同 ($L+S$ 为偶数), 对应能级 $\;{}^1S_0$, $\;{}^1D_2$, $\;{}^3P_{0,1,2}$.
4. 基态 ($S=L=1$)
	1. $p^2$ 未半满, 取 $J=0$, 基态 $\;{}^3P_0$.
	2. $p^4$ 过半满, 取 $J=2$, 基态 $\;{}^3P_2$.

---
![附图](/Notes/atomic-physics/9d5f59d5f0d84dfa9d2b66f1e259a2e9_720.png)
脚注大部分都是 GPT 生成的补充内容, 可以在被背公式折磨的间隙看一看.

---
（完）

[^1]: 把电子质量换成质子质量, 就得到了核磁子 $\mu_N=\dfrac{e\hbar}{2m_p}\simeq\dfrac{\mu_B}{1836}$. 这也是氢原子超精细分裂远小于精细分裂的原因之一.
[^2]: 有趣的是, 经典电子半径 $r_e=\dfrac{e^2}{4\pi\varepsilon_0m_ec^2}$, 约化 Compton 波长 $\bar\lambda_c=\dfrac{\lambda_c}{2\pi}$ 和 Bohr 半径 $a_0$ 恰好成等比数列, 公比为 $1/\alpha$.
[^3]: 这个简化因子的记号不存在于任何教科书中, 仅仅是我为了方便而记的.
[^4]: 理论力学里有 $\dfrac{\mathrm d\sigma}{\mathrm d\Omega}=\dfrac{b}{\sin\theta}\left|\dfrac{\mathrm db}{\mathrm d\theta}\right|$. 把上面的 $b(\theta)$ 代进去, 微分截面就不用再记一次了.
[^5]: $h\nu\ll k_BT$ 时得到 Rayleigh - Jeans 公式 $u_\nu\simeq\dfrac{8\pi\nu^2}{c^3}k_BT$, $h\nu\gg k_BT$ 时得到 Wien 公式 $u_\nu\simeq\dfrac{8\pi h\nu^3}{c^3}e^{-\beta h\nu}$.
[^6]: 把 $\nu$ 换成 $c/\lambda$ 时别忘了 Jacobian, $u_\lambda=u_\nu\left|\dfrac{\mathrm d\nu}{\mathrm d\lambda}\right|$. 特别地, 分别对 $u_\nu$ 和 $u_\lambda$ 求极大值得到的 $\nu_m$ 和 $\lambda_m$ 满足 $\lambda_m\nu_m\ne c$.
[^7]: 其中 $\sigma=\dfrac{2\pi^5 k_B^4}{15c^2h^3}=5.670\times 10^{-8}\,\mathrm{W\cdot m^{-2}\cdot K^{-4}}$.
[^8]: 把氢原子中的质子换成正电子, 就得到了电子偶素 (Positronium). 此时 $\mu=m_e/2$, 基态能量约为 $-6.8\,\mathrm{eV}$, 相对运动的 Bohr 半径为 $2a_0$.
[^9]: $l=0,1,2,3$ 对应的 $s,p,d,f$ 分别取自 sharp (锐线系), principal (主线系), diffuse (漫线系), fundamental (基线系). 再往后就开始按字母表排了, $g,h,i,\ldots$
[^10]: 可以和光学里的 Fresnel 公式对比一下. 对于两种透明、非磁性介质, 正入射时 $R=\left(\dfrac{n_1-n_2}{n_1+n_2}\right)^2$, 形式完全一样.
[^11]: 为什么图中恰好分成两束? Stern - Gerlach 实验用的是银原子, 基态的满壳层不贡献总角动量, 只剩一个 $5s$ 电子, $J=\dfrac12$, $M_J=\pm\dfrac12$ (忽略核自旋).
[^12]: 这里用 Maxwell 速率分布的最概然速率 $v_p=\sqrt{2k_BT/m}$ 估算束速, 因而 $\dfrac12mv_p^2=k_BT$. 注意和气体分子的平均平动动能 $\dfrac32k_BT$ 区分.
[^13]: 有趣的是, 三项修正分别都与 $l$ 有关, 加起来之后 $l$ 却恰好消失了. 把 Coulomb 势下 Dirac 方程的能级展开到 $(Z\alpha)^4$ 阶也能得到这个结果.
[^14]: Dirac 方程给出 $g_s=2$. 在 QED 里算一圈顶角修正, 就得到著名的 Schwinger 项 $a_e=\dfrac{\alpha}{2\pi}+\mathcal O(\alpha^2)$.
[^15]: 三重态的两个电子沿同一方向测得的自旋投影也可以相反. 例如 $\dfrac{1}{\sqrt2}(\lvert\uparrow\downarrow\rangle+\lvert\downarrow\uparrow\rangle)$ 就是 $S=1,M_S=0$ 的态.
[^16]: 这里的交换能仍然来自 Coulomb 相互作用. 由于总波函数必须反对称, 单重态和三重态的空间波函数分别对称和反对称, 同一个 Coulomb 势取平均就差了 $2J$.
[^17]: 检查谱项有没有漏写的一个好办法是数维数. $p^2$ 组态有 $\binom{6}{2}=15$ 个微观状态, 而 ${}^1S$, ${}^1D$, ${}^3P$ 的简并度之和恰好是 $1+5+9=15$.
[^18]: $K,L,M,\ldots$ 指被填补的空穴所在的壳层. 例如 $K_\alpha$ 对应 $L\to K$, $K_\beta$ 的主线对应 $M\to K$, $L_\alpha$ 对应 $M\to L$.
[^19]: 红外吸收看分子电偶极矩的变化, Raman 散射看极化率的变化. 例如 $\mathrm H_2$, $\mathrm N_2$ 等同核双原子分子没有永久电偶极矩, 看不到电偶极纯转动吸收谱, 却可以看到转动 Raman 谱.
[^20]: 这是一条磁偶极跃迁谱线, 跃迁前后电子都在 $1s$ 轨道上. 天文学上可以用它来研究星际中性氢的分布.
