### Page 1

**Loss for Real Image**
$$L_{\text{REAL}} = -\log(1 - 0.3)$$
$$= -\log(0.7)$$
$$= 0.357$$

**Loss for Fake Image:**
$$L_{\text{FAKE}} = -\log(0.7)$$
$$= 0.357$$

**Final Discriminator loss**
$$L_D = \frac{1}{2}(L_{\text{Real}} + L_{\text{Fake}})$$
$$= \frac{1}{2}(0.357 + 0.357)$$
$$= 0.357$$

---

* **Paper / Quiz importance:**
  * Diff between Gen, Disc
  * Draw Architecture
  * Whether they work together
    * One work then pause

---

### Page 2

**AI : Image Processing**

**Exam:**
* **All codes**
  * No script, last page
  * Like:
  * **Analytical:** what the numbers mean in these codes.

---

### Page 3

**AI — Thursday**

* **Programming for AI**
  * Edge Detection Filters
  * Hugging Face, papers, methodology, playing and making
  * Hybrid / ensemble

* **Canny edge Detection**
  ```python
  cv2.Canny(img, 100, 200)
  ```
  $\rightarrow$ Play around with the values

* **Exam related:**
  * Code as it is
  * What is first value and second value in `(img, 100, 200)` — stronger threshold / weaker threshold
  * What is `img`

---

### Page 4

* **Sobel Edge Detection:**
  * Merging of 2 outputs
  * Which filter is better for edge Detection:
    * Depends on your preference, dataset
    * AI world is all about experiment

* **Laplacian edge detection**

* **Laplacian of Gaussian (LoG):**
  ```python
  cv2.GaussianBlur(img, (3, 3), 0)
  ```
  * $0 = \sigma$ (sigma)

---

**Exam**
* **Analytical:**
  * Every technique's parameter
  * 1, 2–3 lines answers
  * What does numbers in each code represent.
* Write code of Canny edge / Sobel or any other
  * As it is code, straightforward.

---

### Page 5

**Hugging Face:**
* `pipeline` : wrapper convenience
  * Can do tasks from different modules

```python
from transformers import pipeline

classifier = pipeline('sentiment-analysis')
```

**Exam cls:**
1. Codes as it is of Hugging Face
   * But as it is to the last point / letter
2. **Analytical:** sampling
   * rerun

---

### Page 6

**Numerical**
* Softmax
* Training
* Determine if back propagation is needed.

**Scenario Training:**
* Class 0 : Cat
* Class 1 : Dog
* Class 2 : Rabbit

True label for the image 'Dog':
$$[0, 1, 0]$$

Network's raw output (logits):
$$\text{logits} = [\underset{\text{cat}}{2.0}, \underset{\text{Dog}}{1.0}, \underset{\text{Rabbit}}{0.1}]$$

---

**Step 1: Exponentiate the logits**
* Cat: $e^{2.0} \approx 7.39$
* Dog: $e^{1.0} \approx 2.72$
* Rabbit: $e^{0.1} \approx 1.11$

---

### Page 7

**Step 2: Sum the exponentiated values.**
$$7.39 + 2.72 + 1.11 = 11.22$$

---

**Step 3: Compute the probabilities**
* Cat: $\frac{7.39}{11.22} \approx 0.659$
* Dog: $\frac{2.72}{11.22} \approx 0.242$
* Rabbit: $\frac{1.11}{11.22} \approx 0.099$

$$[0.659, 0.242, 0.099]$$

---

**Step 4: Calculating loss**
**(Cross-Entropy Loss)**
$$\text{loss} = -\sum (\text{true label} \times \log(\text{predicted probabilities}))$$

---

### Page 8

$$\text{Cat} : 0 \times \log(0.659) = 0$$
$$\text{Dog} : 1 \times \log(0.242) = -1.418$$

$$\text{loss} = -(0 + (-1.418) + 0)$$
$$= 1.418$$

* $\rightarrow$ Value should be closer to $0$ to **NOT** need backpropagation.
* $\rightarrow$ But in above case backpropagation is required.
* $\rightarrow$ Value closer to $0$ means model is learning well. Here it is not, here we will do Backpropagation.
* $\rightarrow$ $0.00 \rightarrow$ No Backpropagation
  * -ve values $\rightarrow$ No Backpropagation
  * Only $1.\text{something} \rightarrow$ Backpropagation.
* — Use $\ln$ for calculation

---

### Page 9

**Numerical #2**
**Batch Normalization**

**(1) Input Matrix $2 \times 2$**
$$X = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$$

* Scaling $\gamma = 2$
* Shifting $\beta = 0.5$

---

**(2) Calculate mean for each feature**
$$\mu = \frac{1 + 2 + 3 + 4}{4} = \frac{10}{4} = 2.5$$

---

**(3) Calculate Variance for each feature**
$$\sigma^2 = \frac{(1 - 2.5)^2 + (2 - 2.5)^2 + (3 - 2.5)^2 + (4 - 2.5)^2}{4}$$
$$= 1.25$$

---

**(4) Normalize each element**
$$X_{\text{norm}} = \frac{X - \mu}{\sqrt{\sigma^2 + \epsilon}}$$