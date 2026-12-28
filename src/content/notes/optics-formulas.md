---
order: 8
title: "理论控也能记住的光学公式"
folder: "光学"
tags: []
created: "2025-11-22"
updated: "2026-07-21"
pdf: "files/理论控也能记住的光学公式 v1.3.pdf"
summary: "从光线成像到干涉、衍射和偏振，按几何光学与波动光学的脉络整理常用公式。"
---
> **“I want to emphasize that light comes in this form—particles. It is very important to know that light behaves like particles, especially for those of you who have gone to [school](https://jw.ustc.edu.cn/), where you were probably told something about light behaving like waves. I’m telling you the way it *does* behave—like particles.”**
> — R. P. Feynman, *QED: The Strange Theory of Light and Matter* (1985)

$$
\begin{gather} 
\textbf{因 果 交 流 电 灯}\\
\because \quad \therefore \quad \sim \quad \otimes
\end{gather}
$$
本笔记中大部分公式来源于 syw 的光学笔记. 后续可能的更新以及其他笔记会放在我的个人网站 https://sulcop5.github.io/ 上, 欢迎各位同学阅读.

---
## 1 几何光学
### 1.1 基本原理
1. 折射定律: $n_{1}\sin i_{1}=n_{2}\sin i_{2}$.
2. 棱镜折射: $n=\dfrac{\sin\frac{\delta+\alpha}{2}}{\sin\frac{\alpha}{2}}$. 其中 $\delta$ 是最小偏转角.
3. 费曼原理: 光程取极值 (一节变分为 $0$).
### 1.2 成像
1. 单球面等效焦距: 物方 $f=\dfrac{n}{n'-n}r$, 像方 $f=\dfrac{n'}{n'-n}r$.
2. 高斯公式: $\dfrac{f'}{s'}+\dfrac{f}{s}=1$.
3. 牛顿公式 (等价高斯): $xx'=ff'$, $x^{(')}=s^{(')}-f^{(')}$.
4. 横向放大率: $V=\dfrac{y'}{y}=-\dfrac{ns'}{n's}$, 负号表示倒立的像.
5. Helmholtz 不变量:
$$
H=ynu=y'n'u'=y''n''u''=\cdots
$$
6. 磨镜者公式 (空气中):
$$
f=f'=\dfrac{1}{(n_{L}-1)(\frac{1}{r_{1}}-\frac{1}{r_{2}})},\quad\Phi=(n_{L}-1)(\dfrac{1}{r_{1}}-\dfrac{1}{r_{2}})
$$
7. 单球面折射: $\dfrac{n}{s}+\dfrac{n'}{s'}=\dfrac{{n-n'}}{r}$.
8. 单球面反射: 可以认为是折射率为 $-1$ 的折射. $\dfrac{1}{s'}+\dfrac{1}{s}=-\dfrac{2}{r}$, 焦距 $f=f'=-\dfrac{r}{2}$.
9. 薄透镜光焦度: 定义 $\Phi_{1}=(n_{L}-n_{1})\dfrac{1}{r_{1}}$, $\Phi_{2}=(n_{2}-n_{L})\dfrac{1}{r_{2}}$, 则有 $\Phi=\Phi_{1}+\Phi_{2}$, 且 $f_{i}=\dfrac{n_{i}}{\Phi}$.
10. 厚透镜光焦度: $\Phi=\Phi_{1}+\Phi_{2}-\dfrac{d}{n_{L}}\Phi_{1}\Phi_{2}$.
11. 主面: $h=-\dfrac{(n_L-1)}{n_L} \dfrac{f_{i}}{r_{i}}d$.
12. 密接透镜组: $P=P_{1}+P_{2}$. $P$ 称为焦度, 也即焦距的倒数.
### 1.3 光学仪器
1. 眼睛:
	1. 明视距离 $S_{0}=25 \,\mathrm{cm}$;
	2. 最小分辨角 $\delta \theta_{e}=1'=2.91\times 10^{-4}\,\mathrm{rad}$.
	3. 最小分辨距离: $d_{\mathrm{eye}}\approx 72.6\,\mathrm{\mu m}$
2. 放大镜: 视角放大率 $M=\dfrac{S_{0}}{f}$.
3. 望远镜: 视角放大率 $M=-\dfrac{f_{0}}{f_{E}}$.
4. 显微镜: 视角放大率 $M=-\dfrac{S_{0}\Delta}{f_{0}f_{E}}$.
其中 $f_{0}$, $f_{E}$ 分别为物镜焦距和目镜焦距. $\Delta$ 为光学筒长, 指物镜后焦平面到目镜前焦平面的距离.

---
## 2 波动光学
### 2.1 波的表达
1. 平面波: $\tilde{U}(P)=A\exp[i(\boldsymbol{k}\cdot \boldsymbol{r}+\varphi_{0})]$.
2. 球面波: $\tilde{U}(P)=\dfrac{a}{r}\exp[i(kr+\varphi_{0})]$.
3. 傍轴条件下, 场点接受到的球面波:
$$
\widetilde{U}(x', y') \approx \dfrac{a}{z}\exp\left[ik\left(z + \dfrac{x'^2 + y'^2}{2z}\right)\right]
$$

### 2.2 干涉原理
1. 强度: $I(P)=I_{1}(P)+I_{2}(P)+2\sqrt{I_{1}I_{2}}\cos \delta$.
2. 衬比度: $\gamma=\dfrac{I_{M}-I_{m}}{I_{M}+I_{m}}$.
3. 双缝干涉: $\Delta x'=\dfrac{\lambda D}{d}$.
4. 平行光干涉: $\Delta x=\dfrac{\lambda}{|c_{i1}-c_{i2}|}$. 其中 $c_{i1}$ 是指第一束光在 $e_{i}$ 方向 (例如 $\hat{\boldsymbol{x}}$) 的方向余弦.
5. 菲涅尔透镜:
	1. 焦距: $f=\dfrac{\rho_{1}^2}{\lambda}=\dfrac{\rho_{k}^{2}}{k\lambda}$.
	2. 高斯公式 (仮): $\dfrac{1}{R}+\dfrac{1}{b}=\dfrac{1}{f}=\dfrac{k\lambda}{\rho ^{2}}$. 其中 $R$, $b$, $\rho$ 分别指物距, 像距和孔径.
6. 楔形干涉: 只需记住相邻条纹之间走过 $\lambda$.
7. 薄膜干涉: $\Delta L=2nh\cos i+\delta$, 其中 $i$ 是介质中的折射角.
	1. $\delta$ 用于描述半波损 (疏→密; 反射) 带来的相位差, 通常是 $\dfrac{\lambda}{2}$.
	2. 注意 $\cos i$ 是乘不是除. 原因我也不知道.
8. 牛顿环: $h\approx \dfrac{r^{2}}{2R}$, 这是因为 $h=R^{2}-\sqrt{R^2-r^{2}}$ 的泰勒展开. 中心由于半波损为暗环[^1], 相邻环之间光程差改变 $2n\Delta h=\lambda$, 由此自己计算别的公式.
### 2.3 干涉仪器
1. 等倾干涉和等厚干涉: 前者的光程差只依赖于角度 $\theta$, 后者只依赖于厚度 $h(x,y)$.
2. 迈克尔逊干涉仪: 只需记住相邻吞吐条纹之间改变 $\lambda$.
	1. 等厚干涉: $\Delta=2d\cos \theta$.
	2. 量程: $2d\leq L_{c}=\dfrac{\lambda ^{2}}{\Delta \lambda}$.
3. 多光束干涉:
	1. 透射光强: $I_{T}=\dfrac{I_{0}}{1+\frac{4R\sin ^{2}(\delta/2)}{(1-R)^{2}}}=\dfrac{I_{0}}{1+F\sin ^{2}(\delta/2)}$. 其中 $R=r^{2}$ 为光强反射率, $\delta$ 为相位差.
	2. 反射光强: $I_{0}-I_{T}$.
	3. 光程差: $\delta=\dfrac{2\pi}{\lambda}\cdot \Delta_{\mathrm{optical}} =\dfrac{4\pi nh\cos i}{\lambda}$.
4. F-P 干涉仪:
	1. 色分辨本领: $\dfrac{\lambda}{\delta \lambda}=\pi k\dfrac{\sqrt{R}}{1-R}=\mathcal{F}k$. 两个巨大的东西相乘.
	2. 精细度[^2]: $\mathcal{F}=\pi\dfrac{\sqrt{R}}{1-R}$. 记住 $R$ 大 $\mathcal{F}$ 巨大就行.
	3. 单模线宽: $\Delta \lambda_{k}=\dfrac{\lambda}{\pi k}\dfrac{1-R}{\sqrt{R}}$. 实际上就是 $\delta \lambda$.
	4. 频率差: $\Delta\nu=\nu_{0}\cdot \dfrac {{\delta\nu}} {\nu_{0}}=\dfrac{c}{\lambda}\cdot\dfrac{\Delta \lambda}{\lambda}$.
	5. 模式频率: $\nu_{k}=k \dfrac{c}{2nd}$.
	6. $\theta_{k}$ 处角宽度: $\Delta \theta_{\mathrm{FWHM}}=\dfrac{\lambda}{2nd\sin \theta_{k}\mathcal{F}}=\dfrac{1}{k\sin \theta_{k}\mathcal{F}}$.[^3]
	7. 条纹对比度: $\mathcal{V}=\dfrac{I_{\mathrm{max}}-I_{\mathrm{min}}}{I_{\mathrm{max}}+I_{\mathrm{min}}}=\dfrac{2R}{1+R^{2}}$.
5. 时空相干性: $L_{c}\sim\dfrac{\lambda^{2}}{\Delta \lambda}=c\tau$. 其中 $L_{c}$ 为相干长度. 根据不确定性 $\tau \approx \dfrac{1}{\Delta \nu}$.
### 2.4 衍射
1. 圆孔衍射:
	- 第一菲涅尔区, 即主焦距: $f=\dfrac{a^2}{\lambda}$;
	- 次焦距 (极亮) $f_{k}=\dfrac{f}{2k+1}$, 极暗 $b=\dfrac{f}{2k}$.
	- 菲涅耳数: $N_{F}=\dfrac{a^{2}}{\lambda z}$, $I=I_{0}\sin^{2}\left(\dfrac{\pi N_{F}}{2}\right)$. 可以推导出上面两个公式.
2. 菲涅尔透镜: 画圈圈.
3. 菲涅尔波带片: $r\approx \sqrt{n \lambda f}$.
4. 单缝衍射: $I_{\theta}=I_{0}\left(\dfrac{\sin\alpha}{\alpha}\right)^{2}$. 其中 $\alpha=\dfrac{\pi a\sin \theta}{\lambda}$.
5. 单缝衍射的半角宽度: $\theta_{1/2}=\arcsin\dfrac{\lambda}{a}\approx \dfrac{\lambda}{a}$.[^4]
6. 矩孔衍射: $I\left(\theta_{1},\theta_{2}\right)=I_{0}\left(\dfrac{\sin\alpha_{1}}{\alpha_{1}}\right)^{2}\left(\dfrac{\sin\alpha_{2}}{\alpha_{2}}\right)^{2}$.
7. 多缝衍射:
	1. 光强公式 $I_\theta = I_0 \left(\dfrac{\sin\beta}{\beta} \right)^2 \left( \dfrac{\sin N\alpha}{\sin \alpha} \right)^2$;
	2. 其中 $\alpha=\dfrac{\pi d\sin \theta}{\lambda}$, 影响多缝衍射; $\beta=\dfrac{\pi a\sin \theta}{\lambda}$, 影响单缝衍射;
	3. $a$ 为缝宽, $d$ 为光栅常数;
	4. 缺级 $k=\dfrac{d}{a}\mathbb{Z}$.
### 2.5 光学仪器 (续)
1. 艾里斑角半径 (中心到第一暗环): $\Delta \theta=1.22 \dfrac{\lambda}{D}$.
2. 数值孔径: $\mathrm{N.A.}=n\sin \theta_{\mathrm{max}}$.
3. 瑞利判据: $d=0.61 \dfrac{\lambda}{\text{N.A.}}$.
4. 阿贝成像极限: $f_{\mathrm{Max}}=\dfrac{2\,\text{N.A.}}{\lambda}=\dfrac{1}{d_{\mathrm{Abbe}}}$.
5. 有效放大率: $M_{\mathrm{total}}\geq \dfrac{d_{\mathrm{eye}}}{d}$, 经验范围在 $500$ (分辨极限) 到 $1000$ (空采样) 倍数值孔径之间.[^5]
6. 物方焦深: $\delta_{z}\approx \dfrac{\lambda}{(\mathrm{N.A. })^{2}}$, 表明系统对于轴向位置误差的容忍度. 在此范围内模糊不超过艾里斑.
### 2.6 光栅
1. 相邻缝相位差: $\delta=\dfrac{2\pi d}{\lambda}\sin \theta$.
2. 光栅方程: $k\lambda=d(\sin\theta_{i}+\sin{\theta_{k}})$, 其中 $\theta_{i}$ 是入射角, $\theta_k$ 是第 $k$ 级衍射角.
3. 光瞳函数:
	1. 黑白光栅: 只在 $\left[-a,a \right]$ 内为常数.
	2. 正弦光栅: $\tilde{U}_{0}(x)\propto 1+\cos \dfrac{2\pi x}{d}$. 其中 $-\dfrac{d}{2}\leq x\leq\dfrac{d}{2}$.
4. 单元衍射因子:
	1. 黑白光栅: $\tilde{u}(\theta)\propto \dfrac{{\sin \alpha}}{\alpha}$. 其中 $\alpha=\dfrac{\pi a\sin \theta}{\lambda}$.
	2. 正弦光栅: $\tilde{u}(\theta)\propto \dfrac{{\sin \beta}}{\beta}+\dfrac{1}{2} \dfrac{{\sin (\beta-\pi)}}{\beta-\pi}+\dfrac{1}{2} \dfrac{{\sin (\beta+\pi)}}{\beta+\pi}$.
5. $N$ 元衍射因子:
	1. $N$ 个连续缝: ${N}(\theta)=\dfrac{\sin{N\beta}}{\sin \beta}$.
	2. 离散的缝: 绘制矢量图, 然后用勾股定理. 注意严格以 $d$ 为单位, 每个单位一画, 每增加一个 $d$ 增加 $2\beta$ 的角度.
6. 色散本领:
	1. 角色散本领 $\dfrac{\delta \theta}{\delta \lambda}$: $D_{\theta}=\dfrac{k}{d\cdot \cos \theta_{k}}$.[^6]
	2. 线色散本领 $\dfrac{\delta l}{\delta \lambda}$: $D_{l}={D_{\theta}f}$.
	3. 光程差: $\Delta L=d\sin \theta=k\lambda$. (对于一般光栅而言)
7. 半角宽度: $\delta \theta=\dfrac{\lambda}{Nd\cos \theta}$.
8. 最小波长差: $\delta \lambda=\dfrac{\lambda}{kN}$.
9. 色分辨本领: $R\equiv \dfrac{\lambda}{\delta \lambda}=kN$. 可以认为这里的 $N$ 就是 F-P 干涉仪中的精细度 $F$.
10. 闪耀光栅:
	1. 垂直于刻槽面入射 ($\theta_{i}=\theta_{b}$) 光程差: $\Delta L=2d\sin \theta_{b}$.
	2. 垂直于光栅平面入射 ($\theta_{i}=0$) 光程差: $\Delta L=d\sin (2\theta_{b})$.
	3. 一般情况: $\Delta L=d\left[\sin \theta_{i}+\sin(2\theta_{b}-\theta_{i})\right]$.
	4. 半角宽度: $\Delta \theta_{j}=\dfrac{\lambda}{Nd\cos \theta_{j}}$.
	5. $1$ 级闪耀波长: $\lambda_{1b}=\Delta L$.

---
## 3 光的偏振
### 3.1 基本概念
1. s 光与入射反射平面垂直, 画作 × 或 ⊙; p 光与入射反射平面平行, 画作 ↑ 或 ↓.
2. 振幅反射率和光强反射率:
$$
\begin{cases}
r_{s}=-\dfrac{\sin(i_{1}-i_{2})}{\sin(i_{1}+i_{2})} \\
r_{p}=-\dfrac{\tan(i_{1}-i_{2})}{\tan(i_{1}+i_{2})} \\
\end{cases}
$$
	以及:
$$
\begin{cases}
\mathscr{R}_{s}=r_{s}^{2} \\
\mathscr{R}_{p}=r_{p}^{2}
\end{cases}
$$
	对于折射:
$$
\begin{cases} 
|r|^{2}+\dfrac{n_{2}}{n_{1}}|t|^{2}=1 \\
\mathscr{T}^{2}+\mathscr{R}^{2}=1
\end{cases}
$$
3. 单次垂直反射: $r_{p}=-r_{s}=\dfrac{{n_{2}-n_{1}}}{n_{2}+n_{1}}$, $t_{p}=t_{s}=\dfrac{2n_{1}}{n_{1}+n_{2}}$.
4. 射振幅: $A=r_{A}A_{0}=\dfrac{{n'-n}}{n'+n}A_{0}$.
5. Stokes 倒逆关系, 对于 s 和 p 分量分别适用:[^7]
$$
\begin{cases}
r^{2}+tt'=1 \\
r'+r=0
\end{cases}
$$
6. 布儒斯特角: $i_{B}=i_{1}=\arctan{\dfrac{n_{2}}{n_{1}}}$. 此时 $i_{1}+i_{2}=\dfrac{\pi}{2}$, 即 $r_{p}=0$.
7. 马吕斯定律: $I=I_{0}\cos^{2}\alpha$.
### 3.2 晶体双折射
1. 光轴: 光沿该方向传播时不发生双折射.
2. 主截面: 由光线传播方向 $\hat{\boldsymbol{k}}$ 与晶体光轴 $\hat{\boldsymbol{c}}$ 张成的平面.
3. o 光与 e 光:
    - o 光 (Ordinary Ray): 振动方向与主平面垂直, 即偏振方向和晶体光轴垂直.[^8] 遵循一般折射定律.
    - e 光 (Extraordinary Ray): 振动方向位于主平面内, 即偏振方向和晶体光轴"平行".[^9] 其光速与 o 光不同.
4. 一般情况下的双折射 ($\theta$ 是和光轴的夹角):
$$
\dfrac{{\cot\theta_{\mathrm{o}}}}{n_\mathrm{o}^2}=\frac{\cot\theta_{\mathrm{e}}}{n_\mathrm{e}^2}
$$
5. e 光的折射率:
$$
n(\theta) = \sqrt{\frac{n_\mathrm{o}^2 n_\mathrm{e}^2}{n_\mathrm{e}^2 \sin^2 \theta + n_\mathrm{o}^2 \cos^2 \theta}}
$$
	可以验证在这个式子中, 角度为 $0$ 或者 $\dfrac{\pi}{2}$ 时分别对应 o 光和 e 光.
6. 应力光学定律: $n_o - n_e = KP$. 其中, $K$ 为应力光学常数, $P$ 为作用应力.
7. 克尔效应 (电致双折射): $\Delta n = \lambda_0 K_r E^2$. 其中 $K_r$ 为克尔系数, 半波电压 $V_{\lambda/2} = \dfrac{h}{\sqrt{2lK_r}}$, $l$ 是光程长度.
8. 泡克尔斯效应: $\Delta n=\dfrac{\lambda_{0}}{2n^3}rE$, 其中 $r$ 为泡尔系数.
9. 科顿 - 穆顿效应 (磁致双折射): $\Delta n = \lambda_0 C H^2$. 其中, $C$ 为磁光系数.
10. 晶体旋光: $\theta = \alpha d = \dfrac{\pi}{\lambda}(n_L - n_R) d$. 其中 $\theta$ 为偏振旋转角度, $\alpha$ 为晶体旋光率.
### 3.3 光学器件
1. 棱镜:
	- 罗雄棱镜 ($\angle$ 分光): $\Delta \theta=(\dfrac{n_{e}}{n_{o}}-1)\alpha$
	- 渥拉斯顿棱镜 ($<$ 分光): $\Delta \theta=2(n_{o}-n_{e})\alpha$.
	- 劈尖 ($\wedge$ 形): $\Delta \theta=(n_{o}-n_{e})\alpha$.
2. 波晶片:
	- 相位差: $\delta = \dfrac{2\pi}{\lambda}(n_o - n_e)d$.
	- 1/4 波片: 将线偏振和椭圆偏振互相转化.
	- 半波片: 将偏振方向绕着晶轴旋转 $2\theta$.
3. 显色偏振: $\Delta=\dfrac{2\pi}{\lambda}(n_{o}-n_{e})d$, 则:
	- $P_{1}\perp P_{2}$: $\Delta=2k\pi$ 时消光;
	- $P_{1}\parallel P_{2}$: $\Delta=(2k+1)\pi$ 时消光.
4. 法拉第效应: $\theta=VBl$. $V$ 为韦尔代常数.
5. 尼克尔棱镜: 消去 o 光, 只通 e 光. 和偏振片的区别在于消光比极高以及损伤阈值高.
6. 巴比涅补偿器: $\Delta \varphi=\dfrac{2\pi}{\lambda}\cdot \Delta n\cdot 2k x$, 其中 $k$ 为斜率, 无量纲.
7. 双正交偏振[^10], 中间加光学仪器: 光强 $I\propto \sin ^{2}\dfrac{\Delta \varphi}{2}$.
8. 菲涅耳复合棱镜: 左旋石英和右旋石英三棱镜, 光轴平行依次组合.

---
## 4 光的其他性质
### 4.1 吸收
1. Beer - Lambert 定律:
	- 光的吸收: $I=I_{0}e^{-\alpha_{\mathrm{abs}} t}$;
	- 衰减系数: $I=I_{0}e^{-\alpha_{\mathrm{total}} t}$;
	- 其中 $\alpha_{\mathrm{total}}=\alpha_{\mathrm{abs}}+\alpha_{\mathrm{sca}}$. 前一部分来自于吸收, 后一部分来自于散射.
2. 复折射率: $\tilde{n}=n+i\kappa$. 上方的 $\alpha_{\mathrm{abs}}=\dfrac{4\pi \kappa}{\lambda_{0}}$.
### 4.2 色散
1. 柯西色散公式: $n=A+\dfrac{B}{\lambda^{2}}+\dfrac{C}{\lambda^{4}}$.
2. 色散率: $\dfrac{\mathrm{d}n}{\mathrm{d}\lambda}<0$ 为正常色散, $\dfrac{\mathrm{d}n}{\mathrm{d}\lambda}>0$ 为反常色散.
3. 群速度与相速度
	- 群速度: $v_{g}=\bar{v}+\bar{k} \dfrac{\Delta v}{\Delta k}$[^11], 对于正常色散而言会偏小, 探测器探测到的是群速度;
	- 平均相速度: $\bar{v}$;
	- 通过信号法测定的光速, 都是群速度;
	- 通过折射法测定的光速, 都是相速度.
### 4.3 散射
1. 瑞利散射: $I_{s}(\lambda)\propto\dfrac{f(\lambda)}{\lambda^{4}}$, 微粒尺度 $a< \dfrac{\lambda}{10}$.
	- 正方向, 红色长波透射居多;
	- 可使非偏振光变为部分偏振光;
	- 前后对称.
2. 米氏散射: 微粒尺度 $a>10\lambda$, 反射对波长依赖性弱.
	- 和瑞利散射一样不改变频率;
	- 前向集中.
3. 拉曼散射: 在某些介质中观察到频率改变.
	- 长波方向为斯托克斯线 (红伴线), 表示分子吸收能量;
	- 短波方向反斯托克斯线 (紫伴线), 表示分子释放能量;
	- 斯托克斯线强度大于反斯托克斯线.
### 4.4 光的量子性
1. 基尔霍夫定律: 物体的辐射本领与吸收本领为正比例关系.
2. 普朗克能量子: $\epsilon_{0}=h\nu$.
3. 光电效应: $\dfrac{1}{2}mv_{m}^{2}=eV_{0}=eK(\nu-\nu_{0})=h\nu-A$, 截止频率 $\nu_{0}=\dfrac{A}{h}$.
4. 康普顿散射: 波长变长 $\Delta\lambda=\lambda_{c}(1-\cos \theta)$, 其中 $\lambda_{c}=\dfrac{h}{m_{0}c}\approx 2.426\times 10^{-12}\; \mathrm{m}$ 被称为康普顿波长.[^12]
5. 光的波粒二象性: $E=h\nu$, $p=\dfrac{h\nu}{c}=\dfrac{h}{\lambda}$.
6. 斯特藩 - 玻尔兹曼定律: $R_{T}=\sigma T^{4}$, $R_{T}$ 代表辐射总能量或者曲线面积.
7. 维恩位移定律: $\lambda_{M}T=b$, 其中 $b=0.288\,\mathrm{cm\cdot K}$.[^13]
8. 普朗克公式: $r_{0}(\nu,T)=\dfrac{2\pi h}{c^{2}}\dfrac{\nu^{3}}{e^{\frac{h\nu}{kT}}-1}$. 这里指向上半空间辐射的总能量.
9. 惠勒延迟选择实验: 波粒二象性.
10. 氢原子光谱: $\tilde{\nu}=\dfrac{1}{R}(\dfrac{1}{k^{2}}-\dfrac{1}{n^{2}})$. 从 $1$ 到 $4$ 分别叫莱曼, 巴尔末, 帕邢, 布莱开系.
11. 玻尔模型: 稳定态假设, 跃迁假设, 角动量量子化.
12. 德布罗意波: $\lambda=\dfrac{h}{p}=\dfrac{h}{mv}\sqrt{1- \dfrac{v^{2}}{c^{2}}}$.

---
![[Hikari.jpg]]
（完）

[^1]: 仅当平凸透镜与平板玻璃间为空气层, 且上表面反射有半波损失, 下表面无时成立. 浸入液体中心可能为亮环斑.
[^2]: 注意, $F$ (精密度系数) 和 $\mathcal{F}$ (精密度) 在不同文献中可能指不同的东西. 它们之间的关系是 $\mathcal{F}=\dfrac{\pi}{2}\sqrt{F}$，$F=\dfrac{4R}{(1-R)^{2}}$.
[^3]: 可以对比上方的"色分辨本领", 得到"角分辨本领".
[^4]: 半高全宽 $\Delta \theta_{\mathrm{FWHM}}\approx 0.886 \theta_{1/2}$, 不等于上面这个. 上面的式子一般用于描述中心到第一极小的距离.
[^5]: 对于手机等, $d_{\mathrm{eye}}$ 改为像素大小.
[^6]: 这里以及本小节下面的 $k$ 均指条纹级数.
[^7]: $r$, $r'$ 分别指正向反射率和逆向反射率; $l$, $l'$ 分别指正向折射率和逆向折射率.
[^8]: 确切来说, 是指电位移矢量 $\boldsymbol{D}_{\mathrm{o}}\perp \mathrm{Span}(\hat{\boldsymbol{k}},\hat{\boldsymbol{c}})$
[^9]: 确切来说, 是指电位移矢量 $\boldsymbol{D}_{\mathrm{e}}\in \mathrm{Span}(\hat{\boldsymbol{k}},\hat{\boldsymbol{c}})$.
[^10]: 这里也可以用尼科尔棱镜.
[^11]: $k$ 是波数, 定义为 $k=\dfrac{\omega}{v}$.
[^12]: $m_{0}$ 一般指的是电子静质量, $\theta$ 指的光的偏移角.
[^13]: 有趣的是, 这里的 $\lambda_{M}$ 可以用来定义我们常说的"色温".
