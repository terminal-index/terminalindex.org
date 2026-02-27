import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Github, Mail, Sun, Moon, Terminal, ChevronDown, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import NavBar from '../components/NavBar';
import Footer from '../components/Footer';

export default function Home() {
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
      <NavBar isDark={isDark} setIsDark={setIsDark} />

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
          <h2 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-8 text-[var(--text-color)] leading-tight drop-shadow-sm">
            Exploring <br />
            <span className="italic text-[var(--primary-color)]">Linux Boundaries</span>
          </h2>
          <p className="text-lg md:text-xl text-[var(--secondary-color)] max-w-2xl mx-auto leading-relaxed drop-shadow-sm font-light">
            Specializing in <span className="text-[var(--text-color)] font-medium">Virtualization</span>, <span className="text-[var(--text-color)] font-medium">Wayland Compatibility</span>, and <span className="text-[var(--text-color)] font-medium">Mobile Linux Kernel</span> development. Extracing pro performance from every byte.
          </p>
        </motion.div>

        <motion.a
          href="#projects"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1, repeat: Infinity, repeatType: "reverse" }}
          className="absolute bottom-12 text-[var(--secondary-color)] z-10 cursor-pointer"
        >
          <ChevronDown size={32} />
        </motion.a>
      </section>

      <section id="projects" className="max-w-6xl mx-auto px-4 py-24 relative z-20">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="liquid-glass p-8 md:p-16 relative overflow-hidden"
        >
          <div className="absolute top-[-20%] right-[-10%] w-64 h-64 rounded-full bg-[var(--primary-color)] opacity-20 blur-[40px]"></div>
          <div className="absolute bottom-[-20%] left-[-10%] w-64 h-64 rounded-full bg-[var(--secondary-color)] opacity-20 blur-[40px]"></div>

          <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
              <h3 className="font-serif text-4xl md:text-6xl mb-6 text-[var(--text-color)]">Philosophy & <br /> <span className="italic">Independence</span></h3>
              <p className="text-lg text-[var(--secondary-color)] mb-8 leading-relaxed">
                We believe in true software independence. Whether it's running native Windows apps on Linux without reboots, or bringing the latest mainline kernel to mobile hardware, our goal is to eliminate barriers.
              </p>
              <div className="flex gap-4">
                <Link to="/wayland" className="liquid-glass px-6 py-3 font-mono text-sm font-bold hover:bg-[var(--text-color)] hover:text-[var(--bg-color)] transition-colors rounded-full text-center">
                  Wayland Guide
                </Link>
                <span className="liquid-glass px-6 py-3 font-mono text-sm font-bold opacity-50 cursor-not-allowed rounded-full text-center">
                  Blog (Coming Soon!)
                </span>
              </div>
            </div>
            <div className="flex-1 w-full">
              <div className="liquid-glass p-6 rounded-2xl transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <div className="flex items-center gap-3 mb-4 border-b border-[var(--glass-border)] pb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                </div>
                <div className="font-mono text-xs md:text-sm text-[var(--text-color)] opacity-70">
                  <p className="text-[var(--primary-color)] font-bold mb-2">[szoltysek@thinkpadp53]~</p>
                  <p>&gt; git clone git://github.com/terminal-index/terminalindex.org</p>
                  <p>&gt; cd terminalindex.org</p>
                  <p>&gt; npm run dev</p>
                  <p className="text-green-500 mt-2">[vite] (client) ready in 1.2s</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-24 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-12 items-stretch">

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative h-full"
          >
            <div className="tape top-[-15px] left-[50%] ml-[-60px]"></div>
            <div className="skeuo-panel p-8 md:p-12 bg-[var(--code-bg)] transform rotate-1 h-full flex flex-col">
              <h3 className="font-serif text-3xl md:text-4xl mb-6 text-[var(--text-color)] border-b-2 border-[var(--border-color)] pb-4 inline-block self-start">Our Journey</h3>
              <div className="space-y-6 text-[var(--text-color)] text-lg leading-relaxed font-body flex-grow">
                <p>
                  Born from a mission to push the limits of what's possible on a Linux desktop. We bridge the gap between complex low-level engineering and elegant, usable interfaces.
                </p>
                <p>
                  From VFIO automation to aesthetic "ricing" with Hyprland, our projects prioritize performance and visual excellence. We don't just use Linux - we explore its every boundary.
                </p>
              </div>
              <div className="mt-8 pt-6 border-t border-dashed border-[var(--border-color)] flex justify-between items-center font-mono text-sm text-[var(--secondary-color)]">
                <span>Since 2024</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative h-full"
          >
            <div className="skeuo-panel p-4 bg-[var(--border-color)] transform -rotate-1 h-full flex flex-col">
              <div className="flex gap-2 mb-3 px-2">
                <div className="w-3 h-3 rounded-full bg-[var(--bg-color)] opacity-60 shadow-inner"></div>
                <div className="w-3 h-3 rounded-full bg-[var(--bg-color)] opacity-60 shadow-inner"></div>
                <div className="w-3 h-3 rounded-full bg-[var(--bg-color)] opacity-60 shadow-inner"></div>
              </div>
              <div className="crt-screen flex-grow rounded-lg p-6 font-mono text-sm md:text-base flex flex-col">
                <p className="text-[#ebdbb2] mb-4 font-bold tracking-wider">CONTRIBUTING</p>
                <p className="text-[#a89984] mb-6">Open source is at the heart of our exploration. Join the collective and build with us.</p>
                <code className="text-[#d5c4a1] whitespace-pre-wrap flex-grow leading-relaxed">
                  <span className="text-[#7c6f64]">&gt;</span> git clone terminal-index/repository{'\n'}
                  <span className="text-[#7c6f64]">&gt;</span> cd repository {'\n'}
                  <span className="text-[#7c6f64]">&gt;</span> code .{'\n'}
                  <span className="text-green-400 font-bold">&gt;</span> git commit -m 'feat: my first contribution!'{'\n'}
                  <span className="animate-pulse text-[#ebdbb2]">_</span>
                </code>
                <a
                  href="https://github.com/terminal-index"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 border border-[#a89984] text-[#ebdbb2] px-4 py-3 text-center hover:bg-[#a89984] hover:text-[#1d2021] transition-colors font-bold tracking-widest"
                >
                  [ Discover our repositories ]
                </a>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      <section className="w-full py-24 relative z-10">
        <div className="max-w-6xl mx-auto px-4 mb-16">
          <h3 className="font-serif text-4xl md:text-6xl text-[var(--text-color)] text-left">Featured Projects</h3>
          <div className="w-24 h-1 bg-[var(--border-color)] mt-6 rounded-full"></div>
        </div>

        <div className="flex flex-col w-full">
          <FullWidthProject
            title="VFIO Script for Windows running inside Linux"
            desc="Windows on Linux Without Rebooting. A single-script solution for near-native Windows performance using NVIDIA GPU passthrough."
            img="https://img.youtube.com/vi/pn0k5uLFft8/maxresdefault.jpg"
            link="/vfio"
            bgClass="bg-white dark:bg-black"
            textClass="text-black dark:text-white"
            align="right"
            internal
          />
          <FullWidthProject
            title="Smooth experience with NVIDIA Optimus on Wayland"
            desc="Achieve a fluid and tear-free desktop experience. A comprehensive resource for running NVIDIA hybrid graphics on Wayland and GNOME."
            img="https://raw.githubusercontent.com/terminal-index/hyprland-dotfiles/main/assets/hyprland.png"
            link="/wayland"
            bgClass="bg-[var(--bg-color)]"
            textClass="text-[var(--text-color)]"
            align="left"
            internal
          />
          <FullWidthProject
            title="Xperia 5 II Mainline Project Engineering"
            desc="An engineering journey to run the mainline Linux Kernel on the Sony Xperia 5 II (pdx206), focusing on kernel development and mobile independence."
            img="https://raw.githubusercontent.com/terminal-index/pdx206-mainline/main/proof-of-concept.jpg"
            link="/pdx206"
            bgClass="bg-[var(--code-bg)]"
            textClass="text-[var(--text-color)]"
            align="right"
            internal
          />
        </div>
      </section>

      <Footer />
    </div>
  );
}

