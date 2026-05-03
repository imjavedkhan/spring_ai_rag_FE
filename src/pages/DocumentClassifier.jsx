import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, UploadCloud, FileText, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import axios from "axios";

export default function DocumentClassifier() {
    const [file, setFile] = useState(null);
    const [classificationResponse, setClassificationResponse] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files[0]) {
            setFile(e.target.files[0]);
            setClassificationResponse(null);
        }
    };

    const classifyDocument = async () => {
        if (!file) return;
        setLoading(true);
        setClassificationResponse(null);
        
        const formData = new FormData();
        formData.append("file", file);

        try {
            const res = await axios.post("http://localhost:8081/api/v1/categorize", formData);
            setClassificationResponse(res.data);
        } catch (err) {
            console.error("Classification error:", err);
            setClassificationResponse({ 
                fileName: file.name,
                fileSize: file.size,
                classifiedCategory: "Error: Failed to classify"
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="space-y-8">
            <Card className="w-full shadow-lg border-slate-200/80">
                <CardContent className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                        <UploadCloud className="h-6 w-6 text-teal-500" />
                        <h2 className="text-2xl font-bold text-slate-800">Classify Document</h2>
                    </div>

                    <div className="border-2 border-dashed border-slate-300 rounded-xl p-6 text-center">
                        <Input
                            id="file-upload-classifier"
                            type="file"
                            className="hidden"
                            onChange={handleFileChange}
                        />
                        {!file ? (
                            <label htmlFor="file-upload-classifier" className="cursor-pointer text-slate-500 hover:text-teal-600 transition-colors">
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
                        onClick={classifyDocument}
                        disabled={loading || !file}
                    >
                        {loading ? <><Loader2 className="mr-2 h-4 w-4 animate-spin" />Classifying...</> : "Classify Document"}
                    </Button>
                    
                    {classificationResponse && (
                        <div className="mt-6">
                            <h3 className="font-semibold text-slate-600 mb-2">Classification Result:</h3>
                            <div className="bg-slate-100 p-4 rounded-xl text-slate-700">
                                <p><strong>File Name:</strong> {classificationResponse.fileName}</p>
                                <p><strong>File Size:</strong> {(classificationResponse.fileSize / 1024).toFixed(2)} KB</p>
                                <p><strong>Category:</strong> {classificationResponse.classifiedCategory}</p>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
    );
}