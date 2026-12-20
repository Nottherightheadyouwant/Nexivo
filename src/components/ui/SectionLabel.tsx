type SectionLabelProps = {
  index?: string;
  label: string;
  className?: string;
};

export function SectionLabel({ index, label, className = "" }: SectionLabelProps) {
  return (
    <div
      className={`inline-flex items-center gap-2.5 font-mono text-[12px] tracking-[0.09em] text-fg-muted uppercase ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
      {index ? (
        <>
          <span className="text-cobalt-text tabular-nums">{index}</span>
          <span className="text-line-strong" aria-hidden="true">
            /
          </span>
        </>
      ) : null}
      <span>{label}</span>
    </div>
  );
}
