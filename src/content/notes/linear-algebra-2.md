---
order: 7
title: "理论控也能看懂的线代笔记（下）"
folder: "线性代数"
tags: []
created: "2025-06-19"
updated: "2026-10-15"
pdf: "files/理论控也能看懂的线代笔记 Ver 1.2.pdf"
summary: "从迹、行列式与秩入手，讨论矩阵相似和 Jordan 标准形，再用内积空间理解实对称矩阵与二次型。"
---
# 下半部分
我们将从各种角度去解读上半部分中提到各种视角.

---
## 1 迹
这小节比较简单.[^5]
数学符号是: $\mathrm{t}(A)$ 或 $\mathrm{tr}(A)$或 $\mathrm{Tr}(A)$ 或 $\mathrm{trace}(A)$.
### 1.1 迹的定义
只有方阵有迹. 迹是方阵的对角线元素之和.

### 1.2 性质
1. $\mathrm{tr}(A)=\mathrm{tr}(A^T)$.
2. $\mathrm{tr}(A)+\mathrm{tr}(B)=\mathrm{tr}(A+B)$.
3. $\mathrm{tr}(AB)=\mathrm{tr}(BA)$.
4. 一般而言 $\mathrm{tr}(AB)\neq \mathrm{tr}(A)\cdot\mathrm{tr}(B)$.
5. **Frobenius 范数**: $$||A||_{F}=\sqrt{\mathrm{tr}(AA^H)}=\sum|a_{ij}|^2$$ 其中, $A\in \mathbb{C}^{n\times n}$, $H$ 代表共轭转置. 对于实矩阵而言, 其就是转置.

---
## 2 行列式
数学符号是: $\det{A}$ 或 `\vmatrix`.[^4]
### 2.1 行列式的定义
下述两个定义都是最基础的代数定义, 记住第一个, 了解第二个即可. 它们只是为了推出一些行列式的性质, 很少用于计算.
#### 2.1.1 递归定义
$$\det{A}=\sum_{i=1}^n(-1)^{i+1}a_{i1}M_{i1}=\sum_{i=1}^na_{i1}A_{i1}$$
其中 $M_{ij}$ 是删除第 $i$ 行和第 $j$ 列所得到的方阵的行列式, 称为**余子式**.
而 $A_{i1}=(-1)^{i+1}M_{i1}$ 是**代数余子式**.

#### 2.1.2 逆序数定义
一般用来看清行列式的代数结构. 不要用这玩意去实际算, 除非太简单.

### 2.2 行列式的意义
#### 2.2.1 矩阵视角
行列式是通过余子式定义或逆序数定义所计算出的一个数值.
此条性质并没有良好的图像. 但是它给了我们计算行列式数值的严谨方法以及其递归性质.
#### 2.2.2 向量视角
- **行列式就是体积.**
或者说, 以矩阵的列向量或行向量为各个边, 所获得的图形 (超平行多面体) 的定向体积. 特别地, 行列式为 $0$ 的时候, 这些向量的终点和原点共一个超平面.
#### 2.2.3 线性映射视角
- **行列式就是变换伸缩体积的能力.**
或者说, 行列式就是在矩阵所对应的线性映射下, 图形测度的伸缩因子.
	*实际上其含义是: 线性映射所对应的"体积伸缩"特性是可以叠加的. 这预示着后续行列式的可乘性.*

### 2.3 行列式的性质

#### 2.3.1 转置不变
$$\det{A}=\det{A^T}$$
#### 2.3.2 乘积不变
$$\det(AB)=\det (A)\cdot \det (B)$$
#### 2.3.3 初等变换
1. 交换两行, 行列式相反.
	*swap 初等阵的行列式为 -1.*
2. 倍乘某行, 行列式变成原来的 $\lambda$ 倍.
	推论: $n\times n$ 方阵数乘 $\lambda$, 行列式变成原来的 $\lambda^n$ 倍.
3. 倍加变换不改变行列式.
#### 2.3.4 可拆分性
若某一行或者列能写成向量和的形式, 则行列式也等于两个对应矩阵之和.

### 2.4 行列式的计算
通过逆序数的定义, 可以知道, 一个很好的性质是: 三角矩阵的行列式就等于其对角线上元素的乘积. 之后的做题也会大量的运用到这些东西
#### 2.4.1 代数余子式计算
找个好算的行列剥蒜.
#### 2.4.2 拆行拆列法
纯粹做题技巧.
#### 2.4.3 加边法
纯粹做题技巧.
#### 2.4.4 Gauss 变换
通过一系列初等变换, 化简为三角, 行列式即对角元素之积. 别忘了乘上变换过程中 swap 和 mult 造成的影响.
*Gauss 老祖的威力.*

### 2.5 Cramer 法则
系数矩阵行列式非 0 时, 线性方程组有唯一解, 解的表达式如下:
$$(x_{1},x_{2}\dots,x_{n})=(\frac{\Delta_{1}}{\Delta}, \frac{\Delta_{2}}{\Delta}\dots \frac{\Delta_{n}}{\Delta})$$
其中, $\Delta=\det(A)$, $\Delta_{i}$ 是将 $A$ 的第 $i$ 列换成常数项后所得到的方阵的行列式, $i=1,2\dots n$.
这揭示了上文我们没有提及的视角:
**线性方程组的解和行列式之间也有定量的关系.**

### 2.6 Vandermonde 行列式
给定给定 $n$ 个数 $x_1, x_2, \dots, x_n$，Vandermonde 行列式定义为：
$$
V(x_1, x_2, \dots, x_n) = 
\begin{vmatrix}
1      & x_1      & x_1^2      & \cdots & x_1^{n-1} \\
1      & x_2      & x_2^2      & \cdots & x_2^{n-1} \\
\vdots & \vdots   & \vdots     & \ddots & \vdots    \\
1      & x_n      & x_n^2      & \cdots & x_n^{n-1}
\end{vmatrix}
$$
可以化简为:
$$
V(x_1, x_2, \dots, x_n) = \prod_{1 \le i < j \le n} (x_j - x_i)
$$


---
## 3 逆

### 3.1 逆矩阵的定义
若 $XA=AX=I_{n}$, 则称 $A$ 可逆. 且称 $X$ 为 $A$ 的逆矩阵.
我们可以得知, 一个矩阵的逆矩阵若**存在**, 就一定是**唯一**的. 故可以用一个数学符号 $A^{-1}$ 去表示它.

### 3.2 伴随矩阵
**伴随矩阵 (adjugate matrix)**, 符号表达为 $\mathrm{adj}(A)$ 或 $A^*$.
#### 3.2.1 伴随矩阵的定义
设 $A$ 是一个$n \times n$ 的方阵.
- 将 $A$ 的每个元素 $a_{ij}$ 用其对应的代数余子式 $C_{ij}$ 替代，得到一个矩阵：
  $$
  \begin{aligned}
  \text{Cof}(A) = \begin{bmatrix} C_{11} & C_{12} & \cdots & C_{1n} \\ C_{21} & C_{22} & \cdots & C_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ C_{n1} & C_{n2} & \cdots & C_{nn} \end{bmatrix}
  \end{aligned}
  $$
- 再进行**转置**，得到的矩阵就是 $\mathrm{adj}(A)$.
	*可以发现: 上三角矩阵的伴随为上三角, 下三角矩阵的伴随为下三角.*

#### 3.2.2 伴随矩阵的运算性质
1. 乘积规则: $$(AB)^*=B^*A^*$$
2. 转置规则: $$\mathrm{adj}(A^T)=(\mathrm{adj}(A))^T$$
3. 数乘规则: $$\mathrm{adj}(\lambda A)=\lambda^{n-1}\cdot\mathrm{adj}(A)$$
4. $\mathrm{adj}(I)=I$

#### 3.2.3 伴随矩阵与逆
以下恒等式成立. 也即: 矩阵和自己的伴随矩阵可交换:
$$AA^*=A^*A=\det (A)\cdot I$$

当 $A$ 可逆时, 其逆可以表示为:
$$A^{-1}=\frac{1}{\det(A)}\cdot A^*$$
**推论:**$$\det(A^*)=\det(A)^{n-1}$$
#### 3.2.4 伴随矩阵与秩[^6]
1. $\mathrm{rank}(A)=n$, 则 $\mathrm{rank}(A^*)=n$.
2. $\mathrm{rank}(A)=n-1$, 则 $\mathrm{rank}(A^*)=1$.
3. $\mathrm{rank}(A)\leq n-2$, 则 $\mathrm{rank}(A^*)=0$.

#### 3.2.5 什么是伴随矩阵?
也许各位线性代数的初学者看到伴随矩阵往往会不知所云, 认为其没什么用. 不过实际上, 伴随矩阵所代表的是行列式之下的"面积". 我们以三维空间为例, 行列式代表的是体积缩放因子, 而伴随矩阵则分别对应三个面的面积, 它的第一行就是后两个矢量的叉乘. 同样的, $n$ 维矩阵的伴随矩阵就代表了 $(n-1)$ 维子空间的面积.

这也就能够理解上述伴随矩阵与秩的关系了.[^6] 我们仍然以三维空间为例, 当秩为 $(3-1)$ 也就是 $2$ 时, 原矩阵对应一个平面, 因此只有一个平面面积非零, 秩为 $1$. 而当维数更少时, 所有"超平面"的"面积"全部是 $0$, 伴随矩阵零秩.

### 3.3 逆的运算性质
1. 自身的逆
$$(A^{-1})^{-1} = A$$
2. 转置的逆
$$(A^{\mathrm{T}})^{-1} = (A^{-1})^{\mathrm{T}}$$
3. 数乘的逆
$$(\lambda A)^{-1} = \frac{1}{\lambda} A^{-1}, \quad \lambda \neq 0$$
4. 乘积的逆
$$(AB)^{-1} = B^{-1} A^{-1}$$

