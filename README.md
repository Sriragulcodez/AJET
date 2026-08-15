# 🚀 AJET – A Vectorless RAG Based Intelligent Document Question Answering System

AJET is a modern **Vectorless Retrieval-Augmented Generation (RAG)** web application that enables users to upload PDF documents and ask questions in natural language. Unlike traditional RAG systems that rely on vector databases, AJET leverages **PageIndex** for vectorless retrieval and **Groq LLM** for fast, accurate, and context-aware responses with page-level citations.

> **Upload a PDF. Ask Anything. Get Accurate Answers with Source Pages.**

---

## ✨ Features

* 📄 Upload PDF documents
* 🤖 AI-powered document question answering
* ⚡ Ultra-fast responses using Groq LLM
* 📑 Page-level citations for every answer
* 🔍 Vectorless retrieval using PageIndex
* 💬 Multi-turn conversations on the same document
* 🎨 Modern React-based UI
* 🌙 Responsive dark theme
* 📱 Mobile-friendly design
* 🛡️ Robust error handling
* ⚙️ Clean and modular architecture

---

# 🏗️ Tech Stack

## Frontend

* React.js
* Vite
* JavaScript (ES6+)
* CSS3

## Backend

* Node.js
* Express.js

## AI Backend

* Python
* FastAPI

## AI & Retrieval

* PageIndex
* Groq API
* Llama 3.x (Groq-supported model)

---

# 📂 Project Structure

```text
AJET/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── backend-node/
│   ├── server.js
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── uploads/
│
├── backend-fastapi/
│   ├── main.py
│   ├── rag.py
│   ├── pageindex_service.py
│   ├── groq_service.py
│   ├── requirements.txt
│   └── .env
│
├── documents/
├── responses/
└── README.md
```

---

# 🚀 Key Features

* Upload any PDF document
* Ask unlimited questions
* Retrieve answers with page references
* Fast vectorless retrieval
* No vector database management
* Modern React user interface
* Real-time API communication
* Easy to extend and customize

---

# ⚙️ Prerequisites

Before running AJET, make sure you have:

* Node.js 18+
* npm
* Python 3.10+
* pip
* Git
* Groq API Key

---

# 📦 Installation

## 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/AJET.git
cd AJET
```

---

## 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

---

## 3. Install Node.js Backend Dependencies

```bash
cd ../backend-node
npm install
```

---

## 4. Install Python Dependencies

```bash
cd ../backend-fastapi
pip install -r requirements.txt
```

---

## 5. Configure Environment Variables

Create a `.env` file inside `backend-fastapi`.

```env
GROQ_API_KEY=YOUR_GROQ_API_KEY
```

---

# ▶️ Running the Application

### Start FastAPI

```bash
cd backend-fastapi
uvicorn main:app --reload
```

---

### Start Node.js Backend

```bash
cd backend-node
npm start
```

---

### Start React Frontend

```bash
cd frontend
npm run dev
```

---

Open your browser and visit:

```text
http://localhost:5173
```

---

# 🔄 Application Workflow

```text
User
   │
   ▼
Upload PDF
   │
   ▼
React Frontend
   │
   ▼
Node.js API
   │
   ▼
FastAPI
   │
   ▼
PageIndex
(Vectorless Retrieval)
   │
   ▼
Relevant Context
   │
   ▼
Groq LLM
   │
   ▼
Answer + Page Citation
   │
   ▼
React Frontend
```

---

# 🧪 Testing

Upload any PDF, including:

* Research papers
* Technical documentation
* Books
* User manuals
* Academic notes

Try asking:

* What is the main topic of this document?
* Summarize Chapter 3.
* Explain the conclusion.
* Which page discusses neural networks?
* List the advantages mentioned in the document.
* Is topic **X** mentioned in this PDF?

---

# 🌟 Why AJET?

Unlike conventional RAG applications, AJET focuses on **vectorless retrieval**, reducing infrastructure complexity while delivering accurate, grounded answers from uploaded documents. The combination of **React**, **Node.js**, **FastAPI**, **PageIndex**, and **Groq LLM** creates a fast, modern, and scalable document question-answering experience.

---

# 🚀 Future Enhancements

* Multiple PDF support
* User authentication
* Chat history
* OCR for scanned PDFs
* Multi-language support
* Export conversations
* Confidence score for answers
* Citation highlighting
* Document comparison

---

# 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a feature branch.
3. Commit your changes.
4. Push your branch.
5. Open a Pull Request.

---

# 📄 License

This project is licensed under the **MIT License**.

---

# 👨‍💻 Author

**Sri Ragul**

If you found AJET useful, consider giving the repository a ⭐ on GitHub. Your support helps improve the project and encourages future development.

---

## ⭐ Star this repository if you found it helpful! 🚀
