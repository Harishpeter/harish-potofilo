import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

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
  <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-[#06070D]">
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_28%,rgba(16,185,129,0.18),transparent_28%),radial-gradient(circle_at_82%_18%,rgba(6,182,212,0.18),transparent_26%),linear-gradient(135deg,rgba(79,70,229,0.12),transparent_42%,rgba(16,185,129,0.1))]" />
    <div className="absolute top-[14%] left-[4%] h-[28vw] w-[28vw] rounded-full bg-[#10B981] opacity-10 blur-[85px]" />
    <div className="absolute bottom-[8%] right-[6%] h-[26vw] w-[26vw] rounded-full bg-[#06B6D4] opacity-8 blur-[80px]" />
    <div
      className="absolute inset-0 opacity-[0.08]"
      style={{
        backgroundImage:
          'linear-gradient(rgba(148,163,184,0.55) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.55) 1px, transparent 1px)',
        backgroundSize: '72px 72px',
        transform: 'perspective(700px) rotateX(62deg) translateY(-18%) scale(1.25)',
        transformOrigin: 'top',
      }}
    />
    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-transparent" />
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
        gsap.fromTo(
          item,
          { x: -34, y: 24, opacity: 0, scale: 0.98 },
          {
            scrollTrigger: { trigger: item, start: 'top 88%', toggleActions: 'play none none reverse' },
            x: 0,
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.68,
            ease: 'power2.out',
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="experience" className="relative w-full py-24 px-6 z-10">
      <ExperienceBackground />
      <div className="max-w-6xl mx-auto">
        <div className="exp-title mb-16 opacity-0 translate-y-10">
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
            Experience & <span className="text-[#06B6D4]">Education.</span>
          </h2>
        </div>

        <div className="timeline-wrapper relative ml-4 md:ml-8 pb-12">
          <div className="absolute left-0 top-0 w-px h-0 bg-gradient-to-b from-[#4F46E5] via-[#06B6D4] to-[#A855F7] timeline-line z-0" />

          <div className="space-y-10">
            {experiences.map((exp, index) => {
              const isAnalytics = exp.role.includes('Data Analytics');
              return (
              <div
                key={index}
                className="timeline-item relative pl-8 md:pl-12 group opacity-0 -translate-x-10 z-10"
              >
                {/* Dot */}
                <div
                  className="absolute -left-[6px] top-8 w-3 h-3 rounded-full border-2 border-[#050505] group-hover:scale-150 transition-all duration-300 shadow-lg"
                  style={{ background: exp.color, boxShadow: `0 0 12px ${exp.color}` }}
                />

                <div
                  className={`reactive-card glass-panel p-8 transition-all duration-400 group-hover:border-[rgba(255,255,255,0.15)] ${
                    isAnalytics ? 'border-[#10B981]/25 bg-[rgba(2,12,18,0.82)] shadow-[0_28px_80px_-34px_rgba(16,185,129,0.8)]' : ''
                  }`}
                  style={{ '--accent': exp.color } as React.CSSProperties}
                >
                  <div>
                    <div>
                      <div className="flex flex-wrap items-center gap-3 mb-4">
                        <span
                          className="px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest"
                          style={{ background: exp.color + '20', color: exp.color, border: `1px solid ${exp.color}40` }}
                        >
                          {exp.type}
                        </span>
                        <span className="text-[#94A3B8] text-xs font-mono tracking-widest">{exp.year}</span>
                      </div>
                      <h3 className={`${isAnalytics ? 'text-3xl' : 'text-2xl'} font-bold text-white mb-1 tracking-tight`}>{exp.role}</h3>
                      <span className="text-[#94A3B8] text-base font-medium block mb-2">{exp.company}</span>
                      <span className="text-[#64748B] text-xs font-mono mb-5 block">{exp.location}</span>
                      <ul className="space-y-2">
                        {exp.description.map((point, i) => (
                          <li key={i} className="flex items-start gap-3 text-[#CBD5E1] text-sm font-light leading-relaxed">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: exp.color }} />
                            {point}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
