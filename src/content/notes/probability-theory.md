---
order: 1
title: "Q 酱的概统笔记（概率论）"
folder: "概率统计"
tags: []
created: "2026-01-06"
updated: "2026-07-21"
pdf: "files/Q 酱的概统笔记 v2.3.pdf"
summary: "从古典概率和条件概率出发，介绍随机变量、常见分布与数字特征，最后讨论大数定律和中心极限定理。"
---
$$
\begin{gather} 
\textbf{因 果 交 流 电 灯}\\
\because \quad \therefore \quad \sim \quad \otimes
\end{gather}
$$
本概统笔记由 23 级物理学院于洪飞学长的 `Yu的概统笔记` 扩充而来, 进行重排版和适当删改. 同时感谢 q 酱[^1]在撰写此笔记过程中的巨大贡献.

后续可能的更新以及其他笔记会放在我的个人网站 https://sulcop5.github.io/ 上. 欢迎各位同学阅读.
![[早上好, 电灯酱.jpg|200]]

---
# 概率论
科大的*概率论与数理统计*这门课程中的概率论部分不依赖于 Kolmogorov 公理和测度论, 无需严格的数学, 仍属于初等概率论的范畴. 对于严格的分析语言感兴趣的同学可以自行阅读数学系的概率论教材.
## 1 古典模型
常用原理有: 加法原理, 乘法原理. 注意下面的 $0! =1$.
### 1.1 常规模型
从含有 $n$ 个元素的盒子中:
- 有放回, 可重复排列: $n^r$;
- 无放回, 不重复排列: $P_n^r = \dfrac{n!}{(n-r)!}$ (排列数). 特别地, 当 $r = n$ 时称为全排列;
- 不放回地选取 $r$ 个元素的组合有 $C_n^r = \dfrac{n!}{r!(n - r)!}$ 种 (组合数);
- 有放回地选取 $r$ 个元素的组合有 $C_{n + r - 1}^{r}$ 种 (重复组合数).

### 1.2 盒子模型
把 $r$ 个球放到不同编号的 $n$ 个盒子中:

| 球   | 盒子  | 容量         | 公式                  | 名称                |
| --- | --- | ---------- | ------------------- | ----------------- |
| 可辨  | 可辨  | 无限制        | $n^r$               | 有放回排列 / 函数个数      |
| 可辨  | 可辨  | 每盒 $\le 1$ | $A_n^r$             | 无放回排列 ($r \le n$) |
| 不可辨 | 可辨  | 无限制        | $C_{n + r - 1}^{r}$ | 重复组合              |
| 不可辨 | 可辨  | 每盒 $\le 1$ | $C_{n}^r$           | 普通组合 ($r \le n$)  |

### 1.3 多组组合
把 $n$ 个不同的元素分为有序的 $k$ 个部分, 并且要求第 $i$ 部分有 $r_i$ 个元素, 不同的分法个数为 $\dfrac{n!}{r_1! r_2! \ldots r_k!}$ (多项式系数).

### 1.4 二项式定理
根据上节可知:
$$
(x_{1} + \cdots + x_{k})^n
=\sum_{\sum r_{i}=n,\ r_{i}\geq 0} \dfrac{n!}{r_{1}!\cdots r_{k}!}x_{1}^{r_{1}}\cdots x_{k}^{r_{k}}
$$

---
## 2 概率的性质
1. $P(\varnothing) = 0$;
2. 有限可加性:
$$
P\left(\bigcup^{n}_{i=1}A_{i} \right) = \sum_{i=1}^{n}P(A_{i}), \quad \text{when}\ A_{i}\cap A_{j}=\varnothing\ (i\neq j)
$$
3. $P(\bar{A}) = 1 - P(A)$, 其中 $\bar{A}=A^{c}=\Omega \setminus A$;
4. 容斥原理:
$$
P\left(\bigcup_{k=1}^{n} A_k\right) = \sum_{m=1}^{n} (-1)^{m-1} \sum_{1 \leqslant i_1 < \cdots < i_m \leqslant n} P(A_{i_1} \cap \cdots \cap A_{i_m})
$$
5. 次可加性:
$$
P\left(\bigcup_{n=1}^{\infty} A_n\right) \leqslant \sum_{n=1}^{\infty} P(A_n)
$$
6. 连续性:
   - 下连续性: 若 $A_1 \subseteq A_2 \subseteq \cdots$, 则:
$$
P\left(\bigcup_{n=1}^{\infty} A_n \right) = \lim_{n \to \infty} P(A_n)
$$
   - 上连续性: 若 $A_1 \supseteq A_2 \supseteq \cdots$, 则:
$$
P\left(\bigcap_{n=1}^{\infty} A_n \right) = \lim_{n \to \infty} P(A_n)
$$

---
## 3 条件概率
### 3.1 基本性质
1. 定义: $P(A \mid B) = \dfrac{P(AB)}{P(B)}$.
2. 乘法公式: $P(AB) = P(A) P(B \mid A)$, 归纳可得
$$
P(A_1 A_2 \ldots A_n) = P(A_1) P(A_2 \mid A_1) \ldots P(A_n \mid A_1 A_2 \ldots A_{n-1})
$$
### 3.2 全概率公式
若 $\{B_n\}$ 是样本空间的一个完备事件群 (无交, 并为 $\Omega$), 则有
$$
P(A) = \sum_{i=1}^{n} P(A \mid B_i) P(B_i)
$$

