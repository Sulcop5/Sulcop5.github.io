---
order: 2
title: "Q 酱的概统笔记（数理统计）"
folder: "概率统计"
tags: []
created: "2026-01-06"
updated: "2026-07-21"
pdf: "files/Q 酱的概统笔记 v2.3.pdf"
summary: "怎样从样本推断总体？从抽样分布讲到点估计与区间估计，再比较参数检验和非参数检验。"
---
# 数理统计
## 1 基本概念
### 1.1 样本
总体中按一定方式抽取的 $n$ 个个体被称为是样本量为 $n$ 的一个样本, 记为 $X = (X_1, X_2, \ldots, X_n)$.

放回抽样得到的样本是简单随机样本, 简单随机样本中 $X_1, X_2, \ldots, X_n$ 满足 i.i.d., 简单样本的联合分布函数为 $\prod_{i=1}^{n} F(x_i)$, 联合概率密度函数 (若存在) 为 $\prod_{i=1}^{n} f(x_i)$.

### 1.2 常见统计量
完全由样本 $X$ 决定 (不含有参数) 的量被称为统计量, 常见统计量有:
- 样本均值: $\bar{X} = \dfrac{1}{n} \sum_{i=1}^{n} X_i$;
- 样本方差: $S^2 = \dfrac{1}{n - 1} \sum_{i=1}^{n} (X_i - \bar{X})^2$, 其中 $S = \sqrt{S^2}$ 被称为样本标准差;
- 样本 $k$ 阶原点矩: $a_k = \dfrac{1}{n} \sum_{i=1}^{n} X_i^k$;
- 样本 $k$ 阶中心矩: $m_k = \dfrac{1}{n} \sum_{i=1}^{n} (X_i - \bar{X})^k$;
- 样本偏度系数 (Skewness): $S\equiv\hat{\beta}_1 = \dfrac{m_3}{m_2^{3/2}}$;
- 样本超额 (Excess) 峰度系数: $K_{e}=K-3$, 用于使得正态分布的峰度系数为 $0$.
- 样本峰度系数 (Skewness): $K\equiv\hat{\beta}_2 = \dfrac{m_4}{m_2^2}$;
- 样本相关系数:
$$
\rho_n = \dfrac{\sum_{i=1}^{n} (X_i - \bar{X})(Y_i - \bar{Y})}{\sqrt{\left( \sum_{i=1}^{n} (X_i - \bar{X})^2 \right) \left( \sum_{i=1}^{n} (Y_i - \bar{Y})^2 \right)}}
$$
- 次序统计量: 把样本 $X$ 从小到大排列为
$$
X_{(1)} \leqslant X_{(2)} \leqslant \cdots \leqslant X_{(n)}
$$
- 样本中位数:
$$
m_n =
\begin{cases}
X_{(\frac{n+1}{2})}, & \text{when } n \text{ is odd}; \\
\dfrac{1}{2}(X_{(\frac{n}{2})} + X_{(\frac{n}{2}+1)}), & \text{when } n \text{ is even}.
\end{cases}
$$
- 经验分布函数 $F_n(x) = \dfrac{N(x)}{n}$, 其中 $N(x)$ 是 $X$ 中的样本数据小于等于 $x$ 的个数.

---
## 2 常见分布
### 2.1 $\chi^2$ 分布
#### 2.1.1 定义
$X$ 是来自标准正态分布总体的一个简单随机样本, 称
$$
X := \sum_{i=1}^{n} X_i^2
$$
服从自由度为 $n$ 的 $\chi^2$ 分布, 记为 $X \sim \chi_n^2$. 显然有 $\chi_n^2$ 分布的概率密度函数
$$
k_n(x) = \dfrac{1}{\Gamma(\dfrac{n}{2}) 2^{\frac{n}{2}}} e^{-\frac{1}{2}x} x^{\frac{n}{2} - 1} \mathbf{1}_{(0, +\infty)}(x)
$$
![[卡方分布.svg|center|400]]
#### 2.1.2 $\chi^2$ 分布的性质
- 若 $X \sim \chi_n^2$, 则有 $E(X) = n$, $\operatorname{Var}(X) = 2n$;
- 若 $X \sim \chi_m^2$, $Y \sim \chi_n^2$ 且 $X, Y$ 相互独立, 则 $X + Y \sim \chi_{m + n}^2$;
- $\chi ^{2}_{n}=\operatorname{Gamma}(\dfrac{n}{2}, \dfrac{1}{2})$.

### 2.2 $t$ 分布
#### 2.2.1 性质
设 $X \sim N(0, 1)$, $Y \sim \chi_n^2$, 且 $X, Y$ 相互独立, 称
$$
T = \dfrac{X}{\sqrt{Y / n}}
$$
服从自由度为 $n$ 的 $t$ 分布, 记为 $T \sim t_n$. 显然有 $t_n$ 分布的概率密度函数
$$
f_n(t) = \dfrac{\Gamma(\frac{n+1}{2})}{\sqrt{n\pi} \, \Gamma(\frac{n}{2})} \left(1 + \dfrac{t^2}{n}\right)^{-\frac{n+1}{2}}, \quad t \in \mathbb{R}
$$
![[t 分布.svg|center|500]]
#### 2.2.2 $t$ 分布的性质
- 当 $n = 1$ 时, $t$ 分布就是 Cauchy 分布. 此时方差不存在;
- 若 $T \sim t_n$, 当 $n \geqslant 2$ 时, $E(T) = 0$; 当 $n \geqslant 3$ 时 $\operatorname{Var}(T) = \dfrac{n}{n - 2}$;
- $\lim_{n \to \infty} f_n(t) = \phi(t)$, 其中 $\phi(t)$ 是标准正态分布的概率密度函数.

