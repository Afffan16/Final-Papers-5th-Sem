Here is the faithful transcription of the lecture notes from the provided pages.

---

### **Page 1**

$\rightarrow$ Random noise $\rightarrow$ numbers (set of values) — input

$\mathcal{Q}$ Initially generator runs (collect some values) pause (discriminator runs) :

$\rightarrow$ GANs are a type of ML / (DL) framework. where 2 neural networks:
* generator
* discriminator.

* **Generator** $\rightarrow$ takes random noise & creates synthetic data that resembles the real data.
* **Discriminator** $\rightarrow$ Binary classifier that evaluates whether the data is real or synthetic.

```
[ Diagram: GAN Architecture Flowchart ]

                 +-----------------+
                 |  Training Data  |
                 +--------+--------+
                          |
                          v
                   ['real' samples]
                          |
                          +-------------> +---------------+
                          |               |               | ---> [Discriminator Loss]
                          |               | Discriminator |           |
+-------------+           |        +----> |               |           |
|  Generator  |           |        |      +-------+-------+           |
+------+------+           v        |              |                   |
   ^   |          ['fake' samples] |              v                   |
   |   +-------->  (Generate) -----+       [Generator Loss] <---------+
   |                      |                       |
   |                      v                       |
   +---------------- [Back Propagation] <---------+
```

---

### **Page 2**

* $\log \rightarrow$ compute as $\ln$. (in AI).
* $\text{Generator loss} = -\log(D(G(z)))$

$\rightarrow$ **Discriminator Loss:**
$$\text{Real Image } P_{\text{real}} = 0.3$$
$$\text{Fake Image } P_{\text{fake}} = 0.7$$

**Loss for Real Image:**
$$\begin{aligned}
L_{\text{real}} &= -\log(1 - 0.3) \\
&= -\log(0.7) \quad \rightarrow (\ln) \checkmark \\
&= 0.357
\end{aligned}$$

**Loss for Fake Image:**
$$\begin{aligned}
L_{\text{fake}} &= -\log(0.7) \\
&= 0.357
\end{aligned}$$

**Final Discriminator Loss:**
$$\begin{aligned}
\text{Loss}_D &= \frac{1}{2} (L_{\text{real}} + L_{\text{fake}}) \\
&= \frac{1}{2} (0.357 + 0.357) \\
\mathbf{\text{Loss}_D} &= \mathbf{0.357}
\end{aligned}$$

Good Machine (Discriminator).

---

### **Page 3**

* **Pre-processing:** enhancement in pictures for image processing such as (blur, sharpness, brightness)
* **Hugging Face** $\Rightarrow$ Research papers. (R & D).
* **Super Resolution GAN:**
* **Image Processing:**
  * noise removal; sharpening; brightness;

$\rightarrow$ **Noise - Removal - Gaussian Blur + Alignment:**
* $\rightarrow$ OCR
* $\rightarrow$ serve & stiff
* $\rightarrow$ comp. vision
* $\cdot\ \text{sigmoids} : \text{pixels} \rightarrow \text{some}$
  $$\downarrow$$
  blur ki intensity
* $\cdot\ 0 \rightarrow$ apne hisab se blur karna (pic)

$\mathcal{Q}$. How blurring helps in

Ans.

---

$$\begin{aligned}
\text{format}: &\quad 8\text{bit} \rightarrow 8\text{bit} \\
(0-255) : &\quad 16\text{bit} \rightarrow 16\text{bit}
\end{aligned}$$

$\rightarrow (-1)$ depth of image for data format

$\text{\textcircled{A}} : \text{img}(9, 75, 75) - 15$
$$\begin{matrix}
\downarrow & \downarrow \\
\text{color} & \text{mixing}
\end{matrix}$$
$\underrightarrow{\text{sigma!}}$ more blur.

---

### **Page 4**

* **Sharpening:**
  * every pixel
  * $-1.5$ (multiply)
  * $-7 \text{ then } -0.5$
  * $-50\%$ blur.
  * $0$ no-brightness
  * $\rightarrow$ extra / add
  $$\uparrow$$
  sharpen using unsharp-mask.
  * CV2
  * PILLOW

* **Brightening an Image:**

---

### **Page 5**

$19-11-26$.

#### **EDGE DETECTION:**
* Edge detection is done for object detection (specific)
* $\rightarrow$ TB (chest XRAY $\rightarrow$ circular) / Tumour.
* $\rightarrow$ boundaries or sudden intensity changes; reduces data size.
  $$\downarrow$$
  weaker
* $\text{Lower Threshold} : \text{Pixels} \cdot \underset{\text{WT}\uparrow}{\text{Stronger}} : 200 > \text{Pixels}.$
$$\text{edges} = \text{cv2.Canny}( \quad , 100, 200)$$

* $\text{Sobel\_X} \rightarrow$ measures intensity changes horizontally (left - right) which highlights vertical edges.

$\rightarrow$ Laplacian Edge : code $\rightarrow$ Show tk.
$\rightarrow$ Main Algorithm $\rightarrow$ parameters for analytical

---

**Confusion Matrix : Training, Testing & validation**
**Reports:** SS, CT & CM, Dataset Colors,

**Comparison Table:**
| | F1 score | ROC |
| :--- | :--- | :--- |
| **Model A** | | |
| **Model B** | | |