![全概率公式](/Notes/excalidraw-svg/全概率公式.svg)

直观理解, $P(\mathrm{red})=\sum P(\text{色々})$.

### 3.3 Bayes 公式
若 $\{B_n\}$ 是样本空间的一个完备事件群 (无交, 并为 $\Omega$), 则有
$$
P(B_i \mid A) = \dfrac{P(B_i A)}{P(A)} = \dfrac{P(A \mid B_i) P(B_i)}{\sum_{j=1}^{n} P(A \mid B_j) P(B_j)}
$$

![贝叶斯](/Notes/excalidraw-svg/贝叶斯.svg)

直观理解, 我们已知小蓝方块占大蓝方块的比例. 于是先用左边的图计算出每个小方块的面积, 再用右边的图计算出 $A$ 条件下小红方块占大红方块的面积比例.

### 3.4 独立性
定义: 两个事件满足 $P(AB) = P(A) P(B)$, 则称 $A, B$ 相互独立. 更一般地, 若
$$
P\left(\bigcap_{i=1}^{n} A_i\right) = \prod_{i=1}^{n} P(A_i)
$$
则称这些事件相互独立. 等价命题有:
- $P(B \mid A) = P(B)$;
- $A$ 或 $\bar{A}$ 与 $B$ 或 $\bar{B}$ 相互独立. 更一般地, 令 $\tilde{A}_i = A_i$ 或 $\bar{A}_i$, 有
$$
P\left(\bigcap_{i=1}^{n} \tilde{A}_i\right) = \prod_{i=1}^{n} P(\tilde{A}_i)
$$

---
## 4 随机变量
### 4.1 离散型随机变量
#### 4.1.1 概率质量函数 (PMF)
如果随机变量 $X$ 只能取有限多个或可数多个值, 那么称 $X$ 为离散型随机变量. 设 $\{x_k\}$ 为 $X$ 所有取值的集合, 则称
$$
P(X = x_k) = p_k
$$
为离散型随机变量 $X$ 的分布律或概率质量函数.

### 4.2 连续型随机变量
#### 4.2.1 累积分布函数 (CDF)
设 $X$ 为一随机变量, $x \in \mathbb{R}$, 称
$$
F(x) = P(X \leqslant x)
$$
为随机变量 $X$ 的 (累积) 分布函数.
#### 4.2.2 概率密度函数 (PDF)
若存在可积的非负函数 $f(x) \geqslant 0$, 使得
$$
\forall x \in \mathbb{R}, \quad F(x) = \int_{-\infty}^{x} f(t) \mathop{}\!\mathrm{d}t
$$
则称 $X$ 为连续型随机变量, $f(x)$ 称为分布函数或概率密度函数, 记为 $X \sim f(x)$.
#### 4.2.3 概率密度函数的性质
- 恒为非负;
- $\int_{-\infty}^{+\infty} f(x) \mathop{}\!\mathrm{d}x = 1$;
- 对任意可测集 $A \subseteq \mathbb{R}$, 有
$$
P(X \in A) = \int_A f(x) \mathop{}\!\mathrm{d}x
$$
- 若 $f(x)$ 在 $x_0$ 连续, 则有 $F'(x_0) = f(x_0)$;
- $\forall x \in \mathbb{R}$, $P(X = x) = 0$.
#### 4.2.4 分布的复合
设 $X \sim f(x)$, 随机变量 $Y = g(X)$, 则有
$$
F_Y(y) = \int_{g(x) \leqslant y} f(x) \mathop{}\!\mathrm{d}x
$$
若在 $\mathbb{R}$ 严格单调且反函数可导时, 设 $X = h(Y)$, 则有
$$
f_{Y}(y)=f(h)|h'|
$$
若 $g(x)$ 在各个区间 $I_i$ 上分别严格单调, 则有
$$
f_Y(y) = \sum_i f(h) \left| h' \right| \cdot \mathbf{1}_{I_i}(y)
$$

---
## 5 一维随机变量的数字特征
### 5.1 期望
#### 5.1.1 定义
离散型随机变量 $X$ 的期望
$$
E(X) = \sum_{k \geqslant 1} x_k p_k \leqslant \infty
$$
连续型随机变量 $X \sim f(x)$ 的期望
$$
E(X) = \int_{\mathbb{R}} x f(x) \mathop{}\!\mathrm{d}x \leqslant \infty
$$
#### 5.1.2 期望的性质
- 线性性;
- 相互独立随机变量: 可乘性;
- 条件期望: 称下式为给定 $X = x$ 时随机变量 $Y$ 的条件期望
$$
E(Y \mid X = x) = \int_{\mathbb{R}} y f_{Y \mid X}(y \mid x) \mathop{}\!\mathrm{d}y
$$
- 全期望公式: $E(Y \mid X)$ 是关于 $X$ 的随机变量, 且满足
$$
E(E(Y \mid X)) = E(Y)
$$
#### 5.1.3 期望的复合
类比 $E(x)=\int \boxed{x}f(x)\mathop{}\!\mathrm{d}x$, 若我们要求一个变量 $y=y(x)$ 的期望, 有:
$$
E(Y)=\int \boxed{y(x)}f(x)\mathop{}\!\mathrm{d}x
$$
离散则类比 $E(x)=\sum k\cdot P(x=k)$ 有:
$$
E(Y)=\sum y(k)\cdot P(x=k)
$$

