interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  /** Center-align the heading block (default) or left-align it. */
  align?: 'center' | 'left';
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
}: SectionHeadingProps) {
  const alignment = align === 'center' ? 'items-center text-center' : 'items-start text-left';

  return (
    <div className={`flex max-w-2xl flex-col gap-3 ${alignment} ${align === 'center' ? 'mx-auto' : ''}`}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="font-serif text-3xl leading-tight text-sage-deep sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="text-base leading-relaxed text-charcoal/70">{description}</p>
      )}
    </div>
  );
}
