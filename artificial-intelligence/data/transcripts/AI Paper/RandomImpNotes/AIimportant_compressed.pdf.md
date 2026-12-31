Here is the complete transcription of the lecture notes:

---

### **Page 1**

Loss for Real Image:
$$L_{REAL} = -\log(1 - 0.3)$$
$$= -\log(0.7)$$
$$= 0.357$$

Loss for Fake Image:
$$L_{FAKE} = -\log(0.7)$$
$$= 0.357$$

Final Discriminator loss:
$$L_D = \frac{1}{2}(L_{REAL} + L_{FAKE})$$
$$= \frac{1}{2}(0.357 + 0.357)$$
$$= 0.357$$

* Paper / Quiz importance:
  - Difference b/w Gen, Disc
  - Draw Architecture
  - Whether they work together
    - One work then pause

---

### **Page 2**

AI: Image Processing

Exam:
* All codes
  - No script, last page
* Analytical (like): What the numbers mean in these codes.

---

### **Page 3**

AI — Thursday

* Programming for AI
  - Edge Detection Filters
  - (Testing face, papers, methodology, playing and making)
  - Hybrid / Ensemble

Canny edge Detection
`cv2.Canny(img, 100, 200)`
- Play around with the values

Exam related:
* code as it is
* what is first value and second value in `(img, 100, 200)`?
  - First: Stronger threshold
  - Second: Weaker threshold
* What is `img`

---

### **Page 4**

* Sobel Edge Detection
  - merging of 2 outputs

Which filter is better for edge detection?
- Depends on your preference, dataset
- AI world is all about experiment

* Laplacian edge detection

* Laplacian of Gaussian (LoG)
  `cv2.GaussianBlur(img, (3, 3), 0)`
  - $0 = \text{sigma}$

Exam:
* Analytical:
  - every technique's parameter
  - 2–3 lines answers
  - what does numbers in each code represent.
* Write code of Canny edge / Sobel or LoG as it is code, straightforward. Any other

---

### **Page 5**

Hugging Face:
`pipeline`: wrapper convenience
- can do tasks from different modules

`from transformers import pipeline`
`classifier = pipeline('sentiment-analysis')`

Exam cls:
1) Codes as it is of hugging face
   - Load as it is to the last point/lecture
2) Analytical: sampling
   - Loerun

---

### **Page 6**

Numerical

Softmax
Training
Determine if backpropagation is needed.

Scenario Training:
- Class $0$: Cat
- Class $1$: Dog
- Class $2$: Rabbit

True label for the image 'Dog':
$$[0, 1, 0]$$

Network's raw output (logits):
$$\text{logits} = [2.0, 1.0, 0.1]$$
$$\text{(Cat, Dog, Rabbit)}$$

**Step 1:** Exponentiate the logits
- Cat: $e^{2.0} \approx 7.39$
- Dog: $e^{1.0} \approx 2.72$  *(Note: transcribed from written $e^{1.6}$)*
- Rabbit: $e^{0.1} \approx 1.11$

---

### **Page 7**

**Step 2:** Sum the exponentiated values.
$$7.39 + 2.72 + 1.11 = 11.22$$

**Step 3:** Compute the probabilities
- Cat: $\frac{7.39}{11.22} \approx 0.659$
- Dog: $\frac{2.72}{11.22} \approx 0.242$
- Rabbit: $\frac{1.11}{11.22} \approx 0.099$

$$[0.659, 0.242, 0.099]$$

**Step 4:** Calculating loss
(Cross-Entropy Loss)
$$\text{loss} = -\sum (\text{true label} \times \log(\text{predicted probability}))$$

---

### **Page 8**

Cat: $0 \times \log(0.659) = 0$
Dog: $1 \times \log(0.242) = -1.418$

$$\text{loss} = -(0 + (-1.418) + 0) = 1.418$$

* Value should be closed to $0$ to **NOT** need backpropagation.
* But in above case backpropagation is required.
* Value closed to $0$ means model is learning well. Here it is not, here we will do Backpropagation.
* $0.99 \to$ No Backpropagation
  - -ve values $\to$ No Backpropagation
  - only 1 - something $\to$ Backpropagation.
* Use $\ln$ for calculation.

---

### **Page 9**

Numerical
Batch Normalization

1. Input Matrix $2 \times 2$
   $$X = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$$

   Scaling $\gamma = 2$
   Shifting $\beta = 0.5$

2. Calculate mean for each feature
   $$\mu = \frac{1 + 2 + 3 + 4}{4} = \frac{10}{4} = 2.5$$

3. Calculate Variance for each feature
   $$\sigma^2 = \frac{(1 - 2.5)^2 + (2 - 2.5)^2 + (3 - 2.5)^2 + (4 - 2.5)^2}{4}$$
   $$= 1.25$$

4. Normalize each element
   $$X_{norm} = \frac{X - \mu}{\sqrt{\sigma^2 + \epsilon}}$$