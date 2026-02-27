import { Mail, Github } from 'lucide-react';

interface FooterProps {
    customContent?: React.ReactNode;
}

export default function Footer({ customContent }: FooterProps) {
    return (
        <footer className="relative mt-12 overflow-hidden footer-inverted py-12">
            <div className="absolute inset-0 blueprint-bg opacity-30 pointer-events-none"></div>

            <div className="max-w-6xl mx-auto px-8 py-20 relative z-10 flex flex-col md:flex-row justify-between items-center gap-12">
                {customContent ? (
                    customContent
                ) : (
                    <>
                        <div className="font-mono text-center md:text-left w-full md:w-1/3">
                            <p className="text-xs tracking-widest uppercase opacity-70 mb-3 border-b border-[var(--border-color)] pb-1 inline-block">TLDR;</p>
                            <p className="text-sm mb-2"><span className="opacity-50">Who are we:</span> Terminal-Index</p>
                            <p className="text-sm mb-2"><span className="opacity-50">On what are we focusing:</span> Linux Engineering</p>
                            <p className="text-sm"><span className="opacity-50">Current date:</span> {new Date().getFullYear()}</p>
                        </div>

                        <div className="text-center w-full md:w-1/3 p-6">
                            <h2 className="font-serif text-2xl italic mb-4">Get in Touch</h2>
                            <a
                                href="mailto:szoltysek@terminalindex.org"
                                className="font-mono text-sm md:text-base border-b border-dashed pb-1 hover:opacity-70 transition-opacity inline-flex items-center gap-2"
                            >
                                <Mail size={16} />
                                szoltysek@terminalindex.org
                            </a>
                        </div>

                        <div className="font-mono text-center md:text-right w-full md:w-1/3">
                            <p className="text-xs tracking-widest uppercase opacity-70 mb-3 border-b border-[var(--border-color)] pb-1 inline-block">Document Info</p>
                            <p className="text-sm mb-2"><span className="opacity-50">Designed by: </span>@szoltysek</p>
                            <p className="text-sm mb-2"><span className="opacity-50">Revision: </span> 02</p>
                            <p className="text-sm"><span className="opacity-50">Status: </span> Deployed</p>
                        </div>
                    </>
                )}
            </div>
        </footer>
    );
}
