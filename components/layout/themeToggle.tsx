'use client';

import { useTheme } from 'next-themes';
import { MoonIcon, SunIcon } from '../icons';

export default function ThemeToggle() {
    const { resolvedTheme, setTheme } = useTheme();
    const isDark = resolvedTheme === 'dark';

    return (
        <button
            type="button"
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-background/70 text-foreground transition-colors hover:border-primary hover:text-primary"
            onClick={() => setTheme(isDark ? 'light' : 'dark')}
        >
            <span className="sr-only">Toggle theme</span>
            {isDark ? (
                <MoonIcon />
            ) : (
                <SunIcon />
            )}
        </button>
    );
}