### 2.3 $F$ 分布
#### 2.3.1 定义
设 $X \sim \chi_m^2$, $Y \sim \chi_n^2$, 且 $X, Y$ 相互独立, 称
$$
F = \dfrac{X / m}{Y / n}
$$
服从自由度为 $m, n$ 的 $F$ 分布, 记为 $F \sim F_{m,n}$. 显然[^5]有 $F_{m,n}$ 分布的概率密度函数
$$
f_{m,n}(x) = m^{\frac{m}{2}} n^{\frac{n}{2}} \frac{\Gamma(\frac{m+n}{2})}{\Gamma(\frac{m}{2}) \Gamma(\frac{n}{2})} x^{\frac{m}{2} - 1} (m x + n)^{-\frac{m+n}{2}} \mathbf{1}_{(0, +\infty)}(x)
$$
![[F 分布.svg|center|500]]
#### 2.3.2 $F$ 分布的性质
- 若 $Z \sim F_{m,n}$, 则 $\dfrac{1}{Z} \sim F_{n,m}$;
- 若 $T \sim t_n$, 则 $T^2 \sim F_{1,n}$;
- $F_{m,n}(1 - \alpha) = \dfrac{1}{F_{n,m}(\alpha)}$.
![[F 分布的性质.svg|center|600]]

---
## 3 样本分布
### 3.1 正态分布
#### 3.1.1 基本性质
设简单样本 $X$ 均来自 $N(\mu, \sigma^2)$ 的总体, 则有
- 再生性:
$$
T = \sum_{i=1}^{n} c_i X_i \sim N\left(\mu \sum_{i=1}^{n} c_i,\, \sigma^2 \sum_{i=1}^{n} c_i^2\right)
$$
- 样本均值 $\bar{X} \sim N(\mu, \dfrac{\sigma^2}{n})$;
- 样本标准误 $\dfrac{(n - 1) S^2}{\sigma^2} \sim \chi_{n - 1}^2$, 注意这里由于均值未知, 自由度 $-1$;
- $\bar{X}$ 与 $S^2$ 相互独立, 故 $\dfrac{\sqrt{n}(\bar{X} - \mu)}{S} \sim t_{n - 1}$.
#### 3.1.2 推论
若 $m$ 样本量 $X$ 和 $n$ 样本量样本 $Y$ 所有变量相互独立, 且分别来自总体 $N(\mu_1, \sigma_1^2)$, $N(\mu_2, \sigma_2^2)$, 则有:
1. 满足标准差相同[^6]的时候有:
$$
T = \dfrac{(\bar{X} - \bar{Y}) - (\mu_1 - \mu_2)}{S_T} \sqrt{\dfrac{m n}{m + n}} \sim t_{m + n - 2}
$$
2. 方差之比:
$$
F = \dfrac{S_X^2}{S_Y^2} \cdot \dfrac{\sigma_2^2}{\sigma_1^2} \sim F_{m - 1, n - 1}
$$
其中 $S_T$ 称为合并标准差, 满足
$$
S_T^2 = \dfrac{{(m - 1) S_X^2 + (n - 1) S_Y^2}}{m + n - 2}
$$

### 3.2 指数分布
若 $X$ 来自参数为 $\lambda$ 的指数分布, 则有
$$
2 \lambda n \bar{X} = 2 \lambda \sum_{i=1}^{n} X_i \sim \chi_{2n}^2
$$
使用 Gamma 分布可以推导. 如何记住前面的系数呢? 考虑 $E(\bar{X})=\dfrac{1}{\lambda}$, 而 $E(\chi ^{2}_{2n})=2n$, 所以要乘上一个 $2n\lambda$ 的系数.

---
## 4 参数点估计
### 4.1 参数点估计 (Point Estimation)
给定一个参数化概率模型 $\{F_{\theta}: \theta \in \Theta\}$, 其中:
- $F_\theta$ 是总体 X 的分布函数;
- $\theta$ 是一个未知参数, 取值是 $\Theta \subseteq \mathbb{R}^d$;
- 我们观测到一组 i.i.d. 样本 $X_{1}\dots X_{n}$, 它们都服从 $F_{\theta}$.
点估计的目标就是在不事先知道 $\theta$ 的前提下，基于样本 $X_1,\dots,X_n$ 构造 $\hat{\theta} = \hat{\theta}(X_1, \dots, X_n)$. 统计量不能依赖任何未知量, 只可依赖观测数据, 并希望 $\hat{\theta}$ 在某种意义下*接近*真值 $\theta$.

### 4.2 估计量的评价标准
- 无偏性: 若 $\mathbb{E}_\theta[\hat{\theta}] = \theta$ 对所有 $\theta \in \Theta$ 成立.
- 一致性: 若 $\hat{\theta}_n \xrightarrow{P} \theta$ (依概率收敛) 当 $n \to \infty$.
- 有效性: 在无偏估计类中, 若 $\mathrm{Var}_\theta(\hat{\theta})$ 达到 Cramér–Rao 下界, 则称其为有效估计量.

### 4.3 矩估计法 (Method of Moments, MoM)
矩估计由 Karl Pearson 于 1894 年提出, 其基本思想是用样本矩匹配总体矩, 从而解出参数.
#### 4.3.1 原点矩 (Raw Moment)
总体 $j$ 阶原点矩通常记为:
$$
m_{j}/\mu_j' = \mathbb{E}[X^j]
$$
#### 4.3.2 中心矩 (Central Moment)
总体 $j$ 阶中心矩记为:
$$
\mu_j = \mathbb{E}\big[(X - \mathbb{E}[X])^j\big]
$$
特别地:
- $\mu_1 = 0$,
- $\mu_2 = \mathrm{Var}(X) = \sigma^2$,
- $\mu_3$ 用于定义偏度 (skewness),
- $\mu_4$ 用于定义峰度 (kurtosis).
#### 4.3.3 核心思想
矩估计的基本思路是: 用样本矩去匹配总体矩, 从而反解出未知参数. *例:*
- 假设总体分布由 $k$ 个未知参数 $\theta = (\theta_1, \dots, \theta_k)^\top$ 决定.
- 用样本计算出对应的前 $k$ 阶原点矩, 并令它们分别等于理论矩 $\mu_j$;
- 得到一个关于 $\theta$ 的方程组;
- 解这个方程组;
- 所得到的解 $\hat{\theta}_{\mathrm{MoM}}$ 就是参数的矩估计量.
#### 4.3.4 矩估计的局限
矩估计要求所用矩存在. 例如, 对 Cauchy 分布:
$$
f(x; x_0, \gamma) = \frac{1}{\pi \gamma \left[1 + \left(\dfrac{x - x_0}{\gamma}\right)^2\right]}, \quad x \in \mathbb{R}
$$
其均值与高阶矩均不存在 (积分发散), 故矩估计完全失效. 此时必须使用其他方法 (如最大似然估计, 但是 MLE 也无解析解, 所以只能残念地用中位数估计).

