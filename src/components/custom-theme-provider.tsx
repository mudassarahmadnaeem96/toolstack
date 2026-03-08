"use client";

import React, { useEffect } from "react";
import { useThemeStore, themePresets } from "@/lib/theme-store";

export function CustomThemeProvider({ children }: { children: React.ReactNode }) {
    const { activeThemeId, customTheme, autoFestivalMode, setFestivalVariation } = useThemeStore();

    // The Festival Polling logic
    useEffect(() => {
        if (!autoFestivalMode) return;

        const fetchFestivalData = async () => {
            // Check local storage for cached festival data
            const cached = localStorage.getItem("toolstack-festival");
            if (cached) {
                const data = JSON.parse(cached);
                if (Date.now() - data.timestamp < 1000 * 60 * 60 * 24) {
                    applyFestivalTheme(data.festival);
                    return;
                }
            }

            try {
                // We use date.nager.at, a free open API for Holiday tracking globally
                const year = new Date().getFullYear();
                const res = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/US`);
                const holidays = await res.json();

                // Simplified Festival mappings matching User request
                const mappings: Record<string, string> = {
                    "Christmas Day": "christmas",
                    "New Year's Day": "new-year",
                    "Easter Sunday": "easter",
                    "Thanksgiving Day": "thanksgiving",
                };

                const today = new Date();

                // Find current or upcoming festival
                let currentFestival = null;
                for (const h of holidays) {
                    const hDate = new Date(h.date);
                    if (mappings[h.name]) {
                        if (
                            hDate.getMonth() === today.getMonth() &&
                            Math.abs(hDate.getDate() - today.getDate()) <= 3
                        ) {
                            currentFestival = mappings[h.name];
                            break;
                        }
                    }
                }

                if (currentFestival) {
                    localStorage.setItem("toolstack-festival", JSON.stringify({
                        festival: currentFestival,
                        timestamp: Date.now()
                    }));
                    applyFestivalTheme(currentFestival);
                }
            } catch (e) {
                console.error("Failed to fetch holidays", e);
            }
        };

        fetchFestivalData();
    }, [autoFestivalMode]);

    const applyFestivalTheme = (festivalSlug: string) => {
        // Just examples. Highkey variations can be fetched manually.
        if (festivalSlug === 'christmas') useThemeStore.getState().setActiveTheme('forest-green');
        if (festivalSlug === 'easter') useThemeStore.getState().setActiveTheme('soft-pastel');
        if (festivalSlug === 'thanksgiving') useThemeStore.getState().setActiveTheme('sunset-glow');
        if (festivalSlug === 'new-year') useThemeStore.getState().setActiveTheme('gold-rush');
    };

    // Apply the CSS Variables onto the root DOM
    useEffect(() => {
        const root = document.documentElement;

        // Reset to nothing if default, relying solely on global.css
        if (activeThemeId === "default") {
            root.style.cssText = "";
            return;
        }

        let themeToApply: Record<string, string> = {};

        if (activeThemeId === "custom") {
            themeToApply = customTheme as Record<string, string>;
        } else {
            const preset = themePresets.find(p => p.id === activeThemeId);
            if (preset && preset.colors) {
                themeToApply = preset.colors as Record<string, string>;
            }
        }

        // Wipe old inline variables first to prevent sticky colors
        root.style.cssText = "";

        // Inject new tailwind HSL codes
        for (const [key, value] of Object.entries(themeToApply)) {
            if (value) {
                root.style.setProperty(`--${key}`, value);
            }
        }
    }, [activeThemeId, customTheme]);

    return <>{children}</>;
}
