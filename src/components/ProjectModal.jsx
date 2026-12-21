import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, ArrowUpRight } from 'lucide-react';
import ProjectArtwork from './ProjectArtwork';

export default function ProjectModal({ project, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl glass-panel rounded-3xl overflow-hidden border border-white/12 shadow-[0_30px_90px_rgba(0,0,0,0.85)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-mono text-xs text-reiatsu font-semibold">{project.id}</span>
            <span className="glass-chip-reiatsu px-2.5 py-0.5 rounded-full text-[11px] font-medium text-purple-200 tracking-wide">
              {project.category}
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous project"
              className="p-2 rounded-full glass-chip text-white/70 hover:text-white hover:border-purple-400/50 transition"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next project"
              className="p-2 rounded-full glass-chip text-white/70 hover:text-white hover:border-orange-400/50 transition"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close project"
              className="p-2 rounded-full glass-chip text-white/70 hover:text-white hover:border-white/30 transition ml-1"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* 16:9 artwork preview */}
        <div className="relative aspect-video w-full border-b border-white/10 group overflow-hidden">
          <ProjectArtwork variant={project.variant} id={project.id} />
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8">
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            {project.title}
          </h3>
          <p className="text-sm font-mono uppercase tracking-[0.18em] text-reiatsu mt-1.5">
            {project.subtitle}
          </p>

          <p className="text-white/70 text-sm sm:text-base leading-relaxed mt-4">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mt-6">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="glass-chip px-3 py-1 rounded-full text-xs text-white/80 font-mono"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center justify-end gap-3">
            {project.url && (
              <a
                href={project.url}
                target="_blank"
                rel="noreferrer"
                className="glass-chip inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium text-white/90 hover:border-purple-400/50 transition"
              >
                <span>Open Project</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
            <a
              href="#contact"
              onClick={onClose}
              className="btn-reiatsu-solid inline-flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold text-white"
            >
              <span>Discuss Project</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