### 4.4 最大似然估计 (Maximum Likelihood Estimation, MLE)
#### 4.4.1 似然函数
设总体 $X$ 的分布属于参数化族 $\{P_\theta : \theta \in \Theta\}$, 给定 i.i.d. 样本 $X_1, \dots, X_n \sim P_\theta$, 似然函数 (likelihood function) 定义为:
$$
L(\theta; \mathbf{x}) := \prod_{i=1}^n f(x_i; \theta)
$$
视作 $\theta$ 的函数. 对数似然函数 (log-likelihood function) 为
$$
\ell(\theta; \mathbf{x}) := \log L(\theta; \mathbf{x}) = \sum_{i=1}^n \log f(x_i; \theta)
$$
对数似然函数用的极其之多.
#### 4.4.2 最大似然估计
若统计量 $\hat{\theta}_{\mathrm{MLE}}$ 满足
$$
L(\hat{\theta}_{\mathrm{MLE}}; \mathbf{X}) = \sup_{\theta \in \Theta} L(\theta; \mathbf{X}) \quad \text{a.s. }
$$
则称其为 $\theta$ 的最大似然估计量 (Maximum Likelihood Estimator). 由于 $\log$ 单调, 等价于最大化 $\ell(\theta; \mathbf{x})$.
#### 4.4.3 求解
在内点 $\theta_0 \in \Theta^\circ$ 且满足正则性条件下, MLE 满足似然方程:
$$
\frac{\partial \ell(\theta; \mathbf{x})}{\partial \theta_j} = 0, \quad j = 1, \dots, d
$$
若 MLE 位于参数空间边界 (如 $U(0, \theta)$ 的 $\hat{\theta} = X_{(n)}$), 则似然方程不适用, 必须直接分析似然函数的极值.
#### 4.4.4 渐近性质
1. 一致性: $\hat{\theta}_{\mathrm{MLE}} \xrightarrow{P} \theta$.
2. 渐近正态性:
$$
\sqrt{n} (\hat{\theta}_{\mathrm{MLE}} - \theta) \xrightarrow{d} \mathcal{N}(0, I(\theta)^{-1})
$$
	其中 $I(\theta)$ 为 Fisher 信息矩阵.
3. 渐近有效性: 渐近方差达到 Cramér–Rao 下界.

### 4.5 Cramér–Rao 不等式
#### 4.5.1 CRLB
设 $\hat{\theta} = \hat{\theta}(X_1, \dots, X_n)$ 是 $\theta$ 的无偏估计量 (unbiased estimator), 即 $\mathbb{E}_\theta[\hat{\theta}] = \theta$ 对所有 $\theta \in \Theta$ 成立, 且 $\mathrm{Var}_\theta(\hat{\theta}) < \infty$. 则在上述正则性条件下,
$$
\mathrm{Var}_\theta(\hat{\theta}) \geq \frac{1}{I_n(\theta)} = \frac{1}{n I_1(\theta)}
$$
该下界称为 Cramér–Rao 下界 (Cramér–Rao Lower Bound, CRLB).
#### 4.5.2 有效性
若某个无偏估计量 $\hat{\theta}$ 满足 $\mathrm{Var}_\theta(\hat{\theta}) = 1 / I_n(\theta)$ 对所有 $\theta$ 成立, 则称其为有效估计量 (efficient estimator).

---
## 5 估计的评价
### 5.1 偏差
$\hat{\theta}(X)$ 是 $g(\theta)$ 的一个估计量, 则偏差为
$$
E_\theta(\hat{\theta}(X)) - g(\theta)
$$
偏差为 $0$ 的估计为无偏估计. 样本数据的加权和是总体期望的无偏估计; 样本方差是总体方差的无偏估计, 二阶中心矩估计不是.

### 5.2 最小方差无偏估计 (MVUE)
#### 5.2.1 误差
均方误差:
$$
\operatorname{MSE}_\theta(\hat{\theta}) = E_\theta((\hat{\theta}(X) - \theta)^2)
$$
平均绝对误差:
$$
\operatorname{MAE}_\theta(\hat{\theta}) = E_\theta(|\hat{\theta}(X) - \theta|)
$$
无偏估计下 $\operatorname{MSE}_\theta(\hat{\theta}) = \operatorname{Var}_\theta(\hat{\theta})$.
#### 5.2.2 最有效估计
若 $\operatorname{Var}_\theta(\hat{\theta}_1) \leqslant \operatorname{Var}_\theta(\hat{\theta}_2)$, 且存在 $\theta$ 使小于号成立, 则称 $\hat{\theta}_1$ 更有效. 对于任意无偏估计 $\hat{\theta}$ 满足 $\operatorname{Var}_\theta(\hat{\theta}^*) \leqslant \operatorname{Var}_\theta(\hat{\theta})$ 的 $\hat{\theta}^*$ 被称为最小方差无偏估计, 即在均方误差标准下最有效的估计.
- $\bar{X}$ 是 $\mu$ 的 MVUE (其他的权重都没有它有效);
- 当 $\mu$ 已知时, $\dfrac{1}{n} \sum_{i=1}^{n} (X_i - \mu)^2$ 是 $\sigma^2$ 的一个 MVUE.