---

### **Page 6**

#### **Natural Language Processing.** $\quad 3/12/26$.

$\rightarrow$ Large Lang. Model (LLM) (GPT) (Persona).
$\rightarrow$ Corpus : Txt .
helping func / wrapper func $\rightarrow$ `Pipeline()`,
Q/A $\rightarrow$ code (Paper).
Translation (max-length: "token").

* `do_sample`: false;
  $\rightarrow$ Greedy & Sampling (true) (own choice).
* `/DialoGPT-small` $\rightarrow$ Paper.

* `do_sample = true / false` : Greedy & Sample with example.
* code snippets (summarization; Q/A).

---

### **Page 7**

#### **Soft Max (Training)** $\quad 17/12/26$.

**Scenario:**
* $\text{Class } 0 : \text{Cat}$
* $\text{Class } 1 : \text{Dog}$
* $\text{Class } 2 : \text{Rabbit}$

True Label for the image "dog":
$$[0, 1, 0]$$

Network's raw output logits:
$$\text{logits} = [\underset{\substack{\downarrow \\ \text{Cat}}}{2.0}, \underset{\substack{\downarrow \\ \text{Dog}}}{1.0}, \underset{\substack{\downarrow \\ \text{Rabbit}}}{0.1}]$$

---

**Step : 1. Exponentiate the logits.**
$$\begin{aligned}
\text{Cat} \quad e^{2.0} &\approx 7.39 \\
\text{Dog} \quad e^{1.0} &\approx 2.72 \\
\text{Rabbit} \quad e^{0.1} &\approx 1.11
\end{aligned}$$

---

**Step : 2. Sum the exponentiated values.**
$$7.39 + 1.11 + 2.72 = 11.2$$

---

**Step : 3. Compute the probabilities.**
$$\begin{aligned}
\text{Cat} \quad \frac{7.39}{11.2} &= 0.659 \\
\text{Dog} \quad \frac{2.72}{11.2} &= 0.242 \\
\text{Rabbit} \quad \frac{1.11}{11.2} &\approx 0.099
\end{aligned}$$

$$[0.659, \ 0.242, \ 0.099]$$

---

### **Page 8**

**Step : 4 Calculating Loss (: Cross Entropy Loss)**
$$\text{Loss} = -\sum \left(\text{true label} \times \log(\text{predicted probab})\right)$$

$$\begin{aligned}
\text{Cat} &= 0 \times \log(0.659) = 0 \\
\text{Dog} &= 1 \times \log(0.242) = -1.418 \\
\text{Rabbit} &= 0 \times \log(0.099) = 0
\end{aligned}$$

$$\begin{aligned}
\text{Loss} &= -(0 + (-1.418) + 0) \\
&= 1.418
\end{aligned}$$

The value closer to $0$ means the model is learning well. Since it is not the case here we will do back propagation.

*(-ve values of loss are allowed)*

---

### **Page 9**

#### **Back Propagation.**

$$\begin{matrix}
\gamma = 2 \\
\downarrow \\
\text{scaling} \\
\\
\beta = 0.5 \\
\downarrow \\
\text{shifting} \\
\cdot\ \text{Matrices}
\end{matrix}$$

**1) Input Matrix $2 \times 2$ :**
$$X = \begin{bmatrix} 1 & 2 \\ 3 & 4 \end{bmatrix}$$

**2) Calculate Mean for each feature :**
$$\mu = \frac{1 + 2 + 3 + 4}{4} = \frac{10}{4} = 2.5$$

**3) Calculate variance for each feature :**
$$\begin{aligned}
\sigma^2 &= \frac{(1 - 2.5)^2 + (2 - 2.5)^2 + (3 - 2.5)^2 + (4 - 2.5)^2}{4} \\
\sigma^2 &= 1.25
\end{aligned}$$

**4) Normalize each element :**
$$X_{\text{norm}} = \frac{X - \mu}{\sqrt{\sigma^2 + \epsilon}} \quad \longrightarrow \quad \begin{matrix} \epsilon = 10^{-5} \\ \text{Small constant} \\ \text{(numerical stability)} \end{matrix}$$

$$\begin{aligned}
\frac{1 - 2.5}{1.118} &= -1.34 \\
\frac{2 - 2.5}{1.118} &= -0.45 \\
\frac{3 - 2.5}{1.118} &= 0.45 \\
\frac{4 - 2.5}{1.118} &= 1.34
\end{aligned}$$

$$\begin{bmatrix} -1.34 & -0.45 \\ 0.45 & 1.34 \end{bmatrix}$$

---

### **Page 10**

**5) Scaling & Shifting:**
$$\gamma = 2 \qquad \beta = 0.5$$

$$X_{\text{FINAL}} = \gamma X_{\text{norm}} + \beta$$

$$\begin{aligned}
&= 2(-1.34) + 0.5 = -2.18 \\
&= 2(-0.45) + 0.5 = -0.4 \\
&= 2(0.45) + 0.5 = 1.4 \\
&= 2(1.34) + 0.5 = 3.18
\end{aligned}$$

$$X_{\text{FINAL}} = \begin{bmatrix} -2.18 & -0.4 \\ 1.4 & 3.18 \end{bmatrix}$$