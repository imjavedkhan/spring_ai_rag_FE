import { Link, Route, Routes, useLocation } from "react-router-dom";
import ChatWithAI from "./pages/ChatWithAI";
import GenerateEmbedding from "./pages/GenerateEmbedding";
import AddContent from "./pages/AddContent";
import UploadDocument from "./pages/UploadDocument";
import DocumentClassifier from "./pages/DocumentClassifier";

export default function App() {
  const location = useLocation();

  const navLinkClasses = "px-3 py-2 rounded-md text-sm font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-900 transition-colors";
  const activeLinkClasses = "bg-slate-900 text-white";

  return (
    <main className="min-h-screen bg-slate-50 font-sans">
      <div className="container mx-auto flex flex-col items-center p-6">
        
        <h1 className="text-4xl font-extrabold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-sky-500 to-indigo-600">
          Spring AI
          
        </h1>

        🤖
        
        <nav className="flex justify-center gap-2 mb-8 p-2 bg-slate-100/80 rounded-lg backdrop-blur-sm">
          <Link to="/chat" className={`${navLinkClasses} ${location.pathname === "/chat" ? activeLinkClasses : ""}`}>💬 Chat</Link>
          <Link to="/embedding" className={`${navLinkClasses} ${location.pathname === "/embedding" ? activeLinkClasses : ""}`}>🧠 Embedding</Link>
          <Link to="/store" className={`${navLinkClasses} ${location.pathname === "/store" ? activeLinkClasses : ""}`}>📦 Store</Link>
          <Link to="/upload" className={`${navLinkClasses} ${location.pathname === "/upload" ? activeLinkClasses : ""}`}>📄 RAG</Link>
          <Link to="/classify" className={`${navLinkClasses} ${location.pathname === "/classify" ? activeLinkClasses : ""}`}>📁 Classification</Link>
        </nav>

        <div className="w-full max-w-2xl">
          <Routes>
            <Route path="/chat" element={<ChatWithAI />} />
            <Route path="/embedding" element={<GenerateEmbedding />} />
            <Route path="/store" element={<AddContent />} />
            <Route path="/upload" element={<UploadDocument />} />
            <Route path="/classify" element={<DocumentClassifier />} />
            <Route path="*" element={<ChatWithAI />} />
          </Routes>
        </div>
      </div>
    </main>
  );
}