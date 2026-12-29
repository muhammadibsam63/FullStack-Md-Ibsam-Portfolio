import type { ReactNode } from "react";

export default function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-8 md:flex-row md:items-end md:justify-between ${className}`}>
      <div className="max-w-3xl">
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="display anim-row mt-6 text-[clamp(2.1rem,5vw,4.4rem)]">{title}</h2>
        <span aria-hidden className="anim-rule mt-6 block h-px w-24 bg-[linear-gradient(90deg,#e11d48,transparent)]" />
        {description ? (
          <p className="mt-5 max-w-[54ch] text-[15px] leading-relaxed text-muted">{description}</p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