### 5.3 相合性
若点估计 $\hat{\theta}$ 在样本量 $n \to \infty$ 时依概率趋近于 $\theta$, 则称 $\hat{\theta}$ 是 $\theta$ 的一个 (弱) 相合估计. 相合性是对一个估计量的最基本要求. 若一个估计量没有相合性, 则无论样本量多大也不能把未知参数估计到任意精度, 这种估计是不可取的.

### 5.4 渐近正态性
若点估计 $\hat{\theta}$ 在样本量 $n \to \infty$ 时
$$
\dfrac{\hat{\theta}(X) - \theta}{\sqrt{\operatorname{Var}_\theta(\hat{\theta}(X))}} \xrightarrow{d} N(0, 1)
$$
则称 $\hat{\theta}$ 有渐近正态性.

---
## 6 区间估计
### 6.1 置信区间
参数 $\theta$, 统计量 $\hat{\theta}_1, \hat{\theta}_2$, 则参数 $\theta$ 的置信系数为 $1 - \alpha$ 的区间是 $[\hat{\theta}_1, \hat{\theta}_2]$ 可表示为
$$
P(\hat{\theta}_1 \leqslant \theta \leqslant \hat{\theta}_2) = 1 - \alpha
$$
$\alpha$ 是一个小的正数, 通常取 $0.01$, $0.05$, $0.1$.

或者我们写成
$$
\text{点估计}\pm \text{分位数}\times \text{标准误}(\mathrm{SE})
$$

### 6.2 枢轴变量法
可以分为以下步骤:
1. 找一个 $\theta$ 的良好点估计 $T(X)$, 一般为最大似然估计 (例如 $T(X) = \bar{X}$ 估计 $\theta = \mu$);
2. 构造枢轴 $S(T, U, \theta)$ 使得 $S$ 分布已知 (设其概率分布函数为 $F$), 其中 $U$ 为统计量 (例如构造 $\dfrac{\sqrt{n}(\bar{X} - \mu)}{\sigma} \sim N(0, 1)$);
3. 枢轴变量区应满足 $w_{1 - \alpha} \leqslant S \leqslant w_{\alpha} \Rightarrow \hat{\theta}_1 \leqslant \theta \leqslant \hat{\theta}_2$, 其中 $w_{\alpha}$ 为 $F$ 的上 $\alpha$ 分位数 (满足 $F(w_{\alpha}) = 1 - \alpha$).

### 6.3 枢轴变量法的应用
#### 6.3.1 正态总体均值 $\mu$ 的置信区间
设置信区间为 $\bar{x} \pm d$, 则误差界限 $d$ 为 (用 $\hat{\sigma}$ 估计时总体不必为正态分布)
$$
d =
\begin{cases}
\dfrac{\sigma}{\sqrt{n}} u_{\frac{\alpha}{2}}, & \text{when } \sigma^2 \text{ is known}; \\ \\
\dfrac{s}{\sqrt{n}} t_{n - 1}\left(\alpha/2\right), & \text{when } \sigma^2 \text{ is unknown}; \\ \\
\dfrac{\sigma}{\sqrt{n}} u_{\frac{\alpha}{2}}, & \text{when } n > 30 \text{ and } \sigma^2 \text{ is unknown}.
\end{cases}
$$
#### 6.3.2 正态总体方差 $\sigma^2$ 的置信区间
若总体均值已知, 自由度为 $n$, 即
$$
\sigma^2 \in \left[\dfrac{\sum_{i=1}^{n}(x_i - \mu)^2}{\chi_{n}^2\left(\alpha/2\right)}, \dfrac{\sum_{i=1}^{n}(x_i - \mu)^2}{\chi_{n}^2\left(1 - \alpha/2\right)} \right]
$$
若总体均值未知, 可考虑枢轴估计 $\dfrac{(n - 1) S^2}{\sigma^2} \sim \chi_{n - 1}^2$, 此时
$$
\sigma^2 \in \left[\dfrac{(n - 1) S^2}{\chi_{n - 1}^2\left(\alpha/2\right)}, \dfrac{(n - 1) S^2}{\chi_{n - 1}^2\left(1 - \alpha/2\right)} \right]
$$
#### 6.3.3 均值差的置信区间
设置信区间为 $\bar{y} - \bar{x} \pm d$, 则误差界限 $d$ 为
$$
d =
\begin{cases}
\sqrt{\dfrac{\sigma_1^2}{m} + \dfrac{\sigma_2^2}{n}}\cdot u_{\alpha/2}, & \text{when } \sigma_1^2, \sigma_2^2 \text{ are known}; \\ \\
\sqrt{\dfrac{m + n}{m n}} S_T\cdot t_{m + n - 2}\left(\alpha/2\right), & \text{when } \sigma_1^2, \sigma_2^2 \text{ are unknown}.
\end{cases}
$$
#### 6.3.4 方差比的置信区间
考虑枢轴估计 $\dfrac{S_1^2 / \sigma_1^2}{S_2^2 / \sigma_2^2} \sim F_{m - 1, n - 1}$
$$
\dfrac{\sigma_1^2}{\sigma_2^2} \in \left[ \dfrac{s_1^2}{s_2^2} F_{m - 1, n - 1}\left(1 - \alpha/2\right), \dfrac{s_1^2}{s_2^2} F_{m - 1, n - 1}\left(\alpha/2\right) \right]
$$
注意利用性质 $F_{a,b}(\alpha)=\dfrac{1}{F_{{b,a}}(1-\alpha)}$. 有的时候试卷不会给你这些信息.
#### 6.3.5 比例 $p$ 的区间估计
事件 $A$ 在每次试验中发生概率为 $p$, 若在 $n$ 次试验中发生了 $y_n$ 次, 则 $p$ 的 $1 - \alpha$ 置信区间 (Wilson 区间) 为
$$
p \in \dfrac{\hat{p} + \delta}{1 + 2\delta} \pm \dfrac{u_{\alpha/2} \sqrt{\hat{p}(1 - \hat{p})} + \delta / 2}{\sqrt{n}(1 + 2\delta)}
$$
其中 $\hat{p} = \dfrac{y_n}{n}$, $\delta = \dfrac{u_{\alpha/2}^2}{n}$.
一般来说估计 $p$ 置信区间需要 $np>5$, $n(1-p)>5$. 在实际中我们可以忽略 $\delta$, 即 Wald 区间
$$
p \in \hat{p} \pm \boxed{u_{\alpha/2}\sqrt{\dfrac{\hat{p}(1 - \hat{p})}{n}}}
$$
可以计算:
- 置信区间宽度 $w = 2u_{\alpha/2}\sqrt{\dfrac{\hat{p}(1 - \hat{p})}{n}}$ .
- 要求的样本量
$$
n = \dfrac{4 u_{{\alpha}/{2}}^2 \cdot \hat{p}(1 - \hat{p})}{w^2}
$$
*例:* 正态总体均值 $\mu$ 的置信上限在 $\sigma^2$ 已知时可以写为 $\bar{x} + \dfrac{\sigma}{\sqrt{n}} u_\alpha$.