### 3.4 一般求逆的方法
1. 伴随矩阵求逆
	见上
2. Gauss 法求逆
	初等行变换将增广矩阵 $[A,I]$ 变成 $[I,A^{-1}]$.

### 3.5 可逆矩阵的特征
接下来这些性质, 都和矩阵可逆相互等价, 且都对应着上面所说的矩阵的几种视角.
**矩阵视角:**
1. 存在 $C\in \mathbb{R}^n$ 使得 $CA=I$.
2. 存在 $D\in \mathbb{R}^n$ 使得 $AD=I$.
3. 转置之后仍是可逆阵.
**方程视角:**
4. 矩阵行等价或列等价于 $I_{n}$.
	(事实上上面的 $C$ 和 $D$ 就可以看作是这一系列初等变换阵的连乘)
5. 矩阵有 $n$ 个主元位置.
6. 方程 $A\boldsymbol{x}=0$ 仅有平凡解.
7. 方程 $A\boldsymbol{x}=\boldsymbol{b}$ 必定有解.
**向量组视角:**
8. $A$ 的各列线性无关.
9. $A$ 的各列张成全空间.
10. $A$ 的各行张成全空间.
**几何视角:**
11. $A$ 所对应的线性映射 $\mathscr{A}$ 是从 $\mathbb{R}^n$ 到 $\mathbb{R}^n$ 一一对应的.
12. $\mathscr{A}$ 没有压扁任何维度.
13. $\mathscr{A}$ 所对应的线性映射是可还原的.

实际上, 上述几条性质就是**满秩阵**的性质.

### 3.6 逆与线性映射
若矩阵 $A$ 的各列为 $\alpha_{1},\alpha_{2}\dots ,\alpha_n$. 线性映射 $\mathscr{A}$ 将这组向量映射为 $\beta_{1}, \beta_{2}\dots ,\beta_{n}$. 那么:
1. 求 $\mathscr{A}$ 在基 $e_{1},e_{2}\dots ,e_n$ 下的矩阵:
$$
\begin{align}
&\begin{cases}
B\stackrel{T_{I}}{\longleftarrow}A\stackrel{A}{\longleftarrow}I\\
B\stackrel{B}{\longleftarrow}I
\end{cases}\\
&T_{1}A=B\longrightarrow T_{I}=BA^{-1}
\end{align}
$$
2. 求 $\mathscr{A}$ 在基 $\alpha_{1},\alpha_{2}\dots ,\alpha_n$ 下的矩阵:
$$
\begin{align}
B=AT_{A}&\longrightarrow T_{A}=A^{-1}B
\end{align}
$$
3. 求 $\mathscr{A}$ 在基 $c_{1},c_{2}\dots ,c_n$ 下的矩阵:
$$T_{C}=C^{-1}BA^{-1}C$$
特别地, 如果你的 $A$ 是自然基构成的矩阵 $I$, 可以得到:
$$T_{C}=C^{-1}BC$$
4. 求 $\mathscr{A}$ 在基 $\beta_{1},\beta_{2}\dots ,\beta_n$ 下的矩阵:
$$T_{B}=B^{-1}BA^{-1}B=A^{-1}B=T_{A}$$


---
## 4 矩阵分块
事实上, 前面所表述的"将矩阵看作行向量和列向量"就是一种分块的思想.
### 4.1 分块矩阵的运算性质
1. 两个矩阵的分块方式相同, 则可相加.
2. 两个矩阵分块的大小相匹配, 则可相乘.

### 4.2 特殊分块矩阵
1. 准对角矩阵: $$\mathrm{diag}(A_{1},A_{2}\dots A_{n})$$
行列式为各对角块行列式之积.
其逆为: $$\mathrm{diag}(A_{1}^{-1},A_{2}^{-1}\dots A_{n}^{-1})$$
2. 准上 / 下三角矩阵:
3. 块初等变换阵.

### 4.3 分块矩阵的逆
准对角矩阵的逆见上文, 下讨论准三角矩阵:
$$\begin{pmatrix}A&C\\O&B\end{pmatrix}^{-1}=\begin{pmatrix}A^{-1}&-A^{-1}CB^{-1}\\O&B^{-1}\end{pmatrix}$$
类似 Gauss 化简法的方法能够得出结论. 注意是左乘还是右乘.

### 4.4 Schur 补
$$\begin{bmatrix}A&B\\C &D\end{bmatrix}\to \begin{bmatrix}A-BD^{-1}C&B\\O&D\end{bmatrix}$$
$$\begin{bmatrix}A&B\\C &D\end{bmatrix}\to \begin{bmatrix}A&B\\O&D-CA^{-1}B\end{bmatrix}$$
只需要进行两次分块矩阵的"倍加变换"即可. 由于是倍加变化, 不改变行列式, 我们可以得到:$$\det(A)\det(D-CA^{-1}B)=\det(D)\det(A-BD^{-1}C)$$
在这里体现的, 实际上是分块矩阵的降维功能.
分块矩阵还能处理很多其他问题. 若遇到维数看上去可以放进分块矩阵中的题目, 需要注意.

---
## 5 秩
### 5.1 秩的定义
在上述的笔记中, 我们已经引入了秩的定义. 再重温一遍.
向量组 $V$ 的秩 $r$ 是其最大线性无关向量的个数, 即:
$$
r=\operatorname{dim}\mathrm{Span}(V)
$$
这是对于一个向量组而言的. 而对于矩阵而言, 我们也需要借用向量组的定义. 自然地想到, 矩阵有其行向量组和列向量组. 于是我们可以做如下规定:
- **行秩**是矩阵行向量组的秩;
- **列秩**是矩阵列向量组的秩.
那么我们是否需要专门使用不同的术语去区分这两个量呢? 从下面的定理中可知.

### 5.2 行秩与列秩
我们可以得到:
$$
\textbf{行秩}=\textbf{列秩}
$$
详细的证明从略. 但令人惊叹的是: 对于一个 $m \times n$ 的矩阵, 虽然行向量存在于 $\mathbb{R}^n$ 中, 列向量存在于 $\mathbb{R}^m$ 中, 但行向量组与列向量组的秩相同. 因此, 我们统称其为矩阵的**秩**，记作 $\operatorname{rank}(A)$ 或 $r(A)$.

但目前大家对于这个结果的图像仍然一无所知, 因此, 我们需要从秩的不同理解来审视这一结果.

### 5.3 秩的多重视角
秩, 本质上就是用来衡量矩阵**有效信息含量**或**空间维度**的指标. 我们从四种视角来审视它:

#### 5.3.1 方程视角
$\operatorname{rank}(A)$ 是 Gauss 消元后，REF / RREF 中**非零行的个数**，或者是**主元的个数**. 它代表了方程组中"真正独立, 不相互矛盾且不冗余"的方程个数.

从这个角度，我们很好理解行秩等于列秩的原因: Gauss 消元法不改变线性相关或无关的特性, 因此行秩也就是 REF 中非零行的个数, 而列秩即是 REF 中主元列的个数. 而由于非零行的个数就等于主元列的个数, 因此行秩等于列秩.
#### 5.3.2 向量组视角
$\operatorname{rank}(A)$ 是矩阵中**极大线性无关组**的大小. 即, 最多能挑出多少个列 (行) 向量, 使得它们谁也无法被别人表示.
#### 5.3.3 矩阵视角
最高阶非零子式的阶数. 如果 $\operatorname{rank}(A)=r$, 说明矩阵里至少能抠出一个 $r \times r$ 的方阵, 它的行列式不为零. 要注意的是, 这个视角虽然看上去不直观, 但却是许多线性代数证明题的关键, 大家一定要牢记.
#### 5.3.4 几何视角
秩代表了**像空间的维数**, 即 $\operatorname{rank}(A) = \operatorname{dim}(\operatorname{Img}A)$.

几何视角是最为直观的视角. 秩就是在线性映射 $\mathscr{A}$ 的作用下, 整个定义域空间被投射过去后, 得到的新图形的维度. *例如: 一个 3D 空间被矩阵映射后, 如果变成了 2D 的平面, 那这个矩阵的秩就是 2; 如果压成了一条线, 秩就是 1; 变成了一个点, 秩就是 0. 更加有趣的是, 由于线性映射的性质, 映射之后的空间必定包含原点, 并且也是线性空间.*

#### 5.3.5 秩的意义
我们可以把矩阵的秩想象成一种矩阵内部的**信息含量**. 矩阵的秩越高, 它所描绘的信息就越复杂, 矩阵之间的元素就愈发不受到约束; 矩阵的秩越低, 它所描绘的信息就越简单, 矩阵之间的元素所受的约束就越多. *举一个简单的例子: 如果一个矩阵的大小为 3 ×10000, 其中第一行是一个随机的数列, 而第二行是第一行的 2 倍, 第三行是第一行的 3 倍. 那么我们根本可以不认为它是三个 1 万维的向量, 我们想要描述它所需的信息只有一个 10000 项的数组以及"第二行是第一行的 2 倍, 第三行是第一行的 3 倍"这样一句简单的话. 我们根本不需要用 3 万个数字去描述一个矩阵，而只需要 10002 个. *[^1]

物理中, 自由度也是很重要的一个视角. 我们想象一下一个 3 × 3 矩阵, 分别对应着三维空间中的三个点. 当这个矩阵的秩为 3 的时候，整个矩阵的元素几乎不受限制, 9 个元素可以自由地取值, 只需注意三个点和原点不共一个平面.[^2] 一旦我们施加了一个约束, 比如说这三个点和原点组成平行四边形, 且原点和第三个点在对角线上, 那么它的秩就立刻削减为 2, 因为一旦确定了其中两个点, 那么第三个点的坐标就马上确定. 这种情况下, 物理视角上的自由度和线性代数视角上的秩是一样的.

