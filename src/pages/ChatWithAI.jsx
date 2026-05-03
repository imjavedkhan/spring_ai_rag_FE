import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, Sparkles } from "lucide-react";
import axios from "axios";

export default function ChatWithAI() {
  const [question, setQuestion] = useState("");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChat = async () => {
    setLoading(true);
    setResponse(""); // Clear previous response
    try {
      const res = await axios.get(`http://localhost:8081/chat?ask=${encodeURIComponent(question)}`);
      setResponse(res.data);
    } catch {
      setResponse("❌ Error occurred while fetching response. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    // Card with a softer shadow and more padding
    <Card className="w-full shadow-lg border-slate-200/80">
      <CardContent className="p-8">
        <div className="flex items-center gap-3 mb-6">
          <Sparkles className="h-6 w-6 text-sky-500" />
          <h2 className="text-2xl font-bold text-slate-800">Chat with AI</h2>
        </div>
        
        <Textarea
          placeholder="Ask something about Spring..."
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          className="min-h-[120px] text-base p-4 border-slate-300 focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
          rows={4}
        />

        <Button
          className="mt-4 w-full sm:w-auto bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 disabled:bg-sky-300 disabled:cursor-not-allowed"
          onClick={handleChat}
          disabled={loading || !question}
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Thinking...
            </>
          ) : (
            "Ask AI"
          )}
        </Button>
        
        <div className="mt-6">
          <h3 className="font-semibold text-slate-600 mb-2">Response:</h3>
          <div className="bg-slate-100 p-4 rounded-xl min-h-[150px] text-slate-700 leading-relaxed whitespace-pre-wrap">
            {loading ? <div className="text-slate-400">Waiting for response...</div> : (response || <div className="text-slate-400">AI's response will appear here.</div>)}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}