### 6.4 自助法
#### 6.4.1 基本自助置信区间
在总体中抽取样本 $\{x_k\}$, 从样本中有放回地抽取一组样本量同样为 $n$ 的样本 $\{x_k^*\}$, 称为一个自助样本. 基于自助样本计算统计量 $\hat{\theta}$ 的值, 称为 $\hat{\theta}$ 的一个自助版本. 重复 $B$ 次, 在 $B$ 个自助版本中记 $\alpha/2$ 分位数为 $a$, $1 - \alpha/2$ 分位数为 $b$, 则 $\theta$ 的 $1 - \alpha$ 基本自助区间为
$$
[2\hat{\theta} - b, 2\hat{\theta} - a]
$$
#### 6.4.2 自助 t 置信区间
记自助版本 $\hat{\theta}^*$ 的标准差估计为
$$
\widehat{\mathrm{se}}_B(\hat{\theta}) = \sqrt{\dfrac{1}{B - 1} \sum_{i=1}^{B} (\hat{\theta}_i^* - \bar{\hat{\theta}}^*)^2}
$$
第 $b$ 个重复下的 "$T$ 类型" 为
$$
t^{(b)} = \dfrac{\hat{\theta}_b^* - \hat{\theta}}{\widehat{\mathrm{se}}_B(\hat{\theta}_b^*)}
$$
其中 $\widehat{\mathrm{se}}_B(\hat{\theta}_b^*)$ 是对第 $b$ 个自助样本再采用自助法生成 $R$ 个自助版本得到的 $\hat{\theta}_b^*$ 的标准差.

记 "$T$ 类型" 中的 $\alpha/2$ 分位数为 $t_a$, $1 - \alpha/2$ 分位数为 $t_b$, 则最终得到的 $1 - \alpha$ 自助 $t$ 置信区间为
$$
[\hat{\theta} - t_b \widehat{\mathrm{se}}_B(\hat{\theta}), \hat{\theta} - t_a \widehat{\mathrm{se}}_B(\hat{\theta})]
$$

### 6.5 置信限
"参数 $\theta$ 的置信系数为 $1 - \alpha$ 的置信上限是 $\overline{\theta}$ " 可表示为
$$
P(\overline{\theta} \geqslant \theta) = 1 - \alpha
$$
"参数 $\theta$ 的置信系数为 $1 - \alpha$ 的置信下限是 $\underline{\theta}$ " 可表示为
$$
P(\underline{\theta} \leqslant \theta) = 1 - \alpha
$$

---
## 7 假设检验
### 7.1 假设
#### 7.1.1 基本概念
1. 原假设 $H_0$, 备择假设 $H_1$.
2. 常见的假设: 两点假设, 双边假设, 单边假设.
3. 检验一个假设时用到的统计量称为假设统计量.
	 - 使假设得到接受的样本集合 (样本落在区域) 为接受域;
	 - 被拒绝的区域为拒绝域;
	 - 接受域和拒绝域的边界为临界值.
4. 功效函数: 根据样本 $X$ 所做的一个检验 $\Psi$, 对应的功效函数为
$$
\beta_\Psi(\theta) = P_\theta(\text{在检验 } \Psi \text{ 下假设 } H_0 \text{ 被否定的概率})
$$
5. 根据功效函数可以得到检验 $\Psi$ 的检验水平 $\alpha$:
$$
\beta_\Psi(\theta) \leqslant \alpha, \quad \forall \theta \in H_0
$$
#### 7.1.2 设立假设的原则
设立原假设和备择假设的两条原则
- 把已有的经过考验的结论或事实作为原假设 $H_0$;
- 把希望得到的结论放在备择假设 $H_1$, 希望能通过拒绝原假设得到希望得到的结论.

### 7.2 两类错误
#### 07.2.1 第一类错误 
- 现实里 $H_0$ 成立, 但检验 $\Psi$ 拒绝了 $H_0$, 则称为第一类错误, 即 "弃真错误".
- 犯错误的概率为 $\alpha$, 称为显著性水平, 是我们需要预先控制的量;
#### 7.2.2 第二类错误 
- 现实里 $H_{1}$ 成立, 但检验 $\Psi$ 接受了 $H_0$, 则称为第二类错误, 即 "存伪错误", 发生的概率为 $\beta$.
- 定义检验功效为 $\mathbb{P}=1-\beta$, 这就是检验出真的备择假设的能力.
- 可以把第一类错误和第二类错误理解为 "冤枉好 $H_{0}$" 和 "放过坏 $H_{0}$".