关于秩还有很多有趣的理解, 读者可以自行体会. 你所学习的知识与学科愈多, 就越是能够感受到这一概念的神奇性和重要性.

### 5.4 秩 - 零化度定理
既然提到了几何视角, 就不得不提线性代数的核心基本定理.
对于一个 $m \times n$ 的矩阵 $A$ (对应映射 $\mathbb{R}^n \to \mathbb{R}^m$, 分别记作空间 $N$ 和 $M$)：
$$
\operatorname{rank}(A) + \operatorname{dim}(\operatorname{Nul}A) = n
$$
即：**像空间的维数 + 零空间的维数 = 定义域的总维数**.

 想象一个三维空间中垂直到 $xy$ 平面上的投影, 原点对应着 $z$ 轴, 它和 $xy$ 平面刚好组成全三维空间[^9]. 换言之: 在空间 $N$ 里, 有一个维数为 $n-\operatorname{rank}(A)$ 的子空间, 它和 $A$ 相"垂直". 这个空间里的点经过线性映射后被投射到原点, 这正好就是零空间的定义.

可以把线性映射想象成一台压路机: 在线性映射的过程中, 它会不可避免地压缩掉一些维度, 这些被压缩的维度就构成了核空间 $\operatorname{Ker}(A)$, 这个被压缩的维度的数量就是零化度; 那些保留下来的维度则变成了一个扁扁的像空间 $\mathrm{Im}(A)$. 这两个维数加起来当然等于全空间的维数 $n$.
 
![秩定理](/Notes/excalidraw-svg/秩定理.svg)

因此我们也可以把这个定理写为:
$$
\operatorname{dim}(\operatorname{Im}A)+\operatorname{dim}(\operatorname{Ker}A)=\operatorname{dim}(\textrm{The Space})=n
$$
其中根据定义 $\operatorname{dim}(\operatorname{Im}A)=\operatorname{rank}A$, $\operatorname{dim}(\operatorname{Ker}A)=\operatorname{dim}(\operatorname{Nul}A)$.

详细的证明涉及线性空间的基和同构, 用到基扩充定理. 在抽象代数中，这实际上是同态基本定理. 物理学中, 这对应着空间的自由度等于规范冗余自由度加上实际自由度.

### 5.5 满秩与降秩
从这个角度, 我们很好理解下面的结论:
$$
\textbf{满秩}=\textbf{行列式非 0}
$$
若一个矩阵满秩, 那么它把三维物体映为三维物体, 不会使得体积变为零, 而行列式恰好对应着体积变换的比例. 而若一个矩阵把三维空间变为二维平面, 也就相当于它把体积非零的三维物体变换为了体积为零的二维平面, 而这恰好对应了行列式等于零.

所以满秩刚好和我们在行列式这一章节所讲到的行列式非零的相关命题等价.

### 5.6 秩的运算法则与不等式
1. $\operatorname{rank}(A) = \operatorname{rank}(A^T) = \operatorname{rank}(A^TA) = \operatorname{rank}(AA^T)$ .
2. 可逆矩阵不改变秩: 若 $P, Q$ 可逆, 则 $\operatorname{rank}(PAQ) = \operatorname{rank}(A)$. 对应着我们上述所说的满秩矩阵不改变信息.[^3]
3. **加法不等式**：$\operatorname{rank}(A+B) \leq \operatorname{rank}(A) + \operatorname{rank}(B)$.
4. **乘法不等式**：$\operatorname{rank}(AB) \leq \min(\operatorname{rank}(A), \operatorname{rank}(B))$.
	我们可以把它理解为一道流水线. 物体先经过冲压机 A 压一遍, 再经过冲压机 B 压一遍, 那么它的维度肯定小于 A 和 B 中较小的那个.
5. **Sylvester 不等式**: 对于 $m \times n$ 的矩阵 $A$ 和 $n \times p$ 的矩阵 $B$, 有 $\operatorname{rank}(AB) \geq \operatorname{rank}(A) + \operatorname{rank}(B) - n$.
	这需要用到秩 - 零化度定理. 对两边分别取零空间得到 $\operatorname{dim}(\operatorname{Ker}AB)\leq \operatorname{dim}(\operatorname{Ker}A)+\operatorname{dim}(\operatorname{Ker}B)$. 我们考虑到 $AB$ 的核空间是那些被 $AB$ 映射到 $0$ 的向量的集合, 而作为一个复合映射, 它要么被 $B$ 映射到 $0$, 要么转化一道之后被 $A$ 映射到 $0$, 两种情况的总维数刚好就是 $\operatorname{dim}(\operatorname{Ker}A)+\operatorname{dim}(\operatorname{Ker}B)$.

可以看到, 那些看起来复杂的不等式, 在我们掌握了秩相关的多个视角之后, 就变得轻而易举了.

---
## 6 特征值
有没有这样一些向量, 使得经过线性变换后的 $A\boldsymbol{x}$ 仍然和 $\boldsymbol{x}$ 处于同一方向, 即
 $A\boldsymbol{x}=\lambda\boldsymbol{x}$ 呢?
易知, 零向量满足这个条件. 我们称这个解为平凡解. 而我们显然并不关注平凡解, 因此下面我们将研究那些非平凡的解及其特性.
### 6.1 特征值的定义
$A\in \mathbb{R}^{n\times n}$, $\boldsymbol{x}$ 为非零向量, 若存在数 $\lambda$ 使得 $A\boldsymbol{x}=\lambda\boldsymbol{x}$ 有解, 则称 $\lambda$ 为 $A$ 的一个特征值, $\boldsymbol{x}$ 为对应于特征值 $\lambda$ 的特征向量.
*注意: 特征值不一定是实数 !*
- **矩阵视角**:
	特征值是这样一个数: 矩阵减去它 (实则 $\lambda I$) 后, 矩阵奇异 (不可逆).
- **几何视角**:
	线性变换前后的线性空间都可以装进 $\mathbb{R}^n$ 里, 我们可以想象一堆 $\mathbb{R}^n$ 中的向量在线性变换下被拉伸, 移动等等. 而特征向量就代表了那些"方向不变"的向量. 特征值就代表了他们被拉伸的倍数.

### 6.2 特征值的性质
1. 原式等价于 $$(A-\lambda I)\boldsymbol{x}=0$$这也是常见的求特征值的一种方法.
2. 根据可逆矩阵定理我们可以知道, $A-\lambda I$ 一定不可逆. 也即:$$\det(A-\lambda I)=0$$
我们称这样一个行列式为**特征多项式**.
3. 一个特征值一定不只对应着一个特征向量. 因为如果 $\boldsymbol{x}$ 是特征向量, 那么, 所有形如 $k\boldsymbol{x}$ 的向量都一定是其特征向量. 可以证明, 每个特征值所对应向量方程 $(A-\lambda I)\boldsymbol{x}=0$ 的解的集合一定对应着一个 $\mathbb{R}^n$ 或 $\mathbb{C}^n$ 的子空间, 我们称这个空间为**特征空间**. 特征空间可以是一条"直线", 一个"平面", 等等.

### 6.3 特征多项式
$$p_{A}(\lambda)=\det(A-\lambda I)=0=(\lambda-\lambda_{1})^{n_{1}}(\lambda-\lambda_{2})^{n_{2}}\dots (\lambda-\lambda_{s})^{n_{s}}$$
其中 $\lambda_{i}\in \mathbb{C}$, $n_{i}\geq 1$, $\sum n_{i}=n$. 通过求解特征多项式, 可以得到每个特征值的精确值. 根据代数知识:
- 奇数维实矩阵必有实特征值.
- 实矩阵的特征值一定以共轭复数的形式成对出现
#### 6.3.1 重数
由此我们引出两个极其重要的概念, 它们直接决定了矩阵能否被对角化:
1. **代数重数 (Algebraic Multiplicity, $m_a$)**:
   特征值 $\lambda_i$ 在特征多项式中作为根的重数, 即上面的 $n_i$.
2. **几何重数 (Geometric Multiplicity, $m_g$)**:
   特征值 $\lambda_i$ 对应的**特征空间的维数**, 即 $\operatorname{dim}\operatorname{Ker}(A-\lambda_i I)$. 换句话说, 就是属于该特征值的极大线性无关特征向量的个数.
#### 6.3.2 重数不等式
对于任意矩阵的任意特征值, 必定满足如下关系:
$$ 1 \le m_g \le m_a \le n $$
几何重数永远不可能超过代数重数. 当两者相等时, 矩阵完美且可对角化; 当 $m_g < m_a$ 时, 则说明特征空间存在一定的"缺陷", 我们只能退而求其次寻找 Jordan 标准形. 这将在之后提到.

### 6.4 特征值的性质
根据上述推导, 我们可以得到矩阵的一些普遍性质. 矩阵经过简单的代数运算后, 其特征值也会相应变化:
1. **平移**: $A + cI$ 的特征值是 $\lambda + c$.
2. **数乘**: $cA$ 的特征值是 $c\lambda$.
3. **逆矩阵**: $A^{-1}$ 的特征值为 $\lambda^{-1}$.
4. **矩阵的幂**: $A^k$ 的特征值为 $\lambda^k$.
5. **矩阵多项式**: 若 $f(x)$ 为一多项式, 则 $f(A)$ 的特征值为 $f(\lambda)$.
6. 上述五条性质均不改变特征向量.
7. **转置矩阵**: $A^T$ 的特征值与 $A$ 完全相同, 但特征向量不同.

下面是一些计算性质:
1. $\mathrm{Tr}(A)=\sum \lambda _i$
2. $\det A=\prod\lambda_{i}$
3. 换言之, 只要有一个特征值为 $0$, 矩阵必定不可逆. 这个特征值所对应的特征空间也就是核空间.

