"use client";

import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Globe2,
  Database,
  Phone,
  MessageSquare,
  CalendarDays,
  BadgeDollarSign,
} from "lucide-react";
import Image from "next/image";
import clsx from "clsx";

type Plan = {
  title: string;
  coverage: number; // countries
  data: string; // e.g., "20 GB"
  calls?: string; // "200 mins" (optional for data-only)
  texts?: string; // "200 SMS"
  validity: string; // "365 days"
  price: string; // "€78.50"
  featured?: boolean;
  cardImg?: string; // small chip img (optional)
};

const DATA_ONLY: Plan[] = [
  {
    title: "Discover+",
    coverage: 137,
    data: "20 GB",
    validity: "365 days",
    price: "€78.50",
    featured: true,
    cardImg: "/plan-chip.png",
  },
  {
    title: "Discover+",
    coverage: 137,
    data: "10 GB",
    validity: "180 days",
    price: "€69.50",
    cardImg: "/plan-chip.png",
  },
  {
    title: "Discover+",
    coverage: 137,
    data: "5 GB",
    validity: "60 days",
    price: "€44.00",
    cardImg: "/plan-chip.png",
  },
];

const BUNDLE: Plan[] = [
  {
    title: "Discover+",
    coverage: 137,
    data: "20 GB",
    calls: "200 mins",
    texts: "200 SMS",
    validity: "365 days",
    price: "€78.50",
    featured: true,
    cardImg: "/plan-chip.png",
  },
  {
    title: "Discover+",
    coverage: 137,
    data: "10 GB",
    calls: "100 mins",
    texts: "100 SMS",
    validity: "180 days",
    price: "€69.50",
    cardImg: "/plan-chip.png",
  },
  {
    title: "Discover+",
    coverage: 137,
    data: "5 GB",
    calls: "50 mins",
    texts: "50 SMS",
    validity: "60 days",
    price: "€44.00",
    cardImg: "/plan-chip.png",
  },
];

function PricingCards({ plans }: { plans: Plan[] }) {
  return (
    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
      {plans.map((p, idx) => (
        <div
          key={`${p.title}-${idx}`}
          className={clsx(
            "relative rounded-2xl overflow-hidden",
            "shadow-[0_20px_60px_-20px_rgba(0,0,0,0.3)]",
            "border border-white/10",
            // blue gradient like the reference
            "bg-gradient-to-b from-sky-800 via-sky-800/90 to-sky-900 text-white",
            p.featured && "ring-2 ring-primary/70 lg:-translate-y-1"
          )}
        >


          <div className="p-6 pt-12">
            <h3 className="text-xl font-semibold mb-4">{p.title}</h3>

            {/* coverage chip */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-2 rounded-md border border-white/20 px-3 py-1 text-xs tracking-wide">
                <Globe2 className="w-4 h-4" />
                <span className="opacity-90">COVERAGE</span>
                <span className="ml-2 rounded-sm bg-white/10 px-2 py-0.5">
                  {p.coverage} COUNTRIES
                </span>
              </div>
            </div>

            {/* spec rows */}
            <ul className="space-y-4">
              <li className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-3 opacity-90">
                  <Database className="w-4 h-4" />
                  <span>DATA</span>
                </div>
                <span className="font-medium">{p.data}</span>
              </li>

              {"calls" in p && (
                <li className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-3 opacity-90">
                    <Phone className="w-4 h-4" />
                    <span>CALLS</span>
                  </div>
                  <span className="font-medium">{p.calls}</span>
                </li>
              )}

              {"texts" in p && (
                <li className="flex items-center justify-between border-b border-white/10 pb-3">
                  <div className="flex items-center gap-3 opacity-90">
                    <MessageSquare className="w-4 h-4" />
                    <span>TEXTS</span>
                  </div>
                  <span className="font-medium">{p.texts}</span>
                </li>
              )}

              <li className="flex items-center justify-between border-b border-white/10 pb-3">
                <div className="flex items-center gap-3 opacity-90">
                  <CalendarDays className="w-4 h-4" />
                  <span>VALIDITY</span>
                </div>
                <span className="font-medium">{p.validity}</span>
              </li>

              <li className="flex items-center justify-between">
                <div className="flex items-center gap-3 opacity-90">
                  <BadgeDollarSign className="w-4 h-4" />
                  <span>PRICE</span>
                </div>
                <span className="font-semibold">{p.price}</span>
              </li>
            </ul>

            {/* CTA */}
            <div className="mt-6">
              <button
                className={clsx(
                  "w-full rounded-md border px-4 py-2 font-semibold tracking-wide",
                  "bg-white/5 border-white/30 hover:bg-white/10 transition-colors"
                )}
              >
                BUY NOW
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ClientPricingTabs() {
  return (
    <Tabs defaultValue="bundle" className="w-full">
      <div className="flex justify-center">
        <TabsList className="rounded-full bg-muted px-1 py-1">
          <TabsTrigger value="data" className="rounded-full px-5">
            Data
          </TabsTrigger>
          <TabsTrigger value="bundle" className="rounded-full px-5">
            Data / Calls / Texts
          </TabsTrigger>
        </TabsList>
      </div>

      <TabsContent value="data">
        <PricingCards plans={DATA_ONLY} />
      </TabsContent>

      <TabsContent value="bundle">
        <PricingCards plans={BUNDLE} />
      </TabsContent>
    </Tabs>
  );
}
