const STORAGE_KEY = 'yc-theme';
/** Apply saved light/dark class before first paint (matches Foundations spec). */
export function bootSignalTheme() {
    if (typeof document === 'undefined')
        return false;
    let dark = false;
    try {
        dark = localStorage.getItem(STORAGE_KEY) === 'dark';
    }
    catch {
        dark = false;
    }
    document.documentElement.classList.toggle('dark', dark);
    return dark;
}
export function setSignalTheme(dark) {
    if (typeof document === 'undefined')
        return;
    document.documentElement.classList.toggle('dark', dark);
    try {
        localStorage.setItem(STORAGE_KEY, dark ? 'dark' : 'light');
    }
    catch {
        /* ignore quota / private mode */
    }
}
export function getSignalThemeStorageKey() {
    return STORAGE_KEY;
}
/** Inline script string for index.html (pre-hydration, no FOUC). */
export const SIGNAL_THEME_BOOT_SCRIPT = `(function(){try{var d=localStorage.getItem('yc-theme')==='dark';document.documentElement.classList.toggle('dark',d);}catch(e){}})();`;
