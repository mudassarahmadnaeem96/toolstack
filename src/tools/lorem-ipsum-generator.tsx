"use client";

import { useState, useEffect } from "react";
import { ToolWorkspace } from "@/components/tool-workspace";
import type { ToolInfo } from "@/lib/store";
import { Copy, Trash2, RefreshCw } from "lucide-react";

const WORDS = [
    "lorem", "ipsum", "dolor", "sit", "amet", "consectetur", "adipiscing", "elit",
    "sed", "do", "eiusmod", "tempor", "incididunt", "ut", "labore", "et", "dolore",
    "magna", "aliqua", "enim", "ad", "minim", "veniam", "quis", "nostrud", "exercitation",
    "ullamco", "laboris", "nisi", "aliquip", "ex", "ea", "commodo", "consequat", "duis",
    "aute", "irure", "reprehenderit", "in", "voluptate", "velit", "esse", "cillum", "eu",
    "fugiat", "nulla", "pariatur", "excepteur", "sint", "occaecat", "cupidatat", "non",
    "proident", "sunt", "culpa", "qui", "officia", "deserunt", "mollit", "anim", "id", "est", "laborum"
];

export default function LoremIpsumGenerator({ toolInfo }: { toolInfo: ToolInfo }) {
    const [type, setType] = useState<"paragraphs" | "sentences" | "words">("paragraphs");
    const [count, setCount] = useState(3);
    const [output, setOutput] = useState("");

    const generateLorem = () => {
        let result = "";

        const getRandomWord = () => WORDS[Math.floor(Math.random() * WORDS.length)];

        const generateSentence = (wordCount: number) => {
            let sentence = [];
            for (let i = 0; i < wordCount; i++) {
                let word = getRandomWord();
                if (i === 0) word = word.charAt(0).toUpperCase() + word.slice(1);
                sentence.push(word);
            }
            return sentence.join(" ") + ".";
        };

        const generateParagraph = (sentenceCount: number) => {
            let paragraph = [];
            for (let i = 0; i < sentenceCount; i++) {
                paragraph.push(generateSentence(Math.floor(Math.random() * 8) + 5)); // 5-12 words per sentence
            }
            return paragraph.join(" ");
        };

        const c = Math.max(1, Math.min(100, count));

        if (type === "words") {
            let w = [];
            for (let i = 0; i < c; i++) {
                let word = getRandomWord();
                if (i === 0) word = word.charAt(0).toUpperCase() + word.slice(1);
                w.push(word);
            }
            result = w.join(" ");
            if (!result.endsWith('.')) result += '.';
        } else if (type === "sentences") {
            let s = [];
            for (let i = 0; i < c; i++) {
                s.push(generateSentence(Math.floor(Math.random() * 8) + 5));
            }
            result = s.join(" ");
        } else if (type === "paragraphs") {
            let p = [];
            for (let i = 0; i < c; i++) {
                p.push(generateParagraph(Math.floor(Math.random() * 5) + 3)); // 3-7 sentences per paragraph
            }
            result = p.join("\n\n");
        }

        setOutput(result);
    };

    useEffect(() => {
        generateLorem();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [count, type]);

    return (
        <div className="space-y-6">
            <div className="p-4 bg-card border rounded-xl flex flex-col md:flex-row gap-6 items-center flex-wrap">
                <div className="flex items-center gap-4">
                    <label className="text-sm font-medium whitespace-nowrap">Generate:</label>
                    <input
                        type="number"
                        min="1"
                        max="100"
                        value={count}
                        onChange={(e) => setCount(parseInt(e.target.value) || 1)}
                        className="w-20 bg-background border px-3 py-2 rounded-md focus-visible:outline-none focus-visible:ring-2 ring-ring"
                    />
                </div>

                <div className="flex gap-2 p-1 bg-muted rounded-lg w-fit">
                    {(["paragraphs", "sentences", "words"] as const).map((t) => (
                        <button
                            key={t}
                            onClick={() => setType(t)}
                            className={`px-4 py-2 text-sm font-medium rounded-md transition-colors capitalize ${type === t ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:bg-background/50'}`}
                        >
                            {t}
                        </button>
                    ))}
                </div>

                <div className="ml-auto flex gap-2">
                    <button
                        onClick={generateLorem}
                        className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium hover:bg-primary/90 transition-colors"
                    >
                        <RefreshCw className="h-4 w-4" /> Regenerate
                    </button>
                </div>
            </div>

            <ToolWorkspace
                inputName="None"
                outputName="Generated Lorem Ipsum"
                inputText={""}
                outputText={output}
                onInputChange={() => { }}
                onOutputChange={() => { }}
                inputLanguage="text"
                outputLanguage="text"
                hideInput={true}
                actions={[]}
            />
        </div>
    );
}
