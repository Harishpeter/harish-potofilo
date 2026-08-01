import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const GITHUB_URL = 'https://github.com/Harishpeter/Harishpalanisamy';

const softwareProjects = [
  {
    title: 'DigiDARA CRM',
    category: 'Full-Stack / CRM Platform',
    subtitle: 'Customer relationship dashboard for sales tracking',
    description:
      'A full-stack CRM platform designed to manage leads, contacts, companies, deals, tasks, follow-ups, reports, and customer activity from one clean dashboard. The interface focuses on quick scanning, reusable data tables, clear analytics views, and efficient business-data handling through a Flask-powered API.',
    tech: ['React', 'TypeScript', 'Flask', 'SQLAlchemy', 'Tailwind CSS', 'CRM'],
    designFocus: ['Dashboard UI', 'CRM tables', 'Analytics cards'],
    preview: 'crm',
    image: '/project-images/digidara-crm-preview.png',
    imageLabel: 'CRM Business Dashboard',
    imageWords: ['Leads', 'Deals', 'Contacts', 'Reports'],
    color: '#06B6D4',
    githubUrl: GITHUB_URL,
  },
  {
    title: 'DigiDARA AI Academy',
    category: 'Full-Stack / Learning Platform',
    subtitle: 'Learning experience for students and administrators',
    description:
      'A role-based learning management system for students and administrators. Students can discover courses, purchase access, watch structured modules, track progress, complete quizzes, attend live classes, and download certificates, while administrators manage courses, exams, announcements, and student records.',
    tech: ['React', 'Flask', 'MySQL', 'JWT', 'Razorpay', 'Groq AI'],
    designFocus: ['Course UI', 'Progress flow', 'Admin controls'],
    preview: 'academy',
    image: '/project-images/academy-preview.png',
    imageLabel: 'Learning Management System',
    imageWords: ['Courses', 'Quizzes', 'Certificates', 'AI Tutor'],
    color: '#A855F7',
    githubUrl: GITHUB_URL,
  },
  {
    title: 'Nexus Shop',
    category: 'Full-Stack / E-Commerce',
    subtitle: 'Responsive storefront with shopping workflows',
    description:
      'A complete Flask and MySQL e-commerce platform with a responsive storefront, category browsing, search suggestions, filtering, wishlist, product comparison, reviews, and an AJAX-powered cart. The flow also includes coupons, checkout, address management, order history, order tracking, and admin tools.',
    tech: ['Flask', 'MySQL', 'Jinja2', 'JavaScript', 'Chart.js', 'Responsive CSS'],
    designFocus: ['Storefront UI', 'Cart journey', 'Admin dashboard'],
    preview: 'shop',
    image: '/project-images/nexus-shop-preview.png',
    imageLabel: 'E-Commerce Storefront',
    imageWords: ['Products', 'Cart', 'Checkout', 'Orders'],
    color: '#10B981',
    githubUrl: GITHUB_URL,
  },
  {
    title: 'Portfolio Website',
    category: 'Frontend / UI Design',
    subtitle: 'Personal portfolio with smooth motion and responsive sections',
    description:
      'A modern portfolio website built with React, GSAP, Framer Motion, and Tailwind CSS. It presents skills, projects, education, experience, and contact details through a polished dark interface with smooth animations, responsive layouts, interactive cards, and direct social links.',
    tech: ['React', 'GSAP', 'Framer Motion', 'Tailwind CSS', 'Responsive UI'],
    designFocus: ['Hero design', 'Motion UI', 'Project cards'],
    preview: 'portfolio',
    image: '/project-images/portfolio-preview.png',
    imageLabel: 'Frontend Portfolio UI',
    imageWords: ['React UI', 'Motion Design', 'Responsive Sections'],
    color: '#4F46E5',
    githubUrl: GITHUB_URL,
  },
];