### 6.5 线性无关定理
属于不同特征值的特征向量, 必定线性无关. 这也提供了一个推论: 如果一个 $n$ 维方阵具有 $n$ 个互不相同的特征值, 那么它必定拥有 $n$ 个线性无关的特征向量, 从而一定可以对角化.
至于什么是对角化? 请看下一小节矩阵的相似.

---
## 7 矩阵的相似
#### 7.1.1 相似的定义
两个 $n \times n$ 矩阵 $A$ 和 $B$ 相似, 指的是:
$$B = P^{-1} A P$$
其中 $P$ 是一个可逆矩阵. 这等价于 $PB=AP$.
容易验证, 相似是一个等价关系, 每个类称为一个相似类.
#### 7.1.2 唯一性?
$P$ 不是唯一的. 若 $A$ 与 $Q$ 可交换, 我们有:
$$
\begin{aligned}
\because AQ&=QA\\
\therefore A&=Q^{-1}AQ\\
&=Q^{-1}(P^{-1}BP)Q\\
&=(PQ)^{-1}B(PQ)
\end{aligned}
$$
总之我们证否了唯一性.
#### 7.1.3 相似的理解
如何从不同视角去理解呢 ?
 **基变换视角** (这个有点抽象, 可以不记忆):
- $A$ 是线性变换 $T$ 在原始基底 $\mathfrak{B}$ 下的表示;
- $B$ 是同一个变换 $T$ 在新基底 $\mathfrak{B}'$ 下的表示;
- $P$ 是把 $\mathfrak{B}'$-基坐标转换到 $\mathfrak{B}$-基的变换矩阵.
**线性映射视角**:
- $A$ 是线性变换 $T$ 在自然基下的表示.
- $C$ 的各个列向量构成一组基 $\mathfrak{{C}}$.
- 则: $B$ 就是线性变换 $T$ 在基 $\mathfrak{C}$ 下的表示.

试举一例:
$$
A=\begin{bmatrix}
2&0 \\
0&2 
\end{bmatrix},C=\begin{bmatrix}
2 &-2\\
1 &1
\end{bmatrix},
C^{-1}AC=\begin{bmatrix}
2 &0 \\
0 &2
\end{bmatrix}
$$
其中 $A$ 是把 $x$ 轴放大两倍, $y$ 轴放大两倍的仿射变换. 而在 $C$ 下看来, 也是对角线方向伸缩两倍, 故其和 $A$ 一样.
$$
A=\begin{bmatrix}
4&0 \\
0&2 
\end{bmatrix},C=\begin{bmatrix}
2 &-2\\
1 &1
\end{bmatrix},
C^{-1}AC=\begin{bmatrix}
3 &-1 \\
-1 &3
\end{bmatrix}
$$
此时, $A$ 为沿着 $x$ 轴方向放大四倍, 对 $C$ 而言是副对角线方向增大四倍.
果然, 对于变换后的矩阵而言, 其效果相当于主对角线放大两倍, 副对角线放大四倍.
#### 7.1.4 相似的性质
 **谱性质**:
1. 相似的矩阵具有相同的**特征多项式**, 这是因为 $P^{-1}IP=I$.
2. 从而具有相同的**特征值**.
3. 也即其**代数重数**相同.
4. 可以证明其**几何重数**也相同.
5. 对于**特征向量**而言, 如果 $v$ 是 $A$ 的特征向量, 那么: $\boldsymbol{w}=P^{-1}\boldsymbol{v}$ 是 $B$ 的特征向量.
$$B\boldsymbol{w}=P^{-1}AP(P^{-1}\boldsymbol{v})=P^{-1}A\boldsymbol{v}=P^{-1}(λ\boldsymbol{v})=λ(P^{-1}\boldsymbol{v})=λ\boldsymbol{w}$$
**代数量的性质**:
6. 从而, 相似的矩阵一定具有相同的**迹**.
7. 具有相同的**行列式**.
8. 具有相同的**秩**.
9. 相同的 Jordan 标准形. *(这个神秘概念在后面才会出现)*
本质上, 相似矩阵就是同一个线性变换在不同基视角下的体现.

### 7.2 对角化
既然, 相似的矩阵都在同一个相似类, 那我们可以推断, 相似类的矩阵中一定有某种矩阵的形式最简单. 很容易想到, 我们可以把对角矩阵当做这个最简矩阵. 这就叫做矩阵的对角化.
#### 7.2.1 对角化的概念
若一个矩阵可以写成诸如 $A=P^{-1}DP$ 的形式, 其中 $D$ 为对角阵, 那么我们就称矩阵是可以对角化的. 其中, $D=\mathrm{diag}(\lambda_{1},\lambda_{2}\dots ,\lambda_{n})$.
#### 7.2.2 对角化的理解
**矩阵视角**:
易知对角矩阵是最容易进行次幂运算的.
因此, 将矩阵对角化有利于我们进行次幂运算, 这是因为可逆矩阵在次幂运算中相互抵消, 只留下了对角化矩阵的 $n$ 次方.
**基变换视角**:
对角化就是: 在线性变换 $T$ 下, 存在一些特殊的基底, 使得在这个基底下, T 的效果是:
1. 把每个方向 $\boldsymbol{v_{i}}$ 直接拉伸为 $\lambda_i \boldsymbol{v_{i}}$;
2. 不改变其他方向.
**几何视角**:
几何上, 对角化就是**找到所有在线性变换中不被旋转的方向**.
#### 7.2.3 对角化的性质
1. 对角化中, 对角矩阵对角线上的元素 $\lambda_{i}$ 就是矩阵的特征值. 而其所对应的矩阵 $P$ 的列向量, 就是所对应的特征向量.
2. 我们可以知道, 矩阵能够对角化的充要条件是: **矩阵有 $n$ 个线性无关的特征向量**. 而由于特征值代数重数为 $\lambda_{i}$, 几何重数一定小于代数重数, 属于矩阵的不同特征值的向量也一定是线性无关的. 所以这句话也可改写为, **每个特征值的代数重数和几何重数相同**.
3. 推论: 所有特征值各不相同的矩阵一定能够对角化. 这正是我们引入线性无关定理的作用.

---
## 8 Jordan 标准形
<center><font color="#ff0000">本部分通常不作为考点</font></center>
<center><font color="#ff0000">本部分通常不作为考点</font></center>
<center><font color="#ff0000">本部分通常不作为考点</font></center>

科大的教材中对这一部分的描述甚少, 故我将其单独开一小节.

对角化是将矩阵相似于对角阵, 不过那些无法相似于对角阵的矩阵当然也能够对角化. 那我们该用什么"标准形"去描述它们呢?
当矩阵的特征值有重根, 且其对应的线几何重数小于代数重数, 矩阵不可对角化. 换言之, 其特征空间不够大, 无法塞满可逆矩阵.
美好的愿景, 终究无法实现. 最简化为对角矩阵的希冀已成泡影. 但是我们仍然期盼, 能够找到一个尽可能简单的矩阵类型. 这就是 **Jordan 标准型**.
#### 8.1.1 上三角矩阵分解
*(注意这不是 Schur 分解定理)* 任意一个 $n \times n$ 的复矩阵 $A$，都存在一个复矩阵 $Q$, 使得:$$A=Q^{-1}TQ$$其中, $T$ 是一个上三角矩阵, 其对角线上的元素是其特征值.

### 8.2 Jordan 块的定义
一个大小为 $n\times n$, 对应的特征值为 $\lambda$ 的若当块如下:
$$
J_n(\lambda) =
\begin{bmatrix}
\lambda & 1 & 0 & \cdots & 0 \\
0 & \lambda & 1 & \cdots & 0 \\
0 & 0 & \lambda & \cdots & 0 \\
\vdots & \vdots & \vdots & \ddots & 1 \\
0 & 0 & 0 & \cdots & \lambda \\
\end{bmatrix}
$$
可以称为特征值 $\lambda$ 的 $n$ 阶 Jordan 块.
可知, 当阶数为 $i$ 时, Jordan 块退化为一个 $1\times 1$ 矩阵也就是一个数. 这就是我们上文所提到的理想化矩阵的情况.

### 8.3 Jordan 块的性质
Jordan 块并非我们随意定义的, 它实际上蕴含着许多优雅的性质:
#### 8.3.1 特征向量唯一
Jordan 块只有一个特征向量, 其几何重数为 $1$, 那就是 $\boldsymbol{v_{1}}=(1,0\dots ,0)^T$. 它对应的特征值就是 $\lambda$.
#### 8.3.2 特征向量链
考虑 $\boldsymbol{v_{2}}=(0,1\dots ,0)^T$, 我们可以得到:$$(J_{n}(\lambda)-\lambda I)\boldsymbol{v_{2}}=\boldsymbol{v_{1}}$$
这也描绘了特征空间的重数不足时, Jordan 块如何在"某种程度上"去补足特征空间.
#### 8.3.3 Jordan 块的幂次:
我们考虑 $J_{n}(\lambda)-kI$:
1. $k\neq \lambda$:
	很明显, 其为满秩阵, 不管幂次是多少次, 都满秩.
2. $k=\lambda$:
	考虑一个偏离主对角线 $p$ 格且这一行上全部是一的矩阵. 它对另一个类似矩阵的作用就是让其向上平移 $p$ 格.
	对于 $(J_{n}(\lambda)-\lambda I)$ 而言, $p=1$. 原本其秩为 $n-1$, 每自乘一次秩减一, 直到 $\operatorname{rank}(J_{n}(\lambda)-\lambda I)^{n}=0$.
对于对角矩阵而言, 其幂次就是各对角块分别取幂次, 这提示了我们 Jordan 标准型的构造.

