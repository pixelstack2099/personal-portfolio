import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { PROFILE, NAV_LINKS } from '../data/portfolioData';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#d6cec0] bg-[#e4ddd1]/80 dark:border-[#302e29] dark:bg-[#1b1a17]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <Link
              to="/"
              className="inline-flex items-baseline gap-1 font-serif text-xl font-medium text-[#35332e] dark:text-[#ddd8cd]"
            >
              <span>{PROFILE.name}</span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#4a6b5d] dark:bg-[#90ad9f]" aria-hidden="true" />
            </Link>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[#676258] dark:text-[#a19c91]">
              {PROFILE.shortTagline}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-2 pt-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="editorial-link text-sm text-[#676258] transition-colors hover:text-[#35332e] dark:text-[#a19c91] dark:hover:text-[#ddd8cd]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={PROFILE.social.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#cfc6b7] bg-[#f5f1e9] text-[#5c574e] transition-colors hover:border-[#4a6b5d] hover:text-[#4a6b5d] dark:border-[#302e29] dark:bg-[#21201d] dark:text-[#a19c91] dark:hover:border-[#90ad9f] dark:hover:text-[#90ad9f]"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.social.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#cfc6b7] bg-[#f5f1e9] text-[#5c574e] transition-colors hover:border-[#4a6b5d] hover:text-[#4a6b5d] dark:border-[#302e29] dark:bg-[#21201d] dark:text-[#a19c91] dark:hover:border-[#90ad9f] dark:hover:text-[#90ad9f]"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-[#cfc6b7] bg-[#f5f1e9] text-[#5c574e] transition-colors hover:border-[#4a6b5d] hover:text-[#4a6b5d] dark:border-[#302e29] dark:bg-[#21201d] dark:text-[#a19c91] dark:hover:border-[#90ad9f] dark:hover:text-[#90ad9f]"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-[#d6cec0] pt-6 text-xs text-[#6f695f] sm:flex-row sm:items-center dark:border-[#302e29] dark:text-[#888378]">
          <p>
            © {year} {PROFILE.name}. Thoughtfully built.
          </p>
          <p>React · React Router · Tailwind CSS · Lucide</p>
        </div>
      </div>
    </footer>
  );
}
