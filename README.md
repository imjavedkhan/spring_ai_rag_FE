# Spring AI RAG Frontend

A modern, responsive React-based interface for interacting with **Spring AI** backend services. This application provides a user-friendly dashboard for Retrieval-Augmented Generation (RAG), document classification, embedding management, and AI chat.

![Spring AI Dashboard](https://img.shields.io/badge/Spring%20AI-Frontend-blue?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-3.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## 🚀 Features

- **💬 AI Chat Interface**: Real-time conversation with Large Language Models (LLMs).
- **📄 RAG (Retrieval-Augmented Generation)**: Upload documents (PDF, TXT, DOCX) to create a searchable knowledge base for the AI.
- **📁 Document Classification**: Automatically categorize documents using AI-driven classification models.
- **🧠 Embedding Management**: Manually generate and explore text embeddings.
- **📦 Content Store**: Add specific snippets or content directly to the vector database.

## 🛠️ Tech Stack

- **Framework**: [React 18](https://reactjs.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **Routing**: [React Router DOM v7](https://reactrouter.com/)

## 🚦 Getting Started

### Prerequisites

- **Node.js**: v18.0.0 or higher
- **NPM**: v9.0.0 or higher
- **Backend**: A running [Spring AI](https://spring.io/projects/spring-ai) backend service (expected at `http://localhost:8081`).

### Installation

1. **Clone the repository**:

   ```bash
   git clone <repository-url>
   cd spring_ai_rag_FE
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:5173`.

## ⚙️ Configuration

The frontend is configured to communicate with a backend service at `http://localhost:8081`.

If your backend is running on a different port or host, you will need to update the API calls in the following files:

- `src/pages/ChatWithAI.jsx`
- `src/pages/UploadDocument.jsx`
- `src/pages/DocumentClassifier.jsx`
- `src/pages/GenerateEmbedding.jsx`
- `src/pages/AddContent.jsx`

## 📂 Project Structure

```text
src/
├── components/
│   └── ui/           # Reusable UI components (Button, Card, Input, etc.)
├── pages/            # Main application pages
│   ├── AddContent.jsx
│   ├── ChatWithAI.jsx
│   ├── DocumentClassifier.jsx
│   ├── GenerateEmbedding.jsx
│   └── UploadDocument.jsx
├── App.jsx           # Main application layout and routing
├── main.jsx          # Entry point
└── index.css         # Global styles and Tailwind imports
```
