"use client";

import { useState } from "react";
import { ToolWorkspace } from "@/components/tool-workspace";
import type { ToolInfo } from "@/lib/store";

export default function SlugGenerator({ toolInfo }: { toolInfo: ToolInfo }) {
    const [input, setInput] = useState("");
    const [output, setOutput] = useState("");

    const processSlug = (text: string) => {
        setInput(text);
        if (!text) {
            setOutput("");
            return;
        }

        const slug = text
            .toString()
            .normalize('NFD')                   // split an accented letter in the base letter and the accent
            .replace(/[\u0300-\u036f]/g, '')   // remove all previously split accents
            .toLowerCase()
            .trim()
            .replace(/[^a-z0-9 ]/g, '')         // remove all spaces and special characters
            .replace(/\s+/g, '-');              // replace spaces with dash

        setOutput(slug);
    };

    return (
        <div className="space-y-6">
            <ToolWorkspace
                inputName="String / Title"
                outputName="URL Slug"
                inputText={input}
                outputText={output}
                onInputChange={processSlug}
                onOutputChange={() => { }}
                inputLanguage="text"
                outputLanguage="text"
                actions={[]}
            />
        </div>
    );
}
