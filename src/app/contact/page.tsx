import { Metadata } from "next";
import ContactPageClient from "./client-page";

export const metadata: Metadata = {
    title: "Contact ToolStack – Get Support",
    description: "Contact the ToolStack team for support, feedback, or feature requests."
};

export default function ContactPage() {
    return <ContactPageClient />;
}