### 5.2 位置统计量
#### 5.2.1 中位数
随机变量 $X \sim F(x)$, 中位数 $m$ 满足:
$$
P(X \geqslant m) = 1 - F(m - 0) \geqslant \dfrac{1}{2}, \quad P(X \leqslant m) = F(m) \geqslant \dfrac{1}{2}
$$
可以不唯一.
#### 5.2.2 众数
使得随机变量 $X$ 的概率质量函数 (PMF, $X$ 离散时) 或概率密度函数 (PDF, $X$ 连续时) 达到最大的常数 $m_d$ 称为众数.
可以不唯一.
#### 5.2.3 分位数
- $p$ 分位数: 设 $p \in (0, 1)$, 随机变量 $X$ 的 $p$ 分位数 $Q_p$ 定义为
$$
P(X \leqslant Q_p) \geqslant p, \quad P(X \geqslant Q_p) \geqslant 1 - p
$$
- 内四分位距: $\mathrm{IQR} = Q_{0.75} - Q_{0.25}$.

### 5.3 矩
#### 5.3.1 定义
随机变量 $X$, 满足 $E(|X|^k) < \infty$, 则称 $E(X - c)^k$ 为 $X$ 关于 $c$ 的 $k$ 阶矩; 称 $\alpha_k = E(X^k)$ 为 $X$ 的 $k$ 阶原点矩; 称 $\mu_k = E((X - E(X))^k)$ 为 $X$ 的 $k$ 阶中心矩.
#### 5.3.2 矩母函数
随机变量 $X$ 的矩母函数 (MGF) 定义为
$$
M_X(s) = E(e^{sX})
$$
矩母函数唯一决定随机变量分布. 其具有许多优秀的性质:
- 考虑拉普拉斯变换: $M_{X}(-s)=\mathcal{L} \left\{ f_{X} \right\}(s)$;
- 其在 $t=0$ 处的 $n$ 阶导数即为 $X$ 的 $n$ 阶原点矩;
- 独立随机变量相加的分布, 其矩母函数相乘.

### 5.4 方差和标准差
#### 5.4.1 定义
随机变量 $X$ 关于其均值 $\mu$ 的二阶中心矩称为 $X$ 的方差
$$
\sigma^2 = \operatorname{Var}(X) = E[(X - \mu)^2]
$$
方差的算术平方根称为 $X$ 的标准差
$$
\sigma = \sqrt{\operatorname{Var}(X)}
$$
对于连续变量而言
$$
\operatorname{Var}(X)=\int_{-\infty}^{+\infty} (x-\mu)^{2}f(x)\mathop{}\!\mathrm{d}x
$$
#### 5.4.2 性质
- 平方的均值减均值的平方: $\operatorname{Var}(X) = E(X^2) - E(X)^2$;
- 伸缩: $\operatorname{Var}(cX) = c^2 \operatorname{Var}(X)$;
- 平移不变: $\operatorname{Var}(X + d) = \operatorname{Var}(X)$;
- 可加性: 独立随机变量, 和的方差等于方差的和;
- $\operatorname{Var}(X) \leqslant E[(X - c)^2]$, 当且仅当 $c = E(X)$ 时取等.

### 5.5 不等式们
- 马尔可夫不等式: 若随机变量 $X \geqslant 0$, 则
$$
\forall \varepsilon > 0, \quad P(X \geqslant \varepsilon) \leqslant \dfrac{E(X)}{\varepsilon}
$$
- 切比雪夫不等式: 若方差和均值均存在, 则
$$
P(|x-\mu| >k\sigma)\leq \dfrac{1}{k^{2}}
$$

---
## 6 常见离散分布

### 6.1 伯努利分布
伯努利分布 (Bernoulli distribution) 描述单次二元试验的结果. 其 PMF 为
$$
\mathbb{P}(X = x; p) = p^x (1 - p)^{1 - x}, \quad x \in \{0, 1\},\ p \in (0, 1)
$$
记作 $X \sim \mathrm{Bernoulli}(p)$. 支撑集为 $\{0, 1\}$.
#### 6.1.1 均值与方差
其 $\mathbb{E}[X] = p$, $\operatorname{Var}(X) = p(1 - p)$.

### 6.2 二项分布
二项分布 (Binomial distribution) 描述 $n$ 次独立伯努利试验中成功次数的分布. 其 PMF 为
$$
\mathbb{P}(X = k; n, p) = \binom{n}{k} p^k (1 - p)^{n - k}, \quad k = 0, 1, \dots, n
$$
记作 $X \sim \mathrm{Binomial}(n, p)$. 支撑集为 $\{0, 1, \dots, n\}$.
#### 6.2.1 均值与方差
其 $\mathbb{E}[X] = np$, $\operatorname{Var}(X) = np(1 - p)$.
#### 6.2.2 性质
- 再生性: 若 $X \sim \mathrm{Bin}(n_1, p)$,$Y \sim \mathrm{Bin}(n_2, p)$ 且 $X \perp Y$, 则 $X + Y \sim \mathrm{Bin}(n_1 + n_2, p)$;
- Poisson 逼近定理
	设一族随机变量 $X_n \sim B(n, p_n)$, 若当 $n \to \infty$ 时, $n p_n \to \lambda > 0$, 则有
