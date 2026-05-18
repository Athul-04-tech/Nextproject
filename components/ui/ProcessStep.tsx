import type { LucideIcon } from "lucide-react";

type ProcessStepProps = {
  number: number;
  icon: LucideIcon;
  title: string;
  body: string;
};

export function ProcessStep({ number, icon: Icon, title, body }: ProcessStepProps) {
  return (
    <article className="relative flex gap-4 lg:block">
      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-brand-teal text-lg font-bold text-white">
        {number}
      </div>
      <div className="lg:mt-5">
        <Icon className="h-8 w-8 text-brand-teal" aria-hidden="true" />
        <h3 className="mt-3 font-heading text-2xl font-bold text-brand-dark">{title}</h3>
        <p className="mt-2 leading-7 text-brand-gray">{body}</p>
      </div>
    </article>
  );
}
