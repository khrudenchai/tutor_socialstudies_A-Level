import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, BookOpen, Compass } from 'lucide-react';
import type { StudyResource } from '../data/resources';

interface ResourceCardProps {
  resource: StudyResource;
  isCompleted: boolean;
  onToggleComplete: (id: string) => void;
}

export const ResourceCard: React.FC<ResourceCardProps> = ({
  resource,
  isCompleted,
  onToggleComplete,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(resource.url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback if clipboard permission is unavailable
      setCopied(false);
    }
  };

  const handleToggle = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    onToggleComplete(resource.id);
  };

  return (
    <article
      className="group relative flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 sm:p-7 transition-all duration-200 ease-out hover:border-[#1E3A8A]/45 hover:shadow-[0_10px_28px_-12px_rgba(30,58,138,0.16)] focus-within:ring-2 focus-within:ring-[#1E3A8A]/40"
    >
      {/* Top metadata row: clean unboxed text with typographic separators */}
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-slate-500">
            <span className="font-mono tabular-nums text-[#1E3A8A] font-semibold">
              {resource.index}
            </span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span className="text-slate-700">{resource.categoryLabel}</span>
            <span aria-hidden="true" className="text-slate-300">
              ·
            </span>
            <span>{resource.platform}</span>
          </div>

          {/* Subtle scholarly graphic mark (non-interactive) */}
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F1F5F9] text-[#1E3A8A] transition-colors duration-150 group-hover:bg-[#1E3A8A] group-hover:text-white"
            aria-hidden="true"
          >
            {resource.category === 'tcas' ? (
              <Compass className="h-4 w-4" />
            ) : (
              <BookOpen className="h-4 w-4" />
            )}
          </div>
        </div>

        {/* Primary clickable stretched link covering the entire card */}
        <h3 className="mt-4 text-lg sm:text-xl font-semibold leading-snug text-slate-900 group-hover:text-[#1E3A8A] transition-colors duration-150">
          <a
            href={resource.url}
            target="_blank"
            rel="noopener noreferrer"
            className="after:absolute after:inset-0 focus:outline-none"
          >
            {resource.title}
          </a>
        </h3>

        <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-slate-600">
          {resource.description}
        </p>

        <div className="mt-4 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
          <span className="font-medium text-slate-700">{resource.subjects}</span>
          <span aria-hidden="true" className="text-slate-300">
            /
          </span>
          <span className="font-mono text-slate-500 truncate max-w-[240px]">
            {resource.domain}
          </span>
        </div>
      </div>

      {/* Card Footer separated by hairline divider */}
      <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] whitespace-nowrap shrink-0">
          <span>เปิดลิงค์ติว</span>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>

        <div className="relative z-10 flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleToggle}
            aria-pressed={isCompleted}
            className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] ${
              isCompleted
                ? 'bg-emerald-50 text-emerald-800 hover:bg-emerald-100'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
            }`}
          >
            <Check className={`h-3.5 w-3.5 ${isCompleted ? 'opacity-100' : 'opacity-40'}`} />
            <span>{isCompleted ? 'ทบทวนแล้ว' : 'บันทึกว่าติวแล้ว'}</span>
          </button>

          <button
            type="button"
            onClick={handleCopy}
            aria-label={`คัดลอกลิงค์ ${resource.shortLabel}`}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-slate-600 hover:bg-slate-100 hover:text-slate-900 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A]"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-700" />
                <span className="text-emerald-800">คัดลอกแล้ว</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>คัดลอกลิงค์</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
};
