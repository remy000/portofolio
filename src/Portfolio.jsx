import { useCallback, useEffect, useState } from 'react';
import {
  Download, Mail, Phone, MapPin, Linkedin, Github, ExternalLink, Award,
  GraduationCap, ArrowRight, FolderGit2, Sparkles, BookOpen, TrendingUp,
} from 'lucide-react';
import Navbar from './components/Navbar';
import { ParticleField, CursorGlow } from './components/Effects';
import { tiltHandlers, tiltStyle } from './components/tilt';
import {
  personalInfo, navItems, expertise, experience, projects, publications, skills, education, certificates,
} from './data';

const sectionIds = navItems.map((n) => n.id);
const fromHash = () => {
  const id = window.location.hash.slice(1);
  return sectionIds.includes(id) ? id : 'home';
};

/* ---------- Building blocks ---------- */

function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ink-950">
      <div className="absolute -top-40 -left-40 h-[36rem] w-[36rem] animate-blob rounded-full bg-blue-700/25 blur-[120px]" />
      <div className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] animate-blob rounded-full bg-blue-800/25 blur-[120px] [animation-delay:-7s]" />
      <div className="absolute -bottom-40 left-1/3 h-[30rem] w-[30rem] animate-blob rounded-full bg-sky-900/25 blur-[120px] [animation-delay:-14s]" />
    </div>
  );
}

// Glass card: fades in, tilts toward the cursor in 3D and shows a soft spotlight under it.
function Card({ children, className = '', delay = 0, tilt = true, as: Tag = 'div', ...rest }) {
  return (
    <Tag
      {...tiltHandlers(tilt ? 5 : 0)}
      style={{ animationDelay: `${delay}ms`, ...(tilt ? tiltStyle : {}) }}
      className="glass group relative animate-fade-up overflow-hidden rounded-2xl transition-[translate,transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:border-blue-400/30 hover:shadow-2xl hover:shadow-blue-950/30"
      {...rest}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: 'radial-gradient(420px circle at var(--x) var(--y), rgb(59 130 246 / 0.16), transparent 45%)' }}
      />
      <div className={`relative h-full ${className}`}>{children}</div>
    </Tag>
  );
}

function SectionHeader({ eyebrow, title, intro }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="mb-3 inline-flex animate-fade-up items-center gap-2 rounded-full border border-blue-400/20 bg-blue-600/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-blue-300">
        <Sparkles size={12} /> {eyebrow}
      </p>
      <h2 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
        <AnimatedText text={title.split(' ').slice(0, -1).join(' ')} start={80} step={25} />{' '}
        <span className="text-gradient animate-gradient inline-block animate-fade-up [animation-delay:300ms]">
          {title.split(' ').slice(-1)}
        </span>
      </h2>
      {intro && (
        <p className="mt-4 animate-fade-up text-lg leading-relaxed text-slate-400 [animation-delay:200ms]">{intro}</p>
      )}
    </div>
  );
}

function Tag({ children }) {
  return (
    <span className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs font-medium text-slate-300">
      {children}
    </span>
  );
}

function IconBadge({ icon: Icon, size = 22 }) {
  return (
    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-sky-500 text-white shadow-lg shadow-blue-600/25 transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
      <Icon size={size} />
    </div>
  );
}

// Reveals text letter by letter. Words never break in the middle.
function AnimatedText({ text, start = 0, step = 40 }) {
  let n = 0;
  return text.split(' ').map((word, wi, words) => (
    <span key={`${word}-${wi}`}>
      <span className="inline-block whitespace-nowrap">
        {word.split('').map((ch, ci) => (
          <span
            key={ci}
            className="inline-block animate-letter-in"
            style={{ animationDelay: `${start + n++ * step}ms` }}
          >
            {ch}
          </span>
        ))}
      </span>
      {wi < words.length - 1 && ' '}
    </span>
  ));
}

