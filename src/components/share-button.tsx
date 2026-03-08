"use client";

import { Share2, Check, Twitter, Linkedin, Facebook } from "lucide-react";
import { useState } from "react";

export function ShareButton({ title, url }: { title: string, url: string }) {
    const [isOpen, setIsOpen] = useState(false);
    const [copied, setCopied] = useState(false);

    const fullUrl = typeof window !== 'undefined' ? `${window.location.origin}${url}` : url;

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: `${title} | ToolStack Blog`,
                    url: fullUrl
                });
            } catch (err) {
                console.log("Share cancelled or failed", err);
            }
        } else {
            setIsOpen(!isOpen);
        }
    };

    const handleCopy = () => {
        navigator.clipboard.writeText(fullUrl);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    return (
        <div className="relative">
            <button
                onClick={handleShare}
                className="flex items-center gap-2 px-4 py-2 border rounded-full hover:bg-muted font-medium text-sm transition-colors"
            >
                <Share2 className="w-4 h-4" /> Share Article
            </button>

            {isOpen && (
                <div className="absolute bottom-full mb-2 right-0 w-48 bg-card border rounded-xl shadow-lg p-2 z-10 flex flex-col gap-1">
                    <button onClick={handleCopy} className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted rounded-md text-left w-full transition-colors">
                        {copied ? <Check className="w-4 h-4 text-green-500" /> : <Share2 className="w-4 h-4" />}
                        {copied ? "Copied Link!" : "Copy Link"}
                    </button>
                    <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(fullUrl)}&text=${encodeURIComponent(title)}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted rounded-md w-full transition-colors text-blue-400">
                        <Twitter className="w-4 h-4" /> Twitter
                    </a>
                    <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(fullUrl)}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted rounded-md w-full transition-colors text-blue-700">
                        <Linkedin className="w-4 h-4" /> LinkedIn
                    </a>
                    <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(fullUrl)}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted rounded-md w-full transition-colors text-blue-600">
                        <Facebook className="w-4 h-4" /> Facebook
                    </a>
                </div>
            )}
        </div>
    );
}
