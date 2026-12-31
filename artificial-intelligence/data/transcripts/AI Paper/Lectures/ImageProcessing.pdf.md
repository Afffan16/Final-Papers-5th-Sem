## Image Processing

**COURSE INSRUCTOR: ENGR. REEMA QAISER KHAN**

---

### Agenda

* Image Enhancement
* Noise Removal
* Sharpening
* Brightness
* Noise Removal-Gaussian Blur
* Noise Removal-Median Blur
* Noise Removal-Bilateral Filter
* Sharpening
* Sharpening-Unsharp Mask
* Brightening of an Image
* Problems

---

### Image Enhancement Concepts

**Image enhancement** means improving the visual quality of an image so that important details become clearer or easier to analyze.  
In simple terms it’s about **making an image look better or more useful** for human viewing or for computer vision tasks.

**Noise removal** is the process of cleaning an image by removing unwanted random variations (noise) to make it clearer.

**Sharpening** enhances edges and fine details to make the image appear crisper and more defined.

**Brightness** of an image refers to how **light or dark** the image appears.  
It is controlled by adjusting the **intensity of pixel values** — increasing brightness makes pixels lighter, decreasing makes them darker.

---

### Noise Removal - Gaussian Blur

#### Code:
```python
import cv2
import matplotlib.pyplot as plt

# Read the image in grayscale
img = cv2.imread('/content/cat1.PNG', cv2.IMREAD_GRAYSCALE)

# Apply Gaussian Blur
gaussian = cv2.GaussianBlur(img, (5, 5), 0)

# Display
plt.imshow(img, cmap='gray')
plt.title('Original Image')
plt.show()

plt.imshow(gaussian, cmap='gray')
plt.title('Gaussian Blur')
plt.show()
```

* **Output Description:**
  * **Original Image:** Grayscale photograph of a cat against a dark background showing fine fur detail.
  * **Gaussian Blur:** The same cat image with high-frequency details and fine noise smoothed out by a $5 \times 5$ Gaussian kernel.

---

### Noise Removal - Median Blur

#### Code:
```python
import cv2
import matplotlib.pyplot as plt

# Read the image in grayscale
img = cv2.imread('/content/cat1.PNG', cv2.IMREAD_GRAYSCALE)

# Apply Median Filter
median = cv2.medianBlur(img, 5)

# Display
plt.figure(figsize=(10, 5))
plt.subplot(1, 2, 1)
plt.imshow(img, cmap='gray')
plt.title('Original')

plt.subplot(1, 2, 2)
plt.imshow(median, cmap='gray')
plt.title('Median Filter')
plt.show()
```

* **Output Description:**
  * **Original:** Unfiltered grayscale cat image.
  * **Median Filter:** Cat image processed using a median filter of aperture linear size $5$, removing impulsive/salt-and-pepper variations while preserving major structural edges.

---

### Noise Removal - Bilateral Filter

#### Code:
```python
import cv2
import matplotlib.pyplot as plt

# Read the image in grayscale
img = cv2.imread('/content/cat1.PNG', cv2.IMREAD_GRAYSCALE)

# Apply Bilateral Filter
bilateral = cv2.bilateralFilter(img, 9, 75, 75)

# Display
plt.imshow(img, cmap='gray')
plt.title('Original Image')
plt.show()

plt.imshow(bilateral, cmap='gray')
plt.title('Bilateral Filter')
plt.show()
```

* **Output Description:**
  * **Original Image:** Grayscale cat image.
  * **Bilateral Filter:** Smoothed image where flat regions are blurred but prominent edges (such as whiskers and outlines) are kept sharp.

---

### Sharpening

#### Code:
```python
import cv2
import numpy as np
import matplotlib.pyplot as plt

# Read image in grayscale
img = cv2.imread('/content/a2.PNG', cv2.IMREAD_GRAYSCALE)

# Define sharpening kernel
kernel = np.array([[ 0, -1,  0],
                   [-1,  5, -1],
                   [ 0, -1,  0]])

# Apply filter
sharpened = cv2.filter2D(img, -1, kernel)

# Display
plt.imshow(img, cmap='gray')
plt.title('Original Image')
plt.show()

plt.imshow(sharpened, cmap='gray')
plt.title('Sharpened Image')
plt.show()
```

* **Output Description:**
  * **Original:** Grayscale top-down view of an airplane.
  * **Sharpened Image:** The airplane image convolved with the $3 \times 3$ Laplacian-based sharpening kernel, enhancing edge transitions and surface contours.

---

### Sharpening - Unsharp Mask

#### Code:
```python
import cv2
import matplotlib.pyplot as plt

# Read image in grayscale
img = cv2.imread('/content/a2.PNG', cv2.IMREAD_GRAYSCALE)

# Blur the image
blurred = cv2.GaussianBlur(img, (9, 9), 10.0)

# Sharpen using unsharp mask
sharpened = cv2.addWeighted(img, 1.5, blurred, -0.5, 0)

# Display
plt.imshow(img, cmap='gray')
plt.title('Original')
plt.show()

plt.imshow(sharpened, cmap='gray')
plt.title('Unsharp Masking')
plt.show()
```

* **Formula Implemented:**
  $$\text{sharpened} = 1.5 \cdot \text{img} - 0.5 \cdot \text{blurred} + 0$$
* **Output Description:**
  * **Original:** Grayscale airplane image.
  * **Unsharp Masking:** Airplane image sharpened by subtracting a fraction of the low-frequency (Gaussian blurred) component from the original image.

---

### Brightening an image

#### Code:
```python
from PIL import Image, ImageEnhance

# Open an image file
image = Image.open('/content/kat1.jpeg') # Replace 'your_image.jpg' with your image file path

# Create an enhancer object for brightness
enhancer = ImageEnhance.Brightness(image)

# Apply brightness enhancement (1.0 = original, >1.0 = brighter, <1.0 = darker)
brightened_image = enhancer.enhance(1.5) # 1.5 makes the image 50% brighter

# Save or show the brightened image
brightened_image.show() # To display the image
brightened_image.save('brightened_image.jpg') # To save the processed image
```

* **Output Description:**
  * **Original:** Digital artwork of a futuristic pink/neon cat character with mechanical wings.
  * **Brightened:** Output image with an enhancement factor of $1.5$, visibly lighter across all color channels.

---

### Problems

Try out all these codes with different images and observe their outputs.