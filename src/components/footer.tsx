import Link from "next/link";
import { Wrench } from "lucide-react";

export function Footer() {
    return (
        <footer className="w-full border-t bg-muted/40 mt-auto">
            <div className="container mx-auto px-4 py-8 md:py-12">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="md:col-span-1 space-y-4">
                        <Link href="/" className="flex items-center space-x-2">
                            <Wrench className="h-5 w-5 text-primary" />
                            <span className="font-bold text-lg text-foreground">ToolStack</span>
                        </Link>
                        <p className="text-sm text-muted-foreground w-64">
                            All tools run locally in your browser. Your files never leave your device.
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h4 className="font-semibold text-foreground">Categories</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/categories/developer-tools" className="hover:text-primary transition-colors">Developer Tools</Link></li>
                            <li><Link href="/categories/text-tools" className="hover:text-primary transition-colors">Text Tools</Link></li>
                            <li><Link href="/categories/image-tools" className="hover:text-primary transition-colors">Image Tools</Link></li>
                            <li><Link href="/categories" className="transition-colors hover:text-primary font-medium">View All &rarr;</Link></li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="font-semibold text-foreground">Resources</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/blog" className="hover:text-primary transition-colors">Blog</Link></li>
                            <li><Link href="/about" className="hover:text-primary transition-colors">About ToolStack</Link></li>
                        </ul>
                    </div>

                    <div className="space-y-4">
                        <h4 className="font-semibold text-foreground">Legal</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li><Link href="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
                        </ul>
                    </div>
                </div>

                <div className="border-t mt-8 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-muted-foreground">
                    <p>&copy; {new Date().getFullYear()} ToolStack. All rights reserved. Powered by <Link href="https://www.corixtech.com" className="hover:text-primary transition-colors">CorixTech</Link></p>
                </div>
            </div>
        </footer>
    );
}
