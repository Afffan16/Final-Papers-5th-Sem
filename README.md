# Final Papers – 5th Semester

Study material for 5th-semester final exams. It currently holds one guide, **Artificial Intelligence Exam Preparation**: theory, code and worked numericals on a single page.

## Read the guide

- **Online:** <https://final-papers-5th-sem.netlify.app> (access is currently limited to members of the project's Netlify team)
- **On your own device:** download [`AI_everything.html`](AI_everything.html) and open it in a browser. There is nothing to install. The images are inside the file, so it also works offline; only the web fonts need a connection.

GitHub shows the file's source code rather than the page, so download it to read it.

## What it covers

| Group | Topic | Contents |
| --- | --- | --- |
| Generative models | GAN theory | Generator and discriminator, architecture, training steps |
| | GAN code | PyTorch GAN trained on MNIST |
| | GAN loss | Worked binary cross-entropy (BCE) loss cases |
| Numericals | Softmax | Teacher example and two slide problems |
| | Batch norm | Teacher example and slide problem |
| Vision | Noise filters | Gaussian, median and bilateral blur |
| | Sharpen, brightness | Sharpening kernel, unsharp mask, brightness |
| | Edge detection | Canny, Sobel, Laplacian, Laplacian of Gaussian |
| | YOLO | YOLOv1 architecture |
| | YOLO code | Object detection with YOLOv5 |
| Language | NLP | Sentiment analysis, question answering, translation, summarization, chatbot |
| | VLM | Vision-language models: BLIP, LLaVA, CLIP, PaLI (PaliGemma) |
| Before the exam | Practice | "Change the code" tasks and questions with hidden answers |
| | Revision | Key values and formulas in brief |

## Using the page

- Pick a topic from the side menu. On a phone, tap **Topics** to open it.
- Use **Copy** above a code block to copy the code.
- Use **Light / dark** in the bottom corner to switch theme.
- In **Practice**, try each question before opening its answer.

The code samples are for study and are not run by the page. To try them, use a Python notebook such as Google Colab, and change the image paths (for example `/content/cat1.PNG`) to your own files.

## Repository files

| File | Purpose |
| --- | --- |
| `AI_everything.html` | The complete guide, including its styles, script and images |
| `netlify.toml` | Netlify settings: publishes the repository as it is and shows the guide at the home address |

## Making changes

Edit `AI_everything.html` and open it in a browser to check the result. There is no build step. Netlify publishes changes when they reach the `main` branch.
