---
title: 电磁学（一）｜基本电磁学的公式与推导
date: 2026-12-14
topic: 电磁学笔记
---

同样是半径为 `a` 的圆环，均匀带电时圆心的电场为零，通入稳恒电流后圆心的磁场却沿轴线方向。区别在哪里？沿圆环取两个相对的源点，库仑定律中的径向矢量反向抵消，毕奥–萨伐尔定律中的电流元也同时反向，两个叉积反而相加。

本文使用国际单位制，先讨论真空中的静电场和稳恒电流的磁场，最后用电磁感应说明静场结论的适用范围。

## 目录
{: #contents }

1. [数学基础](#part-1)
2. [电荷与电流](#part-2)
3. [真空中电场与磁场的基本定律](#part-3)
4. [电磁场的基本定理](#part-4)
5. [电势与磁矢势](#part-5)
6. [场的边界条件与唯一性定理](#part-6)
7. [典型电场与磁场模型](#part-7)
8. [电偶极子、磁偶极子与多极展开](#part-8)
9. [电磁场中的力与力矩](#part-9)
10. [电磁感应基础](#part-10)

## 1. 数学基础
{: #part-1 }

### 1.1 梯度、散度与旋度

设标量场为 `f`，矢量场为 `\mathbf A`。

#### （1）梯度 Gradient

`\boxed{ \nabla f= \dfrac{\partial f}{\partial x}\mathbf e_x+ \dfrac{\partial f}{\partial y}\mathbf e_y+ \dfrac{\partial f}{\partial z}\mathbf e_z }`
{: .equation }

由全微分可得

`\mathrm{d}f=\nabla f\cdot \mathrm{d}\mathbf l.`
{: .equation }

沿单位矢量 `\mathbf n` 的方向导数为

`\dfrac{\partial f}{\partial n} =\nabla f\cdot\mathbf n.`
{: .equation }

物理意义为标量场增长最快的方向及其变化率。

#### （2）散度 Divergence

`\boxed{ \nabla\cdot\mathbf A =\dfrac{\partial A_x}{\partial x} +\dfrac{\partial A_y}{\partial y} +\dfrac{\partial A_z}{\partial z} }`
{: .equation }

其坐标无关定义为

`\nabla\cdot\mathbf A =\lim_{\Delta V\to0} \dfrac{\displaystyle\oiint_{\partial\Delta V} \mathbf A\cdot \mathrm{d}\mathbf S}{\Delta V}.`
{: .equation }

**推导思想：**取一个无穷小长方体，将相对两个面的通量作差并进行一阶泰勒展开。

例如 `x` 方向的净流出通量为

`\begin{aligned} \mathrm{d}\Phi_x &=[A_x(x+\mathrm{d}x)-A_x(x)]\,\mathrm{d}y\,\mathrm{d}z\\ &=\dfrac{\partial A_x}{\partial x}\mathrm{d}V. \end{aligned}`
{: .equation }

三个方向相加即可得到散度。

#### （3）旋度 Curl

`\boxed{ \nabla\times\mathbf A= \begin{vmatrix} \mathbf e_x&\mathbf e_y&\mathbf e_z\\ \partial_x&\partial_y&\partial_z\\ A_x&A_y&A_z \end{vmatrix} }`
{: .equation }

其几何定义为

`(\nabla\times\mathbf A)\cdot\mathbf n =\lim_{\Delta S\to0} \dfrac{\displaystyle\oint_{\partial\Delta S} \mathbf A\cdot \mathrm{d}\mathbf l}{\Delta S}.`
{: .equation }

推导方法与散度类似，取无穷小矩形回路，将四条边上的积分相加。

### 1.2 三个基本积分定理

| 定理 | 公式 |
|---|---|
| 梯度定理 | `\displaystyle\int_A^B\nabla f\cdot \mathrm{d}\mathbf l=f(B)-f(A)` |
| Gauss 散度定理 | `\displaystyle\oiint_{\partial V}\mathbf A\cdot \mathrm{d}\mathbf S=\iiint_V\nabla\cdot\mathbf A\,\mathrm{d}V` |
| Stokes 定理 | `\displaystyle\oint_{\partial S}\mathbf A\cdot \mathrm{d}\mathbf l=\iint_S(\nabla\times\mathbf A)\cdot \mathrm{d}\mathbf S` |

后两个定理有着非常相似的证明思想：

- 将整个区域划分成大量无穷小区域；
- 对每个小区域使用散度或旋度的局部定义；
- 将所有小区域求和；
- 内部公共边界因方向相反而抵消；
- 最终只留下整个区域的外边界。

这也是后面在积分形式和微分形式之间转换的数学基础。

### 1.3 常用矢量恒等式

`\boxed{\nabla\times(\nabla f)=0}`
{: .equation }

`\boxed{\nabla\cdot(\nabla\times\mathbf A)=0}`
{: .equation }

`\boxed{ \nabla\times(\nabla\times\mathbf A) =\nabla(\nabla\cdot\mathbf A)-\nabla^2\mathbf A }`
{: .equation }

`\nabla\cdot(f\mathbf A) =f\nabla\cdot\mathbf A+\mathbf A\cdot\nabla f`
{: .equation }

`\nabla\times(f\mathbf A) =f\nabla\times\mathbf A+\nabla f\times\mathbf A`
{: .equation }

`\nabla\cdot(\mathbf A\times\mathbf B) =\mathbf B\cdot(\nabla\times\mathbf A) -\mathbf A\cdot(\nabla\times\mathbf B).`
{: .equation }

前两个恒等式来源于二阶混合偏导数的可交换性，其余公式可以通过分量展开或 Levi-Civita 符号证明。

### 1.4 距离函数及其导数

统一记场点为 `\mathbf r`，源点为 `\mathbf r'`，并令

`\mathbf R=\mathbf r-\mathbf r', \qquad R=|\mathbf R|.`
{: .equation }

则

`\nabla R=\dfrac{\mathbf R}{R}`
{: .equation }

`\boxed{ \nabla\dfrac{1}{R}=-\dfrac{\mathbf R}{R^3} }`
{: .equation }

`\boxed{ \nabla'\dfrac{1}{R}=\dfrac{\mathbf R}{R^3} }`
{: .equation }

其中 `\nabla` 对场点求导，`\nabla'` 对源点求导。

这个负号在磁矢势和偶极子的推导中尤其重要。

### 1.5 狄拉克 δ 函数与基本解

把总电荷为 `Q` 的均匀带电球缩到一点。半径为 `a` 时，球内密度为 `\dfrac{3Q}{4\pi a^3}`，球外为零。对任意光滑且有紧支撑的试验函数 `f`，有

`\int\rho_a f\,\mathrm{d}V =Q\dfrac{\int_{|\mathbf r-\mathbf r_0|<a} f\,\mathrm{d}V}{\tfrac{4\pi a^3}{3}} \longrightarrow Q f(\mathbf r_0).`
{: .equation }

右边用到了连续函数在小球内的平均值趋于球心值。这个极限定义了点电荷的密度 `Q\delta^{(3)}(\mathbf r-\mathbf r_0)`。δ 是分布，它的含义由积分中的取值作用给出。

`\iiint_{\mathbb R^3} f(\mathbf r)\delta^{(3)}(\mathbf r-\mathbf r_0)\mathrm{d}V =f(\mathbf r_0).`
{: .equation }

电磁学中非常重要的恒等式为

`\boxed{ \nabla\cdot\dfrac{\mathbf R}{R^3} =4\pi\delta^{(3)}(\mathbf R) }`
{: .equation }

等价地，

`\boxed{ \nabla^2\dfrac{1}{R}=-4\pi\delta^{(3)}(\mathbf R) }`
{: .equation }

**推导过程：**

当 `R\neq0` 时，利用球坐标下的散度公式，

`\nabla\cdot\dfrac{\mathbf e_R}{R^2} =\dfrac{1}{R^2}\dfrac{\partial}{\partial R} \left(R^2\dfrac{1}{R^2}\right)=0.`
{: .equation }

但是对包围原点的球面，

`\oiint_S\dfrac{\mathbf e_R}{R^2} \cdot \mathrm{d}\mathbf S =\dfrac{1}{R^2}4\pi R^2=4\pi.`
{: .equation }

因此散度在原点以外处处为零，却在包含原点的区域内具有总量 `4\pi`。用广义函数表示，即得到上述结果。

这条恒等式实际上贯穿了整个静态电磁学。

## 2. 电荷与电流
{: #part-2 }

### 2.1 电荷的基本性质

- 电荷的可加性；
- 电荷守恒；
- 电荷量子化。普通孤立物体的净电荷满足 `q=ne`。

连续电荷分布可以分为三种。

| 分布 | 密度 | 电荷微元 |
|---|---|---|
| 线分布 | `\lambda=\dfrac{\mathrm{d}q}{\mathrm{d}l}` | `\mathrm{d}q=\lambda \mathrm{d}l` |
| 面分布 | `\sigma=\dfrac{\mathrm{d}q}{\mathrm{d}S}` | `\mathrm{d}q=\sigma \mathrm{d}S` |
| 体分布 | `\rho=\dfrac{\mathrm{d}q}{\mathrm{d}V}` | `\mathrm{d}q=\rho \mathrm{d}V` |

对于离散点电荷，也可以统一写为

`\rho(\mathbf r)= \sum_i q_i\delta^{(3)}(\mathbf r-\mathbf r_i).`
{: .equation }

### 2.2 电流与电流密度

`\boxed{I=\dfrac{\mathrm{d}q}{\mathrm{d}t}}`
{: .equation }

设载流子的数密度为 `n`，电荷为 `q`，平均漂移速度为 `\mathbf v`。

在 `\mathrm{d}t` 时间内，穿过面积元的电荷量为

`\mathrm{d}q=nq\mathbf v\cdot \mathrm{d}\mathbf S\,\mathrm{d}t.`
{: .equation }

因此定义

`\boxed{\mathbf J=nq\mathbf v}`
{: .equation }

对于多种载流子，

`\mathbf J=\sum_i n_iq_i\mathbf v_i.`
{: .equation }

电流为

`\boxed{I=\iint_S\mathbf J\cdot \mathrm{d}\mathbf S}.`
{: .equation }

相应地，线电流、面电流、体电流在场积分中的源微元具有对应关系

`\boxed{ I\,\mathrm{d}\mathbf l' \longleftrightarrow \mathbf K\,\mathrm{d}S' \longleftrightarrow \mathbf J\,\mathrm{d}V' }`
{: .equation }

其中 `\mathbf K` 为面电流密度，单位为 `\dfrac{\mathrm A}{\mathrm m}`。

### 2.3 电荷守恒与连续性方程

对于任意固定闭合区域 `V`，流出的电流等于内部电荷的减少率。

`\oiint_{\partial V}\mathbf J\cdot \mathrm{d}\mathbf S =-\dfrac{\mathrm{d}}{\mathrm{d}t}\iiint_V\rho\,\mathrm{d}V.`
{: .equation }

使用散度定理，

`\iiint_V \left( \nabla\cdot\mathbf J+ \dfrac{\partial\rho}{\partial t} \right)\mathrm{d}V=0.`
{: .equation }

由于区域任意，

`\boxed{ \nabla\cdot\mathbf J+ \dfrac{\partial\rho}{\partial t}=0 }`
{: .equation }

对于稳恒电流，

`\boxed{\nabla\cdot\mathbf J=0}`
{: .equation }

这一结论是后面推导安培环路定理的必要条件，也为电路部分的基尔霍夫电流定律奠定基础。

## 3. 真空中电场与磁场的基本定律
{: #part-3 }

这里选取库仑定律与毕奥–萨伐尔定律作为静态场论的实验出发点。

### 3.1 库仑定律

真空中两个静止点电荷间的作用力为

`\boxed{ \mathbf F_{1\to2} =\dfrac{1}{4\pi\varepsilon_0} \dfrac{q_1q_2}{|\mathbf r_2-\mathbf r_1|^3} (\mathbf r_2-\mathbf r_1) }`
{: .equation }

定义电场强度

`\mathbf E=\lim_{q_0\to0}\dfrac{\mathbf F}{q_0}.`
{: .equation }

得到点电荷的电场

`\boxed{ \mathbf E(\mathbf r) =\dfrac{1}{4\pi\varepsilon_0} \dfrac{q\mathbf R}{R^3} }`
{: .equation }

利用叠加原理，

`\boxed{ \mathbf E(\mathbf r) =\dfrac{1}{4\pi\varepsilon_0} \iiint \dfrac{\rho(\mathbf r')\mathbf R}{R^3}\mathrm{d}V' }`
{: .equation }

线电荷、面电荷的情况只需替换相应的积分微元。

### 3.2 毕奥–萨伐尔定律

稳恒电流元产生的磁感应强度为

`\boxed{ \mathrm{d}\mathbf B =\dfrac{\mu_0}{4\pi} \dfrac{I\,\mathrm{d}\mathbf l'\times\mathbf R}{R^3} }`
{: .equation }

对整个电流回路积分，

`\boxed{ \mathbf B(\mathbf r) =\dfrac{\mu_0 I}{4\pi} \oint_L \dfrac{\mathrm{d}\mathbf l'\times\mathbf R}{R^3} }`
{: .equation }

体电流形式为

`\boxed{ \mathbf B(\mathbf r) =\dfrac{\mu_0}{4\pi} \iiint \dfrac{\mathbf J(\mathbf r')\times\mathbf R}{R^3}\mathrm{d}V' }`
{: .equation }

**怎样从线电流过渡到体电流？** 沿稳恒电流的流线取一束细电流管。管壁没有电流穿过，第 2 节的连续性方程保证同一管内各横截面的电流相同。取垂直于流线的截面 `\mathrm{d}S_\perp`，切向单位矢量为 `\mathbf t`，则

`\mathrm{d}I=|\mathbf J|\mathrm{d}S_\perp,\qquad \mathrm{d}I\,\mathrm{d}\mathbf l'=\mathbf J\,\mathrm{d}S_\perp \mathrm{d}l'=\mathbf J\,\mathrm{d}V'.`
{: .equation }

把每根细管的贡献相加，沿管的线积分与横截面上的积分合并，就得到体电流形式。反过来，把细导线写成集中在曲线上的电流密度，

`\mathbf J(\mathbf r')=I\oint_L\delta^{(3)}(\mathbf r'-\mathbf s)\,\mathrm{d}\mathbf s.`
{: .equation }

代入体积分，δ 的取值作用恰好还原线积分。对于薄电流层，沿厚度积分得到 `\mathbf K=\int\mathbf J_\parallel\,\mathrm{d}n`，源微元相应变成 `\mathbf K\,\mathrm{d}S'`。

### 3.3 两个定律的比较

| 性质 | 电场 | 磁场 |
|---|---|---|
| 场源 | 电荷 | 稳恒电流 |
| 积分核 | `\dfrac{\mathbf R}{R^3}` | `\dfrac{\mathbf R}{R^3}` |
| 运算 | 标量乘法 | 矢量叉乘 |
| 场方向 | 沿径向 | 垂直于电流元与径向 |
| 叠加原理 | 成立 | 成立 |

两者具有相同的距离依赖关系，却由于叉乘的存在表现出完全不同的几何性质。

## 4. 电磁场的基本定理
{: #part-4 }

### 4.1 电场的高斯定理

#### 积分形式

`\boxed{ \oiint_S\mathbf E\cdot \mathrm{d}\mathbf S =\dfrac{Q_{\mathrm{in}}}{\varepsilon_0} }`
{: .equation }

#### 推导一：立体角法

点电荷通过面积元的电通量为

`\mathrm{d}\Phi_E =\dfrac{q}{4\pi\varepsilon_0} \dfrac{\cos\theta\,\mathrm{d}S}{R^2}.`
{: .equation }

利用有向立体角定义

`\mathrm{d}\Omega=\dfrac{\cos\theta\,\mathrm{d}S}{R^2},`
{: .equation }

可得

`\mathrm{d}\Phi_E=\dfrac{q}{4\pi\varepsilon_0}\mathrm{d}\Omega.`
{: .equation }

对于闭合曲面，

`\oiint_S\mathrm{d}\Omega= \begin{cases} 4\pi,&q\text{ 位于内部},\\ 0,&q\text{ 位于外部}. \end{cases}`
{: .equation }

再由叠加原理推广至任意电荷分布。

#### 推导二：直接求散度

`\begin{aligned} \nabla\cdot\mathbf E &=\dfrac{1}{4\pi\varepsilon_0} \iiint\rho(\mathbf r') \nabla\cdot\dfrac{\mathbf R}{R^3}\mathrm{d}V'\\ &=\dfrac{1}{\varepsilon_0} \iiint\rho(\mathbf r') \delta^{(3)}(\mathbf r-\mathbf r')\mathrm{d}V'. \end{aligned}`
{: .equation }

得到微分形式

`\boxed{\nabla\cdot\mathbf E=\dfrac{\rho}{\varepsilon_0}}.`
{: .equation }

### 4.2 静电场的环路定理

根据

`\dfrac{\mathbf R}{R^3} =-\nabla\dfrac{1}{R},`
{: .equation }

点电荷电场可以写成

`\mathbf E =-\nabla\left(\dfrac{q}{4\pi\varepsilon_0R}\right).`
{: .equation }

于是

`\nabla\times\mathbf E =-\nabla\times\nabla \left(\dfrac{q}{4\pi\varepsilon_0R}\right)=0.`
{: .equation }

由叠加原理，

`\boxed{\nabla\times\mathbf E=0}.`
{: .equation }

再由 Stokes 定理，

`\boxed{\oint_L\mathbf E\cdot \mathrm{d}\mathbf l=0}.`
{: .equation }

由此得到以下等价性质。在通常的单连通区域内：

- 静电场为无旋场；
- 静电场为保守场；
- 静电力做功与路径无关；
- 可以定义单值电势函数。

### 4.3 磁场的高斯定理

从毕奥–萨伐尔定律出发，

`\mathbf B =\dfrac{\mu_0}{4\pi} \iiint \mathbf J(\mathbf r')\times\dfrac{\mathbf R}{R^3}\mathrm{d}V'.`
{: .equation }

注意到

`\begin{aligned} \mathbf J(\mathbf r')\times\dfrac{\mathbf R}{R^3} &=\nabla\dfrac{1}{R}\times\mathbf J(\mathbf r')\\ &=\nabla\times\dfrac{\mathbf J(\mathbf r')}{R}. \end{aligned}`
{: .equation }

这里 `\mathbf J(\mathbf r')` 对场点坐标而言是常量。

于是

`\mathbf B =\nabla\times \left( \dfrac{\mu_0}{4\pi} \iiint\dfrac{\mathbf J(\mathbf r')}{R}\mathrm{d}V' \right).`
{: .equation }

由旋度的散度恒为零，

`\boxed{\nabla\cdot\mathbf B=0}.`
{: .equation }

使用散度定理，

`\boxed{\oiint_S\mathbf B\cdot \mathrm{d}\mathbf S=0}.`
{: .equation }

其物理意义为磁场没有孤立的磁荷源，磁感线不会在有限空间内凭空产生或终止。

### 4.4 安培环路定理

#### 积分形式

`\boxed{ \oint_L\mathbf B\cdot \mathrm{d}\mathbf l =\mu_0 I_{\mathrm{through}} }`
{: .equation }

其中

`I_{\mathrm{through}}=\iint_S\mathbf J\cdot \mathrm{d}\mathbf S.`
{: .equation }

#### 微分形式

`\boxed{\nabla\times\mathbf B=\mu_0\mathbf J}`
{: .equation }

#### 一般性推导

令

`\mathbf A= \dfrac{\mu_0}{4\pi} \iiint\dfrac{\mathbf J(\mathbf r')}{R}\mathrm{d}V'.`
{: .equation }

根据上一节，

`\mathbf B=\nabla\times\mathbf A.`
{: .equation }

因此

`\nabla\times\mathbf B =\nabla(\nabla\cdot\mathbf A)-\nabla^2\mathbf A.`
{: .equation }

**第一步，证明 `\nabla\cdot\mathbf A=0`。**

`\begin{aligned} \nabla\cdot\mathbf A &=\dfrac{\mu_0}{4\pi} \iiint\mathbf J\cdot\nabla\dfrac{1}{R}\,\mathrm{d}V'\\ &=-\dfrac{\mu_0}{4\pi} \iiint\mathbf J\cdot\nabla'\dfrac{1}{R}\,\mathrm{d}V'. \end{aligned}`
{: .equation }

利用乘积求导公式，

`\mathbf J\cdot\nabla'\dfrac{1}{R} =\nabla'\cdot\dfrac{\mathbf J}{R} -\dfrac{\nabla'\cdot\mathbf J}{R}.`
{: .equation }

于是

`\nabla\cdot\mathbf A =-\dfrac{\mu_0}{4\pi} \oiint_{S_\infty}\dfrac{\mathbf J}{R}\cdot \mathrm{d}\mathbf S' +\dfrac{\mu_0}{4\pi} \iiint\dfrac{\nabla'\cdot\mathbf J}{R}\mathrm{d}V'.`
{: .equation }

对于局域分布的稳恒电流，第一个积分因无穷远处电流消失而为零，第二个积分由连续性方程为零。

因此

`\nabla\cdot\mathbf A=0.`
{: .equation }

**第二步，计算 `\nabla^2\mathbf A`。**

`\begin{aligned} \nabla^2\mathbf A &=\dfrac{\mu_0}{4\pi} \iiint\mathbf J(\mathbf r') \nabla^2\dfrac{1}{R}\,\mathrm{d}V'\\ &=-\mu_0\iiint\mathbf J(\mathbf r') \delta^{(3)}(\mathbf r-\mathbf r')\mathrm{d}V'\\ &=-\mu_0\mathbf J(\mathbf r). \end{aligned}`
{: .equation }

最终得到

`\boxed{ \nabla\times\mathbf B =0-(-\mu_0\mathbf J) =\mu_0\mathbf J }`
{: .equation }

再使用 Stokes 定理即可得到积分形式。

对安培环路定理的微分形式取散度，左侧恒为零，右侧却等于 `-\mu_0\partial_t\rho`。一旦出现局部电荷积累，原式就需要修正。

### 4.5 四大定理总结

| 定理 | 积分形式 | 微分形式 |
|---|---|---|
| 电场高斯定理 | `\displaystyle\oiint_S\mathbf E\cdot \mathrm{d}\mathbf S=\dfrac{Q}{\varepsilon_0}` | `\displaystyle\nabla\cdot\mathbf E=\dfrac{\rho}{\varepsilon_0}` |
| 静电场环路定理 | `\displaystyle\oint_L\mathbf E\cdot \mathrm{d}\mathbf l=0` | `\displaystyle\nabla\times\mathbf E=0` |
| 磁场高斯定理 | `\displaystyle\oiint_S\mathbf B\cdot \mathrm{d}\mathbf S=0` | `\displaystyle\nabla\cdot\mathbf B=0` |
| 安培环路定理 | `\displaystyle\oint_L\mathbf B\cdot \mathrm{d}\mathbf l=\mu_0I` | `\displaystyle\nabla\times\mathbf B=\mu_0\mathbf J` |

其中电场高斯定理、磁场高斯定理在时变电磁场中仍然成立，两个环路定理则需要推广。

## 5. 电势与磁矢势
{: #part-5 }

### 5.1 电势及电势差

由于静电场环路积分为零，

`\int_A^B\mathbf E\cdot \mathrm{d}\mathbf l`
{: .equation }

仅与起点和终点有关。

定义

`\boxed{ \varphi_A-\varphi_B =\int_A^B\mathbf E\cdot \mathrm{d}\mathbf l }`
{: .equation }

选取参考点 `\mathbf r_0`，

`\varphi(\mathbf r) =-\int_{\mathbf r_0}^{\mathbf r} \mathbf E\cdot \mathrm{d}\mathbf l+\varphi(\mathbf r_0).`
{: .equation }

由全微分，

`\mathrm{d}\varphi=-\mathbf E\cdot \mathrm{d}\mathbf l.`
{: .equation }

所以

`\boxed{\mathbf E=-\nabla\varphi}.`
{: .equation }

对于局域电荷分布，取无穷远为零电势点，

`\boxed{ \varphi(\mathbf r)= \dfrac{1}{4\pi\varepsilon_0} \iiint\dfrac{\rho(\mathbf r')}{R}\mathrm{d}V' }`
{: .equation }

特别注意，无限长带电直线、无限大带电平面等问题通常不能选取无穷远为零电势点。

### 5.2 泊松方程与拉普拉斯方程

将

`\mathbf E=-\nabla\varphi`
{: .equation }

代入高斯定理，

`\nabla\cdot(-\nabla\varphi) =\dfrac{\rho}{\varepsilon_0}.`
{: .equation }

得到泊松方程

`\boxed{\nabla^2\varphi=-\dfrac{\rho}{\varepsilon_0}}.`
{: .equation }

无电荷区域中得到拉普拉斯方程

`\boxed{\nabla^2\varphi=0}.`
{: .equation }

这提供了第三种静电场求解方法。

| 方法 | 适用情况 |
|---|---|
| 库仑定律积分 | 已知电荷分布 |
| 高斯定理 | 高度对称的电荷分布 |
| 泊松/拉普拉斯方程 | 已知边界条件，电荷分布部分未知 |

### 5.3 磁矢势

由于

`\nabla\cdot\mathbf B=0,`
{: .equation }

可以在适当区域内引入磁矢势

`\boxed{\mathbf B=\nabla\times\mathbf A}.`
{: .equation }

由前面的推导，

`\boxed{ \mathbf A(\mathbf r) =\dfrac{\mu_0}{4\pi} \iiint\dfrac{\mathbf J(\mathbf r')}{R}\mathrm{d}V' }`
{: .equation }

线电流形式为

`\boxed{ \mathbf A(\mathbf r) =\dfrac{\mu_0 I}{4\pi} \oint_L\dfrac{\mathrm{d}\mathbf l'}{R} }`
{: .equation }

利用 Stokes 定理，

`\boxed{ \Phi_B=\iint_S\mathbf B\cdot \mathrm{d}\mathbf S =\oint_{\partial S}\mathbf A\cdot \mathrm{d}\mathbf l }`
{: .equation }

这条公式在后面的电磁感应、自感与互感中会非常有用。

### 5.4 规范自由度

电势存在加常数的自由度，

`\varphi'=\varphi+C.`
{: .equation }

磁矢势具有更广泛的自由度，

`\boxed{\mathbf A'=\mathbf A+\nabla\chi}.`
{: .equation }

因为

`\nabla\times\mathbf A' =\nabla\times\mathbf A+\nabla\times\nabla\chi =\mathbf B.`
{: .equation }

选取库仑规范

`\boxed{\nabla\cdot\mathbf A=0},`
{: .equation }

则安培环路定理给出

`\boxed{\nabla^2\mathbf A=-\mu_0\mathbf J}.`
{: .equation }

### 5.5 电势与磁矢势的对应关系

| | 电势 | 磁矢势 |
|---|---|---|
| 类型 | 标量 | 矢量 |
| 场与势 | `\mathbf E=-\nabla\varphi` | `\mathbf B=\nabla\times\mathbf A` |
| 源 | `\rho` | `\mathbf J` |
| 泊松方程 | `\nabla^2\varphi=-\dfrac{\rho}{\varepsilon_0}` | `\nabla^2\mathbf A=-\mu_0\mathbf J` |
| 自由度 | 加常数 | 加梯度 |
| 积分核 | `\dfrac{1}{R}` | `\dfrac{1}{R}` |

磁矢势的泊松方程采用库仑规范。

## 6. 场的边界条件与唯一性定理
{: #part-6 }

这一章暂时只涉及真空中的面电荷、面电流，介质交界面的推广留到第二部分。

### 6.1 电场边界条件

令单位法向量 `\mathbf n` 从区域 1 指向区域 2。

#### 法向分量

在带电面两侧取一个无穷薄的小圆柱，由高斯定理，

`(E_{2n}-E_{1n})\Delta S =\dfrac{\sigma\Delta S}{\varepsilon_0}.`
{: .equation }

因此

`\boxed{ \mathbf n\cdot(\mathbf E_2-\mathbf E_1) =\dfrac{\sigma}{\varepsilon_0} }`
{: .equation }

#### 切向分量

取跨越界面的无穷扁平矩形回路，由静电场环路定理，

`(E_{2t}-E_{1t})\Delta l=0.`
{: .equation }

故

`\boxed{\mathbf n\times(\mathbf E_2-\mathbf E_1)=0}.`
{: .equation }

对于普通面电荷分布，电势连续，

`\varphi_1=\varphi_2,`
{: .equation }

而法向导数发生跃变，

`\boxed{ \dfrac{\partial\varphi_2}{\partial n} -\dfrac{\partial\varphi_1}{\partial n} =-\dfrac{\sigma}{\varepsilon_0} }`
{: .equation }

理想电偶极层需要另外讨论。

### 6.2 磁场边界条件

采用完全相同的小圆柱和小矩形回路方法。

由磁场高斯定理，

`\boxed{\mathbf n\cdot(\mathbf B_2-\mathbf B_1)=0}.`
{: .equation }

由安培环路定理，

`\boxed{ \mathbf n\times(\mathbf B_2-\mathbf B_1) =\mu_0\mathbf K }`
{: .equation }

总结如下。

| 分量 | 电场 | 磁场 |
|---|---|---|
| 法向 | 由面电荷引起跃变 | 连续 |
| 切向 | 连续 | 由面电流引起跃变 |

### 6.3 静电场唯一性定理

给定区域内的电荷分布，并给定整个边界上的电势，则区域内的静电场唯一确定。

**证明：**

假设存在两个解 `\varphi_1,\varphi_2`，令

`u=\varphi_1-\varphi_2.`
{: .equation }

由于两者满足相同的泊松方程和边界条件，

`\nabla^2u=0,\qquad u|_{\partial V}=0.`
{: .equation }

利用恒等式

`\nabla\cdot(u\nabla u) =|\nabla u|^2+u\nabla^2u,`
{: .equation }

积分得到

`\iiint_V|\nabla u|^2\mathrm{d}V =\oiint_{\partial V}u\dfrac{\partial u}{\partial n}\mathrm{d}S=0.`
{: .equation }

由于被积函数非负，

`\nabla u=0.`
{: .equation }

所以 `u` 为常数，再结合边界条件，

`u=0.`
{: .equation }

因此

`\boxed{\varphi_1=\varphi_2}.`
{: .equation }

如果给定的是整个边界上的法向导数，在满足相容条件时，电势相差一个任意常数，电场仍然唯一。

这一定理是后续使用镜像法、分离变量法解决边值问题的理论基础。

## 7. 典型电场与磁场模型
{: #part-7 }

这些模型建议自己完整推导一遍，尤其关注对称性是如何减少未知量的。

### 7.1 典型静电场

令 `k=\dfrac{1}{4\pi\varepsilon_0}`，`r` 表示相应径向距离。

| 模型 | 电场大小或有向分量 | 推荐推导方法 |
|---|---|---|
| 点电荷 | `\dfrac{kQ}{r^2}` | 库仑定律 |
| 无限长直线 | `\dfrac{\lambda}{2\pi\varepsilon_0r}` | 高斯定理、直接积分 |
| 无限大平面 | `\dfrac{\lvert\sigma\rvert}{2\varepsilon_0}` | 高斯定理 |
| 平行异号无限大平面内部 | `\dfrac{\lvert\sigma\rvert}{\varepsilon_0}` | 叠加原理 |
| 均匀带电球壳内部 | `0` | 高斯定理 |
| 均匀带电球壳外部 | `\dfrac{kQ}{r^2}` | 高斯定理 |
| 均匀带电实心球内部 | `\dfrac{\rho r}{3\varepsilon_0}` | 高斯定理 |
| 无限长均匀带电圆柱内部 | `\dfrac{\rho r}{2\varepsilon_0}` | 高斯定理 |
| 均匀带电圆环轴线 | `\dfrac{kQz}{(a^2+z^2)^{3/2}}` | 直接积分 |
| 均匀带电圆盘轴线 `z>0` | `\displaystyle\dfrac{\sigma}{2\varepsilon_0}\left(1-\dfrac{z}{\sqrt{a^2+z^2}}\right)` | 圆环积分 |

#### 示例一：均匀带电实心球

设球半径为 `a`，总电荷为 `Q`。

由球对称性，

`\mathbf E=E(r)\mathbf e_r.`
{: .equation }

当 `r<a` 时，

`E(r)4\pi r^2 =\dfrac{\rho}{\varepsilon_0}\dfrac{4}{3}\pi r^3.`
{: .equation }

当 `r>a` 时，

`E(r)4\pi r^2=\dfrac{Q}{\varepsilon_0}.`
{: .equation }

所以

`\boxed{ E(r)= \begin{cases} \displaystyle k\dfrac{Qr}{a^3},&r<a,\\[5pt] \displaystyle k\dfrac{Q}{r^2},&r\geq a. \end{cases} }`
{: .equation }

取无穷远电势为零，

`\varphi(r)=\int_r^\infty E(s)\,\mathrm{d}s.`
{: .equation }

得到

`\boxed{ \varphi(r)= \begin{cases} \displaystyle\dfrac{kQ}{2a} \left(3-\dfrac{r^2}{a^2}\right),&r<a,\\[6pt] \displaystyle\dfrac{kQ}{r},&r\geq a. \end{cases} }`
{: .equation }

#### 示例二：均匀带电圆环与圆盘

圆环上各电荷元的横向场相互抵消，

`\mathrm{d}E_z=k\dfrac{\mathrm{d}q}{a^2+z^2} \dfrac{z}{\sqrt{a^2+z^2}}.`
{: .equation }

积分得到

`E_z=\dfrac{kQz}{(a^2+z^2)^{3/2}}.`
{: .equation }

将圆盘分割成半径为 `s` 的无穷多个圆环，

`\mathrm{d}q=2\pi s\sigma\,\mathrm{d}s.`
{: .equation }

于是对于 `z>0`，

`\begin{aligned} E_z &=2\pi k\sigma z \int_0^a\dfrac{s\,\mathrm{d}s}{(s^2+z^2)^{3/2}}\\ &=\dfrac{\sigma}{2\varepsilon_0} \left(1-\dfrac{z}{\sqrt{a^2+z^2}}\right). \end{aligned}`
{: .equation }

令 `a\to\infty`，自然得到无限大带电平面的结果。

### 7.2 典型静磁场

| 模型 | 磁感应强度 | 推荐推导方法 |
|---|---|---|
| 无限长直导线 | `\displaystyle\dfrac{\mu_0I}{2\pi r}` | 安培环路定理 |
| 半无限长直导线，在端点垂面内 | `\displaystyle\dfrac{\mu_0I}{4\pi r}` | 毕奥–萨伐尔定律 |
| 圆心角为 `\alpha` 的圆弧中心 | `\displaystyle\dfrac{\mu_0I\alpha}{4\pi a}` | 毕奥–萨伐尔定律 |
| 圆电流中心 | `\displaystyle\dfrac{\mu_0I}{2a}` | 毕奥–萨伐尔定律 |
| 圆电流轴线 | `\displaystyle\dfrac{\mu_0Ia^2}{2(a^2+z^2)^{3/2}}` | 毕奥–萨伐尔定律 |
| 无限长均匀载流圆柱内部 | `\displaystyle\dfrac{\mu_0Ir}{2\pi a^2}` | 安培环路定理 |
| 无限大均匀电流面两侧 | `\displaystyle\dfrac{\mu_0K}{2}` | 安培环路定理 |
| 无限长理想螺线管内部 | `\mu_0nI` | 安培环路定理 |
| 理想环形螺线管内部 | `\displaystyle\dfrac{\mu_0NI}{2\pi r}` | 安培环路定理 |

其中 `n` 为单位长度匝数，`N` 为总匝数。

#### 示例一：有限长直导线

取导线沿 `z` 轴，场点距导线为 `a`，垂足对应 `z=0`。

由毕奥–萨伐尔定律，

`\mathrm{d}B=\dfrac{\mu_0I}{4\pi} \dfrac{a\,\mathrm{d}z}{(a^2+z^2)^{3/2}}.`
{: .equation }

积分得到

`\boxed{ B=\dfrac{\mu_0I}{4\pi a} \left[ \dfrac{z}{\sqrt{a^2+z^2}} \right]_{z_1}^{z_2} }`
{: .equation }

令 `z_1\to-\infty,\ z_2\to+\infty`，得到

`B=\dfrac{\mu_0I}{2\pi a}.`
{: .equation }

#### 示例二：圆电流轴线上的磁场

圆环半径为 `a`，场点轴向坐标为 `z`。

由于

`\mathrm{d}\mathbf l'\perp\mathbf R,`
{: .equation }

所以

`\mathrm{d}B=\dfrac{\mu_0I}{4\pi} \dfrac{\mathrm{d}l'}{a^2+z^2}.`
{: .equation }

横向分量因对称性抵消，轴向分量为

`\mathrm{d}B_z=\mathrm{d}B\dfrac{a}{\sqrt{a^2+z^2}}.`
{: .equation }

于是

`\boxed{ B_z =\dfrac{\mu_0Ia^2}{2(a^2+z^2)^{3/2}} }`
{: .equation }

#### 示例三：有限长螺线管

将螺线管分割成连续分布的圆电流，每个长度微元包含 `n\,\mathrm{d}z'` 匝。

`B_z=\dfrac{\mu_0nIa^2}{2} \int_{z_1}^{z_2} \dfrac{\mathrm{d}z'}{[a^2+(z-z')^2]^{3/2}}.`
{: .equation }

积分得

`\boxed{ B_z=\dfrac{\mu_0nI}{2} \left[ \dfrac{z'-z}{\sqrt{a^2+(z'-z)^2}} \right]_{z_1}^{z_2} }`
{: .equation }

可以进一步得到两个常用结论：

- 无限长螺线管内部 `B=\mu_0nI`；
- 很长螺线管端面中心 `B\approx\dfrac{\mu_0nI}{2}`。

## 8. 电偶极子、磁偶极子与多极展开
{: #part-8 }

### 8.1 多极展开的数学基础

当场点距离远大于源分布尺度时，

`r\gg r',`
{: .equation }

有

`\begin{aligned} \dfrac{1}{|\mathbf r-\mathbf r'|} &=\dfrac{1}{r} \left( 1-\dfrac{2\mathbf r\cdot\mathbf r'}{r^2} +\dfrac{r'^2}{r^2} \right)^{-\frac{1}{2}}\\ &=\dfrac{1}{r}+\dfrac{\mathbf r\cdot\mathbf r'}{r^3}\\ &\quad+ \dfrac{3(\mathbf r\cdot\mathbf r')^2-r^2r'^2}{2r^5} +\cdots. \end{aligned}`
{: .equation }

这也可以写成勒让德多项式展开，

`\boxed{ \dfrac{1}{|\mathbf r-\mathbf r'|} =\sum_{l=0}^{\infty} \dfrac{r'^l}{r^{l+1}}P_l(\cos\gamma) }`
{: .equation }

其中 `r>r'`。

### 8.2 电偶极矩

对于一对相距很近的异号电荷，定义

`\boxed{\mathbf p=q\mathbf l}`
{: .equation }

其中 `\mathbf l` 从负电荷指向正电荷。

一般电荷分布的电偶极矩为

`\boxed{ \mathbf p=\iiint\mathbf r'\rho(\mathbf r')\mathrm{d}V' }`
{: .equation }

对于离散电荷，

`\mathbf p=\sum_iq_i\mathbf r_i.`
{: .equation }

只有当总电荷为零时，电偶极矩才与坐标原点的选择无关。

### 8.3 电偶极子的电势与电场

将多极展开代入电势，

`\varphi =k\iiint\rho(\mathbf r') \left( \dfrac{1}{r}+\dfrac{\mathbf r\cdot\mathbf r'}{r^3} +\cdots \right)\mathrm{d}V'.`
{: .equation }

整理得

`\varphi =k\dfrac{Q}{r} +k\dfrac{\mathbf p\cdot\mathbf r}{r^3} +\cdots.`
{: .equation }

当 `Q=0` 且偶极项非零时，远场主要由偶极项决定，

`\boxed{ \varphi_p =\dfrac{1}{4\pi\varepsilon_0} \dfrac{\mathbf p\cdot\mathbf r}{r^3} }`
{: .equation }

取负梯度，

`\begin{aligned} \mathbf E &=-k\nabla[(\mathbf p\cdot\mathbf r)r^{-3}]\\ &=-k\left[ \dfrac{\mathbf p}{r^3} -\dfrac{3(\mathbf p\cdot\mathbf r)\mathbf r}{r^5} \right]. \end{aligned}`
{: .equation }

因此

`\boxed{ \mathbf E_p= \dfrac{1}{4\pi\varepsilon_0r^3} [3(\mathbf p\cdot\hat{\mathbf r})\hat{\mathbf r} -\mathbf p] }`
{: .equation }

取极轴沿 `\mathbf p`，

`\boxed{ E_r=\dfrac{2p\cos\theta}{4\pi\varepsilon_0r^3}, \qquad E_\theta=\dfrac{p\sin\theta}{4\pi\varepsilon_0r^3} }`
{: .equation }

### 8.4 磁偶极矩

对于平面电流环，

`\boxed{\mathbf m=IS\mathbf n}`
{: .equation }

对于 `N` 匝线圈，

`\mathbf m=NIS\mathbf n.`
{: .equation }

一般局域稳恒电流分布的磁偶极矩为

`\boxed{ \mathbf m=\dfrac{1}{2} \iiint\mathbf r'\times\mathbf J(\mathbf r')\mathrm{d}V' }`
{: .equation }

对应的线电流形式为

`\boxed{ \mathbf m=\dfrac{I}{2}\oint\mathbf r'\times \mathrm{d}\mathbf l' }`
{: .equation }

由有向面积公式

`\mathbf S=\dfrac{1}{2}\oint\mathbf r'\times \mathrm{d}\mathbf l'`
{: .equation }

即可得到平面电流环的结果。

### 8.5 磁偶极子的磁矢势与磁场

从磁矢势出发，

`\mathbf A =\dfrac{\mu_0I}{4\pi} \oint\dfrac{\mathrm{d}\mathbf l'}{|\mathbf r-\mathbf r'|}.`
{: .equation }

进行远场展开，

`\mathbf A =\dfrac{\mu_0I}{4\pi} \left[ \dfrac{1}{r}\oint \mathrm{d}\mathbf l' +\dfrac{1}{r^3}\oint (\mathbf r\cdot\mathbf r')\mathrm{d}\mathbf l' +\cdots \right].`
{: .equation }

第一项由于回路闭合而消失，

`\oint \mathrm{d}\mathbf l'=0.`
{: .equation }

对于第二项，利用

`\oint \mathrm{d}[(\mathbf r\cdot\mathbf r')\mathbf r']=0`
{: .equation }

可以得到

`\oint(\mathbf r\cdot\mathbf r')\mathrm{d}\mathbf l' =\dfrac{1}{2} \left(\oint\mathbf r'\times \mathrm{d}\mathbf l'\right) \times\mathbf r.`
{: .equation }

于是

`\boxed{ \mathbf A_m =\dfrac{\mu_0}{4\pi}\dfrac{\mathbf m\times\mathbf r}{r^3} }`
{: .equation }

对场点取旋度。令 `\mathbf F=\dfrac{\mathbf r}{r^3}`，在源区外有 `\nabla\cdot\mathbf F=0`，而 `\mathbf m` 与场点无关，故

`\begin{aligned} \mathbf B_m&=-\dfrac{\mu_0}{4\pi}(\mathbf m\cdot\nabla)\mathbf F\\ &=\dfrac{\mu_0}{4\pi r^3}\left[3(\mathbf m\cdot\hat{\mathbf r})\hat{\mathbf r}-\mathbf m\right]. \end{aligned}`
{: .equation }

两种偶极场都按距离的三次方衰减。沿偶极轴和在赤道面上取等距离的两点，轴上场沿偶极矩方向，赤道面上的场方向相反，大小只有轴上的一半。这个结果可用来检查远场展开的符号和系数。

## 9. 电磁场中的力与力矩
{: #part-9 }

### 9.1 洛伦兹力

电荷量为 `q` 的粒子以速度 `\mathbf v` 运动。实验给出的洛伦兹力定律为

`\boxed{\mathbf F=q(\mathbf E+\mathbf v\times\mathbf B)}.`
{: .equation }

这里的场取粒子所在处的外场，排除粒子自身的奇异场。将力与速度点乘，磁力项含有两个相同矢量的混合积，因而为零。

`\dfrac{\mathrm{d}T}{\mathrm{d}t}=\mathbf F\cdot\mathbf v=q\mathbf E\cdot\mathbf v+q(\mathbf v\times\mathbf B)\cdot\mathbf v=q\mathbf E\cdot\mathbf v.`
{: .equation }

磁场可以改变动量方向，单个粒子的动能 `T` 只通过电场力改变。下文采用非相对论近似，忽略其他力。

### 9.2 带电粒子在匀强磁场中的运动

先令 `\mathbf E=0`。将速度分解为 `\mathbf v=\mathbf v_\parallel+\mathbf v_\perp`。沿磁场方向没有力，平行分量保持不变。垂直平面内磁力始终垂直于 `\mathbf v_\perp`，提供圆周运动的向心力。

`|q|v_\perp B=\dfrac{mv_\perp^2}{r},\qquad \boxed{r=\dfrac{mv_\perp}{|q|B},\quad \omega_c=\dfrac{|q|B}{m},\quad T_c=\dfrac{2\pi m}{|q|B}}.`
{: .equation }

电荷变号时回旋方向反转。两个分量都非零时，轨迹为螺旋线，每转一周沿磁场方向的位移为 `v_\parallel T_c`，螺距为其绝对值。

**正交电磁场中的漂移。** 再加上垂直于磁场的匀强电场。令 `\mathbf v=\mathbf v_D+\mathbf w`，选择垂直于磁场的恒定速度使 `\mathbf E+\mathbf v_D\times\mathbf B=0`。两边右叉乘 `\mathbf B`，由 `(\mathbf v_D\times\mathbf B)\times\mathbf B=-B^2\mathbf v_D` 得

`\boxed{\mathbf v_D=\dfrac{\mathbf E\times\mathbf B}{B^2}},\qquad m\dfrac{\mathrm{d}\mathbf w}{\mathrm{d}t}=q\mathbf w\times\mathbf B.`
{: .equation }

在随 `\mathbf v_D` 平移的坐标系里，运动方程恢复为纯磁场中的形式。正负电荷的回旋方向相反，回旋中心的横向漂移速度却相同。

### 9.3 安培力与力密度

设第 `s` 类载流子的数密度、电荷量和平均速度为 `n_s,q_s,\mathbf v_s`。将体积元内各类粒子的洛伦兹力相加，再除以体积，得到

`\begin{aligned}\mathbf f&=\sum_s n_s q_s(\mathbf E+\mathbf v_s\times\mathbf B)\\[3pt]&=\left(\sum_s n_sq_s\right)\mathbf E+\left(\sum_s n_sq_s\mathbf v_s\right)\times\mathbf B\\[3pt]&=\boxed{\rho\mathbf E+\mathbf J\times\mathbf B}.\end{aligned}`
{: .equation }

电中性导线中，正负电荷对 `\rho` 的贡献抵消，但它们的速度不同，`\mathbf J` 仍可非零。对外磁场在截面上近似均匀的细导线，沿电流方向取线元，利用第 2 节的电流元关系，

`\mathrm{d}\mathbf F_B=\left(\int_S J\,\mathrm{d}S\right)\mathrm{d}\mathbf l\times\mathbf B=\boxed{I\,\mathrm{d}\mathbf l\times\mathbf B}.`
{: .equation }

### 9.4 两根平行长直导线间的作用力

两根无限长直导线相距 `a`，电流大小分别为 `I_1,I_2`。导线 1 在导线 2 处产生的磁场与导线垂直，因此长度 `L` 上的受力大小满足

`B_1=\dfrac{\mu_0 I_1}{2\pi a},\qquad \boxed{\dfrac{F_2}{L}=I_2 B_1=\dfrac{\mu_0 I_1 I_2}{2\pi a}}.`
{: .equation }

若两电流都沿 `+z` 方向，导线 2 位于导线 1 的 `+x` 侧，则 `\mathbf B_1` 沿 `+y` 方向，导线 2 受力沿 `-x` 方向。反向其中一根导线的电流，力也反向。因此同向相吸，反向相斥。

### 9.5 电偶极子所受的力与力矩

取电偶极子中心为参考点，`\mathbf l` 从负电荷指向正电荷。在匀强电场中，两电荷受力大小相等、方向相反，合力为零，力矩却相加。

`\boldsymbol\tau_e=\dfrac{\mathbf l}{2}\times q\mathbf E+\left(-\dfrac{\mathbf l}{2}\right)\times(-q\mathbf E)=\boxed{\mathbf p\times\mathbf E}.`
{: .equation }

若外场在偶极子尺度上缓慢变化，将两端的场在中心 `\mathbf r` 处作一阶 Taylor 展开，常数项抵消，一阶项相加。

`\begin{aligned}\mathbf F_e&=q\left[\mathbf E\left(\mathbf r+\dfrac{\mathbf l}{2}\right)-\mathbf E\left(\mathbf r-\dfrac{\mathbf l}{2}\right)\right]\\[3pt]&\simeq q(\mathbf l\cdot\nabla)\mathbf E=(\mathbf p\cdot\nabla)\mathbf E.\end{aligned}`
{: .equation }

在静电场中 `\nabla\times\mathbf E=0`，固定 `\mathbf p` 对位置求导，便有 `\mathbf F_e=\nabla(\mathbf p\cdot\mathbf E)`。

### 9.6 磁偶极子所受的力与力矩

在匀强磁场中，闭合电流环所受合力为 `I(\oint\mathrm{d}\mathbf l')\times\mathbf B=0`。以线圈中心为原点，展开力矩中的三重叉积，

`\begin{aligned}\boldsymbol\tau_m&=I\oint\mathbf r'\times(\mathrm{d}\mathbf l'\times\mathbf B)\\[3pt]&=I\oint(\mathbf r'\cdot\mathbf B)\,\mathrm{d}\mathbf l'-I\mathbf B\oint\mathbf r'\cdot\mathrm{d}\mathbf l'.\end{aligned}`
{: .equation }

第二项中的积分为 `\dfrac{1}{2}\oint\mathrm{d}(r'^2)=0`。第一项利用第 8 节的有向面积公式，得到

`\boldsymbol\tau_m=\left(\dfrac{I}{2}\oint\mathbf r'\times\mathrm{d}\mathbf l'\right)\times\mathbf B=\boxed{\mathbf m\times\mathbf B}.`
{: .equation }

两种力矩都使偶极矩趋向外场方向。由 `\mathrm{d}U=-\tau_\theta\,\mathrm{d}\theta` 对夹角积分，取垂直时势能为零，得到 `U_e=-\mathbf p\cdot\mathbf E` 和 `U_m=-\mathbf m\cdot\mathbf B`。

在缓慢变化的外磁场中，保持小线圈的磁矩不变，对势能取负梯度。用矢量恒等式展开可见

`\boxed{\mathbf F_m=\nabla(\mathbf m\cdot\mathbf B)}=(\mathbf m\cdot\nabla)\mathbf B+\mathbf m\times(\nabla\times\mathbf B).`
{: .equation }

若线圈所在的真空区域没有外部电流，静磁场满足 `\nabla\times\mathbf B=0`，此时才能直接略去旋度项。一般情况下，两种写法并不等价。

## 10. 电磁感应基础
{: #part-10 }

### 10.1 电动势

在同一时刻沿闭合回路正向积分，单位正电荷受到的非静电力沿回路的环量称为电动势。若驱动力只来自电磁感应，导线元在实验室系中的速度为 `\mathbf u`，则

`\mathcal E=\oint_{C(t)}\dfrac{\mathbf F_{\text{非静电}}}{q}\cdot\mathrm{d}\mathbf l=\oint_{C(t)}(\mathbf E+\mathbf u\times\mathbf B)\cdot\mathrm{d}\mathbf l.`
{: .equation }

这里可以写入总电场，因为静电场沿闭合回路的积分为零。电动势的单位是伏特，正负号取决于选定的回路方向。

### 10.2 法拉第电磁感应定律

取单匝闭合导线 `C(t)`，以它为边界张一张曲面 `S(t)`。先选定曲面的正法向，再用右手定则规定回路的正向。穿过回路的磁通量和沿回路的感应电动势满足

`\Phi_B(t)=\iint_{S(t)}\mathbf B(\mathbf r,t)\cdot \mathrm{d}\mathbf S,\qquad \boxed{\mathcal E=-\dfrac{\mathrm{d}\Phi_B}{\mathrm{d}t}}.`
{: .equation }

负号体现楞次定律。若正向磁通量正在增加，感应电动势就沿回路负向。在闭合的电阻回路中，感应电流产生的磁场会阻碍这一变化。若各匝磁通量相同且绕向一致，`N` 匝串联线圈的总电动势为 `-N\dfrac{\mathrm{d}\Phi_B}{\mathrm{d}t}`。

各匝磁通不同时，按串联绕向对每匝磁通取符号，定义磁链

`\Psi=\sum_{i=1}^N\Phi_i,\qquad \boxed{\mathcal E=-\dfrac{\mathrm{d}\Psi}{\mathrm{d}t}}.`
{: .equation }

法拉第定律是一条独立的实验定律，单靠静电场和静磁场的四个基本方程无法推出它。即使磁场保持不变，移动或转动回路也可能改变积分结果。反过来，即使导线固定，空间各点的磁场也可以随时间变化。下面在同一实验室参考系中，分别考察这两种情形。

### 10.3 动生电动势

先让磁场保持恒定。设导线元的速度为 `\mathbf u`，载流子相对导线的漂移速度为 `\mathbf w`。第 9 节的洛伦兹力公式给出

`\dfrac{\mathbf F_B}{q}=(\mathbf u+\mathbf w)\times\mathbf B.`
{: .equation }

在细导线模型中，`\mathbf w` 沿导线切向，因此 `(\mathbf w\times\mathbf B)\cdot \mathrm{d}\mathbf l=0`。把剩下的磁力沿回路积分，就得到动生电动势。

`\boxed{\mathcal E_{\mathrm{动}}=\oint_{C(t)}(\mathbf u\times\mathbf B)\cdot \mathrm{d}\mathbf l}`
{: .equation }

若只考察从 `A` 到 `B` 的一段导体，动生电动势为 `\mathcal E_{AB}=\int_A^B(\mathbf u\times\mathbf B)\cdot\mathrm{d}\mathbf l`。

**滑动导体棒。** 两条水平导轨相距 `L`，左端用导线连接，右端由一根沿 `y` 轴放置的导体棒接通。棒以速度 `v\mathbf e_x` 向右滑动，磁场 `\mathbf B=B\mathbf e_z` 垂直纸面向外。取正法向朝外，回路正向为逆时针，沿棒的积分方向就向上。

只有棒在运动。由于 `\mathbf u\times\mathbf B=-vB\mathbf e_y`，正电荷受到向下的磁力，沿棒积分得到

`\mathcal E_{\mathrm{动}}=\int_0^L(-vB)\,\mathrm{d}y=-BLv.`
{: .equation }

设棒到左端的距离为 `x`，则 `\Phi_B=BLx`。由法拉第定律同样得到 `-\dfrac{\mathrm{d}\Phi_B}{\mathrm{d}t}=-BLv`。负号说明电流沿顺时针方向流动。

磁力对单个电荷不做功，电阻消耗的能量从哪里来？设电流大小为 `I`，棒受到向左的安培力 `BIL`。忽略摩擦和自感，维持匀速所需的外力功率恰好是 `BILv=I|\mathcal E_{\mathrm{动}}|`。

**转动导体棒。** 长为 `L` 的棒绕一端以角速度 `\omega\mathbf e_z` 转动，匀强磁场为 `B\mathbf e_z`。距轴 `r` 处的速度为 `\omega r\mathbf e_\theta`，磁力对正电荷沿径向向外。由轴端向外端积分，

`\mathcal E_{\text{轴端}\to\text{外端}}=\int_0^L B\omega r\,\mathrm{d}r=\dfrac{1}{2}B\omega L^2.`
{: .equation }

棒上各点速度不同，平均速率只有外端速率的一半，这就是系数 `\dfrac{1}{2}` 的来源。

### 10.4 感生电动势与涡旋电场

现在固定回路，让磁场随时间变化。此时导线速度为零，推动电荷沿回路运动的是感生电场。积分曲面固定，可以把时间导数移入积分号内。

`\boxed{\mathcal E_{\mathrm{感}}=\oint_C\mathbf E\cdot \mathrm{d}\mathbf l=-\iint_S\dfrac{\partial\mathbf B}{\partial t}\cdot \mathrm{d}\mathbf S}`
{: .equation }

静电场的闭合环路积分为零，因此上式中只有电场的非保守部分对电动势有贡献。由 Stokes 定理和曲面的任意性得到

`\nabla\times\mathbf E=-\dfrac{\partial\mathbf B}{\partial t}.`
{: .equation }

把 `\mathbf B=\nabla\times\mathbf A` 代入，得到 `\nabla\times(\mathbf E+\partial_t\mathbf A)=0`。在单连通区域内引入标量势，便有

`\mathbf E=-\nabla\varphi-\dfrac{\partial\mathbf A}{\partial t}.`
{: .equation }

**变化磁场外的电场。** 设半径为 `a` 的无限长理想螺线管内磁场为 `B(t)\mathbf e_z`，管外磁场忽略不计。取半径为 `r` 的同轴圆周，利用轴对称性，感生电场沿圆周的积分为 `2\pi r E_\theta`。当圆周扩大到管外，穿过它的磁通量仍为 `\pi a^2 B(t)`，因此

`E_\theta(r)=-\begin{cases}\dfrac{r}{2}\dfrac{\mathrm{d}B}{\mathrm{d}t},&r\le a,\\[6pt]\dfrac{a^2}{2r}\dfrac{\mathrm{d}B}{\mathrm{d}t},&r>a.\end{cases}`
{: .equation }

管外一点的磁场可以为零，但绕管一周的电场环量仍可非零。只看导线所在位置的磁场，就会漏掉回路所围区域内的磁通变化。

### 10.5 动生与感生电动势的统一

回路和磁场同时变化时，怎样把磁通量的全导数拆开？在时间 `\mathrm{d}t` 内，先固定曲面计算磁场的变化，再固定磁场计算边界的移动。两者同时变化产生的交叉项是二阶小量。

沿正向的线元 `\mathrm{d}\mathbf l` 移动 `\mathbf u\,\mathrm{d}t`，扫出的有向面积元为 `\mathbf u\,\mathrm{d}t\times \mathrm{d}\mathbf l`。用散度定理和 `\nabla\cdot\mathbf B=0`，新旧曲面之间的磁通差可以用这条窄带上的磁通计算。由混合积的循环性质，

`\mathbf B\cdot(\mathbf u\times \mathrm{d}\mathbf l)=-(\mathbf u\times\mathbf B)\cdot \mathrm{d}\mathbf l.`
{: .equation }

于是，磁通量的变化率为

`\dfrac{\mathrm{d}\Phi_B}{\mathrm{d}t}=\iint_{S(t)}\dfrac{\partial\mathbf B}{\partial t}\cdot \mathrm{d}\mathbf S-\oint_{C(t)}(\mathbf u\times\mathbf B)\cdot \mathrm{d}\mathbf l.`
{: .equation }

两边取负号，再用第 10.4 节的环路积分替换第一项，就得到随导线运动、可连续形变的闭合回路上的统一公式。

`\boxed{\begin{aligned}\mathcal E&=\mathcal E_{\mathrm{感}}+\mathcal E_{\mathrm{动}}\\[3pt]&=\oint_{C(t)}(\mathbf E+\mathbf u\times\mathbf B)\cdot \mathrm{d}\mathbf l\\[3pt]&=-\dfrac{\mathrm{d}\Phi_B}{\mathrm{d}t}.\end{aligned}}`
{: .equation }

再看滑动导体棒。若均匀磁场也随时间变化，直接对 `\Phi_B=B(t)Lx(t)` 用乘积法则，

`\mathcal E=\underbrace{\left(-Lx\dfrac{\mathrm{d}B}{\mathrm{d}t}\right)}_{\text{感生}}+\underbrace{\left(-BL\dfrac{\mathrm{d}x}{\mathrm{d}t}\right)}_{\text{动生}}.`
{: .equation }

棒向右移动时，若磁场恰好按面积增大的比例减弱，使 `Bx` 保持不变，两项就会抵消。计算时可以直接求磁通量的全导数，也可以分别计算两项再相加。两种算法已经包含相同的贡献，不能重复计入。

[回到目录](#contents)

<style>
.post-content .equation, .post-content table { overflow-x: auto; display: block; }
.post-content .equation { padding: .25rem 0; }
.post-content .katex-display { margin: 0; width: max-content; min-width: 100%; }
.post-content th, .post-content td { min-width: 6em; }
.post-content code { white-space: normal; overflow-wrap: anywhere; }
</style>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.47/dist/katex.min.css" integrity="sha384-nH0MfJ44wi1dd7w6jinlyBgljjS8EJAh2JBoRad8a3VDw2K69vfaaqm4WnR+gXtA" crossorigin="anonymous">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.47/dist/katex.min.js" integrity="sha384-CwjPRVHTvLiMBFjEoij+QZViMV5rhTOIp7CJzl24JEqpRDA1sJFHVXXLURktbYYp" crossorigin="anonymous"></script>
<script>
document.addEventListener('DOMContentLoaded', function () {
  if (!window.katex) return;
  document.querySelectorAll('.post-content code').forEach(function (source) {
    const formula = document.createElement('span');
    katex.render(source.textContent, formula, {
      displayMode: source.parentElement.classList.contains('equation'),
      throwOnError: false
    });
    source.replaceWith(formula);
  });
});
</script>
