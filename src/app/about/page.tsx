import { Metadata } from "next";
import Link from "next/link";
import { Wrench, Shield, Zap, Globe, Folder, Search } from "lucide-react";

export const metadata: Metadata = {
    title: "About ToolStack – Free Browser Tools Platform",
    description: "Learn about ToolStack, a collection of fast and private browser-based tools for developers, students, and professionals."
};

export default function AboutPage() {
    return (
        <div className="container mx-auto px-4 py-16 max-w-5xl space-y-16">
            <section className="text-center space-y-6">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">About ToolStack</h1>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                    ToolStack is a free collection of browser-based utilities designed to help developers, students, designers, and professionals complete tasks quickly without installing software.
                </p>
            </section>

            <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold tracking-tight">Why ToolStack?</h2>
                    <ul className="space-y-4">
                        <li className="flex items-start gap-4">
                            <Zap className="h-6 w-6 text-primary shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg">Fast browser tools</h3>
                                <p className="text-muted-foreground">Everything loads instantly right in your browser, no downloads needed.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-4">
                            <Shield className="h-6 w-6 text-primary shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg">Privacy focused</h3>
                                <p className="text-muted-foreground">Your data is safe. We value your privacy above all else.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-4">
                            <Globe className="h-6 w-6 text-primary shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg">Free to use</h3>
                                <p className="text-muted-foreground">Every tool on the platform is completely free and accessible to everyone.</p>
                            </div>
                        </li>
                        <li className="flex items-start gap-4">
                            <Folder className="h-6 w-6 text-primary shrink-0 mt-1" />
                            <div>
                                <h3 className="font-semibold text-lg">No uploads to servers</h3>
                                <p className="text-muted-foreground">Files are processed locally on your device, ensuring maximum security.</p>
                            </div>
                        </li>
                    </ul>
                </div>
                <div className="bg-muted/30 border rounded-2xl p-8 space-y-6 h-full flex flex-col justify-center">
                    <h2 className="text-2xl font-bold tracking-tight">How It Works</h2>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                        Unlike traditional utility websites that upload your files to remote servers for processing, ToolStack leverages modern Web APIs to process everything directly in your browser using client-side WebAssembly and JavaScript.
                    </p>
                    <p className="text-muted-foreground leading-relaxed text-lg">
                        This means faster processing times and zero risk of your sensitive data being intercepted or compromised in transit.
                    </p>
                </div>
            </section>

            <section className="bg-primary/5 border border-primary/20 rounded-2xl p-8 md:p-12 text-center">
                <h2 className="text-2xl md:text-3xl font-bold mb-8">Platform Statistics</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 divide-y sm:divide-y-0 sm:divide-x divide-border">
                    <div className="flex flex-col items-center pt-4 sm:pt-0">
                        <span className="text-5xl font-black text-primary mb-2">40+</span>
                        <span className="text-lg font-medium text-muted-foreground">Active Tools</span>
                    </div>
                    <div className="flex flex-col items-center pt-8 sm:pt-0">
                        <span className="text-5xl font-black text-primary mb-2">6</span>
                        <span className="text-lg font-medium text-muted-foreground">Tool Categories</span>
                    </div>
                </div>
            </section>

            <section className="space-y-8 text-center">
                <h2 className="text-3xl font-bold tracking-tight">Explore Categories</h2>
                <div className="flex flex-wrap justify-center gap-4">
                    <Link href="/categories/developer-tools" className="px-6 py-3 bg-card border hover:border-primary hover:bg-primary/5 transition-colors rounded-xl font-medium focus:ring-2 focus:ring-primary focus:outline-none">Developer Tools</Link>
                    <Link href="/categories/text-tools" className="px-6 py-3 bg-card border hover:border-primary hover:bg-primary/5 transition-colors rounded-xl font-medium focus:ring-2 focus:ring-primary focus:outline-none">Text Tools</Link>
                    <Link href="/categories/image-tools" className="px-6 py-3 bg-card border hover:border-primary hover:bg-primary/5 transition-colors rounded-xl font-medium focus:ring-2 focus:ring-primary focus:outline-none">Image Tools</Link>
                    <Link href="/categories/pdf-tools" className="px-6 py-3 bg-card border hover:border-primary hover:bg-primary/5 transition-colors rounded-xl font-medium focus:ring-2 focus:ring-primary focus:outline-none">PDF Tools</Link>
                    <Link href="/categories/data-tools" className="px-6 py-3 bg-card border hover:border-primary hover:bg-primary/5 transition-colors rounded-xl font-medium focus:ring-2 focus:ring-primary focus:outline-none">Data Tools</Link>
                    <Link href="/categories/security-tools" className="px-6 py-3 bg-card border hover:border-primary hover:bg-primary/5 transition-colors rounded-xl font-medium focus:ring-2 focus:ring-primary focus:outline-none">Security Tools</Link>
                </div>
            </section>
        </div>
    );
}