### 8.4 Jordan 标准型
#### 8.4.1 定义
Jordan 标准型是一个块对角矩阵 $J$, 其对角线上的每一个块, 都是一个关于 $A$ 的某个特征值 $\lambda_{i}$ 的 Jordan 块 $J_{n_{ij}}(\lambda_{i})$. 并且, 任何一个复方阵 $A$ 都相似于一个 Jordan 标准形.
#### 8.4.2 性质
其中:
- 每个特征值的代数重数 $m_{a}$, 对应了其 Jordan 块的阶数之和.
- 每个特征值的几何重数 $m_{g}$, 对应了其 Jordan 块的个数.
但是这仍然无法唯一确定一个 Jordan 块, 所以我们还需要高阶技巧 (特征向量链或高阶秩分析).
#### 8.4.3 秩序列
首先, 根据相似的原理我们可知, $\operatorname{rank}(J-\lambda I)^{k}=\operatorname{rank}(A-\lambda I)^{k}$
我们可以反复计算 $\operatorname{rank}(J-\lambda I^{k})$ 的值, 假设一个特征值的代数重数为 $4$, 几何重数为 $2$, 其秩序列结构为如下这样:
$$
\left \{
\begin{aligned}
\operatorname{dim}\operatorname{Nul}N^1=2&\\
\operatorname{dim}\operatorname{Nul}N^2=3&\\
\operatorname{dim}\operatorname{Nul}N^3=4&\\
\end{aligned}
\right.
$$
那么我们顺着构造:
$$
\begin{aligned}
\blacksquare\blacksquare
\end{aligned}
\to
\begin{aligned}
\blacksquare\square\\
\blacksquare\blacksquare
\end{aligned}
\Rightarrow
\begin{aligned}
\blacksquare\square\\
\blacksquare\square\\
\blacksquare\blacksquare
\end{aligned}
$$
其中, 横着的格子数 (列数) 代表了几何重数, 也就是 Jordan 块的个数. 竖直方向上黑色格子的个数代表了 Jordan 块的阶数.
由于 Jordan 块每自乘一次秩减一. 根据秩定理, 零空间的维数加一. 我们可以从顺推, 何时零空间的秩加一, 就说明这个时候, 有一个 Jordan 块.
当然你也可以通过对这样一个序列求两次公差来判断何时出现了几个 Jordan 块, 但我们显然不需要用这种复杂的技巧.
#### 8.4.4 根向量
若满足 $(A-\lambda I)^kv=0$ 而 $(A-\lambda I)^{k-1}v\neq 0$, 就称 $v$ 是属于特征值 $\lambda$ 的 $k$ 次根向量.

---
## 9 内积空间
### 9.1 内积的四公理
对于实数[^7]来说:
1. 正定性: $\langle a,a\rangle\in R^{\geq 0}$.
2. 共轭对称性 (对于实数来说就是对称性).
3. 第一变元的齐次性.
4. 第一变元的可加性.
因此我们在这个笔记中只讨论实数.[^10] 上述内容只是指出, 内积的"对称性""齐次性"无法想当然直接推广到复数域.

欧式空间中的内积满足: **正定性**, **线性性**, **对称性**.
### 9.2 内积的定义
设列向量 $a,b\in \mathbb{R}^n$, 度量矩阵 $G\in \mathbb{R}^{n\times n}$, 则定义其内积为:$$\langle a,b\rangle=a^TGb$$
其中 $G$ 满足 $G^T=G$, $\boldsymbol{x}^TG\boldsymbol{x}>0$, 称这种方阵为实对称正定方阵, 具体概念在二次型中讲到.
### 9.3 内积相关量的定义
我们可以类比立体几何里的内容定义向量的长度和夹角.
1. 长度 (模), 或称其为一种范数:$$|\boldsymbol{x}|=\sqrt{\langle x,x \rangle} $$
2. 夹角:$$\theta=\arccos \frac{\langle a, b \rangle }{ |a||b| }$$
3. 单位化:$$\hat{a}=\dfrac{a}{|a|}$$
### 9.4 Cauchy - Schwarz 不等式
对于任意两个向量和任意内积, 都有:$$|\langle \boldsymbol{u}, \boldsymbol{v} \rangle |\leq |\boldsymbol{u}|\cdot|\boldsymbol{v}|$$
1. 欧式空间:
$$
\left (
\sum_{i=1}^n u_{i}v_{i}
\right )^2
\leq 
\left (
\sum_{i=1}^n u_{i}^2
\right )
\left (
\sum_{i=1}^n v_{i}^2
\right )
$$
2. 复线性空间:
$$
\left (
\sum_{i=1}^n u_{i}\overline{v_{i}}
\right )^2
\leq 
\left (
\sum_{i=1}^n |u_{i}|^2
\right )
\left (
\sum_{i=1}^n |v_{i}|^2
\right )
$$
3. Hilbert space:
$$
\left|\int_a^bf(x)\overline{g(x)}dx\right|^2\leq\left(\int_a^b|f(x)|^2dx\right)\left(\int_a^b|g(x)|^2dx\right)
$$
4. 带权函数空间:
$$
\left|\int_a^bf(x)\overline{g(x)}w(x)\right.dx\left|^2\right.\leq\left(\int_a^b|f(x)|^2w(x)\right.dx\left)\left(\int_a^b|g(x)|^2w(x)\right.dx\right)
$$
### 9.5 正交
类比二维空间和三维空间中垂直的概念, 我们能否定义一个高维线性空间甚至是抽象线性空间中的垂直呢 ?
#### 9.5.1 正交定义
设 $a,b\in \mathbb{R}^n$, 则 $a\perp b$ 当且仅当:$$\langle a, b \rangle =0$$
也即 (勾股定理):$$|a+b|^2=|a|^2+|b|^2$$
#### 9.5.2 正交补
若向量 $\boldsymbol{z}$ 和 $\mathbb{R}^n$ 的子空间 $W$ 内任意一个向量都正交, 我们称其正交于 $W$;
全体这种向量的集合称为 $W$ 的**正交补**, 记作 $W^\perp$.
$\to$ 我们可以得到:$$(\operatorname{Row}A)^\perp=\operatorname{Nul}A\quad \text{and} \quad(\operatorname{Col}A)^\perp=\operatorname{Nul}A^T$$
#### 9.5.3 向量下的投影
考虑将一个向量分解成两个向量 $\boldsymbol{y}=\hat{\boldsymbol{y}}+\boldsymbol{\boldsymbol{z}}$, 其中$\hat{y}$ 是 $\boldsymbol{u}$ 的倍数, $\boldsymbol{z}$ 与 $\boldsymbol{u}$ 正交. *(注意这里的 $\hat{\boldsymbol{y}}$ 并不是单位向量的意思)*. 我们有:$$\hat{\boldsymbol{y}}=\operatorname{proj}_{\perp}\boldsymbol{y}=\frac{\boldsymbol{y}\cdot \boldsymbol{u}}{\boldsymbol{u}\cdot \boldsymbol{u}}\boldsymbol{u}$$
称其为 $\boldsymbol{y}$ 在 $\boldsymbol{u}$ 上的正交投影.
- 向量角度:
- 几何角度:
	过 $\boldsymbol{y}$ 作垂线, 或称作投影向量.
#### 9.5.4 子空间下的投影
若 $W$ 是 $\mathbb{R}^n$ 的一个子空间, $\left\{ u_{1},u_{2}\dots ,u_{n} \right\}$ 是 $W$ 的任意正交基, 那么 $\mathbb{R}^n$ 中的向量可以唯一分解为 $\boldsymbol{y}=\hat{\boldsymbol{y}}+\boldsymbol{z}$, 其中$y\in W,z\in W^\perp$. 且有:
$$
\begin{aligned}
\hat{\boldsymbol{y}}=\operatorname{proj}_{W}\boldsymbol{y}&=\frac{\boldsymbol{y}\cdot \boldsymbol{u_{1}}}{\boldsymbol{u_{1}}\cdot \boldsymbol{u_{1}}}\boldsymbol{u_{1}}+

\frac{\boldsymbol{y}\cdot \boldsymbol{u_{2}}}{\boldsymbol{u_{2}}\cdot \boldsymbol{u_{2}}}\boldsymbol{u_{2}}\dots +

\frac{\boldsymbol{y}\cdot \boldsymbol{u_{p}}}{\boldsymbol{u_{p}}\cdot \boldsymbol{u_{p}}}\boldsymbol{u_{p}}\\ \\
&=\operatorname{proj}_{\boldsymbol{u_{1}}}\boldsymbol{y}+\operatorname{proj}_{\boldsymbol{u_{2}}}\boldsymbol{y}\dots +\operatorname{proj}_{\boldsymbol{u_{p}}}\boldsymbol{y}\\ \\
\boldsymbol{z}&=\boldsymbol{y}-\boldsymbol{\hat{y}}
\end{aligned}
$$
此即为类比于"线面垂直"的正交投影.
实际上这个所谓"正交基"也可以是一些相互正交且直和为 $W$ 的子空间, 公式带进去仍然是一样的:
$$
\hat{\boldsymbol{y}}=\operatorname{proj}_{W}\boldsymbol{y}=\operatorname{proj}_{\boldsymbol{W_{1}}}\boldsymbol{y}+\operatorname{proj}_{\boldsymbol{W_{2}}}\boldsymbol{y}\dots +\operatorname{proj}_{\boldsymbol{W_{q}}}\boldsymbol{y}
$$


### 9.6 标准正交基
在二维和三维空间中, 我们使用的坐标系一般都是两两垂直的单位向量坐标系. 而在其他线性空间中, 又怎么定义它呢?
#### 9.6.1 Kronecker Delta[^8]
Kronecker 符号的定义是:
$$
\delta_{ij} =
\begin{cases}
1 & \text{if } i = j \\\\
0 & \text{if } i \ne j
\end{cases}
$$
#### 9.6.2 标准正交基的定义
在 $\mathbb{R}^n$ 或 $\mathbb{C}^n$ 中, 向量组构成一组标准正交基 $\{ \boldsymbol{e}_1, \boldsymbol{e}_2, \dots, \boldsymbol{e}_n \}$ 当且仅当 ：
$$
\langle \boldsymbol{e}_i, \boldsymbol{e}_j \rangle = \delta_{ij}
$$
且$$|\boldsymbol{e}_{i}|=1$$
#### 9.6.3 标准正交基的优越性
$$\textbf{標准正交基確有優越之處 !}$$
1. 坐标计算简单, 系数 $c_i = \langle\boldsymbol{v}, \boldsymbol{e}_i\rangle$, 即为 $\boldsymbol{v}$ 在 $\boldsymbol{e}_i$ 方向的投影长度. 无需像其他基一样计算复杂的线性方程组.
2. 由此, 在坐标之下的各种内积定义量也简单. 比如, 模长和角度 (余弦相似度) 等.
3. 便于求对应矩阵的逆.

### 9.7 正交矩阵
#### 9.7.1 正交矩阵定义
若 $$A=A^T$$则称 $A$ 是一个正交阵.

这样的矩阵有单位正交列, 且:
1. 单位阵是正交方阵.
2. 若 $A$, $B$ 正交, 则 $AB$ 也正交.
3. 若 $A$ 正交, $A^T=A^{-1}$, 也正交.
4. $\det A=\pm 1$.
5. 其特征值的复数模长为 $1$.
#### 9.7.2 正交阵乘向量的性质
1. 保模长:$$|U\boldsymbol{x}|=|\boldsymbol{x}|$$
2. 保内积:$$\langle Ux,Uy  \rangle =\langle x,y  \rangle $$

### 9.8 Gram-Schmidt 正交化
既然正交基有如此好的性质, 那我们该如何从一个子空间的一般基里得到一个正交基呢?
Gram-Schmidt 正交化正是一种在内积空间中, 将一组线性无关的向量转化为一组正交 (正交归一) 向量的过程.

先给定初始条件: 有一组线性无关的向量组
$$
\{\boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_n\} \subset \mathbb{R}^m
$$
我们希望从中构造出一组正交向量组, 并且保持其张成子空间不变.
$$
\{\boldsymbol{u}_1, \boldsymbol{u}_2, \dots, \boldsymbol{u}_n\}
$$

#### 9.8.1 步骤:
1. 初始化第一个向量：$$\boldsymbol{u}_1 = \boldsymbol{v}_1$$
2. 对于第 $k$ 个向量 ($k \ge 2$), 从 $\boldsymbol{v}_k$ 中减去它在之前所有 $\boldsymbol{u}_i$ 上的投影:
$$
\begin{aligned}
\boldsymbol{u}_k = \boldsymbol{v}_k - \sum_{j=1}^{k-1} \mathrm{proj}_{\boldsymbol{u}_j} \boldsymbol{v}_k
\\
\mathrm{proj}_{\boldsymbol{u}_j} \boldsymbol{v}_k = \frac{\boldsymbol{v}_k\cdot \boldsymbol{u}_j }{\boldsymbol{u}_j\cdot \boldsymbol{u}_j} \boldsymbol{u}_j
\end{aligned}
$$
到此步骤已经完成正交化.
3. 若要构造单位正交阵, 若需要, 可以将每个 $\boldsymbol{u}_k$ 单位化:$$\boldsymbol{e}_k = \frac{\boldsymbol{u}_k}{\|\boldsymbol{u}_k\|}$$
#### 9.8.2 理解
每次处理一个新的向量时, 我们从它身上"剔除"掉它在已构造出的正交子空间中的部分. 因而, 最终保留下来的部分就是和已有向量正交的那一部分.
每次构造出的新向量都和"子子空间"正交, 其自己又和子子空间构成新的子子空间...

### 9.9 最小二乘解
我们常会遇到以下一个问题: 我们希望找出使得
$$
|\boldsymbol{b}-A\boldsymbol{x}|
$$
尽量小的 $\boldsymbol{x}$. 我们把这个解叫做 $\boldsymbol{\hat{x}}$, 即方程的最小二乘解.
#### 9.9.1 引理
$\boldsymbol{v}$ 与 $A$ 的列空间正交的充要条件是:
$$
A^T \boldsymbol{x}=\boldsymbol{0}
$$

#### 9.9.2 推导
取
$$
\boldsymbol{\hat{b}}=\operatorname{proj}_{\operatorname{Col}A}\boldsymbol{b}
$$
可知, $\boldsymbol{\hat{b}}\in \operatorname{Col}A$, 下列方程一定有解:
$$
A\boldsymbol{\hat{x}}=\boldsymbol{\hat{b}}
$$
故由于 $\boldsymbol{b}-\boldsymbol{\hat{b}}$ 和 $\operatorname{Col}A$ 正交, 可以知道:
$$
A^T(\boldsymbol{b}-A\boldsymbol{\boldsymbol{\hat{x}}})=0
$$
也即:
$$
A^TA\boldsymbol{\hat{x}}=A^T\boldsymbol{b}
$$
这称作 $A\boldsymbol{x}=\boldsymbol{b}$ 的法方程.

---
## 10 实对称矩阵
我们知道, 相似矩阵实际上是相同线性变换在不同视角下的变化. 既然已经学了正交矩阵, 我们不禁要问, 正交矩阵所对应的线性变换是什么样的 ?
### 10.1 正交变换
正交矩阵对应的线性变换叫正交变换, 我们已经在上一章中学到了其对向量的作用. 但我们并未从线性变换的视角解读. 实际上, 我们留在了这里解读.
- **矩阵视角**:
	满足 $Q^TQ = I$.
- **基变换视角**:
	对一组两两垂直的单位基进行加权.
- **几何视角**:
	正交变换对应的是欧几里得空间中的旋转和反射.
	正交变换保持了距离, 角度, 面积, 体积 (行列式) 等.
其他性质, 详见上一章.

### 10.2 对称矩阵谱定理
矩阵的特征值有时称为矩阵的**谱**.
#### 10.2.1 特征值均为实数
设 $A$ 是一个 $n \times n$ 的实对称矩阵，$\boldsymbol{v}$ 是其一个特征向量, 对应特征值 $\lambda$, 即:
$$
A\boldsymbol{v} = \lambda \boldsymbol{v}
$$
和共轭转置取内积, 得:
$$
\boldsymbol{v}^H A \boldsymbol{v} = \lambda \boldsymbol{v}^H \boldsymbol{v}
$$
因为 $A$ 是实对称矩阵, 满足 $A = A^T = A^H$, 所以有:
$$
\boldsymbol{v}^H A \boldsymbol{v} = (A \boldsymbol{v})^H \boldsymbol{v} = (\lambda \boldsymbol{v})^H \boldsymbol{v} = \bar{\lambda} \boldsymbol{v}^H \boldsymbol{v}
$$
因此:
$$
\lambda \boldsymbol{v}^H \boldsymbol{v} = \bar{\lambda} \boldsymbol{v}^H \boldsymbol{v}
$$
若 $\boldsymbol{v} \ne 0$, 则 $\boldsymbol{v}^H \boldsymbol{v} > 0$, 可得:
$$
\lambda = \bar{\lambda}
$$
即: $\lambda$ 为实数.
#### 10.2.2 几何重数等于代数重数
#### 10.2.3 不同特征值对应的向量两两正交
设 $A$ 是实对称矩阵, $\boldsymbol{v}_1$, $\boldsymbol{v}_2$ 是 $A$ 的两个特征向量, 对应特征值 $\lambda_1 \ne \lambda_2$, 则:
$$
A \boldsymbol{v}_1 = \lambda_1 \boldsymbol{v}_1,\quad A \boldsymbol{v}_2 = \lambda_2 \boldsymbol{v}_2
$$
考虑对 $\boldsymbol{v_{2}}$ 取内积:
$$
\boldsymbol{v}_2^T A \boldsymbol{v}_1 = \boldsymbol{v}_2^T \lambda_1 \boldsymbol{v}_1 = \lambda_1 \boldsymbol{v}_2^T \boldsymbol{v}_1
$$
另一方面, 因 $A$ 对称:
$$
\boldsymbol{v}_2^T A \boldsymbol{v}_1 = (A \boldsymbol{v}_2)^T \boldsymbol{v}_1 = (\lambda_2 \boldsymbol{v}_2)^T \boldsymbol{v}_1 = \lambda_2 \boldsymbol{v}_2^T \boldsymbol{v}_1
$$
综上两式:
$$
\lambda_1 \boldsymbol{v}_2^T \boldsymbol{v}_1 = \lambda_2 \boldsymbol{v}_2^T \boldsymbol{v}_1
$$
因 $\lambda_1 \ne \lambda_2$, 可得:
$$
\boldsymbol{v}_2^T \boldsymbol{v}_1 = 0
$$
即 $\boldsymbol{v}_1$ 与 $\boldsymbol{v}_2$ 正交.
由于任意性, 任意两个特征值不同的向量都正交.

### 10.3 正交对角化
由上可知: 任意阶实矩阵都可正交对角化.
#### 10.3.1 定义
设 $A$ 是一个 $n \times n$ 的实对称矩阵, 则 $A$ 可以**正交对角化**, 即存在一个正交矩阵 $Q$ 和一个实对角矩阵 $\Lambda$, 使得:
$$
A = Q \Lambda Q^T
$$
其中:
- $Q$ 的列是 $A$ 的一组单位正交特征向量;
- $\Lambda$ 是对角矩阵, 其对角元是 $A$ 的特征值们.
#### 10.3.2 理解
设 $A = Q \Lambda Q^T$, 其中 $A$ 是实对称矩阵, $Q$ 是正交矩阵, $\Lambda$ 是实对角矩阵.
- $Q^T$：将原坐标系旋转到特征向量构成的新坐标系.
- $\Lambda$：在新坐标系中, 按特征值进行拉伸或压缩.
- $Q$：将变换后的结果再旋转回原坐标系.
正交对角化相当于在适当的正交坐标系中, 对空间进行轴向缩放, 再转回原来的坐标系.
#### 10.3.3 谱分解
设 $A$ 是一个 $n \times n$ 的实对称矩阵, 具有如下特征分解:
- 特征值: $\lambda_1, \lambda_2, \dots, \lambda_n$.
- 单位正交特征向量: $\boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_n$.
也即, $A$ 可以正交分解为:
$$
A=PDP^T=
\begin{bmatrix}
\boldsymbol{u_{1}}&\boldsymbol{u_{2}}&\dots&\boldsymbol{u_{n}}
\end{bmatrix}
\begin{bmatrix}
\lambda_1 & 0 & \cdots & 0 \\
0 & \lambda_2 & \cdots & 0 \\
\vdots & \vdots & \ddots & \vdots \\
0 & 0 & \cdots & \lambda_n
\end{bmatrix}
\begin{bmatrix}
\boldsymbol{u_{1}}\\
\boldsymbol{u_{2}} \\
\vdots\\
\boldsymbol{u_{n}}\\
\end{bmatrix}
$$

则 $A$ 可以表示为：
$$
A = \lambda_1 \boldsymbol{v}_1 \boldsymbol{v}_1^T + \lambda_2 \boldsymbol{v}_2 \boldsymbol{v}_2^T + \cdots + \lambda_n \boldsymbol{v}_n \boldsymbol{v}_n^T
$$
这就是矩阵的谱分解.
### 10.4 酉空间
这是正交矩阵在复数空间的推广. 为了了解它, 我们必须先定义复数空间的内积.
#### 10.4.1 复数内积
给定两个复向量, 其内积定义为:
$$
\langle \boldsymbol{x}, \boldsymbol{y} \rangle = \sum_{i=1}^{n} \overline{x_i} y_i = \boldsymbol{x}^H \boldsymbol{y}
$$
复内积满足以下几个性质：
1. **共轭对称性**: $\langle \boldsymbol{x}, \boldsymbol{y} \rangle = \overline{\langle \boldsymbol{y}, \boldsymbol{x} \rangle}$
2. **共轭线性性**: 不举例.
3. **正定性**: $\langle \boldsymbol{x}, \boldsymbol{x} \rangle \ge 0$, 等号成立当且仅当 $\boldsymbol{x} = \boldsymbol{0}$.
总之, 我们可以就此定义很多内积量

#### 10.4.2 酉矩阵
一个复矩阵 $U \in \mathbb{C}^{n \times n}$ 是**酉矩阵**, 当且仅当:
$$
U^H U = UU^H = I
$$
#### 10.4.3 酉矩阵的性质
- $\overline{A}$, $A^T$, $A^{-1}$ 都是酉方阵.
- 保模长: 即 $|U\boldsymbol{x}| = |\boldsymbol{x}|$.
- 保内积: $\langle U\boldsymbol{x}, U\boldsymbol{y} \rangle = \langle \boldsymbol{x}, \boldsymbol{y} \rangle$.
- 特征值模长为 $1$.
- 列 (或行) 向量两两正交且模长为 $1$.
#### 10.4.4 酉对角化
Hermitian 矩阵是形如 $A^H=A$ 的矩阵.
存在酉矩阵 $U$, 使得
$$
U^HAU=\mathrm{diag}(\lambda_{1},\lambda_{2}\dots ,\lambda_{n})
$$
其中 $\lambda_i$ 为实数.
即:
- Hermitian 矩阵的特征值均为实数.
- 可酉对角化.

---
## 11 实二次型
### 11.1 定义
设 $A \in \mathbb{R}^{n \times n}$ 是一个实对称矩阵, $\boldsymbol{x} \in \mathbb{R}^n$ 是列向量 ,则对应的实二次型定义为:
$$
Q(\boldsymbol{x}) = \boldsymbol{x}^T A \boldsymbol{x}
$$
其中, 若 $\boldsymbol{x} = (\boldsymbol{x_{1}},\boldsymbol{x_{2}}\dots ,\boldsymbol{x_{n}})$, 则:
$$
Q(\boldsymbol{x}) = \sum_{i=1}^{n} \sum_{j=1}^{n} a_{ij} x_i x_j
$$
因为 $A$ 是对称矩阵, 交叉项 (如 $x_i x_j$) 可以合并成一项, 系数为 $2a_{ij}$.
矩阵的秩称为二次型的秩.

直观理解二次型的方式就是, 如下想象:
$$
\begin{array}{c|ccccc}
& x_1 & x_2 & x_3 & \cdots & x_n \\
\hline
x_1 & a_{11} & a_{12} & a_{13} & \cdots & a_{1n} \\
x_2 & a_{21} & a_{22} & a_{23} & \cdots & a_{2n} \\
x_3 & a_{31} & a_{32} & a_{33} & \cdots & a_{3n} \\
\vdots & \vdots & \vdots & \vdots & \ddots & \vdots \\
x_n & a_{n1} & a_{n2} & a_{n3} & \cdots & a_{nn}
\end{array}
$$

### 11.2 相合变换
#### 11.2.1 定义
设 $A, B \in \mathbb{R}^{n \times n}$ 是两个实对称矩阵, 如果存在一个**可逆矩阵** $P$, 使得:
$$
B = P^T A P
$$
则称 $A$ 与 $B$ **相合**.
注意到, 相合关系具有自反性, 对称性, 传递性, 因此其为一种等价关系.

### 11.3 二次型化简
#### 11.3.1 标准型
设原始二次型为
$$
Q(\boldsymbol{x}) = \boldsymbol{x}^T A \boldsymbol{x}
$$
我们作变量代换
$$
\boldsymbol{x} = P \boldsymbol{y}
$$

将 $Q$ 化为
$$
\begin{aligned}
Q(\boldsymbol{x}) &= \boldsymbol{x}^T(P^TDP)\boldsymbol{x}\\
&=(P\boldsymbol{x})^TD(P\boldsymbol{x})\\
&=\boldsymbol{y}^T D \boldsymbol{y} \\
&= \lambda_1 y_1^2 + \lambda_2 y_2^2 + \cdots + \lambda_n y_n^2
\end{aligned}
$$

其中 $D$ 是对角矩阵.
#### 11.3.2 配平方法
通过配方法变换变量 $(x_1, \dots, x_n) \rightarrow (y_1, \dots, y_n)$，使得：
$$
Q(x_1, \dots, x_n) = \lambda_1 y_1^2 + \lambda_2 y_2^2 + \cdots + \lambda_n y_n^2
$$
步骤为:
1. 按照变量顺序逐个配平方;
2.  每次用线性代换消去该变量与后面变量的交叉项, 使得整个后面的式子不存在这一项;
3.  反复操作, 直到只剩平方项.
实际上配平方就是在求相合矩阵.
#### 11.3.3 初等变换法
1. 构造增广矩阵:
将矩阵 $A$ 放在左边, 同时在右边附上单位阵 $I$, 形成增广矩阵：
$$
[A \,|\, I\,]
$$
我们会在 $A$ 上进行初等变换, 同时对 $I$ 做同样的操作以追踪变量替换过程.
2. 进行初等行列变换:
使用对称的初等变换将 $A$ 化为对角矩阵. 即: 同时对第 $i$ 行和第 $i$ 列做变换.
对称操作的目的是, 确保每一步操作都保持矩阵对称性. 结果为
$$
[P^TAP \,|\, P\,]
$$
变换后原本为单位矩阵的部分即为矩阵 $P$, 满足:
$$
P^T A P = D
$$

### 11.4 主轴定理
#### 11.4.1 对称阵的对角化
显然根据正交相似, 我们有:
$$
P^TAP=\operatorname{diag}(\lambda_1,\lambda_2,\ldots,\lambda_n)
$$
#### 11.4.2 主轴定理
由上可知:
$$
Q(\boldsymbol{x}) = \boldsymbol{x}^T A \boldsymbol{x}
= \boldsymbol{y}^T D \boldsymbol{y}
= \lambda_1 y_1^2 + \lambda_2 y_2^2 + \cdots + \lambda_n y_n^2
$$
变换后变量 $y_1, \dots, y_n$ 所对应的新坐标系的轴, 称为主轴方向.
主轴和这些向量组是不唯一的, 但是既然相合是一个等价类, 就理应有类似的标准型. 我们可以证明, 实际上:

### 11.5 相合标准型
对任意实对称矩阵 $A$, 存在一个可逆矩阵 $P$, 使得:
$$
P^T A P = \mathrm{diag}(1, \dots, 1,\ -1, \dots, -1,\ 0, \dots, 0)
$$
即:
$$
P^T A P = \begin{bmatrix}
I_p & 0 & 0 \\
0 & -I_q & 0 \\
0 & 0 & 0_r
\end{bmatrix}
$$
其中:
- $I_p$ 是 $p \times p$ 的单位矩阵.
- $-I_q$ 是 $q \times q$ 的负单位矩阵.
- $0_r$ 是 $r \times r$ 的零矩阵.
- $p + q + r = n$.
由此我们可以导出下面的惯性定理.
#### 11.5.1 惯性定理
我们找到了一个相合不变量: 即不论进行如何的相合变换; 正, 负, 零的对角元个数 (即 $p, q, r$) 都是不变量.
实际上, 这三个数可以根据主轴定理里的特征值的正负性看出.
这三个数分别称为:
- **正惯性指数** $p$
- **负惯性指数** $q$
- **零惯性指数** $r$
由惯性指数, 我们可以给出很多二次型的分类, 比如:
#### 11.5.2 分类
1. 二维:
	椭圆 双曲 抛物线.
2. 三维:
	椭球 双曲 抛物 二次锥 二次柱.

### 11.6 正定二次型
#### 11.6.1 二次型的分类
一个二次型是:
- 正定的, 如果对所有 $\boldsymbol{x}\neq 0$ 都有 $Q(\boldsymbol{x})>0$;
- 半正定的, 如果对所有 $\boldsymbol{x}\neq 0$ 都有 $Q(\boldsymbol{x})\geq0$;
- 负定的, 如果对所有 $\boldsymbol{x}\neq 0$ 都有 $Q(\boldsymbol{x})<0$;
- 半负定的, 如果对所有 $\boldsymbol{x}\neq 0$ 都有 $Q(\boldsymbol{x})\leq0$;
- 不定的, 如果正负都有.

#### 11.6.2 正定性质
我们先只讨论正定. 易知, 其充要条件为: 正惯性指数等于 $n$.
由此可知:
- 矩阵满秩;
- 矩阵相合于单位阵;
- 矩阵的所有特征值都是正数;
- $A$ 所有**顺序主子式**为正.
那么什么是顺序主子式呢 ?
#### 11.6.3 Sylvester 判据
即: $A$ 正定的充要条件为, $A$ 所有顺序主子式为正
$A$ 的 $k$ 阶顺序主子式是指从左上角开始的 $k \times k$ 子矩阵的行列式:
$$
D_k = \det \begin{bmatrix}
a_{11} & \cdots & a_{1k} \\
\vdots & \ddots & \vdots \\
a_{k1} & \cdots & a_{kk}
\end{bmatrix},\ \ k = 1, 2, \dots, n
$$
正定当且仅当所有顺序主子式均为正:
$$
\det(A_k)>0,\ \ k=1,2,\ldots,n
$$
负定矩阵则稍微复杂. 负定当且仅当顺序主子式符号交替变化, 且奇数阶主子式为负, 偶数阶主子式为正, 即:
$$
(-1)^k\det(A_k)>0,\ \ k=1,2,\ldots,n
$$
这个判据在判断二次型的正定性的时候非常好用 !

#### 11.6.4 半正定性质
类比可知:
- 负惯性指数为 $0$.
- 特征值大于等于 $0$.
- 行列式大于等于 $0$.

### 11.7 条件约束极值
设目标函数是一个二次型:
$$
Q(\boldsymbol{x}) = \boldsymbol{x}^T A \boldsymbol{x}, \quad A = A^T \in \mathbb{R}^{n \times n}
$$
要求在约束条件:
$$
\boldsymbol{x}^T\boldsymbol{x}=1
$$
下, 使 $Q(\boldsymbol{x})$ 取极小值或极大值.
可转化为, 在单位球面上使 $Q(\boldsymbol{x})$ 取极值, 进而可转化为特征值问题.
结论如下:
- 极大值: 最大特征值 $\lambda_{1}$;
- 极小值: 最小特征值 $\lambda_{2}$;
且取值点为对应特征向量.

若进一步强化约束条件, 使得 $\boldsymbol{x}^T\boldsymbol{u_{i}}=0$, 那么最大值可以取到第二大特征值 $\lambda_{2}$.
以此类推, 可求任意约束条件.

### 11.8 奇异值分解 (SVD) 
<center><font color="#ff0000">本章并不是线性代数 B 的考点, 了解即可.</font></center>

奇异值分解是矩阵分解理论中最为普遍的形式, 它将正交对角化的思想从实对称方阵推广到了任意维度的实矩阵.

#### 11.8.1 SVD 的定义
设 $A \in \mathbb{R}^{m \times n}$ 且 $\operatorname{rank}(A) = r$. 则存在正交矩阵 $U \in \mathbb{R}^{m \times m}$ 和 $V \in \mathbb{R}^{n \times n}$, 以及一个准对角矩阵 $\Sigma \in \mathbb{R}^{m \times n}$, 使得:
$$
A = U \Sigma V^T
$$
其中:
- $U = [\boldsymbol{u}_1, \boldsymbol{u}_2, \dots, \boldsymbol{u}_m]$, 其列向量称为**左奇异向量**.
- $V = [\boldsymbol{v}_1, \boldsymbol{v}_2, \dots, \boldsymbol{v}_n]$, 其列向量称为**右奇异向量**.
- $\Sigma$ 的非零元素全在主对角线上, 记为 $\sigma_1, \sigma_2, \dots, \sigma_r$, 称为**奇异值**. 通常规定它们按降序排列:  $\sigma_1 \ge \sigma_2 \ge \dots \ge \sigma_r > 0$.

#### 11.8.2 几何变换视角
任意线性映射 $\mathscr{A}: \mathbb{R}^n \to \mathbb{R}^m, \boldsymbol{x} \mapsto A\boldsymbol{x}$, 通过 SVD 可以分解为三个基本变换的复合:
1. $V^T$: 在 $\mathbb{R}^n$ 内的正交变换, 把主轴方向旋转到右奇异向量对应的方向.
2. $\Sigma$: 从 $\mathbb{R}^n$ 到 $\mathbb{R}^m$ 的映射, 沿坐标轴进行缩放, 奇异值即为缩放系数.
3. $U$: 在 $\mathbb{R}^m$ 内的正交变换, 把主轴方向旋转到左奇异向量对应的方向.
注意上面所说的所有旋转其实是旋转或反射.

这也表明, 在 $\mathbb{R}^n$ 中的单位球面, 经过任意线性映射后, 在 $\mathbb{R}^m$ 中一定映射为一个超椭球面, 奇异值正是该超椭球半轴的长度. 奇异值也就代表着这个线性变换在哪些方向"用力"比较大, 哪些方向"用力"比较小.

#### 11.8.3 Eckart - Young 截断定理
将 SVD 展写为外积的叠加形式, 这一步被称为外积展开:
$$
A = \sum_{i=1}^{r} \sigma_i \boldsymbol{u}_i \boldsymbol{v}_i^T
$$
Eckart - Young - Mirsky 定理指出: 若要求在秩不超过 $k$ ($k < r$) 的矩阵集合中, 寻找一个与原矩阵 $A$ 在 Frobenius 范数下距离最近的矩阵 $A_k$, 其最优解恰好由 SVD 的前 $k$ 项截断给出:
$$
A_k = \sum_{i=1}^{k} \sigma_i \boldsymbol{u}_i \boldsymbol{v}_i^T
$$
差的范数可以被类比为"残差", 换言之, 前 $k$ 项截断可以在压缩掉一部分冗余信息的情况下, 尽可能的贴合原矩阵. 这经常被用在图片压缩中. 对于一张图片而言, 其包含非常多的冗余信息. 我们只需要取前 $k$ 项奇异值, 就可以在极大压缩体积的条件下保留尽可能多的信息.

#### 11.8.4 Moore - Penrose 伪逆
对于非方阵或不可逆矩阵 $A$, 利用 SVD 可以定义其广义逆矩阵 $A^+$:
$$
A^+ = V \Sigma^+ U^T
$$
其中 $\Sigma^+ \in \mathbb{R}^{n \times m}$ 是将 $\Sigma$ 的非零奇异值取倒数, 并转置矩阵形状得到的矩阵. 伪逆是满足 4 个 Penrose 方程的唯一解.

伪逆常被用在求最小二乘解的过程中. 同时也可以被用来解决冗余或病态系统.

### 11.9 一些之后的东西
在目前我们很少接触到的 QR 分解, LU 分解, SVD 分解, 乃至 Schur 分解等等, 是数值线性代数的核心之一. 如果说我们所涉及到的线性代数所追求的是准确与真理, 那么数值线性代数所讲究的就是妥协. 面对病态矩阵乃至极大稀疏矩阵时, 仍然保持完全准确的思维会极大的增加计算的难度以及存储的容量需求.

现代计算机计算能力的爆发, 很大程度上也来源于其学会了疯狂地做大量的矩阵运算的能力. 图形渲染, 图像处理, 大数据搜索, 乃至机器学习, 都会运用到大量这些我们在正常课程中一带而过的知识点. 略过它, 也只是因为我们的课程范围内不需要这些东西, 而并不代表它们不重要或是不美丽.

(完)
2026.7


[^1]: 这种朴素的理解完全不是真正的信息论学科. 在这种秩为一的特殊情况下, 一个矩阵可以被拆分为向量与向量转置的外积, 或者用张量的视角来说, 是两个张量的张量积.

[^2]: 回想一下我们在高中所学过的三点共线定理: $\vec{\mathrm{OA}}=\lambda \vec{\mathrm{OB}}+(1-\lambda)\vec{\mathrm{OC}}$. 移项就会发现, 这其实等价于 OA、OB、OC 三个向量通过特定系数的组合可以等于 0. 也就是说其线性相关. 线性相关性和共平面 / 共线的特性是一致的.

[^3]:  在后续的知识点中, 我们会遇到相似和相合变换, 可以知道它们是不改变秩的.

[^4]: 这是在 LaTeX 里输入行列式两边那个 || 的方法

[^5]: 目前我们还只能做一些简单的处理, 学到特征值时, 迹的威力才会真正体现. 当你学习了张量分析并且知道了各种规范之后, 这个东西就不再看起来那么友善了.

[^6]: 这一章涉及到秩的概念, 大家学完了秩再来看这一小节.

[^7]: 这个定义比较暧昧, 但是我们先只引入向量和度量矩阵都是实数的内积.

[^8]: 有点像くろねこ.

[^9]: 严谨地说: 直和为

[^10]: 在量子力学的 Dirac 符号里也通常约定第二变元即右矢为线性, 第一变元为共轭线性.
