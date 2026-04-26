import ThemeToggle from './themeToggle'

export function Footer() {
    return (
        <footer className="max-w-4xl mx-auto w-full px-6 py-8 flex items-center justify-between gap-4 text-foreground border-t border-divider">
            <div className="space-y-1">
                <p className="text-sm font-medium">David Alagwu</p>
                <p className="text-sm text-muted-foreground">Building digital products, brands, and experiences.</p>
            </div>

            <div className="flex items-center gap-3">
                <span className="text-sm text-muted-foreground hidden sm:inline">Theme</span>
                <ThemeToggle />
            </div>
        </footer>
    )
}

export default Footer
