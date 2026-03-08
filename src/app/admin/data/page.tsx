"use client";

import { useStore } from "@/lib/store";
import { Download, Upload, AlertCircle } from "lucide-react";
import { useState, useRef } from "react";

export default function AdminDataSettings() {
    const store = useStore();
    const [importStatus, setImportStatus] = useState("");
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleExport = () => {
        const data = {
            categories: store.categories,
            tools: store.tools,
            blogPosts: store.blogPosts,
        };

        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = `toolstack-backup-${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            try {
                const content = event.target?.result as string;
                store.importData(content);
                setImportStatus("Data imported successfully!");
                setTimeout(() => setImportStatus(""), 3000);
            } catch {
                setImportStatus("Error: Invalid JSON file.");
            }
        };
        reader.readAsText(file);
    };

    return (
        <div className="space-y-8 max-w-3xl">
            <div>
                <h1 className="text-3xl font-bold tracking-tight">Data Management</h1>
                <p className="text-muted-foreground">Export your Tools and Blog data for backup, or import a previous backup.</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                <div className="p-6 bg-card border rounded-xl space-y-4">
                    <div className="flex items-center space-x-3 mb-2">
                        <div className="p-2 bg-primary/10 text-primary rounded-lg">
                            <Download className="h-5 w-5" />
                        </div>
                        <h2 className="text-xl font-bold">Export Backup</h2>
                    </div>
                    <p className="text-sm text-muted-foreground pb-4">
                        Download a JSON file containing all your configured tools, categories, and blog posts. Keep this file safe as a backup.
                    </p>
                    <button
                        onClick={handleExport}
                        className="w-full inline-flex items-center justify-center rounded-md text-sm font-medium bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2"
                    >
                        Export to JSON
                    </button>
                </div>

                <div className="p-6 bg-card border rounded-xl space-y-4">
                    <div className="flex items-center space-x-3 mb-2">
                        <div className="p-2 bg-secondary text-secondary-foreground rounded-lg">
                            <Upload className="h-5 w-5" />
                        </div>
                        <h2 className="text-xl font-bold">Import Backup</h2>
                    </div>
                    <p className="text-sm text-muted-foreground pb-4">
                        Upload a previously exported JSON backup file. This will overwrite and merge your existing configured data.
                    </p>

                    <input
                        type="file"
                        accept=".json,application/json"
                        className="hidden"
                        ref={fileInputRef}
                        onChange={handleImport}
                    />

                    <button
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full inline-flex items-center justify-center rounded-md text-sm font-medium border border-input bg-background hover:bg-accent hover:text-accent-foreground h-10 px-4 py-2"
                    >
                        Import from JSON
                    </button>

                    {importStatus && (
                        <div className={`mt-2 p-3 rounded-lg flex items-center text-sm ${importStatus.includes('Error') ? 'bg-destructive/10 text-destructive' : 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'}`}>
                            <AlertCircle className="h-4 w-4 mr-2" />
                            {importStatus}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
