import { FC } from "react";
import { Separator } from "@/components/ui/separator";
import ClientPricingTabs from "@/components/layout/sections/components/pricing-tabs-client";

const SectionTitle: FC = () => (
  <div className="text-center mb-8 md:mb-12">
    <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
      Plans
    </h2>
    <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
      Choose a data-only plan or bundle with calls & texts. Activate in minutes.
    </p>
  </div>
);

export default function PricingSection() {
  return (
    <section id="plans" className="container py-16 md:py-24">
      <SectionTitle />
      <ClientPricingTabs />
      <Separator className="mt-10" />
    </section>
  );
}