### 7.3 显著性检验
仅考虑第一类错误的检验称为显著性检验, 显著性检验的一般方法如下:
1. 求出未知参数 $\theta$ 的一个较优的点估计 $\hat{\theta}$;
2. 寻找一个检验统计量 $T(\hat{\theta}, U, \theta_0)$, 使得 $\theta = \theta_0$ 时 $T$ 的分布已知;
3. 根据备择假设的实际意义寻找 $T$ 的拒绝域;
4. 计算在原假设成立的条件下犯第一类错误的概率小于等于给定的显著性水平 $\alpha$, 得到一个临界值 ($T$ 在 $\theta = \theta_0$ 的 $\alpha$ 分位数), 确定拒绝域;
5. 根据已有数据计算检验统计量是否在拒绝域中;
6. 根据具体问题解释是否能拒绝原假设.

### 7.4 单个正态总体均值的检验
设定假设:
1. $H_0: \mu \geqslant \mu_0 \leftrightarrow H_1: \mu < \mu_0$, 左尾检验, 检测某量是否降低;
2. $H_0': \mu \leqslant \mu_0 \leftrightarrow H_1': \mu > \mu_0$, 右尾检验, 检验某量是否升高;
3. $H_0'': \mu = \mu_0 \leftrightarrow H_1'': \mu \neq \mu_0$, 双尾检验, 检验某量是否存在偏差
#### 7.4.1 当 $\sigma^2$ 已知
$$
Z = \dfrac{\sqrt{n}(\bar{X} - \mu_0)}{\sigma} \sim N(0, 1)
$$
水平为 $\alpha$ 的检验为:
- $\Psi$: 当 $Z < -u_\alpha$ 时拒绝 $H_0$, 否则不能拒绝 $H_0$;
- $\Psi'$: 当 $Z > u_\alpha$ 时拒绝 $H_0'$, 否则不能拒绝 $H_0'$;
- $\Psi''$: 当 $|Z| > u_{\alpha/2}$ 时拒绝 $H_0''$, 否则不能拒绝 $H_0''$.

![接受域](/Notes/excalidraw-svg/接受域.svg)

#### 7.4.2 当 $\sigma^2$ 未知
$$
T = \dfrac{\sqrt{n}(\bar{X} - \mu_0)}{S} \sim t_{n - 1}
$$
水平为 $\alpha$ 的检验为:
- $\Phi$: 当 $T <-t_{n - 1}(\alpha)$ 时拒绝 $H_0$, 否则不能拒绝 $H_0$;
- $\Phi'$: 当 $T > t_{n - 1}(\alpha)$ 时拒绝 $H_0'$, 否则不能拒绝 $H_0'$;
- $\Phi''$: 当 $|T| > t_{n - 1}\left(\alpha/2\right)$ 时拒绝 $H_0''$, 否则不能拒绝 $H_0''$.

> [!Warning]
> 下面不再写出详细的假设和检验, 只构造枢轴.

### 7.5 成组比较两个正态总体均值差
记 $\delta$ 为均值差.
#### 7.5.1 当 $\sigma^2$ 已知
$$
Z = \dfrac{\bar{X} - \bar{Y} - \delta}{\sigma \sqrt{\frac{1}{m} + \frac{1}{n}}} \sim N(0, 1)
$$
#### 7.5.2 当 $\sigma^2$ 未知
$$
T =\dfrac{\bar{X} - \bar{Y} - \delta}{S_T\sqrt{\frac{1}{m} + \frac{1}{n}}} \sim t_{m + n - 2}
$$
$S_{T}$ 为合并标准差, 定义见上.

### 7.6 成对比较两个正态总体均值差
构造新的样本 $Z_i = X_i - Y_i$, 并对 $Z$ 的均值做假设检验.

### 7.7 正态总体方差的检验
$$
\chi^2 = \dfrac{(n - 1) S^2}{\sigma_0^2} \sim \chi_{n - 1}^2
$$

### 7.8 两个正态分布总体方差比的检验
$$
F = \dfrac{S_1^2}{b S_2^2} \sim F_{m - 1, n - 1}
$$

### 7.9 比例 $p$ 的检验
设 $X$ 是 $B(1, p)$ 的一个样本, 关于 $p$ 设定假设 $p\ \Delta\ p_{0}$, 其中 $\Delta$ 表示单边或者双边:

