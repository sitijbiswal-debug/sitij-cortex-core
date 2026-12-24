import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolioData';
import { filterProjects } from '../utils/portfolio';

interface ProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function Projects({ onSelectProject }: ProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const visibleProjects = useMemo(
    () => filterProjects(PROJECTS, activeCategory),
    [activeCategory],
  );

  const handleImageError = (id: string) => {
    setFailedImages((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <section id="projects" className="border-b border-white/10 bg-[#0c0d11] py-20 md:py-28">
      <div className="mx-auto max-w-[1280px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-[12px] text-[#d97aa5]">03. Selected Work</p>
            <h2 className="mt-4 text-[clamp(2rem,4vw,3.25rem)] leading-[1.06] font-bold tracking-[-0.035em] text-[#f2f2f4] [text-wrap:balance]">
              Small steps. <span className="text-[#8a8d96]">Real projects.</span>
            </h2>
          </div>

          {/* Interactive filter segmented control */}
          <div
            role="tablist"
            aria-label="Filter projects by domain"
            className="flex flex-wrap items-center gap-1 self-start rounded-xl bg-[#13151b] p-1 lg:self-auto"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] whitespace-nowrap rounded-lg px-4 py-2 text-[13px] font-medium transition-colors duration-200 ${
                    isSelected
                      ? 'bg-[#f2f2f4] text-[#08090b]'
                      : 'text-[#a5a8b2] hover:text-[#f2f2f4]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced grid: 1 wide featured project + 2x2 grid when showing All */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-2">
          {visibleProjects.map((project, idx) => {
            const isFeaturedWide = activeCategory === 'All' && idx === 0;
            const imgBroken = Boolean(failedImages[project.id]);

            return (
              <article
                key={project.id}
                className={`group flex flex-col ${
                  isFeaturedWide ? 'md:col-span-2 md:grid md:grid-cols-[1.25fr_0.75fr] md:gap-10 md:items-center' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Inspect project details for ${project.title}`}
                  className={`relative block w-full overflow-hidden rounded-xl border border-white/10 bg-[#13151b] text-left transition-colors duration-200 hover:border-[#c24d83]/60 ${
                    isFeaturedWide ? 'aspect-[16/9]' : 'aspect-[4/3]'
                  }`}
                >
                  {!imgBroken ? (
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => handleImageError(project.id)}
                      className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${
                        project.imageClassName ?? ''
                      }`}
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#191b22] to-[#0c0d11] p-6 text-center">
                      <span className="font-mono text-xs text-[#d97aa5]">{project.index}</span>
                      <span className="mt-2 text-lg font-semibold text-[#f2f2f4]">
                        {project.title}
                      </span>
                    </div>
                  )}
                </button>

                <div className={isFeaturedWide ? 'mt-6 md:mt-0' : 'mt-6 flex flex-1 flex-col'}>
                  <div className="flex items-center gap-2.5 font-mono text-[12px] text-[#9fa2ac]">
                    <span className="tabular-nums text-[#d97aa5]">{project.index}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.domainLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="mt-3 text-[24px] leading-[1.2] font-bold tracking-[-0.025em] text-[#f2f2f4] md:text-[28px]">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="text-left transition-colors hover:text-[#d97aa5]"
                    >
                      {project.title}
                    </button>
                  </h3>

                  <p className="mt-3 max-w-[56ch] text-[15px] leading-[1.7] text-[#a5a8b2]">
                    {project.summary}
                  </p>

                  {/* Unboxed stack metadata with typographic separators */}
                  <p className="mt-4 font-mono text-[12px] leading-[1.7] text-[#8a8d96]">
                    {project.stack.join(' · ')}
                  </p>

                  <div className={`mt-6 flex flex-wrap items-center gap-6 ${isFeaturedWide ? '' : 'mt-auto pt-6'}`}>
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-1 border-b border-white/30 pb-1 text-[13px] font-medium text-[#f2f2f4] transition-colors hover:border-[#d97aa5] hover:text-[#d97aa5]"
                    >
                      <span>Project details</span>
                    </button>

                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 pb-1 text-[13px] font-medium text-[#b5b7bf] transition-colors hover:text-[#f2f2f4]"
                    >
                      <span>{project.repoLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {visibleProjects.length === 0 && (
          <div className="mt-12 rounded-xl border border-white/10 p-10 text-center">
            <p className="text-[15px] text-[#b5b7bf]">No projects match this filter yet.</p>
          </div>
        )}
      </div>
    </section>
  );
}
