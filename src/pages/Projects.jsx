import { useMemo, useState } from 'react';
import { Search, X, FolderSearch } from 'lucide-react';
import { PROJECTS, PROJECT_CATEGORIES } from '../data/portfolioData';
import SectionHeading from '../components/SectionHeading';
import ProjectCard from '../components/ProjectCard';

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [query, setQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCat =
        selectedCategory === 'All' || project.category === selectedCategory;
      const matchesSearch =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.tagline.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, query]);

  return (
    <div className="animate-fade-up mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="Work"
        title="Projects & Case Studies"
        description="Selected MERN stack and frontend applications. Open any project for its problem, architecture, and key features."
      />

      {/* Filter Row */}
      <div className="mt-10 flex flex-col gap-4 border-b border-[#d6cec0] pb-6 sm:flex-row sm:items-center sm:justify-between dark:border-[#302e29]">
        <div
          role="group"
          aria-label="Filter projects by category"
          className="flex flex-wrap gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#3f5349] text-[#f5f1e9] dark:bg-[#ddd8cd] dark:text-[#171614]'
                    : 'border border-[#cfc6b7] bg-[#f5f1e9] text-[#676258] hover:border-[#4a6b5d] hover:text-[#35332e] dark:border-[#302e29] dark:bg-[#21201d] dark:text-[#a19c91] dark:hover:border-[#90ad9f] dark:hover:text-[#ddd8cd]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8c867a]" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by title or stack..."
            aria-label="Search projects"
            className="w-full rounded-full border border-[#cfc6b7] bg-[#f5f1e9] py-2 pl-10 pr-9 text-sm text-[#35332e] outline-none transition-colors focus:border-[#4a6b5d] dark:border-[#302e29] dark:bg-[#21201d] dark:text-[#ddd8cd] dark:placeholder:text-[#6f695f] dark:focus:border-[#90ad9f]"
          />
          {query ? (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[#8c867a] hover:text-[#35332e] dark:hover:text-[#ddd8cd]"
            >
              <X className="h-4 w-4" />
            </button>
          ) : null}
        </div>
      </div>

      {/* Grid */}
      {filteredProjects.length ? (
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      ) : (
        <div className="mt-12 flex flex-col items-center justify-center rounded-2xl border border-dashed border-[#d6cec0] bg-[#f5f1e9]/70 px-6 py-16 text-center dark:border-[#302e29] dark:bg-[#21201d]/60">
          <FolderSearch className="h-9 w-9 text-[#8c867a]" />
          <h3 className="mt-3 font-serif text-xl font-medium text-[#35332e] dark:text-[#ddd8cd]">
            No matching projects
          </h3>
          <p className="mt-1 text-sm text-[#676258] dark:text-[#a19c91]">
            Try clearing the search query or selecting another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setQuery('');
            }}
            className="mt-5 cursor-pointer rounded-full bg-[#3f5349] px-5 py-2 text-sm font-medium text-[#f5f1e9] hover:bg-[#4a6b5d] dark:bg-[#ddd8cd] dark:text-[#171614]"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
