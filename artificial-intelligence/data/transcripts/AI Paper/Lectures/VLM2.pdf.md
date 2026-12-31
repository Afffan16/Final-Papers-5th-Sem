# Vision Language Model VLM 2
**Course Instructor:** Engr. Reema Qaiser Khan

---

## Agenda
* BLIP (Bootstrapping Language-Image Pretraining)
* LLaVA (Large Language and Vision Assistant)
* CLIP (Contrastive Language–Image Pretraining)
* PaLI (Pathways Language and Image) — Google English
* PaLI (Pathways Language and Image) — Google French
* Huggingface HF token

---

*(Slide 3 contains an image of a man sitting on a green park bench with trees and grass in the background).*

---

## BLIP (Bootstrapping Language-Image Pretraining)

```python
from transformers import pipeline
from PIL import Image

img = Image.open("/content/bench.jpg")
vlm = pipeline("image-to-text", model="salesforce/blip-image-captioning-base")

print(vlm(img)[0]["generated_text"])
```

**Output / Console Logs:**
```text
/usr/local/lib/python3.12/dist-packages/huggingface_hub/utils/_auth.py:94: UserWarning: 
The secret `HF_TOKEN` does not exist in your Colab secrets.
To authenticate with the Hugging Face Hub, create a token in your settings tab (https://huggingface.co
You will be able to reuse this secret in all of your notebooks.
Please note that authentication is recommended but still optional to access public models or dataset
warnings.warn(
config.json: 4.56k/? [00:00<00:00, 292KB/s]
/usr/local/lib/python3.12/dist-packages/transformers/models/auto/modeling_auto.py:2284: Futurewarning
warnings.warn(
pytorch_model.bin: 100% 990M/990M [00:53<00:00, 20.8MB/s]
model.safetensors: 27% 268M/990M [00:02<00:07, 101MB/s]
tokenizer_config.json: 100% 506/506 [00:00<00:00, 20.8KB/s]
vocab.txt: 232k/? [00:00<00:00, 3.55MB/s]
tokenizer.json: 711k/? [00:00<00:00, 17.2MB/s]
special_tokens_map.json: 100% 125/125 [00:00<00:00, 1.20KB/s]
preprocessor_config.json: 100% 287/287 [00:00<00:00, 20.4KB/s]
Using a slow image processor as `use_fast` is unset and a slow processor was saved with this model.
Device set to use cpu
a man sitting on a bench in a park
```

---

## LLaVA (Large Language and Vision Assistant)

```python
!pip install -q transformers accelerate sentencepiece pillow huggingface_hub

from transformers import AutoProcessor, LlavaForConditionalGeneration
from PIL import Image
import torch

# Choose model: 7B
model_id = "llava-hf/llava-1.5-7b-hf"

# Load processor & model
processor = AutoProcessor.from_pretrained(model_id)
model = LlavaForConditionalGeneration.from_pretrained(
    model_id,
    torch_dtype=torch.float16,
    device_map="auto"
)

# Load your image
image = Image.open("/content/bench.jpg")  # change path to your image

# English prompt
prompt = "USER: <image>\nDescribe this image in one sentence.\nASSISTANT:"

# Prepare inputs
inputs = processor(text=prompt, images=image, return_tensors="pt").to(model.device)

# Generate
with torch.inference_mode():
    output = model.generate(**inputs, max_new_tokens=80)

# Decode
print(processor.decode(output[0], skip_special_tokens=True))
```

---

## LLaVA (Large Language and Vision Assistant) (Cont.)

**Output / Console Logs:**
```text
`torch_dtype` is deprecated! Use `dtype` instead!
Fetching 3 files: 100% 3/3 [00:11<00:00, 3.91s/it]
model-00003-of-00003.safetensors: 100% 4.18G/4.18G [00:11<00:00, 299MB/s]
Loading checkpoint shards: 100% 3/3 [00:04<00:00, 1.34s/it]
generation_config.json: 100% 141/141 [00:00<00:00, 17.6kB/s]

USER:
Describe this image in one sentence.
ASSISTANT: A man wearing a blue shirt and jeans is sitting on a green bench.
```

---

## CLIP (Contrastive Language–Image Pretraining)

```python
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

# similarity: [1, num_texts]
probs = similarity[0]                           # get the 1D tensor
best_index = probs.argmax().item()              # index of highest probability
best_label = texts[best_index]

print("Scores:", probs)
print("Best match:", best_label, "with probability", probs[best_index].item())
```

**Output / Console Logs:**
```text
tensor([[2.7182e-04, 2.4974e-02, 9.7386e-01, 4.3550e-04, 4.5631e-04]],
       grad_fn=<SoftmaxBackward0>)
Scores: tensor([2.7182e-04, 2.4974e-02, 9.7386e-01, 4.3550e-04, 4.5631e-04],
       grad_fn=<SelectBackward0>)
Best match: a bench with probability 0.9738628268241882
```

---

## PaLI (Pathways Language and Image) — Google (English)

```python
from transformers import PaliGemmaForConditionalGeneration, AutoProcessor
import torch
from PIL import Image

model = PaliGemmaForConditionalGeneration.from_pretrained(
    "google/paligemma-3b-mix-224"
)
processor = AutoProcessor.from_pretrained("google/paligemma-3b-mix-224")

image = Image.open("/content/bench.jpg")
# Added the <image> token as recommended by the processor warning
prompt = "<image> caption en"
inputs = processor(text=prompt, images=image, return_tensors="pt")
# Changed max_length to max_new_tokens to avoid input length issues
output = model.generate(**inputs, max_new_tokens=50)
print(processor.decode(output[0], skip_special_tokens=True))
```

**Generated Caption (English):**
> `caption en`
> A man sits on a green bench in a park, his head resting on his hand. The bench is made of wood and has a metal armrest. The man is wearing a blue shirt, blue jeans, and black and white sneakers. He has

---

## PaLI (Pathways Language and Image) — Google (French)

```python
from transformers import PaliGemmaForConditionalGeneration, AutoProcessor
import torch
from PIL import Image

model = PaliGemmaForConditionalGeneration.from_pretrained(
    "google/paligemma-3b-mix-224"
)
processor = AutoProcessor.from_pretrained("google/paligemma-3b-mix-224")

image = Image.open("/content/bench.jpg")
# Added the <image> token as recommended by the processor warning
prompt = "<image> caption fr"
inputs = processor(text=prompt, images=image, return_tensors="pt")
# Changed max_length to max_new_tokens to avoid input length issues
output = model.generate(**inputs, max_new_tokens=50)
print(processor.decode(output[0], skip_special_tokens=True))
```

**Output / Console Logs:**
```text
Loading checkpoint shards: 100% 3/3 [00:00<00:00, 33.04it/s]
You are passing both `text` and `images` to `PaliGemmaProcessor`. The processor expects sp
caption fr
Un homme assis sur un banc dans un parc.
```

---

## Huggingface HF token

```python
from huggingface_hub import login
login()  # paste your HF token here when asked
```

### Steps to get a Hugging Face Token:
1. Go to: `https://huggingface.co/settings/tokens` ↗
2. Click **New Token**
3. Select **Read** access
4. Copy the token (looks like: `hf_asdf1234abcd...`)

**Token Example Box:**
`[REDACTED_HF_TOKEN]`

*(Diagram shows a smiling emoji holding its cheeks, with instructions to copy a token from the Hugging Face tokens page and paste it into the UI with the "Add token as git credential?" checkbox).*