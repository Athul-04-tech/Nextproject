import Image from "next/image";
import { Button } from "@/components/ui/Button";

export function HeroSection() {
  return (
    <section className="bg-brand-dark text-white">
      <div className="mx-auto grid min-h-[90vh] max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <h1 className="font-heading text-5xl font-bold leading-tight text-white sm:text-6xl lg:text-7xl">
            Convert Physical Parts to Production-Ready CAD Models
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-gray-300">
            High-accuracy reverse engineering for manufacturing, mining, and automotive. Get STL to STEP/IGES conversion
            with guaranteed accuracy.
          </p>
          <Button href="#quote-form" className="mt-8 px-7 py-4 text-base">
            Request a Quote →
          </Button>
        </div>
        <div className="relative min-h-[360px] overflow-hidden rounded-xl sm:min-h-[460px] lg:min-h-[620px]">
          <Image
            src="/images/hero-engineering.jpg"
            alt="Engineer sketching technical drawings for reverse engineering and CAD modeling"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
