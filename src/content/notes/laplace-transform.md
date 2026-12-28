---
order: 3
title: "拉普拉斯变换速查表"
folder: "复变函数"
tags: []
created: "2025-12-24"
updated: "2025-12-31"
pdf: "files/拉普拉斯.png"
summary: "按求导、积分和乘除运算整理变换规则，附常用函数与拉普拉斯变换的对照表。"
---
# 附表1：基本法则表

| **$f(t)$**                                                        | **$F(p)$**                                     |
| ----------------------------------------------------------------- | ---------------------------------------------- |
| $f(t)$                                                            | $F(p) = \int_{0}^{\infty} e^{-pt} f(t) dt$     |
| $\alpha f(t) + \beta g(t)$                                        | $\alpha F(p) + \beta G(p)$                     |
| **求导**                                                            | **乘 $p^n$**                                    |
| $f'(t)$                                                           | $pF(p) - f(0^+)$                               |
| $f''(t)$                                                          | $p^2F (p)-p f(0^+)-f'(0^+)$                    |
| $f^{(n)}(t)$                                                      | $p^n F(p) - \sum_{i+j=n-1}p^{i} f^{(j)}(0^+)$  |
| **积分**                                                            | **除 $p^n$**                                    |
| $\int_{0}^{t} f(\tau) d\tau$                                      | $\dfrac{F(p)}{p}$                              |
| $\int_{0}^{t} d\tau \int_{0}^{\tau} f(\lambda) d\lambda$          | $\dfrac{F(p)}{p^2}$                            |
| $\int_{0}^{t} f(\tau) g(t - \tau) d\tau \equiv f * g$             | $F(p)G(p)$                                     |
| $tf(t)$                                                           | $-F'(p)$                                       |
| **乘除 $t^n$**                                                      | **求导积分**                                       |
| $t^n f(t)$                                                        | $(-1)^n F^{(n)}(p)$                            |
| $\dfrac{1}{t} f(t)$                                               | $\int_{p}^{\infty} F(p) dp$                    |
| $\dfrac{1}{t^n} f(t)$                                             | 重复 $n$ 次                                       |
|                                                                   |                                                |
| $e^{at} f(t)$                                                     | $F(p - a)$                                     |
| $f(t - \tau), \tau > 0$                                           | $e^{-p\tau} F(p)$                              |
| $\dfrac{1}{a} f\left(\dfrac{t}{a}\right), a > 0$                  | $F(ap)$                                        |
| $f\left(\dfrac{t}{a}\right), a > 0$                               | $aF(ap)$                                       |
| $\dfrac{1}{a} e^{\frac{bt}{a}} f\left(\dfrac{t}{a}\right), a > 0$ | $F(ap - b)$                                    |
| $f(t + T) = f(t)$                                                 | $\int_{0}^{T} e^{-pt} f(t) dt / (1 - e^{-Tp})$ |
| $f(t + T) = -f(t)$                                                | $\int_{0}^{T} e^{-pt} f(t) dt / (1 + e^{-Tp})$ |


---
# 表2：拉普拉斯变换表 

| **$f(t)$**       | **$F(p)$**                       |
| ---------------- | -------------------------------- |
| $1$              | $\dfrac{1}{p}$                   |
| $t$              | $\dfrac{1}{p^{2}}$               |
| $t^{2}$          | $\dfrac{2}{p^{3}}$               |
| $t^{n}, n\geq0$  | $\dfrac{n!}{p^{n+1}}$ (也可伽马函数)   |
| $e^{\lambda t}$  | $\dfrac{1}{p - \lambda}$         |
| $\sin \omega t$  | $\dfrac{\omega}{p^2 + \omega^2}$ |
| $\cos \omega t$  | $\dfrac{p}{p^2 + \omega^2}$      |
| $\sinh \omega t$ | $\dfrac{\omega}{p^2 - \omega^2}$ |
| $\cosh \omega t$ | $\dfrac{p}{p^2 - \omega^2}$      |
