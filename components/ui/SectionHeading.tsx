type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  level?: "h1" | "h2";
};

export function SectionHeading({ eyebrow, title, description, level = "h2" }: SectionHeadingProps) {
  const Heading = level;

  return (
    <div className="max-w-3xl">
      {eyebrow ? (
        <p className="mb-3 text-sm font-bold uppercase tracking-wide text-brand-teal">{eyebrow}</p>
      ) : null}
      <Heading className="font-heading text-4xl font-bold leading-tight text-brand-dark sm:text-5xl">
        {title}
      </Heading>
      {description ? <p className="mt-5 text-lg leading-8 text-brand-gray">{description}</p> : null}
    </div>
  );
}
