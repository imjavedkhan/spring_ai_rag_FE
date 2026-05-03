import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, BrainCircuit } from "lucide-react";
import axios from "axios";

export default function GenerateEmbedding() {
    const [text, setText] = useState("");
    const [response, setResponse] = useState("");
    const [loading, setLoading] = useState(false);

    const generate = async () => {
        setLoading(true);
        setResponse("");
        try {
            const res = await axios.post("http://localhost:8081/embedding", { text });
            setResponse(JSON.stringify(res.data, null, 2)); 
        } catch (err) {
            setResponse("❌ Error occurred while generating embedding. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="w-full shadow-lg border-slate-200/80">
            <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                    <BrainCircuit className="h-6 w-6 text-indigo-500" />
                    <h2 className="text-2xl font-bold text-slate-800">Generate Text Embedding</h2>
                </div>

                <Textarea
                    placeholder="Enter text to generate its vector embedding..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="min-h-[120px] text-base p-4 border-slate-300 focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 font-mono"
                    rows={4}
                />

                <Button
                    className="mt-4 w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 disabled:bg-indigo-300 disabled:cursor-not-allowed"
                    onClick={generate}
                    disabled={loading || !text}
                >
                    {loading ? (
                        <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Generating...
                        </>
                    ) : (
                        "Generate Embedding"
                    )}
                </Button>

                <div className="mt-6">
                    <h3 className="font-semibold text-slate-600 mb-2">Embedding Vector:</h3>
                    <div className="bg-slate-900 text-white p-4 rounded-xl min-h-[150px] max-h-72 overflow-auto">
                        <pre className="text-sm whitespace-pre-wrap">
                            {loading ? <span className="text-slate-400">Waiting for response...</span> : (response || <span className="text-slate-400">The generated embedding vector will appear here.</span>)}
                        </pre>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}