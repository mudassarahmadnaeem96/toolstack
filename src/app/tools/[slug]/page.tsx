import type { Metadata } from 'next';
import defaultTools from '@/data/tools.json';
import ToolRenderer from './tool-renderer';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
    const { slug } = await params;
    const tool = defaultTools.find((t: { id: string; name: string; description: string }) => t.id === slug);

    if (!tool) {
        return { title: 'Tool Not Found | ToolStack' };
    }

    return {
        title: `${tool.name} – Free Online ${tool.name} | ToolStack`,
        description: tool.description,
        openGraph: {
            title: `${tool.name} | ToolStack`,
            description: tool.description,
            type: 'website',
        },
        twitter: {
            card: 'summary',
            title: `${tool.name} | ToolStack`,
            description: tool.description,
        }
    };
}

export default async function ToolPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    return <ToolRenderer slug={slug} />;
}
