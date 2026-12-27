import { Link } from 'react-router-dom';
import { Briefcase, GraduationCap, MapPin, Mail, Printer, ArrowRight } from 'lucide-react';
import { PROFILE, EXPERIENCE_TIMELINE, EDUCATION } from '../data/portfolioData';
import SectionHeading from '../components/SectionHeading';

export default function About() {
  return (
    <div className="animate-fade-up mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="About"
          title={`Background & approach`}
          description="A concise overview of how I work, what I have built, and where I am headed."
        />
        <button
          type="button"
          onClick={() => window.print()}
          className="no-print inline-flex w-fit cursor-pointer items-center gap-2 rounded-full border border-[#d6cec0] bg-[#f5f1e9] px-4 py-2 text-xs font-medium text-[#35332e] transition-colors hover:border-[#4a6b5d] hover:text-[#4a6b5d] dark:border-[#302e29] dark:bg-[#21201d] dark:text-[#ddd8cd] dark:hover:border-[#90ad9f]"
        >
          <Printer className="h-3.5 w-3.5" />
          Print Resume View
        </button>
      </div>

      {/* Narrative + Sidebar */}
      <div className="mt-12 grid gap-10 border-b border-[#d6cec0] pb-16 lg:grid-cols-12 dark:border-[#302e29]">
        <div className="space-y-5 text-base leading-[1.75] text-[#524e47] lg:col-span-8 dark:text-[#b7b2a7]">
          {PROFILE.aboutSummary.map((paragraph, index) => (
            <p key={index} className={index === 0 ? 'font-serif text-xl leading-relaxed text-[#35332e] dark:text-[#ddd8cd]' : ''}>
              {paragraph}
            </p>
          ))}
        </div>

        <aside className="h-fit rounded-2xl border border-[#d6cec0] bg-[#f5f1e9] p-6 lg:col-span-4 dark:border-[#302e29] dark:bg-[#21201d]">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#dfe7e1] font-serif text-xl font-medium text-[#4a6b5d] dark:bg-[#223029] dark:text-[#90ad9f]">
              {PROFILE.name.charAt(0)}
            </div>
            <div>
              <h3 className="font-serif text-lg font-medium text-[#35332e] dark:text-[#ddd8cd]">
                {PROFILE.name}
              </h3>
              <p className="text-xs font-medium text-[#676258] dark:text-[#a19c91]">{PROFILE.role}</p>
            </div>
          </div>

          <dl className="mt-6 space-y-3 border-t border-[#e0d9cc] pt-5 text-sm dark:border-[#302e29]">
            <div className="flex items-center gap-2.5 text-[#676258] dark:text-[#a19c91]">
              <MapPin className="h-4 w-4 text-[#8c867a]" />
              <dd>{PROFILE.location}</dd>
            </div>
            <div className="flex items-center gap-2.5 text-[#676258] dark:text-[#a19c91]">
              <Mail className="h-4 w-4 text-[#8c867a]" />
              <dd className="truncate">{PROFILE.email}</dd>
            </div>
            <div className="flex items-center gap-2.5 text-[#676258] dark:text-[#a19c91]">
              <Briefcase className="h-4 w-4 text-[#8c867a]" />
              <dd>{PROFILE.availability}</dd>
            </div>
          </dl>

          <Link
            to="/contact"
            className="no-print mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#3f5349] px-4 py-2.5 text-sm font-medium text-[#f5f1e9] transition-colors hover:bg-[#4a6b5d] dark:bg-[#ddd8cd] dark:text-[#171614] dark:hover:bg-[#90ad9f]"
          >
            Get in touch
            <ArrowRight className="h-4 w-4" />
          </Link>
        </aside>
      </div>

      {/* Experience */}
      <section className="mt-16">
        <div className="flex items-center gap-2.5">
          <Briefcase className="h-4 w-4 text-[#4a6b5d] dark:text-[#90ad9f]" />
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#676258] dark:text-[#a19c91]">
            Experience &amp; Journey
          </h3>
        </div>

        <div className="mt-6 divide-y divide-[#d6cec0] border-t border-b border-[#d6cec0] dark:divide-[#302e29] dark:border-[#302e29]">
          {EXPERIENCE_TIMELINE.map((item) => (
            <article
              key={`${item.role}-${item.period}`}
              className="grid gap-4 py-8 md:grid-cols-12"
            >
              <div className="md:col-span-3">
                <p className="font-mono text-xs text-[#6f695f] dark:text-[#8f8a7f]">{item.period}</p>
                <p className="mt-1 text-xs font-medium text-[#4a6b5d] dark:text-[#90ad9f]">
                  {item.type}
                </p>
              </div>
              <div className="md:col-span-9">
                <h4 className="font-serif text-2xl font-medium text-[#35332e] dark:text-[#ddd8cd]">
                  {item.role}
                </h4>
                <p className="mt-0.5 text-sm font-medium text-[#676258] dark:text-[#a19c91]">
                  {item.organization}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#676258] dark:text-[#a19c91]">
                  {item.description}
                </p>
                <ul className="mt-4 space-y-2">
                  {item.highlights.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[#47433c] dark:text-[#cfc9bc]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#4a6b5d] dark:bg-[#90ad9f]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Education */}
      <section className="mt-14">
        <div className="flex items-center gap-2.5">
          <GraduationCap className="h-4 w-4 text-[#4a6b5d] dark:text-[#90ad9f]" />
          <h3 className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#676258] dark:text-[#a19c91]">
            Education
          </h3>
        </div>

        <div className="mt-6 divide-y divide-[#d6cec0] border-t border-b border-[#d6cec0] dark:divide-[#302e29] dark:border-[#302e29]">
          {EDUCATION.map((edu) => (
            <div key={edu.degree} className="grid gap-4 py-8 md:grid-cols-12">
              <div className="md:col-span-3">
                <p className="font-mono text-xs text-[#6f695f] dark:text-[#8f8a7f]">{edu.period}</p>
              </div>
              <div className="md:col-span-9">
                <h4 className="font-serif text-xl font-medium text-[#35332e] dark:text-[#ddd8cd]">
                  {edu.degree}
                </h4>
                <p className="mt-0.5 text-sm font-medium text-[#676258] dark:text-[#a19c91]">
                  {edu.institution}
                </p>
                <p className="mt-2 text-sm text-[#676258] dark:text-[#a19c91]">{edu.details}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
