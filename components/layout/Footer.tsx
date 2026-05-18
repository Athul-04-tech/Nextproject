import Image from "next/image";

const quickLinks = [
  { href: "#services", label: "Services" },
  { href: "#industries", label: "Industries" },
  { href: "#process", label: "Process" },
  { href: "#quote-form", label: "Contact" }
];

export function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:px-8">
        <div>
          <Image
            src="/images/logo.png"
            alt="Creatus Technologies logo"
            width={256}
            height={48}
            className="h-12 w-auto rounded-sm bg-white p-1"
          />
          <p className="mt-5 text-gray-300">Precision Reverse Engineering in NSW</p>
        </div>
        <div>
          <h2 className="font-heading text-2xl font-bold">Quick Links</h2>
          <nav className="mt-5 flex flex-col gap-3" aria-label="Footer navigation">
            {quickLinks.map((link) => (
              <a key={link.href} href={link.href} className="text-gray-300 hover:text-brand-teal">
                {link.label}
              </a>
            ))}
          </nav>
        </div>
        <div>
          <h2 className="font-heading text-2xl font-bold">Contact</h2>
          <div className="mt-5 space-y-3 text-gray-300">
            <p>
              <a href="#quote-form" className="hover:text-brand-teal">
                Call Us
              </a>
            </p>
            <p>
              <a href="mailto:info@creatustechnologies.com.au" className="hover:text-brand-teal">
                info@creatustechnologies.com.au
              </a>
            </p>
            <p>ABN 12 345 678 89X</p>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-sm text-gray-400">
        © 2025 Creatus Technologies. All rights reserved.
      </div>
    </footer>
  );
}
