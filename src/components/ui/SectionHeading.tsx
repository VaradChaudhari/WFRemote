import type { ReactNode } from 'react';

export default function SectionHeading({
  badge,
  title,
  subtitle,
}: {
  badge?: ReactNode;
  title: ReactNode;
  subtitle?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {badge ? <div className="badge mx-auto w-fit">{badge}</div> : null}
      <h2 className="section-title mt-4">{title}</h2>
      {subtitle ? <p className="section-subtitle mx-auto text-center">{subtitle}</p> : null}
    </div>
  );
}

