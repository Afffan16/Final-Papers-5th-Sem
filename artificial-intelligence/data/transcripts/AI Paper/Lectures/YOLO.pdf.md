# Deep Learning: YOLO (You Only Look Once)

**Course Instructor:** Engr. Reema Qaiser Khan  
**Institution:** Bahria University — Discovering Knowledge  

---

## Agenda
* YOLO (You Only Look Once)
* Key Features
* Architecture
* YOLO v5 Code

---

## YOLO (You Only Look Once)

* YOLO (You Only Look Once) is a deep learning model for object detection. It uses a convolutional neural network (CNN) to predict the locations and classes of objects in an image in one pass, making it fast and efficient.
* YOLO is trained end-to-end, meaning it simultaneously learns to predict both bounding boxes and the corresponding class labels for objects, using a single neural network.

---

## Key Features

* **Real-time performance:** Processes images quickly, making it suitable for real-time applications.
* **Unified architecture:** Predicts bounding boxes and class probabilities directly from the full image in one pass.
* **Single neural network:** Uses a single CNN for both object localization and classification.
* **Global context:** Considers the entire image during detection, improving contextual understanding.
* **High accuracy:** Achieves a good balance of speed and precision.
* **Multiple versions:** Improved versions (YOLOv2, v3, v4, etc.) enhance accuracy, speed, and scalability.

---

## Architecture

* **Diagram Description:** A sequential CNN architecture flowchart showing a series of 3D tensor blocks (convolutional layers and max-pooling layers) decreasing in spatial dimensions while increasing in channel depth.
  * Input layer dimensions: $448 \times 448 \times 3$
  * Intermediate layers include multiple convolution blocks (e.g., $7\times7\times64$-s-2, $3\times3\times192$, $1\times1\times128$, $3\times3\times256$, etc.) and Maxpool layers ($2\times2$-s-2).
  * Concludes with fully connected layers (Con. Layer) of size $4096$ and a final output layer tensor size of $30$.

---

## YOLO v5 Code

### Installation
```bash
# Install YOLOv5 and dependencies
!git clone https://github.com/ultralytics/yolov5
!pip install -r yolov5/requirements.txt
```

### Python Inference Script
```python
import torch
import cv2
import numpy as np
from pathlib import Path

# Load the YOLOv5 model (pre-trained on COCO dataset)
model = torch.hub.load('ultralytics/yolov5', 'yolov5s') # Choose yolov5s, yolov5m, yolov5l, or yolov5x

# Function to perform object detection
def detect_objects(image_path, output_path):
    # Load the image
    img = cv2.imread(image_path)
    if img is None:
        raise FileNotFoundError(f"Image not found at {image_path}")
        
    # Perform inference
    results = model(img)
    
    # Extract detections
    detections = results.pandas().xyxy[0] # Bounding boxes in pandas DataFrame
    
    # Draw bounding boxes and labels on the image
    for _, row in detections.iterrows():
        x1, y1, x2, y2, conf, cls, label = (
            int(row['xmin']),
            int(row['ymin']),
            int(row['xmax']),
            int(row['ymax']),
            row['confidence'],
            int(row['class']),
            row['name'],
        )
        
        # Draw the rectangle
        cv2.rectangle(img, (x1, y1), (x2, y2), (0, 255, 0), 2)
        
        # Put label and confidence
        text = f"{label} {conf:.2f}"
        cv2.putText(img, text, (x1, y1 - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 2)
        
    # Save the annotated image
    cv2.imwrite(output_path, img)

# Example usage
image_path = '/content/don1-min.png' # Path to input image
output_path = 'output.jpg' # Path to save output image

detect_objects(image_path, output_path)
print(f"Detection completed. Results saved to {output_path}")
```

### Output Example
* **Diagram Description:** An image of a tree-lined park pathway with detected objects bounded by green bounding boxes. Bounding boxes highlight cars in the distance (with labels like `car 0.32`, `car 0.40`, etc.), a pedestrian (`person 0.85`), and a handbag (`handbag 0.68`).