// Types each title out, pauses, deletes it, then types the next one.
function Typewriter({ words }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    const finished = !deleting && text === word;
    const emptied = deleting && text === '';
    const delay = finished ? 1800 : emptied ? 300 : deleting ? 40 : 85;

    const t = setTimeout(() => {
      if (finished) setDeleting(true);
      else if (emptied) {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else setText(word.slice(0, text.length + (deleting ? -1 : 1)));
    }, delay);
    return () => clearTimeout(t);
  }, [text, deleting, index, words]);

  return (
    <span className="inline-flex items-center" aria-label={words.join(', ')}>
      <span className="text-gradient animate-gradient" aria-hidden>
        {text}
      </span>
      <span aria-hidden className="ml-1 inline-block h-[0.9em] w-[3px] animate-blink rounded-full bg-sky-400" />
    </span>
  );
}

function HeroPhoto() {
  return (
    <div className="order-first mx-auto animate-fade-up [animation-delay:200ms] lg:order-none">
      <div
        {...tiltHandlers(12)}
        style={tiltStyle}
        className="relative w-64 transition-transform duration-300 ease-out sm:w-80 lg:w-[23rem] xl:w-[25rem]"
      >
        {/* Pulsing glow behind the photo */}
        <div className="absolute -inset-10 animate-glow rounded-[3rem] bg-gradient-to-tr from-blue-700/50 to-sky-500/30 blur-3xl" />

        {/* Frame: a light travels around the border; a shine sweeps across on hover */}
        <div className="btn-shine relative rounded-[2rem] bg-blue-950/60 p-[3px] shadow-2xl shadow-black/60">
          <div className="absolute top-1/2 left-1/2 aspect-square w-[160%] -translate-x-1/2 -translate-y-1/2 animate-spin-slow bg-[conic-gradient(from_0deg,transparent_0deg,#2563eb_70deg,#bae6fd_100deg,transparent_160deg,transparent_360deg)]" />
          <img
            src={personalInfo.photo}
            alt={personalInfo.name}
            className="relative block aspect-[4/5] w-full rounded-[calc(2rem-3px)] bg-white object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
}

/* ---------- Sections ---------- */

function Home({ go }) {
  const socials = [
    { href: personalInfo.github, icon: Github, label: 'GitHub' },
    { href: personalInfo.linkedin, icon: Linkedin, label: 'LinkedIn' },
    { href: `mailto:${personalInfo.email}`, icon: Mail, label: 'Email' },
  ];

  return (
    <div className="flex min-h-[calc(100vh-9rem)] flex-col justify-center">
      <div className="grid items-center gap-14 lg:grid-cols-[1.25fr_1fr] lg:gap-20 xl:gap-28">
        <div className="text-center lg:text-left">
          <p className="inline-flex animate-fade-up items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-300">
            <MapPin size={14} className="text-sky-400" /> {personalInfo.location}
          </p>
          <h1 className="mt-6 font-display text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-[3.6rem] xl:text-[4rem]">
            <span className="text-slate-300">
              <AnimatedText text="Hi, I'm" start={100} />
            </span>
            <br className="hidden sm:block" /> <AnimatedText text={personalInfo.name} start={400} step={45} />
          </h1>
          <p className="mt-5 h-10 animate-fade-up font-display text-2xl font-semibold [animation-delay:900ms] sm:text-3xl">
            <Typewriter words={personalInfo.titles} />
          </p>
          <p className="mx-auto mt-6 max-w-xl animate-fade-up text-lg leading-relaxed text-slate-400 [animation-delay:1000ms] lg:mx-0">
            {personalInfo.summary}
          </p>

          <div className="mt-9 flex animate-fade-up flex-wrap justify-center gap-3 [animation-delay:1100ms] lg:justify-start">
            <button
              onClick={() => go('projects')}
              className="btn-shine group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/30 transition hover:-translate-y-0.5 hover:shadow-blue-600/50"
            >
              View my work <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </button>
            <a
              href={personalInfo.cv}
              download="Remy_Dukundane_CV.pdf"
              className="btn-shine inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 font-semibold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/10"
            >
              <Download size={18} /> Download CV
            </a>
          </div>

          <div className="mt-7 flex justify-center gap-2 lg:justify-start">
            {socials.map(({ href, icon: Icon, label }, i) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                style={{ animationDelay: `${1250 + i * 100}ms` }}
                className="grid h-11 w-11 animate-pop-in place-items-center rounded-xl border border-white/10 text-slate-400 transition hover:-translate-y-1 hover:border-blue-400/50 hover:bg-blue-600/10 hover:text-white hover:shadow-lg hover:shadow-blue-600/20"
              >
                <Icon size={19} />
              </a>
            ))}
          </div>
        </div>

        <HeroPhoto />
      </div>
    </div>
  );
}

