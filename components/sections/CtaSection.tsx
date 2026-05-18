import { Button } from "@/components/ui/Button";

export function CtaSection() {
  return (
    <section className="rounded-xl bg-brand-teal px-6 py-10 text-white sm:px-8">
      <h2 className="font-heading text-4xl font-bold leading-tight">Ready to Start Your Project?</h2>
      <p className="mt-3 text-lg text-white/90">Get a Rapid Quote Today — fast turnaround, guaranteed accuracy.</p>
      <Button href="#quote-form" variant="secondary" className="mt-7">
        Request a Quote →
      </Button>
    </section>
  );
}
