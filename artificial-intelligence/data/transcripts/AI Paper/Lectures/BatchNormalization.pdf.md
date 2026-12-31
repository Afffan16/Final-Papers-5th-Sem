# Probability and Statistics

**Batch Normalization**  
*Course Instructor: Engr. Reema Qaiser Khan*  
*Bahria University – Discovering Knowledge*

---

## Agenda

- Batch Normalization
- Batch Normalization (Example)
- Numerical Problems

---

## Batch Normalization

**Batch Normalization** is a technique that helps **neural networks learn faster and more reliably** by **normalizing** the inputs to each layer.

- Imagine each layer of your neural network is a student.
- Sometimes the inputs it gets are too high or too low — confusing it.
- **Batch Normalization** adjusts those inputs to keep them in a nice range, so the student (layer) learns better.

---

## Batch Normalization (Example)

### 1. Input Matrix ($2 \times 2$)
$$X = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$$

### 2. Calculate Mean for Each Feature
$$\mu = \frac{1 + 2 + 3 + 4}{4} = \frac{10}{4} = 2.5$$

### 3. Calculate Variance for Each Feature
$$\sigma^2 = \frac{(1 - 2.5)^2 + (2 - 2.5)^2 + (3 - 2.5)^2 + (4 - 2.5)^2}{4}$$
$$\sigma^2 = 1.25$$

---

### 4. Normalize Each Element
Formula:
$$X_{\text{norm}} = \frac{X - \mu}{\sqrt{\sigma^2 + \epsilon}}$$

Where $\epsilon = 10^{-5}$ is a small constant for numerical stability.

Substituting values:
$$X_{\text{norm}} = \frac{X - 2.5}{\sqrt{1.25 + 10^{-5}}} \approx \frac{X - 2.5}{1.118}$$

**Element-wise Calculations:**
- For $x_{11} = 1$:
  $$\frac{1 - 2.5}{1.118} \approx -1.34$$

- For $x_{12} = 2$:
  $$\frac{2 - 2.5}{1.118} \approx -0.45$$

- For $x_{21} = 3$:
  $$\frac{3 - 2.5}{1.118} \approx 0.45$$

- For $x_{22} = 4$:
  $$\frac{4 - 2.5}{1.118} \approx 1.34$$

**Normalized Matrix:**
$$X_{\text{norm}} = \begin{bmatrix} -1.34 & -0.45 \\ 0.45 & 1.34 \end{bmatrix}$$

---

### 5. Scaling and Shifting
Parameters:
- Scaling factor: $\gamma = 2$
- Shifting factor: $\beta = 0.5$

Formula:
$$X_{\text{final}} = \gamma X_{\text{norm}} + \beta$$

**Calculations:**
- $= 2 \times (-1.34) + 0.5 = -2.18$
- $= 2 \times (-0.45) + 0.5 = -0.4$
- $= 2 \times (1.34) + 0.5 = 1.40$ *(Note: as written in lecture notes; evaluating $2 \times 0.45 + 0.5 = 1.40$)*
- $= 2 \times (0.45) + 0.5 = 3.18$ *(Note: as written in lecture notes; evaluating $2 \times 1.34 + 0.5 = 3.18$)*

**Final Result:**
$$X_{\text{final}} = \begin{bmatrix} -2.18 & -0.40 \\ 1.40 & 3.18 \end{bmatrix}$$

---

## Numerical Problems

### Problem: Batch Normalization

Given:
$$X = \begin{bmatrix} 3 & 5 \\ 4 & 6 \end{bmatrix}$$

$$\gamma = 2, \quad \beta = 0.5$$