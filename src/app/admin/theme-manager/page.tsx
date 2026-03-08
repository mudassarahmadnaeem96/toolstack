"use client";

import { useState, useEffect } from "react";
import { useThemeStore, themePresets, ThemeColors } from "@/lib/theme-store";
import { Check, Settings, Palette, Calendar, Zap, RefreshCcw } from "lucide-react";

export default function ThemeManager() {
    const {
        activeThemeId,
        customTheme,
        autoFestivalMode,
        setActiveTheme,
        setCustomColor,
        setAutoFestival
    } = useThemeStore();

    const [activeTab, setActiveTab] = useState<"presets" | "builder">("presets");
    const [festivalInfo, setFestivalInfo] = useState<{ name: string; date: string; daysLeft: number } | null>(null);

    // Festival Widget Poller
    useEffect(() => {
        const fetchHolidays = async () => {
            try {
                const year = new Date().getFullYear();
                const res = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/US`);
                const holidays = await res.json();

                const mappings = ["Christmas Day", "New Year's Day", "Easter Sunday", "Thanksgiving Day"];
                const today = new Date();

                let upcoming = null;
                for (const h of holidays) {
                    if (mappings.includes(h.name)) {
                        const hDate = new Date(h.date);
                        if (hDate > today || (hDate.getMonth() === today.getMonth() && hDate.getDate() === today.getDate())) {
                            upcoming = h;
                            break;
                        }
                    }
                }

                if (upcoming) {
                    const hDate = new Date(upcoming.date);
                    const diffTime = Math.abs(hDate.getTime() - today.getTime());
                    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                    setFestivalInfo({
                        name: upcoming.name,
                        date: new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' }).format(hDate),
                        daysLeft: diffDays
                    });
                }
            } catch (e) {
                console.error("Festival widget error", e);
            }
        };
        fetchHolidays();
    }, []);

    // Helper converting strict Hex to HSL for Tailwind
    const hexToHSL = (hex: string) => {
        let r = 0, g = 0, b = 0;
        if (hex.length == 4) {
            r = parseInt(hex[1] + hex[1], 16);
            g = parseInt(hex[2] + hex[2], 16);
            b = parseInt(hex[3] + hex[3], 16);
        } else if (hex.length == 7) {
            r = parseInt(hex.substring(1, 3), 16);
            g = parseInt(hex.substring(3, 5), 16);
            b = parseInt(hex.substring(5, 7), 16);
        }
        r /= 255; g /= 255; b /= 255;
        const max = Math.max(r, g, b), min = Math.min(r, g, b);
        let h = 0, s = 0, l = (max + min) / 2;
        if (max !== min) {
            const d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
            switch (max) {
                case r: h = (g - b) / d + (g < b ? 6 : 0); break;
                case g: h = (b - r) / d + 2; break;
                case b: h = (r - g) / d + 4; break;
            }
            h /= 6;
        }
        return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
    };

    const handleCustomColor = (key: keyof ThemeColors, hex: string) => {
        setCustomColor(key, hexToHSL(hex));
    };

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Theme Manager</h1>
                    <p className="text-muted-foreground">Control the visual identity and seasonal styles of your instance.</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setActiveTheme("default")}
                        className="flex items-center gap-2 px-4 py-2 border bg-background hover:bg-muted rounded-md text-sm font-medium transition-colors"
                    >
                        <RefreshCcw className="w-4 h-4" /> Reset to Default
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Festival Widget */}
                <div className="lg:col-span-1 border bg-card rounded-xl p-6 shadow-sm space-y-6">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-primary/10 rounded-lg text-primary">
                            <Calendar className="w-5 h-5" />
                        </div>
                        <h2 className="text-xl font-semibold">Festival Detection</h2>
                    </div>

                    {festivalInfo ? (
                        <div className="bg-muted/50 rounded-lg border p-4 space-y-2">
                            <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Upcoming Festival</p>
                            <h3 className="text-xl font-bold">{festivalInfo.name}</h3>
                            <p className="text-sm">{festivalInfo.date}</p>
                            <div className="pt-2 mt-2 border-t font-medium text-primary">
                                {festivalInfo.daysLeft === 0 ? "Celebrating Today!" : `${festivalInfo.daysLeft} days remaining`}
                            </div>
                        </div>
                    ) : (
                        <div className="text-sm text-muted-foreground p-4 border rounded-lg bg-muted/20">
                            Loading festival data...
                        </div>
                    )}

                    <div className="p-4 border rounded-lg space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className="font-semibold">Auto Festival Theme</h4>
                                <p className="text-xs text-muted-foreground mt-1">Automatically swap UI during holidays.</p>
                            </div>
                            <button
                                onClick={() => setAutoFestival(!autoFestivalMode)}
                                className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${autoFestivalMode ? "bg-primary" : "bg-muted"}`}
                            >
                                <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${autoFestivalMode ? "translate-x-6" : "translate-x-1"}`} />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Editor */}
                <div className="lg:col-span-2 border bg-card rounded-xl shadow-sm overflow-hidden flex flex-col">
                    <div className="flex border-b bg-muted/20">
                        <button
                            className={`flex flex-1 items-center justify-center gap-2 py-4 px-6 text-sm font-medium transition-colors border-b-2 ${activeTab === 'presets' ? 'border-primary text-foreground bg-background' : 'border-transparent text-muted-foreground hover:bg-muted/50'}`}
                            onClick={() => setActiveTab("presets")}
                        >
                            <Zap className="w-4 h-4" /> 50 Premade Themes
                        </button>
                        <button
                            className={`flex flex-1 items-center justify-center gap-2 py-4 px-6 text-sm font-medium transition-colors border-b-2 ${activeTab === 'builder' ? 'border-primary text-foreground bg-background' : 'border-transparent text-muted-foreground hover:bg-muted/50'}`}
                            onClick={() => setActiveTab("builder")}
                        >
                            <Palette className="w-4 h-4" /> Custom Builder
                        </button>
                    </div>

                    <div className="p-6 flex-1 overflow-y-auto max-h-[600px]">
                        {activeTab === "presets" && (
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                {themePresets.map(preset => {
                                    const isActive = activeThemeId === preset.id;
                                    const primaryHsl = preset.colors.primary || "0 0% 0%";
                                    const bgHsl = preset.colors.background || "0 0% 100%";

                                    return (
                                        <button
                                            key={preset.id}
                                            onClick={() => setActiveTheme(preset.id)}
                                            className={`group relative text-left p-4 rounded-xl border-2 transition-all ${isActive ? "border-primary shadow-sm bg-primary/5" : "border-border hover:border-primary/50 hover:bg-muted/30"}`}
                                        >
                                            <div className="flex items-center justify-between mb-3">
                                                <h4 className="font-medium text-sm truncate pr-4">{preset.name}</h4>
                                                {isActive && <Check className="w-4 h-4 text-primary shrink-0" />}
                                            </div>
                                            <div className="flex gap-2">
                                                <div className="w-6 h-6 rounded-full border shadow-inner" style={{ backgroundColor: `hsl(${primaryHsl})` }} />
                                                <div className="w-6 h-6 rounded-full border shadow-inner" style={{ backgroundColor: `hsl(${bgHsl})` }} />
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>
                        )}

                        {activeTab === "builder" && (
                            <div className="space-y-6">
                                <div className="bg-primary/5 text-primary text-sm p-4 rounded-lg flex items-start gap-3 border border-primary/20">
                                    <Settings className="w-5 h-5 shrink-0 mt-0.5" />
                                    <p>Select a color payload. Your changes immediately save to the <b>Custom</b> layer and override the defaults across all components.</p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                    <ColorPicker label="Primary Color" description="Buttons, active states, focus rings" onChange={(c) => handleCustomColor("primary", c)} />
                                    <ColorPicker label="Background" description="Main page background wrapper" onChange={(c) => handleCustomColor("background", c)} />
                                    <ColorPicker label="Foreground Text" description="Default heading and body text" onChange={(c) => handleCustomColor("foreground", c)} />
                                    <ColorPicker label="Card Surface" description="Component surfaces and dialogue boxes" onChange={(c) => handleCustomColor("card", c)} />
                                    <ColorPicker label="Borders" description="Subtle separation borders" onChange={(c) => handleCustomColor("border", c)} />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

// Very simple native hex color input hook wrapper
function ColorPicker({ label, description, onChange }: { label: string, description: string, onChange: (hex: string) => void }) {
    return (
        <div className="space-y-2">
            <label className="text-sm font-semibold">{label}</label>
            <div className="flex items-center gap-3">
                <input
                    type="color"
                    onChange={(e) => onChange(e.target.value)}
                    className="w-10 h-10 rounded cursor-pointer border-0 p-0"
                />
                <p className="text-xs text-muted-foreground">{description}</p>
            </div>
        </div>
    );
}
