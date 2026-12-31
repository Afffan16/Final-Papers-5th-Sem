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

## Edge Detection
* **Edge detection** is the process of identifying boundaries or sudden intensity changes in an image.
* It highlights object outlines and structural features.
* **Benefits:** simplifies image analysis, reduces data size, and improves object recognition accuracy.
* It's widely used in segmentation, feature extraction, and computer vision tasks.

---

## Canny Edge Detection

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

* **Diagram:** Two side-by-side plots titled "Original Image" showing a grayscale car and "Canny Edge Detection" showing the outlined edges of the car on a black background.

---

## Sobel Edge Detection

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

* **Diagram:** Two side-by-side plots titled "Original Image" and "Sobel Edge Detection" showing gradient-based edges of the car.

---

## Laplacian Edge Detection

```python
import cv2, matplotlib.pyplot as plt
img = cv2.imread('/content/car1.PNG', 0)
edges = cv2.Laplacian(img, cv2.CV_64F)
plt.imshow(img, cmap='gray'); plt.title('Original'); plt.show()
plt.imshow(edges, cmap='gray');
plt.title('Laplacian Edge'); plt.show()
```

* **Diagram:** Two plots showing the "Original Image" and the "Laplacian Edge" output with gray-level gradient transitions.

---

## Laplacian of Gaussian (LoG) Edge Detection

```python
import cv2, matplotlib.pyplot as plt

img = cv2.imread('/content/car1.PNG', 0)
blur = cv2.GaussianBlur(img, (3,3), 0)
log = cv2.Laplacian(blur, cv2.CV_64F)

plt.imshow(log, cmap='gray')
plt.title('Laplacian of Gaussian (LoG)')
plt.show()
```

* **Diagram:** Two plots showing the "Original Image" and the blurred, second-derivative "Laplacian of Gaussian (LoG)" edge-detected car.

---

## Problems
* Try out all these codes with different images and observe their outputs.