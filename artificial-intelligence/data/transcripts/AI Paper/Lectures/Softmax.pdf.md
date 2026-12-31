# Probability and Statistics: Softmax
**Course Instructor:** Engr. Reema Qaiser Khan  
**Institution:** Bahria University

---

## Agenda
* Softmax
* Softmax (Example)
* Numerical Problems

---

## Softmax

* Softmax is a mathematical function that turns numbers into probabilities.
* It takes a list of numbers (like scores from a model) and converts them into values between 0 and 1 — where the total adds up to 1.

**Where is it used?**
* In classification problems
* Especially at the output layer of a neural network (e.g., image classification, NLP)

---

## Softmax (Example)

**Softmax Training:**
* **Scenario:**
  * Class 0: Cat
  * Class 1: Dog
  * Class 2: Rabbit

* **True label for the image "Dog":**
  * `[0, 1, 0]`

* **Network's raw output (logits):**
  * $\text{logits} = [2.0, \;\; 1.0, \;\; 0.1]$
  * $\phantom{\text{logits}} = \downarrow \quad \downarrow \quad \downarrow$
  * $\phantom{\text{logits}} = \text{Cat} \quad \text{Dog} \quad \text{Rabbit}$

---

## Softmax (Example) — Solution

**Step 1: Exponentiate the logits**
* $\text{Cat}: \quad e^{2.0} \approx 7.39$
* $\text{Dog}: \quad e^{1.0} \approx 2.72$
* $\text{Rabbit}: \quad e^{0.1} \approx 1.11$

**Step 2: Sum the exponentiated values**
* $7.39 + 2.72 + 1.11 = 11.22$

---

## Softmax (Example) — Continued

**Step 3: Compute the probabilities**
* $\text{Cat}: \quad \frac{7.39}{11.22} \approx 0.659$

* $\text{Dog}: \quad \frac{2.72}{11.22} \approx 0.242$

* $\text{Rabbit}: \quad \frac{1.11}{11.22} \approx 0.099$

* **Predicted probabilities vector:** $\; [0.659, \;\; 0.242, \;\; 0.099]$

---

## Softmax (Example) — Loss Calculation

**Step 4: Calculating loss (Cross-Entropy Loss)**
$$\text{loss} = -\sum (\text{true label} \times \log(\text{predicted prob}))$$

* $\text{Cat}: \quad 0 \times \log(0.659) = 0$
* $\text{Dog}: \quad 1 \times \log(0.242) = -1.413$
* $\text{Rabbit}: \quad 0 \times \log(0.099) = 0$

$$\begin{aligned}
\text{loss} &= -(0 + (-1.413) + 0) \\
&= 1.413
\end{aligned}$$

> **Note:** Value closer to 0 means model is learning well. If not, then backpropagation.

---

## Numerical Problems

### Problem 1
* **Scenario:**
  * Class 0: Cat
  * Class 1: Dog
  * Class 2: Rabbit

* **True label for the image Cat:**
  * `[1, 0, 0]`

* **Network’s Raw Output Logits:**
  * `[1.0, 0.1, 2.0]`

---

## Numerical Problems

### Problem 2
* **Scenario:**
  * Class 0: Rat
  * Class 1: Bird
  * Class 2: Rabbit

* **True label for the image Rabbit:**
  * `[0, 0, 1]`

* **Network’s Raw Output Logits:**
  * `[1.0, 0.1, 2.0]`