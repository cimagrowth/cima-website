'use client';

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import cimaLogoLightImg from "@/assets/cima-logo-light.png";
import SpecialtyPicker from "@/components/specialty/SpecialtyPicker";
import { AUDIT_CTA_SHORT } from '@/content/audit';

const cimaLogoLight = typeof cimaLogoLightImg === 'string' ? cimaLogoLightImg : cimaLogoLightImg.src;

type NavChild = {
  href: string;
  label: string;
};

type NavGroup = {
  heading: string;
  items: NavChild[];
};

type NavLink = {
  href?: string;
  label: string;
  children?: NavChild[];
  /** Grouped dropdown: headings with their own links, shown in two columns on desktop. */
  groups?: NavGroup[];
};

// The Platform menu is grouped by what a clinic is trying to do. Items without
// their own page yet link to the Map stage that covers them.
const navLinks: NavLink[] = [
  { href: "/map", label: "The Map" },
  {
    label: "Platform",
    groups: [
      {
        heading: "Stop the leak",
        items: [
          { href: "/automation", label: "Automation" },
          { href: "/ai-agent", label: "AI front desk" },
          { href: "/map/first-response", label: "Phone and Voice AI" },
        ],
      },
      {
        heading: "Bring them in",
        items: [
          { href: "/ads", label: "Campaigns and Ads" },
          { href: "/map/get-found", label: "Referral Partners" },
          { href: "/map/advocate-and-return", label: "Reviews" },
        ],
      },
      {
        heading: "Get them ready",
        items: [
          { href: "/consent", label: "Consent and education" },
          { href: "/insurance", label: "Insurance and Payments" },
          { href: "/chart", label: "Patient chart and AI Scribe" },
          { href: "/chartai", label: "Records retrieval" },
        ],
      },
      {
        heading: "Keep them",
        items: [
          { href: "/map/in-treatment", label: "Cycle Coordinator" },
          { href: "/keep", label: "Keep" },
        ],
      },
      {
        heading: "Run the clinic",
        items: [
          { href: "/app", label: "Mobile app" },
          { href: "/map/book-and-show-up", label: "Virtual Visits" },
          { href: "/training", label: "Training" },
          { href: "/product", label: "Everything in GrowthOS" },
        ],
      },
    ],
  },
  {
    label: "Specialties",
    children: [
      { href: "/fertility-clinic-marketing", label: "Fertility & IVF" },
      { href: "/med-spa-marketing", label: "Med spa" },
      { href: "/regenerative-medicine-marketing", label: "Regenerative medicine" },
      { href: "/wellness-marketing", label: "Wellness" },
      { href: "/medical-practice-marketing", label: "Medical practice" },
    ],
  },
  {
    label: "Resources",
    children: [
      { href: "/blog", label: "Blog" },
      { href: "/map#sources", label: "Research" },
      { href: "/speaking", label: "Speaking" },
      { href: "/growth", label: "Clinic Growth Audit" },
    ],
  },
];

