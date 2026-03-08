import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Privacy Policy – ToolStack",
    description: "Read the ToolStack privacy policy to understand how your data is handled."
};

export default function PrivacyPolicyPage() {
    return (
        <div className="container mx-auto px-4 py-16 max-w-4xl space-y-12">
            <section className="space-y-4 text-center">
                <h1 className="text-4xl font-extrabold tracking-tight">Privacy Policy</h1>
                <p className="text-muted-foreground text-lg">Last updated: March 2026</p>
            </section>

            <div className="prose prose-slate dark:prose-invert max-w-none space-y-8">
                <section>
                    <h2 className="text-2xl font-bold border-b pb-2 mb-4 tracking-tight">Introduction</h2>
                    <p className="leading-relaxed">
                        Welcome to ToolStack. We respect your privacy and are committed to protecting it. This Privacy Policy explains
                        our practices regarding the collection, use, and disclosure of information when you use our website.
                        Because of the fundamental architectural design of ToolStack, our privacy practices are very simple:
                        <strong> your data stays on your device</strong>.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold border-b pb-2 mb-4 tracking-tight">Data Collection & Processing</h2>
                    <p className="leading-relaxed">
                        Unlike many other services, <strong>ToolStack operates entirely locally in your web browser</strong>. When you use tools such as
                        the image compressor, JSON formatter, or PDF tools, your files and text are processed directly on your device using
                        JavaScript and WebAssembly.
                    </p>
                    <p className="leading-relaxed font-semibold text-primary">
                        Your input data, files, and generated outputs are NEVER uploaded to our servers or any third-party servers.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold border-b pb-2 mb-4 tracking-tight">Cookies and Local Storage</h2>
                    <p className="leading-relaxed">
                        We use minimal tracking on this website. We may use standard browser features like Cookies and Local Storage exclusively for functional purposes:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 mt-4 text-muted-foreground">
                        <li>Saving your UI preferences (e.g., Light or Dark mode themes).</li>
                        <li>Remembering your recently used tools for a better user experience.</li>
                    </ul>
                    <p className="leading-relaxed mt-4">
                        We do not use advertising cookies or invasive trackers. All stored preferences remain on your device and are not transmitted to us.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold border-b pb-2 mb-4 tracking-tight">Third Party Libraries</h2>
                    <p className="leading-relaxed">
                        ToolStack utilizes open-source front-end libraries (such as CodeMirror, Chart.js, PDF-lib, etc.) to perform complex operations
                        inside the browser. These libraries execute locally and do not phone home or transmit your data to their creators.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold border-b pb-2 mb-4 tracking-tight">User Data & Analytics</h2>
                    <p className="leading-relaxed">
                        Because we do not have user accounts for public visitors and do not require registration, we do not store any personal user data.
                        We may use basic, anonymized web analytics to monitor traffic and platform stability (e.g., counting page views), but this data is
                        strictly anonymous and cannot be tied back to you or the documents you process.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold border-b pb-2 mb-4 tracking-tight">Security</h2>
                    <p className="leading-relaxed">
                        Security is built-in by design since ToolStack runs locally. By not transmitting your files over the internet, we eliminate the
                        risks associated with man-in-the-middle attacks, server breaches, and data leaks. However, you are responsible for maintaining
                        the physical and digital security of your own device.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-bold border-b pb-2 mb-4 tracking-tight">Policy Updates</h2>
                    <p className="leading-relaxed">
                        We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page.
                        You are advised to review this Privacy Policy periodically for any changes.
                    </p>
                </section>

                <section className="bg-muted p-6 rounded-xl border mt-8">
                    <h2 className="text-xl font-bold mb-4 tracking-tight">Contact Us</h2>
                    <p className="mb-2">If you have any questions about this Privacy Policy, please contact us:</p>
                    <p className="font-semibold text-primary">
                        Email: <a href="mailto:support@toolstack.dev" className="hover:underline">support@toolstack.dev</a>
                    </p>
                </section>
            </div>
        </div>
    );
}
