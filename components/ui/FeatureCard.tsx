import type { LucideIcon } from "lucide-react";

type FeatureCardProps = {
  icon: LucideIcon;
  title: string;
  body: string;
};

export function FeatureCard({ icon: Icon, title, body }: FeatureCardProps) {
  return (
    <article className="flex gap-4 rounded-lg border-l-4 border-brand-teal bg-white p-5 shadow-sm">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-teal/10 text-brand-teal">
        <Icon className="h-6 w-6" aria-hidden="true" />
      </div>
      <div>
        <h3 className="font-heading text-2xl font-bold text-brand-dark">{title}</h3>
        <p className="mt-2 leading-7 text-brand-gray">{body}</p>
      </div>
    </article>
  );
}