$$
\lim_{n \to \infty} P(X_n = k) = \dfrac{\lambda^k}{k!} e^{-\lambda}
$$
	实际应用中, $n \geqslant 30$ 且 $n p_n \leqslant 5$ 时即可应用.

### 6.3 几何分布
几何分布 (Geometric distribution) 描述独立重复伯努利实验首次成功所需的试验次数 (或失败次数). 常见定义如下
- 版本一 (首次成功所需总试验次数)
$$
\mathbb{P}(X = k; p) = (1 - p)^{k - 1} p, \quad k = 1, 2, \dots
$$
- 版本二 (首次成功前的失败次数)
$$
\mathbb{P}(X = k; p) = (1 - p)^k p, \quad k = 0, 1, 2, \dots
$$
记作 $X \sim \mathrm{Geom}(p)$. 支撑集依定义分别为 $\{1, 2, \dots\}$ 或 $\{0, 1, 2, \dots\}$.
#### 6.3.1 均值与方差
- 版本一: $\mathbb{E}[X] = \dfrac{1}{p}$, $\operatorname{Var}(X) = \dfrac{1 - p}{p^2}$;
- 版本二: $\mathbb{E}[X] = \dfrac{1 - p}{p}$, $\operatorname{Var}(X) = \dfrac{1 - p}{p^2}$.
#### 6.3.2 性质
- 唯一具有无记忆性的离散分布
$$
\mathbb{P}(X > s + t \mid X > s) = \mathbb{P}(X > t), \quad s, t \in \mathbb{N}_0.
$$

### 6.4 负二项分布
负二项分布 (Negative binomial distribution) 描述第 $r$ 次成功出现时的失败次数. 其 PMF 为
$$
\mathbb{P}(X = k; r, p) = \binom{k + r - 1}{r - 1} p^r (1 - p)^k, \quad k = 0, 1, 2, \dots
$$
记作 $X \sim \mathrm{NB}(r, p)$, 其中 $r \in \mathbb{N}^+$, $p \in (0, 1)$. 支撑集为 $\mathbb{N}_0$.
#### 6.4.1 均值与方差
其 $\mathbb{E}[X] = \dfrac{r(1 - p)}{p}$, $\operatorname{Var}(X) = \dfrac{r(1 - p)}{p^2}$.
#### 6.4.2 性质
- 当 $r = 1$ 时退化为几何分布 (版本二);
- 可视为 $r$ 个独立同分布的几何分布 (版本二) 之和, 所以方差为其 $r$ 倍.

### 6.5 泊松分布
泊松分布 (Poisson Distribution) 常用于描述单位时间内稀有事件的发生次数. 其 PMF 为
$$
\mathbb{P}(X = k; \lambda) = \frac{\lambda^k e^{-\lambda}}{k!}, \quad k\in \mathbb{N}_{0},\ \lambda > 0
$$
记作 $X \sim \mathrm{Pois}(\lambda)$. 支撑集为 $\mathbb{N}_0 = \{0, 1, 2, \dots\}$.
![[泊松分布.svg|center|500]]
#### 6.5.1 均值与方差
其 $\mathbb{E}[X] = \lambda$, $\operatorname{Var}(X) = \lambda$.
#### 6.5.2 性质
- 再生性: 若 $X \sim \mathrm{Pois}(\lambda_1)$, $Y \sim \mathrm{Pois}(\lambda_2)$ 且 $X \perp Y$, 则 $X + Y \sim \mathrm{Pois}(\lambda_1 + \lambda_2)$.
- 泊松近似: 当 $n \to \infty$, $p \to 0$, $np \to \lambda$ 时, $B(n, p) \xrightarrow{d} \mathrm{Pois}(\lambda)$.
#### 6.5.3 与泊松过程的联系
若事件按强度 $\lambda$ 的泊松过程[^2]发生，则单位时间内的事件数服从 $\mathrm{Pois}(\lambda)$; 事件间隔时间服从 $\mathrm{Exp}(\lambda)$.

### 6.6 超几何分布
超几何分布 (Hypergeometric distribution) 描述无放回抽样中成功次数的分布. 其 PMF 为
$$
\mathbb{P}(X = k; N, K, n) = \frac{\binom{K}{k} \binom{N - K}{n - k}}{\binom{N}{n}}, \quad \max(0, n + K - N) \le k \le \min(n, K)
$$
记作 $X \sim \mathrm{Hypergeometric}(N, K, n)$, 其中 $N$ 为总体大小, $K$ 为总体中成功数, $n$ 为抽样数. 支撑集为整数区间 $[\max(0, n + K - N), \min(n, K)]$.
#### 6.6.1 均值与方差
其 $\mathbb{E}[X] = n \cdot \dfrac{K}{N}$, $\operatorname{Var}(X) = n \cdot \dfrac{K}{N} \cdot \left(1 - \dfrac{K}{N}\right) \cdot \dfrac{N - n}{N - 1}$.
#### 6.6.2 性质
- 当 $N \to \infty$ 且 $K/N \to p$ 固定时, 超几何分布趋近于 $\mathrm{Bin}(n, p)$;
- 方差中的因子 $\dfrac{N - n}{N - 1}$ 称为有限总体校正因子 (finite population correction).

