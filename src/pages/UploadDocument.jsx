import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, UploadCloud, MessageSquare, FileText, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import axios from "axios";

export default function UploadDocument() {
    const [file, setFile] = useState(null);
    const [uploadResponse, setUploadResponse] = useState("");
    const [query, setQuery] = useState("");
    const [queryResponse, setQueryResponse] = useState("");
    const [loadingUpload, setLoadingUpload] = useState(false);
    const [loadingQuery, setLoadingQuery] = useState(false);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setUploadResponse("");
        }
    };

    const upload = async () => {
        if (!file) return;
        setLoadingUpload(true);
        setUploadResponse("");
        const formData = new FormData();
        formData.append("file", file);
        try {
            const res = await axios.post("http://localhost:8081/api/rag/upload", formData);
            setUploadResponse(res.data);
        } catch (err) {
            setUploadResponse("❌ Error uploading the document.");
        } finally {
            setLoadingUpload(false);
        }
    };

    const queryDoc = async () => {
        setLoadingQuery(true);
        setQueryResponse("");
        try {
            const res = await axios.get(`http://localhost:8081/api/rag/ask?query=${encodeURIComponent(query)}`);
            setQueryResponse(res.data);
        } catch (err) {
            setQueryResponse("❌ Error querying the uploaded document.");
        } finally {
            setLoadingQuery(false);
        }
    };

    return (
        <div className="space-y-8">
            {/* Upload Document Section */}
            <Card className="w-full shadow-lg border-slate-200/80">
                <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <UploadCloud className="h-6 w-6 text-teal-500" />
                        <h2 className="text-2xl font-bold text-slate-800">Upload Document</h2>
                    </div>
                    
                    {/* Custom File Input Area */}
                    <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center">
                        <Input
                            id="file-upload"
                            type="file"
                            className="hidden"
                            onChange={handleFileChange}
                        />
                        {!file ? (
                            <label htmlFor="file-upload" className="cursor-pointer text-slate-500 hover:text-teal-600 transition-colors">
                                <p>Drag & drop a file here, or click to select a file</p>
                                <p className="text-xs mt-1">PDF, TXT, DOCX (Max 5MB)</p>
                            </label>
                        ) : (
                            <div className="flex items-center justify-between bg-slate-100 p-3 rounded-lg">
                                <div className="flex items-center gap-2">
                                    <FileText className="h-5 w-5 text-slate-500" />
                                    <span className="text-sm font-medium text-slate-700">{file.name}</span>
                                </div>
                                <Button onClick={() => setFile(null)} variant="ghost" size="icon" className="h-6 w-6">
                                    <X className="h-4 w-4" />
                                </Button>
                            </div>
                        )}
                    </div>

                    <Button
                        className="mt-4 w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 disabled:bg-teal-300 disabled:cursor-not-allowed"
                        onClick={upload}
                        disabled={loadingUpload || !file}
                    >
                        {loadingUpload ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Uploading...</> : "Upload Document"}
                    </Button>
                    {uploadResponse && <div className="mt-4 bg-slate-100 text-slate-700 p-4 rounded-xl">{uploadResponse}</div>}
                </CardContent>
            </Card>

            {/* Query Document Section */}
            <Card className="w-full shadow-lg border-slate-200/80">
                <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <MessageSquare className="h-6 w-6 text-sky-500" />
                        <h2 className="text-2xl font-bold text-slate-800">Query the Document</h2>
                    </div>
                    <Textarea
                        placeholder="Ask a question based on your uploaded document..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="min-h-[80px] text-base p-4 border-slate-300 focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2"
                        rows={2}
                    />
                    <Button
                        className="mt-4 w-full sm:w-auto bg-sky-600 hover:bg-sky-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 disabled:bg-sky-300 disabled:cursor-not-allowed"
                        onClick={queryDoc}
                        disabled={loadingQuery || !query.trim()}
                    >
                        {loadingQuery ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Querying...</> : "Ask"}
                    </Button>
                    <div className="mt-6">
                        <h3 className="font-semibold text-slate-600 mb-2">Answer:</h3>
                        <div className="bg-slate-100 p-4 rounded-xl min-h-[150px] text-slate-700 leading-relaxed whitespace-pre-wrap">
                            {loadingQuery ? <div className="text-slate-400">Searching for an answer in the document...</div> : (queryResponse || <div className="text-slate-400">The answer will appear here.</div>)}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}