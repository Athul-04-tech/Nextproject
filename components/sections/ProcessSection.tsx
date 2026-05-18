import { Box, GitMerge, ScanLine } from "lucide-react";
import { ProcessStep } from "@/components/ui/ProcessStep";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    number: 1,
    icon: ScanLine,
    title: "Precision 3D Scanning",
    body: "We use structured light and laser scanning equipment to capture your part geometry with sub-millimetre accuracy."
  },
  {
    number: 2,
    icon: GitMerge,
    title: "Point Cloud Processing",
    body: "Raw scan data is cleaned, aligned, and converted into a high-fidelity mesh ready for CAD reconstruction."
  },
  {
    number: 3,
    icon: Box,
    title: "Parametric Modeling",
    body: "Our engineers rebuild your part as a native parametric model in your preferred CAD format — editable, manufacturable, yours."
  }
];

export function ProcessSection() {
  return (
    <section id="process" className="scroll-mt-28">
      <SectionHeading title="Our 3-Step Reverse Engineering Process" />
      <div className="relative mt-10 grid gap-8 lg:grid-cols-3">
        <div className="absolute left-6 top-6 hidden w-[calc(100%-3rem)] border-t border-dashed border-brand-teal lg:block" />
        {steps.map((step) => (
          <div key={step.title} className="relative bg-white">
            <ProcessStep {...step} />
          </div>
        ))}
      </div>
    </section>
  );
}
