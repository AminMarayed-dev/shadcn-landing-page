"use client";
import { ChevronsDown, Github, Menu, ExternalLink } from "lucide-react";
import React from "react";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "../ui/sheet";
import { Separator } from "../ui/separator";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "../ui/navigation-menu";
import { Button } from "../ui/button";
import Link from "next/link";
import Image from "next/image";
import { ToggleTheme } from "./toogle-theme";

/** -------------------- Types -------------------- */
type NavItem = {
  label: string;
  href: string;
  external?: boolean; // if true -> open in new tab
  cta?: boolean; // style as primary CTA (e.g., Download App)
};

/**
 * Airalo-like structure for now.
 * Later: just replace hrefs with your own routes without touching the component.
 */
const NAV_ITEMS: NavItem[] = [
  { label: "How it works", href: "#how-it-works" }, // section id
  { label: "Plans", href: "#plans" }, // pricing cards
  { label: "Why Us", href: "#why" }, // benefits/testimonials
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
  // Example external (temporary) – you can remove or point to your app store page later
  {
    label: "Download App",
    href: "https://apps.apple.com/",
    external: true,
    cta: true,
  },
];

/** Optional: small feature preview kept, you can delete later */
const featureList = [
  {
    title: "Instant Activation",
    description: "Install eSIM in minutes with a QR code.",
  },
  {
    title: "Global Coverage",
    description: "Connect in 200+ countries and regions.",
  },
  { title: "24/7 Support", description: "We’re here to help any time." },
];

export const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);



  return (
    <header className="shadow-inner bg-opacity-15 w-[90%] md:w-[70%] lg:w-[75%] lg:max-w-screen-xl top-5 mx-auto sticky border border-secondary z-40 rounded-2xl flex justify-between items-center p-2 bg-card">
      {/* Logo */}
      <Link href="/" className="font-bold text-lg flex items-center">
        <ChevronsDown className="bg-gradient-to-tr border-secondary from-primary via-primary/70 to-primary rounded-lg w-9 h-9 mr-2 border text-white" />
        {/* TODO: replace with your brand later */}
        DariyaCell
      </Link>

      {/* -------- Mobile -------- */}
      <div className="flex items-center lg:hidden">
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild>
            <Menu
              onClick={() => setIsOpen(!isOpen)}
              className="cursor-pointer lg:hidden"
            />
          </SheetTrigger>

          <SheetContent
            side="left"
            className="flex flex-col justify-between rounded-tr-2xl rounded-br-2xl bg-card border-secondary"
          >
            <div>
              <SheetHeader className="mb-4 ml-4">
                <SheetTitle className="flex items-center">
                  <Link
                    href="/"
                    className="flex items-center"
                    onClick={() => setIsOpen(false)}
                  >
                    <ChevronsDown className="bg-gradient-to-tr border-secondary from-primary via-primary/70 to-primary rounded-lg w-9 h-9 mr-2 border text-white" />
                    eSIM
                  </Link>
                </SheetTitle>
              </SheetHeader>

              <div className="flex flex-col gap-1">
                {NAV_ITEMS.map((item) =>
                  item.cta ? (
                    <Button
                      key={item.label}
                      asChild
                      className="justify-start text-base"
                      onClick={() => setIsOpen(false)}
                    >
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link href={item.href}>{item.label}</Link>
                      )}
                    </Button>
                  ) : (
                    <Button
                      key={item.label}
                      onClick={() => setIsOpen(false)}
                      asChild
                      variant="ghost"
                      className="justify-start text-base"
                    >
                      {item.external ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link href={item.href}>{item.label}</Link>
                      )}
                    </Button>
                  )
                )}
              </div>
            </div>

            <SheetFooter className="flex-col sm:flex-col justify-start items-start">
              <Separator className="mb-2" />
              <ToggleTheme />
            </SheetFooter>
          </SheetContent>
        </Sheet>
      </div>

      {/* -------- Desktop -------- */}
      <NavigationMenu className="hidden lg:block mx-auto">
        <NavigationMenuList>


          {/* Main links */}
          <NavigationMenuItem>
            {NAV_ITEMS.filter((i) => !i.cta).map((item) => (
              <NavigationMenuLink key={item.label} asChild>
                {item.external ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base px-2"
                  >
                    <span className="inline-flex items-center gap-1">
                      {item.label}
                      <ExternalLink className="size-3.5 opacity-70" />
                    </span>
                  </a>
                ) : (
                  <Link href={item.href} className="text-base px-2">
                    {item.label}
                  </Link>
                )}
              </NavigationMenuLink>
            ))}
          </NavigationMenuItem>
        </NavigationMenuList>
      </NavigationMenu>

      {/* Right side – theme + CTA + (optional) GitHub */}
      <div className="hidden lg:flex items-center gap-1">
        <ToggleTheme />

        {/* Primary CTA (Download/App or Sign in) */}
        {NAV_ITEMS.filter((i) => i.cta).map((item) => (
          <Button key={item.label} asChild size="sm">
            {item.external ? (
              <a href={item.href} target="_blank" rel="noopener noreferrer">
                {item.label}
              </a>
            ) : (
              <Link href={item.href}>{item.label}</Link>
            )}
          </Button>
        ))}
      </div>
    </header>
  );
};
