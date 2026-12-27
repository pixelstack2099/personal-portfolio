import { SKILL_GROUPS } from '../data/portfolioData';
import SectionHeading from '../components/SectionHeading';

const SOFT_SKILLS = [
  'Component Architecture',
  'REST API Design',
  'Root-Cause Debugging',
  'Responsive Typography',
  'Git Version Control',
  'Self-Directed Learning',
];

export default function Skills() {
  return (
    <div className="animate-fade-up mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="Capabilities"
        title="Skills & Toolkit"
        description="Technologies I reach for regularly across frontend interfaces, backend APIs, and everyday development workflows."
      />

      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        {SKILL_GROUPS.map((group, idx) => (
          <section
            key={group.title}
            className="rounded-2xl border border-[#d6cec0] bg-[#f5f1e9] p-6 dark:border-[#302e29] dark:bg-[#21201d]"
          >
            <p className="font-mono text-xs text-[#6f695f] dark:text-[#8f8a7f]">
              0{idx + 1}
            </p>
            <h3 className="mt-2 font-serif text-2xl font-medium text-[#35332e] dark:text-[#ddd8cd]">
              {group.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#676258] dark:text-[#a19c91]">
              {group.description}
            </p>

            <div className="mt-7 space-y-4">
              {group.items.map((skill) => (
                <div key={skill.name}>
                  <div className="mb-1.5 flex items-baseline justify-between text-sm">
                    <span className="font-medium text-[#35332e] dark:text-[#ddd8cd]">
                      {skill.name}
                    </span>
                    <span className="font-mono text-xs text-[#6f695f] dark:text-[#8f8a7f]">
                      {skill.level}%
                    </span>
                  </div>
                  <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#ddd6c9] dark:bg-[#2a2925]">
                    <div
                      className="h-full rounded-full bg-[#4a6b5d] transition-all duration-700 dark:bg-[#90ad9f]"
                      style={{ width: `${skill.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Engineering Habits */}
      <section className="mt-12 border-t border-[#d6cec0] pt-10 dark:border-[#302e29]">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#676258] dark:text-[#a19c91]">
          Engineering Habits
        </p>
        <div className="mt-4 flex flex-wrap gap-2.5">
          {SOFT_SKILLS.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#cfc6b7] bg-[#f5f1e9] px-4 py-1.5 text-sm text-[#47433c] dark:border-[#302e29] dark:bg-[#21201d] dark:text-[#dde6df]"
            >
              {item}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
