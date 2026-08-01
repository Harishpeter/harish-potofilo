import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';

gsap.registerPlugin(ScrollTrigger);

const experiences = [
  {
    type: 'Experience',
    year: '2022 - 2023',
    role: 'Mechanical Design Engineer',
    company: 'Mahindra & Mahindra Research Valley (MRV)',
    location: 'Transmission Department',
    description: [
      'Contributed to prototype development and transmission system design for new vehicle projects.',
      'Performed engineering design analysis and evaluation.',
      'Coordinated procurement and assembly of transmission components.',
      'Worked on prototype integration, validation testing and quality assurance.',
    ],
    color: '#4F46E5',
  },
  {
    type: 'Internship',
    year: 'Feb 2026 - Jul 2026',
    role: 'Python Full Stack Development Intern',
    company: 'DigiDARA',
    location: 'Certificate ID: DDT-AI-2026-222',
    description: [
      'Completed a 5-month internship in Python Full Stack Development.',
      'Worked with Python, Flask, MySQL, HTML, CSS, JavaScript, and React JS.',
      'Built practical web development skills through full-stack application workflows.',
      'Completed a real-life project by applying the concepts learned during the internship.',
    ],
    color: '#38BDF8',
  },
  {
    type: 'Internship',
    year: '2023',
    role: 'Data Analytics & Industry 4.0 Intern',
    company: 'TVS Motors',
    location: 'Hosur, Tamil Nadu',
    description: [
      'Created clear data visualizations and Power BI dashboards for production performance tracking.',
      'Analyzed manufacturing data to identify process trends, delays, and improvement opportunities.',
      'Converted raw operational data into meaningful insights for planning and decision-making.',
      'Supported Industry 4.0 initiatives by using analytics to improve efficiency and monitor key metrics.',
    ],
    color: '#10B981',
  },
  {
    type: 'Education',
    year: '2023 - 2026',
    role: 'Bachelor of Engineering (Mechanical)',
    company: 'Dr. N.G.P Institute of Technology',
    location: 'Score: 72%',
    description: [
      'Deepened knowledge in mechanical systems and modern engineering principles.',
      'Participated in hands-on projects blending mechanical and software concepts.',
    ],
    color: '#06B6D4',
  },
  {
    type: 'Education',
    year: '2019 - 2022',
    role: 'Diploma in Mechanical Engineering',
    company: 'Sri Ramakrishna Polytechnic College',
    location: 'Score: 80%',
    description: [
      'Built a strong foundation in mechanical design and industrial practices.',
      'Completed core technical coursework and practical lab sessions.',
    ],
    color: '#A855F7',
  },
];

const ExperienceBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-[#050505]">
    <motion.div
      animate={{ x: [-20, 40, -20], y: [0, -30, 0] }}
      transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute top-[20%] left-[5%] w-[40vw] h-[40vw] bg-[#06B6D4] rounded-full mix-blend-screen filter blur-[160px] opacity-10"
    />
    {/* Animated lines for timeline feel */}
    <div className="absolute inset-0 opacity-[0.03]" style={{
      backgroundImage: 'repeating-linear-gradient(90deg, rgba(255,255,255,1) 0px, rgba(255,255,255,1) 1px, transparent 1px, transparent 80px)',
    }} />
  </div>
);

const Experience = () => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to('.exp-title', {
        scrollTrigger: { trigger: '.exp-title', start: 'top 85%', toggleActions: 'play none none reverse' },
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
      });
      gsap.to('.timeline-line', {
        scrollTrigger: { trigger: '.timeline-wrapper', start: 'top 70%', toggleActions: 'play none none reverse' },
        height: '100%', duration: 2, ease: 'power2.inOut',
      });
      gsap.utils.toArray('.timeline-item').forEach((item: any) => {
        gsap.to(item, {
          scrollTrigger: { trigger: item, start: 'top 88%', toggleActions: 'play none none reverse' },
          x: 0, opacity: 1, duration: 0.9, ease: 'back.out(1.2)',
        });
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="experience" className="relative w-full py-24 px-6 z-10">
      <ExperienceBackground />
      <div className="max-w-4xl mx-auto">
        <div className="exp-title mb-16 opacity-0 translate-y-10">
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
            Experience & <span className="text-[#06B6D4]">Education.</span>
          </h2>
        </div>

        <div className="timeline-wrapper relative ml-4 md:ml-8 pb-12">
          <div className="absolute left-0 top-0 w-px h-0 bg-gradient-to-b from-[#4F46E5] via-[#06B6D4] to-[#A855F7] timeline-line z-0" />

          <div className="space-y-10">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="timeline-item relative pl-8 md:pl-12 group opacity-0 -translate-x-10 z-10"
              >
                {/* Dot */}
                <div
                  className="absolute -left-[6px] top-8 w-3 h-3 rounded-full border-2 border-[#050505] group-hover:scale-150 transition-all duration-300 shadow-lg"
                  style={{ background: exp.color, boxShadow: `0 0 12px ${exp.color}` }}
                />

                <div className="glass-panel p-8 group-hover:border-[rgba(255,255,255,0.15)] transition-all duration-400">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span
                      className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
                      style={{ background: exp.color + '20', color: exp.color, border: `1px solid ${exp.color}40` }}
                    >
                      {exp.type}
                    </span>
                    <span className="text-[#94A3B8] text-xs font-mono tracking-widest">{exp.year}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1 tracking-tight">{exp.role}</h3>
                  <span className="text-[#94A3B8] text-base font-medium block mb-2">{exp.company}</span>
                  <span className="text-[#64748B] text-xs font-mono mb-5 block">{exp.location}</span>
                  <ul className="space-y-2">
                    {exp.description.map((point, i) => (
                      <li key={i} className="flex items-start gap-3 text-[#94A3B8] text-sm font-light leading-relaxed">
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: exp.color }} />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
