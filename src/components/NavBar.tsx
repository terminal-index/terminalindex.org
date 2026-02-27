import { Github, Sun, Moon, Terminal } from 'lucide-react';
import { Link } from 'react-router-dom';

interface NavBarProps {
    reponame?: string;
    isDark: boolean;
    setIsDark: (isDark: boolean) => void;
    githubLink?: string;
}

export default function NavBar({ reponame, isDark, setIsDark, githubLink = "https://github.com/terminal-index" }: NavBarProps) {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 p-4 md:p-6 pointer-events-none">
            <div className="max-w-6xl mx-auto flex justify-between items-center pointer-events-auto skeuo-panel px-6 py-3 bg-[var(--bg-color)] bg-opacity-80 backdrop-blur-md">
                <div className="flex items-center gap-4">
                    <div className="skeuo-inset p-2 rounded-full flex items-center justify-center">
                        <Terminal size={20} className="text-[var(--primary-color)]" />
                    </div>
                    <h1 className="font-mono text-lg md:text-xl font-bold tracking-tight text-[var(--text-color)]">
                        <Link to="/" className="hover:opacity-70 transition-opacity">terminal-index</Link>
                        {reponame && (
                            <>
                                <span className="opacity-30 font-light mx-1">|</span>
                                <span>{reponame}</span>
                            </>
                        )}
                    </h1>
                </div>

                <div className="flex items-center gap-3 md:gap-4">
                    <button
                        onClick={() => setIsDark(!isDark)}
                        className="skeuo-button p-2 md:p-3 flex items-center justify-center text-[var(--text-color)]"
                        aria-label="Toggle Theme"
                    >
                        {isDark ? <Sun size={18} /> : <Moon size={18} />}
                    </button>
                    <a
                        href={githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="skeuo-button px-4 py-2 md:py-3 flex items-center gap-2 font-mono text-xs md:text-sm font-bold text-[var(--text-color)]"
                    >
                        <Github size={16} />
                        <span className="hidden sm:inline">GitHub</span>
                    </a>
                </div>
            </div>
        </nav>
    );
}
