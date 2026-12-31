## Page 1

* Random noise $\rightarrow$ numbers (set of values) $\rightarrow$ input
* Q: Initially generator runs (collect some values) pause (discriminator runs):
* $\rightarrow$ GANs are a type of ML / (DL) framework where 2 neural networks $\rightarrow$ generator $\cdot$ discriminator.
* Generator $\rightarrow$ takes random noise & creates synthetic data that resembles the real data.
* Discriminator $\rightarrow$ Binary classifier that evaluates whether the data is real or synthetic.

**Diagram:**
* **Training Data** $\rightarrow$ [stack of image tensors labeled `'real' samples`] $\rightarrow$ Discriminator (feeds via vertical arrow)
* **Generator** $\rightarrow$ [stack of image tensors labeled `'fake' samples (Generate)`] $\rightarrow$ Discriminator (feeds via diagonal arrow)
* Backpropagation loop from Generator output back to Generator.
* Two loss boxes on the right: **Discriminator Loss** (connected to Discriminator) and **Generator Loss** (connected to Generator).

---

## Page 2

* $\log \rightarrow$ compute as $\ln$ (in AI).
* Generator loss $= -\log(D(G(z)))$

* Discriminator Loss:
  * Real Image: $P_{\text{real}} = 0.3$
  * Fake Image: $P_{\text{fake}} = 0.7$

* Loss for Real Image:
  $$L_{\text{real}} = -\log(1 - 0.3)$$
  $$= -\log(0.7) \quad \rightarrow (\ln)$$
  $$= 0.357$$

* Loss for Fake Image:
  $$L_{\text{fake}} = -\log(1 - 0.7)$$
  $$L_{\text{fake}} = -\log(0.3)$$
  $$= 0.357$$

* Final Discriminator Loss:
  $$\text{Loss}_D = \frac{1}{2} (L_{\text{real}} + L_{\text{fake}})$$
  $$= \frac{1}{2} (0.357 + 0.357)$$
  $$\boxed{\text{Loss}_D = 0.357}$$
  *Good Machine (Discriminator)*

---

## Page 3

* Pre-processing: enhancement in pictures for image processing such as (blur, sharpness, brightness).
* Hugging Face $\rightarrow$ Research papers (R&D).
* Super Resolution GNG:
* Image Processing:
  * noise removal; sharpening; brightness;
* Noise Removal - Gaussian Blur + Alignment $\rightarrow$ OCR $\rightarrow$ skew & stiff
  * comp. vision
  * sigmoid: pixels $\rightarrow$ cone $\downarrow$ blur ki intensity
  * $0 \rightarrow$ apne hisab se blur karna (pic)

* Q: How blurring helps in?
  * Ans.
  * format: $8\text{bit} \rightarrow 8\text{bit}$, $(0-255); 16\text{bit} \rightarrow 16\text{bit}$
  * $(-1)$ depth of image for data format
  * (A): $\text{img } (9, 75, 75) - 15 \downarrow$ color mixing $\downarrow$ more blur. ($\sigma \rightarrow$ Sigma!)

---

## Page 4

* Sharpening:
  * every pixel $\rightarrow 1.5$ (multiply)
  * $\rightarrow$ then $-0.5$ $-50\%$ blur.
  * $\rightarrow 0$ no brightness $\ll$ extra / add
  * $\uparrow$ sharpen using unsharp-mask.
  * $\text{cv}2$
  * $\text{PILLOW}$

* Brightening an Image.

---

## Page 5

*19-11-26*

### EDGE DETECTION:
* Edge detection is done for object detection (specific).
  * $\hookrightarrow$ TB (chest Xray $\rightarrow$ circular) / Tumour.
* boundaries or sudden intensity changes; reduces data size $\hookrightarrow$ weaker.
* Lower Threshold: Pixels, *Stronger*: $200 > \text{Pixels}$. (with $\text{WT}\uparrow$)
* edges = $\text{cv}2.\text{Canny}(, 100, 200)$

* Sobel $X \rightarrow$ measures intensity changes horizontally (left $\rightarrow$ right) which highlights vertical edges.
* $\rightarrow$ Laplacian Edge: code, $\rightarrow$ Show tk.
* $\rightarrow$ Main Algorithm $\rightarrow$ parameters for analytical.

* Confusion Matrix: Training, Testing & validation.
* Reports: SS, CT & CM, Dataset Colors, Comparison Table:
  * Model A: [F1 score | ROC]
  * Model B: [ | ]

---

## Page 6

*3/12/26*

