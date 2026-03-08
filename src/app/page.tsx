"use client";

import { useStore } from "@/lib/store";
import { GlobalSearch } from "@/components/global-search";
import { ToolCard } from "@/components/tool-card";

export default function Home() {
  const { categories, tools } = useStore();

  return (
    <div className="flex flex-col items-center w-full">
      {/* Hero Section */}
      <section className="w-full py-20 md:py-32 bg-gradient-to-b from-primary/5 to-background border-b relative">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6 text-foreground">
            ToolStack &mdash; Free Browser Tools for Everyone
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            Fast, private, and free tools that run directly in your browser.
            No server processing. No wait times.
          </p>
          <GlobalSearch />
        </div>
        {/* Decorative background blur */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-primary/10 blur-[100px] rounded-full" />
        </div>
      </section>

      {/* Categories Section */}
      <section className="w-full py-16 md:py-24 container mx-auto px-4">
        <div className="space-y-16">
          {categories.map((category) => {
            const categoryTools = tools.filter((t) => t.categoryId === category.id);
            if (categoryTools.length === 0) return null;

            return (
              <div key={category.id} className="space-y-6">
                <div className="flex flex-col space-y-2">
                  <h2 className="text-3xl font-bold tracking-tight">{category.name}</h2>
                  <p className="text-muted-foreground">{category.description}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {categoryTools.map((tool) => (
                    <ToolCard key={tool.id} tool={tool} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
