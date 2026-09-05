type Props = {
  label: string;
  caption?: string;
  className?: string;
};

/** Placeholder tile for an archive photo. Replace with <Image> once the real photo is available. */
export default function PhotoPlaceholder({ label, caption, className = "" }: Props) {
  return (
    <figure className={`flex flex-col ${className}`}>
      <div className="relative min-h-[240px] w-full flex-1 overflow-hidden rounded-[18px] border border-[#0d2f61]/10 bg-[linear-gradient(135deg,#eef2f8_0%,#dfe7f3_100%)]">
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-[#0d2f61]/70">
          <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 8a2 2 0 0 1 2-2h2l1.5-2h5L16 6h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V8Z" />
            <circle cx="12" cy="13" r="3.5" />
          </svg>
          <span className="rounded-full border border-[#0d2f61]/20 bg-white/70 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider">
            {label}
          </span>
        </div>
      </div>
      {caption && (
        <figcaption className="mt-3 shrink-0 text-[13px] leading-snug text-slate-500">{caption}</figcaption>
      )}
    </figure>
  );
}
