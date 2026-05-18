import { AlertTriangle, CheckCircle, Zap } from "lucide-react";
import { FeatureCard } from "@/components/ui/FeatureCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

const features = [
  {
    icon: AlertTriangle,
    title: "Stop Struggling with 'Dumb' Files",
    body: "Transform non-editable mesh files into fully parametric, feature-rich CAD models you can modify, iterate, and manufacture."
  },
  {
    icon: Zap,
    title: "Eliminate Downtime from Missing Prints",
    body: "Reverse engineer legacy or worn parts with no original drawings — back in production faster with accurate replacement geometry."
  },
  {
    icon: CheckCircle,
    title: "Zero-Fitment Risk",
    body: "Dimensional validation and tolerance-controlled modeling ensure your parts fit the first time, every time."
  }
];

export function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-28">
      <SectionHeading title="Tailored 3D Solutions for Your Complex Engineering Challenges" />
      <div className="mt-8 space-y-5">
        {features.map((feature) => (
          <FeatureCard key={feature.title} {...feature} />
        ))}
      </div>
    </section>
  );
}