### 6.7 离散均匀分布
离散均匀分布 (Discrete uniform distribution) 在有限整数集上等概率取值. 设支撑集为 $\{a, a+1, \dots, b\}$, 其中 $a, b \in \mathbb{Z}$, $a \le b$. 其 PMF 为
$$
\mathbb{P}(X = k) = \frac{1}{b - a + 1}, \quad k = a, a+1, \dots, b
$$
记作 $X \sim \mathrm{Uniform}\{a, \dots, b\}$.
#### 6.7.1 均值与方差
其 $\mathbb{E}[X] = \dfrac{a + b}{2}$, $\operatorname{Var}(X) = \dfrac{(b - a + 1)^2 - 1}{12}$.
#### 6.7.2 性质
- 是对称分布;
- 若 $a = 1$, $b = n$, 常用于模拟公平骰子.

---
## 7 常见连续分布
### 7.1 正态分布
正态分布也称 Gauss 分布, 为统计学最常见的分布之一. 其 PDF 为
$$
  f(x; \mu, \sigma^2) = \frac{1}{\sqrt{2\pi\sigma^2}} \exp\!\left( -\frac{(x - \mu)^2}{2\sigma^2} \right), \quad x \in \mathbb{R}
$$
记作 $X \sim \mathcal{N}(\mu, \sigma^2)$. 支撑集为 $\mathbb{R}$.
![[正态分布.svg|center|500]]
#### 7.1.1 均值与方差
其 $\mathbb{E}[X] = \mu$, $\operatorname{Var}(X) = \sigma^2$.
#### 7.1.2 性质
- 线性变换: $aX + b \sim \mathcal{N}(a\mu + b, a^2\sigma^2)$.
- 再生性: $\sum_{i=1}^n X_i \sim \mathcal{N}\!\left( \sum \mu_i,\, \sum \sigma_i^2 \right)$.

### 7.2 均匀分布
均匀分布 (Uniform Distribution) 在区间 $[a, b]$ 上具有恒定密度. 其 PDF 为
$$
f(x; a, b) = \frac{1}{b - a}, \quad x \in [a, b]
$$
记作 $X \sim \mathcal{U}(a, b)$. 支撑集为 $[a, b]$.
#### 7.2.1 均值与方差
其 $\mathbb{E}[X] = \dfrac{a + b}{2}$, $\operatorname{Var}(X) = \dfrac{(b - a)^2}{12}$.
#### 7.2.2 相加
- 区间长度相等的两个均匀分布相加, 是三角分布;

![三角分布](/Notes/excalidraw-svg/三角分布.svg)

- 若两个均匀分布分别为 $U_{1}(a,a+d)$, $U_{2}(b,b+d)$, 则相加为 $\mathrm{Triangle}(a+b,a+b+2d,a+b+d)$.
- 多个均匀分布相加, 是 Irwin-Hall 分布.

### 7.3 指数分布
指数分布 (Exponential Distribution) 常用于描述等待时间. 其 PDF 为
$$
f(x; \lambda) = \lambda e^{-\lambda x}, \quad x \geq 0,\ \lambda > 0
$$
记作 $X \sim \mathrm{Exp}(\lambda)$. 支撑集为 $[0, \infty)$.
![[指数分布.svg|center|500]]
#### 7.3.1 均值与方差
其 $\mathbb{E}[X] = \dfrac{1}{\lambda}$, $\operatorname{Var}(X) = \dfrac{1}{\lambda^2}$.
#### 7.3.2 性质
无记忆性: $P(X> s + t \mid X > s) = P(X > t)$.
#### 7.3.3 和与差
- 和 $\sum X_{i}$ 满足下面的伽马分布.
- 差 $D=X-Y$ 满足 Laplace 分布:
$$
f_D (d) = \frac{\lambda}{2} e^{-\lambda |d|}, \quad d \in \mathbb{R}
$$

### 7.4 伽马分布
伽马分布 (Gamma Distribution) 是指数分布与卡方分布的推广. 其 PDF 为
$$
f(x; \alpha, \beta) = \frac{\beta^\alpha}{\Gamma(\alpha)} x^{\alpha - 1} e^{-\beta x}, \quad x > 0,\ \alpha > 0,\ \beta > 0
$$
记作 $X \sim \operatorname{Gamma}(\alpha, \beta)$.[^3] 支撑集为 $(0, \infty)$.
#### 7.4.1 均值与方差
其 $\mathbb{E}[X] = \dfrac{\alpha}{\beta}$, $\operatorname{Var}(X) = \dfrac{\alpha}{\beta^2}$.
#### 7.4.2 性质
- $k\cdot\operatorname{Gamma}(\alpha, \beta)\to\operatorname{Gamma}(\alpha, \dfrac{\beta}{k})$;
- $n$ 个伽马相加: $\sum^n \operatorname{Gamma}(\alpha, \beta)\to \operatorname{Gamma}(n\alpha, \beta)$
#### 7.4.3 特例
- $\alpha = 1$: 退化为 $\mathrm{Exp}(\beta)$;
- $\alpha = \dfrac{k}{2},\ \beta = \dfrac{1}{2}$: 得卡方分布 $\chi_{k}^2$.
- 注意 $\alpha=0$ 的时候不是 Laplace 分布.

