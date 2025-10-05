import { Separator } from "@/components/ui/separator";
import {
  ChevronsDownIcon,
  Globe,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
} from "lucide-react";
import Link from "next/link";

/**
 * Footer structure matching the Airalo-style footer.
 * Replace hrefs with your real routes later.
 */

const popularCountries = [
  "United States",
  "United Kingdom",
  "Turkey",
  "China",
  "Japan",
  "United Arab Emirates",
  "France",
  "Italy",
  "Spain",
  "Canada",
];

const partnerWithUs = [
  "Airalo Partner Platform",
  "Affiliate Partners",
  "Distribution Partners",
  "API Partners",
  "Airalo for Business",
];

const aboutUs = [
  "About Airalo",
  "Our Values",
  "Impact",
  "Newsroom",
  "Media Center",
];

const moreInfo = [
  "Help Center",
  "Trust Center",
  "Contact Us",
  "Blog",
  "Referral",
  "Manage cookies",
];

const careers = ["Working at Airalo", "Job Vacancies"];

const policyLinks = [
  { label: "PRIVACY & COOKIE POLICY", href: "#" },
  { label: "TERMS & CONDITIONS", href: "#" },
];

const payments = [
  "VISA",
  "Mastercard",
  "AMEX",
  "UnionPay",
  "PayPal",
  "Alipay",
  "JCB",
];

const FooterLinkGroup = ({
  title,
  items,
}: {
  title: string;
  items: string[];
}) => (
  <div className="flex flex-col gap-2">
    <h3 className="font-bold text-lg">{title}</h3>
    <ul className="space-y-1">
      {items.map((item) => (
        <li key={item}>
          <Link href="#" className="opacity-70 hover:opacity-100">
            {item}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

export const FooterSection = () => {
  const year = new Date().getFullYear();

  return (
    <footer id="footer" className="container py-24 sm:py-32">
      <div className="p-10 bg-card border border-secondary rounded-2xl">
        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 xl:grid-cols-6 gap-x-12 gap-y-8">
          {/* Brand + blurb */}
          <div className="col-span-full xl:col-span-2">
            <Link href="/" className="flex font-bold items-center mb-3">
              <ChevronsDownIcon className="w-9 h-9 mr-2 bg-gradient-to-tr from-primary via-primary/70 to-primary rounded-lg border border-secondary" />
              <h3 className="text-2xl">DariyaCell</h3>
            </Link>
            <p className="text-sm opacity-80 leading-relaxed max-w-md">
              YourBrand is an eSIM store that solves high roaming costs by
              giving you access to 200+ eSIMs globally at affordable prices.
            </p>
          </div>

          {/* Columns */}
          <FooterLinkGroup title="Popular Countries" items={popularCountries} />
          <FooterLinkGroup title="Partner with Us" items={partnerWithUs} />
          <FooterLinkGroup title="About Us" items={aboutUs} />
          <FooterLinkGroup title="More Info" items={moreInfo} />
          <FooterLinkGroup title="Airalo Careers" items={careers} />
        </div>

        <Separator className="my-6" />

        {/* Middle bar: © + policies + language/currency + socials */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Left: copyright */}
          <div className="text-sm opacity-80">&copy; {year} YourBrand</div>

          {/* Center: policy links + language / currency */}
          <div className="flex flex-wrap items-center gap-4">
            {policyLinks.map((l) => (
              <Link
                key={l.label}
                href={l.href}
                className="text-xs tracking-wide opacity-80 hover:opacity-100"
              >
                {l.label}
              </Link>
            ))}

            <span className="mx-1 hidden lg:inline opacity-40">|</span>

            {/* Language / Currency (static for now; wire later) */}
            <div className="flex items-center gap-3 text-sm">
              <span className="inline-flex items-center gap-1 opacity-80">
                <Globe className="w-4 h-4" />
                English
              </span>
              <span className="inline-flex items-center gap-1 opacity-80">
                € EUR
              </span>
            </div>
          </div>

          {/* Right: socials */}
          <div className="flex items-center gap-3">
            <span className="text-sm opacity-80">FOLLOW US:</span>
            <Link
              href="#"
              aria-label="Facebook"
              className="opacity-80 hover:opacity-100"
            >
              <Facebook className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              aria-label="Instagram"
              className="opacity-80 hover:opacity-100"
            >
              <Instagram className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              aria-label="Twitter"
              className="opacity-80 hover:opacity-100"
            >
              <Twitter className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              aria-label="LinkedIn"
              className="opacity-80 hover:opacity-100"
            >
              <Linkedin className="w-5 h-5" />
            </Link>
            <Link
              href="#"
              aria-label="YouTube"
              className="opacity-80 hover:opacity-100"
            >
              <Youtube className="w-5 h-5" />
            </Link>
          </div>
        </div>

        {/* Payments row */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
          {payments.map((p) => (
            <span
              key={p}
              className="px-3 py-1 text-xs rounded-md border border-secondary bg-muted/40"
            >
              {p}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
};