const collegeProjects = [
  {
    title: 'Two Way Hacksaw Cutter',
    category: 'College Project / Mechanical Engineering',
    description:
      'Designed and fabricated a two-way hacksaw cutting machine as a mechanical engineering college project. The main goal was to improve cutting efficiency by using both forward and backward strokes instead of wasting one side of the motion. I worked on the CAD model, mechanism layout, material selection, and workshop manufacturing process. This project strengthened my practical understanding of machine design, fabrication accuracy, and real workshop problem solving.',
    tech: ['CAD Modeling', 'AutoCAD', 'SolidWorks', 'Manufacturing'],
    color: '#06B6D4',
  },
  {
    title: 'Hunter EV',
    category: 'College Project / Automotive EV Design',
    description:
      'Created a conceptual electric vehicle design named Hunter EV for an academic automotive project. The work focused on chassis structure, battery placement, body layout, and component packaging for a compact electric mobility concept. I used design and simulation tools to study the vehicle form, improve stability, and plan the main mechanical systems. This project helped me connect EV technology, CAD design, aerodynamics, and manufacturing feasibility in one complete concept.',
    tech: ['Fusion 360', 'SolidWorks', 'DFMA', 'Plant Simulation'],
    color: '#F59E0B',
  },
  {
    title: 'Hunter EV 2.0',
    category: 'College Project / Automotive Optimization',
    description:
      'Developed Hunter EV 2.0 as an improved version of the original electric vehicle concept. This iteration focused on optimizing transmission layout, reducing unnecessary weight, improving component placement, and making the design more practical for production. I also used Power BI and data analytics methods to compare design decisions and understand performance improvement areas. The project improved my ability to combine mechanical design, process optimization, and data-based engineering decisions.',
    tech: ['SolidWorks', 'Power BI', 'Data Analytics', 'CAD'],
    color: '#A855F7',
  },
];

const projectGroups = [
  {
    eyebrow: 'Featured Work',
    title: 'Software Projects',
    description: 'UI-focused full-stack projects built for business operations, online learning, and e-commerce workflows.',
    items: softwareProjects,
    hasLinks: true,
  },
  {
    eyebrow: 'Academic Builds',
    title: 'College Projects',
    description: 'Mechanical, EV design, and optimization projects completed as part of my college engineering work.',
    items: collegeProjects,
    hasLinks: false,
  },
];

const ProjectsBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-[#050505]">
    <motion.div
      animate={{ x: [0, 80, 0], y: [0, -60, 0] }}
      transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute top-[20%] right-[5%] w-[45vw] h-[45vw] bg-[#4F46E5] rounded-full mix-blend-screen filter blur-[160px] opacity-15"
    />
    <motion.div
      animate={{ x: [0, -50, 0], y: [0, 80, 0] }}
      transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute bottom-[10%] left-[5%] w-[35vw] h-[35vw] bg-[#A855F7] rounded-full mix-blend-screen filter blur-[140px] opacity-10"
    />
  </div>
);

const BrowserDots = () => (
  <div className="flex gap-1.5">
    <span className="w-3 h-3 rounded-full bg-[#FF5F57] opacity-50 group-hover:opacity-100 transition-opacity" />
    <span className="w-3 h-3 rounded-full bg-[#FEBC2E] opacity-50 group-hover:opacity-100 transition-opacity" />
    <span className="w-3 h-3 rounded-full bg-[#28C840] opacity-50 group-hover:opacity-100 transition-opacity" />
  </div>
);

const ProjectPreview = ({
  type,
  color,
  title,
  image,
  imageLabel,
  imageWords = [],
  href,
}: {
  type: string;
  color: string;
  title: string;
  image?: string;
  imageLabel?: string;
  imageWords?: string[];
  href?: string;
}) => {
  if (image) {
    const imagePreview = (
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#060812] shadow-[0_18px_50px_-28px_rgba(6,182,212,0.65)] transition-all duration-300 group-hover/preview:border-white/20 group-hover/preview:shadow-[0_22px_60px_-30px_rgba(6,182,212,0.95)]">
        <div
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 sm:h-28"
          style={{
            background:
              'linear-gradient(180deg, rgba(3,7,18,0.84) 0%, rgba(3,7,18,0.48) 54%, rgba(3,7,18,0) 100%)',
          }}
        />
        <div className="pointer-events-none absolute left-1/2 top-3 z-20 w-[min(88%,520px)] -translate-x-1/2 sm:top-6 sm:w-[min(78%,520px)]">
          <div
            className="relative overflow-hidden rounded-xl border px-3 py-2 text-center shadow-[0_0_38px_rgba(6,182,212,0.22)] backdrop-blur-md sm:rounded-2xl sm:px-5 sm:py-3"
            style={{
              borderColor: color,
              background: 'rgba(2,6,23,0.62)',
              boxShadow: `0 0 34px ${color}44`,
            }}
          >
            <span
              className="absolute inset-x-8 top-0 h-px"
              style={{
                background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
              }}
            />
            <span
              className="block truncate text-sm font-black tracking-wide text-white sm:text-xl md:text-2xl"
              style={{
                textShadow: `0 0 18px ${color}88`,
              }}
            >
              {title}
            </span>
            {imageLabel && (
              <span className="mt-1 block truncate text-[8px] font-bold uppercase tracking-[0.14em] text-[#CBD5E1] sm:text-[10px] sm:tracking-[0.22em]">
                {imageLabel}
              </span>
            )}
          </div>
        </div>
        {imageWords.length > 0 && (
          <>
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 sm:h-32"
              style={{
                background:
                  'linear-gradient(0deg, rgba(3,7,18,0.9) 0%, rgba(3,7,18,0.48) 55%, rgba(3,7,18,0) 100%)',
              }}
            />
            <div className="pointer-events-none absolute inset-x-3 bottom-3 z-20 flex flex-wrap items-center justify-center gap-1.5 sm:inset-x-5 sm:bottom-5 sm:gap-2">
              {imageWords.map((word) => (
                <span
                  key={word}
                  className="rounded-full border bg-[#020617]/70 px-2 py-1 text-[8px] font-extrabold uppercase leading-none tracking-[0.1em] text-white shadow-[0_0_18px_rgba(15,23,42,0.5)] backdrop-blur-md sm:px-3 sm:py-1.5 sm:text-[10px] sm:tracking-[0.16em]"
                  style={{
                    borderColor: `${color}88`,
                    boxShadow: `0 0 20px ${color}33`,
                  }}
                >
                  {word}
                </span>
              ))}
            </div>
          </>
        )}
        <span className="absolute right-3 top-3 z-30 hidden rounded-full border border-white/10 bg-[#05070D]/80 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#CBD5E1] opacity-0 backdrop-blur transition-opacity duration-300 group-hover/preview:opacity-100 sm:block">
          Open Link
        </span>
        <img
          src={image}
          alt={`${title} project preview`}
          width={1536}
          height={1024}
          loading="lazy"
          className="aspect-[3/2] w-full object-cover transition-transform duration-500 sm:group-hover/preview:scale-[1.025]"
        />
      </div>
    );

    if (!href) {
      return <div className="mb-6">{imagePreview}</div>;
    }

    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open GitHub link for ${title}`}
        className="group/preview mb-6 block focus:outline-none focus:ring-2 focus:ring-[#06B6D4] focus:ring-offset-2 focus:ring-offset-[#050505]"
      >
        {imagePreview}
      </a>
    );
  }

  const preview = (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#060812] shadow-[0_18px_50px_-28px_rgba(6,182,212,0.65)] transition-all duration-300 group-hover/preview:border-white/20 group-hover/preview:shadow-[0_22px_60px_-30px_rgba(6,182,212,0.95)]">
    <div className="flex h-8 items-center gap-1.5 border-b border-white/10 px-3">
      <span className="h-2 w-2 rounded-full bg-[#FF5F57]/70" />
      <span className="h-2 w-2 rounded-full bg-[#FEBC2E]/70" />
      <span className="h-2 w-2 rounded-full bg-[#28C840]/70" />
    </div>
    <div className="relative border-b border-white/10 bg-[#091426] px-5 py-5">
      <span className="absolute right-4 top-4 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#94A3B8] opacity-0 transition-opacity duration-300 group-hover/preview:opacity-100">
        Open Link
      </span>
      <div className="absolute left-8 right-8 top-1/2 h-px -translate-y-1/2 bg-gradient-to-r from-transparent via-[#EAB308]/80 to-transparent" />
      <div className="absolute left-1/2 top-2 h-3 w-16 -translate-x-1/2 rounded-full bg-[#EAB308]/70 blur-md" />
      <div className="absolute bottom-2 left-1/2 h-3 w-16 -translate-x-1/2 rounded-full bg-[#EAB308]/50 blur-md" />
      <div className="relative mx-auto max-w-[360px] border-2 border-[#EAB308] bg-[#07111F]/90 px-4 py-2 shadow-[0_0_24px_rgba(234,179,8,0.22)]">
        <p className="text-center font-serif text-xl font-bold leading-tight text-[#67E8F9] drop-shadow-[0_0_10px_rgba(103,232,249,0.45)]">
          {title}
        </p>
      </div>
    </div>
    <div className="grid min-h-[170px] grid-cols-[0.36fr_0.64fr] gap-3 p-4">
      <div className="rounded-xl bg-white/[0.04] p-3">
        <div className="mb-4 h-3 w-20 rounded-full" style={{ background: color }} />
        <div className="space-y-3">
          <div className="h-2 w-full rounded-full bg-[#334155]" />
          <div className="h-2 w-4/5 rounded-full bg-[#334155]" />
          <div className="h-2 w-11/12 rounded-full bg-[#334155]" />
          <div className="h-2 w-2/3 rounded-full bg-[#334155]" />
        </div>
      </div>
      <div className="space-y-3">
        {type === 'portfolio' && (
          <>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
              <div className="mb-3 h-5 w-28 rounded" style={{ background: color }} />
              <div className="mb-2 h-2 w-full rounded-full bg-[#64748B]" />
              <div className="h-2 w-4/5 rounded-full bg-[#64748B]" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              {[46, 72, 58].map((height) => (
                <div key={height} className="rounded-xl border border-white/10 bg-white/[0.04] p-2">
                  <div className="mb-2 rounded-t" style={{ height, background: color }} />
                  <div className="h-2 w-full rounded-full bg-[#64748B]" />
                </div>
              ))}
            </div>
          </>
        )}

        {type === 'crm' && (
          <>
            <div className="grid grid-cols-3 gap-2">
              {['Leads', 'Deals', 'Tasks'].map((item) => (
                <div key={item} className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                  <div className="mb-4 h-2 w-12 rounded-full bg-[#64748B]" />
                  <div className="h-5 w-14 rounded" style={{ background: color }} />
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
              <div className="mb-3 h-2 w-24 rounded-full bg-[#64748B]" />
              <div className="flex items-end gap-2">
                {[38, 55, 42, 70, 60, 84].map((height) => (
                  <span key={height} className="w-full rounded-t" style={{ height, background: color }} />
                ))}
              </div>
            </div>
          </>
        )}

        {type === 'academy' && (
          <>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
              <div className="mb-3 aspect-video rounded-lg bg-white/[0.06]">
                <div className="grid h-full place-items-center">
                  <span className="h-10 w-10 rounded-full" style={{ background: color }} />
                </div>
              </div>
              <div className="h-2 w-3/4 rounded-full bg-[#64748B]" />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                <div className="h-2 w-full rounded-full bg-[#263247]">
                  <div className="h-2 w-3/4 rounded-full" style={{ background: color }} />
                </div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
                <div className="h-2 w-10 rounded-full" style={{ background: color }} />
              </div>
            </div>
          </>
        )}

        {type === 'shop' && (
          <>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((item) => (
                <div key={item} className="rounded-xl border border-white/10 bg-white/[0.04] p-2">
                  <div className="mb-2 aspect-square rounded-lg bg-white/[0.06]" />
                  <div className="mb-2 h-2 w-10 rounded-full bg-[#64748B]" />
                  <div className="h-2 w-8 rounded-full" style={{ background: color }} />
                </div>
              ))}
            </div>
            <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3">
              <div className="flex items-center justify-between">
                <div className="h-2 w-20 rounded-full bg-[#64748B]" />
                <div className="h-7 w-16 rounded-full" style={{ background: color }} />
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  </div>
  );

  if (!href) {
    return <div className="mb-6">{preview}</div>;
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Open GitHub link for ${title}`}
      className="group/preview mb-6 block focus:outline-none focus:ring-2 focus:ring-[#06B6D4] focus:ring-offset-2 focus:ring-offset-[#050505]"
    >
      {preview}
    </a>
  );
};

const Projects = () => {
  const containerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.projects-title', {
        scrollTrigger: { trigger: '.projects-title', start: 'top 85%', toggleActions: 'play none none reverse' },
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.project-card').forEach((card) => {
        gsap.to(card as Element, {
          scrollTrigger: { trigger: card as Element, start: 'top 88%', toggleActions: 'play none none reverse' },
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 1.1,
          ease: 'power3.out',
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const xPct = (x / rect.width - 0.5) * 14;
    const yPct = (y / rect.height - 0.5) * -14;

    gsap.to(card.querySelector('.card-inner'), {
      rotateX: yPct,
      rotateY: xPct,
      duration: 0.5,
      ease: 'power2.out',
    });
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    gsap.to(e.currentTarget.querySelector('.card-inner'), {
      rotateX: 0,
      rotateY: 0,
      duration: 0.8,
      ease: 'elastic.out(1, 0.3)',
    });
  };

  return (
    <section ref={containerRef} id="projects" className="relative w-full py-24 px-6 z-10">
      <ProjectsBackground />
      <div className="max-w-6xl mx-auto">
        <div className="projects-title mb-16 opacity-0 translate-y-10">
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
            Selected <span className="text-gradient-primary">Works.</span>
          </h2>
          <p className="text-[#94A3B8] mt-4 text-lg font-light">
            Software work and college engineering projects, grouped clearly.
          </p>
        </div>

        <div className="space-y-14">
          {projectGroups.map((group) => (
            <div key={group.title}>
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#06B6D4]">
                    {group.eyebrow}
                  </span>
                  <h3 className="mt-2 text-2xl md:text-3xl font-bold text-white tracking-tight">{group.title}</h3>
                </div>
                <p className="max-w-xl text-sm leading-relaxed text-[#94A3B8] font-light">{group.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {group.items.map((project, index) => (
                  <div
                    key={`${group.title}-${project.title}-${index}`}
                    onMouseMove={handleMouseMove}
                    onMouseLeave={handleMouseLeave}
                    className="project-card opacity-0 translate-y-16 scale-95"
                    style={{ perspective: '1200px' }}
                  >
                    <div
                      className="card-inner relative rounded-[24px] overflow-hidden group cursor-pointer border border-[rgba(255,255,255,0.08)] bg-[#0A0A14] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] h-full"
                      style={{ transformStyle: 'preserve-3d', minHeight: group.hasLinks ? '680px' : '430px' }}
                    >
                      <div className="absolute top-0 left-0 w-full h-11 bg-[rgba(255,255,255,0.02)] border-b border-[rgba(255,255,255,0.05)] flex items-center px-5 z-20">
                        <BrowserDots />
                      </div>

                      <div
                        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                        style={{ background: `radial-gradient(circle at center, ${project.color}20 0%, transparent 70%)` }}
                      />
                      <div className="absolute inset-0 opacity-[0.04] bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />

                      <div className="relative z-10 flex flex-col justify-end h-full p-8 pt-16">
                        {group.hasLinks && 'preview' in project && (
                          <ProjectPreview
                            type={project.preview}
                            color={project.color}
                            title={project.title}
                            image={'image' in project ? project.image : undefined}
                            imageLabel={'imageLabel' in project ? project.imageLabel : undefined}
                            imageWords={'imageWords' in project ? project.imageWords : undefined}
                            href={'githubUrl' in project ? project.githubUrl : undefined}
                          />
                        )}
                        <span
                          className="text-xs font-semibold uppercase tracking-widest mb-3"
                          style={{ color: project.color }}
                        >
                          {project.category}
                        </span>
                        <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 tracking-tight">
                          {project.title}
                        </h3>
                        {'subtitle' in project && (
                          <p className="mb-4 text-sm font-semibold text-[#CBD5E1]">{project.subtitle}</p>
                        )}
                        <p className="text-[#94A3B8] text-sm leading-7 mb-6 font-light">
                          {project.description}
                        </p>

                        {group.hasLinks && 'designFocus' in project && (
                          <div className="mb-6 grid grid-cols-1 gap-2 sm:grid-cols-3 md:grid-cols-1 xl:grid-cols-3">
                            {project.designFocus.map((item) => (
                              <div
                                key={item}
                                className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-semibold text-[#CBD5E1]"
                              >
                                {item}
                              </div>
                            ))}
                          </div>
                        )}

                        <div className="flex flex-wrap gap-2 mb-6">
                          {project.tech.map((tech) => (
                            <span
                              key={tech}
                              className="px-3 py-1 rounded-full border border-[rgba(255,255,255,0.1)] bg-[rgba(255,255,255,0.03)] text-xs font-medium text-[#94A3B8]"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {group.hasLinks ? (
                          <div className="mt-auto flex gap-3 items-center">
                            <a
                              href={'githubUrl' in project ? project.githubUrl : GITHUB_URL}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`Open GitHub for ${project.title}`}
                              className="flex items-center gap-2 px-4 py-2 rounded-xl border border-[rgba(255,255,255,0.1)] text-white text-sm font-medium hover:bg-[rgba(255,255,255,0.05)] transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#06B6D4] focus:ring-offset-2 focus:ring-offset-[#050505]"
                            >
                              <FaGithub size={15} /> GitHub
                            </a>
                            <button
                              type="button"
                              disabled
                              aria-label={`${project.title} live demo coming soon`}
                              className="flex cursor-not-allowed items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white opacity-60"
                              style={{ background: project.color }}
                            >
                              <ExternalLink size={15} /> Demo Soon
                            </button>
                          </div>
                        ) : (
                          <div className="mt-auto border-t border-white/10 pt-5">
                            <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#64748B]">
                              Project Summary
                            </span>
                            <div className="mt-2 h-1 w-20 rounded-full" style={{ background: project.color }} />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
