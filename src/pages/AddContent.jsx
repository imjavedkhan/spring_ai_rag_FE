import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, PackagePlus, FileSearch } from "lucide-react";
import axios from "axios";

export default function AddContent() {
    const [text, setText] = useState("");
    const [query, setQuery] = useState("");
    const [saveResponse, setSaveResponse] = useState("");
    const [queryResponse, setQueryResponse] = useState([]);
    const [loadingSave, setLoadingSave] = useState(false);
    const [loadingQuery, setLoadingQuery] = useState(false);

    const save = async () => {
        setLoadingSave(true);
        setSaveResponse("");
        try {
            const res = await axios.post("http://localhost:8081/index", {
                text,
                metadata: { source: "self", author: "user" },
            });
            setSaveResponse(res.data);
        } catch (err) {
            setSaveResponse("❌ Error saving to the vector store.");
        } finally {
            setLoadingSave(false);
        }
    };

    const queryDb = async () => {
        setLoadingQuery(true);
        setQueryResponse([]);
        try {
            const res = await axios.get(`http://localhost:8081/search?query=${encodeURIComponent(query)}`);
            setQueryResponse(res.data);
        } catch (err) {
            setQueryResponse(["❌ Error querying the vector store."]);
        } finally {
            setLoadingQuery(false);
        }
    };

    return (
        <div className="space-y-8">
            {/* Add Content Section */}
            <Card className="w-full shadow-lg border-slate-200/80">
                <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <PackagePlus className="h-6 w-6 text-teal-500" />
                        <h2 className="text-2xl font-bold text-slate-800">Add Content to Vector Store</h2>
                    </div>
                    <Textarea
                        placeholder="Enter content to be indexed and stored..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        className="min-h-[120px] text-base p-4 border-slate-300 focus-visible:ring-2 focus-visible:ring-teal-400 focus-visible:ring-offset-2"
                        rows={4}
                    />
                    <Button
                        className="mt-4 w-full sm:w-auto bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 disabled:bg-teal-300 disabled:cursor-not-allowed"
                        onClick={save}
                        disabled={loadingSave || !text}
                    >
                        {loadingSave ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Saving...</> : "Save Content"}
                    </Button>
                    {saveResponse && <div className="mt-4 bg-slate-100 text-slate-700 p-4 rounded-xl">{saveResponse}</div>}
                </CardContent>
            </Card>

            {/* Search Section */}
            <Card className="w-full shadow-lg border-slate-200/80">
                <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <FileSearch className="h-6 w-6 text-indigo-500" />
                        <h2 className="text-2xl font-bold text-slate-800">Search Vector Store</h2>
                    </div>
                    <Textarea
                        placeholder="Ask a question to search for similar content..."
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        className="min-h-[80px] text-base p-4 border-slate-300 focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2"
                        rows={2}
                    />
                    <Button
                        className="mt-4 w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-300 disabled:bg-indigo-300 disabled:cursor-not-allowed"
                        onClick={queryDb}
                        disabled={loadingQuery || !query}
                    >
                        {loadingQuery ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Searching...</> : "Search"}
                    </Button>
                    <div className="mt-6">
                        <h3 className="font-semibold text-slate-600 mb-2">Search Results:</h3>
                        <div className="bg-slate-100 p-4 rounded-xl min-h-[150px] space-y-3">
                            {loadingQuery ? (
                                <div className="text-slate-400">Searching for relevant content...</div>
                            ) : queryResponse.length > 0 ? (
                                queryResponse.map((item, index) => (
                                    <div key={index} className="bg-white p-3 rounded-lg border border-slate-200 text-slate-700 text-sm">
                                        {item}
                                    </div>
                                ))
                            ) : (
                                <div className="text-slate-400">Results will appear here.</div>
                            )}
                        </div>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}