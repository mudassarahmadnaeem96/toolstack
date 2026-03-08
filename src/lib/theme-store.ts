import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ThemeColors {
    "primary": string;
    "primary-foreground": string;
    "secondary": string;
    "secondary-foreground": string;
    "accent": string;
    "accent-foreground": string;
    "background": string;
    "foreground": string;
    "card": string;
    "card-foreground": string;
    "muted": string;
    "muted-foreground": string;
    "border": string;
    "input": string;
    "ring": string;
    "radius": string;
}

export type FestivalVariation = "lowkey" | "highkey";

export interface ThemePreset {
    id: string;
    name: string;
    colors: Partial<ThemeColors>; // Anything omitted falls back to default
}

interface ThemeState {
    activeThemeId: string; // 'default', 'custom', or preset IDs
    customTheme: Partial<ThemeColors>;
    autoFestivalMode: boolean;
    festivalVariation: FestivalVariation;

    // Actions
    setActiveTheme: (id: string) => void;
    setCustomColor: (key: keyof ThemeColors, value: string) => void;
    setAutoFestival: (enabled: boolean) => void;
    setFestivalVariation: (variation: FestivalVariation) => void;
}

// 50 Beautiful Premade Presets
export const themePresets: ThemePreset[] = [
    { id: "ocean-blue", name: "Ocean Blue", colors: { "primary": "210 100% 50%", "background": "220 50% 98%", "foreground": "220 50% 10%", "card": "220 50% 100%" } },
    { id: "sunset-glow", name: "Sunset Glow", colors: { "primary": "15 100% 60%", "background": "20 50% 98%", "foreground": "20 50% 10%" } },
    { id: "midnight-dark", name: "Midnight Dark", colors: { "primary": "260 100% 65%", "background": "240 10% 4%", "foreground": "0 0% 98%", "card": "240 10% 8%", "border": "240 10% 15%", "input": "240 10% 15%", "muted": "240 10% 12%" } },
    { id: "forest-green", name: "Forest Green", colors: { "primary": "142 71% 45%", "background": "140 20% 98%", "foreground": "140 30% 10%" } },
    { id: "royal-purple", name: "Royal Purple", colors: { "primary": "270 100% 60%", "background": "270 20% 98%" } },
    { id: "aurora", name: "Aurora", colors: { "primary": "170 100% 40%", "background": "170 10% 5%", "foreground": "170 10% 98%", "card": "170 10% 8%" } },
    { id: "desert-sand", name: "Desert Sand", colors: { "primary": "30 100% 50%", "background": "40 30% 96%" } },
    { id: "arctic-frost", name: "Arctic Frost", colors: { "primary": "200 100% 70%", "background": "200 40% 98%" } },
    { id: "cyber-neon", name: "Cyber Neon", colors: { "primary": "320 100% 60%", "background": "0 0% 5%", "foreground": "0 0% 98%", "card": "0 0% 8%" } },
    { id: "soft-pastel", name: "Soft Pastel", colors: { "primary": "340 80% 80%", "background": "340 10% 99%", "foreground": "340 20% 20%" } },

    // More presets mapped rapidly
    { id: "ruby-red", name: "Ruby Red", colors: { "primary": "0 80% 50%", "background": "0 10% 99%" } },
    { id: "emerald-city", name: "Emerald City", colors: { "primary": "150 90% 40%", "background": "150 15% 98%" } },
    { id: "amethyst", name: "Amethyst", colors: { "primary": "280 80% 60%", "background": "280 15% 98%" } },
    { id: "topaz-yellow", name: "Topaz Yellow", colors: { "primary": "45 100% 50%", "background": "45 15% 98%" } },
    { id: "obsidian", name: "Obsidian", colors: { "primary": "0 0% 20%", "background": "0 0% 6%", "foreground": "0 0% 98%", "card": "0 0% 10%" } },
    { id: "sapphire", name: "Sapphire", colors: { "primary": "220 90% 50%", "background": "220 15% 98%" } },
    { id: "pearl-white", name: "Pearl White", colors: { "primary": "0 0% 90%", "background": "0 0% 100%", "foreground": "0 0% 20%" } },
    { id: "coral-reef", name: "Coral Reef", colors: { "primary": "10 80% 60%", "background": "10 15% 98%" } },
    { id: "mint-leaf", name: "Mint Leaf", colors: { "primary": "160 80% 60%", "background": "160 15% 98%" } },
    { id: "lavender-dream", name: "Lavender Dream", colors: { "primary": "260 80% 70%", "background": "260 15% 98%" } },

    { id: "slate-gray", name: "Slate Gray", colors: { "primary": "215 20% 50%", "background": "215 15% 98%" } },
    { id: "tangerine", name: "Tangerine", colors: { "primary": "25 90% 55%", "background": "25 15% 98%" } },
    { id: "fuchsia-pop", name: "Fuchsia Pop", colors: { "primary": "300 90% 55%", "background": "300 15% 98%" } },
    { id: "goldenrod", name: "Goldenrod", colors: { "primary": "40 90% 55%", "background": "40 15% 98%" } },
    { id: "teal-ocean", name: "Teal Ocean", colors: { "primary": "180 90% 40%", "background": "180 15% 98%" } },
    { id: "maroon-deep", name: "Maroon Deep", colors: { "primary": "350 80% 30%", "background": "350 15% 98%" } },
    { id: "navy-blue", name: "Navy Blue", colors: { "primary": "220 80% 30%", "background": "220 15% 98%" } },
    { id: "olive-branch", name: "Olive Branch", colors: { "primary": "80 60% 40%", "background": "80 15% 98%" } },
    { id: "plum-dark", name: "Plum Dark", colors: { "primary": "310 60% 30%", "background": "310 15% 98%" } },
    { id: "peach-fuzz", name: "Peach Fuzz", colors: { "primary": "20 80% 75%", "background": "20 15% 98%" } },

    { id: "rose-quartz", name: "Rose Quartz", colors: { "primary": "340 60% 75%", "background": "340 15% 98%" } },
    { id: "bronze-metal", name: "Bronze Metal", colors: { "primary": "30 70% 40%", "background": "30 15% 98%" } },
    { id: "silver-lining", name: "Silver Lining", colors: { "primary": "0 0% 70%", "background": "0 0% 98%" } },
    { id: "gold-rush", name: "Gold Rush", colors: { "primary": "45 90% 50%", "background": "45 15% 98%" } },
    { id: "coffee-bean", name: "Coffee Bean", colors: { "primary": "25 60% 30%", "background": "25 15% 98%" } },
    { id: "lime-zest", name: "Lime Zest", colors: { "primary": "75 90% 50%", "background": "75 15% 98%" } },
    { id: "indigo-night", name: "Indigo Night", colors: { "primary": "230 80% 60%", "background": "230 15% 98%" } },
    { id: "salmon-pink", name: "Salmon Pink", colors: { "primary": "15 80% 65%", "background": "15 15% 98%" } },
    { id: "turquoise-gem", name: "Turquoise Gem", colors: { "primary": "175 80% 50%", "background": "175 15% 98%" } },
    { id: "mustard-seed", name: "Mustard Seed", colors: { "primary": "45 80% 45%", "background": "45 15% 98%" } },

    { id: "charcoal", name: "Charcoal", colors: { "primary": "0 0% 30%", "background": "0 0% 15%", "foreground": "0 0% 98%", "card": "0 0% 20%" } },
    { id: "ivory-tower", name: "Ivory Tower", colors: { "primary": "45 20% 90%", "background": "45 10% 98%" } },
    { id: "magenta-burst", name: "Magenta Burst", colors: { "primary": "300 100% 50%", "background": "300 15% 98%" } },
    { id: "cyan-stream", name: "Cyan Stream", colors: { "primary": "180 100% 50%", "background": "180 15% 98%" } },
    { id: "copper-wire", name: "Copper Wire", colors: { "primary": "20 80% 45%", "background": "20 15% 98%" } },
    { id: "steel-blue", name: "Steel Blue", colors: { "primary": "210 60% 55%", "background": "210 15% 98%" } },
    { id: "bubblegum", name: "Bubblegum", colors: { "primary": "330 90% 70%", "background": "330 15% 98%" } },
    { id: "moss-rock", name: "Moss Rock", colors: { "primary": "100 40% 40%", "background": "100 15% 98%" } },
    { id: "wine-glass", name: "Wine Glass", colors: { "primary": "345 70% 35%", "background": "345 15% 98%" } },
    { id: "sky-cloud", name: "Sky Cloud", colors: { "primary": "200 80% 80%", "background": "200 15% 98%" } },
];

export const useThemeStore = create<ThemeState>()(
    persist(
        (set) => ({
            activeThemeId: "default",
            customTheme: {},
            autoFestivalMode: false,
            festivalVariation: "highkey",

            setActiveTheme: (id) => set({ activeThemeId: id }),
            setCustomColor: (key, value) => set((state) => ({
                customTheme: { ...state.customTheme, [key]: value },
                activeThemeId: "custom"
            })),
            setAutoFestival: (enabled) => set({ autoFestivalMode: enabled }),
            setFestivalVariation: (variation) => set({ festivalVariation: variation }),
        }),
        {
            name: 'toolstack-theme-storage',
        }
    )
);
