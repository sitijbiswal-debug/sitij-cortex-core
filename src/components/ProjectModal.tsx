import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm md:p-8"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative max-h-[90vh] w-full max-w-[820px] overflow-y-auto rounded-2xl border border-white/15 bg-[#0e1014]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#08090b]/85 text-[#f2f2f4] backdrop-blur-sm transition-colors hover:border-[#c24d83] hover:text-white"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="aspect-[16/9] max-h-[280px] w-full overflow-hidden border-b border-white/10 bg-[#13151b] sm:max-h-[320px]">
          {!imgFailed ? (
            <img
              src={project.image}
              alt={project.imageAlt}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`h-full w-full object-cover ${project.imageClassName ?? ''}`}
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-lg font-semibold text-[#f2f2f4]">
              {project.title}
            </div>
          )}
        </div>

        <div className="p-6 md:p-9">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[12px] text-[#9fa2ac]">
            <span className="tabular-nums text-[#d97aa5]">{project.index}</span>
            <span aria-hidden="true">·</span>
            <span>{project.domainLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
          </div>

          <h2
            id="project-modal-title"
            className="mt-3 text-[28px] leading-[1.15] font-bold tracking-[-0.03em] text-[#f2f2f4] md:text-[34px]"
          >
            {project.title}
          </h2>

          <p className="mt-4 max-w-[65ch] text-[15px] leading-[1.75] text-[#c0c2cb]">
            {project.overview}
          </p>

          <div className="mt-7 border-t border-white/10 pt-6">
            <h3 className="font-mono text-[12px] text-[#8a8d96]">Key Highlights</h3>
            <ul className="mt-3 space-y-2.5 text-[14px] leading-[1.65] text-[#d5d7df]">
              {project.highlights.map((point) => (
                <li key={point} className="flex gap-3">
                  <span aria-hidden="true" className="text-[#c24d83]">
                    —
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 border-t border-white/10 pt-6">
            <h3 className="font-mono text-[12px] text-[#8a8d96]">Technologies</h3>
            <p className="mt-2 font-mono text-[13px] text-[#d5d7df]">
              {project.stack.join(' · ')}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={project.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#f2f2f4] px-6 py-2.5 text-sm font-semibold text-[#08090b] transition-colors hover:bg-[#c24d83] hover:text-white"
            >
              <span>{project.isDirectRepo ? 'View repository on GitHub' : 'Browse on GitHub'}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] items-center rounded-full border border-white/15 px-6 py-2.5 text-sm font-medium text-[#d5d7df] transition-colors hover:border-white/40 hover:text-white"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