function About() {
  return (
    <>
      <SectionHeader
        eyebrow="About me"
        title="Areas of expertise"
        intro="I work where data, machine learning and software engineering meet: from research and analysis to models and systems running in production."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {expertise.map(({ title, icon, description, tags }, i) => (
          <Card key={title} delay={100 + i * 100} className="flex flex-col p-7">
            <IconBadge icon={icon} size={24} />
            <h3 className="mt-6 mb-3 font-display text-xl font-semibold text-white">{title}</h3>
            <p className="mb-6 flex-1 leading-relaxed text-slate-400">{description}</p>
            <div className="flex flex-wrap gap-2">
              {tags.map((t) => <Tag key={t}>{t}</Tag>)}
            </div>
          </Card>
        ))}
      </div>

      <h3 className="mt-14 mb-6 flex animate-fade-up items-center gap-3 font-display text-2xl font-semibold text-white [animation-delay:350ms]">
        <GraduationCap className="text-blue-300" /> Education
      </h3>
      <div className="grid gap-6 md:grid-cols-2">
        {education.map((edu, i) => (
          <Card key={edu.degree} delay={400 + i * 120} className="p-6">
            <span className="text-sm font-semibold text-sky-300">{edu.period}</span>
            <h4 className="mt-1 font-display text-lg font-semibold text-white">{edu.degree}</h4>
            <p className="mt-1 font-medium text-slate-300">{edu.institution}</p>
            <p className="mt-2 text-slate-400">{edu.details}</p>
          </Card>
        ))}
      </div>
    </>
  );
}

function Experience() {
  const [selected, setSelected] = useState(0);
  const job = experience[selected];

  return (
    <>
      <SectionHeader eyebrow="Career" title="Professional experience" />
      <div className="grid gap-6 lg:grid-cols-[19rem_1fr]">
        {/* Role picker: a scrollable row on mobile, a list on desktop */}
        <div
          role="tablist"
          aria-label="Roles"
          className="-mx-5 flex animate-fade-up gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
        >
          {experience.map((item, i) => {
            const isActive = i === selected;
            return (
              <button
                key={`${item.company}-${item.period}`}
                role="tab"
                aria-selected={isActive}
                onClick={() => setSelected(i)}
                className={`relative w-60 shrink-0 rounded-xl border px-4 py-3 text-left transition duration-300 lg:w-full ${
                  isActive
                    ? 'border-blue-400/40 bg-gradient-to-r from-blue-600/20 to-sky-500/10 shadow-lg shadow-blue-950/30'
                    : 'border-white/5 bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.05]'
                }`}
              >
                <span
                  className={`absolute top-3 bottom-3 left-0 w-0.5 rounded-full bg-gradient-to-b from-blue-400 to-sky-400 transition-opacity ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
                <span className={`block font-semibold ${isActive ? 'text-white' : 'text-slate-300'}`}>{item.company}</span>
                <span className="mt-0.5 block text-sm text-slate-400">{item.role}</span>
                <span className="mt-1 block text-xs text-slate-500">{item.period}</span>
              </button>
            );
          })}
        </div>

        <Card key={selected} tilt={false} className="p-6 sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="font-display text-2xl font-semibold text-white">{job.role}</h3>
              <p className="mt-1 font-medium text-sky-300">
                {job.company} <span className="font-normal text-slate-500">· {job.location}</span>
              </p>
              {job.subtitle && <p className="mt-2 text-sm italic text-slate-400">{job.subtitle}</p>}
            </div>
            <span
              className={`inline-flex w-fit shrink-0 items-center gap-2 rounded-full border px-3 py-1 text-sm ${
                job.current
                  ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300'
                  : 'border-white/10 bg-white/5 text-slate-300'
              }`}
            >
              {job.current && <span className="h-2 w-2 rounded-full bg-emerald-400" />}
              {job.period}
            </span>
          </div>
          <ul className="mt-6 space-y-3 text-slate-300">
            {job.points.map((p, i) => (
              <li
                key={p}
                className="flex animate-fade-up gap-3 leading-relaxed"
                style={{ animationDelay: `${100 + i * 60}ms` }}
              >
                <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-blue-400 to-sky-400" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
            {job.tags.map((t) => <Tag key={t}>{t}</Tag>)}
          </div>
        </Card>
      </div>
    </>
  );
}

function Projects() {
  return (
    <>
      <SectionHeader
        eyebrow="Portfolio"
        title="Selected projects"
        intro="Machine learning, geospatial analysis, LLM applications and full-stack work across fintech, health and agriculture."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p, i) => (
          <Card key={p.title} delay={80 + i * 70} className="flex flex-col p-6">
            <div className="mb-5 flex items-start justify-between">
              <div className="grid h-11 w-11 place-items-center rounded-xl border border-blue-400/20 bg-blue-600/10 text-blue-300 transition group-hover:border-sky-400/40 group-hover:text-sky-300">
                <FolderGit2 size={21} />
              </div>
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${p.title}`}
                  className="text-slate-500 transition hover:text-white"
                >
                  <ExternalLink size={19} />
                </a>
              )}
            </div>
            <p className="text-xs font-semibold uppercase tracking-wider text-sky-400/80">{p.category}</p>
            <h3 className="mt-1.5 mb-3 font-display text-lg font-semibold text-white">{p.title}</h3>
            <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-400">{p.description}</p>
            {p.highlight && (
              <p className="mb-4 flex items-center gap-2 rounded-lg border border-emerald-400/20 bg-emerald-400/10 px-3 py-2 text-sm font-medium text-emerald-300">
                <TrendingUp size={16} className="shrink-0" /> {p.highlight}
              </p>
            )}
            <div className="flex flex-wrap gap-2">
              {p.tags.map((t) => <Tag key={t}>{t}</Tag>)}
            </div>
          </Card>
        ))}
      </div>
      <div className="mt-10 animate-fade-up text-center [animation-delay:700ms]">
        <a
          href={personalInfo.github}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-semibold text-white transition hover:bg-white/10"
        >
          <Github size={18} /> More on GitHub
        </a>
      </div>
    </>
  );
}

