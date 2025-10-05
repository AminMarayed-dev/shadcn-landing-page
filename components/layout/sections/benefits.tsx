// components/sections/BrandsBenefitsSection.tsx
import { Coins, Heart, Headphones } from "lucide-react";

type Feature = {
  title: string;
  subtitle: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
};

const FEATURES: Feature[] = [
  {
    title: "No Quibble Refunds",
    subtitle: "Get your money back if you change your mind.",
    Icon: Coins,
  },
  {
    title: "Trusted Local Networks",
    subtitle:
      "Enjoy priority speeds with a local eSIM plan—no more roaming delays.",
    Icon: Heart,
  },
  {
    title: "Help In A Hurry",
    subtitle: "Speak to us—our team is available and online 24/7.",
    Icon: Headphones,
  },
];

export default function BenefitsSection() {
  return (
    <section id="benefits" className="container py-16 md:py-24">
      {/* Heading */}
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-2xl md:text-4xl font-extrabold tracking-tight">
          We’re Bringing
          <br className="hidden sm:block" />{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5b8cff] via-[#7b5cff] to-primary">
            The Big Brands
          </span>{" "}
          To eSIM
        </h2>
        <p className="mt-3 text-sm md:text-base text-muted-foreground">
          Why risk it with generic own-brand plans? Connect to the #1 local
          network providers in more countries—so your travel eSIM just works.
        </p>
      </div>

      {/* Cards */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
        {FEATURES.map(({ title, subtitle, Icon }) => (
          <article
            key={title}
            className="rounded-2xl border border-secondary bg-card p-6 md:p-7 shadow-sm transition-transform hover:-translate-y-1"
          >
            <div className="flex flex-col items-center text-center gap-4">
              {/* icon bubble */}
              <div className="inline-flex items-center justify-center rounded-full w-14 h-14 md:w-16 md:h-16 bg-primary/10 border border-secondary">
                <Icon className="w-6 h-6 md:w-7 md:h-7 text-primary" />
              </div>

              <h3 className="text-lg md:text-xl font-semibold">{title}</h3>
              <p className="text-sm md:text-base text-muted-foreground">
                {subtitle}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
