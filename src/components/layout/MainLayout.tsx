import type { ReactNode } from 'react';
import { useState } from 'react';
import { clsx } from 'clsx';
import { Menu } from 'lucide-react';

interface MainLayoutProps {
    sidebar: ReactNode;
    map: ReactNode;
}

export function MainLayout({ sidebar, map }: MainLayoutProps) {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <div className="flex h-screen w-full bg-gray-50 overflow-hidden relative">
            {/* Desktop Sidebar (visible on tablet >= 768px) */}
            <aside className="hidden md:flex w-[350px] flex-col h-full bg-white border-r border-gray-200 shadow-xl z-20">
                {sidebar}
            </aside>

            {/* Mobile Sidebar Overlay (Bottom Sheet / Drawer) */}
            <div
                className={clsx(
                    "fixed inset-0 z-50 bg-black/50 md:hidden transition-opacity",
                    isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
                )}
                onClick={() => setIsMobileMenuOpen(false)}
            >
                <div
                    className={clsx(
                        "absolute bottom-0 left-0 right-0 top-20 bg-white rounded-t-2xl shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col",
                        isMobileMenuOpen ? "translate-y-0" : "translate-y-full"
                    )}
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="h-1.5 w-12 bg-gray-300 rounded-full mx-auto my-3" />
                    {sidebar}
                </div>
            </div>

            {/* Main Content (Map) */}
            <main className="flex-1 relative h-full">
                {/* Mobile Header */}
                <div className="md:hidden absolute top-4 left-4 z-10">
                    <button
                        onClick={() => setIsMobileMenuOpen(true)}
                        className="p-3 bg-white rounded-full shadow-lg border border-gray-200 text-gray-700 active:scale-95 transition-transform"
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                </div>

                {map}
            </main>
        </div>
    );
}