### 7.5 柯西分布
柯西分布用于构造正态分布的比.
$$
f(x; x_0, \gamma) = \frac{1}{\pi \gamma} \cdot \frac{1}{1 + \left( \dfrac{x - x_0}{\gamma} \right)^2}, \quad x \in \mathbb{R}
$$
记作 $X \sim \mathrm{Cauchy}(x_0, \gamma)$, 其中 $x_0 \in \mathbb{R}$ 为位置参数, $\gamma > 0$ 为尺度参数. 支撑集为 $\mathbb{R}$.

上面这个有点难记, 标准柯西分布取 $x_0 = 0$, $\gamma = 1$, 即
$$
f(x) = \frac{1}{\pi (1 + x^2)}.
$$
#### 7.5.1 均值与方差
均值与方差均不存在, 中位数与众数均为 $x_0$.
#### 7.5.2 性质
再生性: $\mathrm{Cauchy}(x_{1},\gamma_{1})+\mathrm{Cauchy}(x_{2},\gamma_{2})=\mathrm{Cauchy}(x_{1}+x_{2},\gamma_{1}+\gamma_{2})$.
#### 7.5.3 构造方式
- 若 $\Theta \sim \mathrm{Uniform}(-\pi/2, \pi/2)$，则 $X = \tan \Theta \sim \mathrm{Cauchy}(0, 1)$;
- 若 $X, Y \stackrel{\text{ind.}}{\sim} \mathcal{N}(0,1)$，则 $Z = X / Y \sim \mathrm{Cauchy}(0, 1)$.

---
## 8 多维随机变量
### 8.1 joint
![[joint.png|center|200]]
#### 8.1.1 联合分布函数 (joint CDF)
设 $(X, Y)$ 是二维随机变量, 称二元函数
$$
F(x, y) = P(X \leqslant x, Y \leqslant y)
$$
为 $(X, Y)$ 的联合分布函数.
#### 8.1.2 联合概率密度函数 (joint PDF)
设 $(X, Y) \sim F(x, y)$, 若存在可积的非负函数 $f(x, y) \geqslant 0$, 使得
$$
\forall (x, y) \in \mathbb{R}^2, \quad F(x, y) = \int_{-\infty}^{x} \int_{-\infty}^{y} f(u, v) \, \mathop{}\!\mathrm{d}u \, \mathop{}\!\mathrm{d}v
$$
则称 $(X, Y)$ 为二维连续型随机变量, $f(x, y)$ 称为联合概率密度函数.
#### 8.1.3 PDF 的和
两个独立变脸 $X$ 和 $Y$ 的和 $Z=X+Y$ 的分布可以利用卷积求出:
$$
f_{Z}(z)=(f_{X}*f_{Y})(z)=\int_{-\infty}^{\infty} f_{X}(x)f_{Y}(z-x)\mathop{}\!\mathrm{d}x
$$

### 8.2 边缘分布
#### 8.2.1 边缘概率密度函数 (marginal PDF)
设 $(X, Y) \sim F(x, y)$, 其中 $X \sim F_X(x)$, $Y \sim F_Y(y)$, 则称 $F_X(x)$ 和 $F_Y(y)$ 为 $(X, Y)$ 或 $F$ 的边缘分布 (marginal distribution). 对应的 $f_X(x)$ 和 $f_Y(y)$ 称为 $f(x, y)$ 的边缘概率密度函数 (marginal PDF). 且有
$$
F_X(x) = \lim_{y \to \infty} F(x, y), \quad f_X(x) = \int_{-\infty}^{+\infty} f(x, y) \mathop{}\!\mathrm{d}y
$$
#### 8.2.2 条件概率密度函数 (conditional PDF)
给定 $Y = y$ 条件下随机变量 $X$ 的条件概率密度函数为
$$
f_{X \mid Y}(x \mid y) = \dfrac{f(x, y)}{f_Y(y)}
$$
#### 8.2.3 推广: $n$ 维情况
对于一组随机变量 $(X_1, X_2, \ldots, X_n) \sim F$, 记 $U = \{X_1, X_2, \ldots, X_k\}$, $V = \{X_{k+1}, X_{k+2}, \ldots, X_n\}$, 则 $U$ 的边缘分布为
$$
F_U(u) = F(x_1, x_2, \ldots, x_k, \infty, \infty, \ldots, \infty)
$$
边缘密度函数为
$$
f_U(u) = \int_{\mathbb{R}^{n-k}} f(u, v) \, \mathop{}\!\mathrm{d}v
$$
$n$ 维随机变量的边缘分布函数有 $(2^n - 2)$ 个. 给定 $V = v$ 条件下, 随机变量 $U$ 的条件概率密度函数为
$$
f_{U \mid V}(u \mid v) = \dfrac{f(u, v)}{f_V(v)}
$$
#### 8.2.4 随机变量独立性
若联合密度函数可以"分离", 即
$$
\forall (x, y) \in \mathbb{R}^2, \quad F(x, y) = F_X(x) F_Y(y)
$$
则称随机变量 $X, Y$ 相互独立. 可以推广到 $n$ 维情况.

