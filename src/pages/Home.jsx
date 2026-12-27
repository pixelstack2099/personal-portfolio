import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Code2, Layers, Database } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from '../components/SocialIcons';
import { PROFILE, PROJECTS } from '../data/portfolioData';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';

const CORE_PILLARS = [
  {
    index: '01',
    icon: Code2,
    title: 'Frontend Craft',
    description:
      'Semantic HTML5, considered CSS3 typography, modern JavaScript, React Router, Tailwind CSS, and crisp Lucide icons.',
  },
  {
    index: '02',
    icon: Layers,
    title: 'Thoughtful Systems',
    description:
      'Clean, reusable component hierarchies with responsive mobile-first layouts and calm, predictable interactions.',
  },
  {
    index: '03',
    icon: Database,
    title: 'Full-Stack MERN',
    description:
      'Structured Node.js and Express REST APIs paired with validated MongoDB schemas and aggregation pipelines.',
  },
];

export default function Home() {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 3);

  return (
    <div className="animate-fade-up">
      {/* Editorial Hero */}
      <section className="border-b border-[#d6cec0] dark:border-[#302e29]">
        <div className="mx-auto grid max-w-6xl items-end gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#cfc6b7] bg-[#f5f1e9] px-3.5 py-1.5 text-xs font-medium text-[#4a463f] dark:border-[#302e29] dark:bg-[#21201d] dark:text-[#c7c2b7]">
              <span className="animate-pulse-dot h-2 w-2 rounded-full bg-[#4a6b5d] dark:bg-[#90ad9f]" />
              {PROFILE.availability}
            </div>

            <h1 className="mt-7 font-serif text-4xl font-medium leading-[1.12] tracking-tight text-[#35332e] sm:text-6xl dark:text-[#ddd8cd]">
              {PROFILE.name} — crafting calm, reliable web software{' '}
              <span className="italic text-[#4a6b5d] dark:text-[#90ad9f]">end to end.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#676258] sm:text-lg dark:text-[#a19c91]">
              {PROFILE.heroIntro}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 rounded-full bg-[#3f5349] px-6 py-3 text-sm font-medium text-[#f5f1e9] transition-colors hover:bg-[#4a6b5d] dark:bg-[#ddd8cd] dark:text-[#171614] dark:hover:bg-[#90ad9f]"
              >
                View Selected Work
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#d6cec0] bg-[#f5f1e9] px-6 py-3 text-sm font-medium text-[#35332e] transition-colors hover:border-[#4a6b5d] dark:border-[#34322d] dark:bg-[#21201d] dark:text-[#ddd8cd] dark:hover:border-[#90ad9f]"
              >
                Get in touch
              </Link>
            </div>
          </div>

          {/* Quiet Editorial Profile Index */}
          <aside className="rounded-2xl border border-[#d6cec0] bg-[#f5f1e9] p-6 lg:col-span-4 dark:border-[#302e29] dark:bg-[#21201d]">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6f695f] dark:text-[#8f8a7f]">
              Index / Snapshot
            </p>

            <dl className="mt-5 divide-y divide-[#e0d9cc] text-sm dark:divide-[#302e29]">
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#6f695f] dark:text-[#8f8a7f]">Role</dt>
                <dd className="font-medium text-[#35332e] dark:text-[#ddd8cd]">{PROFILE.role}</dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#6f695f] dark:text-[#8f8a7f]">Primary Stack</dt>
                <dd className="font-mono text-xs text-[#35332e] dark:text-[#ddd8cd]">
                  Mongo · Express · React · Node
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#6f695f] dark:text-[#8f8a7f]">Selected Works</dt>
                <dd className="font-mono text-xs text-[#35332e] dark:text-[#ddd8cd]">
                  {PROJECTS.length} Projects
                </dd>
              </div>
              <div className="flex items-center justify-between py-3">
                <dt className="text-[#6f695f] dark:text-[#8f8a7f]">Links</dt>
                <dd className="flex items-center gap-3 text-[#676258] dark:text-[#a19c91]">
                  <a
                    href={PROFILE.social.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="transition-colors hover:text-[#4a6b5d] dark:hover:text-[#90ad9f]"
                  >
                    <GithubIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={PROFILE.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="transition-colors hover:text-[#4a6b5d] dark:hover:text-[#90ad9f]"
                  >
                    <LinkedinIcon className="h-4 w-4" />
                  </a>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    aria-label="Email"
                    className="transition-colors hover:text-[#4a6b5d] dark:hover:text-[#90ad9f]"
                  >
                    <Mail className="h-4 w-4" />
                  </a>
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* Core Practice Pillars */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 border-b border-[#d6cec0] pb-16 md:grid-cols-3 dark:border-[#302e29]">
          {CORE_PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="flex flex-col">
                <div className="flex items-center justify-between border-b border-[#d6cec0] pb-3 dark:border-[#302e29]">
                  <span className="font-mono text-xs text-[#6f695f] dark:text-[#8f8a7f]">
                    {pillar.index}
                  </span>
                  <Icon className="h-4 w-4 text-[#4a6b5d] dark:text-[#90ad9f]" />
                </div>
                <h3 className="mt-4 font-serif text-xl font-medium text-[#35332e] dark:text-[#ddd8cd]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#676258] dark:text-[#a19c91]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Selected Projects */}
      <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Selected Work"
            title="Recent Internship Projects"
            description="Practical full-stack and frontend applications built with clarity, clean APIs, and responsive interfaces."
          />
          <Link
            to="/projects"
            className="editorial-link inline-flex w-fit shrink-0 items-center gap-1.5 text-sm font-medium text-[#4a6b5d] dark:text-[#90ad9f]"
          >
            See all projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>

      {/* Quiet Editorial Closing Band */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-[#3f5349]/20 bg-[#3f5349] px-6 py-14 text-[#f5f1e9] sm:px-14 sm:py-16 dark:border-[#34423b] dark:bg-[#252f2a]">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#a7c2b3]">
                Available for opportunities
              </p>
              <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">
                Let&apos;s build something thoughtful together.
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#dde6df]">
                Open to internships, junior full-stack roles, and web development collaborations.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-[#ebe5da] px-6 py-3 text-sm font-medium text-[#35332e] transition-colors hover:bg-[#e4ddd0]"
              >
                Start a conversation
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full border border-[#739081] px-6 py-3 text-sm font-medium text-[#edeae2] transition-colors hover:border-[#a7c2b3]"
              >
                About me
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