function FullWidthProject({ title, desc, img, link, bgClass, textClass, align, internal }: { title: string, desc: string, img: string, link: string, bgClass: string, textClass: string, align: 'left' | 'right', internal?: boolean }) {
  const isLeft = align === 'left';

  return (
    <div className={`w-full py-20 md:py-32 ${bgClass} ${textClass} border-y border-[var(--border-color)]`}>
      <div className={`max-w-6xl mx-auto px-4 flex flex-col ${isLeft ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-12`}>
        <motion.div
          initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="flex-1 w-full"
        >
          <div className="liquid-glass p-2 rounded-2xl overflow-hidden">
            <img
              src={img}
              alt={title}
              referrerPolicy="no-referrer"
              className="w-full h-auto aspect-video object-cover rounded-xl filter sepia-[0.2] hover:sepia-0 transition-all duration-700"
            />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex-1 w-full flex flex-col justify-center"
        >
          <h4 className="font-serif text-4xl md:text-5xl mb-6 font-bold">{title}</h4>
          <p className="font-body text-lg md:text-xl opacity-80 leading-relaxed mb-8">{desc}</p>
          {internal ? (
            <Link
              to={link}
              className="inline-flex items-center gap-3 font-mono text-sm uppercase tracking-widest font-bold hover:opacity-70 transition-opacity self-start border-b-2 border-current pb-1"
            >
              Learn More <ExternalLink size={16} />
            </Link>
          ) : (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 font-mono text-sm uppercase tracking-widest font-bold hover:opacity-70 transition-opacity self-start border-b-2 border-current pb-1"
            >
              Explore Project <ExternalLink size={16} />
            </a>
          )}
        </motion.div>
      </div>
    </div>
  );
}
