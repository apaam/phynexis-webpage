---
title: "Poly-super-ellipsoid"
sidebar_label: "Particle models"
---

## Formulation

The surface of a super-ellipsoid can be expressed as [@Zhao_Zhao_2019]

$$
\begin{aligned}
  f(x, y, z) = \left( \left| \frac{x}{r_{x}} \right|^{\frac{2}{\epsilon_{1}}} 
    + \left| \frac{y}{r_{y}} \right|^{\frac{2}{\epsilon_{1}}} \right)^{\frac{\epsilon_{1}}{\epsilon_{2}}}
    + \left| \frac{z}{r_{z}} \right|^{\frac{2}{\epsilon_{2}}} - 1 = 0
  \tag{1}
\end{aligned}
$$

where $r_{x}$, $r_{y}$ and $r_{z}$ are the semi-principal axis lengths of the super-ellipsoid along the $x$, $y$ and $z$ directions, respectively; $\epsilon_{1}$ and $\epsilon_{2}$ are two shape parameters characterizing the sphericity or blockness of the super-ellipsoid. When the parameters $\epsilon_{1}$ and $\epsilon_{2}$ lie in the interval (0, 2), the super-ellipsoid is convex; otherwise it is non-convex. For a poly-super-ellipsoid, the semi-axis length parameter $r_{x}$ takes $r_{x^-}$ in the negative X-axis quadrant and $r_{x^+}$ in the positive X-axis quadrant; the same applies to $r_{y}$ and $r_{z}$.

## Support mapping

Referring to the coordinate transformation between the Cartesian and spherical coordinate systems, the spherical coordinate parameterization of the super-ellipsoid can be expressed as (note: taking the first quadrant as an example, with signs omitted)

$$
\begin{aligned}
  x &= r_x (\sin\theta)^{\epsilon_2} (\cos\varphi)^{\epsilon_1} \\
  y &= r_y (\sin\theta)^{\epsilon_2} (\sin\varphi)^{\epsilon_1} \\
  z &= r_z (\cos\theta)^{\epsilon_2}
\end{aligned}
$$

where $\theta$ and $\varphi$ are the polar angle and the azimuth angle, respectively. Taking the partial derivatives of $x$, $y$ and $z$ with respect to $\theta$ and $\varphi$, respectively, yields the direction vectors of the super-ellipsoid surface as

$$
\begin{aligned}
  x_\theta &= \epsilon_2 r_x (\sin\theta)^{\epsilon_2-1} (\cos\theta) 
    (\cos\varphi)^{\epsilon_1} \\
  y_\theta &= \epsilon_2 r_y (\sin\theta)^{\epsilon_2-1} (\cos\theta)
    (\sin\varphi)^{\epsilon_1} \\
  z_\theta &= \epsilon_2 r_z (\cos\theta)^{\epsilon_2-1} (-\sin\theta)
\end{aligned}
$$

and

$$
\begin{aligned}
  x_\varphi &= \epsilon_1 r_x (\sin\theta)^{\epsilon_2} 
    (\cos\varphi)^{\epsilon_1-1} (-\sin\varphi) \\
  y_\varphi &= \epsilon_1 r_y (\sin\theta)^{\epsilon_2} 
    (\sin\varphi)^{\epsilon_1-1} (\cos\varphi) \\
  z_\varphi &= 0
\end{aligned}
$$

Taking the cross product of the two direction vectors and simplifying, the normal direction of the super-ellipsoid surface is obtained as (note: each component of the normal direction has been divided simultaneously by $\epsilon_1 \epsilon_2 r_x r_y r_z (\sin\theta)^{2\epsilon_2-1} (\cos\theta)^{\epsilon_2-1} (\sin\varphi)^{\epsilon_1-1} (\cos\varphi)^{\epsilon_1-1}$)

