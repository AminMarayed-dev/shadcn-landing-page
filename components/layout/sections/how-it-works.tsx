
import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const IMG_EXT = "svg"; 

type Step = {
  n: number;
  title: string;
  desc: string;
  src: string;
};

const STEPS: Step[] = [
  {
    n: 1,
    title: "Download the app",
    desc: "Get the DariyaCell app for iOS or Android.",
    src: `/step-1.${IMG_EXT}`,
  },
  {
    n: 2,
    title: "Choose destination & plan",
    desc: "Pick a country/region and the data, calls or texts you need.",
    src: `/step-2.${IMG_EXT}`,
  },
  {
    n: 3,
    title: "Install your eSIM",
    desc: "Scan the QR code or install manually—no physical SIM required.",
    src: `/step-3.${IMG_EXT}`,
  },
  {
    n: 4,
    title: "Activate & connect",
    desc: "Turn it on in Settings and enjoy fast local data.",
    src: `/step-4.${IMG_EXT}`,
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-title"
      className="container py-16 md:py-24"
    >
      {/* Heading */}
      <div className="text-center mb-10">
        <Badge variant="secondary" className="mb-3">
          How it works
        </Badge>
        <h2
          id="how-it-works-title"
          className="text-3xl md:text-5xl font-extrabold tracking-tight"
        >
          How{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5b8cff] via-[#7b5cff] to-primary">
            DariyaCell eSIM
          </span>{" "}
          Works
        </h2>
        <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
          Get online in minutes. Four simple steps from purchase to connection.
        </p>
      </div>

      {/* Steps grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {STEPS.map((s) => (
          <div
            key={s.n}
            className="group relative rounded-2xl border border-secondary bg-card p-4 shadow-sm transition-transform hover:-translate-y-1"
          >
            {/* step number badge */}
            <div className="absolute -top-3 -left-3 z-10">
              <div className="rounded-full bg-primary text-primary-foreground text-sm font-bold w-8 h-8 flex items-center justify-center border border-secondary shadow">
                {s.n}
              </div>
            </div>

            {/* phone mock image */}
            <div className="relative overflow-hidden rounded-xl border border-secondary bg-background/40">
              {/* subtle glow */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-[80%] h-28 rounded-full bg-primary/30 blur-2xl" />
              <Image
                src={s.src}
                alt={`Step ${s.n}: ${s.title}`}
                width={640}
                height={1280}
                className="relative w-full h-auto"
                priority={s.n === 1}
              />
            </div>

            {/* caption */}
            <div className="mt-4 text-center">
              <h3 className="font-semibold text-lg">{s.title}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
