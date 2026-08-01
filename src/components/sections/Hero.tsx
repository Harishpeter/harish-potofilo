import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import gsap from 'gsap';
import { Download, ExternalLink, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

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

const HeroBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Animated Mesh Gradient */}
      <motion.div 
        animate={{ rotate: [0, 360], scale: [1, 1.2, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[30%] -right-[10%] w-[70vw] h-[70vw] bg-[#4F46E5] rounded-full mix-blend-screen filter blur-[150px] opacity-15"
      />
      <motion.div 
        animate={{ rotate: [360, 0], scale: [1, 1.3, 1] }}
        transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
        className="absolute top-[40%] -left-[20%] w-[60vw] h-[60vw] bg-[#06B6D4] rounded-full mix-blend-screen filter blur-[140px] opacity-10"
      />
      <motion.div 
        animate={{ y: [0, -100, 0], x: [0, 50, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[-20%] left-[30%] w-[50vw] h-[50vw] bg-[#A855F7] rounded-full mix-blend-screen filter blur-[160px] opacity-10"
      />

      {/* Floating abstract glass shapes */}
      <motion.div
        animate={{ y: [0, -40, 0], rotate: [0, 10, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[20%] right-[15%] w-48 h-48 border border-[rgba(255,255,255,0.08)] rounded-[2rem] rotate-12 backdrop-blur-md shadow-2xl"
      />
      
      {/* Moving Light Rays */}
      <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'linear-gradient(to bottom, transparent, rgba(255,255,255,0.05) 50%, transparent)' }} />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay" />
    </div>
  );
};

const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);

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

  return (
    <section ref={heroRef} id="home" className="relative min-h-screen w-full flex items-center px-6 md:px-20 pt-20">
      <HeroBackground />
      
      <div className="max-w-7xl mx-auto w-full flex flex-col items-center text-center">
        
        <div className="hero-anim px-5 py-2 rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] backdrop-blur-xl mb-8 flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#22C55E] shadow-[0_0_8px_#22C55E] animate-pulse" />
          <span className="text-[#94A3B8] text-xs uppercase font-semibold tracking-widest">Available for new opportunities</span>
        </div>

        <h1 className="hero-anim text-6xl md:text-8xl font-bold tracking-tight leading-[1.1] mb-6 text-white max-w-5xl">
          Hi, I'm <span className="text-white">Harish P.</span> <br />
          <span className="text-gradient-primary">Digital Architect.</span>
        </h1>

        <div className="hero-anim h-12 flex items-center justify-center mb-12">
          <AnimatePresence mode="wait">
            <motion.p
              key={roleIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="text-2xl md:text-3xl text-[#94A3B8] font-medium tracking-tight"
            >
              {ROLES[roleIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
        
        {/* Buttons */}
        <div className="hero-anim flex flex-wrap justify-center gap-4 mb-16">
          <a
            href="/resume/Harish_P_Resume.docx"
            download="Harish_P_Resume.docx"
            className="group relative px-8 py-4 rounded-xl bg-white text-[#050505] font-semibold tracking-wide overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.15)] hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] transition-all duration-500 hover:-translate-y-1 flex items-center gap-2"
          >
            <span className="relative z-10 flex items-center gap-2">Download Resume <Download size={18} /></span>
          </a>
          
          <button
            type="button"
            onClick={() => scrollToSection('#projects')}
            className="px-8 py-4 rounded-xl border border-[rgba(255,255,255,0.15)] text-white font-medium glass-panel transition-all duration-300 flex items-center gap-2 hover:-translate-y-1 hover:border-[#4F46E5]"
          >
            View Projects <ExternalLink size={18} />
          </button>
          
          <a
            href={EMAIL_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 rounded-xl border border-[rgba(255,255,255,0.15)] text-[#4F46E5] font-medium bg-[rgba(79,70,229,0.1)] hover:bg-[rgba(79,70,229,0.2)] transition-all duration-300 flex items-center gap-2 hover:-translate-y-1"
          >
            Hire Me <Mail size={18} />
          </a>

          <a href="https://github.com/Harishpeter/Harishpalanisamy" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-xl border border-[rgba(255,255,255,0.15)] text-white flex items-center justify-center glass-panel transition-all duration-300 hover:-translate-y-1 hover:text-[#4F46E5]">
            <FaGithub size={20} />
          </a>
          
          <a href="https://www.linkedin.com/in/harishpalanisamy" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-xl border border-[rgba(255,255,255,0.15)] text-white flex items-center justify-center glass-panel transition-all duration-300 hover:-translate-y-1 hover:text-[#06B6D4]">
            <FaLinkedin size={20} />
          </a>
        </div>

        {/* Animated Statistics */}
        <div className="hero-anim grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mx-auto pt-8 border-t border-[rgba(255,255,255,0.1)]">
          <div className="glass-panel p-6 flex flex-col items-center justify-center group hover:border-[#4F46E5] transition-colors">
            <span className="text-4xl font-bold text-white mb-1 group-hover:text-[#4F46E5] transition-colors">5+</span>
            <span className="text-[#94A3B8] text-sm uppercase tracking-widest font-semibold">Years Learning</span>
          </div>
          <div className="glass-panel p-6 flex flex-col items-center justify-center group hover:border-[#06B6D4] transition-colors">
            <span className="text-4xl font-bold text-white mb-1 group-hover:text-[#06B6D4] transition-colors">20+</span>
            <span className="text-[#94A3B8] text-sm uppercase tracking-widest font-semibold">Projects Built</span>
          </div>
          <div className="glass-panel p-6 flex flex-col items-center justify-center group hover:border-[#A855F7] transition-colors">
            <span className="text-4xl font-bold text-white mb-1 group-hover:text-[#A855F7] transition-colors">15+</span>
            <span className="text-[#94A3B8] text-sm uppercase tracking-widest font-semibold">Technologies</span>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Hero;
