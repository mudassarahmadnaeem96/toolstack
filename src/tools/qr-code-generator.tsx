"use client";

import React, { useState, useEffect } from "react";
import type { ToolInfo } from "@/lib/store";
import { Download, Copy, Play, Trash2 } from "lucide-react";
import QRCode from "qrcode";
import { ToolWorkspace } from "@/components/tool-workspace";

export default function QrCodeGenerator({ toolInfo }: { toolInfo: ToolInfo }) {
    const [input, setInput] = useState("https://toolstack.com");
    const [qrCodeDataUrl, setQrCodeDataUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const generateQRCode = async () => {
        if (!input.trim()) {
            setQrCodeDataUrl(null);
            setError("Input is empty.");
            return;
        }
        try {
            const url = await QRCode.toDataURL(input, {
                width: 300,
                margin: 2,
                color: {
                    dark: '#000000',
                    light: '#ffffff'
                }
            });
            setQrCodeDataUrl(url);
            setError(null);
        } catch (err: any) {
            setError("Failed to generate QR code: data too large or invalid.");
            setQrCodeDataUrl(null);
        }
    };

    // Generate initially and whenever input changes
    useEffect(() => {
        generateQRCode();
    }, [input]);

    const handleCopy = () => {
        if (input) {
            navigator.clipboard.writeText(input);
        }
    };

    const handleDownload = () => {
        if (!qrCodeDataUrl) return;
        const link = document.createElement('a');
        link.download = `qrcode-${Date.now()}.png`;
        link.href = qrCodeDataUrl;
        link.click();
    };

    const handleClear = () => {
        setInput("");
        setQrCodeDataUrl(null);
        setError(null);
    };

    const actions = [
        {
            label: "Generate",
            icon: <Play />,
            onClick: generateQRCode,
            variant: "primary" as const
        },
        {
            label: "Copy Text",
            icon: <Copy />,
            onClick: handleCopy,
            variant: "secondary" as const
        },
        {
            label: "Download PNG",
            icon: <Download />,
            onClick: handleDownload,
            variant: "secondary" as const
        },
        {
            label: "Clear",
            icon: <Trash2 />,
            onClick: handleClear,
            variant: "destructive" as const
        }
    ];

    const inputPanel = (
        <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder="Enter the text or URL..."
            className="w-full h-full min-h-[400px] p-4 bg-transparent resize-y focus-visible:outline-none font-mono text-sm"
        />
    );

    const outputPanel = (
        <div className="flex-1 bg-transparent rounded-md w-full h-full min-h-[400px] flex flex-col items-center justify-center p-8 text-center relative">
            {error ? (
                <p className="text-red-500 text-sm mt-3">{error}</p>
            ) : qrCodeDataUrl ? (
                <div className="bg-white p-4 rounded-xl shadow-sm border">
                    <img src={qrCodeDataUrl} alt="QR Code" className="max-w-full rounded-md" />
                </div>
            ) : (
                <div className="text-muted-foreground">Type something to generate a QR code.</div>
            )}
        </div>
    );

    return (
        <ToolWorkspace
            title={toolInfo.name}
            description={toolInfo.description}
            actions={actions}
            inputName="Text or URL to Encode"
            outputName="Generated QR Code"
            inputPanel={inputPanel}
            outputPanel={outputPanel}
            hideOutput={false}
            hideInput={false}
        />
    );
}
