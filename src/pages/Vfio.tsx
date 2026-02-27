import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Github, Sun, Moon, Terminal, ChevronDown, Cpu, HardDrive, ShieldAlert, CheckCircle2, AlertTriangle, Coffee } from 'lucide-react';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

export default function Vfio() {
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
                reponame="vfio-windows-aio"
                isDark={isDark}
                setIsDark={setIsDark}
                githubLink="https://github.com/terminal-index/vfio-windows-aio"
            />

            <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[var(--border-color)] opacity-40 blur-[100px] animate-float"></div>
                    <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[var(--secondary-color)] opacity-30 blur-[100px] animate-float-delayed"></div>
                    <div className="absolute top-[20%] left-[30%] w-[40vw] h-[40vw] rounded-full bg-[var(--code-bg)] opacity-50 blur-[80px] animate-float-slow"></div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="z-10 text-center mt-16"
                >
                    <div className="inline-block px-4 py-1.5 mb-6 skeuo-inset font-mono text-xs tracking-widest text-[var(--primary-color)] uppercase font-bold">
                        All-in-One VFIO Solution
                    </div>
                    <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-8 text-[var(--text-color)] leading-tight drop-shadow-sm">
                        Native-Like <br />
                        <span className="italic text-[var(--primary-color)]">Windows Experience</span>
                    </h2>
                    <p className="text-lg md:text-xl text-[var(--secondary-color)] max-w-2xl mx-auto leading-relaxed drop-shadow-sm font-light">
                        Run Windows inside Linux without rebooting using pure GPU passthrough. A single-script automation for near-native performance.
                    </p>
                    <div className="mt-12 flex gap-4 justify-center">
                        <a href="#setup" className="skeuo-button px-8 py-4 font-mono text-sm font-bold text-[var(--text-color)]">
                            [ EXECUTE_SETUP ]
                        </a>
                        <a href="https://github.com/sponsors/terminal-index" target="_blank" className="skeuo-button px-8 py-4 font-mono text-sm font-bold flex items-center gap-2 text-[var(--text-color)]">
                            <Coffee size={18} /> Support Project
                        </a>
                    </div>
                </motion.div>

                <motion.a
                    href="#architecture"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1, repeat: Infinity, repeatType: "reverse" }}
                    className="absolute bottom-12 text-[var(--secondary-color)] z-10 cursor-pointer"
                >
                    <ChevronDown size={32} />
                </motion.a>
            </section>

            <section id="architecture" className="max-w-6xl mx-auto px-4 py-24 relative z-20">
                <div className="grid md:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-8"
                    >
                        <h3 className="font-serif text-4xl md:text-6xl text-[var(--text-color)]">2-in-1 System <br /><span className="italic">Implementation</span></h3>
                        <p className="text-lg text-[var(--secondary-color)] leading-relaxed">
                            This solution uses a single refined script that automates the complex process of unbinding graphical drivers, loading VFIO modules, and launching QEMU/KVM with near-zero latency overhead.
                        </p>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="skeuo-panel p-6">
                                <Cpu className="mb-4 text-[var(--primary-color)]" />
                                <h4 className="font-bold text-[var(--text-color)] mb-2">Host Independence</h4>
                                <p className="text-sm text-[var(--secondary-color)]">Keep Linux intact while gaming.</p>
                            </div>
                            <div className="skeuo-panel p-6">
                                <CheckCircle2 className="mb-4 text-green-500" />
                                <h4 className="font-bold text-[var(--text-color)] mb-2">Native Speed</h4>
                                <p className="text-sm text-[var(--secondary-color)]">Direct access to NVIDIA hardware.</p>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="liquid-glass p-4 perspective-1000"
                    >
                        <div className="video-container rounded-xl overflow-hidden shadow-2xl">
                            <iframe width="100%" height="315" src="https://www.youtube.com/embed/pn0k5uLFft8"
                                title="YouTube video player" frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen></iframe>
                        </div>
                    </motion.div>
                </div>
            </section>

            <section id="setup" className="max-w-6xl mx-auto px-4 py-24 relative z-10">
                <div className="skeuo-panel p-8 md:p-12 bg-[var(--code-bg)]">
                    <div className="flex items-center gap-4 mb-12 border-b border-[var(--border-color)] pb-6">
                        <Terminal size={32} className="text-[var(--primary-color)]" />
                        <h2 className="font-serif text-4xl text-[var(--text-color)]">Quick Start</h2>
                    </div>

                    <div className="grid lg:grid-cols-2 gap-12">
                        <div className="space-y-8">
                            <div>
                                <h4 className="font-mono text-sm uppercase tracking-tighter text-[var(--primary-color)] mb-4">01. Prerequisites</h4>
                                <ul className="space-y-3 text-[var(--text-color)]">
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 size={18} className="text-green-500 mt-1 shrink-0" />
                                        <span>IOMMU-capable hardware (Intel VT-d/AMD-Vi)</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 size={18} className="text-green-500 mt-1 shrink-0" />
                                        <span>NVIDIA GPU + Intel/AMD CPU</span>
                                    </li>
                                    <li className="flex items-start gap-2">
                                        <CheckCircle2 size={18} className="text-green-500 mt-1 shrink-0" />
                                        <span>Kernel params: <code>intel_iommu=on iommu=pt</code></span>
                                    </li>
                                </ul>
                            </div>

                            <div className="skeuo-inset p-6 bg-yellow-500/10 dark:bg-yellow-500/5 border border-yellow-500/30">
                                <div className="flex gap-3 mb-4">
                                    <ShieldAlert className="text-[#854d0e] dark:text-yellow-500" />
                                    <span className="font-bold text-[#422006] dark:text-yellow-100">Security Note</span>
                                </div>
                                <p className="text-sm text-[#422006] dark:text-yellow-200 leading-relaxed font-bold">
                                    <code className="bg-yellow-500/20 dark:bg-yellow-500/10 px-1 rounded text-[#422006] dark:text-yellow-100">iommu=pt</code> is recommended for maximum performance but disables DMA protection for passed-through devices.
                                </p>
                            </div>
                        </div>

                        <div className="crt-screen rounded-xl p-6 font-mono text-sm">
                            <div className="flex gap-2 mb-6">
                                <div className="w-2 h-2 rounded-full bg-red-400"></div>
                                <div className="w-2 h-2 rounded-full bg-yellow-400"></div>
                                <div className="w-2 h-2 rounded-full bg-green-400"></div>
                            </div>
                            <div className="space-y-4 text-[#ebdbb2]">
                                <p className="text-[#a89984]"># Create VM storage</p>
                                <p>&gt; sudo mkdir -p /opt/windowsvm</p>
                                <p>&gt; sudo chown $USER:$USER /opt/windowsvm</p>
                                <p>&gt; qemu-img create -f qcow2 ... 256G</p>
                                <p className="mt-8 text-[#a89984]"># Initial Install</p>
                                <p>&gt; ./install_windows.sh</p>
                                <p className="animate-pulse">_</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="max-w-6xl mx-auto px-4 py-24 relative z-10">
                <div className="grid lg:grid-cols-3 gap-8">
                    <motion.div whileHover={{ y: -10 }} className="skeuo-panel p-8">
                        <HardDrive className="mb-6 text-[var(--primary-color)]" size={32} />
                        <h3 className="font-serif text-2xl mb-4 text-[var(--text-color)]">VBIOS Patching</h3>
                        <p className="text-[var(--secondary-color)]">Detailed instructions for removing UEFI headers from NVIDIA ROMs for maximum compatibility.</p>
                    </motion.div>
                    <motion.div whileHover={{ y: -10 }} className="skeuo-panel p-8">
                        <Cpu className="mb-6 text-[var(--primary-color)]" size={32} />
                        <h3 className="font-serif text-2xl mb-4 text-[var(--text-color)]">Core Isolation</h3>
                        <p className="text-[var(--secondary-color)]">Binding virtual cores to physical cores to eliminate stuttering in CPU-intensive games.</p>
                    </motion.div>
                    <motion.div whileHover={{ y: -10 }} className="skeuo-panel p-8">
                        <AlertTriangle className="mb-6 text-[var(--primary-color)]" size={32} />
                        <h3 className="font-serif text-2xl mb-4 text-[var(--text-color)]">Fast Startup</h3>
                        <p className="text-[var(--secondary-color)]">Crucial fix: Windows Fast Startup must be disabled for ACPI shutdown detection.</p>
                    </motion.div>
                </div>
            </section>

            <Footer
                customContent={
                    <div className="max-w-6xl mx-auto px-8 py-20 relative z-10 flex flex-col md:flex-row justify-between items-center gap-12 w-full">
                        <div className="font-mono text-center md:text-left w-full md:w-1/3">
                            <p className="text-xs uppercase opacity-70 mb-3 border-b border-[var(--border-color)] pb-1 inline-block">Architecture Docs</p>
                            <p className="text-sm mb-2"><span className="opacity-50">AUTHOR:</span> szoltysek</p>
                            <p className="text-sm mb-2"><span className="opacity-50">FOCUS:</span> GPU Passthrough</p>
                            <p className="text-sm"><span className="opacity-50">STATUS:</span> V1.0 Stable</p>
                        </div>

                        <div className="text-center w-full md:w-1/3 p-6">
                            <h2 className="font-serif text-2xl italic mb-4">Support Project</h2>
                            <a
                                href="https://github.com/sponsors/terminal-index"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono text-sm md:text-base border-b border-dashed pb-1 hover:opacity-70 transition-opacity inline-flex items-center gap-2"
                            >
                                <Coffee size={16} /> Support on GitHub
                            </a>
                        </div>

                        <div className="font-mono text-center md:text-right w-full md:w-1/3 text-[var(--bg-color)]">
                            <p className="mb-4">Designed by @szoltysek</p>
                            <p className="text-xs opacity-50 uppercase tracking-widest text-[#FFF] dark:text-[#000]">Exploring Frontiers</p>
                        </div>
                    </div>
                }
            />
        </div>
    );
}
