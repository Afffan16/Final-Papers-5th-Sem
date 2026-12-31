## 1. Generative Adversarial Networks (GANs) — MNIST

```
import torch
import torch.nn as nn
import torch.optim as optim
from torchvision import datasets, transforms
import matplotlib.pyplot as plt
import numpy as np

# 1. Setup device
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

# 2. Generator (EXPANDER: 100 -> 256 -> 512 -> 1024 -> 784)
class Generator(nn.Module):
    def __init__(self, latent_dim):
        super(Generator, self).__init__()
        self.fc1 = nn.Linear(latent_dim, 256)
        self.fc2 = nn.Linear(256, 512)
        self.fc3 = nn.Linear(512, 1024)
        self.fc4 = nn.Linear(1024, 28 * 28)  # MNIST images (28x28)
        self.tanh = nn.Tanh()

    def forward(self, z):
        x = torch.relu(self.fc1(z))
        x = torch.relu(self.fc2(x))
        x = torch.relu(self.fc3(x))
        x = self.fc4(x)
        return self.tanh(x).view(-1, 1, 28, 28)  # Reshape to 28x28x1

# 3. Discriminator (SHRINKER: 784 -> 1024 -> 512 -> 256 -> 1)
class Discriminator(nn.Module):
    def __init__(self):
        super(Discriminator, self).__init__()
        self.fc1 = nn.Linear(28 * 28, 1024)
        self.fc2 = nn.Linear(1024, 512)
        self.fc3 = nn.Linear(512, 256)
        self.fc4 = nn.Linear(256, 1)
        self.sigmoid = nn.Sigmoid()

    def forward(self, x):
        x = x.view(-1, 28 * 28)
        x = torch.relu(self.fc1(x))
        x = torch.relu(self.fc2(x))
        x = torch.relu(self.fc3(x))
        x = self.fc4(x)
        return self.sigmoid(x)

# 4. Initialize models
latent_dim = 100
generator = Generator(latent_dim).to(device)
discriminator = Discriminator().to(device)

# 5. Loss function and optimizers
criterion = nn.BCELoss()
optimizer_g = optim.Adam(generator.parameters(), lr=0.0002, betas=(0.5, 0.999))
optimizer_d = optim.Adam(discriminator.parameters(), lr=0.0002, betas=(0.5, 0.999))

# 6. Load MNIST data
transform = transforms.Compose([
    transforms.ToTensor(),
    transforms.Normalize([0.5], [0.5])
])
train_data = datasets.MNIST(root='./data', train=True, download=True, transform=transform)
train_loader = torch.utils.data.DataLoader(train_data, batch_size=64, shuffle=True)

# 7. Training loop
epochs = 100
for epoch in range(epochs):
    for i, (imgs, _) in enumerate(train_loader):
        # Real images
        real_imgs = imgs.to(device)
        real_labels = torch.ones(imgs.size(0), 1).to(device)

        # Fake images
        noise = torch.randn(imgs.size(0), latent_dim).to(device)
        fake_imgs = generator(noise)
        fake_labels = torch.zeros(imgs.size(0), 1).to(device)

        # Train Discriminator
        optimizer_d.zero_grad()
        real_loss = criterion(discriminator(real_imgs), real_labels)
        fake_loss = criterion(discriminator(fake_imgs.detach()), fake_labels)
        d_loss = (real_loss + fake_loss) / 2
        d_loss.backward()
        optimizer_d.step()

        # Train Generator
        optimizer_g.zero_grad()
        g_loss = criterion(discriminator(fake_imgs), real_labels)  # Want to fool the discriminator
        g_loss.backward()
        optimizer_g.step()

    print(f"Epoch [{epoch+1}/{epochs}] | D Loss: {d_loss.item():.4f} | G Loss: {g_loss.item():.4f}")

    # 8. Display generated images every 10 epochs
    if (epoch + 1) % 10 == 0:
        noise = torch.randn(64, latent_dim).to(device)
        generated_images = generator(noise).cpu().detach().numpy()
        generated_images = (generated_images + 1) / 2  # Rescale to [0, 1]

        plt.figure(figsize=(8, 8))
        for i in range(64):
            plt.subplot(8, 8, i + 1)
            plt.imshow(generated_images[i][0], cmap='gray')
            plt.axis('off')
        plt.tight_layout()
        plt.show()

```

## 2. Vision-Language Models (VLM)

### Hugging Face Login

```
from huggingface_hub import login
login()  # Paste your HF token when asked

```

### BLIP (Image Captioning)

```
from transformers import pipeline
from PIL import Image

img = Image.open("/content/bench.jpg")
vlm = pipeline("image-to-text", model="Salesforce/blip-image-captioning-base")
print(vlm(img)[0]["generated_text"])

```

### LLaVA (Large Language and Vision Assistant)

