"use client";

import { useState } from "react";
import { Mail, MessageSquare, Info, Github, Twitter, Linkedin } from "lucide-react";

export default function ContactPage() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [errorMsg, setErrorMsg] = useState("");

    const handleSendEmail = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorMsg("");

        try {
            const res = await fetch("https://formsubmit.co/ajax/admin@toolstack.dev", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify({
                    name,
                    email,
                    message,
                    _subject: `New Contact Form Message from ${name}`
                })
            });

            if (res.ok) {
                setIsSuccess(true);
                setName("");
                setEmail("");
                setMessage("");
            } else {
                const data = await res.json();
                setErrorMsg(data.message || "Failed to send message. Please try again.");
            }
        } catch (error) {
            setErrorMsg("An error occurred. Please check your connection and try again later.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto px-4 py-16 max-w-5xl space-y-16">
            <section className="text-center space-y-6">
                <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">Contact Us</h1>
                <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                    Have a question, feedback, or feature request? We'd love to hear from you.
                </p>
            </section>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
                <div className="lg:col-span-2 space-y-8">
                    <div className="bg-card border rounded-2xl p-6 space-y-4">
                        <div className="flex items-center gap-3 mb-4 text-primary">
                            <Mail className="h-6 w-6" />
                            <h3 className="text-xl font-semibold text-foreground">Email Support</h3>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                            For general inquiries and technical support, email us directly at:
                        </p>
                        <a href="mailto:admin@toolstack.dev" className="text-lg font-medium hover:text-primary transition-colors block break-all">
                            admin@toolstack.dev
                        </a>
                    </div>

                    <div className="bg-card border rounded-2xl p-6 space-y-4">
                        <div className="flex items-center gap-3 mb-4 text-primary">
                            <Info className="h-6 w-6" />
                            <h3 className="text-xl font-semibold text-foreground">Help & Resources</h3>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed">
                            Looking for quick answers? Check out our frequently asked questions.
                        </p>
                        <a href="/faq" className="text-primary hover:underline block font-medium">
                            Read the FAQ &rarr;
                        </a>
                    </div>

                    <div className="bg-card border rounded-2xl p-6 space-y-4">
                        <div className="flex items-center gap-3 mb-4 text-primary">
                            <MessageSquare className="h-6 w-6" />
                            <h3 className="text-xl font-semibold text-foreground">Social Connect</h3>
                        </div>
                        <p className="text-muted-foreground text-sm mb-4">Follow us for updates and news.</p>
                        <div className="flex items-center gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors text-muted-foreground">
                                <Twitter className="h-5 w-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors text-muted-foreground">
                                <Github className="h-5 w-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-colors text-muted-foreground">
                                <Linkedin className="h-5 w-5" />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-3">
                    <form onSubmit={handleSendEmail} className="bg-card border rounded-2xl p-8 space-y-6 h-full">
                        <h2 className="text-2xl font-bold mb-6">Send us a message</h2>

                        {isSuccess ? (
                            <div className="bg-green-500/10 border border-green-500/20 text-green-700 p-8 rounded-xl text-center space-y-4 animate-in fade-in">
                                <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center mx-auto mb-2">
                                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                                </div>
                                <h3 className="text-xl font-bold">Message Sent!</h3>
                                <p className="text-sm">Your message has been sent successfully. We will get back to you soon.</p>
                                <button type="button" onClick={() => setIsSuccess(false)} className="text-sm font-medium mt-4 hover:underline">Send another message</button>
                            </div>
                        ) : (
                            <>
                                {errorMsg && (
                                    <div className="bg-destructive/10 text-destructive text-sm px-4 py-3 rounded-md border border-destructive/20">
                                        {errorMsg}
                                    </div>
                                )}
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <div className="space-y-2 text-left">
                                            <label htmlFor="name" className="text-sm font-medium">Name</label>
                                            <input
                                                type="text"
                                                id="name"
                                                required
                                                value={name}
                                                onChange={e => setName(e.target.value)}
                                                className="w-full bg-background border rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-shadow"
                                                placeholder="John Doe"
                                                disabled={isSubmitting}
                                            />
                                        </div>
                                        <div className="space-y-2 text-left">
                                            <label htmlFor="email" className="text-sm font-medium">Email</label>
                                            <input
                                                type="email"
                                                id="email"
                                                required
                                                value={email}
                                                onChange={e => setEmail(e.target.value)}
                                                className="w-full bg-background border rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-primary transition-shadow"
                                                placeholder="john@example.com"
                                                disabled={isSubmitting}
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2 text-left">
                                        <label htmlFor="message" className="text-sm font-medium">Message</label>
                                        <textarea
                                            id="message"
                                            required
                                            value={message}
                                            onChange={e => setMessage(e.target.value)}
                                            className="w-full bg-background border rounded-md px-4 py-3 min-h-[200px] resize-y focus:outline-none focus:ring-2 focus:ring-primary transition-shadow"
                                            placeholder="How can we help you today?"
                                            disabled={isSubmitting}
                                        />
                                    </div>
                                </div>

                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-primary text-primary-foreground font-semibold py-3 px-6 rounded-md hover:bg-primary/90 transition-colors shadow-sm disabled:opacity-50 flex justify-center items-center gap-2"
                                >
                                    {isSubmitting ? (
                                        <>
                                            <div className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                                            Sending...
                                        </>
                                    ) : (
                                        "Send Message"
                                    )}
                                </button>
                            </>
                        )}
                    </form>
                </div>
            </div>
        </div>
    );
}
