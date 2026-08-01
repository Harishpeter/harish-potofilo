import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const AboutBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-[#050505]">
    <motion.div
      animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
      transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute top-[10%] left-[20%] w-[40vw] h-[40vw] bg-[#06B6D4] rounded-full mix-blend-screen filter blur-[150px] opacity-10"
    />
    <motion.div
      animate={{ y: [0, -20, 0], rotate: [0, 45, 0] }}
      transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute bottom-[20%] right-[10%] w-32 h-32 border-2 border-[rgba(6,182,212,0.15)] rounded-2xl rotate-12"
    />
    <motion.div
      animate={{ y: [0, 25, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute top-[40%] left-[5%] w-20 h-20 border border-[rgba(79,70,229,0.15)] rounded-xl -rotate-6"
    />
    <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.025] mix-blend-overlay" />
  </div>
);

const stats = [
  { value: '5+', label: 'Years Learning', color: '#4F46E5' },
  { value: '20+', label: 'Projects Built', color: '#06B6D4' },
  { value: '15+', label: 'Technologies', color: '#A855F7' },
  { value: '100%', label: 'Dedication', color: '#F59E0B' },
];

const About = () => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to('.about-content', {
        scrollTrigger: { trigger: '.about-content', start: 'top 80%', toggleActions: 'play none none reverse' },
        y: 0, opacity: 1, duration: 1.2, ease: 'power3.out',
      });
      gsap.from('.about-stat', {
        scrollTrigger: { trigger: '.about-stats', start: 'top 85%', toggleActions: 'play none none reverse' },
        y: 30, opacity: 0, stagger: 0.1, duration: 0.8, ease: 'back.out(1.2)',
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="about" className="relative w-full py-24 px-6 z-10">
      <AboutBackground />
      <div className="max-w-6xl mx-auto flex flex-col gap-12">
        <div className="about-content glass-panel p-10 md:p-14 opacity-0 translate-y-10">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            About <span className="text-[#06B6D4]">Me.</span>
          </h2>
          <div className="flex flex-col md:flex-row gap-10">
            <div className="flex-1">
              <p className="text-[#94A3B8] text-lg leading-relaxed mb-5 font-light">
                I'm <span className="text-white font-medium">Harish P</span>, a passionate Python Full Stack Developer and Mechanical Design Engineer from Coimbatore, Tamil Nadu. I bridge the gap between physical engineering and digital logic, bringing structured, systems-level thinking to every software project I build.
              </p>
              <p className="text-[#94A3B8] text-lg leading-relaxed font-light">
                My journey began in mechanical design with CAD tools like SolidWorks and AutoCAD, then evolved into building modern web applications with React, Python (Django/Flask), and beautiful frontend interfaces. I'm an AI enthusiast who loves pushing the boundaries of what's possible at the intersection of design and technology.
              </p>
            </div>
            <div className="md:w-64 flex flex-col gap-4">
              <div className="glass-panel p-5">
                <p className="text-xs text-[#64748B] uppercase tracking-widest mb-1">Location</p>
                <p className="text-white font-medium">Coimbatore, Tamil Nadu</p>
              </div>
              <div className="glass-panel p-5">
                <p className="text-xs text-[#64748B] uppercase tracking-widest mb-1">Specialization</p>
                <p className="text-white font-medium">Python Full Stack + UI/UX</p>
              </div>
              <div className="glass-panel p-5">
                <p className="text-xs text-[#64748B] uppercase tracking-widest mb-1">Status</p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#22C55E] animate-pulse shadow-[0_0_6px_#22C55E]" />
                  <p className="text-[#22C55E] font-medium">Open to Opportunities</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="about-stats grid grid-cols-2 md:grid-cols-4 gap-5 mt-10 pt-10 border-t border-[rgba(255,255,255,0.08)]">
            {stats.map((stat, i) => (
              <div key={i} className="about-stat text-center group cursor-default">
                <span className="block text-4xl font-bold text-white mb-1 transition-colors duration-300" style={{ textShadow: `0 0 20px ${stat.color}60` }}>
                  {stat.value}
                </span>
                <span className="text-[#94A3B8] text-xs uppercase tracking-widest font-semibold">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
