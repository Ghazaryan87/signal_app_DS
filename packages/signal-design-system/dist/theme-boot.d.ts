/** Apply saved light/dark class before first paint (matches Foundations spec). */
export declare function bootSignalTheme(): boolean;
export declare function setSignalTheme(dark: boolean): void;
export declare function getSignalThemeStorageKey(): string;
/** Inline script string for index.html (pre-hydration, no FOUC). */
export declare const SIGNAL_THEME_BOOT_SCRIPT = "(function(){try{var d=localStorage.getItem('yc-theme')==='dark';document.documentElement.classList.toggle('dark',d);}catch(e){}})();";
//# sourceMappingURL=theme-boot.d.ts.map