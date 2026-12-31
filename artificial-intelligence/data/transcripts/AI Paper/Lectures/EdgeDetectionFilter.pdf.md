# Programming for Artificial Intelligence
## Edge Detection Filters

**Course Instructor:** Engr. Reema Qaiser Khan

---

## Agenda

* Edge Detection
* Canny Edge Detection
* Laplacian Edge Detection
* Laplacian of Gaussian (LoG) Edge Detection
* Problems

---

## Edge Detection Overview

**Edge detection** is the process of identifying boundaries or sudden intensity changes in an image.  
It highlights object outlines and structural features.  

* **Benefits:** simplifies image analysis, reduces data size, and improves object recognition accuracy.  
* It’s widely used in segmentation, feature extraction, and computer vision tasks.

---

## Canny Edge Detection

### Python Implementation

```python
import cv2
import matplotlib.pyplot as plt

# Read image in grayscale
img = cv2.imread('/content/car1.PNG', cv2.IMREAD_GRAYSCALE)

# Apply Canny Edge Detection
edges = cv2.Canny(img, 100, 200)

# Display
plt.figure(figsize=(10,5))
plt.subplot(1,2,1)
plt.title('Original Image')
plt.imshow(img, cmap='gray')

plt.subplot(1,2,2)
plt.title('Canny Edge Detection')
plt.imshow(edges, cmap='gray')
plt.show()
```

> **Output Description:** Two side-by-side plots: 
> 1. **Original Image**: Grayscale image of a car on a white background.
> 2. **Canny Edge Detection**: Sharp, thin binary white edge outlines of the car against a solid black background.

---

## Sobel Edge Detection

### Python Implementation

```python
import cv2
import numpy as np
import matplotlib.pyplot as plt

# Read the image in grayscale
img = cv2.imread('/content/car1.PNG', cv2.IMREAD_GRAYSCALE)

# Apply Sobel operator
sobel_x = cv2.Sobel(img, cv2.CV_64F, 1, 0, ksize=3) # X-direction
sobel_y = cv2.Sobel(img, cv2.CV_64F, 0, 1, ksize=3) # Y-direction

# Combine both directions
sobel_combined = cv2.magnitude(sobel_x, sobel_y)

# Display
plt.figure(figsize=(10,5))
plt.subplot(1,2,1)
plt.title("Original Image")
plt.imshow(img, cmap='gray')

plt.subplot(1,2,2)
plt.title("Sobel Edge Detection")
plt.imshow(sobel_combined, cmap='gray')
plt.show()
```

> **Output Description:** Two side-by-side plots: 
> 1. **Original Image**: Grayscale car image.
> 2. **Sobel Edge Detection**: Edge boundaries of the car highlighted with variable intensity gradients on a black background.

---

## Laplacian Edge Detection

### Python Implementation

```python
import cv2, matplotlib.pyplot as plt
img = cv2.imread('/content/car1.PNG', 0)
edges = cv2.Laplacian(img, cv2.CV_64F)
plt.imshow(img, cmap='gray'); plt.title('Original'); plt.show()
plt.imshow(edges, cmap='gray');
plt.title('Laplacian Edge'); plt.show()
```

> **Output Description:** Two side-by-side plots:
> 1. **Original Image**: Grayscale image of a car.
> 2. **Laplacian Edge**: Second-derivative edge response displaying fine edge details over a neutral gray background.

---

## Laplacian of Gaussain (LoG) Edge Detection

### Python Implementation

```python
import cv2, matplotlib.pyplot as plt

img = cv2.imread('/content/car1.PNG', 0)
blur = cv2.GaussianBlur(img, (3,3), 0)
log = cv2.Laplacian(blur, cv2.CV_64F)

plt.imshow(log, cmap='gray')
plt.title('Laplacian of Gaussian (LoG)')
plt.show()
```

> **Output Description:** Two side-by-side plots:
> 1. **Original Image**: Grayscale car image.
> 2. **Laplacian of Gaussian (LoG)**: Edges highlighted over a gray background, smoother and with less high-frequency noise compared to the standard Laplacian.

---

## Problems

**Try out all these codes with different images and observe their outputs.**