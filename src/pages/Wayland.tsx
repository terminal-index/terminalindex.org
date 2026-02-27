import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Github, Sun, Moon, Terminal, ChevronDown, Monitor, Cpu, Zap, ShieldCheck, Activity, Layers, Code, CheckCircle2, MonitorCheck, Settings } from 'lucide-react';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

export default function Wayland() {
    const [isDark, setIsDark] = useState(false);

    useEffect(() => {
        if (isDark) {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [isDark]);

    return (
        <div className="min-h-screen selection:bg-[var(--primary-color)] selection:text-[var(--bg-color)] relative font-body">
            <NavBar
                reponame="NVIDIA-Optimus-Wayland"
                isDark={isDark}
                setIsDark={setIsDark}
                githubLink="https://github.com/terminal-index/NVIDIA-Optimus-Wayland"
            />

            <section className="relative min-h-[80vh] flex flex-col items-center justify-center px-4 overflow-hidden">
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[var(--primary-color)] opacity-20 blur-[120px] animate-pulse"></div>
                    <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[var(--secondary-color)] opacity-10 blur-[120px] animate-float"></div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="z-10 text-center mt-16 px-4"
                >
                    <div className="inline-block px-4 py-1.5 mb-6 skeuo-inset font-mono text-xs tracking-widest text-[var(--primary-color)] uppercase font-bold">
                        Display Technology Guide
                    </div>
                    <h2 className="font-serif text-5xl md:text-7xl mb-8 text-[var(--text-color)] leading-tight drop-shadow-sm">
                        Fluid <span className="italic">NVIDIA</span> <br />
                        on Wayland
                    </h2>
                    <p className="text-lg md:text-xl text-[var(--secondary-color)] max-w-3xl mx-auto leading-relaxed drop-shadow-sm font-light">
                        Achieve a perfectly smooth, tear-free desktop experience on modern hybrid laptops. A comprehensive guide for GNOME and Hyprland users.
                    </p>
                    <div className="mt-12 flex gap-4 justify-center">
                        <a href="#install" className="skeuo-button px-8 py-4 font-mono text-sm font-bold text-[var(--text-color)]">
                            [ START_GUIDE ]
                        </a>
                    </div>
                </motion.div>
            </section>

            <section className="max-w-6xl mx-auto px-4 py-24 relative z-20">
                <div className="grid md:grid-cols-2 gap-12 items-center mb-32">
                    <div>
                        <h3 className="font-serif text-4xl md:text-5xl text-[var(--text-color)] mb-6">Why Wayland?</h3>
                        <div className="space-y-6">
                            <FeatureItem icon={<MonitorCheck />} title="Zero Tearing" desc="Unified buffer management eliminates the screen tearing that plagues NVIDIA on X11." />
                            <FeatureItem icon={<Activity />} title="Multi-Hz Support" desc="Independently manage different refresh rates on external and internal displays without compromise." />
                            <FeatureItem icon={<Zap />} title="Modern Efficiency" desc="Direct scanout and streamlined protocol for lower latency and smoother animations." />
                        </div>
                    </div>
                    <div className="skeuo-panel p-8 bg-[var(--code-bg)]">
                        <div className="flex items-center gap-4 mb-8 border-b border-[var(--border-color)] pb-4">
                            <Terminal size={24} className="text-[var(--primary-color)]" />
                            <span className="font-mono text-sm uppercase tracking-widest">system_status</span>
                        </div>
                        <div className="crt-screen rounded-lg p-6 font-mono text-sm leading-relaxed">
                            <p className="text-[#ebdbb2] mb-2">$ echo $XDG_SESSION_TYPE</p>
                            <p className="text-green-400 mb-4">wayland</p>
                            <p className="text-[#ebdbb2] mb-2">$ nvidia-smi --query-gpu=pstate --format=csv,noheader</p>
                            <p className="text-green-400 mb-4">P8 (Optimal Power)</p>
                            <p className="text-[#a89984] italic">Status: Perfectly Fluid</p>
                        </div>
                    </div>
                </div>

                <div id="install" className="space-y-24">
                    <div className="skeuo-panel p-8 md:p-16 border-t-4 border-[var(--primary-color)]">
                        <h3 className="font-serif text-4xl mb-12 flex items-center gap-4">
                            <Settings className="text-[var(--primary-color)]" size={32} />
                            GNOME Implementation
                        </h3>
                        <div className="grid lg:grid-cols-2 gap-12">
                            <div className="space-y-6 text-[var(--secondary-color)] leading-relaxed">
                                <p>For GNOME 45+ users, the configuration is straightforward. The goal is to ensure GDM correctly identifies and offers an NVIDIA-specific Wayland session.</p>
                                <div className="space-y-4">
                                    <Step number="01" text="Ensure the latest proprietary NVIDIA drivers are installed." />
                                    <Step number="02" text="Deploy 'gnome-nvidia.desktop' to /usr/share/wayland-sessions/." />
                                    <Step number="03" text="Restart GDM and select 'GNOME (NVIDIA)' from the session menu." />
                                </div>
                            </div>
                            <div className="bg-[var(--code-bg)] p-6 rounded-xl font-mono text-sm border border-[var(--border-color)]">
                                <p className="text-[var(--primary-color)] mb-2 font-bold"># Install command</p>
                                <code className="text-[var(--code-text)] block mb-4">
                                    sudo cp ./gnome-nvidia.desktop /usr/share/wayland-sessions/
                                </code>
                                <p className="text-[var(--primary-color)] mb-2 font-bold"># Verify session</p>
                                <code className="text-[var(--code-text)] block">
                                    ls /usr/share/wayland-sessions/
                                </code>
                            </div>
                        </div>
                    </div>

                    <div className="skeuo-panel p-8 md:p-16 border-t-4 border-[var(--secondary-color)]">
                        <h3 className="font-serif text-4xl mb-12 flex items-center gap-4">
                            <Layers className="text-[var(--secondary-color)]" size={32} />
                            Hyprland Excellence
                        </h3>
                        <p className="text-lg text-[var(--secondary-color)] mb-12 max-w-3xl">
                            Hyprland offers the most powerful Wayland experience but requires precise environment configuration for NVIDIA hardware.
                        </p>

                        <div className="grid lg:grid-cols-2 gap-8 mb-12">
                            <div className="space-y-4">
                                <h4 className="font-mono text-sm font-bold uppercase tracking-widest text-[var(--primary-color)] mb-4">Environment Variables</h4>
                                <div className="bg-[var(--code-bg)] p-6 rounded-xl font-mono text-xs leading-loose border border-[var(--border-color)]">
                                    <p className="text-[var(--code-text)]">env = LIBVA_DRIVER_NAME,nvidia</p>
                                    <p className="text-[var(--code-text)]">env = XDG_SESSION_TYPE,wayland</p>
                                    <p className="text-[var(--code-text)]">env = GBM_BACKEND,nvidia-drm</p>
                                    <p className="text-[var(--code-text)]">env = __GLX_VENDOR_LIBRARY_NAME,nvidia</p>
                                    <p className="text-[var(--code-text)]">env = WLR_NO_HARDWARE_CURSORS,1</p>
                                    <p className="text-[var(--code-text)]">env = NVD_BACKEND,direct</p>
                                </div>
                            </div>
                            <div className="space-y-4">
                                <h4 className="font-mono text-sm font-bold uppercase tracking-widest text-[var(--primary-color)] mb-4">Kernel Parameters</h4>
                                <div className="bg-[var(--code-bg)] p-6 rounded-xl font-mono text-xs flex flex-col h-full border border-[var(--border-color)]">
                                    <p className="text-[var(--code-comment)] italic mb-4 font-bold"># Add to GRUB_CMDLINE_LINUX</p>
                                    <code className="text-green-600 dark:text-green-400 break-all leading-relaxed font-bold">
                                        nvidia-drm.modeset=1{'\n'}
                                        nvidia.NVreg_PreserveVideoMemoryAllocations=1
                                    </code>
                                    <div className="mt-auto pt-6 border-t border-[var(--border-color)]">
                                        <p className="text-xs opacity-50">Requires grub-mkconfig update and reboot.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer
                customContent={
                    <div className="max-w-6xl mx-auto px-8 py-20 relative z-10 flex flex-col md:flex-row justify-between items-center gap-12 w-full">
                        <div className="font-mono text-center md:text-left w-full md:w-1/3">
                            <p className="text-xs uppercase opacity-70 mb-3 border-b border-[var(--border-color)] pb-1 inline-block">Manual Review</p>
                            <p className="text-sm mb-2"><span className="opacity-50">REVISION:</span> 2024.11</p>
                            <p className="text-sm mb-2"><span className="opacity-50">HARDWARE:</span> NVIDIA Turing/Ampere/Ada</p>
                            <p className="text-sm"><span className="opacity-50">SYSTEM:</span> Arch/Fedora/Gentoo</p>
                        </div>

                        <div className="text-center w-full md:w-1/3 p-6">
                            <h2 className="font-serif text-2xl italic mb-4">Contribute Improvements</h2>
                            <a
                                href="https://github.com/terminal-index/NVIDIA-Optimus-Wayland"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono text-sm md:text-base border-b border-dashed pb-1 hover:opacity-70 transition-opacity inline-flex items-center gap-2"
                            >
                                <Github size={16} /> Source Documentation
                            </a>
                        </div>

                        <div className="font-mono text-center md:text-right w-full md:w-1/3 text-[var(--bg-color)]">
                            <p className="mb-4">Designed by @szoltysek</p>
                            <p className="text-xs opacity-50 uppercase tracking-widest text-[#FFF] dark:text-[#000]">Refining Display Tech</p>
                        </div>
                    </div>
                }
            />
        </div>
    );
}

function FeatureItem({ icon, title, desc }: { icon: any, title: string, desc: string }) {
    return (
        <div className="flex gap-4">
            <div className="text-[var(--primary-color)] mt-1">{icon}</div>
            <div>
                <h4 className="font-bold text-[var(--text-color)]">{title}</h4>
                <p className="text-sm text-[var(--secondary-color)] leading-relaxed">{desc}</p>
            </div>
        </div>
    );
}

function Step({ number, text }: { number: string, text: string }) {
    return (
        <div className="flex items-center gap-4">
            <span className="font-mono text-sm font-bold opacity-30">{number}</span>
            <p className="text-[var(--secondary-color)]">{text}</p>
        </div>
    );
}
