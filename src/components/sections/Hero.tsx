import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { Download, ExternalLink, Eye, FileText, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin, FaReact } from 'react-icons/fa';
import profilePhoto from '../../assets/profile-photo.png';

const ROLES = [
  "Python Full Stack Developer",
  "Frontend Web Developer",
  "React Developer",
  "Web Designer",
  "UI/UX Enthusiast",
  "AI Enthusiast"
];

const EMAIL_ADDRESS = 'pharish18102003@email.com';
const EMAIL_LINK = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL_ADDRESS}&su=Portfolio%20Contact&body=Hi%20Harish%2C%0A%0AI%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.`;
const RESUME_URL = '/resume/Harish_P_Resume.pdf';

const HeroBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      <motion.div 
        animate={{ opacity: [0.2, 0.34, 0.2] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-[linear-gradient(120deg,rgba(79,70,229,0.28),transparent_32%,rgba(6,182,212,0.18)_62%,transparent)]"
      />
      <motion.div 
        animate={{ x: ['-8%', '8%', '-8%'] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-x-0 top-0 h-2/3 bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.08),transparent)] blur-3xl opacity-40"
      />

      <motion.div
        animate={{ y: [0, -40, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[18%] right-[12%] hidden h-44 w-44 rotate-12 rounded-2xl border border-[rgba(255,255,255,0.08)] shadow-2xl backdrop-blur-md lg:block"
      />
      
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.05) 50%, transparent)' }} />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
    </div>
  );
};

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const resumeMenuRef = useRef<HTMLDivElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [resumeMenuOpen, setResumeMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    document.querySelector(sectionId)?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    });
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.fromTo('.hero-anim', 
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, stagger: 0.15, ease: "power3.out", delay: 1.5 }
      );
    }, heroRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!resumeMenuOpen) return;

    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!resumeMenuRef.current?.contains(event.target as Node)) {
        setResumeMenuOpen(false);
      }
    };

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setResumeMenuOpen(false);
      }
    };

    const closeOnScroll = () => {
      setResumeMenuOpen(false);
    };

    document.addEventListener('mousedown', closeOnOutsideClick);
    document.addEventListener('keydown', closeOnEscape);
    window.addEventListener('scroll', closeOnScroll, { passive: true });
    window.addEventListener('wheel', closeOnScroll, { passive: true });
    window.addEventListener('touchmove', closeOnScroll, { passive: true });

    return () => {
      document.removeEventListener('mousedown', closeOnOutsideClick);
      document.removeEventListener('keydown', closeOnEscape);
      window.removeEventListener('scroll', closeOnScroll);
      window.removeEventListener('wheel', closeOnScroll);
      window.removeEventListener('touchmove', closeOnScroll);
    };
  }, [resumeMenuOpen]);

  return (
    <section ref={heroRef} id="home" className="relative min-h-screen w-full flex items-center px-6 pt-24 md:px-12 lg:px-20">
      <HeroBackground />
      
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(340px,0.78fr)]">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <div className="hero-anim mb-8 flex items-center gap-3 rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] px-5 py-2 backdrop-blur-xl">
            <span className="h-2 w-2 rounded-full bg-[#22C55E] shadow-[0_0_8px_#22C55E] animate-pulse" />
            <span className="text-xs font-semibold uppercase tracking-widest text-[#94A3B8]">Available for new opportunities</span>
          </div>

          <h1 className="hero-anim mb-6 max-w-4xl text-5xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-6xl md:text-7xl">
            Hi, I'm <span className="text-white">Harish P.</span> <br />
            <span className="text-gradient-primary drop-shadow-[0_0_28px_rgba(6,182,212,0.18)]">Digital Architect.</span>
          </h1>

          <div className="hero-anim mb-8 flex min-h-12 items-center justify-center lg:justify-start">
            <AnimatePresence mode="wait">
              <motion.p
                key={roleIndex}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
                className="rounded-2xl border border-[#06B6D4]/25 bg-[#061421]/80 px-5 py-3 text-xl font-bold tracking-tight text-[#E2E8F0] shadow-[0_0_28px_rgba(6,182,212,0.12)] backdrop-blur md:text-2xl"
              >
                {ROLES[roleIndex]}
              </motion.p>
            </AnimatePresence>
          </div>

          <p className="hero-anim mb-6 max-w-2xl text-lg font-medium leading-8 text-[#CBD5E1]">
            I build polished full-stack web experiences with React, Python, thoughtful UI systems, and practical AI workflows.
          </p>

          <div className="hero-anim mb-10 flex flex-wrap justify-center gap-2 lg:justify-start">
            {['React UI', 'Python APIs', 'AI Workflows'].map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#A5B4FC]"
              >
                {item}
              </span>
            ))}
          </div>
          
          <div className="hero-anim mb-12 flex w-full max-w-3xl flex-col gap-4">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div ref={resumeMenuRef} className="relative">
                <button
                  type="button"
                  onClick={() => setResumeMenuOpen((open) => !open)}
                  className="group relative flex min-h-14 w-full items-center justify-center gap-2 overflow-hidden rounded-2xl bg-white px-5 py-4 font-bold tracking-wide text-[#050505] shadow-[0_0_30px_rgba(255,255,255,0.15)] transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)]"
                  aria-expanded={resumeMenuOpen}
                  aria-haspopup="menu"
                >
                  <span className="relative z-10 flex items-center gap-2">Resume <FileText size={18} /></span>
                </button>

                {resumeMenuOpen && (
                  <div className="absolute left-1/2 top-[calc(100%+10px)] z-40 w-[min(84vw,280px)] -translate-x-1/2 overflow-hidden rounded-2xl border border-white/15 bg-[#0B1020]/95 p-2 shadow-[0_24px_70px_rgba(0,0,0,0.45)] backdrop-blur-xl" role="menu">
                    <a
                      href={RESUME_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setResumeMenuOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
                      role="menuitem"
                    >
                      <Eye size={17} className="text-[#67E8F9]" /> View
                    </a>
                    <a
                      href={RESUME_URL}
                      download="Harish_P_Resume.pdf"
                      onClick={() => setResumeMenuOpen(false)}
                      className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10"
                      role="menuitem"
                    >
                      <Download size={17} className="text-[#A5B4FC]" /> Download
                    </a>
                  </div>
                )}
              </div>
              
              <button
                type="button"
                onClick={() => scrollToSection('#projects')}
                className="glass-panel flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-[rgba(255,255,255,0.15)] px-5 py-4 font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:border-[#4F46E5]"
              >
                Projects <ExternalLink size={18} />
              </button>
              
              <a
                href={EMAIL_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-[#8B83FF]/35 bg-[rgba(79,70,229,0.14)] px-5 py-4 font-bold text-[#A5B4FC] transition-all duration-300 hover:-translate-y-1 hover:bg-[rgba(79,70,229,0.24)]"
              >
                Hire Me <Mail size={18} />
              </a>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:max-w-md">
              <a href="https://github.com/Harishpeter/Harishpalanisamy" target="_blank" rel="noopener noreferrer" className="glass-panel flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-[rgba(255,255,255,0.15)] px-4 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:text-[#8B83FF]" aria-label="GitHub profile">
                <FaGithub size={18} /> GitHub
              </a>
              
              <a href="https://www.linkedin.com/in/harishpalanisamy" target="_blank" rel="noopener noreferrer" className="glass-panel flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-[rgba(255,255,255,0.15)] px-4 py-3 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-1 hover:text-[#06B6D4]" aria-label="LinkedIn profile">
                <FaLinkedin size={18} /> LinkedIn
              </a>
            </div>
          </div>

          <div className="hero-anim grid w-full max-w-3xl grid-cols-1 gap-4 border-t border-[rgba(255,255,255,0.1)] pt-6 sm:grid-cols-3">
            <div className="reactive-card glass-card flex flex-col items-center justify-center p-5 lg:items-start" style={{ '--accent': '#4F46E5' } as React.CSSProperties}>
              <span className="mb-1 text-3xl font-bold text-white">5+</span>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#94A3B8]">Years Learning</span>
            </div>
            <div className="reactive-card glass-card flex flex-col items-center justify-center p-5 lg:items-start" style={{ '--accent': '#06B6D4' } as React.CSSProperties}>
              <span className="mb-1 text-3xl font-bold text-white">20+</span>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#94A3B8]">Projects Built</span>
            </div>
            <div className="reactive-card glass-card flex flex-col items-center justify-center p-5 lg:items-start" style={{ '--accent': '#A855F7' } as React.CSSProperties}>
              <span className="mb-1 text-3xl font-bold text-white">15+</span>
              <span className="text-xs font-semibold uppercase tracking-widest text-[#94A3B8]">Technologies</span>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ y: 36, opacity: 0 }}
          animate={{ y: [0, -12, 0], opacity: 1, rotateX: [6, 10, 6], rotateY: [-9, -4, -9] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", opacity: { duration: 0.9, delay: 1.75 } }}
          className="hero-anim relative mx-auto w-full max-w-[520px] [perspective:1200px] [transform-style:preserve-3d]"
        >
          <div className="absolute -inset-3 rounded-[28px] bg-[linear-gradient(135deg,rgba(79,70,229,0.55),rgba(6,182,212,0.28),rgba(255,255,255,0.08))] opacity-70 blur-2xl" />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
            className="absolute -left-5 top-12 z-20 flex h-16 w-16 items-center justify-center rounded-full border border-[#61DAFB]/35 bg-[#07111F]/85 text-[#61DAFB] shadow-[0_0_28px_rgba(97,218,251,0.25)] backdrop-blur-xl"
            aria-hidden="true"
          >
            <FaReact size={34} />
          </motion.div>
          <div className="absolute -right-4 bottom-20 z-20 grid h-14 w-14 place-items-center rounded-2xl border border-[#4F46E5]/40 bg-[#0B1020]/85 shadow-[0_0_28px_rgba(79,70,229,0.28)] backdrop-blur-xl" aria-hidden="true">
            <span className="text-2xl font-bold text-[#61DAFB]">{'{}'}</span>
          </div>
          <div className="absolute left-8 top-8 z-20 flex gap-2" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-[#EF4444]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#F59E0B]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#22C55E]" />
          </div>
          <div className="relative overflow-hidden rounded-[28px] border border-[rgba(255,255,255,0.14)] bg-[#0F172A] p-4 shadow-[0_42px_100px_rgba(0,0,0,0.55)] [transform-style:preserve-3d]">
            <div className="overflow-hidden rounded-[18px] border border-[rgba(255,255,255,0.08)] bg-[#111827]">
              <img
                src={profilePhoto}
                alt="Harish P working on a laptop"
                className="aspect-[4/5] h-full w-full object-cover object-[50%_28%]"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
