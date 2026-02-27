import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Github, Sun, Moon, Terminal, ChevronDown, Cpu, Smartphone, Zap, ShieldCheck, Activity, Layers, Code, HardDrive, Info } from 'lucide-react';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

export default function Pdx206() {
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
                reponame="pdx206-mainline"
                isDark={isDark}
                setIsDark={setIsDark}
                githubLink="https://github.com/terminal-index/pdx206-mainline"
            />

            <section className="relative min-h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
                <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] rounded-full bg-[var(--border-color)] opacity-40 blur-[100px] animate-float"></div>
                    <div className="absolute bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[var(--secondary-color)] opacity-30 blur-[100px] animate-float-delayed"></div>
                </div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="z-10 text-center mt-16"
                >
                    <div className="inline-block px-4 py-1.5 mb-6 skeuo-inset font-mono text-xs tracking-widest text-[var(--primary-color)] uppercase font-bold">
                        Snapdragon 865 Mainline Project
                    </div>
                    <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-8 text-[var(--text-color)] leading-tight drop-shadow-sm">
                        Linux <span className="italic">Mainline</span> <br />
                        on Xperia 5 II
                    </h2>
                    <p className="text-lg md:text-xl text-[var(--secondary-color)] max-w-2xl mx-auto leading-relaxed drop-shadow-sm font-light">
                        160+ hours of engineering journey to bring pure Linux Kernel 6.17+ to the Sony Xperia 5 II. A deep dive into device tree surgery and SoMainline development.
                    </p>
                    <div className="mt-12 flex gap-4 justify-center">
                        <a href="#status" className="skeuo-button px-8 py-4 font-mono text-sm font-bold text-[var(--text-color)]">
                            [ VIEW_STATUS ]
                        </a>
                        <a href="#journey" className="skeuo-button px-8 py-4 font-mono text-sm font-bold text-[var(--text-color)]">
                            [ THE_JOURNEY ]
                        </a>
                    </div>
                </motion.div>

                <motion.a
                    href="#status"
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 1, repeat: Infinity, repeatType: "reverse" }}
                    className="absolute bottom-12 text-[var(--secondary-color)] z-10 cursor-pointer"
                >
                    <ChevronDown size={32} />
                </motion.a>
            </section>

            <section id="status" className="max-w-6xl mx-auto px-4 py-24 relative z-20">
                <div className="mb-16">
                    <h3 className="font-serif text-4xl md:text-6xl text-[var(--text-color)] mb-4">Hardware Support</h3>
                    <p className="text-[var(--secondary-color)] font-mono uppercase tracking-widest text-xs opacity-70">Current State: Mainline 6.17.0-rc7</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <StatusCard icon={<Cpu />} title="CPU / RAM" status="Working" color="text-green-500" desc="All 8 cores online (1x Kryo 585 Prime, 3x Gold, 4x Silver). ~7.6GB RAM available." />
                    <StatusCard icon={<Zap />} title="Display" status="Working" color="text-green-500" desc="Samsung 120Hz OLED via simpledrm. 1080x2520 resolution. Pre-initialized by XBoot." />
                    <StatusCard icon={<Activity />} title="Touch" status="Working" color="text-green-500" desc="Samsung s6sy761 driver on GPIO I2C bus 13. Multi-touch support verified." />
                    <StatusCard icon={<Layers />} title="GPU" status="Partial" color="text-yellow-500" desc="Adreno 650 via Freedreno. Blocked by qcom_scm firmware auth. LLVMpipe rendering functional." />
                    <StatusCard icon={<Code />} title="USB / SD" status="Working" color="text-green-500" desc="USB RNDIS (SSH access) and microSD (rootfs) functional. Fixed MMC clock gate issues." />
                    <StatusCard icon={<Smartphone />} title="DSPs" status="Working" color="text-green-500" desc="SLPI, CDSP, and ADSP remoteproc cores up with firmware loaded via postmarketOS." />
                    <StatusCard icon={<Activity />} title="Audio" status="Not Working" color="text-red-500" desc="Missing DAI links in Device Tree. WCD9385 codec detected but unconfigured." />
                    <StatusCard icon={<ShieldCheck />} title="Modem" status="Not Working" color="text-red-500" desc="Qualcomm X55 Modem fails on MHI power-up. Investigating QMI and power rails." />
                </div>
            </section>

            <section id="journey" className="max-w-6xl mx-auto px-4 py-24 relative z-10">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <h3 className="font-serif text-4xl md:text-6xl text-[var(--text-color)]">The Engineering <br /><span className="italic">Journey</span></h3>
                        <div className="space-y-6">
                            <JourneyStep title="Phase 1: The Initial Spark" desc="Setting up pmbootstrap and achieving first boot logs via serial. Battling early SD card compatibility issues." />
                            <JourneyStep title="Phase 8: Sudden Reboot Mystery" desc="Identifying the PMIC Watchdog as the culprit for reboots every 32 seconds. Implementing msm_watchdog." />
                            <JourneyStep title="Phase 12: The Black Screen" desc="Discovering that Linux cleanup was powering down Display Regulators. Implementation of 'regulator_ignore_unused'." />
                            <JourneyStep title="Phase 15: Trojan Horse Fix" desc="Implementing a custom panel driver bypass to prevent XBoot state from being cleared by the kernel." />
                        </div>
                    </div>

                    <div className="skeuo-panel p-8 bg-[var(--code-bg)]">
                        <div className="flex items-center gap-4 mb-8 border-b border-[var(--border-color)] pb-4">
                            <Terminal size={24} className="text-[var(--primary-color)]" />
                            <span className="font-mono text-sm uppercase tracking-widest">kernel_cmdline</span>
                        </div>
                        <div className="crt-screen rounded-lg p-6 font-mono text-sm leading-relaxed overflow-x-auto">
                            <p className="text-[#ebdbb2] whitespace-pre-wrap">
                                console=ttyMSM0,115200n8 earlycon=msm_geni_serial,0xa90000 msm_serial_geni.con_enabled=1
                                <span className="text-[var(--primary-color)] font-bold">regulator_ignore_unused</span> root=PARTUUID=...
                                <span className="text-[var(--primary-color)] font-bold">iommu.passthrough=1</span> rootwait
                            </p>
                        </div>
                        <div className="mt-8 grid grid-cols-2 gap-4">
                            <div className="skeuo-inset p-4">
                                <p className="text-xs opacity-50 mb-1 leading-tight">HOURS DEVELOPING AND RESEARCHING</p>
                                <p className="font-mono font-bold">160H</p>
                            </div>
                            <div className="skeuo-inset p-4">
                                <p className="text-xs opacity-50 mb-1">LINES OF DTS</p>
                                <p className="font-mono font-bold">12K+</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer
                customContent={
                    <div className="max-w-6xl mx-auto px-8 py-20 relative z-10 flex flex-col md:flex-row justify-between items-center gap-12 w-full">
                        <div className="font-mono text-center md:text-left w-full md:w-1/3">
                            <p className="text-xs uppercase opacity-70 mb-3 border-b border-[var(--border-color)] pb-1 inline-block">Architecture Docs</p>
                            <p className="text-sm mb-2"><span className="opacity-50">AUTHOR:</span> szoltysek</p>
                            <p className="text-sm mb-2"><span className="opacity-50">BOARD:</span> pdx206 (Snapdragon 865)</p>
                            <p className="text-sm"><span className="opacity-50">STATUS:</span> In-Progress</p>
                        </div>

                        <div className="text-center w-full md:w-1/3 p-6">
                            <h2 className="font-serif text-2xl italic mb-4">Support Exploration</h2>
                            <a
                                href="https://github.com/terminal-index/pdx206-mainline"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-mono text-sm md:text-base border-b border-dashed pb-1 hover:opacity-70 transition-opacity inline-flex items-center gap-2"
                            >
                                <Github size={16} /> Source on GitHub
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

function StatusCard({ icon, title, status, color, desc }: { icon: any, title: string, status: string, color: string, desc: string }) {
    return (
        <motion.div whileHover={{ y: -5 }} className="skeuo-panel p-6 flex flex-col h-full">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 skeuo-inset rounded-xl text-[var(--primary-color)]">
                    {icon}
                </div>
                <span className={`font-mono text-xs font-bold uppercase tracking-widest ${color}`}>
                    [{status}]
                </span>
            </div>
            <h4 className="font-serif text-2xl mb-2 text-[var(--text-color)]">{title}</h4>
            <p className="text-sm text-[var(--secondary-color)] leading-relaxed flex-grow">{desc}</p>
        </motion.div>
    );
}

function JourneyStep({ title, desc }: { title: string, desc: string }) {
    return (
        <div className="relative pl-8 border-l border-[var(--border-color)] pb-8 last:pb-0">
            <div className="absolute left-[-5px] top-2 w-[9px] h-[9px] rounded-full bg-[var(--primary-color)] shadow-[0_0_10px_var(--primary-color)]"></div>
            <h4 className="font-bold text-[var(--text-color)] mb-1">{title}</h4>
            <p className="text-sm text-[var(--secondary-color)] leading-relaxed">{desc}</p>
        </div>
    );
}