### 8.3 随机向量函数的分布
#### 8.3.1 一维情况
$Z = g(X, Y)$, 则有
$$
F_Z(z) = \iint_{g(x, y) \leqslant z} f(x, y) \mathop{}\!\mathrm{d}x \mathop{}\!\mathrm{d}y
$$

![多维密度分布](/Notes/excalidraw-svg/多维密度分布.svg)

#### 8.3.2 二维情况
$(Z_1, Z_2) = (g_1(X, Y), g_2(X, Y))$, 则有
$$
F_Z(z_1, z_2) = \iint_{\substack{g_1(x, y) \leqslant z_1 \\ g_2(x, y) \leqslant z_2}} f(x, y) \mathop{}\!\mathrm{d}x \mathop{}\!\mathrm{d}y.
$$
若 $g_1, g_2$ 是一一映射, $(x, y) = (h_1(z_1, z_2), h_2(z_1, z_2))$, 则有
$$
f_Z(z_1, z_2) = f(h_1(z_1, z_2), h_2(z_1, z_2)) \left| \dfrac{\partial(h_1, h_2)}{\partial(z_1, z_2)} \right|
$$
实际上可以类比一元公式 $f_{Y}=f(h)|h'|$.
$$
f_{Z}(z_{1})=f(h_{1}(z_{1}))|\frac{ \partial h_{1} }{ \partial z_{1} } |
$$
#### 8.3.3 多维情况
可以根据二维情况推广 .