### Natural Language Processing.
* Large Lang. Model (LLM) (GPT) (Persona).
* $\text{Corpus} \rightarrow \text{Txt}$.
* helping func / wrapper func $\rightarrow$ `Pipeline()`,
* Q/A $\rightarrow$ code (Paper).
* Translation (max-length: "token").
* $\ast$ `do_sample`: false;
  * $\hookrightarrow$ Greedy $\downarrow$ & Sampling, (true) (own choice).
* $\ast$ `DialoGPT = small` $\rightarrow$ Paper.
* $\rightarrow$ `do_sample = true` / false : Greedy & Sample with example.
* code snippets (summarization; Q/A).

---

## Page 7

*17/12/26*

### SoftMax (Training):

**Scenario:**
* $\text{Class } 0: \text{ Cat}$
* $\text{Class } 1: \text{ Dog}$
* $\text{Class } 2: \text{ Rabbit}$
* True Label for the image "dog": `[0, 1, 0]`
* Network's raw output logits:
  $$\text{logits} = [2.0, \quad 1.0, \quad 0.1]$$
  $$\quad\quad \downarrow \quad \downarrow \quad \downarrow$$
  $$\quad\quad \text{Cat} \quad \text{Dog} \quad \text{Rabbit}$$

* **Step : 1.** Exponentiate the logits.
  * $\text{Cat } e^{2.0} \approx 7.39$
  * $\text{Dog } e^{1.0} \approx 2.72$
  * $\text{Rabbit } e^{0.1} \approx 1.11$

* **Step : 2.** Sum the exponentiated values.
  $$7.39 + 1.11 + 2.72 = 11.2$$

* **Step : 3.** Compute the probabilities.
  * $\text{Cat } \frac{7.39}{11.2} = 0.659$
  * $\text{Dog } \frac{2.72}{11.2} = 0.242$
  * $\text{Rabbit } \frac{1.11}{11.2} \approx 0.099$
  * $\mathbf{[0.659, \quad 0.242, \quad 0.099]}$

---

## Page 8

* **Step : 4.** Calculating Loss (Cross Entropy loss)
  $$\text{loss} = -\sum (\text{true label} \times \log(\text{predicted probab}))$$
  * $\text{Cat } = 0 \times \log(0.659) = 0$
  * $\text{Dog } = 1 \times \log(0.242) = -1.418$
  * $\text{Rabbit } = 0 \times \log(0.099) = 0$

  $$\text{Loss} = -(0 + (-1.418) + 0)$$
  $$= 1.418$$

* The value closer to $0$ means the model is learning well. Here it is not the case here we will do back propagation.
* *(-ve values of loss are allowed)*

---

## Page 9

### Back Propagation.
* $\gamma = 2$ ($\downarrow$ scaling)
* $\beta = 0.5$ ($\downarrow$ shifting)
* Matrices

1) Input Matrix $2 \times 2$:
   $$X = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$$

2) Calculate Mean for each feature:
   $$\mu = \frac{1 + 2 + 3 + 4}{4} = \frac{10}{4} = 2.5$$

3) Calculate variance for each feature:
   $$\sigma^2 = \frac{(1 - 2.5)^2 + (2 - 2.5)^2 + (3 - 2.5)^2 + (4 - 2.5)^2}{4}$$
   $$\sigma^2 = 1.25$$

4) Normalize each element:
   $$X_{\text{norm}} = \frac{X - \mu}{\sqrt{\sigma^2 + \epsilon}} \longrightarrow \epsilon = 10^{-5} \text{ (Small constant for numerical stability)}$$

   * $\frac{1 - 2.5}{1.118} = -1.34$
   * $\frac{2 - 2.5}{1.118} = -0.45$
   * $\frac{3 - 2.5}{1.118} = 0.45$
   * $\frac{4 - 2.5}{1.118} = 1.34$

   $$X_{\text{norm}} = \begin{bmatrix} -1.34 & -0.45 \\ 0.45 & 1.34 \end{bmatrix}$$

---

## Page 10

5) Scaling & Shifting:
   $$\gamma = 2, \quad \beta = 0.5$$
   $$X_{\text{FINAL}} = \gamma X_{\text{norm}} + \beta$$

   * $= 2(-1.34) + 0.5 = -2.18$
   * $= 2(-0.45) + 0.5 = -0.4$
   * $= 2(0.45) + 0.5 = 1.4$
   * $= 2(1.34) + 0.5 = 3.18$

$$X_{\text{FINAL}} = \begin{bmatrix} -2.18 & -0.4 \\ 1.4 & 3.18 \end{bmatrix}$$