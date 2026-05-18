import { SectionHeading } from "@/components/ui/SectionHeading";

const formats = [
  "SolidWorks (.sldprt)",
  "Autodesk Inventor (.ipt)",
  "Solid Edge (.par)",
  "STEP (.step / .stp)",
  "IGES (.igs)",
  "Parasolid (.x_t)"
];

export function CompatibilitySection() {
  return (
    <section className="scroll-mt-28">
      <SectionHeading
        title="Native Files for Your Existing Workflow"
        description="We deliver models directly in the format your team already uses — no conversion headaches, no data loss."
      />
      <div className="mt-8 flex flex-wrap gap-3">
        {formats.map((format) => (
          <span key={format} className="rounded-full bg-brand-teal/10 px-4 py-2 text-sm font-medium text-brand-teal">
            {format}
          </span>
        ))}
      </div>
    </section>
  );
}
