import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { Award, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const certifications = [
  {
    title: 'Digidara Certificate',
    issuer: 'Digidara',
    date: '2026',
    color: '#06B6D4',
    description: 'Certificate issued by Digidara. Open the attached document to view the certificate and its details.',
    file: '/certificates/digidara-certificate.pdf',
  },
  {
    title: 'EV Scooter Project Certificate',
    issuer: 'Mr. P. Harish',
    date: '2024',
    color: '#4F46E5',
    description: 'Certificate related to the electric scooter project. Open the attached document to view the certificate and its details.',
    file: '/certificates/mr-p-harish-ev-scooter.pdf',
  },
  {
    title: 'TVS Training & Services Certificate',
    issuer: 'TVS Training and Services Ltd.',
    date: '2024',
    color: '#A855F7',
    description: 'Completed internship training in Data Analytics and Industry 4.0. Open the certificate image to view the issuer and training dates.',
    file: '/certificates/tvs-motors-certificate.jpg',
  },
  {
    title: 'RIVALS 2024',
    issuer: 'Technical Symposium',
    date: '2024',
    color: '#A855F7',
    description: 'Participated in RIVALS 2024, a technical symposium. Shared engineering ideas and engaged in problem-solving activities with fellow participants.',
  },
  {
    title: 'NPTEL Certification',
    issuer: 'NPTEL',
    date: '2023',
    color: '#4F46E5',
    description: 'Completed structured online coursework and assessments through NPTEL. Built deeper subject knowledge through India’s national online learning platform.',
  },
  {
    title: 'Coursera Certifications',
    issuer: 'Coursera',
    date: '2023',
    color: '#06B6D4',
    description: 'Completed courses in software development, data analytics, and engineering. Strengthened practical skills through guided lessons and assessments.',
  },
  {
    title: 'Additive Manufacturing Workshop',
    issuer: 'Engineering Institute',
    date: '2023',
    color: '#F59E0B',
    description: 'Attended a hands-on workshop covering additive manufacturing and 3D printing. Explored materials, processes, and modern fabrication techniques.',
  },
];

const CertificationsBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-[#050505]">
    <motion.div
      animate={{ rotate: [0, 360] }}
      transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
      className="absolute top-[10%] right-[10%] w-[50vw] h-[50vw] bg-[#A855F7] rounded-full mix-blend-screen filter blur-[180px] opacity-10"
    />
  </div>
);

const Certifications = () => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      gsap.to('.cert-title', {
        scrollTrigger: { trigger: '.cert-title', start: 'top 85%', toggleActions: 'play none none reverse' },
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
      });
      gsap.utils.toArray('.cert-card').forEach((card: any) => {
        gsap.fromTo(
          card,
          { y: 70, opacity: 0, scale: 0.94, rotateX: 12, rotateY: -8, transformPerspective: 1000 },
          {
            scrollTrigger: { trigger: card, start: 'top 90%', toggleActions: 'play none none reverse' },
            y: 0,
            opacity: 1,
            scale: 1,
            rotateX: 0,
            rotateY: 0,
            duration: 0.85,
            ease: 'power3.out',
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={containerRef} id="certifications" className="relative w-full py-24 px-6 z-10">
      <CertificationsBackground />
      <div className="max-w-6xl mx-auto">
        <div className="cert-title mb-16 opacity-0 translate-y-10">
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
            Certifications <span className="text-[#A855F7]">&amp; Awards.</span>
          </h2>
          <p className="text-[#94A3B8] mt-4 text-lg font-light">Continuous learning keeps me at the forefront.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certifications.map((cert) => {
            const cardContent = (
              <>
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{ background: cert.color + '20', border: `1px solid ${cert.color}40` }}
                  >
                    <Award size={22} style={{ color: cert.color }} />
                  </div>
                  <div className="flex items-center gap-2 text-[#94A3B8] text-xs font-mono tracking-widest mt-1">
                    <span>{cert.date}</span>
                    {cert.file && <ExternalLink size={20} aria-hidden="true" />}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-1 tracking-tight">{cert.title}</h3>
                <p
                  className="text-sm font-semibold mb-4 uppercase tracking-widest"
                  style={{ color: cert.color }}
                >
                  {cert.issuer}
                </p>
                <p className="min-h-10 text-[#94A3B8] text-sm font-light leading-relaxed">{cert.description}</p>
              </>
            );
            const className = `cert-card reactive-card glass-panel block p-8 opacity-0 translate-y-10 group hover:-translate-y-1 transition-all duration-300 ${cert.file ? 'cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white' : 'cursor-default'}`;

            return cert.file ? (
              <a
                key={cert.title}
                href={cert.file}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${cert.title}`}
                className={className}
                style={{ '--accent': cert.color } as React.CSSProperties}
              >
                {cardContent}
              </a>
            ) : (
              <div
                key={cert.title}
                className={className}
                style={{ '--accent': cert.color } as React.CSSProperties}
              >
                {cardContent}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
