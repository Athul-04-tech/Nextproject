const tools = ["SolidWorks", "Autodesk Inventor", "Solid Edge", "CATIA", "STEP", "IGES", "Parasolid", "STL"];

export function TrustBar() {
  const marqueeItems = [...tools, ...tools];

  return (
    <section className="border-y border-gray-200 bg-white py-5" aria-label="Trusted tools and formats">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-wide text-brand-gray">TRUSTED TOOLS & FORMATS WE WORK WITH</p>
        <div className="scrollbar-hide mt-4 overflow-x-auto">
          <div className="flex min-w-max gap-3 md:min-w-0 md:flex-wrap">
            <div className="flex animate-marquee gap-3 md:animate-none md:flex-wrap">
              {marqueeItems.map((tool, index) => (
                <span
                  key={`${tool}-${index}`}
                  className="rounded-full border border-gray-200 px-4 py-2 text-sm font-semibold text-brand-dark"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
