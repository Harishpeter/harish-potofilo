import { motion } from 'framer-motion';
import { ArrowUpRight, CheckCircle2, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const EMAIL_ADDRESS = 'pharish18102003@email.com';
const EMAIL_LINK = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL_ADDRESS}&su=Portfolio%20Contact&body=Hi%20Harish%2C%0A%0AI%20saw%20your%20portfolio%20and%20would%20like%20to%20connect.`;

const contactLinks = [
  {
    label: 'Email',
    value: EMAIL_ADDRESS,
    href: EMAIL_LINK,
    icon: Mail,
    color: '#38BDF8',
  },
  {
    label: 'GitHub',
    value: 'Harishpeter/Harishpalanisamy',
    href: 'https://github.com/Harishpeter/Harishpalanisamy',
    icon: FaGithub,
    color: '#A855F7',
  },
  {
    label: 'LinkedIn',
    value: 'harishpalanisamy',
    href: 'https://www.linkedin.com/in/harishpalanisamy',
    icon: FaLinkedin,
    color: '#0EA5E9',
  },
];

const availabilityItems = [
  'Internship Opportunities',
  'Full-Time Web Developer Roles',
  'Freelance UI Projects',
];

const ContactBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-[#050505]">
    <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.022)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.022)_1px,transparent_1px)] bg-[size:84px_84px]" />
    <motion.div
      animate={{ x: [0, 80, 0], y: [0, -45, 0] }}
      transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute left-[-12%] top-[12%] h-[42vw] w-[42vw] rounded-full bg-[#38BDF8] opacity-10 blur-[150px]"
    />
    <motion.div
      animate={{ x: [0, -70, 0], y: [0, 55, 0] }}
      transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      className="absolute bottom-[-18%] right-[-8%] h-[48vw] w-[48vw] rounded-full bg-[#A855F7] opacity-12 blur-[170px]"
    />
  </div>
);

const Contact = () => {
  return (
    <section id="contact" className="relative z-10 flex min-h-screen w-full items-center px-6 py-24">
      <ContactBackground />
      <div className="mx-auto w-full max-w-6xl">
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.42fr_0.58fr] lg:items-end">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-xs font-bold uppercase tracking-[0.36em] text-[#38BDF8]">Direct Contact</span>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-6xl">
              Get In <span className="text-gradient-primary">Touch.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ y: 24, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-2xl text-base font-light leading-8 text-[#94A3B8] md:text-lg"
          >
            Have a project, internship opportunity, full-time role, or UI development idea in mind? Reach me directly through email or my professional profiles below.
          </motion.p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {contactLinks.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.a
                key={item.label}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : undefined}
                rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                initial={{ y: 28, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="reactive-card group relative overflow-hidden rounded-[18px] border border-white/10 bg-[#0A0A14]/90 p-6 shadow-[0_22px_70px_-35px_rgba(0,0,0,0.9)] transition-all duration-300 hover:-translate-y-1 hover:border-white/20 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#050505]"
                style={{ '--tw-ring-color': item.color, '--accent': item.color } as React.CSSProperties}
              >
                <div
                  className="absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: `radial-gradient(circle at top right, ${item.color}22, transparent 48%)` }}
                />
                <div className="relative z-10 flex items-start justify-between gap-5">
                  <div
                    className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]"
                    style={{ color: item.color }}
                  >
                    <Icon size={22} />
                  </div>
                  <ArrowUpRight
                    size={20}
                    className="text-[#64748B] transition-all duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-white"
                  />
                </div>
                <div className="relative z-10 mt-6">
                  <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#64748B]">{item.label}</span>
                  <p className="mt-2 break-words text-base font-semibold leading-relaxed text-white">{item.value}</p>
                </div>
              </motion.a>
            );
          })}
        </div>

        <motion.div
          initial={{ y: 28, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          className="reactive-card relative mt-6 overflow-hidden rounded-[22px] border border-white/10 bg-[#0A0A14]/90 p-6 shadow-[0_22px_70px_-35px_rgba(0,0,0,0.9)] md:p-7"
          style={{ '--accent': '#22C55E' } as React.CSSProperties}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,197,94,0.16),transparent_48%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(56,189,248,0.11),transparent_45%)]" />
          <div className="relative z-10 grid gap-6 lg:grid-cols-[0.34fr_0.66fr] lg:items-center">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.28em] text-[#22C55E]">Available For</span>
              <h3 className="mt-3 text-2xl font-bold tracking-tight text-white">Open to work and collaboration</h3>
              <p className="mt-3 text-sm leading-7 text-[#94A3B8]">
                Ready to contribute to frontend, full-stack, and UI-focused product work with clean execution.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {availabilityItems.map((item) => (
                <div
                  key={item}
                  className="reactive-card flex min-h-24 items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4"
                  style={{ '--accent': '#22C55E' } as React.CSSProperties}
                >
                  <span className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl bg-[#22C55E]/10 text-[#22C55E]">
                    <CheckCircle2 size={18} />
                  </span>
                  <p className="text-sm font-semibold leading-6 text-white">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