```
# !pip install -q transformers accelerate sentencepiece pillow huggingface_hub
from transformers import AutoProcessor, LlavaForConditionalGeneration
from PIL import Image
import torch

model_id = "llava-hf/llava-1.5-7b-hf"
processor = AutoProcessor.from_pretrained(model_id)
model = LlavaForConditionalGeneration.from_pretrained(
    model_id,
    torch_dtype=torch.float16,
    device_map="auto"
)

image = Image.open("/content/bench.jpg")
prompt = "USER: <image>\nDescribe this image in one sentence.\nASSISTANT:"
inputs = processor(text=prompt, images=image, return_tensors="pt").to(model.device)

with torch.inference_mode():
    output = model.generate(**inputs, max_new_tokens=80)

print(processor.decode(output[0], skip_special_tokens=True))

```

### CLIP (Contrastive Language-Image Pretraining)

```
import torch
from PIL import Image
from transformers import CLIPProcessor, CLIPModel

model = CLIPModel.from_pretrained("openai/clip-vit-base-patch32")
processor = CLIPProcessor.from_pretrained("openai/clip-vit-base-patch32")

image = Image.open("/content/bench.jpg")
texts = ["a cat", "a person", "a bench", "a dog", "a car"]

inputs = processor(text=texts, images=image, return_tensors="pt", padding=True)
outputs = model(**inputs)
similarity = outputs.logits_per_image.softmax(dim=1)
print(similarity)

probs = similarity[0]
best_index = probs.argmax().item()
best_label = texts[best_index]
print("Scores:", probs)
print("Best match:", best_label, "with probability", probs[best_index].item())

```

### PaLI (Google PaliGemma — English & French)

```
from transformers import PaliGemmaForConditionalGeneration, AutoProcessor
import torch
from PIL import Image

model = PaliGemmaForConditionalGeneration.from_pretrained("google/paligemma-3b-mix-224")
processor = AutoProcessor.from_pretrained("google/paligemma-3b-mix-224")
image = Image.open("/content/bench.jpg")

# English
prompt = "<image> caption en"
inputs = processor(text=prompt, images=image, return_tensors="pt")
output = model.generate(**inputs, max_new_tokens=50)
print(processor.decode(output[0], skip_special_tokens=True))

# French
prompt_fr = "caption fr"
inputs_fr = processor(text=prompt_fr, images=image, return_tensors="pt")
output_fr = model.generate(**inputs_fr, max_new_tokens=50)
print(processor.decode(output_fr[0], skip_special_tokens=True))

```

## 3. Natural Language Processing (NLP) — Hugging Face Pipelines

### Text Classification (Sentiment Analysis)

```
from transformers import pipeline

classifier = pipeline("sentiment-analysis")
result = classifier("I love studying NLP! It's amazing.")
print(result)

```

### Question Answering

```
from transformers import pipeline

qa = pipeline("question-answering")
context = "Natural Language Processing is a field of Artificial Intelligence that helps computers understand human language."
question = "What does NLP help computers do?"
result = qa(question=question, context=context)
print(result['answer'])

```

### Translation (English to French)

```
from transformers import pipeline

translator = pipeline("translation", model="Helsinki-NLP/opus-mt-en-fr")
result = translator("I love learning new things.", max_length=40)
print(result[0]['translation_text'])

```

### Translation (English to Urdu)

```
from transformers import pipeline

translator = pipeline("translation", model="Helsinki-NLP/opus-mt-en-ur")
result = translator("I love learning new things.", max_length=40)
print(result[0]['translation_text'])

```

### Text Summarization

```
from transformers import pipeline

summarizer = pipeline("summarization")
text = """Natural Language Processing enables computers to understand and respond to human language.
It is used in chatbots, translation, sentiment analysis, and many AI applications."""
summary = summarizer(text, max_length=40, min_length=10, do_sample=False)
print(summary[0]['summary_text'])

```

### Chatbots & Conversational AI

```
from transformers import pipeline

chatbot = pipeline("text-generation", model="microsoft/DialoGPT-small")
user_input = "Hello, how are you?"
response = chatbot(user_input, max_length=50)
print(response[0]['generated_text'])

```

## 4. YOLO v5 (Object Detection)

### Installation

```
!git clone https://github.com/ultralytics/yolov5
!pip install -r yolov5/requirements.txt

```

### Detection Code

```
import torch
import cv2
import numpy as np
from pathlib import Path

# Load the YOLOv5 model (pre-trained on COCO dataset)
model = torch.hub.load('ultralytics/yolov5', 'yolov5s')  # yolov5s, yolov5m, yolov5l, or yolov5x

def detect_objects(image_path, output_path):
    img = cv2.imread(image_path)
    if img is None:
        raise FileNotFoundError(f"Image not found at {image_path}")

    # Perform inference
    results = model(img)
    detections = results.pandas().xyxy[0]

    # Draw bounding boxes and labels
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
        cv2.rectangle(img, (x1, y1), (x2, y2), (0, 255, 0), 2)
        text = f"{label} {conf:.2f}"
        cv2.putText(img, text, (x1, y1 - 10), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (0, 255, 0), 2)

    cv2.imwrite(output_path, img)

# Example usage
image_path = '/content/jonl-min.png'
output_path = 'output.jpg'
detect_objects(image_path, output_path)
print(f"Detection completed. Results saved to {output_path}")

```

## 5. Edge Detection Filters (OpenCV)

### Canny Edge Detection

