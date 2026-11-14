---
title: "Stress"
sidebar_label: "Stress & homogenization"
---

Based on continuum theory, the momentum conservation equation of a material can be written as (neglecting body forces and acceleration terms)

$$
\begin{align}
  \boldsymbol{\nabla} \cdot \boldsymbol{\sigma} = \boldsymbol{0}
\end{align}
$$

Adopting the Einstein summation convention, the above equation can be written as

$$
\begin{align}
  \nabla_i \sigma_{ij} =  0_j
\end{align}
$$

Using the momentum conservation equation, the following identity is obtained

$$
\begin{align}
  \nabla_i (\sigma_{ij} x_k) 
    = \nabla_i \sigma_{ij} x_k + \sigma_{ij} \nabla_i x_k
    = \nabla_i \sigma_{ij} x_k + \sigma_{ij} \delta_{ik}
    = \sigma_{jk}
\end{align}
$$

For a particle $p$, the volume integral of its internal stress can be computed as

$$
\begin{align}
  \int \sigma_{jk} ~\text{d} \Omega 
    = \int \nabla_i (\sigma_{ij} x_k) ~\text{d} \Omega
    = \int n_i (\sigma_{ij} x_k) ~\text{d} \Gamma
    = \int n_i (\sigma_{ij} x_k) ~\text{d} \Gamma
    = \int f_j x_k ~\text{d} \Gamma
    = \sum^c f_j x_k 
\end{align}
$$

where $c$ denotes all contacts of the particle, $f_j$ denotes the contact force, and $x_k$ denotes the contact position. Furthermore, using the static equilibrium condition of the particle under contact forces

$$
\begin{align}
  \sum^c f_j x_k^p = (\sum^c f_j) x_k^p = 0
\end{align}
$$

we obtain

$$
\begin{align}
  \int \sigma_{jk} ~\text{d} \Omega 
    = \sum^c f_j x_k 
    = \sum^c f_j (x_k - x_k^p)
    = \sum^c f_j b_k
\end{align}
$$

where $x_k^p$ is the particle centroid and $b_k$ is the branch vector pointing from the contact point to the particle centroid.

For a representative volume element (RVE), the average stress within its domain is obtained by integrating the internal stress over all particles inside it and then dividing by the RVE volume, expressed as

$$
\begin{align}
  \bar{\sigma}_{jk}
    = \frac{1}{V} \int \sigma_{jk} ~\text{d} \Omega 
    = \sum^c (f_j b_k^p - f_j b_k^q)
    = \sum^c f_j d_k
\end{align}
$$

where $c$ denotes all contacts within the RVE and $d_k$ denotes the relative position vector of the particle centroids.

## Strain

Assuming the deformation gradient of the element is $\boldsymbol{F}$, after deformation the relative position vector $\boldsymbol{d}$ between the centroids of particle $p$ (initial position $\boldsymbol{X}^p$) and particle $q$ (initial position $(\boldsymbol{X}^q$) can be computed as

$$
\begin{align}
  d_i = F_{ij} (X^p_j - X^q_j)
\end{align}
$$

## Constitutive tangent moduli

$$
\begin{align}
  \text{d} f_i = k_n (\text{d} F_{mn}) d_n n_n n_i + k_t (\text{d} F_{mn}) d_n t_n t_i
\end{align}
$$

$$
\begin{align}
  C_{ijkl} 
    = \frac{\partial \sigma_{ij}}{\partial F_{kl}} 
    = \sum^c k_n n_i d_j n_k d_l + k_t t_i d_j t_k d_l
\end{align}
$$

References [@Borja_Wren_1995] [@Bagi_1996] [@Wren_Borja_1997] [@Kruyt_Rothenburg_1998] [@Luding_2004]
