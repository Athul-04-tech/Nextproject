import { Cpu, HardHat, Landmark, Settings } from "lucide-react";
import { IndustryCard } from "@/components/ui/IndustryCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const industries = [
  {
    icon: HardHat,
    title: "Mining & Heavy Industry",
    body: "Scan worn components, underground equipment, and custom fabrications for precise replacement and maintenance planning."
  },
  {
    icon: Cpu,
    title: "Automotive & Aerospace",
    body: "Reverse engineer body panels, engine components, and structural parts with micron-level accuracy."
  },
  {
    icon: Settings,
    title: "Manufacturing",
    body: "Digitise tooling, fixtures, and production parts for quality control, design iteration, and legacy part replication."
  },
  {
    icon: Landmark,
    title: "Architecture & Heritage",
    body: "Capture as-built conditions and heritage structures for BIM integration, restoration, and documentation."
  }
];

export function IndustriesSection() {
  return (
    <section id="industries" className="scroll-mt-28">
      <SectionHeading title="Comprehensive Scan-to-CAD Workflows for Every Industry" />
      <div className="mt-8 grid gap-5 lg:grid-cols-2">
        {industries.map((industry) => (
          <IndustryCard key={industry.title} {...industry} />
        ))}
      </div>
    </section>
  );
}