考虑统计量 $X = \sum X_i \sim B(n, p)$, 由分布函数 $F_p(C) = \sum_{i=0}^{C} \binom{n}{i} p^i (1 - p)^{n - i}$. 常见的对应的三个检验方法为:
- $\psi$: 当 $X > C$ 时拒绝 $H_0$, 否则不能拒绝 $H_0$. 其中 $C$ 由下式决定:
$$
F_{p_0}(C) \geqslant 1 - \alpha;
$$
- $\psi'$: 当 $X < C'$ 时拒绝 $H_0'$, 否则不能拒绝 $H_0'$. 其中 $C'$ 由下式决定:
$$
F_{p_0}(C' - 1) \leqslant \alpha;
$$
- $\psi''$: 当 $X <C_1$ 或 $X> C_2$ 时拒绝 $H_0''$, 否则不能拒绝 $H_0''$. 其中 $C_1, C_2$ 由下式决定:
$$
F_{p_0}(C_1 - 1) \leqslant \alpha/2, \quad F_{p_0}(C_2) \geqslant 1 - \alpha/2.
$$
*例:* 以检验 $\psi$ 为例, 实际上 $C$ 作为整数不一定能取到, 即 $C$ 满足
$$
F_{p_0}(C) < 1 - \alpha < F_{p_0}(C + 1).
$$
一种常见的随机化检验是 $\psi_0$:
- 当 $X \leqslant C$ 时不拒绝 $H_0$;
- 当 $X > C + 1$ 时拒绝 $H_0$;
- 当 $X = C + 1$ 时, 从 $[0, 1]$ 中任取一个随机数 $u$, 若下式成立则拒绝 $H_0$, 否则不拒绝, 如下图所示:
$$
u > \dfrac{(1 - \alpha) - F_{p_0}(C)}{F_{p_0}(C + 1) - F_{p_0}(C)}
$$

![随机数落在此区间内](/Notes/excalidraw-svg/随机数落在此区间内.svg)


### 7.10 似然比的检验
考虑假设
$$
H_0: \theta \in \Theta_0 \leftrightarrow H_1: \theta \in \Theta_1 = \Theta \setminus \Theta_0
$$
设样本 $X$ 有联合概率密度函数 $f(x; \theta)$, 称下面统计量为上述假设的似然比:
$$
\mathrm{LR(x)} = \dfrac{\sup_{\theta \in \Theta} f(x; \theta)}{\sup_{\theta \in \Theta_0} f(x; \theta)}
$$
而一个似然比的检验 $\phi$ 可以写为: 当 $\mathrm{LR}(x) > c$ 时拒绝原假设 $H_0$, 否则不能拒绝 $H_0$. 其中常数 $c$ 由检验水平决定 (此时可以通过 $\mathrm{LR}(x)$ 的分布确定).

### 7.11 似然比的极限分布
1. $\Theta \subset \mathbb{R}^d$ 是开集;
2. $\Theta_0$ 是 $\Theta$ 的一个光滑子流形, 维度为 $d - t$;
相对于施加了 $t$ 个约束, $\dim \Theta - \dim \Theta_0 = t$, 则在原假设 $H_0$ 成立之下, 当样本量 $n \to \infty$ 时有
$$
2 \ln \mathrm{LR}(X) \xrightarrow{d} \chi_t^2
$$
*例:* 正态分布中设 $X_i \sim \mathcal{N}(\mu, \sigma^2)$, $\sigma^2$ 已知. 检验 $H_0: \mu = \mu_0$ 和 $H_1: \mu \neq \mu_0$. 可知 $\Theta = \mathbb{R}$, $\dim = 1$; $\Theta_0 = \{\mu_0\}$, $\dim = 0$, 故 $t = 1$.
故似然比:
$$
\mathrm{LR} = \frac{\sup_{\mu} L(\mu)}{L(\mu_0)} = \exp\left( \frac{n}{2\sigma^2} (\bar{x} - \mu_0)^2 \right)
$$
所以:
$$
2 \ln \mathrm{LR} = \frac{n}{\sigma^2} (\bar{x} - \mu_0)^2 = \left( \frac{\bar{x} - \mu_0}{\sigma / \sqrt{n}} \right)^2 \sim \chi^2_1
$$
这与 $Z^2 \sim \chi^2_1$ 一致.

### 7.12 p 值
抽象地定义 $p$ 值为
$$
P(\text{得到比当前}\ T\ \text{更极端的值} \mid H_0 \text{ 成立})
$$
对应的检验可以写为 $\phi$: 当 $p$ 值 $< \alpha$ 时, 拒绝原假设.

*例:* 正态总体均值的检验 $H_0: \mu = 2 \leftrightarrow H_1: \mu > 2$, 方差 $\sigma^2 = 1$ 已知, 当前样本 $X$ 的均值为 $3.5$, 考虑检验统计量 $T = \dfrac{\sqrt{n}(\bar{X} - 2)}{1}$, 当前样本下检验统计量为 $t_{\text{obs}} = 3.5$, 故对应的 $p$ 值为
$$
P(T \geqslant t_{\text{obs}} \mid H_0) = 1 - \Phi(t_{\text{obs}})
$$
其中 $H_0$ 即代表 $\mu = 2$, 我们已代入检验统计量中.

---
## 8 非参数假设检验
### 8.1 基础概念
我们通常用卡方检验一组数据的拟合优度.
#### 8.1.1 自由度
定义为 $\mathrm{dof}=n-1-\lambda$, 其中 $n$ 为类别的个数, $\lambda$ 为未知参数的个数.
#### 8.1.2 卡方统计量
$$
\chi^{2}=\sum_{i=1}^k \dfrac{({O_{i}-E_{i}})^{2}}{E_{i}}
$$
其中 $O_{i}$ 是观测频数, $E_{i}$ 是期望.

### 8.2 理论分布完全已知 且 有限个取值
总体 $X$ 的值域为 $\{a_1, a_2, \ldots, a_k\}$, 抽取一个样本量为 $n$ 的简单样本, 其中有 $n_i$ 次取 $a_i$, 则
$$
Z =\sum_{i=1}^{k} \left[\dfrac{(n_i-n p_{i})^{2}}{n p_{i}}\right]=\sum_{i=1}^{k} \left(\dfrac{n_i^2}{n p_i}\right) - n
$$
- 原假设 $H_0$: 拟合完全吻合理论分布 $\{p_{1},p_{2}\dots p_{n}\}$;
- 备择假设 $H_1$: 至少有一个不吻合.

当 $n \to \infty$. $Z$ 的分布趋于自由度为 $(k - 1)$ 的 $\chi^2$ 分布. 对应的检验写为:
$$
\phi: \text{当}\ Z > \chi_{k - 1}^2(\alpha)\ \text{时拒绝}\ H_0,\ \text{否则不能拒绝}\ H_0.
$$
同时定义数据对理论分布的 "拟合优度":
$$
p(Z_0) = P(Z \geqslant Z_0) = 1 - F_{\chi_{k - 1}^2}(Z_0)
$$
### 8.3 理论分布有类型已知 但 含有有限个未知参数
总体 $X$ 的值域为 $\{a_1, a_2, \ldots, a_k\}$, 但含有 $r$ 个未知参数 $\theta_1, \theta_2, \ldots, \theta_r$($r < k - 1$). 抽取一个样本量为 $n$ 的简单样本, 其中有 $n_i$ 次取 $a_i$, 则
$$
Z = \sum_{i=1}^{k} \dfrac{n_i^2}{n \hat{p}_i} - n
$$
原假设 $H_0': P(X = a_i) = p_i(\theta_1, \theta_2, \ldots, \theta_r)$ 成立时, 当 $n \to \infty$, $Z$ 的分布趋于自由度为 $(k - r - 1)$ 的 $\chi^2$ 分布. 对应的检验写为:
$$
\phi: \text{当}\ Z > \chi_{k - r - 1}^2(\alpha)\ \text{时拒绝}\ H_0,\ \text{否则不能拒绝}\ H_0
$$

### 8.4 列联表的卡方独立性检验
$A$ 有 $a$ 个水平,$B$ 有 $b$ 个水平. 从总体中抽取 $n$ 个独立样本, 记录其 $(A, B)$ 取值, 整理为 $a \times b$ 列联表:

|          | $B_1$         | $\cdots$ | $B_b$         | 行和                           |
| -------- | ------------- | -------- | ------------- | ---------------------------- |
| $A_1$    | $n_{11}$      | $\cdots$ | $n_{1b}$      | $n_{1\cdot} = \sum_j n_{1j}$ |
| $\vdots$ | $\vdots$      | $\ddots$ | $\vdots$      | $\vdots$                     |
| $A_a$    | $n_{a1}$      | $\cdots$ | $n_{ab}$      | $n_{a\cdot} = \sum_j n_{aj}$ |
| 列和       | $n_{\cdot 1}$ | $\cdots$ | $n_{\cdot b}$ | $n = \sum_{i,j} n_{ij}$      |

原假设 $H_0$: $A$ 与 $B$ 独立, 即:
$$
  \mathbb{P}(A = A_i,\ B = B_j) = \mathbb{P}(A = A_i) \cdot \mathbb{P}(B = B_j), \quad \forall i,j.
$$
备择假设 $H_1$: $A$ 与 $B$ 不独立.
#### 8.4.1 Pearson 卡方统计量
标准形式:
$$
\chi^2 = \sum_{i=1}^{a} \sum_{j=1}^{b} \frac{(O_{ij} - E_{ij})^2}{E_{ij}}
= \sum_{i=1}^{a} \sum_{j=1}^{b} \frac{\left(n_{ij} - \dfrac{n_{i\cdot} n_{\cdot j}}{n}\right)^2}{\dfrac{n_{i\cdot} n_{\cdot j}}{n}}
$$
等价于:
$$
Z = \sum_{i=1}^{a} \sum_{j=1}^{b} \frac{(n n_{ij} - n_{i\cdot} n_{\cdot j})^2}{n \, n_{i\cdot} n_{\cdot j}} = \chi^2.
$$
在 $H_0$ 成立且 $n \to \infty$ 时:
$$
\chi^2 \xrightarrow{d} \chi^2_{(a-1)(b-1)}.
$$
#### 8.4.2 自由度
由于每一行, 每一列消去一个自由度, $\mathrm{dof}=(a-1)(b-1)$.
#### 8.4.3 检验
- 计算观测统计量 $\chi^2_{\text{obs}}$;
- 查表得临界值 $\chi^2_{(a-1)(b-1)}(\alpha)$;
- 决策:
  - 若 $\chi^2_{\text{obs}} > \chi^2_{(a-1)(b-1)}(\alpha)$, 拒绝 $H_0$, 认为 $A$ 与 $B$ 相关;
  - 否则, 不拒绝 $H_0$.

---
最后: 不要认为看完了笔记就掉以轻心, 切记刷往年真题. 并且十分建议刷考研数一的概率论真题.
祝大家考试顺利.
![[最后的台词.jpg|center|600]]

[^1]: 指 Qwen, 撰写笔记时的版本号为 Qwen-3Max.
[^2]: 泊松过程 (Poisson process) 是一个计数过程 $\{N(t),\, t \ge 0\}$, 满足 ① $N(0)=0$；② 独立增量性 (任意不相交时间区间内的事件数相互独立); ③ 平稳增量性; ④ 每个长度为 $t$ 的区间内事件数服从参数为 $\lambda t$ 的泊松分布 (即 $\mathbb{P}(N(t+s)-N(s)=k)=\frac{(\lambda t)^k e^{-\lambda t}}{k!}$). 等价地, 其事件间隔时间序列 $\{X_n\}$ 是独立同分布的指数随机变量 $X_n \sim \mathrm{Exp}(\lambda)$, 从而第 $n$ 次事件发生时刻 $T_n = \sum_{i=1}^n X_i \sim \mathrm{Gamma}(n, \lambda)$. 该过程具有无记忆性, 且在给定 $N(t)=n$ 的条件下, $n$ 个事件的发生时刻在 $[0,t]$ 上的联合分布等同于 $n$ 个独立 $\mathcal{U}(0,t)$ 变量的顺序统计量.
[^3]: 速率参数化 , $\beta$ 为 rate.
[^4]:这实际上和 Copula 理论相关. Copula 函数指的是一类把边缘分布 $u$, $v$ 变成联合分布的函数的函数 ($[0,1]^{2}\to[0,1]$). 独立性对应的 Independence Copula ($C(u,v)=uv$) 只是其中一类能保证相关系数为 $0$ 的 Copula 函数. 还有其他诸如 Gauss Copula ($C_\rho^{\text{Gauss}}(u, v) = \Phi_2\big(\Phi^{-1}(u), \Phi^{-1}(v); \rho\big)$) 等等多种函数, 能够构造一些不独立但相关系数为 $0$ 的联合分布的方法. 选择题里不要写错了哦!
[^5]: 显然在哪?
[^6]: 若方差不同, 则使用 Welch–Satterthwaite 近似.
