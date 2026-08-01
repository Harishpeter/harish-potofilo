import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const skillCategories = [
  {
    name: 'Frontend',
    color: '#4F46E5',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS']
  },
  {
    name: 'Backend & Database',
    color: '#06B6D4',
    skills: ['Python', 'Flask', 'MySQL']
  },
  {
    name: 'Tools & Engineering',
    color: '#A855F7',
    skills: ['Git', 'GitHub', 'VS Code', 'Power BI', 'AutoCAD', 'Fusion 360', 'SolidWorks', 'Plant Simulation', 'DFMA', 'CAD Modeling']
  },
  {
    name: 'Soft Skills',
    color: '#F59E0B',
    skills: ['Problem Solving', 'Leadership', 'Team Collaboration', 'Technical Documentation', 'Communication', 'Time Management', 'Project Coordination']
  }
];

const SkillsBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-[#050505]">
    {/* Interactive glowing grid */}
    <div
      className="absolute inset-0 opacity-[0.04]"
      style={{
        backgroundImage:
          'linear-gradient(rgba(79,70,229,1) 1px, transparent 1px), linear-gradient(90deg, rgba(79,70,229,1) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }}
    />
    <motion.div
      animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.25, 0.15] }}
      transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute top-[30%] left-[50%] -translate-x-1/2 w-[50vw] h-[50vw] bg-[#4F46E5] rounded-full mix-blend-screen filter blur-[180px]"
    />
    <motion.div
      animate={{ y: [0, -40, 0] }}
      transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute bottom-0 right-[10%] w-[30vw] h-[30vw] bg-[#06B6D4] rounded-full mix-blend-screen filter blur-[150px] opacity-10"
    />
  </div>
);

const Skills = () => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to('.skills-title', {
        scrollTrigger: { trigger: '.skills-title', start: 'top 85%', toggleActions: 'play none none reverse' },
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
      });
      gsap.utils.toArray('.skill-category').forEach((el: any) => {
        gsap.to(el, {
          scrollTrigger: { trigger: el, start: 'top 88%', toggleActions: 'play none none reverse' },
          y: 0, opacity: 1, duration: 0.9, ease: 'back.out(1.2)',
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="skills" className="relative w-full py-24 px-6 z-10">
      <SkillsBackground />
      <div className="max-w-6xl mx-auto">
        <div className="skills-title mb-16 opacity-0 translate-y-10">
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
            Technical <span className="text-gradient-primary">Arsenal.</span>
          </h2>
          <p className="text-[#94A3B8] mt-4 text-lg font-light">Technologies I use to build premium software.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((cat, idx) => (
            <div
              key={idx}
              className="skill-category glass-panel p-8 opacity-0 translate-y-10 group hover:-translate-y-1 transition-transform duration-300"
              style={{ borderTopColor: cat.color + '40' }}
            >
              <div className="flex items-center gap-3 mb-6">
                <span
                  className="w-2 h-8 rounded-full"
                  style={{ background: cat.color, boxShadow: `0 0 12px ${cat.color}` }}
                />
                <h3 className="text-lg font-bold text-white tracking-wide">{cat.name}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 rounded-full text-sm font-medium text-white border transition-all duration-300 cursor-default hover:scale-105"
                    style={{
                      borderColor: cat.color + '40',
                      background: cat.color + '15',
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
