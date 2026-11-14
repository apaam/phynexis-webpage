---
title: "离散元方法概览"
sidebar_label: "离散元基础"
---

入口：[理论概览](dem-wiki.md)。

[本页是赖正首博士[学位论文](https://tigerprints.clemson.edu/all_dissertations/2258/)的一部分。]

本页简要介绍并回顾离散元方法（DEM）。其目的是介绍离散元模型的主要组成部分与基本计算流程，为本文所展示的研究提供必要的背景信息。

离散元是一种基于颗粒的数值模型，特别适合描述散体颗粒材料的力学行为。它最早由 Cundall 与 Strack（1979）[@Cundall_Strack_1979] 提出，用于分析岩土材料。此后，离散元被用于模拟各类颗粒材料，以及从固体输送到粉体流动等各种工程分支中的问题 [@Cleary_2009] [@Tijskens_etal_2003] [@OSullivan_2011]。在离散元中，散体颗粒材料中的每个颗粒都被显式建模，离散元模型直接捕捉颗粒之间的相互作用，并追踪每个颗粒的运动。颗粒材料的整体行为表现为所有组成颗粒的行为（即相互作用与运动）的集合。

作为一种基于颗粒的数值模型，离散元相较于经典的基于连续介质理论的数值模型具有若干优势。首先，它绕过了用于描述代表性体积内颗粒材料整体行为的唯象本构模型 [@Andrade_Avila_2012] [@Andrade_etal_2012] [@Guo_Zhao_2016]。其次，离散元可以直观地模拟涉及大变形或材料破坏的问题，例如颗粒流动、贯入或应变局部化 [@Chen_2011]。离散元的主要缺点也很明显。由于离散元追踪所有颗粒的相互作用与运动，离散元模拟的计算开销相当大，这使其难以扩展到大尺度 [@Liu_Hrenya_2014] [@Berger_Hrenya_2014]。尽管如此，随着计算机硬件与并行能力的发展，离散元已成为一种日益强大的数值工具，能够提供有关颗粒材料微观行为的有价值信息并加以揭示，而这些信息往往难以甚至无法从经典的基于连续介质的数值模型或物理实验中获得。

## 离散元的关键组成

### 基本元素

一般来说，离散元模型中有两类基本元素：颗粒与边界。基本元素被假定为刚性，但彼此之间可以存在重叠。颗粒是具有封闭表面的物体。它可以用简单几何体（例如球体或椭球）表示，也可以由构成物体表面的若干简单几何体组合而成（进一步讨论见下文**颗粒表示**）。关于颗粒几何表示方式的综述可参见 Zhong 等（2016）[@Zhong_etal_2016]。颗粒具有质量，其运动（即位置、速度与加速度）在离散元模拟中始终被追踪。边界在离散元文献中也被称为壁面。它们同样可以用简单几何体（例如三角形）或其组合表示，但不一定具有封闭表面。边界不具有质量，其位置与速度通常被指定，以对模型中的颗粒提供所需约束。

### 接触与接触模型

接触描述基本元素之间的相互作用。当两个基本元素的表面相互重叠时（用于模拟碰撞），或当表面处于指定距离之内时（用于模拟长程黏结或黏聚力），即发生接触。检测基本元素之间的接触是一个数学几何问题，也是离散元模拟中最耗时的部分之一。与接触检测相关的一项重要任务是刻画接触的几何特征，接触模型需要这些特征来计算接触力与力矩。接触特征可能包括重叠（或压入）距离、相对剪切位移、接触点、接触分支向量等。

接触模型用于计算接触中两个元素之间的接触力与力矩。常用的接触模型包括线弹性模型 [@Cundall_Strack_1979]、滚动阻力模型 [@Jiang_etal_2005] [@Jiang_etal_2015]、Hertz-Mindlin 模型 [@Hertz_1882] [@Mindlin_1953] [@Renzo_Maio_2005] 以及线性平行黏结模型 [@Potyondy_Cundall_2004]。这些接触模型的公式将在下文中给出。

### 牛顿–欧拉运动方程

在离散元中，颗粒的运动可由牛顿–欧拉运动方程描述。对于任意形状的颗粒，牛顿–欧拉运动方程写为

$$
\begin{aligned}
  m\boldsymbol{a} &= \boldsymbol{F} \\
  \boldsymbol{I}\boldsymbol{\alpha}+\boldsymbol{\omega}\times L &= \boldsymbol{M}
\end{aligned}
$$

其中 $m$ 是颗粒质量；$\boldsymbol{I}$ 是颗粒的惯性张量；$\boldsymbol{a}$ 与 $\boldsymbol{\alpha}$ 是平动与转动加速度；$\boldsymbol{F}$ 与 $\boldsymbol{M}$ 是作用在颗粒上的总外力与外力矩；$\boldsymbol{\omega}$ 是绕主轴的角速度向量。此处，粗体符号的变量表示向量或张量。对于球形颗粒，牛顿–欧拉运动方程简化为

$$
\begin{aligned}
  m\boldsymbol{a} &= \boldsymbol{F} \\
  \boldsymbol{I}\boldsymbol{\alpha} &= \boldsymbol{M}
\end{aligned}
$$

为了求解每个颗粒的运动，需要计算并求和作用在颗粒上的所有力与力矩，其中可能包括重力、阻尼、接触力与力矩，以及指定的外力与外力矩。此处，阻尼指全局阻尼，有时被（人为地）引入离散元模型中以促进能量耗散并增强准静态模拟 [@Chung_2006] [@PFC_2014]。还有另一类阻尼称为局部阻尼，通常以缓冲器力的形式纳入接触模型，以考虑颗粒相互作用引起的真实能量耗散。

### 时间积分

要完整求解颗粒运动（例如位置与速度），需要采用时间积分格式进行求解，其中通常采用二阶 Velocity Verlet 算法。对于球形颗粒，假设当前状态以时间 $t$ 为索引，到下一状态的时间增量为 $\Delta t$，Velocity Verlet 算法首先通过下式计算时间 $t$+$\Delta t/2$ 的颗粒速度

$$
\begin{aligned}
  \boldsymbol{v}^{t+\Delta t/2} &= \boldsymbol{v}^t 
    + \boldsymbol{a}^t\Delta t/2 \\
  \boldsymbol{\omega}^{t+\Delta t/2} &= \boldsymbol{\omega}^t 
    + \boldsymbol{\alpha}^t\Delta t/2
\end{aligned}
$$

其中 $\boldsymbol{v}$ 与 $\boldsymbol{\omega}$ 分别为平动与角速度。上标（例如 $t$ 与 $\Delta t/2$）表示时间索引。随后，颗粒在时间 $t$+$\Delta t$ 的位置与朝向计算为

$$
\begin{aligned}
  \boldsymbol{x}^{t+\Delta t} &= \boldsymbol{x}^t 
    + \boldsymbol{v}^{t+\Delta t/2}\Delta t \\
  \boldsymbol{\theta}^{t+\Delta t} &= \boldsymbol{\theta}^t 
    + \boldsymbol{\omega}^{t+\Delta t/2}\Delta t 
\end{aligned}
$$

其中 $\boldsymbol{x}$ 是位置向量，$\boldsymbol{\theta}$ 是朝向向量。相应地，时间 $t+\Delta t$ 的平动速度与角速度由下式更新

$$
\begin{aligned}
  \boldsymbol{v}^{t+\Delta t} &= \boldsymbol{v}^{t+\Delta t/2} 
    + \boldsymbol{a}^{t+\Delta t/2}\Delta t/2 \\
  \boldsymbol{\omega}^{t+\Delta t} &= \boldsymbol{\omega}^{t+\Delta t/2} 
    + \boldsymbol{\alpha}^{t+\Delta t/2}\Delta t/2  
\end{aligned}
$$

对于非球形颗粒，原始的牛顿–欧拉运动方程无法简化，朝向与角速度的计算将复杂得多。关于非球形颗粒时间积分的更详细讨论不在此展开，可参见 Chung（2006）[@Chung_2006] 的工作与 PFC 用户手册 [@PFC_2014]。

### 临界时间步

基于二阶 Velocity Verlet 算法的时间积分只有在所采用的时间增量小于某个阈值（即临界时间步 [@Otsubo_etal_2017]）时才数值稳定。如果采用大于临界时间步的时间增量，颗粒在一个增量内可能移动过多，从而导致虚假的无限重叠（即异常大的接触力）。

关于估算离散元模拟临界时间步的不同方法的总结与经验评估，可参见 Otsubo 等（2017）[@Otsubo_etal_2017]。基本上，估算临界时间步的方法有两类：基于单自由度系统（SDOF）振荡周期的方法 [@Cundall_Strack_1979] [@Hart_etal_1988]，以及基于瑞利波速的方法 [@Thornton_2000] [@Li_etal_2005]。前者将离散元系统视为由弹簧连接的刚体，后者则将颗粒本身视为弹簧。

在基于单自由度的方法中，Cundall 与 Strack（1979）[@Cundall_Strack_1979] 提出如下表达式来估算临界时间步 $\Delta t_\text{crit}$

$$
\begin{aligned}
  \Delta t_\text{crit} 
    = \min(\sqrt{m/k^\text{tran}}, \sqrt{I_i/k_i^\text{rot}})
\end{aligned}
$$

其中 $m$ 是颗粒质量；$I_i$ 是颗粒的转动惯量；$k^\text{tran}$ 与 $k_i^\text{rot}$ 表示平动与转动刚度，下标 $i$ 表示主分量的索引。

在基于瑞利波速的方法中，Li 等（2005）[@Li_etal_2005] 提出

$$
  \Delta t_\text{crit} 
    = \frac{\pi R \sqrt{\rho/G}}{0.1631\nu+0.8766}
$$

其中 $R$ 是平均颗粒半径；$\rho$ 是颗粒密度；$G$ 是颗粒剪切模量；$\nu$ 是颗粒的泊松比。

### 计算流程

基于离散元的数值模拟需要循环计算，下图展示了一次典型离散元循环所涉及的工作流与计算。

![dem_workflow](/img/dem-workflow.png "The workflow and calculations that are involved in one typical cycle of a DEM simulation.")

一次离散元循环的工作流与计算可概括如下：

1.  在当前状态下，所有颗粒的位置与速度已知：基于所有颗粒的几何形状，识别颗粒间接触并计算接触特征；

2.  计算所有颗粒的外力与外力矩，其中接触力与力矩基于所选接触模型及相应的接触特征计算；

3.  计算所有颗粒的运动（即加速度）；

4.  按所选时间积分格式更新所有颗粒的位置与速度。

## 颗粒表示

离散元中表示不规则颗粒的方法基本上可分为两类 [@Zhong_etal_2016]：单颗粒方法与组合颗粒方法。

### 单颗粒方法

单颗粒方法利用封闭几何体表示颗粒形状。已有许多基于单颗粒的离散元模型被提出与开发，采用了某些特定的封闭几何体，例如圆柱 [@Feng_etal_2017]、多面体（或二维多边形）[@Nassauer_etal_2013] [@Daddetta_etal_2002]、椭球（或二维椭圆）[@Lin_Ng_1997] [@Ting_etal_1993]、超二次曲面 [@Williams_Pentland_1992] [@Podlozhnyuk_etal_2017]、非均匀有理 B 样条（NURBS）[@Andrade_etal_2012b]，以及它们的组合（例如多椭球 [@Peters_etal_2009] [@Zhang_etal_2017]）。

这些方法各有优缺点。基于圆柱或椭球的离散元模型的应用范围有限，因为它们只能表示特定的颗粒形状。超二次曲面可视为椭球的扩展，通过改变形状参数可用于模拟球体、椭球、类圆柱与类盒（骰子）颗粒。它能够模拟更大范围的颗粒形状，因而更为灵活，但计算开销也比基于椭球的离散元模型更大。基于多面体（或二维多边形）的离散元模型能够复现任意颗粒形状。多面体所表示形状的精度取决于多面体的面数，而面数过多会降低计算效率。此外，多面体很少能复现光滑的颗粒形状。Andrade 等（2012）[@Andrade_etal_2012b] 开发的基于 NURBS 的颗粒单元方法有利于复现一般且光滑的颗粒形状，但计算开销比基于多面体的离散元更大。

最近，Kawamoto 等（2016）[@Kawamoto_etal_2016] 开发了另一种新型的基于单颗粒的离散元，它利用水平集（LS）方法表示颗粒。LS-DEM 无缝地利用了由 X 射线计算机层析成像表征的真实颗粒形状的水平集数据，计算效率高。LS-DEM 的一个问题是内存消耗大，这在一定程度上限制了它在大型颗粒系统上的应用。

### 组合颗粒方法

在组合颗粒方法中，颗粒由简单几何体的组合表示（三维中通常为球体，二维中通常为圆 [@Das_2007] [@Shi_etal_2015]）。这类方法的优势在于实现方便，因为可以轻松利用针对简单几何体的接触检测与求解算法。应当注意，由简单几何体组合表示的颗粒形状精度取决于简单几何体的数量，而大量简单几何体会带来巨大的计算开销。尽管如此，组合颗粒方法（尤其是以球体为基础单元）目前是模拟不规则颗粒最普遍的方法，并受到多数商业或开源离散元软件的支持，例如 PFC [@PFC_2014] 与 LIGGGHTS [@Kloss_etal_2012]。

表示组合颗粒有三种方案 [@Shi_etal_2015]：域重叠填充法、域非重叠填充法与边界填充法，例如以圆盘为基础单元时如图所示。域重叠填充生成的组合颗粒所需颗粒数最少，因而计算效率最高。域非重叠填充法可推广用于模拟基于物理的颗粒变形（例如压缩、挠曲或扭曲）或破碎。边界填充法根据填充单元的大小，可以更好地表现表面粗糙度。

(a) | (b) | (c)
----|-----|----
![overlapping_filling](/img/overlapping-filling.png "Domain overlapping filling")|![boundary_fiiling](/img/boundary-filling.png "Boundary filling")|![non_overlapping_filling](/img/non-overlapping-filling.png "Domain non-overlapping filling")

以圆盘表示组合颗粒的三种方案示意图（改自 [@Shi_etal_2015]）

## 接触模型

离散元接触模型通常由弹簧、缓冲器与滑块组成，用于描述接触处的力–位移行为，其中弹簧对应法向与切向力，缓冲器对应局部阻尼，滑块对应剪切破坏。本节给出本文所用接触模型的公式。

### 线弹性模型

线弹性模型一般由两个弹性弹簧、两个缓冲器和一个滑块组成，如下图所示。

![rheological_contact_model](/img/rheological-contact-model.png "Schematic diagram of linear elastic model (adopted from [@Chung_2006]).")

接触力 $\boldsymbol{F}$ 由两部分计算：法向力 $\boldsymbol{F}_n$ 与剪切（或切向）力 $\boldsymbol{F}_s$

$$
  \boldsymbol{F} = \boldsymbol{F}_n + \boldsymbol{F}_s
    = F_n\boldsymbol{n}_n + F_s\boldsymbol{n}_s
$$

其中 $\boldsymbol{n}_n$ 与 $\boldsymbol{n}_s$ 分别表示法向力与剪切力方向的单位向量；$F_n$ 与 $F_s$ 是相应接触力的大小。假设一个时间步 $\Delta t$ 内接触处的相对位移增量由其分量 $\Delta \delta_n$（压缩为正）与 $\Delta \delta_s$ 给出，则带局部阻尼的简单线性模型的接触律通过下式更新接触力 [@Cundall_Strack_1979] [@PFC_2014]

$$
\begin{aligned}
  F_n &= F_n^0 + k_n\Delta\delta_n 
    - \eta_n\sqrt{\bar{m}k_n}\dot{\delta}_n \\
  F_s &= \min(F_s^0 + k_s\Delta\delta_s 
    - \eta_s\sqrt{\bar{m}k_s}\dot{\delta}_s, \mu_c F_n)
\end{aligned}
$$

其中 $F_n^0$ 与 $F_s^0$ 分别是当前时间步开始时的法向力与剪切力；$k_n$ 与 $k_s$ 是相应刚度；$\eta_n$ 与 $\eta_s$ 是相应阻尼系数；$\dot{\delta}_n$ 与 $\dot{\delta}_s$ 是相对法向与剪切速度；$\mu_c$ 是接触摩擦系数；$\bar{m} = m_im_j/(m_i+m_j)$ 是与接触相关的颗粒 $i$ 与 $j$ 的有效质量，而对于颗粒–边界接触情形 $\bar{m} = m_i$。

### 滚动阻力模型

滚动阻力模型建立在线弹性模型之上，通过在接触力矩中增加一项滚动阻力矩。计算附加滚动阻力矩的公式可写为 [@Iwashita_Oda_1998] [@Jiang_etal_2005] [@PFC_2014]

$$
  M = \min(M^0 + k_r\Delta\theta_b, \mu_r \bar{R} F_n)
$$

其中 $M^0$ 是当前时间步开始时的接触力矩；$\Delta\theta_b$ 是相对弯曲–转动增量；$\mu_r$ 是滚动阻力系数；$k_r$ 是滚动阻力刚度，定义为：

$$
  k_r = k_s\bar{R}^2
$$

其中 $\bar{R}$ 是接触有效半径，定义为 $\bar{R}=R_iR_j/(R_i+R_j)$，其中 $R_i$ 与 $R_j$ 是接触颗粒的半径。如果接触的一侧是壁面，则相应半径 $R_j \rightarrow \infty$。

该模型对滚动运动学采用简化公式，颗粒尺寸对滚动阻力的影响隐含地体现在滚动刚度项中。有兴趣的读者可参阅 Luding（2008）[@Luding_2008]、Wang 等（2015）[@Wang_etal_2015] 以了解改进且更先进的滚动阻力模型示例。

### Hertz-Mindlin 模型

Hertz-Mindlin 模型是一个完整的摩擦接触模型，其法向接触力基于 Hertz 理论 [@Hertz_1882]，切向接触力基于 Mindlin 理论 [@Mindlin_1953]。它考虑了两个弹性球体碰撞过程中接触面积变化引起的刚度变化。

与线弹性模型类似，Hertz-Mindlin 模型也由两个弹簧、两个缓冲器和一个滑块组成。然而有两处主要区别。第一，Hertz-Mindlin 模型中的法向与剪切刚度是接触重叠距离的函数。第二，Hertz-Mindlin 模型中的法向接触力通过累积重叠距离计算，而线弹性模型使用累积或增量重叠距离。为更新接触力，Hertz-Mindlin 模型遵循

$$
\begin{aligned}
    F_n &= k_n \delta_n 
      - \eta_n\sqrt{\bar{m}k_n}\dot{\delta}_n \\ 
    F_s &= \min(F_s^0 + k_s\Delta\delta_s 
    - \eta_s\sqrt{\bar{m}k_s}\dot{\delta}_s, \mu_c F_n)
\end{aligned}
$$

其中 $\delta_n$ 是累积重叠距离，而 $k_n$ 与 $k_s$ 计算为 [@Renzo_Maio_2005]：

$$
\begin{aligned}
  k_n &= \frac{4}{3}\bar{E}\sqrt{\bar{R}\delta_n} \\
  k_s &= 8\bar{G}\sqrt{\bar{R}\delta_n} 
\end{aligned}
$$

其中

$$
\begin{aligned}
 \frac{1}{\bar{E}} &= \frac{(1-\nu_i^2)}{E_i} 
   + \frac{(1-\nu_j^2)}{E_j} \\
 \frac{1}{\bar{G}} &= \frac{2(2-\nu_i)(1+\nu_i)}{E_i} 
   + \frac{2(2-\nu_j)(1+\nu_j)}{E_j} 
\end{aligned}
$$

其中 $\bar{E}$ 与 $\bar{G}$ 是接触颗粒的有效杨氏模量与剪切模量；$E_i$ 是第 $i$ 个颗粒的杨氏模量，$\nu_i$ 是其泊松比。

### 线性平行黏结模型

线性平行黏结模型描述两个黏结颗粒的接触行为，如下图所示。

![bpm_rheological_model](/img/bpm-rheological-model.png "Sketch of bonded particles and rheological components of the bond behavior.")

在线性平行黏结模型中，两个球体之间的黏结被假定为有限半径与厚度的圆柱体。黏结中的每一点受两个线弹性弹簧作用，分别提供法向与剪切抗力。总的黏结力与力矩是黏结横截面上法向与剪切应力的积分，可计算为 [@Potyondy_Cundall_2004]

$$
\begin{aligned}
  \Delta F_n^b &= k_n^b A \Delta \delta_n \\  
  \Delta F_s^b &= k_s^b A \Delta \delta_s \\
  \Delta M_n^b &= k_s^b J \Delta \theta_n \\
  \Delta M_s^b &= k_n^b I \Delta \theta_s
\end{aligned}
$$

其中 $F_n^b$、$F_s^b$、$M_n^b$ 与 $M_s^b$ 分别为黏结法向力、剪切力、扭转力矩与弯曲力矩；$\delta_n$、$\delta_s$、$\theta_n$ 与 $\theta_s$ 分别为两个黏结球体之间的相对法向位移、剪切位移、扭转转角与弯曲转角；$A$、$I$ 与 $J$ 分别为黏结（即半径为 $R^b$ 的圆截面）的面积、惯性矩与极惯性矩；$\Delta$ 表示每个变量在每个时间步的增量。应当指出，虽然当前公式未包含阻尼，但类似线弹性模型中的阻尼项可以很直接地引入。

黏结球模型也能够模拟颗粒破碎行为。作为一个常见的黏结破坏准则示例，可以假定当黏结处的最大法向或剪切应力超过相应的法向或剪切强度时，黏结即发生破坏。在线性平行黏结模型中，法向力与弯曲力矩都贡献法向应力，而剪切力与扭转力矩都贡献剪切应力。据此，黏结破坏准则可写为

$$
\begin{aligned}
  \sigma_{\max}^b &= \frac{F_n^b}{A}+\frac{M_s^bR^b}{I} 
    < \sigma_{Y,n}^b \\
  \tau_{\max}^b &= \frac{F_s^b}{A}+\frac{M_n^bR^b}{J} 
    < \sigma_{Y,s}^b  
\end{aligned}
$$

其中 $\sigma_{Y,n}^b$ 与 $\sigma_{Y,s}^b$ 分别为法向与剪切强度。

## 模型标定

由于离散元模型中的大多数接触参数难以甚至无法通过物理试验直接测得，通常需要进行标定过程，以获得特定关注材料的接触参数。关于离散元模型接触参数标定流程已有一些研究 [@Plassiard_etal_2009] [@Chehreghani_etal_2017] [@Coetzee_2017]。通常，标定过程通过对每个接触参数进行参数化研究来完成，并选取能使离散元模拟复现实验室试验基准矩阵的接触参数值。用于离散元参数标定的常用实验室试验包括压缩试验、直剪与环剪试验，以及休止角试验。这些试验的描述可参见 Schulze（2008）[@Schulze_2008]、Coetzee（2017）[@Coetzee_2017]。

模型标定存在一些挑战与问题。首先，要通过标定获得合理且真实的接触参数，离散元模型中的设置与流程必须在最大程度上与实验室试验相似。然而，为了使离散元模拟能够在可承受的计算资源内完成，离散元模型中可能对颗粒尺寸、形状或加载速度做出调整或容差。因此，标定得到的接触参数可能在一定程度上偏离其实际值。此外，与实际复杂的接触行为相比，接触特征与接触模型通常相当简单且概念化。由于采用概念化的接触特征与接触模型，接触参数的物理意义可能丧失。最后，正如 [@Coetzee_2017] 所指出的，接触参数的解可能并不唯一，因为所有接触参数都可能以复杂且高度非线性的方式影响离散元模拟的结果。不能保证为某一试验标定得到的材料接触参数适用于另一试验。因此，有必要用一个试验进行标定，并通过另一个试验验证标定结果。

## 参考文献
