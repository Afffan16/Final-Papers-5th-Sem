# Natural Language Processing

**Course Instructor:** Engr. Reema Qaiser Khan

---

## What is NLP (Natural Language Processing)?

**Natural Language Processing (NLP)** is a branch of Artificial Intelligence that helps computers understand, interpret, and respond to **human language — both spoken and written.**

It allows machines to read text, hear speech, understand meaning, measure sentiment, and even generate human-like language.

---

## Real-World Applications of NLP

| Application | Description | Example |
| :--- | :--- | :--- |
| 💬 **Chatbots & Virtual Assistants** | Systems that can converse with humans naturally. | ChatGPT, Siri, Alexa, Google Assistant. |
| 🌐 **Language Translation** | Converts text or speech from one language to another. | Google Translate, Microsoft Translator. |
| 😊 **Sentiment Analysis** | Detects emotions or opinions in text (positive, negative, neutral). | Analyzing tweets about a product or movie reviews. |
| 📧 **Email Filtering** | Classifies emails as spam or important. | Gmail’s spam detection system. |
| 📰 **Text Summarization** | Automatically shortens long texts while keeping meaning. | News or research summary tools. |
| 🔍 **Search Engines** | Understand user queries and match relevant results. | Google Search understanding *“nearby restaurants open now.”* |
| ➕ **Healthcare Applications** | Analyzes clinical notes and medical reports. | Detecting diseases from doctor notes. |

---

## NLP Terminologies

- A **token** is a single word, number, or symbol in a sentence.  
  👉 **Example:** `"I love AI"` $\rightarrow$ Tokens: `["I", "love", "AI"]`

- The process of **splitting text into tokens** (words or sentences).  
  👉 **Example:** `"AI is amazing!"` $\rightarrow$ `["AI", "is", "amazing", "!"]`

- **Stopwords**  
  Common words that are usually removed because they don't add much meaning.  
  👉 **Examples:** *the, is, and, in, on, at*

- **POS Tagging (Part of Speech)**  
  Finding the **grammatical role** of each word — noun, verb, adjective, etc.  
  👉 **Example:** `"NLP is fun"` $\rightarrow$ `NLP (noun)`, `is (verb)`, `fun (adjective)`

- **Bag of Words (BoW)**  
  Representing text as word counts, ignoring grammar.  
  👉 **Example:** `"I love AI"` $\rightarrow$ `{I:1, love:1, AI:1}`

---

## What is Hugging Face?

- **Hugging Face** is a company and open-source platform that provides **powerful NLP tools and pre-trained AI models.**  
  It makes it **easy for anyone to use advanced deep learning models** (like BERT, GPT, T5, RoBERTa) for tasks such as:
  - Text classification (e.g., sentiment analysis)
  - Question answering
  - Translation
  - Text summarization
  - Chatbots and conversational AI

---

### 🤖 Transformers Library (by Hugging Face)

The **Transformers library** gives you access to **pre-trained AI models** for many **NLP tasks** — like translation, summarization, question answering, and sentiment analysis — **in just a few lines of code.**

It’s one of the easiest ways to use **state-of-the-art models** such as **BERT, GPT, T5, and RoBERTa.**

---

### ⚙️ What is a `pipeline()`?

The `pipeline()` is a **shortcut function** that lets you perform a complete NLP task without worrying about model setup or tokenization.

Think of it as a **ready-made tool** for a specific job:

> 🧠 *“You tell it the task — it does all the heavy work for you.”*

---

## Text Classification (Sentiment Analysis)

**What it does:**  
Classifies text into categories — for example, whether a review is *positive or negative*.

```python
from transformers import pipeline

classifier = pipeline("sentiment-analysis")
result = classifier("I love studying NLP! It's amazing.")
print(result)
```

**OUTPUT**
```python
[{'label': 'POSITIVE', 'score': 0.999}]
```

---

## Question Answering

**What it does:**  
Finds the answer to a question from a given paragraph or passage.

```python
from transformers import pipeline

qa = pipeline("question-answering")

context = "Natural Language Processing is a field of Artificial Intelligence that helps computers understand human language."
question = "What does NLP help computers do?"

result = qa(question=question, context=context)
print(result['answer'])
```

**OUTPUT**
```text
understand human language
```

---

## Translation (English to French)

**What it does:**  
Translates text from one language to another.

```python
from transformers import pipeline

translator = pipeline("translation", model="Helsinki-NLP/opus-mt-en-fr")
result = translator("I love learning new things.", max_length=40)
print(result[0]['translation_text'])
```

**OUTPUT**
```text
J'aime apprendre de nouvelles choses.
```

---

## Translation (English to Urdu)

```python
from transformers import pipeline

# Create a translation pipeline (English to Urdu)
translator = pipeline("translation", model="Helsinki-NLP/opus-mt-en-ur")

# Translate text
result = translator("I love learning new things.", max_length=40)

print(result[0]['translation_text'])
```

**OUTPUT**
```text
مجھے نئی چیزیں سیکھنا بہت پسند ہے۔
```

---

## Text Summarization

**What it does:**  
Reduces a long text into a short summary while keeping the main idea.

```python
from transformers import pipeline

summarizer = pipeline("summarization")
text = """Natural Language Processing enables computers to understand and respond to human language. It is used in chatbots, translation, sentiment analysis, and many AI applications."""
summary = summarizer(text, max_length=40, min_length=10, do_sample=False)
print(summary[0]['summary_text'])
```

**OUTPUT**
```text
NLP helps computers understand and respond to human language in many applications.
```

---

## Chatbots and Conversational AI

**What it does:**  
Generates conversational replies like a chatbot.

```python
from transformers import pipeline

chatbot = pipeline("text-generation", model="microsoft/DialoGPT-small")
user_input = "Hello, how are you?"
response = chatbot(user_input, max_length=50)
print(response[0]['generated_text'])
```

**OUTPUT**
```text
Hello, how are you? I'm great, thanks for asking!
```