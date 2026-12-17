import {
	AUTO_MODE,
	DARK_MODE,
	DEFAULT_THEME,
	LIGHT_MODE,
} from "@constants/constants.ts";
import { expressiveCodeConfig } from "@/config";
import type { LIGHT_DARK_MODE } from "@/types/config";

export function getDefaultHue(): number {
	const fallback = "250";
	const configCarrier = document.getElementById("config-carrier");
	return Number.parseInt(configCarrier?.dataset.hue || fallback, 10);
}

export function getHue(): number {
	const stored = localStorage.getItem("hue");
	return stored ? Number.parseInt(stored, 10) : getDefaultHue();
}

export function setHue(hue: number): void {
	localStorage.setItem("hue", String(hue));
	const r = document.querySelector(":root") as HTMLElement;
	if (!r) {
		return;
	}
	r.style.setProperty("--hue", String(hue));
}

export function applyThemeToDocument(theme: LIGHT_DARK_MODE) {
	let isDarkMode = false;
	
	switch (theme) {
		case LIGHT_MODE:
			document.documentElement.classList.remove("dark");
			isDarkMode = false;
			break;
		case DARK_MODE:
			document.documentElement.classList.add("dark");
			isDarkMode = true;
			break;
		case AUTO_MODE:
			isDarkMode = window.matchMedia("(prefers-color-scheme: dark)").matches;
			if (isDarkMode) {
				document.documentElement.classList.add("dark");
			} else {
				document.documentElement.classList.remove("dark");
			}
			break;
	}

	// Set ocean gradient background based on theme - fixed background with no scrolling
	const bgStyle = isDarkMode ? 'var(--ocean-gradient-dark)' : 'var(--ocean-gradient-light)';
	document.documentElement.style.background = bgStyle;

	// Keep the browser chrome in sync with the active theme
	const themeColorMeta = document.querySelector('meta[name="theme-color"]');
	if (themeColorMeta) {
		themeColorMeta.setAttribute("content", isDarkMode ? "#1b1f24" : "#f3f6fb");
	}
	document.documentElement.style.backgroundAttachment = 'fixed';
	document.documentElement.style.backgroundRepeat = 'no-repeat';
	document.documentElement.style.backgroundSize = 'cover';

	// Set the theme for Expressive Code
	document.documentElement.setAttribute(
		"data-theme",
		expressiveCodeConfig.theme,
	);
}

export function setTheme(theme: LIGHT_DARK_MODE): void {
	localStorage.setItem("theme", theme);
	applyThemeToDocument(theme);
}

export function getStoredTheme(): LIGHT_DARK_MODE {
	return (localStorage.getItem("theme") as LIGHT_DARK_MODE) || DEFAULT_THEME;
}
