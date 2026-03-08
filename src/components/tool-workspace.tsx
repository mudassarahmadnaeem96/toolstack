"use client";

import React from "react";

interface Action {
    label: string;
    icon?: React.ReactNode;
    onClick: () => void;
    variant?: "primary" | "secondary" | "destructive" | "ghost";
}

interface ToolWorkspaceProps {
    title?: string;
    description?: string;
    inputPanel?: React.ReactNode;
    outputPanel?: React.ReactNode;
    actions?: Action[];

    // Legacy support for dynamic inputs
    inputName?: string;
    outputName?: string;
    inputText?: string;
    outputText?: string;
    onInputChange?: (val: string) => void;
    onOutputChange?: (val: string) => void;
    inputLanguage?: string;
    outputLanguage?: string;
    hideInput?: boolean;
    hideOutput?: boolean;
}

export function ToolWorkspace({
    title,
    description,
    inputPanel,
    outputPanel,
    actions,
    inputName,
    outputName,
    inputText,
    outputText,
    onInputChange,
    hideInput,
    hideOutput,
}: ToolWorkspaceProps) {
    // Determine if we are rendering double panel or single panel
    const hasOutput = Boolean(outputPanel || outputName) && !hideOutput;
    const hasInput = !hideInput;

    return (
        <div className="space-y-6 flex flex-col h-full w-full">
            {(title || description) && (
                <div className="space-y-1">
                    {title && <h1 className="text-3xl font-bold tracking-tight">{title}</h1>}
                    {description && <p className="text-muted-foreground">{description}</p>}
                </div>
            )}

            {actions && actions.length > 0 && (
                <div className="flex flex-wrap items-center gap-2 pb-2">
                    {actions.map((action, i) => (
                        <button
                            key={i}
                            onClick={action.onClick}
                            className={`inline-flex items-center justify-center rounded-md text-sm font-medium px-4 py-2 transition-colors 
                ${action.variant === "primary"
                                    ? "bg-primary text-primary-foreground hover:bg-primary/90"
                                    : action.variant === "destructive"
                                        ? "bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                        : action.variant === "ghost"
                                            ? "hover:bg-accent hover:text-accent-foreground"
                                            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                                }
              `}
                        >
                            {/* We handle strings passed as icons and react nodes for backward compatibility */}
                            {action.icon && typeof action.icon === 'string' ? null : action.icon && <span className="mr-2 h-4 w-4">{action.icon}</span>}
                            {action.label}
                        </button>
                    ))}
                </div>
            )}

            <div className={`grid gap-6 ${hasOutput && hasInput ? "md:grid-cols-2" : "grid-cols-1"}`}>
                {hasInput && (
                    <div className="flex flex-col space-y-2 relative">
                        <label className="text-sm font-medium leading-none">{inputName || "Input"}</label>
                        <div className="flex-1 bg-card border rounded-md overflow-hidden min-h-[400px] flex flex-col relative">
                            {inputPanel ? inputPanel : (
                                <textarea
                                    value={inputText ?? ""}
                                    onChange={(e) => onInputChange?.(e.target.value)}
                                    className="w-full h-full min-h-[400px] p-4 bg-transparent resize-y focus-visible:outline-none font-mono text-sm"
                                    placeholder={`Enter ${inputName || 'Input'}...`}
                                    spellCheck={false}
                                />
                            )}
                        </div>
                    </div>
                )}

                {hasOutput && (
                    <div className="flex flex-col space-y-2 relative">
                        <label className="text-sm font-medium leading-none">{outputName || "Output"}</label>
                        <div className="flex-1 bg-card border rounded-md overflow-hidden min-h-[400px] flex flex-col relative">
                            {outputPanel ? outputPanel : (
                                <textarea
                                    value={outputText ?? ""}
                                    readOnly
                                    className="w-full h-full min-h-[400px] p-4 bg-muted/40 resize-y focus-visible:outline-none font-mono text-sm text-foreground/80"
                                    placeholder={`Generated ${outputName || 'Output'}...`}
                                    spellCheck={false}
                                />
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
