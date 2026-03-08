import Link from "next/link";
import * as icons from "lucide-react";
import type { ToolInfo } from "@/lib/store";

export function ToolCard({ tool }: { tool: ToolInfo }) {
    // Use 'Wrench' as default fallback if the icon name doesn't match
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const LucideIcon = (icons as Record<string, any>)[tool.icon] || icons.Wrench;

    return (
        <Link
            href={`/tools/${tool.id}`}
            className="group flex flex-col p-6 rounded-xl border bg-card text-card-foreground shadow-sm hover:shadow-md transition-all duration-200"
        >
            <div className="flex items-center space-x-4 mb-3">
                <div className="p-2.5 rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                    <LucideIcon className="h-6 w-6" />
                </div>
                <h3 className="font-semibold text-lg">{tool.name}</h3>
            </div>
            <p className="text-muted-foreground text-sm flex-1 mb-6">
                {tool.description}
            </p>
            <div className="text-sm font-medium text-primary flex items-center group-hover:underline">
                Open Tool <icons.ArrowRight className="ml-1 h-4 w-4" />
            </div>
        </Link>
    );
}
