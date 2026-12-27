import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function ProjectCard({ project }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#d6cec0] bg-[#f5f1e9] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#b5ab9b] hover:shadow-[0_12px_28px_-20px_rgba(53,51,46,0.22)] dark:border-[#302e29] dark:bg-[#21201d] dark:hover:border-[#4c4942]">
      {/* Editorial Paper Cover */}
      <Link
        to={`/projects/${project.slug}`}
        className={`relative flex h-44 flex-col justify-between p-6 transition-colors ${project.coverClass}`}
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs tracking-wider opacity-70">
            {project.indexLabel || '—'} / {project.year}
          </span>
          <span className="rounded-full border border-current/20 px-2.5 py-0.5 text-[11px] font-medium opacity-80">
            {project.category}
          </span>
        </div>

        <div>
          <span className={`mb-2.5 block h-[2px] w-8 ${project.accentBar}`} />
          <h3 className="font-serif text-2xl font-medium leading-snug tracking-tight">
            {project.title}
          </h3>
        </div>
      </Link>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <p className="line-clamp-3 text-sm leading-relaxed text-[#676258] dark:text-[#a19c91]">
          {project.tagline}
        </p>

        {/* Quiet Stack List */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-[#e8e2d7] px-2 py-0.5 font-mono text-[11px] text-[#524d45] dark:bg-[#2a2925] dark:text-[#c2bdb2]"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 ? (
            <span className="rounded-md bg-[#e8e2d7] px-2 py-0.5 font-mono text-[11px] text-[#6f695f] dark:bg-[#2a2925] dark:text-[#928d82]">
              +{project.techStack.length - 4}
            </span>
          ) : null}
        </div>

        {/* Footer */}
        <div className="mt-6 flex items-center justify-between border-t border-[#e0d9cc] pt-4 dark:border-[#302e29]">
          <Link
            to={`/projects/${project.slug}`}
            className="editorial-link inline-flex items-center gap-1 text-sm font-medium text-[#35332e] dark:text-[#ddd8cd]"
          >
            Read case study
            <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>

          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.title} GitHub repository`}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-[#d6cec0] text-[#5c574e] transition-colors hover:border-[#4a6b5d] hover:text-[#4a6b5d] dark:border-[#302e29] dark:text-[#a19c91] dark:hover:border-[#90ad9f] dark:hover:text-[#90ad9f]"
            >
              <GithubIcon className="h-3.5 w-3.5" />
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
