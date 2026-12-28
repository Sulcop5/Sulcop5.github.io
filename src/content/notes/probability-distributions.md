---
order: 5
title: "概率论分布速查表"
folder: "概率统计"
tags: []
created: "2026-01-09"
updated: "2026-07-26"
pdf: "files/概率论分布速查表.png"
summary: "对照常见离散分布和连续分布的参数、概率公式、期望与方差，附正态分布的线性变换性质。"
---
## 1 离散分布

| 分布名称                      | 简写                            | 参数                                    | 概率质量函数 (PMF)                                    | 期望 $\mathbb{E}[X]$ | 方差 $\operatorname{Var}(X)$      |
| ------------------------- | ----------------------------- | ------------------------------------- | ----------------------------------------------- | ------------------ | ------------------------------- |
| 伯努利分布<br>*(Bernoulli)*    | $B(1, p)$                     | $p \in [0,1]$                         | $P(X = k) = p^k (1 - p)^{1 - k}$                | $p$                | $p(1 - p)$                      |
| 二项分布<br>*(Binomial)*      | $B(n, p)$                     | $n \in \mathbb{N}^+$<br>$p \in [0,1]$ | $P(X = k) = \binom{n}{k} p^k (1 - p)^{n - k}$   | $np$               | $np(1 - p)$                     |
| 泊松分布<br>*(Poisson)*       | $\operatorname{Poi}(\lambda)$ | $\lambda > 0$ <br>(期望次数)              | $P(X = k) = \dfrac{\lambda^k e^{-\lambda}}{k!}$ | $\lambda$          | $\lambda$                       |
| 几何分布[^1]<br>*(Geometric)* | $\operatorname{Geom}(p)$      | $p \in (0,1]$                         | $P(X = k) = p (1 - p)^{k - 1}$                  | $\dfrac{1}{p}$     | $\dfrac{1 - p}{p^2}$            |
| 离散均匀分布                    | $U\{a,\dots,b\}$              | $a, b \in \mathbb{Z},\ a \leq b$      | $P(X = k) = \dfrac{1}{b - a + 1}$               | $\dfrac{a + b}{2}$ | $\dfrac{(b - a + 1)^2 - 1}{12}$ |

## 2 连续分布

| 分布名称                    | 简写                                    | 参数                                                    | 概率密度函数 (PDF)                                                                             | 期望 $\mathbb{E}[X]$   | 方差 $\operatorname{Var}(X)$ |
| ----------------------- | ------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------- | -------------------- | -------------------------- |
| 连续均匀分布<br>*(Uniform)*   | $U(a, b)$                             | $a < b \in \mathbb{R}$                                | $f(x) = \dfrac{1}{b - a}$                                                                | $\dfrac{a + b}{2}$   | $\dfrac{(b - a)^2}{12}$    |
| 指数分布<br>*(Exponential)* | $\operatorname{Exp}(\lambda)$         | $\lambda > 0$                                         | $f(x) = \lambda e^{-\lambda x}$                                                          | $\dfrac{1}{\lambda}$ | $\dfrac{1}{\lambda^2}$     |
| Gamma 分布<br>*(Gamma)*   | $\operatorname{Gamma}(\alpha, \beta)$ | $\alpha > 0$<br>(形状)<br>$\beta > 0$<br>(尺度)           | $f(x) = \dfrac{1}{\Gamma(\alpha)\beta^\alpha} x^{\alpha - 1} e^{-x / \beta}$             | $\alpha\beta$        | $\alpha\beta^2$            |
| 正态分布<br>*(Normal)*      | $\mathcal{N}(\mu, \sigma^2)$          | $\mu \in \mathbb{R}$<br>(均值)<br>$\sigma > 0$<br>(标准差) | $f(x) = \dfrac{1}{\sqrt{2\pi}\sigma} \exp\!\left(-\dfrac{(x - \mu)^2}{2\sigma^2}\right)$ | $\mu$                | $\sigma^2$                 |

## 3 正态分布线性变换性质

| 变换类型   | 变换公式                          | 参数变化                                             | 新分布                                  |
| ------ | ----------------------------- | ------------------------------------------------ | ------------------------------------ |
| 纯平移    | $Y = X + c$                   | $\mu \to \mu + c$<br>$\sigma^2 \to \sigma^2$     | $\mathcal{N}(\mu + c, \sigma^2)$     |
| 纯缩放    | $Z = aX$                      | $\mu \to a\mu$<br>$\sigma^2 \to a^2\sigma^2$     | $\mathcal{N}(a\mu, a^2\sigma^2)$     |
| 一般线性变换 | $W = aX + b$                  | $\mu \to a\mu + b$<br>$\sigma^2 \to a^2\sigma^2$ | $\mathcal{N}(a\mu + b, a^2\sigma^2)$ |
| 标准化    | $U = \dfrac{X - \mu}{\sigma}$ | $\mu \to 0$<br>$\sigma^2 \to 1$                  | $\mathcal{N}(0, 1)$                  |

### 3.1 参数化差异
1. 指数分布：
	- 率参数 $\lambda$:  $f(x) = \lambda e^{-\lambda x}$,  $E[X] = \dfrac{1}{\lambda}$.
	- 尺度参数 $\beta = \dfrac{1}{\lambda}$:  $f(x) = \frac{1}{\beta} e^{-x/\beta}$,  $E[X] = \beta$.
2. Gamma 分布：
	- 形状-尺度参数化 $(\alpha, \beta)$: 如上表.
	- 形状-率参数化 $(\alpha, \lambda)$:  $\lambda = \beta$，$f(x) = \frac{\lambda^\alpha}{\Gamma(\alpha)} x^{\alpha-1} e^{-\lambda x}$.


[^1]: 几何分布此处的定义为<font color="#c00000">首次成功所需试验次数</font>.