$$
\begin{aligned}
  n_x &= \frac{k}{r_x} (\sin\theta)^{2-\epsilon_2} (\cos\varphi)^{2-\epsilon_1}  \\
  n_y &= \frac{k}{r_y} (\sin\theta)^{2-\epsilon_2} (\sin\varphi)^{2-\epsilon_1}  \\
  n_z &= \frac{k}{r_z} (\cos\theta)^{2-\epsilon_2} 
\end{aligned}
$$

where $n_x$, $n_y$ and $n_z$ are the components of the normal direction along the X, Y and Z axes; $k$ is a scaling factor that makes ($n_x$, $n_y$ and $n_z$) a unit vector. Given the normal direction at a point, the spherical coordinate parameters $\theta$ and $\varphi$ of that point can be computed as

$$
\begin{aligned}
  \varphi &= \text{atan2}
    \left(
      (r_y n_y)^{\frac{1}{2-\epsilon_1}}, (r_x n_x)^{\frac{1}{2-\epsilon_1}}
    \right) \\
  \theta &= \text{atan2}
    \left(
      \left(r_x n_x / (\cos\varphi)^{2-\epsilon_1} \right)^{\frac{1}{2-\epsilon_2}}, 
        (r_z n_z)^{\frac{1}{2-\epsilon_2}}
    \right) \\
  \text{or} \quad
  \theta &= \text{atan2}
    \left(
      \left(r_y n_y / (\sin\varphi)^{2-\epsilon_1} \right)^{\frac{1}{2-\epsilon_2}}, 
        (r_z n_z)^{\frac{1}{2-\epsilon_2}}
    \right)
\end{aligned}
$$

## Signed distance field

Given a query point $P$, its projection onto the surface of the poly-super-ellipsoid is defined as

$$
\begin{aligned}
  \vec{x}_Q = (x_Q,y_Q,z_Q) = (c x_P,c y_P,c z_P)
\end{aligned}
$$

where $x$, $y$ and $z$ denote the coordinates of the point along the X, Y and Z axes; the subscripts $P$ and $Q$ denote points $P$ and $Q$; the parameter $c$ is a scaling factor such that point $Q$ lies on the poly-super-ellipsoid, i.e., satisfies Eq. $(1)$. Substituting point $Q$ into Eq. $(1)$ yields the parameter $c$ as

$$
\begin{aligned}
  c = \left( \frac{1}{f(\vec{x}_P)+1} \right)^{\frac{\epsilon_2}{2}}
\end{aligned}
$$

The signed distance field can be defined as the distance between points $P$ and $Q$, as

$$
\begin{aligned}
  \Phi(\vec{x}_P) = (c-1)||\vec{x}_P||
\end{aligned}
$$

where $||\vec{x}_P||$ is the Euclidean length of vector $\vec{x}_P$, i.e., its second-order norm.

-------

## Poly-super-quadrics

### Formulation

The surface of a super-quadric can be expressed as

$$
\begin{aligned}
  f(x, y, z) = \left| \frac{x}{r_{x}} \right|^{\frac{2}{\epsilon_x}}
    + \left| \frac{y}{r_{y}} \right|^{\frac{2}{\epsilon_y}} 
    + \left| \frac{z}{r_{z}} \right|^{\frac{2}{\epsilon_z}} - 1 = 0
  \tag{2}
\end{aligned}
$$

where $r_{x}$, $r_{y}$ and $r_{z}$ are the semi-principal axis lengths of the super-quadric along the $x$, $y$ and $z$ directions, respectively; $\epsilon_{x}$, $\epsilon_{y}$ and $\epsilon_{z}$ are three shape parameters characterizing the sphericity or blockness of the super-quadric. When the parameters $\epsilon_{x}$, $\epsilon_{y}$ and $\epsilon_{z}$ lie in the interval (0, 2), the super-quadric is convex; otherwise it is non-convex. For a poly-super-quadric, the semi-axis length parameter $r_{x}$ takes $r_{x^-}$ in the negative X-axis quadrant and $r_{x^+}$ in the positive X-axis quadrant; the shape parameter $\epsilon_{x}$ takes $\epsilon_{x^-}$ in the negative X-axis quadrant and $\epsilon_{x^+}$ in the positive X-axis quadrant; the same applies to $r_{y}$, $r_{z}$, $\epsilon_{y}$ and $\epsilon_{z}$.

