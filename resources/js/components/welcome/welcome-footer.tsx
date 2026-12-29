export function WelcomeFooter() {
    return (
        <footer className="border-t border-[#e3e3e0] dark:border-[#3E3E3A]">
            <div className="mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-xs text-[#706f6c] sm:flex-row dark:text-[#A1A09A]">
                <p>
                    © {new Date().getFullYear()} Yorozuya Gin-chan. We do
                    anything for money.
                </p>
                <p>Kabuki District, Edo · Open 24/7 (when Gin-san is awake)</p>
            </div>
        </footer>
    );
}
