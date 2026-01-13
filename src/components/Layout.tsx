import type { ReactNode } from 'react';
import logo from '../assets/logo.png';

type LayoutProps = {
    children: ReactNode;
};

export function Layout({ children }: LayoutProps) {
    return (
        <div className="min-h-screen bg-brand-dark text-white font-sans selection:bg-brand-primary selection:text-white flex flex-col">
            <header className="p-6 flex justify-between items-center border-b border-white/10">
                <div className="font-bold text-xl tracking-tighter">
                    <img src={logo} alt="Got It Made" className="h-24 w-auto" />
                </div>
                <div className="text-sm text-gray-400">Brand Strength Evaluation</div>
            </header>

            <main className="flex-grow flex flex-col w-full max-w-5xl mx-auto p-6">
                {children}
            </main>

            <footer className="p-6 text-center text-xs text-gray-600 border-t border-white/5">
                &copy; {new Date().getFullYear()} Got It Made. All rights reserved.
            </footer>
        </div>
    );
}