### Support mapping

Referring to the coordinate transformation between the Cartesian and spherical coordinate systems, the spherical coordinate parameterization of the super-ellipsoid can be expressed as

$$
\begin{aligned}
  x &= r_x (\sin\theta)^{\epsilon_x} (\cos\varphi)^{\epsilon_x} \\
  y &= r_y (\sin\theta)^{\epsilon_y} (\sin\varphi)^{\epsilon_y} \\
  z &= r_z (\cos\theta)^{\epsilon_z}
\end{aligned}
$$

where $\theta$ and $\varphi$ are the polar angle and the azimuth angle, respectively. Taking the partial derivatives of $x$, $y$ and $z$ with respect to $\theta$ and $\varphi$, respectively, yields the direction vectors of the super-ellipsoid surface as

$$
\begin{aligned}
  x_\theta &= \epsilon_x r_x (\sin\theta)^{\epsilon_x-1} (\cos\theta) 
    (\cos\varphi)^{\epsilon_x} \\
  y_\theta &= \epsilon_y r_y (\sin\theta)^{\epsilon_y-1} (\cos\theta)
    (\sin\varphi)^{\epsilon_y} \\
  z_\theta &= \epsilon_z r_z (\cos\theta)^{\epsilon_z-1} (-\sin\theta)
\end{aligned}
$$

and

$$
\begin{aligned}
  x_\varphi &= \epsilon_x r_x (\sin\theta)^{\epsilon_x} 
    (\cos\varphi)^{\epsilon_x-1} (-\sin\varphi) \\
  y_\varphi &= \epsilon_y r_y (\sin\theta)^{\epsilon_y} 
    (\sin\varphi)^{\epsilon_y-1} (\cos\varphi) \\
  z_\varphi &= 0
\end{aligned}
$$

Taking the cross product of the two direction vectors and simplifying, the normal direction of the super-ellipsoid surface is obtained as (note: each component of the normal direction has been divided simultaneously by $\epsilon_x \epsilon_y \epsilon_z r_x r_y r_z (\sin\theta)^{\epsilon_x+\epsilon_y-1} (\cos\theta)^{\epsilon_z-1} (\sin\varphi)^{\epsilon_y-1} (\cos\varphi)^{\epsilon_x-1}$)

$$
\begin{aligned}
  n_x &= \frac{k}{\epsilon_x r_x} 
    (\sin\theta)^{2-\epsilon_x} (\cos\varphi)^{2-\epsilon_x}  \\
  n_y &= \frac{k}{\epsilon_y r_y} 
    (\sin\theta)^{2-\epsilon_y} (\sin\varphi)^{2-\epsilon_y}  \\
  n_z &= \frac{k}{\epsilon_z r_z} 
    (\cos\theta)^{2-\epsilon_z} 
\end{aligned}
$$

where $n_x$, $n_y$ and $n_z$ are the components of the normal direction along the X, Y and Z axes; $k$ is a scaling factor that makes ($n_x$, $n_y$ and $n_z$) a unit vector. Given the normal direction at a point, the Cartesian coordinates of that point can be computed as

$$
\begin{aligned}
  x &= r_x \left( \frac{\epsilon_x r_x n_x}{k} \right)^{\frac{\epsilon_x}{2-\epsilon_x}} \\
  y &= r_y \left( \frac{\epsilon_y r_y n_y}{k} \right)^{\frac{\epsilon_y}{2-\epsilon_y}} \\
  z &= r_z \left( \frac{\epsilon_z r_z n_z}{k} \right)^{\frac{\epsilon_z}{2-\epsilon_z}} \\
\end{aligned}
$$

Substituting the above expressions into Eq. $(2)$ yields the coefficient $k$, and hence the coordinates $x$, $y$ and $z$ of the point.
