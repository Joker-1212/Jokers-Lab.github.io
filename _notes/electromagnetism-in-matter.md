---
title: 电磁学（二）｜介质中的电磁学
date: 2026-12-17
topic: 电磁学笔记
---

给平行板电容器充电，断开电源，再把一块电介质插满极板之间的空隙。极板上的自由电荷没有改变，为什么电压会降低？先看导体上的电荷能移动到哪里，再算介质极化后产生的电场。第 10 节将用这两种电荷分别求出板间的电位移和电场。

沿用[第一篇]({{ '/notes/fundamental-electromagnetism/' | relative_url }})的国际单位制和法向约定。自由电荷及其电流统一用下标 `0`，束缚源用下标 `\mathrm b`，总源不加下标。以下讨论静电场和稳恒电流的磁场。

## 目录
{: #contents }

1. [从微观场到宏观场](#part-1)
2. [静电平衡导体](#part-2)
3. [静电屏蔽与空腔](#part-3)
4. [静电场边值问题与镜像法](#part-4)
5. [电容与电容系数](#part-5)
6. [电介质与电极化](#part-6)
7. [极化电荷](#part-7)
8. [磁介质与磁化](#part-8)
9. [磁化电流](#part-9)
10. [电位移与磁场强度](#part-10)
11. [介质的本构关系](#part-11)
12. [介质交界面的边界条件](#part-12)
13. [介质中的势函数与典型边值问题](#part-13)
14. [局域场与介质的微观理论](#part-14)
15. [磁介质的分类与铁磁性](#part-15)

## 1. 从微观场到宏观场
{: #part-1 }

### 1.1 在多大的范围内取平均？

记分子间距为 `a`，宏观场显著变化的尺度为 `L`。取边长满足 `a\ll l\ll L` 的小立方体，令它的中心随场点移动。以电场为例，

`\mathbf E(\mathbf r)=\dfrac{1}{l^3}\iiint_{[-l/2,l/2]^3}\mathbf E_{\mathrm{micro}}(\mathbf r+\mathbf s)\,\mathrm{d}^3s.`
{: .equation }

体积元中包含大量分子，又足够小，能分辨宏观场的空间变化。由于积分区域在变量 `\mathbf s` 下固定，对场点求导可以移入积分号。对微观方程取平均，在宏观场不随时间变化时便得到

`\begin{aligned}\nabla\cdot\mathbf E&=\dfrac{\rho}{\varepsilon_0},&\nabla\times\mathbf E&=0,\\[4pt]\nabla\cdot\mathbf B&=0,&\nabla\times\mathbf B&=\mu_0\mathbf J.\end{aligned}`
{: .equation }

### 1.2 怎样区分场源？

导线中输运的电荷和极板上积累的电荷归入自由源。分子内正负电荷相对位移形成电偶极子，微观磁矩也能产生磁场。把介质响应等效为束缚源，就有

`\rho=\rho_0+\rho_{\mathrm b},\qquad \mathbf J=\mathbf J_0+\mathbf J_{\mathrm b}.`
{: .equation }

界面上相应有 `\sigma=\sigma_0+\sigma_{\mathrm b}` 和 `\mathbf K=\mathbf K_0+\mathbf K_{\mathrm b}`。整体电中性只要求正负电荷总量抵消，局部仍可能出现电荷。

## 2. 静电平衡导体
{: #part-2 }

### 2.1 电荷为什么分布在表面？

把导体放入外电场，自由载流子重新分布，产生感应电场。只要导体材料内部还存在宏观电场，载流子就会继续定向运动。达到静电平衡时，外场和感应场在材料内部相消。于是

`\mathbf E_{\mathrm{in}}=0,\qquad \varphi(B)-\varphi(A)=-\int_A^B\mathbf E\cdot\mathrm{d}\mathbf l=0.`
{: .equation }

其中 `A,B` 属于同一连通导体。由 `\rho=\varepsilon_0\nabla\cdot\mathbf E=0`，导体材料内部没有净体电荷。多余的电荷只能留在表面，包括空腔内壁。

### 2.2 表面场强与曲率

设外侧是真空，`\mathbf n` 从导体指向真空。跨过表面取窄矩形回路，静电场环量为零给出切向场连续。再取薄柱形高斯面，高度趋于零时只剩外侧底面的通量。因而在光滑表面紧邻真空的一侧，

`E_{\mathrm{out},t}=0,\qquad \boxed{\mathbf E_{\mathrm{out}}=\dfrac{\sigma_0}{\varepsilon_0}\mathbf n}.`
{: .equation }

用细导线连接两个相距很远的金属球，忽略相互影响和导线的电荷。球半径分别为 `a,b`，电势相等意味着 `Q_{0,1}/a=Q_{0,2}/b`。除以各自的球面积，得到 `\sigma_{0,1}/\sigma_{0,2}=b/a`。小球表面场更强。一般导体的表面电荷还取决于周围物体和边界条件，仅凭局部曲率无法确定。

## 3. 静电屏蔽与空腔
{: #part-3 }

### 3.1 空腔中没有电荷

封闭空腔内满足 `\nabla^2\varphi=0`，整个内壁的电势为同一常数 `V_c`。常数解 `\varphi=V_c` 满足全部条件，由静电场唯一性定理，腔内处处有 `\mathbf E=0`。外部电荷可以改变孤立导体的电势，却无法在空腔中建立静电场。

### 3.2 空腔中放入点电荷

设孤立导体原带电 `Q_0`，腔内另放入点电荷 `q_0`。在金属中作包围空腔的闭合曲面。曲面上电场为零，高斯定理和导体电荷守恒依次给出

`q_0+Q_{0,\mathrm{内}}=0,\qquad \boxed{Q_{0,\mathrm{内}}=-q_0,\quad Q_{0,\mathrm{外}}=Q_0+q_0}.`
{: .equation }

移动点电荷会改变内壁电荷的分布，上式只确定其总量。若导体接地，电荷可经地线流动。外部没有其他场源且无穷远电势为零时，外部区域的边界电势全为零，由唯一性定理知外场为零。

## 4. 静电场边值问题与镜像法
{: #part-4 }

### 4.1 点电荷与接地平面

真空中点电荷 `q_0` 位于 `z=h>0`，导体占据 `z\le 0`。只求上半空间的解。在 `z=-h` 处放一个虚拟电荷 `-q_0`，平面上每一点到两电荷等距，电势恰好为零。以 `s` 表示到 `z` 轴的距离，

`\varphi(s,z)=\dfrac{q_0}{4\pi\varepsilon_0}\left[\dfrac{1}{\sqrt{s^2+(z-h)^2}}-\dfrac{1}{\sqrt{s^2+(z+h)^2}}\right].`
{: .equation }

镜像在求解区域之外，上半空间的真实场源没有改变，无穷远条件也满足。由唯一性定理，这就是所求解。去掉点电荷自身的场，其受力等于镜像在相距 `2h` 处的库仑力。

`\mathbf F=-\dfrac{q_0^2}{16\pi\varepsilon_0 h^2}\mathbf e_z,\qquad \sigma_0(s)=-\varepsilon_0\left.\dfrac{\partial\varphi}{\partial z}\right|_{0^+}=-\dfrac{q_0h}{2\pi(s^2+h^2)^{3/2}}.`
{: .equation }

对同心圆环积分可验算 `\int_0^\infty\sigma_0(s)\,2\pi s\,\mathrm{d}s=-q_0`。

### 4.2 点电荷与接地导体球

半径为 `a` 的接地球以原点为球心，点电荷 `q_0` 位于轴上距离球心 `d>a` 处。设镜像位于同侧距离球心 `b<a` 处。球面上极角为 `\theta` 的点到两电荷的距离满足

`R^2=a^2+d^2-2ad\cos\theta,\qquad R'^2=a^2+b^2-2ab\cos\theta.`
{: .equation }

要使 `q_0/R+q'_0/R'=0` 对所有极角成立，必须有 `R'=kR`。比较常数项与余弦项，得 `b=k^2d` 和 `a^2+b^2=k^2(a^2+d^2)`。舍去 `b=d`，便有

`\boxed{b=\dfrac{a^2}{d},\qquad k=\dfrac{a}{d},\qquad q'_0=-\dfrac{a}{d}q_0}.`
{: .equation }

球外电势由这两个电荷叠加得到。若改为孤立中性球，还须在球心加上 `-q'_0`，使球的总电荷为零，同时保持球面等势。

## 5. 电容与电容系数
{: #part-5 }

### 5.1 由场强求电势差

以无穷远为电势零点，孤立导体的电容为 `C=Q_0/\varphi`。对带电量为 `\pm Q_0` 的两导体，取 `U=\varphi_+-\varphi_-`，定义 `C=Q_0/U`。在线性介质中，电荷加倍时电场和电势差也加倍，电容与所加电压无关。

以下先取真空。沿电场线从正极积分到负极，`U=\int_+^-\mathbf E\cdot\mathrm{d}\mathbf l`。平行板忽略边缘效应，同轴圆柱忽略端部效应，内外半径满足 `a<b`。

| 构型 | 场强 | 电容 |
|---|---|---|
| 面积 `S`、间距 `h` 的平行板 | `\dfrac{Q_0}{\varepsilon_0 S}` | `\dfrac{\varepsilon_0 S}{h}` |
| 长度 `L` 的同轴圆柱 | `\dfrac{Q_0}{2\pi\varepsilon_0 Lr}` | `\dfrac{2\pi\varepsilon_0 L}{\ln(b/a)}` |
| 同心球 | `\dfrac{Q_0}{4\pi\varepsilon_0 r^2}` | `\dfrac{4\pi\varepsilon_0 ab}{b-a}` |

例如同心球的电势差为 `U=\dfrac{Q_0}{4\pi\varepsilon_0}\left(\dfrac{1}{a}-\dfrac{1}{b}\right)`。令 `b\to\infty`，便得到孤立球的电容 `4\pi\varepsilon_0 a`。

### 5.2 多导体系统

固定参考电势。只将第 `j` 个导体置于单位电势，其余导体接地，记第 `i` 个导体此时的电荷与单位电势之比为 `C_{ij}`。由线性叠加，

`Q_{0,i}=\sum_{j=1}^N C_{ij}\varphi_j.`
{: .equation }

在真空中，设 `u_i` 为第 `i` 个单位电势问题的归一化电势。对导体外部区域 `V` 用 Green 第一恒等式，体内 `\nabla^2u_j=0`，边界上只有第 `i` 个导体的 `u_i` 非零。区域的外法向指向金属，故

`C_{ij}=\varepsilon_0\iiint_V\nabla u_i\cdot\nabla u_j\,\mathrm{d}V=C_{ji}.`
{: .equation }

## 6. 电介质与电极化
{: #part-6 }

### 6.1 从分子到电偶极矩

无极分子在外场中，正负电荷中心产生相对位移，形成感应电偶极矩。极性分子原本就有固有电偶极矩，外场施加的力矩 `\mathbf p\times\mathbf E` 使其趋向沿场排列，热运动则使取向分散。两种机制都能使体积元内的电偶极矩之和偏离零。

### 6.2 电极化强度

在第 1 节选定的平均尺度上，用单位体积的电偶极矩定义电极化强度，

`\boxed{\mathbf P=\dfrac{1}{\Delta V}\sum_{i\in\Delta V}\mathbf p_i},\qquad \mathrm{d}\mathbf p=\mathbf P\,\mathrm{d}V.`
{: .equation }

若分子数密度为 `n`，则 `\mathbf P=n\langle\mathbf p\rangle`，单位为 `\mathrm{C/m^2}`。沿轴向均匀极化的圆柱中，相邻偶极子首尾相接，内部正负电荷抵消，两个端面却各留下一层符号相反的电荷。极化不均匀时，内部的抵消也可能不完全。

## 7. 极化电荷
{: #part-7 }

### 7.1 从电偶极子的电势出发

记 `\mathbf R=\mathbf r-\mathbf r'`、`R=|\mathbf R|`，撇号表示对源点求导。由于 `\nabla'(1/R)=\mathbf R/R^3`，把体积元的偶极子电势相加可得

`\varphi_{\mathrm b}(\mathbf r)=\dfrac{1}{4\pi\varepsilon_0}\iiint_V\mathbf P(\mathbf r')\cdot\nabla'\left(\dfrac{1}{R}\right)\mathrm{d}V'.`
{: .equation }

对被积式使用乘积法则，再把散度项换成边界通量。令 `\mathbf n'` 为介质的外法向，

`\begin{aligned}\mathbf P\cdot\nabla'\left(\dfrac{1}{R}\right)&=\nabla'\cdot\left(\dfrac{\mathbf P}{R}\right)-\dfrac{\nabla'\cdot\mathbf P}{R},\\[5pt]4\pi\varepsilon_0\varphi_{\mathrm b}&=\oiint_{\partial V}\dfrac{\mathbf P\cdot\mathbf n'}{R}\,\mathrm{d}S'+\iiint_V\dfrac{-\nabla'\cdot\mathbf P}{R}\,\mathrm{d}V'.\end{aligned}`
{: .equation }

与面电荷、体电荷的库仑势逐项比较，得到

`\boxed{\rho_{\mathrm b}=-\nabla\cdot\mathbf P,\qquad \sigma_{\mathrm b}=\mathbf P\cdot\mathbf n}.`
{: .equation }

### 7.2 用 Dirac δ 函数检验表面项

设介质占据 `z<0`，内部均匀极化为 `P\mathbf e_z`，外部极化为零。用阶跃函数把极化写成全空间的场 `\mathbf P=P\mathbf e_z H(-z)`。由于 `\mathrm{d}H(-z)/\mathrm{d}z=-\delta(z)`，

`-\nabla\cdot\mathbf P=-P\dfrac{\mathrm{d}H(-z)}{\mathrm{d}z}=P\delta(z).`
{: .equation }

沿法向跨过界面积分便得到 `\sigma_{\mathrm b}=P`。若已经对延拓到全空间的极化场求了分布散度，表面项就已包含在内，不能再加一次。

### 7.3 极化电荷的总量

对有限介质，分别统计内部和表面，由散度定理立刻得到

`Q_{\mathrm b}=-\iiint_V\nabla\cdot\mathbf P\,\mathrm{d}V+\oiint_{\partial V}\mathbf P\cdot\mathrm{d}\mathbf S=0.`
{: .equation }

例如半径为 `a` 的球内若 `\mathbf P=\alpha\mathbf r`，则 `\rho_{\mathrm b}=-3\alpha`，球面上 `\sigma_{\mathrm b}=\alpha a`。体电荷为 `-4\pi\alpha a^3`，面电荷恰好抵消它。

## 8. 磁介质与磁化
{: #part-8 }

电子的轨道运动和自旋都可以贡献磁矩。外磁场可改变轨道磁矩，也可使已有磁矩发生取向变化。与电极化强度相似，定义单位体积的磁偶极矩为磁化强度，

`\boxed{\mathbf M=\dfrac{1}{\Delta V}\sum_{i\in\Delta V}\mathbf m_i},\qquad \mathrm{d}\mathbf m=\mathbf M\,\mathrm{d}V.`
{: .equation }

由 `\mathbf m=IS\mathbf n` 可知 `\mathbf M` 的单位为 `\mathrm{A/m}`。把均匀磁化的圆柱想成许多同向排列的小电流环，截面内部相邻环的电流方向相反，外侧却留下沿圆周流动的等效面电流。下面用磁矢势确定它的方向和大小。

## 9. 磁化电流
{: #part-9 }

### 9.1 从磁偶极子的磁矢势出发

将第一篇第 8 节的磁偶极子公式对介质积分，利用旋度的乘积法则，

`\begin{aligned}\mathbf A_{\mathrm b}(\mathbf r)&=\dfrac{\mu_0}{4\pi}\iiint_V\mathbf M(\mathbf r')\times\nabla'\left(\dfrac{1}{R}\right)\mathrm{d}V',\\[4pt]\mathbf M\times\nabla'\left(\dfrac{1}{R}\right)&=\dfrac{\nabla'\times\mathbf M}{R}-\nabla'\times\left(\dfrac{\mathbf M}{R}\right).\end{aligned}`
{: .equation }

对最后一项使用 `\iiint_V\nabla'\times\mathbf F\,\mathrm{d}V'=\oiint_{\partial V}\mathbf n'\times\mathbf F\,\mathrm{d}S'`。交换叉积顺序吸收负号，得到

`\mathbf A_{\mathrm b}=\dfrac{\mu_0}{4\pi}\left(\iiint_V\dfrac{\nabla'\times\mathbf M}{R}\,\mathrm{d}V'+\oiint_{\partial V}\dfrac{\mathbf M\times\mathbf n'}{R}\,\mathrm{d}S'\right).`
{: .equation }

对照体电流与面电流的磁矢势，静态条件下有

`\boxed{\mathbf J_{\mathrm b}=\nabla\times\mathbf M,\qquad \mathbf K_{\mathrm b}=\mathbf M\times\mathbf n}.`
{: .equation }

### 9.2 磁化电流如何闭合？

在光滑区域内，`\nabla\cdot\mathbf J_{\mathrm b}=\nabla\cdot(\nabla\times\mathbf M)=0`。若将介质外的磁化强度取为零，在分布意义下求旋度，界面突变恰好产生面电流。体电流与面电流合起来满足稳恒电流的连续性条件。

对 `\mathbf M=M\mathbf e_z` 的圆柱，内部旋度为零，端面法向与磁化平行，只有侧面存在 `\mathbf K_{\mathrm b}=M\mathbf e_\theta`。与第 6 节的极化圆柱比较，端面电荷取决于极化的法向分量，侧面电流取决于磁化的切向分量。

## 10. 电位移与磁场强度
{: #part-10 }

### 10.1 把极化电荷移到等式左边

将第 7 节的体电荷代入电场高斯定理，

`\varepsilon_0\nabla\cdot\mathbf E=\rho_0-\nabla\cdot\mathbf P\quad\Longrightarrow\quad \boxed{\mathbf D=\varepsilon_0\mathbf E+\mathbf P,\qquad \nabla\cdot\mathbf D=\rho_0}.`
{: .equation }

回到开头的平行板电容器。取从正极板指向负极板的方向为正，忽略边缘效应，设介质均匀且极化沿场方向。跨过正极板取薄柱形高斯面，得 `D=\sigma_0=Q_0/S`。介质靠近正极板的一面有 `\sigma_{\mathrm b}=-P`，因此

`E=\dfrac{\sigma_0-P}{\varepsilon_0},\qquad U=Eh.`
{: .equation }

断开电源后 `Q_0` 不变，极化电荷产生的反向电场使板间场强减小，电压随之降低。

### 10.2 把磁化电流移到等式左边

将第 9 节的体电流代入安培环路定理，同样可得

`\nabla\times\dfrac{\mathbf B}{\mu_0}=\mathbf J_0+\nabla\times\mathbf M\quad\Longrightarrow\quad \boxed{\mathbf H=\dfrac{\mathbf B}{\mu_0}-\mathbf M,\qquad \nabla\times\mathbf H=\mathbf J_0}.`
{: .equation }

例如无限长螺线管每单位长度有 `n` 匝，绕组电流为 `I_0`，内部填满均匀磁介质。取一条长边在管内、另一条在管外的矩形回路。外场为零，内侧长度 `l` 对应 `nl` 匝，故 `Hl=nlI_0`，管内 `B=\mu_0(nI_0+M)`。

### 10.3 宏观静态电磁场方程

| 定律 | 积分形式 | 微分形式 |
|---|---|---|
| 电场高斯定理 | `\displaystyle\oiint_{\partial V}\mathbf D\cdot\mathrm{d}\mathbf S=Q_0(V)` | `\nabla\cdot\mathbf D=\rho_0` |
| 静电场环路定理 | `\displaystyle\oint_C\mathbf E\cdot\mathrm{d}\mathbf l=0` | `\nabla\times\mathbf E=0` |
| 磁场高斯定理 | `\displaystyle\oiint_{\partial V}\mathbf B\cdot\mathrm{d}\mathbf S=0` | `\nabla\cdot\mathbf B=0` |
| 安培环路定理 | `\displaystyle\oint_{\partial S}\mathbf H\cdot\mathrm{d}\mathbf l=I_0(S)` | `\nabla\times\mathbf H=\mathbf J_0` |

自由源直接给出 `\mathbf D` 的散度和 `\mathbf H` 的旋度。若缺少对称性，仅凭通量或环量一般无法求出场的每个分量，还需要介质的本构关系和边界条件。

## 11. 介质的本构关系
{: #part-11 }

### 11.1 线性各向同性介质

当介质响应与场成正比且没有方向依赖时，引入电极化率 `\chi_e` 和磁化率 `\chi_m`。代入第 10 节的定义，

`\begin{aligned}\mathbf P&=\varepsilon_0\chi_e\mathbf E,&\mathbf D&=\varepsilon_0(1+\chi_e)\mathbf E=\varepsilon\mathbf E,\\[4pt]\mathbf M&=\chi_m\mathbf H,&\mathbf B&=\mu_0(1+\chi_m)\mathbf H=\mu\mathbf H.\end{aligned}`
{: .equation }

于是 `\varepsilon_r=\varepsilon/\varepsilon_0=1+\chi_e`，`\mu_r=\mu/\mu_0=1+\chi_m`。开头的电容器充满介质后，

`E=\dfrac{\sigma_0}{\varepsilon},\qquad U=\dfrac{Q_0h}{\varepsilon S},\qquad C=\dfrac{\varepsilon S}{h}.`
{: .equation }

若保持电源连接，则 `U` 固定，极板从电源获得额外电荷，`Q_0=CU` 随电容增大。两种实验的区别在于外电路固定了哪个量。

### 11.2 线性、均匀和各向同性

线性描述响应能否叠加，均匀描述材料参数是否随位置变化，各向同性描述响应是否依赖方向。这三个条件彼此独立。例如均匀晶体可以具有各向异性，在线性近似下用张量表示

`D_i=\sum_j\varepsilon_{ij}E_j,\qquad B_i=\sum_j\mu_{ij}H_j.`
{: .equation }

此时 `\mathbf D` 与 `\mathbf E` 未必平行。即使各向同性，若 `\varepsilon` 随位置变化，将 `\mathbf E=-\nabla\varphi` 代入高斯定理也应保留

`\nabla\cdot(\varepsilon\nabla\varphi)=-\rho_0.`
{: .equation }

只有在 `\varepsilon` 为常量的区域内，才能直接化为 `\nabla^2\varphi=-\rho_0/\varepsilon`。

## 12. 介质交界面的边界条件
{: #part-12 }

### 12.1 电场的法向边界条件

令单位法向 `\mathbf n` 从介质 1 指向介质 2，记 `D_{in}=\mathbf D_i\cdot\mathbf n`。取跨越界面的薄柱形高斯面，底面积为 `\Delta S`。令柱高趋于零，侧面通量消失，两个底面的外法向相反。由电场高斯定理，

`(D_{2n}-D_{1n})\Delta S=\sigma_0\Delta S\quad\Longrightarrow\quad\boxed{\mathbf n\cdot(\mathbf D_2-\mathbf D_1)=\sigma_0}.`
{: .equation }

### 12.2 电场的切向边界条件

取跨界面的窄矩形回路，介质 2 中的长边沿单位切向 `\mathbf t`，长为 `\Delta l`。短边长度趋于零时，静电场的环量只剩两条长边的贡献。由于切向可以任取，

`(\mathbf E_2-\mathbf E_1)\cdot\mathbf t\,\Delta l=0\quad\Longrightarrow\quad\boxed{\mathbf n\times(\mathbf E_2-\mathbf E_1)=0}.`
{: .equation }

### 12.3 磁场的法向边界条件

对同一个薄柱应用磁场高斯定理。穿过闭合曲面的磁通量为零，因此

`(B_{2n}-B_{1n})\Delta S=0\quad\Longrightarrow\quad\boxed{\mathbf n\cdot(\mathbf B_2-\mathbf B_1)=0}.`
{: .equation }

### 12.4 磁场的切向边界条件

第 12.2 节的回路正法向为 `\mathbf n\times\mathbf t`。穿过回路的自由面电流为 `\mathbf K_0\cdot(\mathbf n\times\mathbf t)\Delta l`。由安培环路定理，约去长边长度可得

`(\mathbf H_2-\mathbf H_1)\cdot\mathbf t=\mathbf K_0\cdot(\mathbf n\times\mathbf t)\quad\Longrightarrow\quad\boxed{\mathbf n\times(\mathbf H_2-\mathbf H_1)=\mathbf K_0}.`
{: .equation }

### 12.5 四个边界条件汇总

两种介质在同一界面上的外法向分别为 `\mathbf n` 和 `-\mathbf n`。把各自的面电荷和面电流相加，

`\sigma_{\mathrm b}=(\mathbf P_1-\mathbf P_2)\cdot\mathbf n,\qquad \mathbf K_{\mathrm b}=(\mathbf M_1-\mathbf M_2)\times\mathbf n.`
{: .equation }

例如将 `\mathbf D=\varepsilon_0\mathbf E+\mathbf P` 代回法向条件，就恢复了第一篇中用总面电荷表示的结果 `\varepsilon_0(E_{2n}-E_{1n})=\sigma_0+\sigma_{\mathrm b}`。

记 `\Delta\mathbf F=\mathbf F_2-\mathbf F_1`。把自由源和束缚源分开，可以看出每个分量的跳变由什么决定。

| 场量 | 法向条件 | 切向条件 |
|---|---|---|
| `\mathbf E` | `\mathbf n\cdot\Delta\mathbf E=\dfrac{\sigma_0+\sigma_{\mathrm b}}{\varepsilon_0}` | 连续 |
| `\mathbf D` | `\mathbf n\cdot\Delta\mathbf D=\sigma_0` | 一般不连续 |
| `\mathbf B` | 连续 | `\mathbf n\times\Delta\mathbf B=\mu_0(\mathbf K_0+\mathbf K_{\mathrm b})` |
| `\mathbf H` | 一般不连续 | `\mathbf n\times\Delta\mathbf H=\mathbf K_0` |

### 12.6 电场线与磁感线的折射

设两侧介质均为线性各向同性介质，介电常数和磁导率均为正，界面上 `\sigma_0=0`、`\mathbf K_0=0`。以场线与法线的锐夹角为 `\theta`，则 `\tan\theta` 等于切向分量与法向分量的大小之比。

对电场，`E_{1t}=E_{2t}` 且 `\varepsilon_1E_{1n}=\varepsilon_2E_{2n}`。对磁场，`B_{1n}=B_{2n}` 且 `B_{1t}/\mu_1=B_{2t}/\mu_2`。分别约去连续的分量，得到

`\dfrac{\tan\theta_{E,1}}{\tan\theta_{E,2}}=\dfrac{E_{2n}}{E_{1n}},\qquad \dfrac{\tan\theta_{B,1}}{\tan\theta_{B,2}}=\dfrac{B_{1t}}{B_{2t}}.`
{: .equation }

再用本构关系消去场强，得到

`\boxed{\dfrac{\tan\theta_{E,1}}{\tan\theta_{E,2}}=\dfrac{\varepsilon_1}{\varepsilon_2},\qquad \dfrac{\tan\theta_{B,1}}{\tan\theta_{B,2}}=\dfrac{\mu_1}{\mu_2}}.`
{: .equation }

例如电场线斜穿界面进入介电常数更大的介质时，切向电场不变，法向电场减小，场线与法线的夹角增大。若场恰好垂直或平行于界面，直接使用分量条件即可。

## 13. 介质中的势函数与典型边值问题
{: #part-13 }

### 13.1 介质中的泊松方程

在线性各向同性电介质中，把 `\mathbf D=-\varepsilon\nabla\varphi` 代入 `\nabla\cdot\mathbf D=\rho_0`。在介电常数光滑变化的区域内展开第 11 节的方程，

`\nabla\cdot(\varepsilon\nabla\varphi)=\varepsilon\nabla^2\varphi+\nabla\varepsilon\cdot\nabla\varphi=-\rho_0.`
{: .equation }

在均匀介质中第二项消失，得到泊松方程 `\nabla^2\varphi=-\dfrac{\rho_0}{\varepsilon}`。若同时没有自由电荷，便有 `\nabla^2\varphi=0`。若介电常数随位置变化，即使 `\rho_0=0`，也可能有 `\rho_{\mathrm b}=\varepsilon_0\nabla\cdot\mathbf E=-\dfrac{\varepsilon_0}{\varepsilon}\mathbf E\cdot\nabla\varepsilon\ne 0`。

### 13.2 何时可以引入磁标势？

在没有自由电流的单连通区域内，`\nabla\times\mathbf H=0`，可令 `\mathbf H=-\nabla\varphi_m`。由 `\nabla\cdot\mathbf B=0`，在线性各向同性介质中得到 `\nabla\cdot(\mu\nabla\varphi_m)=0`。若磁导率分区为常量，同样可以分区求解 Laplace 方程。绕通电长直导线一周时 `\oint\mathbf H\cdot\mathrm{d}\mathbf l=I_0`，说明仅仅排除导线本身，还不能保证存在全局单值的磁标势。

若给定磁化强度，直接把 `\mathbf B=\mu_0(-\nabla\varphi_m+\mathbf M)` 代入 `\nabla\cdot\mathbf B=0`，可得

`\nabla^2\varphi_m=\nabla\cdot\mathbf M=-\rho_m,\qquad \boxed{\rho_m=-\nabla\cdot\mathbf M,\quad \sigma_m=\mathbf M\cdot\mathbf n}.`
{: .equation }

这里 `\mathbf n` 为磁体表面的外法向。与第 7 节相同，将磁化强度向外延拓为零，负散度中的界面项就是 `\sigma_m`。这些等效磁荷用于求 `\mathbf H`，磁感应强度仍满足 `\nabla\cdot\mathbf B=0`。

### 13.3 均匀极化球与均匀磁化球

半径为 `a` 的球沿 `z` 轴均匀极化，体内 `\rho_{\mathrm b}=0`，表面 `\sigma_{\mathrm b}=P\cos\theta`。先只求极化电荷自身产生的场。球内外电势满足 Laplace 方程，角向依赖由面电荷的 `\cos\theta` 决定。要求球心处有限、无穷远处为零、球面上电势连续，可写成

`\varphi_{\mathrm{in}}=Ar\cos\theta,\qquad \varphi_{\mathrm{out}}=A\dfrac{a^3}{r^2}\cos\theta.`
{: .equation }

在球面取径向负导数，得到 `E_{\mathrm{out},n}=2A\cos\theta` 和 `E_{\mathrm{in},n}=-A\cos\theta`。两者之差为 `P\cos\theta/\varepsilon_0`，故 `A=P/(3\varepsilon_0)`。由 `r\cos\theta=z` 可知球内处处具有相同的退极化场，球外则等效于球心处的电偶极子。

`\boxed{\mathbf E_{\mathrm{dep}}=-\dfrac{\mathbf P}{3\varepsilon_0},\qquad \mathbf p=\dfrac{4\pi a^3}{3}\mathbf P}.`
{: .equation }

均匀磁化球的等效体磁荷为零，面磁荷为 `M\cos\theta`。由 `B_n` 连续可知 `H_{\mathrm{out},n}-H_{\mathrm{in},n}=M\cos\theta`。对磁标势重复上述推导，得到退磁场、磁化自身产生的球内磁感应强度和球外等效磁矩，

`\boxed{\mathbf H_{\mathrm{demag}}=-\dfrac{\mathbf M}{3},\quad \mathbf B_m=\mu_0(\mathbf H_{\mathrm{demag}}+\mathbf M)=\dfrac{2\mu_0}{3}\mathbf M,\quad \mathbf m=\dfrac{4\pi a^3}{3}\mathbf M}.`
{: .equation }

### 13.4 均匀外场中的介质球

**由退极化场求自洽解。** 将均匀、线性、各向同性的电介质球置于真空中的匀强外场 `\mathbf E_\infty`。球内总场决定极化强度，极化又产生反向场，故

`\mathbf E_{\mathrm{in}}=\mathbf E_\infty-\dfrac{\mathbf P}{3\varepsilon_0}=\mathbf E_\infty-\dfrac{\varepsilon_r-1}{3}\mathbf E_{\mathrm{in}}.`
{: .equation }

解出球内场，再代回本构关系，

`\boxed{\mathbf E_{\mathrm{in}}=\dfrac{3}{\varepsilon_r+2}\mathbf E_\infty,\qquad \mathbf P=3\varepsilon_0\dfrac{\varepsilon_r-1}{\varepsilon_r+2}\mathbf E_\infty}.`
{: .equation }

对同样条件下的磁介质球，令 `\mathbf B_\infty=\mu_0\mathbf H_\infty`。由 `\mathbf H_{\mathrm{in}}=\mathbf H_\infty-\mathbf M/3` 和 `\mathbf M=(\mu_r-1)\mathbf H_{\mathrm{in}}` 得

`\begin{aligned}\mathbf H_{\mathrm{in}}&=\dfrac{3}{\mu_r+2}\mathbf H_\infty,&\mathbf B_{\mathrm{in}}&=\dfrac{3\mu_r}{\mu_r+2}\mathbf B_\infty,\\[5pt]\mathbf m&=4\pi a^3\dfrac{\mu_r-1}{\mu_r+2}\mathbf H_\infty.\end{aligned}`
{: .equation }

**用分离变量法检验电介质球的解。** 把半径为 `a`、介电常数为 `\varepsilon` 的均匀线性各向同性球放在真空中，远处电场为 `E_\infty\mathbf e_z`。球内外均无自由电荷，球面也没有自由面电荷。由第 11 节，两个区域的电势都满足 Laplace 方程。

取球心为原点，无穷远处的电势为 `-E_\infty r\cos\theta`。球面边界不会混合不同阶的角向分量，因此只需保留与外场相同的 `\cos\theta` 项。球内舍去在原点发散的解，球外的附加电势应在无穷远消失，故设

`\varphi_{\mathrm{in}}=-Ar\cos\theta,\qquad \varphi_{\mathrm{out}}=-E_\infty r\cos\theta+\dfrac{C\cos\theta}{r^2}.`
{: .equation }

在 `r=a` 处，电势连续，且 `D_r=-\varepsilon\partial_r\varphi` 的内外极限相等，外侧取真空介电常数。比较系数得

`A=E_\infty-\dfrac{C}{a^3},\qquad \varepsilon A=\varepsilon_0\left(E_\infty+\dfrac{2C}{a^3}\right).`
{: .equation }

消去 `C`，再将球外的附加电势与电偶极子的电势比较，

`\boxed{\mathbf E_{\mathrm{in}}=\dfrac{3\varepsilon_0}{\varepsilon+2\varepsilon_0}\mathbf E_\infty,\qquad \mathbf p=4\pi\varepsilon_0 a^3\dfrac{\varepsilon-\varepsilon_0}{\varepsilon+2\varepsilon_0}\mathbf E_\infty}.`
{: .equation }

当 `\varepsilon=\varepsilon_0` 时，附加场消失。当 `\varepsilon/\varepsilon_0\to\infty` 时，球内场趋于零，与静电平衡导体球的结果一致。

## 14. 局域场与介质的微观理论
{: #part-14 }

### 14.1 Lorentz 局域场

宏观电场是空间平均值。要计算一个分子的感应偶极矩，需要扣除它自身的场，并考虑近邻的贡献。先求均匀极化球在球心产生的电场。取极化方向为 `+z`，球半径为 `a`，则表面电荷为 `P\cos\theta`。由对称性只需计算轴向分量，

`E_z=-\dfrac{1}{4\pi\varepsilon_0}\int_0^\pi\dfrac{P\cos^2\theta}{a^2}\,2\pi a^2\sin\theta\,\mathrm{d}\theta=-\dfrac{P}{3\varepsilon_0}.`
{: .equation }

在均匀介质中以目标分子为中心划出一个假想小球。由第 13.3 节，减去球内连续极化产生的退极化场就要加上 `\mathbf P/(3\varepsilon_0)`。在这个基础上，再加回球内其他分子的实际场，得到

`\mathbf E_{\mathrm{loc}}=\mathbf E+\dfrac{\mathbf P}{3\varepsilon_0}+\mathbf E_{\mathrm{近邻}}.`
{: .equation }

**从分子极化率到介电常数。**

在近邻场平均为零的 Lorentz 球形空腔近似下，设每个分子的感应偶极矩为 `\mathbf p=\alpha\mathbf E_{\mathrm{loc}}`，数密度为 `n`。用 `\mathbf P=n\mathbf p` 得

`\mathbf P=n\alpha\left(\mathbf E+\dfrac{\mathbf P}{3\varepsilon_0}\right).`
{: .equation }

代入 `\mathbf P=\varepsilon_0(\varepsilon_r-1)\mathbf E` 并整理，得到 Clausius–Mossotti 关系

`\boxed{\dfrac{\varepsilon_r-1}{\varepsilon_r+2}=\dfrac{n\alpha}{3\varepsilon_0}}.`
{: .equation }

这个推导依赖局域环境的对称性和独立分子的线性响应。若近邻间的关联很强，忽略近邻场的步骤就需要重新检验。

### 14.2 取向极化与顺磁性的统计模型

考虑热平衡下彼此独立、偶极矩大小固定为 `p` 的经典电偶极子。设偶极矩与局域场的夹角为 `\theta`，势能为 `U=-pE_{\mathrm{loc}}\cos\theta`。令 `x=pE_{\mathrm{loc}}/(k_{\mathrm B}T)`。按 Boltzmann 因子加权时，还要计入方向落在极角区间 `[\theta,\theta+\mathrm{d}\theta]` 内的立体角 `2\pi\sin\theta\,\mathrm{d}\theta`。

`\langle\cos\theta\rangle=\dfrac{\displaystyle\int_0^\pi\cos\theta\,e^{x\cos\theta}\sin\theta\,\mathrm{d}\theta}{\displaystyle\int_0^\pi e^{x\cos\theta}\sin\theta\,\mathrm{d}\theta}.`
{: .equation }

记分母为 `Z(x)`，令 `u=\cos\theta`，便有 `Z(x)=\int_{-1}^1e^{xu}\,\mathrm{d}u=2\sinh x/x`。分子恰为 `Z'(x)`，所以平均投影由 Langevin 函数给出，

`\langle\cos\theta\rangle=\dfrac{\mathrm{d}}{\mathrm{d}x}\ln Z(x)=\coth x-\dfrac{1}{x}\equiv L(x),\qquad P=npL(x).`
{: .equation }

弱场或高温使 `x\ll 1` 时，展开得 `L(x)=x/3+O(x^3)`，于是

`\boxed{\mathbf P\simeq\dfrac{np^2}{3k_{\mathrm B}T}\mathbf E_{\mathrm{loc}}}.`
{: .equation }

对于大小为 `m` 的经典独立磁偶极子，忽略内部场修正，取 `U=-m\mu_0 H\cos\theta`。在同样的弱场极限下，

`M\simeq\dfrac{n\mu_0m^2}{3k_{\mathrm B}T}H,\qquad \boxed{\chi_m=\dfrac{M}{H}=\dfrac{C}{T}},\qquad C=\dfrac{n\mu_0m^2}{3k_{\mathrm B}}.`
{: .equation }

这就是该模型下的 Curie 定律。温度升高时，热运动削弱了磁矩沿外场方向的平均投影。

## 15. 磁介质的分类与铁磁性
{: #part-15 }

### 15.1 磁介质分类

| 类型 | 磁化响应 | 相对磁导率 | 典型材料 |
|---|---|---|---|
| 抗磁质 | `\chi_m<0`，感应磁矩与外场反向 | 略小于 1 | 铜、银、铋 |
| 顺磁质 | `\chi_m>0`，通常较小 | 略大于 1 | 铝、氧气 |
| 铁磁质 | 可自发磁化，响应通常非线性 | 可远大于 1 | 铁、钴、镍 |
| 反铁磁质 | 相邻子晶格磁矩反向排列，理想情况下相互抵消 | 随材料和温度变化 | 低于 Néel 温度的 MnO |
| 亚铁磁质 | 反向排列的子晶格磁矩大小不同，保留净磁矩 | 可远大于 1 | 磁铁矿等铁氧体 |

### 15.2 铁磁质的主要特征

铁磁体内部可以存在自发磁化的磁畴。退磁状态下，各畴的磁矩方向不同，宏观磁化可接近零。逐渐增大外场时，取向有利的磁畴扩大，磁矩也会转向外场方向，磁化强度逐渐趋于饱和。晶体缺陷会阻碍畴壁移动，减小外场时磁畴未必沿原路径恢复。

沿固定方向测量 `B` 和 `H`。从正向饱和减小 `H`，当 `H=0` 时留下的磁感应强度称为剩磁 `B_r`。继续施加反向场，直到 `B=0`，此时反向场强的大小称为矫顽力 `H_c`。同一 `H` 可以对应不同的 `B`，因此需要说明磁化历史。

升温到居里温度 `T_C` 以上，铁磁有序消失，材料进入顺磁态。低于 `T_C` 时，即使整块试样的净磁矩为零，各磁畴内部仍可有自发磁化。

**如何从磁化曲线读取磁导率？** 在给定的磁化曲线分支上，连接原点与工作点的直线斜率给出割线磁导率，工作点的切线斜率给出微分磁导率。从退磁状态开始，初始磁化曲线在原点的右侧斜率给出初始磁导率。

`\boxed{\mu_{\mathrm{sec}}=\dfrac{B}{H}\ (H\ne 0),\qquad \mu_{\mathrm{diff}}=\dfrac{\mathrm{d}B}{\mathrm{d}H},\qquad \mu_i=\left.\dfrac{\mathrm{d}B}{\mathrm{d}H}\right|_{\mathrm{初始曲线},\,H\to 0^+}}.`
{: .equation }

例如在已有直流偏置的工作点附近，沿同一光滑分支作微小变化时，`\Delta B\simeq\mu_{\mathrm{diff}}\Delta H`。只有在过原点的线性区间内，割线斜率和切线斜率才处处相同。

### 15.3 磁滞回线的面积

考虑绕有 `N` 匝线圈的细环形铁芯，平均磁路长度为 `l`，截面积为 `S`。忽略漏磁和绕组电阻，准静态下 `H l=NI_0`，磁链为 `\Psi=NSB`。为克服感应电动势，电源向磁场系统提供的微元功为

`\mathrm{d}W=I_0\,\mathrm{d}\Psi=\dfrac{Hl}{N}NS\,\mathrm{d}B=SlH\,\mathrm{d}B.`
{: .equation }

除以铁芯体积 `Sl`，再沿稳定的磁化周期积分，忽略涡流等动态损耗，得到每周期单位体积的磁滞损耗

`\boxed{w_{\mathrm{损}}=\left|\oint H\,\mathrm{d}B\right|}.`
{: .equation }

它等于以 `H` 为横轴、`B` 为纵轴的回线所围面积，单位为 `\mathrm{J/m^3}`。在相同工作磁感应强度范围内，回线越窄，反复磁化时的磁滞损耗通常越小。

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
