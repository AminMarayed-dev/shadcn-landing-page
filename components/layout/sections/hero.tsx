"use client";
import { Button } from "@/components/ui/button";
import { ArrowRight, QrCode } from "lucide-react";
import { useTheme } from "next-themes";
import Image from "next/image";
import Link from "next/link";

export const HeroSection = () => {
  const { theme } = useTheme();

  return (
    <section className="container w-full">
      <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16 mx-auto py-16 md:py-24 lg:py-28">
        {/* Left: Headline & CTAs */}
        <div className="text-left space-y-6">
          <h1 className="max-w-2xl text-4xl md:text-6xl font-extrabold leading-tight tracking-tight">
            Connect the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#5b8cff] via-[#7b5cff] to-primary">
              world
            </span>{" "}
            to yourself.
          </h1>

          <p className="max-w-xl text-lg md:text-xl text-muted-foreground">
            Get online in minutes with eSIM. Buy a plan, scan the QR code, and
            enjoy fast local data in 200+ countries—no physical SIM, no hassle.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button asChild size="lg" className="font-semibold group">
              <Link href="#plans">
                Get eSIM
                <ArrowRight className="ml-2 size-5 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Button>
          </div>
        </div>

        {/* Right: Globe mock + floating card */}
        <div className="relative">
          {/* glow */}
          <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-[85%] h-40 md:h-64 rounded-full bg-primary/40 blur-3xl" />
          <Image
            width={900}
            height={900}
            priority
            className="w-full max-w-[720px] mx-auto rounded-2xl border border-secondary/70 shadow-sm relative"
            src={
              theme === "light"
                ? "/earth.webp"
                : "/earth.webp"
            }
            alt="Global eSIM hero"
          />
          <div className="absolute inset-x-0 bottom-0 h-20 md:h-24 bg-gradient-to-b from-background/0 via-background/40 to-background rounded-b-2xl pointer-events-none" />

          {/* floating helper card (like the upload card in your ref image) */}
          <div className="absolute right-1/2 lg:right-6 bottom-6 translate-x-1/2 lg:translate-x-0">
            <div className="rounded-xl border border-secondary bg-background/80 backdrop-blur-md px-4 py-3 shadow-lg flex items-center gap-2">
              <QrCode className="size-5" />
              <span className="text-sm font-medium">
                Scan QR to install eSIM
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