```
import cv2
import matplotlib.pyplot as plt

img = cv2.imread('/content/car1.PNG', cv2.IMREAD_GRAYSCALE)
edges = cv2.Canny(img, 100, 200)

plt.figure(figsize=(10, 5))
plt.subplot(1, 2, 1)
plt.title('Original Image')
plt.imshow(img, cmap='gray')
plt.subplot(1, 2, 2)
plt.title('Canny Edge Detection')
plt.imshow(edges, cmap='gray')
plt.show()

```

### Sobel Edge Detection

```
import cv2
import numpy as np
import matplotlib.pyplot as plt

img = cv2.imread('/content/car1.PNG', cv2.IMREAD_GRAYSCALE)
sobel_x = cv2.Sobel(img, cv2.CV_64F, 1, 0, ksize=3)  # X-direction
sobel_y = cv2.Sobel(img, cv2.CV_64F, 0, 1, ksize=3)  # Y-direction
sobel_combined = cv2.magnitude(sobel_x, sobel_y)

plt.figure(figsize=(10, 5))
plt.subplot(1, 2, 1)
plt.title("Original Image")
plt.imshow(img, cmap='gray')
plt.subplot(1, 2, 2)
plt.title("Sobel Edge Detection")
plt.imshow(sobel_combined, cmap='gray')
plt.show()

```

### Laplacian Edge Detection

```
import cv2
import matplotlib.pyplot as plt

img = cv2.imread('/content/car1.PNG', 0)
edges = cv2.Laplacian(img, cv2.CV_64F)

plt.imshow(img, cmap='gray'); plt.title('Original'); plt.show()
plt.imshow(edges, cmap='gray'); plt.title('Laplacian Edge'); plt.show()

```

### Laplacian of Gaussian (LoG)

```
import cv2
import matplotlib.pyplot as plt

img = cv2.imread('/content/car1.PNG', 0)
blur = cv2.GaussianBlur(img, (3, 3), 0)
log = cv2.Laplacian(blur, cv2.CV_64F)

plt.imshow(log, cmap='gray')
plt.title('Laplacian of Gaussian (LoG)')
plt.show()

```

## 6. Image Processing (OpenCV & PIL)

### Noise Removal — Gaussian Blur

```
import cv2
import matplotlib.pyplot as plt

img = cv2.imread('/content/cat1.PNG', cv2.IMREAD_GRAYSCALE)
gaussian = cv2.GaussianBlur(img, (5, 5), 0)

plt.imshow(img, cmap='gray'); plt.title('Original Image'); plt.show()
plt.imshow(gaussian, cmap='gray'); plt.title('Gaussian Blur'); plt.show()

```

### Noise Removal — Median Blur

```
import cv2
import matplotlib.pyplot as plt

img = cv2.imread('/content/cat1.PNG', cv2.IMREAD_GRAYSCALE)
median = cv2.medianBlur(img, 5)

plt.figure(figsize=(10, 5))
plt.subplot(1, 2, 1)
plt.imshow(img, cmap='gray'); plt.title('Original')
plt.subplot(1, 2, 2)
plt.imshow(median, cmap='gray'); plt.title('Median Filter')
plt.show()

```

### Noise Removal — Bilateral Filter

```
import cv2
import matplotlib.pyplot as plt

img = cv2.imread('/content/cat1.PNG', cv2.IMREAD_GRAYSCALE)
bilateral = cv2.bilateralFilter(img, 9, 75, 75)

plt.imshow(img, cmap='gray'); plt.title('Original Image'); plt.show()
plt.imshow(bilateral, cmap='gray'); plt.title('Bilateral Filter'); plt.show()

```

### Sharpening (Kernel)

```
import cv2
import numpy as np
import matplotlib.pyplot as plt

img = cv2.imread('/content/a2.PNG', cv2.IMREAD_GRAYSCALE)
kernel = np.array([
    [0, -1, 0],
    [-1, 5, -1],
    [0, -1, 0]
])
sharpened = cv2.filter2D(img, -1, kernel)

plt.imshow(img, cmap='gray'); plt.title('Original Image'); plt.show()
plt.imshow(sharpened, cmap='gray'); plt.title('Sharpened Image'); plt.show()

```

### Sharpening — Unsharp Mask

```
import cv2
import matplotlib.pyplot as plt

img = cv2.imread('/content/a2.PNG', cv2.IMREAD_GRAYSCALE)
blurred = cv2.GaussianBlur(img, (9, 9), 10.0)
sharpened = cv2.addWeighted(img, 1.5, blurred, -0.5, 0)

plt.imshow(img, cmap='gray'); plt.title('Original'); plt.show()
plt.imshow(sharpened, cmap='gray'); plt.title('Unsharp Masking'); plt.show()

```

### Brightening an Image (PIL)

```
from PIL import Image, ImageEnhance

image = Image.open('/content/kat1.jpeg')
enhancer = ImageEnhance.Brightness(image)

# 1.0 = original, >1.0 = brighter, <1.0 = darker
brightened_image = enhancer.enhance(1.5)  # 50% brighter
brightened_image.show()
brightened_image.save('brightened_image.jpg')

```