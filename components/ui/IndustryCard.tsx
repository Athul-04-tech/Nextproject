import type { LucideIcon } from "lucide-react";

type IndustryCardProps = {
  icon: LucideIcon;
  title: string;
  body: string;
};

export function IndustryCard({ icon: Icon, title, body }: IndustryCardProps) {
  return (
    <article className="rounded-xl bg-brand-light p-6 transition-shadow hover:shadow-md">
      <Icon className="h-8 w-8 text-brand-teal" aria-hidden="true" />
      <h3 className="mt-4 font-heading text-2xl font-bold text-brand-dark">{title}</h3>
      <p className="mt-3 leading-7 text-brand-gray">{body}</p>
    </article>
  );
}