function Skills() {
  return (
    <>
      <SectionHeader eyebrow="Toolbox" title="Skills & technologies" />
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {Object.entries(skills).map(([category, items], i) => (
          <Card key={category} delay={100 + i * 90} className="p-6">
            <h3 className="mb-4 font-display text-lg font-semibold text-white">{category}</h3>
            <div className="flex flex-wrap gap-2">
              {items.map((s, j) => (
                <span
                  key={s}
                  style={{ animationDelay: `${250 + i * 90 + j * 35}ms` }}
                  className="animate-pop-in cursor-default rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-sm font-medium text-slate-300 transition duration-200 hover:-translate-y-0.5 hover:border-transparent hover:bg-gradient-to-r hover:from-blue-600 hover:to-sky-500 hover:text-white"
                >
                  {s}
                </span>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

// Shows the author list with Remy's name in bold.
function Authors({ text }) {
  const me = 'R. Dukundane';
  const parts = text.split(me);
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && <strong className="font-semibold text-white">{me}</strong>}
        </span>
      ))}
    </>
  );
}

function Publications() {
  return (
    <>
      <SectionHeader
        eyebrow="Research"
        title="Peer-reviewed publications"
        intro="Research on remote sensing and on fairness in biometric security, published in IEEE journals."
      />
      <div className="space-y-5">
        {publications.map((pub, i) => (
          <Card key={pub.doi} delay={100 + i * 120} tilt={false} className="p-6 sm:p-7">
            <div className="flex flex-col gap-5 sm:flex-row">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-blue-400/20 bg-blue-600/10 text-blue-300">
                <BookOpen size={22} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 text-sm">
                  <span className="rounded-md bg-gradient-to-r from-blue-600 to-sky-500 px-2 py-0.5 text-xs font-bold tracking-wide text-white">
                    IEEE
                  </span>
                  <span className="font-medium text-sky-300">{pub.venue}</span>
                  <span className="text-slate-500">· {pub.details}</span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-white sm:text-xl">{pub.title}</h3>
                <p className="mt-2 text-sm text-slate-400">
                  <Authors text={pub.authors} />
                </p>
                <p className="mt-4 leading-relaxed text-slate-300">{pub.summary}</p>
                <p className="mt-3 text-sm text-slate-400">
                  <span className="font-semibold text-blue-300">My contribution: </span>
                  {pub.contribution}
                </p>
                <a
                  href={`https://doi.org/${pub.doi}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex flex-wrap items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:border-blue-400/40 hover:bg-white/10"
                >
                  Read paper <span className="font-normal text-slate-400">DOI {pub.doi}</span> <ExternalLink size={14} />
                </a>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

function Certificates() {
  return (
    <>
      <SectionHeader eyebrow="Credentials" title="Certifications" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {certificates.map((c, i) => (
          <Card
            key={c.title}
            as="a"
            href={c.link}
            target="_blank"
            rel="noopener noreferrer"
            delay={80 + i * 60}
            className="flex items-start gap-4 p-5"
          >
            <Award size={22} className="mt-0.5 shrink-0 text-blue-300" />
            <div className="flex-1">
              <h3 className="font-semibold leading-snug text-white">{c.title}</h3>
              <p className="mt-1 text-sm text-slate-400">
                {c.issuer} · {c.year}
              </p>
              <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-sky-300">
                Verify credential <ExternalLink size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Card>
        ))}
      </div>
    </>
  );
}

function Contact() {
  const items = [
    { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
    { icon: Phone, label: 'Phone', value: personalInfo.phone, href: personalInfo.phoneHref },
    { icon: Linkedin, label: 'LinkedIn', value: 'Connect on LinkedIn', href: personalInfo.linkedin },
    { icon: Github, label: 'GitHub', value: 'github.com/remy000', href: personalInfo.github },
  ];

  return (
    <div className="grid min-h-[calc(100vh-16rem)] items-center gap-10 lg:grid-cols-2">
      <div>
        <SectionHeader
          eyebrow="Contact"
          title="Let's work together"
          intro="I'm interested in data science, machine learning and software engineering roles and collaborations. The fastest way to reach me is by email."
        />
        <a
          href={`mailto:${personalInfo.email}`}
          className="btn-shine inline-flex animate-fade-up items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-sky-500 px-6 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/30 transition [animation-delay:150ms] hover:-translate-y-0.5 hover:shadow-blue-600/50"
        >
          <Mail size={18} /> Send me an email
        </a>
      </div>
      <div className="grid gap-4">
        {items.map(({ icon, label, value, href }, i) => (
          <Card
            key={label}
            as="a"
            href={href}
            target={href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            delay={120 + i * 90}
            className="flex items-center gap-4 p-5"
          >
            <IconBadge icon={icon} size={20} />
            <div className="min-w-0 flex-1">
              <p className="text-xs uppercase tracking-wider text-slate-500">{label}</p>
              <p className="truncate font-medium text-white">{value}</p>
            </div>
            <ArrowRight size={18} className="text-slate-500 transition group-hover:translate-x-1 group-hover:text-white" />
          </Card>
        ))}
      </div>
    </div>
  );
}

/* ---------- Page ---------- */

export default function Portfolio() {
  const [active, setActive] = useState(fromHash);

  // Keep the active tab in the URL so links and the back button work.
  useEffect(() => {
    const onPop = () => setActive(fromHash());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const go = useCallback((id) => {
    setActive(id);
    window.history.pushState(null, '', id === 'home' ? window.location.pathname : `#${id}`);
    window.scrollTo({ top: 0 });
  }, []);

  const sections = {
    home: <Home go={go} />,
    about: <About />,
    experience: <Experience />,
    projects: <Projects />,
    publications: <Publications />,
    skills: <Skills />,
    certificates: <Certificates />,
    contact: <Contact />,
  };

  return (
    <div className="relative min-h-screen font-sans text-slate-300 antialiased">
      <Background />
      <ParticleField />
      <CursorGlow />
      <Navbar active={active} onSelect={go} />

      <main className="mx-auto max-w-6xl px-5 pt-32 pb-16 sm:px-8 sm:pt-36">
        <div key={active} className="animate-section-in">
          {sections[active]}
        </div>
      </main>
    </div>
  );
}