/** Every link under a dropdown, grouped or flat. */
const linksUnder = (link: NavLink): NavChild[] =>
  link.groups ? link.groups.flatMap((g) => g.items) : link.children ?? [];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [expandedMobile, setExpandedMobile] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close any open menus on navigation
  useEffect(() => {
    setOpenDropdown(null);
    setExpandedMobile(null);
    setIsMobileMenuOpen(false);
  }, [pathname]);

  const isActive = (path?: string) =>
    !!path && (pathname === path || (path !== "/" && pathname.startsWith(`${path}/`)));

  const isGroupActive = (link: NavLink) =>
    linksUnder(link).some((child) => isActive(child.href));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? "bg-cream/90 backdrop-blur-md border-b border-sand"
          : "bg-transparent"
      }`}
    >
      <div className="container-wide px-4 md:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Animated Logo */}
          <Link href="/" className="flex items-center gap-3 group relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.8, filter: "blur(10px)" }}
              animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
              transition={{
                duration: 0.8,
                ease: [0.16, 1, 0.3, 1],
                delay: 0.1
              }}
              className="relative"
            >
              <img
                src={cimaLogoLight}
                alt="Cima Growth Solutions logo"
                className="h-8 md:h-10 w-auto relative z-10 transition-all duration-300 group-hover:scale-105"
              />
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {navLinks.map((link) =>
              link.children || link.groups ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(link.label)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    aria-haspopup="true"
                    aria-expanded={openDropdown === link.label}
                    onClick={() =>
                      setOpenDropdown(openDropdown === link.label ? null : link.label)
                    }
                    className={`font-ui text-sm font-medium transition-all duration-300 inline-flex items-center gap-1 ${
                      isGroupActive(link)
                        ? "text-teal-deep"
                        : "text-teal-deep/75 hover:text-teal"
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        openDropdown === link.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {openDropdown === link.label && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-3">
                      {link.groups ? (
                        <div className="grid w-[520px] grid-cols-2 gap-x-4 gap-y-3 rounded-xl2 border border-sand bg-cream/95 backdrop-blur-md shadow-card p-4">
                          {link.groups.map((group) => (
                            <div key={group.heading}>
                              <p className="px-3 pb-1 font-ui text-xs font-bold uppercase tracking-[0.08em] text-teal">
                                {group.heading}
                              </p>
                              {group.items.map((child) => (
                                <Link
                                  key={child.label}
                                  href={child.href}
                                  className="block px-3 py-1.5 rounded-lg font-ui text-sm font-medium text-teal-deep/80 transition-colors hover:text-teal-deep hover:bg-sand/40"
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="min-w-[200px] rounded-xl2 border border-sand bg-cream/95 backdrop-blur-md shadow-card p-2">
                          {linksUnder(link).map((child) => (
                            <Link
                              key={child.label}
                              href={child.href}
                              className={`block px-3 py-2 rounded-lg font-ui text-sm font-medium transition-colors ${
                                isActive(child.href)
                                  ? "text-teal-deep bg-sand/50"
                                  : "text-teal-deep/80 hover:text-teal-deep hover:bg-sand/40"
                              }`}
                            >
                              {child.label}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={link.href}
                  href={link.href!}
                  className={`font-ui text-sm font-medium transition-all duration-300 relative ${
                    isActive(link.href)
                      ? "text-teal-deep"
                      : "text-teal-deep/75 hover:text-teal"
                  }`}
                >
                  {link.label}
                  {isActive(link.href) && (
                    <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-clay rounded-full" />
                  )}
                </Link>
              )
            )}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <SpecialtyPicker variant="menu" />
            <Link
              href="/growth"
              className="inline-flex h-11 items-center rounded-btn border-[1.5px] border-teal px-4 font-ui text-sm font-semibold text-teal transition-colors hover:bg-teal/5"
            >
              {AUDIT_CTA_SHORT}
            </Link>
            <Link
              href="/demo"
              className="inline-flex h-11 items-center rounded-btn bg-clay-deep px-5 font-ui text-sm font-semibold text-white transition-colors hover:bg-orange-600"
            >
              Book a demo
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-1">
            <button
              className="p-2.5 text-teal-deep transition-colors hover:text-teal"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`lg:hidden overflow-hidden transition-all duration-300 ${
        isMobileMenuOpen ? "max-h-[900px] opacity-100" : "max-h-0 opacity-0 invisible"
      }`}>
        <nav className="bg-cream border-b border-sand px-4 py-4 flex flex-col gap-1">
          <SpecialtyPicker variant="pills" wrap className="px-3 pb-3" />
          {navLinks.map((link) =>
            link.children || link.groups ? (
              <div key={link.label}>
                <button
                  type="button"
                  aria-expanded={expandedMobile === link.label}
                  onClick={() =>
                    setExpandedMobile(
                      expandedMobile === link.label ? null : link.label
                    )
                  }
                  className={`w-full flex items-center justify-between font-ui text-base font-medium py-3 px-3 rounded-lg transition-colors text-left ${
                    isGroupActive(link)
                      ? "text-teal-deep bg-sand/50"
                      : "text-teal-deep hover:bg-sand/30"
                  }`}
                >
                  {link.label}
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${
                      expandedMobile === link.label ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {expandedMobile === link.label && (
                  <div className="ml-3 mt-1 flex flex-col gap-1 border-l border-sand pl-3">
                    {(link.groups ?? [{ heading: "", items: linksUnder(link) }]).map((group) => (
                      <div key={group.heading || link.label} className="flex flex-col gap-1">
                        {group.heading && (
                          <p className="px-3 pt-2 font-ui text-xs font-bold uppercase tracking-[0.08em] text-teal">
                            {group.heading}
                          </p>
                        )}
                        {group.items.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="font-ui text-base font-medium py-2.5 px-3 rounded-lg transition-colors text-teal-deep hover:bg-sand/30"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <Link
                key={link.href}
                href={link.href!}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`font-ui text-base font-medium py-3 px-3 rounded-lg transition-colors ${
                  isActive(link.href)
                    ? "text-teal-deep bg-sand/50"
                    : "text-teal-deep hover:bg-sand/30"
                }`}
              >
                {link.label}
              </Link>
            )
          )}
          <div className="mt-2 flex flex-col gap-2">
            <Link
              href="/growth"
              onClick={() => setIsMobileMenuOpen(false)}
              className="inline-flex h-12 items-center justify-center rounded-btn border-[1.5px] border-teal font-ui text-base font-semibold text-teal"
            >
              {AUDIT_CTA_SHORT}
            </Link>
            <Link
              href="/demo"
              onClick={() => setIsMobileMenuOpen(false)}
              className="inline-flex h-12 items-center justify-center rounded-btn bg-clay-deep font-ui text-base font-semibold text-white"
            >
              Book a demo
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