### 8.4 二维正态分布
参考 [https://www.desmos.com/3d/w9uo2ucazl?lang=zh-CN].
#### 8.4.1 表达式
设随机向量 $(X,  Y)^\top$ 服从二维正态分布, 记作
$$
(X,  Y)^\top \sim \mathcal{N}_2(\boldsymbol{\mu},  \boldsymbol{\Sigma})
$$
其中:
- 均值向量 $\boldsymbol{\mu} = (\mu_X,  \mu_Y)^\top \in \mathbb{R}^2$
- 协方差矩阵:
$$
  \boldsymbol{\Sigma} =
  \begin{pmatrix}
  \sigma_X^2 & \rho \sigma_X \sigma_Y \\
  \rho \sigma_X \sigma_Y & \sigma_Y^2
  \end{pmatrix}
$$
	其中 $\sigma_X > 0$,  $\sigma_Y > 0$,  且相关系数 $\rho \in (-1,  1)$,  退化情形 $\lvert \rho \rvert = 1$ 时密度不存在.
#### 8.4.2 参数化
其联合概率密度函数 (joint PDF) 为:
$$
f_{X, Y}(x, y) = \frac{1}{2\pi \sigma_X \sigma_Y \sqrt{1 - \rho^2}} \exp\left( -\frac{1}{2(1 - \rho^2)} Q(x, y) \right)
$$
其中二次型:
$$
\begin{align}
Q(x, y) &= \frac{(x - \mu_X)^2}{\sigma_X^2} - 2\rho \frac{(x - \mu_X)(y - \mu_Y)}{\sigma_X \sigma_Y} + \frac{(y - \mu_Y)^2}{\sigma_Y^2} \\ \\
&=\begin{bmatrix}
x-\mu_{X} \\
y-\mu_{Y}
\end{bmatrix} \mathbf{\Sigma}^{-1}\begin{bmatrix}
x-\mu_{X} &y-\mu_{Y}
\end{bmatrix}
\end{align}
$$
#### 8.4.3 边缘分布
给定 $X = a$, $Y$ 的条件分布为正态分布:
$$
Y \mid X = a \sim \mathcal{N}\left( \mu_Y + \rho \frac{\sigma_Y}{\sigma_X}(a - \mu_X), \; \sigma_Y^2 (1 - \rho^2) \right)
$$
特别地, 对标准二元正态 (standard bivariate normal):
- $\mu_X = \mu_Y = 0$, $\sigma_X = \sigma_Y = 1$;
- $Y \mid X = a \sim \mathcal{N}(\rho a,  1 - \rho^2)$.
我们可以理解为, 非标准的二元正态只不过是做了均值的平移和拉伸.

由此可得:
- 条件期望 $\mathbb{E}[Y \mid X=a] = \rho a$, 是 $a$ 的线性函数.
- 条件方差 $\operatorname{Var}(Y \mid X) = 1 - \rho^2$ 与 $X$ 无关 (同方差性).
#### 8.4.4 半正态分布
标准二维正态分布的 $Z=|X-Y|$ 符合参数为 $\sigma^{2}=2(1-\rho)$ 的半正态分布, 这个性质可以用于计算最大值和最小值的分布.

设 $Z \sim \mathcal{N}(0,  \sigma^2)$, 定义 $Y = \lvert Z \rvert$, 则 $Y$ 服从半正态分布, 记作 $Y \sim \text{HalfNormal}(\sigma)$.
- PDF: $f_Y(y) = \dfrac{1}{\sigma}\sqrt{\dfrac{2}{\pi}}\exp\left( -\dfrac{y^2}{2\sigma^2} \right)$.
- 期望: $\mathbb{E}[Y] = \sigma \sqrt{\dfrac{2}{\pi}}$.
- 二阶矩: $\mathbb{E}[Y^2] = \sigma^2$.
- 方差: $\operatorname{Var}(Y) = \sigma^2 \left( 1 - \dfrac{2}{\pi} \right)$.
- 中位数 $\approx 0.6745\sigma$; 均值 $\approx 0.7979\sigma$, 分布右偏.

---
## 9 多维随机变量数字特征
### 9.1 协方差
#### 9.1.1 定义
随机变量 $X$ 或 $Y$ 均平方可积且平方均值有限, 则随机变量 $X, Y$ 的协方差为
$$
\operatorname{Cov}(X, Y) = E[(X - \mu_X)(Y - \mu_{Y})]
$$
立得
$$
\operatorname{Cov}(X, Y) = E(XY) - E(X) E(Y)
$$
上式可类比 $\operatorname{Var}(X)=E(XX)-E(X)E(X)$.
#### 9.1.2 协方差的性质
- $\operatorname{Cov}(X, Y) = \operatorname{Cov}(Y, X)$;
- 协方差矩阵:
$$
\operatorname{Cov}(aX + bY, cX + dY) =
\begin{pmatrix} a & b \end{pmatrix}
\begin{pmatrix}
\operatorname{Var}(X) & \operatorname{Cov}(X, Y) \\
\operatorname{Cov}(X, Y) & \operatorname{Var}(Y)
\end{pmatrix}
\begin{pmatrix} c \\ d \end{pmatrix}
$$
- 随机变量的 Cauchy–Schwarz 公式, 等价于相关系数小于等于 $1$:
$$
|\operatorname{Cov}(X, Y)| \leqslant \sqrt{\operatorname{Var}(X) \operatorname{Var}(Y)}
$$

### 9.2 相关系数
#### 9.2.1 定义
随机变量 $X, Y$ 协方差存在, 定义其相关系数为
$$
\rho_{X,Y} = \dfrac{\operatorname{Cov}(X, Y)}{\sqrt{\operatorname{Var}(X)}\sqrt{\operatorname{Var}(Y)}}=\dfrac{\mu_{X}\mu_{Y}-\mu_{XY}}{\sigma_{X}\sigma_{Y}}
$$
#### 9.2.2 与独立性的关系
- 若随机变量相互独立, 则随机变量间的相关系数为 $0$;
- 反之不必成立, 但在随机变量服从二元正态分布时二者等价.
- 独立 $\Rightarrow$ 不相关, 不相关 $\nRightarrow$ 独立.[^4]
#### 9.2.3 性质
如下五个命题等价:
1. $X$ 与 $Y$ 不相关;
2. $\rho_{X,Y}=0$;
3. $\operatorname{Cov}(X, Y) = 0$;
4. $E(XY) = E(X) E(Y)$;
5. $\operatorname{Var}(X + Y) = \operatorname{Var}(X) + \operatorname{Var}(Y)$.

### 9.3 不独立变量的方差
当很多变量之间不独立时, $X=a_{1}X_{1}+\cdots +a_{n}X_{n}$ 的方差为:
$$
\operatorname{Var}(X)=\sum a_{i}^{2}\operatorname{Var}(X_{i})+2\sum_{i<j} a_{i}a_{j}\operatorname{Cov}(X_{i},X_{j})
$$
或用相关系数:
$$
\operatorname{Var}(X) = \sum a_i^2 \sigma_i^2 + 2 \sum_{i < j } a_i a_j \rho_{ij} \sigma_i \sigma_j
$$

### 9.4 熵
离散型随机变量的熵定义为
$$
H(X) = -\sum_{k=1}^{\infty} p_k \log_2(p_k)
$$
连续型随机变量的熵 (微分熵) 定义为
$$
H(X) = -\int_{-\infty}^{+\infty} f_X(x) \ln f_X(x) \mathop{}\!\mathrm{d}x
$$

---
## 10 极限定理
对于 i.i.d. 随机变量 $X_1, X_2, \ldots, X_n$, 记 $S_n = \sum_{i=1}^{n} X_i$, 则有:
#### 10.1.1 Khinchin 弱大数定律
$$
\forall \varepsilon > 0, \quad \lim_{n \to \infty} P\left( \left| \dfrac{S_n}{n} - \mu \right| \geqslant \varepsilon \right) = 0
$$
样本均值依概率收敛于总体均值.
#### 10.1.2 Lindeberg –Levy 中心极限定理 (CLT)
$$
\dfrac{\sqrt{n} (S_n / n - \mu)}{\sigma} \xrightarrow{d} N(0, 1)
$$
收敛到方差 ($\operatorname{Var}(\bar{X})=\dfrac{\sigma^{2}}{n}$) 和均值相同的正态分布.
#### 10.1.3 De Moivre–Laplace 定理
$X_i \sim B(1, p)$,
$$
\dfrac{S_n - np}{\sqrt{np(1 - p)}} \xrightarrow{d} N(0, 1)
$$
就是 CLT 的推论.

---
