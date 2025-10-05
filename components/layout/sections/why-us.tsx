import Image from "next/image";
import { Star } from "lucide-react";

type Benefit = {
  key: string;
  title: string;
  subtitle: string;
  img: string; // public/… path
  review: {
    title: string;
    body: string;
    author: string; // e.g., by John D.
    rating: 1 | 2 | 3 | 4 | 5;
  };
};

const BENEFITS: Benefit[] = [
  {
    key: "instant",
    title: "Instant Connectivity",
    subtitle: "Purchase and use your eSIM from anywhere—no store visit.",
    img: "/why-1.svg", // put your illustration in /public (fallback below if missing)
    review: {
      title: "Lifesaver!",
      body: "I got online within minutes after landing. Bought the plan, scanned the QR, and had fast local data without swapping SIMs.",
      author: "by A. Traveler",
      rating: 5,
    },
  },
  {
    key: "global",
    title: "Global Coverage",
    subtitle: "Connect in 200+ countries and regions around the world.",
    img: "/why-2.svg",
    review: {
      title: "Fantastic experience!",
      body: "Used DariyaCell across multiple countries with seamless connectivity. Great value and super easy activation.",
      author: "by B. Explorer",
      rating: 5,
    },
  },
];

// simple star rating
function Stars({ n = 5 }: { n?: number }) {
  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-4 h-4 ${
            i < n
              ? "text-yellow-500 fill-yellow-500"
              : "text-muted-foreground/40"
          }`}
        />
      ))}
    </div>
  );
}

export function WhyUsSection() {
  return (
    <section
      id="why"
      aria-labelledby="why-title"
      className="container py-16 md:py-24"
    >
      {/* heading */}
      <div className="mb-8 md:mb-12 flex flex-col items-center">
        <h2
          id="why-title"
          className="text-3xl md:text-5xl font-extrabold tracking-tight"
        >
          Why{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5b8cff] via-[#7b5cff] to-primary">
            DariyaCell
          </span>
        </h2>
        <p className="mt-3 text-muted-foreground max-w-2xl text-center">
          Real benefits backed by real experiences — fast setup, reliable global
          coverage, and support you can count on.
        </p>
      </div>

      {/* grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
        {BENEFITS.map((b) => (
          <article
            key={b.key}
            className="rounded-2xl border border-secondary bg-card p-5 md:p-6 shadow-sm"
          >
            {/* top: illustration + titles */}
            <div className="flex flex-col items-center text-center gap-3 md:gap-4">
              <div className="relative w-40 h-28 md:w-48 md:h-32">
                <Image
                  src={b.img}
                  alt={b.title}
                  fill
                  className="object-contain"
                  sizes="(max-width: 768px) 160px, 192px"
                />
              </div>

              <h3 className="text-xl md:text-2xl font-semibold">{b.title}</h3>
              <p className="text-sm md:text-base text-muted-foreground">
                {b.subtitle}
              </p>
            </div>

            {/* testimonial card */}
            <div className="mt-5 md:mt-6 rounded-xl border border-secondary bg-background/60 p-4">
              <div className="flex items-center justify-between mb-2">
                <Stars n={b.review.rating} />
                <span className="text-xs md:text-sm text-muted-foreground">
                  {b.review.author}
                </span>
              </div>
              <h4 className="font-semibold mb-1">{b.review.title}</h4>
              <p className="text-sm text-muted-foreground leading-6">
                {b.review.body}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
