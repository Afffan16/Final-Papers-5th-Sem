# Probability and Statistics

**Batch Normalization**

**COURSE INSTRUCTOR: ENGR. REEMA QAISER KHAN**

---

## AGENDA

* Batch Normalization
* Batch Normalization (Example)
* Numerical Problems

---

## BATCH NORMALIZATION

**Batch Normalization** is a technique that helps **neural networks learn faster and more reliably** by **normalizing** the inputs to each layer.

Imagine each layer of your neural network is a student.  
Sometimes the inputs it gets are too high or too low — confusing it.  
**Batch Normalization** adjusts those inputs to keep them in a nice range, so the student (layer) learns better.

---

## BATCH NORMALIZATION (EXAMPLE)

*Batch Normalization:*

1. Input Matrix $2 \times 2$
$$X = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$$

2. Calculate mean for each feature
$$\mu = \frac{1 + 2 + 3 + 4}{4} = \frac{10}{4} = 2.5$$

3. Calculate variance for each feature
$$\sigma^2 = \frac{(1 - 2.5)^2 + (2 - 2.5)^2 + (3 - 2.5)^2 + (4 - 2.5)^2}{4}$$
$$\sigma^2 = 1.25$$

---

## BATCH NORMALIZATION (EXAMPLE)

Normalize each element
$$X_{\text{norm}} = \frac{X - \mu}{\sqrt{\sigma^2 + \epsilon}} \longrightarrow \epsilon = 10^{-5}$$
$$\text{Small constant (numerical stability)}$$

---

## BATCH NORMALIZATION (EXAMPLE)

$$X_{\text{norm}} = \frac{X - 2.5}{\sqrt{1.25 + 10^{-5}}} \approx \frac{X - 2.5}{1.118}$$

$$\frac{1 - 2.5}{1.118} \approx -1.34 \quad \quad \frac{2 - 2.5}{1.118} \approx -0.45$$

$$\frac{3 - 2.5}{1.118} \approx 0.45 \quad \quad \frac{4 - 2.5}{1.118} \approx 1.34$$

$$X_{\text{norm}} = \begin{bmatrix} -1.34 & -0.45 \\ 0.45 & 1.34 \end{bmatrix}$$

---

## BATCH NORMALIZATION (EXAMPLE)

5. Scaling $\gamma = 2 \quad \text{shifting } \beta = 0.5$

$$X_{\text{final}} = \gamma X_{\text{norm}} + \beta$$

* $= 2 \times (-1.34) + 0.5 = -2.18$
* $= 2 \times (-0.45) + 0.5 = -0.4$
* $= 2 \times (1.34) + 0.5 = 1.40$
* $= 2 \times (0.45) + 0.5 = 3.18$

$$X_{\text{final}} = \begin{bmatrix} -2.18 & -0.40 \\ 1.40 & 3.18 \end{bmatrix}$$

---

## NUMERICAL PROBLEMS

*Batch Normalization*
$$X = \begin{bmatrix} 3 & 5 \\ 4 & 6 \end{bmatrix}$$
$$\gamma = 2 \quad , \quad \beta = 0.5$$