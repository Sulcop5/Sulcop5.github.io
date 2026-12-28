---
order: 4
unfinished: "9 General Relativity"
title: "拝啓、送るよリリィ"
folder: "理论力学"
tags: []
created: "2025-09-22"
updated: "2026-07-15"
pdf: ""
summary: "一份从变分法讲起的经典力学笔记。沿着最小作用量原理，讨论位形空间、对称性与守恒律。"
---
$$\boldsymbol{\because\ \therefore\ \sim\ \otimes}$$
本笔记大部分基于高显《经典力学》, 参考袁业飞老师的课堂笔记和朗道《力学》.
![[拝啓、送るよリリィ.png|500]]

## 1 变分法
### 1.1 分部积分
我们可以暂且简单理解为:
$$
\mathop{}\!\mathrm{\delta}f'=-\frac{\mathop{}\!\mathrm{d}}{\mathop{}\!\mathrm{d}t}\mathop{}\!\mathrm{\delta}f
$$
### 1.2 边界项
对于泛函导数的计算而言, 我们其实可以默认地丢掉边界项 (即 $L$ 可以相差一个全积分). 其实在上面的运算中我们已经使用过这些法则. 在变分中, 两个积分相差一个边界项用符号 $\simeq$`\simeq` 表示. 
$$
L_{1}\simeq L_{2}\Leftrightarrow L_{1}=L_{2}+\frac{\mathop{}\!\mathrm{d}F}{\mathop{}\!\mathrm{d}t} 
$$
同样地, 积分的上下界我们也经常省略.
### 1.3 Euler - Lagrange 方程
基于变分法, 我们就可以推导出, 泛函取极值的必要条件是:
$$
-\frac{\mathop{}\!\mathrm{\delta}S}{\mathop{}\!\mathrm{\delta}f}\equiv \boxed{\frac{\mathop{}\!\mathrm{d}}{\mathop{}\!\mathrm{d}t}\left( \frac{ \partial L }{ \partial f' }  \right)-\frac{ \partial L }{ \partial f }}=0
$$
## 2 位形空间
#### 2.1.1 位形
力学问题研究的是物理系统的位形随时间的演化. 力学的范畴在这一概念下得到了极大的延拓. 它再也不是我们初中和高中所学的"研究物理在三维直角坐标系里运动"这类的问题. "位形"的概念可以是平直坐标系中的坐标, 可以是球坐标系或者柱坐标系中的坐标, 可以是抛物坐标系中的坐标... 上面这些仍是仿射空间. 我们还能继续深入: 其可以包含速度, 包含角速度, 包含任一位置的导数等.
而如何描述位形? 由此我们自然引出了**广义坐标**. 它定义为: 任何一组能够唯一确定某个位形的独立参数. 位形空间的维数即是独立广义坐标的个数.
#### 2.1.2 世界线
位形空间和时间轴合在一起构成更大的空间. 随着时间的演化，位形空间中的点在这个空间中也扫出一个一维流形[^1], 它被称作世界线 (world line).
### 2.2 Laplace 妖; Cauchy - Lipschitz 定理
#### 2.2.1 广义坐标
理论上我们需要了解一个坐标的无穷阶导数, 才能真正地预测一个系统未来的所有发展. 然而, 对于一般的物理系统, 根据现有的物理规律可知, 二阶及以上的导数都完全的由函数在某点的值和其一阶导数决定:
$$
f^{(i)}=F_{i}(\boldsymbol{q},\dot{\boldsymbol{q}}),\quad i=2,3\dots 
$$
从这个意义上来说, 知道了**广义坐标**与**广义速度**, 就可以完全确定一个系统的演化.
#### 2.2.2 Cauchy - Lipschitz 定理
不过这需要以下的条件:
1. "力"由且仅由广义坐标与广义速度决定;
2. 力是连续的;
3. 力是 Lipschitz 的.
若违反了 Lipschitz 条件, 我们可以构造出知名的 Norton's Dome (诺顿穹顶) 反例.
#### 2.2.3 Laplace 's Demon
若有一个智者, 它在宇宙的某一瞬间, 精确地知道宇宙中每一个原子的位置和动量; 它能够在一瞬间之内解出所有的微分方程, 那么:
> *对于这个智者来说, 没有什么是模糊不清的, 未来就像过去一样, 清晰地呈现在它的眼前.
> 
> 過去は未来  未来は今*
### 2.3 相空间
既然知道了某一时刻的广义坐标和广义速度, 就知道了此后系统所有的演化信息, 这称为系统的**状态**.
物理系统所有可能状态的集合, 就被称为"相空间".
$$
\begin{aligned}
&\boldsymbol{D'ou venons-nous?}  & \textbf{我们从哪里来?} & \quad\to \mathbf{q_{0}}\\
&\boldsymbol{Que sommes-nous?}  & \textbf{我们是谁?}\\
&\boldsymbol{Ou allons-nous?}  & \textbf{我们往哪里去?} & \quad\to\mathbf{\dot{q}_{0}}\\
\end{aligned}
$$
相空间是 Hamilton 力学的核心概念. 目前仅需有了解, 等到 Hamilton 力学开始时再来看, 会有新一番感受.
### 2.4 Newton 的破与立
惯性参考系是这样一类参考系, 在其中无法通过任何物理规律与现象, 来区分时空中的绝对时刻, 绝对位置和绝对方向. 昨日 今日 明日, 每日的物理规律时时统一; 上海 纽约 东京, 每地的物理规律处处相同; 朝东 朝南 朝西, 各个方向毫无区别. **Newton 三定律, 只不过是定义了这样的经典时空结构而已.**
#### 2.4.1 牛一
第一定律描述的, 不应是所谓"物体的懒惰", 而是关于参考系的断言. 它指出:
1. 存在惯性参考系;
2. 惯性系的时空具有以下性质:
	1. 时间是均匀的;
	2. 空间是均匀的;
	3. 空间是各向同性的.
#### 2.4.2 牛二
在初高中时, 我们会认为牛一是牛二的一个推广; 我们赞美牛二, 而觉得牛一没什么大不了的. 而现在, 貌似牛二才是大不了的那个?
> 力是什么? 力是质量乘以加速度.
> 为什么有加速度? 因为受力.
> 
> 质量是什么? 是密度与体积的乘积.
> 物质的密度又怎么测量? 只能通过测量密度.

当我们从测量的角度出发时, 我们当然可以说这是一个循环定义. 虽然牛二的确符合 Mach 所批判的一样, 不过它真的一文不值吗? 不. 牛二实际上告诉了我们下面两点极其重要的事情:
1. **宇宙是二阶的.** 瞬间施加的相互作用不会改变位置和速度, 只能改变位置的二阶导数. 这也即下面两点:
	1. 位置和速度关于时间连续.
	2. 我们仅需知道坐标和其一阶导数, 即可知道系统的状态.
2. **什么是惯性质量**. 牛二里的 $m$ 看似不起眼, 实际上却同牛一一样具有许多关键的性质, 如: 标量性, 常数性, 线性性. 这些性质将会在某些理论中被推翻.
牛二可以看作是将相互作用与几何运动联系起来的唯一桥梁.
#### 2.4.3 牛三
牛三则讲述了另一个对称性: **相互作用势能的空间平移对称性**. 若空间是均匀的, 那么势能只能依赖于两个粒子之间的相对距离 $|\vec{r_{1}}-\vec{r_{2}}|$, 而不依赖于它们之间的绝对坐标.
### 2.5 时空观
这里我们仅简述时空观, 具体的时空观念需在下面的章节中展开.
#### 2.5.1 Galileo 时空
Galileo 时空观即所谓的绝对时空观. 其认为时间与空间是完全独立和分离的. 时间是一维的 均匀的 无限的, 与空间和物质运动都没有关系.
可以写成四维形式:
$$
x^\mu\to\tilde{x}^\mu=\Gamma^\mu{}_\nu x^\nu
$$
其矩阵表示如下:
$$
\Gamma^\mu{}_\nu=\begin{pmatrix}1&0&0&0\\v^1&1&0&0\\v^2&0&1&0\\v^3&0&0&1\end{pmatrix}
$$
我们将在之后探讨 Galileo 群的深刻内涵
#### 2.5.2 Minkowski 时空
我们取直角坐标:
$$
\{x^\mu\}=\{x^0,x^1,x^2,x^3\}=\{ct,x,y,z\}
$$
在闵氏时空中, 不变量线元表示为: 
$$
\mathrm{d}s^2=\eta_{\mu\nu}\mathrm{d}x^\mu\mathrm{d}x^\nu
$$
其中 $\eta_{\mu \nu}=\mathrm{diag}(-1,1,1,1)$, 它的符号为 $+2$.
(待拓充)
## 3 最小作用量原理
> 假设有一个叫哈密顿的人，对牛顿力学一无所知.但是哈密顿做了很多次竖直抛小球的实验，并将小球的高度 $z$ 与时间 $t$ 的关系画在一个图上. 哈密顿发现了一个基本事实: 若 $t_{1}$ 时刻从高度 $z=0$ 抛出, 在 $t_2$ 时刻小球到达某个高度, 则小球的运动轨迹是"唯一"确定的. 换句话说, 只要小球是 在 $t_{2}$ 时刻到达某个高度，那么它一定是沿着图中的实线轨迹运动的. 而虚线轨迹, 虽然也满足同样的端点条件, 却从来没被观测到, 即并没有真实发生. 虽然哈密顿还不知道这些真实轨迹是什么曲线, 但是关键在于: 其是唯一的.
> 或许存在一个原理，给每条世界线一个"指标", 就能判断众多的路径中哪一条是被自然所选择的. 我们称其为**作用量**.

### 3.1 作用量
在给定时刻 $t_1$ 和 $t_2$ 的位形 $\{\boldsymbol{q}\left(t_1\right)\}$ 和 $\left\{\boldsymbol{q}\left(t_2\right)\right\}$ 确定，则联结这两个时刻位形之间的每条"可能"的轨迹 $\left\{\boldsymbol{q}\left(t\right)\right\}$ 都对应一个数, 记作 $S$, 称为该系统的作用量. 
$$
\boxed{S\left[\boldsymbol{q}\right]=\int_{t_1}^{t_2}\mathrm{d}tL\left(t,\boldsymbol{q},\dot{\boldsymbol{q}}\right)}
$$
这里的"可能"如何理解?
> *"虽然我们能在空间上表现一个违反物理规律的事态，但是我们不能在空间上表现一个违反几何规律的事态。"               ⸺路德维希 $\cdot$ 维特根斯坦 《逻辑哲学论》 3.0321 节*

作用量必须是不依赖于具体的广义坐标和时间参数选取的, 即作用量必须是广义坐标和时间参数变换下的**标量**.
### 3.2 运动方程
我们对任意广义坐标取变分:
$$
\delta S\simeq-\int_{t_1}^{t_2}\mathrm{d}t\left[\frac{\mathrm{d}}{\mathrm{d}t}\left(\frac{\partial L}{\partial\dot{q}^a}\right)-\frac{\partial L}{\partial q^a}\right]\delta q^a
$$
由于其取极值, 有:
$$
\frac{\mathop{}\!\mathrm{d}}{\mathrm{d}t}\left(\frac{\partial L}{\partial\dot{q}^a}\right)-\frac{\partial L}{\partial q^a}=0
$$
称其为**运动方程**.
### 3.3 广义动量
物理系统某个广义坐标 $q^a$ 对应的广义动量定义为:
$$
p_a:=\frac{\partial L}{\partial\dot{q}^a}\equiv\frac{\partial L}{\partial v^a}
$$
也称为此坐标的共轭动量.
### 3.4 线元
我们考虑闵氏时空中的线元:
$$
\mathrm{d}s^2=\eta_{\mu\nu}\mathrm{d}x^\mu\mathrm{d}x^\nu
$$
自然想到作用量的一种简单写法为:
$$
\begin{aligned}S=-mc\int\mathrm{d}\tau\sqrt{-\eta_{\mu\nu}\frac{\mathrm{d}x^\mu}{\mathrm{d}\tau}\frac{\mathrm{d}x^\nu}{\mathrm{d}\tau}}\end{aligned}
$$
(作用量需要有形如 $\left [E\right ]\cdot\left [T\right ]$ 的量纲)
### 3.5 粒子的4-速度
记作:
$$
u^\mu:=\frac{\mathrm{d}x^\mu\left(\tau\right)}{\mathrm{d}\tau}
$$
代入 E-L 方程:
$$
\begin{aligned}
\mathrm{\delta S}&=
mc\int\mathrm{d}\tau\delta\sqrt{-\eta_{\mu\nu}\frac{\mathrm{d}x^\mu}{\mathrm{d}\tau}\frac{\mathrm{d}x^\nu}{\mathrm{d}\tau}}=m\int\mathrm{d}\tau\eta_{\mu\nu}\delta\left(\frac{\mathrm{d}x^\mu}{\mathrm{d}\tau}\right)\frac{\mathrm{d}x^\nu}{\mathrm{d}\tau}\\
&\simeq-m\int\mathrm{d}\tau\eta_{\mu\nu}\frac{\mathrm{d}^2x^\nu}{\mathrm{d}\tau^2}\delta x^\mu
\end{aligned}
$$
可得:
$$
\frac{\mathrm{d}^2x^\mu}{\mathrm{d}\tau^2}=0
$$
即在四维时空内粒子作匀速直线运动.
### 3.6 三维相对论时空
此时我们只考虑 3-速度.
$$
S=\int\mathrm{d}tL,\quad\boxed{L=-mc^2\sqrt{1-\frac{\boldsymbol{v}^2}{c^2}}}
$$
由此我们有 Lorentz factor 的定义:
$$
\frac{\mathrm{d}t}{\mathrm{d}\tau}=\frac{1}{\sqrt{1-\frac{\boldsymbol{v}^2}{c^2}}}\equiv\gamma
$$
还有广义动量, 能量
$$
p_i=\frac{mv_i}{\sqrt{1-\frac{\boldsymbol{v}^2}{c^2}}}
$$ 
$$
E:=cp^0=mcu^0=mc^2\frac{\mathrm{d}t}{\mathrm{d}\tau}=\frac{mc^2}{\sqrt{1-\frac{\boldsymbol{v}^2}{c^2}}}
$$
上式给出 Einstein 能量-动量关系:
$$
E^2=\boldsymbol{p}^2c^2+m^2c^2
$$
### 3.7 非相对论极限
考虑 $\dfrac{v}{c}\ll 1$ 的情景:
$$
E=\frac{mc^2}{\sqrt{1-\frac{\boldsymbol{v}^2}{c^2}}}=mc^2+\frac{1}{2}m\boldsymbol{v}^2+\frac{3}{8}m\frac{\boldsymbol{v}^4}{c^2}+\cdots
$$
常数领头项即为 Einstein 质能等价关系.
与速度相关的领头项即为动能:
$$
E\equiv \dfrac{1}{2}m\boldsymbol{v}^2
$$
### 3.8 外场中的粒子
考虑广义相对论: 外场使得时空的仙缘长度发生改变, 乘上一个系数 $e^\Phi$.
$$
S=-mc\int\mathrm{e}^{\Phi}\left|\mathrm{d}s\right|=-mc\int\mathrm{d}\tau\mathrm{e}^{\Phi}\sqrt{-u_{\mu}u^{\mu}}
$$
其中 $\Phi=\Phi(t,\boldsymbol{x})\equiv \Phi(x)$ 必须是无量纲的标量场.
对 $x^{\mu}$ 变分得到运动方程:
$$
\frac{\mathrm{d}^2x_\mu}{\mathrm{d}\tau^2}+\frac{\partial\Phi}{\partial x^\nu}\frac{\partial x^\nu}{\partial\tau}\frac{\mathrm{d}x_\mu}{\mathrm{d}\tau}+c^2\frac{\partial\Phi}{\partial x^\mu}=0
$$
再考虑三维形式. 此时作用量为:
$$
S=-mc^2\int\mathrm{d}t\mathrm{e}^\Phi\sqrt{1-\frac{\boldsymbol{v}^2}{c^2}}
$$
运动方程:
$$
\dot{p}_i+\dot{\Phi}p_i+mc^2\sqrt{1-\frac{\boldsymbol{v}^2}{c^2}}\frac{\partial\Phi}{\partial x^i}=0
$$
同时考虑"低速""弱场"极限:
$$
\frac{|v|}{c}\ll1,\quad|\Phi|\equiv\frac{|V|}{mc^2}\ll1
$$
运动方程展开至领头阶为:
$$
m\ddot{x}_i=-\frac{\partial V}{\partial x^i}
$$
右侧表示 $V$ 的空间梯度, 是 Newton 第二定律中保守力的形式. 可知 $V$ 具有类似于保守势的含义.
类似地我们可以展开作用量的表达式:
$$
\begin{align}
S&=-mc^2\int\mathrm{d}t\mathrm{e}^{\frac{V}{mc^2}}\sqrt{1-\frac{v^2}{c^2}} \\
&=-mc^2\int\mathrm{d}t\left(1+\frac{V}{mc^2}+\cdots\right)\left(1-\frac{1}{2}\frac{\boldsymbol{v}^2}{c^2}+\cdots\right) \\
&=-\int\mathrm{d}tmc^2+\int\mathrm{d}t\left(\frac{1}{2}m\boldsymbol{v}^2-V\right)+\cdots
\end{align}
$$
保留到领头项, 得到拉格朗日量的前几项:
$$
L=\frac{1}{2}m\boldsymbol{v}^2-V\equiv T-V
$$
### 3.9 电磁场中的粒子
构造一个标量的最简单方式就是将电磁四势和 4-速度内积, 不过还需要引进额外的参数 $e$ 来表征粒子和电磁场的耦合强度:
$$
S=\int\mathrm{d}\tau L,\quad L=-mc\sqrt{-u_\mu u^\mu}+\frac{e}{c}A_\mu u^\mu
$$
经过复杂的变分计算可以得到以下运动方程:
$$
\frac{\mathrm{d}p_\mu}{\mathrm{d}\tau}=\frac{e}{c}F_{\mu\nu}u^\nu
$$
又由于电磁四势可以写成 $A^\mu=(A_{0},A_{i})=(\varPhi,\boldsymbol{A})$. 其中电势为标量, 磁矢势为矢量, 有三个分量, 因此我们对其三维部分变分, 得到:
$$
S=\int\mathrm{d}tL,\quad L=-mc^2\sqrt{1-\frac{\boldsymbol{v}^2}{c^2}}-e\varPhi+\frac{e}{c}\boldsymbol{v}\cdot\boldsymbol{A}
$$
运动方程为:
$$
\frac{\mathrm{d}\boldsymbol{p}}{\mathrm{d}t}=e\boldsymbol{E}+\frac{e}{c}\boldsymbol{v}\times\boldsymbol{B}
$$
其中:
$$
\boldsymbol{E}=-\nabla\varPhi-\frac{1}{c}\frac{\partial A}{\partial t},\quad\boldsymbol{B}=\nabla\times\boldsymbol{A}
$$
符合 Maxwell 方程组的写法.
### 3.10 引力场
可以用测底线方程描绘弯曲的时空, 唯一不同的是, 闵式度规 $\eta_{\mu\nu}$ 被一般的度规 $g_{\mu\nu}$ 所替代.
$$
S=-mc\int|\mathrm{d}s|=-mc\int\sqrt{-g_{\mu\nu}\mathrm{d}x^\mu\mathrm{d}x^\nu}
$$
这个方程被称为测地线方程.
GR 的具体形式过于复杂, 这里不再展示.
### 3.11 非相对论时空总述
非相对论时空下的 $L=T-V$, 由于其不显含时间, 时间是平权的. 换言之, 你无法通过 $q$, $\dot{q}$, $\ddot{q}$ 等参量来判断自己处于哪个时间之中. 非相对论性下, 我们就有下面公式:
$$
L=T-V=\frac{1}{2}G_{ab}(\boldsymbol{q})\dot{q}^a\dot{q}^b-V\left(\boldsymbol{q}\right)
$$

## 4 对称性和守恒律
### 4.1 运动常数
总存在这样一些由 $t$, $q$, $\dot{q}$ 等量组成的函数, 其值只取决于初始条件, 它们在真实的运动过程中保持不变. 这样的函数被称为 **运动常数**. 
$$
\frac{\mathrm{d}C\left(t,\boldsymbol{q}\left(t\right),\dot{\boldsymbol{q}}\left(t\right)\right)}{\mathrm{d}t}|_{\boldsymbol{q}_{\mathrm{cl}}}=0
$$
其中的 cl 指的是 classical.
若运动常数不显含时间 $t$, 则其也被称为"整体"运动常数.
### 4.2 退耦
假定系统由 $A$ 和 $B$ 两部分组成, 且有各自的拉格朗日量 $L_{A}$, $L_{B}$, 若其没有相互干扰, 则拉格朗日量具有可加性. 此时, 拉格朗日量和相应的运动方程被称为是退耦的.
常常, 在一组广义坐标中耦合在一起的各个子系统，选取另一组广义坐标后, 就变成退耦的. 我们常常把运动常数分为 "可加" 和 "不可加" 两类.
经典力学框架下有以下守恒量: 1 个能量, 3 个角动量, 3 个动量.
### 4.3 广义动量
若拉格朗日量中不出现某个量, 则称其为 **循环坐标**. 
$$
0=\frac{\mathrm{d}}{\mathrm{d}t}\left(\frac{\partial L}{\partial\dot{q}^a}\right)-\underbrace{\frac{\partial L}{\partial q^a}}_{=0}=\frac{\mathrm{d}}{\mathrm{d}t}\left(\frac{\partial L}{\partial\dot{q}^a}\right)
$$
则有这个循环坐标的共轭动量:
$$
p_a:=\frac{\partial L}{\partial\dot{q}^a}=\text{const.}
$$
**循环坐标的共轭动量是守恒量.**
### 4.4 理解: 何为常数 ?
运动常数, 广义动量是不是常数? 不是. 它们都是通过 E-L 方程, 经过数学推导得出的, 其"常数"性暗含了 **最小作用量原理**. 因此, 我们无法将其反代回 Lagrange 量中. 这是数学上的谬误.
### 4.5 Hamiltonian
Hamiltonian 定义为以下的式子:
$$
h(t,\boldsymbol{q},\boldsymbol{p}):= \frac{ \partial L }{ \partial \dot{\boldsymbol{q}}^a}\dot{\boldsymbol{q}}^a-L 
$$
根据常微分方程理论中的 Beltrami 不变量, 我们有以下结论:
$$
\dfrac{\mathop{}\!\mathrm{d}h}{\mathop{}\!\mathrm{d}t}=-\frac{ \partial L }{ \partial t } 
$$
则, 若 Lagrange 量不显含时间 $t$, 就有 Hamiltonian 守恒. 由于其数学得来方式和量纲, 我们也可以称其为 "Jacobi 积分" 或者 "广义能量".

**Hamiltonian, 正如 Lagrange 量在 Lagrange 力学中的地位一样, 也是 Hamilton 力学的核心.**

## 5 对称性 和 守恒量
在谈论对称性时, 我们需抛弃几何中的对称性观点, 而采用物理学中关于对称性的定义: **对称性, 即系统在某种变换下的不变性**.
### 5.1 从普通函数说起
想到普通函数的"不变", 我们自然可以想到, 在一个函数的极值点附近, 无论对其进行怎样的变分操作, 函数值都不会改变. 极值点, 换言之对函数梯度的限制. 我们把 `\boxed` 看作是 "约束" (还有囚禁 ?) 
$$
\boxed{\nabla F=0}\quad \to \quad \delta F=0
$$
而对称性中的不变的含义是, 我们假想一系列垂直于等高线的小向量, 易知在这些方向做变分, 可以得到 $F$ 不变. 这是对于变分的约束. 
$$
\boxed{\delta_{\mathrm{s}} x^i\perp \nabla F}\quad \to \quad \delta F=0
$$
### 5.2 何为变换?
变换, 可以对时间, 可以对广义坐标, 而在现在我们将其定义为一个**单参连续变换群**. 它并不任意, 而是要满足某些约束条件. 下面作一些解读:
1. 单参: 顾名思义, 变换只需要由一个参数描述. 那如果多参怎么办呢? 多参下的守恒一定可以分解成多个单参下的守恒.
2. 连续: 是**李群**. 李群既是可以积分的流形, 也是可以作变换的群.
3. 无穷小: 我们着重讨论的是在恒等元附近的一个无穷小变换 $\epsilon$.
在理论力学中, 对称变换其实对应着位形空间中的特殊方向: 它和泛函导数 $\dfrac{\delta S}{\delta q^a}$ 内积为 $0$.
### 5.3 Noether 定理
由于没有李代数基础, 采用比较简单的方式理解 Noether 定理.
#### 5.3.1 正确的变分
变分, 只不过是某些单参数无穷小操作. 有下面式子:
$$
q_{\alpha }^{(t)}\to q_{\alpha ;\varepsilon }^{(t)}
$$
右上角的小括号代表底流形在特定时间上的切片.
分到每一个小坐标上, 可以有:
$$
\text{Operation}
\begin{cases}
t\to t+\boxed{?}\cdot \varepsilon  \\
q_{1}\to q_{1} +\boxed{?}\cdot \varepsilon \\
\quad \vdots \\
q_{n}\to q_{n} +\boxed{?}\cdot \varepsilon
\end{cases}
$$
#### 5.3.2 参数的约定
其中这些问号可以是 $0$, 也可以是某些量. 下面我们用一些字母具体化这些量:
$$
\begin{cases}
\xi_{\alpha}\equiv \dfrac{\delta q_{\alpha}}{\varepsilon} \\
\eta \equiv \dfrac{\delta t}{\varepsilon} \\
\varphi \equiv \dfrac{\int \delta L}{\varepsilon}
\end{cases}
$$
由此得到了 Noether charge 的表达式:
$$
Q=\frac{ \partial L }{ \partial \dot{\boldsymbol{q}_{\alpha}}}\xi^\alpha+L\eta-\varphi
$$
其中第一项是求和规定, 第三项在多数题目中为 $0$, 代表 Lagrange 量在此变换下严格不变.
若采用严谨的数学表达式, 有:
$$
\begin{gather}
\delta_\mathrm{s}t=\epsilon\eta\left(t,\boldsymbol{q},\dot{\boldsymbol{q}}\right) \\
\delta_\mathrm{s}q^a=\epsilon\xi^a\left(t,\boldsymbol{q},\dot{\boldsymbol{q}}\right) \\
F=\varphi\left(t,\boldsymbol{q},\dot{\boldsymbol{q}}\right)
\end{gather}
$$

#### 5.3.3 Noether's theorem
**如果一个系统具有连续对称性, 那么当运动方程满足时, 一定存在对应的运动常数**. 这个常数被称为 Noether Charge.

## 6 辅助变量
### 6.1 完整约束
**完整约束**, 也称为**几何约束**, 是指对力学系统中质点的位置施加的限制. 这种限制可以通过一个只包含系统坐标和时间的方程来表示. 或者, 包含一个可积分的速度方程. 完整约束一般具有如下的形式:
$$
\phi(t,\boldsymbol{q})=0
$$

### 6.2 约束条件
若系统满足约束方程:
$$
\phi(t,\boldsymbol{q})=0
$$
则我们可以将 Lagrange 量改写成如下的三元函数:
$$
\tilde{L}(\boldsymbol{q},\dot{\boldsymbol{q}},t)={L}(\boldsymbol{q},\dot{\boldsymbol{q}},t)+\lambda(t)\phi(t,\boldsymbol{q})
$$
若我们把 $\lambda$ 看作单独的变量, 则可以得到另外的 E-L 方程:
$$
\begin{aligned}
\frac{\mathrm{d}}{\mathrm{d}t}\frac{\partial\tilde{L}}{\partial\dot{q}^a}-\frac{\partial\tilde{L}}{\partial q^a}&=\frac{\mathrm{d}}{\mathrm{d}t}\frac{\partial L}{\partial\dot{q}^a}-\frac{\partial L}{\partial q^a}-\boxed{\lambda\frac{\partial\phi}{\partial q^a}}=0\\
\frac{\mathrm{d}}{\mathrm{d}t}\frac{\partial\tilde{L}}{\partial\dot{\lambda}}-\frac{\partial\tilde{L}}{\partial\lambda}&=-\phi=0
\end{aligned}
$$
还有一种情况被称为等周约束:
$$
\int\mathrm{d}t\,\phi\left(t,\boldsymbol{q},\dot{\boldsymbol{q}}\right)=\text{const.}
$$
这种情况下仍可以使用 Lagrange 乘数法, 因为作用量是积分式, 而作用量加上常数不影响极值.

## 7 d'Alembert' 原理
应当被时代抛弃者.
### 7.1 数学表述
对于一个理想约束系统来说, 理想约束系统所受主动力和惯性力产生的总虚功为零. 数学化的表述为:
$$
\sum_{\alpha=1}^N\left(\boldsymbol{F}_{(\alpha)}-m_{(\alpha)} \ddot{\boldsymbol{x}}_{(\alpha)}\right) \cdot \delta \boldsymbol{x}_{(\alpha)}=0
$$
若系统已经达到平衡状态, 则有:
$$
\sum_{\alpha=1}^N\boldsymbol{F}_{(\alpha)}\delta \boldsymbol{x}_{(\alpha)}=0
$$
### 7.2 Jourdain's 原理
也可称为虚功率原理.
$$
\sum_{\alpha=1}^N\left(\boldsymbol{F}_{(\alpha)}-m_{(\alpha)} \ddot{\boldsymbol{x}}_{(\alpha)}\right) \cdot \delta \dot{\boldsymbol{x}}_{(\alpha)}=0
$$
### 7.3 Gauss 最小约束原理
$$
\delta Z=\sum_{\alpha=1}^N\left(\boldsymbol{F}_{(\alpha)}-m_{(\alpha)} \ddot{\boldsymbol{x}}_{(\alpha)}\right) \cdot \delta \boldsymbol{x}_{(\alpha)}=0
$$

## 8 天体
### 8.1 粒子与青鸟
对于 Galileo 时空观:
$$
L=\frac{1}{2} m_1 \dot{\boldsymbol{x}}_1^2+\frac{1}{2} m_2 \dot{\boldsymbol{x}}_2^2-V\left(\left|\boldsymbol{x}_1-\boldsymbol{x}_2\right|\right)
$$
我们观察得到, 由于势能项的存在, 第一个粒子的运动方程与包含了第二个粒子的位置信息, 同理第二个粒子的运动方程也包含了第一个粒子的运动信息, 我们把这样的关系称为 "**耦合**".
### 8.2 退耦
通常而言, 我们可以通过选取新的广义坐标使得两体系统退耦, 即使得耦合的两个粒子等效为两个相互独立的单粒子的运动.
选取两体系统的质心和相对位矢分别如下:
$$
\boldsymbol{x}_{\mathrm{c}}:= \frac{m_1 \boldsymbol{x}_1+m_2 \boldsymbol{x}_2}{m_1+m_2}, \quad \boldsymbol{r}:= \boldsymbol{x}_1-\boldsymbol{x}_2
$$
并且规定 **约化质量**: 
$$
\mu\equiv \dfrac{m_{1}m_{2}}{m_{1}+m_{2}}
$$
则系统的拉格朗日量转化为:
$$
L=\frac{1}{2}\mu \dot{\boldsymbol{r}}^{2}-V(r)
$$
### 8.3 守恒量们
根据坐标转化, 共轭动量守恒等工具, 可以方便求出下面一些守恒量:
1. 角动量守恒:
$$
p_{\phi}=mr^{2}\dot{\phi}=\text{const.}
$$

2. Hamiltonian:
$$
h \equiv \frac{1}{2} m\left(\dot{r}^2+r^2 \dot{\phi}^2\right)+V(r)=\text{const.}
$$
### 8.4 Binet 方程
作变量代换 $u=\dfrac{1}{r}$, 并且通过角动量的式子把 $\mathop{}\!\mathrm{d}t$ 全部换成 $\mathop{}\!\mathrm{d}\phi$, 再对 Hamiltonian 求导, 就可以得到 Binet 方程:
$$
\frac{\mathop{}\!\mathrm{d}^{2}u}{\mathop{}\!\mathrm{d}\theta ^{2}}+u=-\dfrac{\mu}{L^{2}} \frac{\mathop{}\!\mathrm{d}V(u)}{\mathop{}\!\mathrm{d}u}
$$
### 8.5 有效势
径向运动可以看成单粒子在有效势能场中的一维运动:
$$
V_{\mathrm{eff}}=V(r)+\dfrac{L^{2}}{2mr}
$$
则径向可以得到以下方程:
$$
\dfrac{1}{2}m\dot{\boldsymbol{r}}^{2}=E-V_{\mathrm{eff}}=E-V(r)+\dfrac{L^{2}}{2mr}
$$
由此我们可以绘制一个 $V_{\mathrm{eff}}-r$ 图像, 并在此图像上绘制出 $y=E$ 这条直线. 其与图像的交点就是所谓的 "turning point". 观察其与图像的纵向距离, 即为径向速度的平方. 这个结构可以说是一个"势阱". 若是有突出的一部分, 可以认为其是一个"势垒", 含义是在这种状态下粒子的运动会被约束, 但一旦允许能量提高再降低, 则粒子会被限制在另一个可能的状态下.
在经典的图景下势垒可能并不显著, 因为我们很难想象一个随着距离的增大而增加的势能. 但在某些特殊情况下 (如 yyf 第七周作业) 中会有体现.

### 8.6 Kepler 问题
由上式可以得到:
$$
\dot{\boldsymbol{r}}=\frac{2}{m}(E-V(r))-\frac{L^2}{m^2 r^2}
$$
由此可以写出时间的积分形式:
$$
\int \mathop{}\!\mathrm{d}t= \pm \int \frac{\mathrm{d} r}{\sqrt{\frac{2}{m}(E-V(r))-\frac{L^2}{m^2 r^2}}}
$$
再根据角动量的定义式: $L=mr^{2} \dfrac{\mathop{}\!\mathrm{d}\phi}{\mathop{}\!\mathrm{d}t}$, 得到 $\mathop{}\!\mathrm{d}\phi=\dfrac{L}{mr^{2}}\mathop{}\!\mathrm{d}t$, 于是代入上式得到下式:
$$
\int \mathop{}\!\mathrm{d}\phi=2 \int_{r_1}^{r_2} \frac{L}{r^2} \frac{\mathrm{~d} r}{\sqrt{2 m(E-V(r))-\frac{L^2}{r^2}}}
$$
接下来我们按照 Newton 的假设, 假设引力势的表达式为 $V=-\dfrac{\alpha}{r}$, 以此求解轨道方程. 首先有: 
$$
\int \mathop{}\!\mathrm{d}\phi=2 \int_{r_1}^{r_2} \frac{L}{r^2} \frac{\mathrm{~d} r}{\sqrt{2 m(E+\frac{\alpha}{r})-\frac{L^2}{r^2}}}
$$
作变量代换, 其中 $p$ 和 $e$ 分别为焦准距和离心率:
$$
p\equiv \frac{L^2}{m\alpha},\quad e\equiv \sqrt{1+\frac{2EL^2}{m\alpha^2}}
$$
查积分表, 可以得到:
$$
\phi=\int\mathrm{d}r\frac{p}{r^2}\frac{1}{\sqrt{e^2-\left(1-\frac{p}{r}\right)^2}}\xlongequal{u=1-\frac{p}{r}}\int\frac{\mathrm{d}u}{\sqrt{e^2-u^2}}=\arcsin\left(\frac{u}{e}\right)+\phi_0
$$
所以椭圆方程为:
$$
r\left(\phi\right)=\frac{p}{1+e\cos\phi}
$$
根据上面得到的离心率表达式, 可以分类讨论:
1. $E>0$: 离心率大于 $1$, 轨道为双曲线. 这对应着图像中只有一个近日点.
2. $E=0$: 离心率等于 $1$, 轨道为抛物线. 这同样对应着图像只有一个近日点, 不过有一条渐近线.
3. $E<0$: 离心率小于 $1$, 轨道为椭圆. 这对应着星体在近日点和远日点之间往返.

设定上, 对于任意引力势, 这样就可以解出轨道方程, 但很遗憾只有少数几个势能的表达式允许我们得到解析解. 不过我们关心的一个问题是, 轨道是否闭合? 也即, 给定引力势的情况下, 绕一圈之后, 星体是否还会出现在原来的位置?
### 8.7 Bertrand‘s Theorem
在所有满足中心力势能函数 $V(r)$ 的力场中，只有两种类型的势能可以使得所有有界且非圆形的运动轨道都是闭合的:
1. **径向谐振子势**: $V(r)=\dfrac{1}{2}kr^{2}$
2. **平方反比引力势**: $V(r)=-\dfrac{k}{r}$
若增加一个小小的偏移量, 轨道就会产生所谓的"进动", 即轨道不再闭合成一个椭圆, 而是变成一个以某角度旋转的椭圆.
正是水星的进动证实了爱因斯坦场方程中的 GR 项, 证实了广义相对论.
### 8.8 Laplace - Runge - Lenz 矢量
LRL 矢量可以定义为:
$$
\boldsymbol{A}:= \boldsymbol{p}\times\boldsymbol{L}-\alpha m\boldsymbol{\hat{r}}
$$
只要力场是有心力场, LRL 矢量就一定是守恒量. 其大小和方向具有以下性质:
1. $|A|=m\alpha e$.
2. $A$ 的方向指向近星点.
因此我们可以利用 $A$ 的偏移来尝试刻画进动 ( $m=1$ ). 
$$
\begin{align}
\dfrac{\mathop{}\!\mathrm{d}A}{\mathop{}\!\mathrm{d}t}&= \boldsymbol{\dot{p}}\times\boldsymbol{L}-\alpha \frac{\mathop{}\!\mathrm{d}\boldsymbol{\hat{r}}}{\mathop{}\!\mathrm{d}t}\\
&=(-\dfrac{k}{r^3}\boldsymbol{r})\times (\boldsymbol{r}\times \boldsymbol{p})-l\left(\frac{\boldsymbol{r}}{r}-\frac{\boldsymbol{r}}{r^{2}}\dot{r} \right)\\
&\cdots \text{Wild Vector Baroque}\\
&=0
\end{align}
$$
可知, 只要中间的力项稍微偏离了平方反比, 结果都不再是 $0$.
### 8.9 运动常数; 隐藏的联系
在 Kepler 问题中, 我们有总能量 $E$ 、角动量 $\vec{L}$ 和 LRL 矢量 $\vec{A}$ 这 $3$ 个运动常数，即总共得到 $1+3+3=7$ 个运动常数. 用箭头是为了告诉你矢量有三个分量.
而开普勒问题作为 $3$ 维空间中单粒子系统, 自由度为 $3$ , 有 $5$ 个整体运动常数. 这源于以下事实: 本来的相空间维度为 $2s$, 而世界线在位形空间中是一维流形,  其由时间参数化. 消去 $t$ 后, 轨迹还剩下 $2s-1$ 个方程, 对应着三维空间的 Kepler 问题即为五个运动常数. (详见高显 5.1)
由此我们自然地得知: 上述 $7$ 个运动常数之间一定存在着某些联系. 这引导我们推导下列的两个方程:
1. $A$ 的方向:
$$
\boldsymbol{A}\cdot \boldsymbol{L}\equiv 0
$$
2. $A$ 的大小:

$$
\boldsymbol{A}^{2}=(m\alpha e)^{2}\xlongequal{e= \sqrt{1+\frac{2EL^2}{m\alpha^2}}}m^{2}\alpha ^{2}+2mE\boldsymbol{L}^{2}
$$
LPL 矢量的大小并不是自由的, 它其实受到其他两个运动常数的限制, 减去上述两个方程所限制的自由度, 我们会发现, 其实运动常数仍然是 $5$ 个, 我们算出 $7$ 个的原因是: 没有发现三个常数之间隐藏的限制条件.

实际上, 这预示着 Kepler 系统是一个"最大超可积系统". 其轨道严格闭合, 相空间是一维流形. 在后续, 我们将用 Poisson 括号对其隐含的 $\mathrm{SO}(4)$ 对称性进行探究.
### 8.10 动量空间
根据 LPL 矢量的定义式:
$$
\boldsymbol{A}-\boldsymbol{p}\times\boldsymbol{L}=-\alpha m\boldsymbol{\hat{r}}
$$
两边对自己做内积, 得到:
$$
\left(\boldsymbol{p}-\frac{\boldsymbol{L}\times\boldsymbol{A}}{L^2}\right)^2=\left(\frac{\alpha m}{L}\right)^2
$$
注意到这个式子中, 除了 $p$ 以外的字母全部为常数, 由此我们得到了动量在相空间中的轨迹. 我们以角动量方向为 $e_{z}$, LPL 矢量方向为 $e_{x}$, 可以得到 $\boldsymbol{L}\times \boldsymbol{A}$ 的方向为 $e_{y}$. 由此, $p$ 的轨迹确定为: 以 $(0, A/L)$ 为圆心, $\alpha m/L$ 为半径的圆.

## 9 General Relativity
### 9.1 刻画流形的度规
如何刻画四维的时空流形? 我们只需给出度规. 而所谓的"线元" $\mathop{}\!\mathrm{d}s^{2}$, 只是度规张量场在某特定坐标卡下的简记. 真实的含义应该为:
$$
\mathop{}\!\mathrm{d}s^{2}\equiv g_{\mu \nu}\mathop{}\!\mathrm{d}x^\mu \otimes \mathop{}\!\mathrm{d}x^\nu
$$
Riemannian 度规要求正定性, 但设定上, 度规只要求对称且非退化  (满秩).
给定一个度规, 就可以计算其 Riemann 曲率张量. 根据这些张量是否为 $0$ 可以得出空间是否平直. 平直空间等价于所有曲率张量全部为 $0$. 

### 9.2 Einstein Field Equations
#### 9.2.1 Poisson 方程的局限
Newton 力学中, 我们有如下的 Poisson 方程:
$$
\nabla^2 \Phi = 4\pi G \rho
$$
这告诉了我们, 空间中物质的分布如何决定了引力的分布. 而这造成了许多矛盾. 比如:
1. 超距作用的速度可以趋于无穷, 这违反了信息传播小于光速的基本原理.
2. 根据质能等价关系, 能量 动量等应该也可以弯曲时空. 然而 Poisson 方程中的源过于单一. 因此, 我们需要对其进行一些改造.
在讲述 Newton 三定律的一章中, 我们引入了**惯性质量**这一概念, 而在 Poisson 方程中, 引力质量却惊人地和惯性质量划了等号. 这是巧合吗? 不. 这触及了引力的本质: **引力场和加速场, 其实是不可分的**.
#### 9.2.2 引力消逝之日
引力不是力, 而是几何. 我们所说的受力, 只不过是粒子在弯曲的时空中沿**测地线**行走; 而引力只不过是时空流形的弯曲.
Einstein 对原本的方程做了如下升级: 他将描述势场弯曲的 $\nabla ^{2}\Phi$ 替换为描述时空弯曲的 Riemann 曲率张量; 将单一的物质分布 $\rho$ 替换为能量-动量张量 $T_{\mu \nu}$. 这就是 Einstein 场方程:
$$
G_{\mu\nu} = \frac{8\pi G}{c^4} T_{\mu\nu}
$$
现在, 不仅时间与空间成为了一体, 物质与时空也成为了一体.
> *Matter tells space how to curve;
> Space tells matter how to move.*
#### 9.2.3 The Schwarzschild Solution
引入 Schwarzschild 坐标:
$$
x^\mu:=(t,r,\theta,\varphi)
$$
这是在真空, 球对称, 静态的环境下, 我们得到的第一个场方程的解.
对于广义相对论而言, 其展开形式为:
$$
g_{\mu\nu}=
\begin{bmatrix}
-\left(1-\dfrac{2GM}{c^{2}r}\right)c^{2} & 0 & 0 & 0\\
0 & \left(1-\dfrac{2GM}{c^{2}r}\right)^{-1} & 0 & 0 \\
0 & 0 & r^{2} & 0 \\
0 & 0 & 0 & r^{2}\sin \theta
\end{bmatrix}
$$
若取 $c=1$, 有: 
$$
g_{\mu\nu}=
\begin{bmatrix}
-\left(1-\dfrac{2GM}{r}\right) & 0 & 0 & 0\\
0 & \left(1-\dfrac{2GM}{r}\right)^{-1} & 0 & 0 \\
0 & 0 & r^{2} & 0 \\
0 & 0 & 0 & r^{2}\sin \theta
\end{bmatrix}
$$
即:
$$
\mathop{}\!\mathrm{d}s^{2}=-\left(1-\dfrac{2GM}{r}\right)\mathop{}\!\mathrm{d}t^{2}-\left(1-\dfrac{2GM}{r}\right)^{-1}\mathop{}\!\mathrm{d}r^{2}+r^{2}\mathop{}\!\mathrm{d}\theta ^{2}+r^{2}\sin ^{2}\theta \mathop{}\!\mathrm{d}\varphi ^{2}
$$
上述场方程中, 时间不在是一个不变的量, 在力场大的地方它会很慢, 以至于当 $r<r_{c}=\dfrac{2GM}{c^{2}}$ 时, 时间平方项前的系数甚至改变了. 这就是常说的 Schwarzschild 半径. 在这个半径以内, 连光都无法逃逸出弯曲的时空.

当 $r\to \infty$ 或 $r\to 0$ 时, 为渐进平直空间, 符合边界原理.
### 9.3 拉氏量
在 GR 中, 拉氏量的表达式如下:
$$
L=-\dfrac{1}{2}\left(1-\dfrac{2GM}{r}\right)\dot{t}^{2}-\dfrac{1}{2}\left(1-\dfrac{2GM}{r}\right)\dot{t}^{2}
$$


[^1]: 流形的定义参见微分流形教材.
