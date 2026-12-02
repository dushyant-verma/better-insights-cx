"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, X, ChevronDown } from "lucide-react";
import { openMarketingPlanModal } from "@/components/forms/LeadModal";
import {
  MegaMenuKey,
  CxMenuItem,
  CxMenuColumn,
  SOLUTIONS_COLUMNS,
  SERVICES_COLUMNS,
  PLATFORMS_COLUMNS,
  CASE_STUDIES_ITEMS,
  RESOURCES_ITEMS,
  COMPANY_ITEMS,
} from "@/lib/cx-navigation";
import "@/styles/shape-header.css";

const TOP_NAV_ITEMS: Array<{ key: MegaMenuKey; label: string; href: string }> = [
  { key: "solutions", label: "Solutions", href: "/solutions" },
  { key: "services", label: "Services", href: "/services" },
  { key: "platforms", label: "Platforms", href: "/technology-engineering" },
  { key: "case-studies", label: "Case Studies", href: "/work" },
  { key: "resources", label: "Resources", href: "/insights" },
  { key: "company", label: "Company", href: "/about" },
];

export function MergedHeader() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Active desktop mega menu state
  const [activeMenu, setActiveMenu] = useState<MegaMenuKey | null>(null);
  const isAnyMegaMenuOpen = activeMenu !== null;

  // Showreel Video Modal state
  const [showreelOpen, setShowreelOpen] = useState(false);

  // Mobile accordion state
  const [mobileExpanded, setMobileExpanded] = useState<MegaMenuKey | null>(null);

  // Hover timeout ref to prevent dropdown flicker
  const hoverTimerRef = useRef<NodeJS.Timeout | null>(null);
  const headerRef = useRef<HTMLElement | null>(null);

  const isServicesActive = pathname?.startsWith("/services");
  const isWorkActive = pathname?.startsWith("/work") || pathname === "/our-work";
  const isCompanyActive =
    pathname === "/about" ||
    pathname === "/culture" ||
    pathname === "/team" ||
    pathname === "/clientele" ||
    pathname === "/our-clientele" ||
    pathname?.startsWith("/careers") ||
    pathname === "/contact" ||
    pathname === "/privacy-policy";
  const isSolutionsActive = pathname === "/solutions";
  const isPlatformsActive =
    pathname?.startsWith("/platforms") ||
    pathname === "/technology-engineering" ||
    pathname === "/crm-integrations";
  const isResourcesActive =
    pathname?.startsWith("/resources") ||
    pathname?.startsWith("/insights") ||
    pathname?.startsWith("/blog");

  const currentActiveItem: MegaMenuKey | null = activeMenu
    ? activeMenu
    : isSolutionsActive
      ? "solutions"
      : isServicesActive
        ? "services"
        : isPlatformsActive
          ? "platforms"
          : isWorkActive
            ? "case-studies"
            : isResourcesActive
              ? "resources"
              : isCompanyActive
                ? "company"
                : null;

  // Scroll detection with requestAnimationFrame
  useEffect(() => {
    let ticking = false;
    const updateScroll = () => {
      setIsScrolled(window.scrollY > 24);
      ticking = false;
    };
    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    updateScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveMenu(null);
    setMobileExpanded(null);
    setShowreelOpen(false);
    document.body.classList.remove("mega-menu-open");
  }, [pathname]);

  // Synchronize body.mega-menu-open class when desktop mega menus open
  useEffect(() => {
    if (isAnyMegaMenuOpen) {
      document.body.classList.add("mega-menu-open");
    } else {
      document.body.classList.remove("mega-menu-open");
    }
    return () => {
      document.body.classList.remove("mega-menu-open");
    };
  }, [isAnyMegaMenuOpen]);

  // Synchronize Lenis and native scroll locking with mobile menu and video modal open state
  useEffect(() => {
    const win = window as Window & {
      lenis?: { stop?: () => void; start?: () => void } | null;
    };
    const isLocked = mobileMenuOpen || showreelOpen;

    if (isLocked) {
      if (typeof win.lenis?.stop === "function") {
        win.lenis.stop();
      }
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
    } else {
      if (typeof win.lenis?.start === "function") {
        win.lenis.start();
      }
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    }

    return () => {
      if (typeof win.lenis?.start === "function") {
        win.lenis.start();
      }
      document.documentElement.style.overflow = "";
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen, showreelOpen]);

  // Keyboard navigation: Escape closes dropdowns and modals
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveMenu(null);
        setMobileMenuOpen(false);
        setShowreelOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Click outside to close desktop dropdowns
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      if (headerRef.current && !headerRef.current.contains(target)) {
        setActiveMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMenuEnter = (key: MegaMenuKey) => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setActiveMenu(key);
  };

  const handleMenuLeave = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 220);
  };

  const closeAllMenus = () => {
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    setActiveMenu(null);
    document.body.classList.remove("mega-menu-open");
  };

  const openCxArchitectModal = () => {
    closeAllMenus();
    setMobileMenuOpen(false);
    openMarketingPlanModal();
  };

  const renderColumnLink = (item: CxMenuItem) => {
    const isActive = pathname === item.href;
    return (
      <Link
        key={item.label}
        href={item.href}
        role="menuitem"
        onClick={closeAllMenus}
        className={`group/col flex items-center justify-between gap-2 px-3 py-2 rounded-xl text-[13px] transition-colors ${
          isActive
            ? "bg-[#CBFC6B]/10 text-[#CBFC6B] font-medium"
            : "text-white/85 hover:bg-white/[0.07] hover:text-[#CBFC6B]"
        }`}
      >
        <span className="leading-snug">{item.label}</span>
        <ArrowUpRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover/col:opacity-100 group-hover/col:translate-x-0 transition-all text-[#CBFC6B] flex-shrink-0" />
      </Link>
    );
  };

  const renderMultiColumnMenu = (
    columns: CxMenuColumn[],
    gridClass: string,
    footer: React.ReactNode
  ) => (
    <div>
      <div className={gridClass}>
        {columns.map((col) => (
          <div key={col.heading} className="flex flex-col">
            <h4 className="px-3 mb-2 text-[11px] font-semibold uppercase tracking-wider text-white/45">
              {col.heading}
            </h4>
            <div className="space-y-0.5">{col.items.map(renderColumnLink)}</div>
          </div>
        ))}
      </div>
      <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 px-3">
        {footer}
      </div>
    </div>
  );

  const renderFeaturedItemList = (items: CxMenuItem[]) => (
    <div className="space-y-1">
      {items.map((item) => {
        const isItemActive = pathname === item.href;
        return (
          <Link
            key={item.label}
            href={item.href}
            role="menuitem"
            onClick={closeAllMenus}
            className={`shape-menu-item group/item ${isItemActive ? "is-item-active" : ""}`}
          >
            <div className="flex flex-col pr-3">
              <span className="text-[14px] font-medium text-white transition-colors group-hover/item:text-[#CBFC6B]">
                {item.label}
              </span>
              {item.desc && (
                <span className="text-[12px] text-white/55 leading-snug mt-0.5">
                  {item.desc}
                </span>
              )}
            </div>
            <svg
              className="w-3 h-3 fill-current shape-item-arrow flex-shrink-0"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 384 512"
              aria-hidden="true"
            >
              <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" />
            </svg>
          </Link>
        );
      })}
    </div>
  );

  const getMobileItemsForMenu = (key: MegaMenuKey): CxMenuItem[] => {
    switch (key) {
      case "solutions":
        return SOLUTIONS_COLUMNS.flatMap((c) => c.items);
      case "services":
        return SERVICES_COLUMNS.flatMap((c) => c.items);
      case "platforms":
        return PLATFORMS_COLUMNS.flatMap((c) => c.items);
      case "case-studies":
        return CASE_STUDIES_ITEMS;
      case "resources":
        return RESOURCES_ITEMS;
      case "company":
        return COMPANY_ITEMS;
    }
  };

  return (
    <>
      {/* SVG Gooey Filter for Primary CTA Button */}
      <svg width="0" height="0" className="absolute hidden pointer-events-none" colorInterpolationFilters="sRGB" aria-hidden="true">
        <defs>
          <filter id="biButtonFilter">
            <feGaussianBlur in="SourceGraphic" stdDeviation="5" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9" result="buttonFilter" />
            <feComposite in="SourceGraphic" in2="buttonFilter" operator="atop" />
            <feBlend in="SourceGraphic" in2="buttonFilter" />
          </filter>
        </defs>
      </svg>

      {/* Invisible Click Catcher to dismiss mega menu on outside click */}
      {isAnyMegaMenuOpen && (
        <div
          className="shape-blur-backdrop"
          onClick={closeAllMenus}
          aria-hidden="true"
        />
      )}

      {/* Main Header Container */}
      <header
        ref={headerRef}
        id="nav"
        className={`shape-header ${isScrolled ? "is-scrolled" : ""}`}
        data-8b-section="navigation"
      >
        <nav
          className="shape-nav__bar relative"
          aria-label="Main Navigation"
        >
          {/* Brand Logo - Left (Official BICX SVG Logo) */}
          <Link
            href="/"
            className="flex items-center flex-shrink-0 transition-opacity hover:opacity-90"
            aria-label="Better Insights Homepage"
            onClick={closeAllMenus}
          >
            <img
              src="/BICX%20Logo/SVG/6.svg"
              alt="Better Insights CX"
              className={`block w-auto object-contain transition-all duration-300 ${
                isScrolled ? "h-[40px] sm:h-[40px]" : "h-[40px] sm:h-[33px]"
              }`}
            />
          </Link>

          {/* Desktop Navigation Links - Centered (6 Primary CX Menus) */}
          <ul
            className="hidden lg:flex items-center justify-center gap-5 xl:gap-7 list-none m-0 p-0 text-[14.5px]"
            role="menubar"
          >
            {TOP_NAV_ITEMS.map((nav) => {
              const isOpen = activeMenu === nav.key;
              return (
                <li
                  key={nav.key}
                  className="relative !static"
                  role="none"
                  onMouseEnter={() => handleMenuEnter(nav.key)}
                  onMouseLeave={handleMenuLeave}
                >
                  <button
                    type="button"
                    onClick={() => setActiveMenu((prev) => (prev === nav.key ? null : nav.key))}
                    className={`shape-nav__link bg-transparent border-0 cursor-pointer whitespace-nowrap ${
                      currentActiveItem === nav.key ? "is-active" : ""
                    }`}
                    aria-haspopup="true"
                    aria-expanded={isOpen}
                    aria-label={`${nav.label} menu`}
                  >
                    <span>{nav.label}</span>
                  </button>

                  {/* 1. SOLUTIONS (4-column Mega Menu — consistent with Services UI) */}
                  {nav.key === "solutions" && isOpen && (
                    <div
                      role="menu"
                      aria-label="Solutions"
                      onMouseEnter={() => handleMenuEnter("solutions")}
                      onMouseLeave={handleMenuLeave}
                      className="shape-mega-menu dark:bg-grayDark-500 w-[960px] max-w-[calc(100vw-2rem)]"
                    >
                      <div className="shape-menu-pointer left-[22%]" aria-hidden="true" />
                      {renderMultiColumnMenu(
                        SOLUTIONS_COLUMNS,
                        "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6",
                        <>
                          <button
                            type="button"
                            onClick={openCxArchitectModal}
                            className="text-[12.5px] text-white/75 hover:text-[#CBFC6B] transition-colors font-medium bg-transparent border-0 p-0 cursor-pointer text-left"
                          >
                            Not sure where to start? Talk to a CX Architect.
                          </button>
                          <button
                            type="button"
                            onClick={openCxArchitectModal}
                            className="text-[12.5px] text-[#CBFC6B] font-semibold hover:underline bg-transparent border-0 p-0 cursor-pointer"
                          >
                            Talk to a CX Architect →
                          </button>
                        </>
                      )}
                    </div>
                  )}

                  {/* 2. SERVICES (2-column Mega Menu) */}
                  {nav.key === "services" && isOpen && (
                    <div
                      role="menu"
                      aria-label="Services"
                      onMouseEnter={() => handleMenuEnter("services")}
                      onMouseLeave={handleMenuLeave}
                      className="shape-mega-menu dark:bg-grayDark-500 w-[760px] max-w-[calc(100vw-2rem)]"
                    >
                      <div className="shape-menu-pointer left-[33%]" aria-hidden="true" />
                      {renderMultiColumnMenu(
                        SERVICES_COLUMNS,
                        "grid grid-cols-1 md:grid-cols-2 gap-6",
                        <>
                          <Link
                            href="/services"
                            onClick={closeAllMenus}
                            className="text-[12.5px] text-white/75 hover:text-[#CBFC6B] transition-colors font-medium"
                          >
                            View all Services →
                          </Link>
                          <button
                            type="button"
                            onClick={openCxArchitectModal}
                            className="text-[12.5px] text-[#CBFC6B] font-semibold hover:underline bg-transparent border-0 p-0 cursor-pointer"
                          >
                            Talk to a CX Architect →
                          </button>
                        </>
                      )}
                    </div>
                  )}

                  {/* 3. PLATFORMS (3-column Mega Menu) */}
                  {nav.key === "platforms" && isOpen && (
                    <div
                      role="menu"
                      aria-label="Platforms"
                      onMouseEnter={() => handleMenuEnter("platforms")}
                      onMouseLeave={handleMenuLeave}
                      className="shape-mega-menu dark:bg-grayDark-500 w-[860px] max-w-[calc(100vw-2rem)]"
                    >
                      <div className="shape-menu-pointer left-[43%]" aria-hidden="true" />
                      {renderMultiColumnMenu(
                        PLATFORMS_COLUMNS,
                        "grid grid-cols-1 md:grid-cols-3 gap-6",
                        <>
                          <button
                            type="button"
                            onClick={openCxArchitectModal}
                            className="text-[12.5px] text-[#CBFC6B] font-medium hover:underline bg-transparent border-0 p-0 cursor-pointer text-left"
                          >
                            Zoho or Salesforce? How we choose the right platform for you →
                          </button>
                          <Link
                            href="/services/crm-integrations"
                            onClick={closeAllMenus}
                            className="text-[12px] text-white/65 hover:text-[#CBFC6B] transition-colors"
                          >
                            CRM & Integrations →
                          </Link>
                        </>
                      )}
                    </div>
                  )}

                  {/* 4. CASE STUDIES Mega Menu */}
                  {nav.key === "case-studies" && isOpen && (
                    <div
                      role="menu"
                      aria-label="Case Studies"
                      onMouseEnter={() => handleMenuEnter("case-studies")}
                      onMouseLeave={handleMenuLeave}
                      className="shape-mega-menu dark:bg-grayDark-500 w-[820px] max-w-[calc(100vw-2rem)]"
                    >
                      <div className="shape-menu-pointer left-[54%]" aria-hidden="true" />
                      <div className="grid grid-cols-12 gap-6 items-stretch">
                        <div className="col-span-7 flex flex-col justify-between pr-2">
                          {renderFeaturedItemList(CASE_STUDIES_ITEMS)}
                        </div>
                        <div className="col-span-5">
                          <Link
                            href="/work"
                            onClick={closeAllMenus}
                            className="shape-promo-card group/promo block"
                            aria-label="Explore all Case Studies"
                          >
                            <div>
                              <div className="flex items-center justify-between mb-1.5">
                                <h4 className="text-[15px] font-semibold text-white group-hover/promo:text-[#CBFC6B] transition-colors">
                                  All Case Studies
                                </h4>
                                <ArrowUpRight className="w-4 h-4 text-white/60 group-hover/promo:text-[#CBFC6B] transition-colors" />
                              </div>
                              <p className="text-[12px] text-white/60 leading-relaxed mb-4">
                                Filter by industry and business need across our Zoho, Salesforce, and custom CX implementations.
                              </p>
                            </div>
                            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden mt-auto">
                              <img
                                src="/images/culture/photo-1531403009284-440f080d1e12.jpg"
                                alt="Better Insights CX Case Studies"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover/promo:scale-105"
                              />
                            </div>
                          </Link>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 5. RESOURCES Mega Menu */}
                  {nav.key === "resources" && isOpen && (
                    <div
                      role="menu"
                      aria-label="Resources"
                      onMouseEnter={() => handleMenuEnter("resources")}
                      onMouseLeave={handleMenuLeave}
                      className="shape-mega-menu dark:bg-grayDark-500 w-[800px] max-w-[calc(100vw-2rem)]"
                    >
                      <div className="shape-menu-pointer left-[64%]" aria-hidden="true" />
                      <div className="grid grid-cols-12 gap-6 items-stretch">
                        <div className="col-span-7 flex flex-col justify-between pr-2">
                          {renderFeaturedItemList(RESOURCES_ITEMS)}
                        </div>
                        <div className="col-span-5">
                          <div
                            onClick={openCxArchitectModal}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") openCxArchitectModal();
                            }}
                            className="shape-promo-card group/res cursor-pointer"
                            aria-label="Talk to a CX Architect"
                          >
                            <div>
                              <div className="flex items-center justify-between mb-1.5">
                                <h4 className="text-[15px] font-semibold text-white group-hover/res:text-[#CBFC6B] transition-colors">
                                  Talk to a CX Architect
                                </h4>
                                <ArrowUpRight className="w-4 h-4 text-white/60 group-hover/res:text-[#CBFC6B] transition-colors" />
                              </div>
                              <p className="text-[12px] text-white/60 leading-relaxed mb-4">
                                Need a tailored roadmap for your CRM, automation, or data architecture? Speak directly with an architect.
                              </p>
                            </div>
                            <div className="mt-auto pt-3 border-t border-white/10 text-[12px] font-semibold text-[#CBFC6B]">
                              Open Requirement Form →
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* 6. COMPANY Mega Menu */}
                  {nav.key === "company" && isOpen && (
                    <div
                      role="menu"
                      aria-label="Company"
                      onMouseEnter={() => handleMenuEnter("company")}
                      onMouseLeave={handleMenuLeave}
                      className="shape-mega-menu dark:bg-grayDark-500 w-[820px] max-w-[calc(100vw-2rem)]"
                    >
                      <div className="shape-menu-pointer left-[73%]" aria-hidden="true" />
                      <div className="grid grid-cols-12 gap-6 items-stretch">
                        <div className="col-span-7 flex flex-col justify-between pr-2">
                          {renderFeaturedItemList(COMPANY_ITEMS)}
                        </div>
                        <div className="col-span-5">
                          <div
                            onClick={() => setShowreelOpen(true)}
                            className="shape-promo-card group/showreel cursor-pointer"
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => {
                              if (e.key === "Enter" || e.key === " ") setShowreelOpen(true);
                            }}
                            aria-label="Watch our Showreel video"
                          >
                            <div>
                              <h4 className="text-[15px] font-semibold text-white group-hover/showreel:text-[#CBFC6B] transition-colors mb-1.5">
                                Watch our Showreel
                              </h4>
                              <p className="text-[12px] text-white/60 leading-relaxed mb-4">
                                Want a snippet of our work and culture in under a minute? We&apos;ve got just the thing for ya...
                              </p>
                            </div>

                            <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden mt-auto">
                              <img
                                src="/images/culture/hero-marketing-team.jpg"
                                alt="Better Insights Showreel"
                                className="w-full h-full object-cover transition-transform duration-500 group-hover/showreel:scale-105"
                              />
                              <div className="absolute bottom-3 left-3 w-9 h-9 rounded-full bg-[#CBFC6B] flex items-center justify-center shadow-lg transition-transform duration-300 group-hover/showreel:scale-110">
                                <svg
                                  className="w-3 h-3 fill-[#101112] ml-0.5 transition-transform duration-300 group-hover/showreel:scale-105"
                                  viewBox="0 0 384 512"
                                  aria-hidden="true"
                                >
                                  <path d="M384 256L0 32v448l384-224z" />
                                </svg>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-4 pt-3.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 px-2">
                        <span className="text-[12.5px] text-white/65">
                          Ready to discuss your CX roadmap?
                        </span>
                        <button
                          type="button"
                          onClick={openCxArchitectModal}
                          className="text-[12.5px] text-[#CBFC6B] font-semibold hover:underline bg-transparent border-0 p-0 cursor-pointer"
                        >
                          Talk to a CX Architect →
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Right Header Section: Primary CTA Button + Client Support */}
          <div className="hidden lg:flex items-center gap-3.5 xl:gap-4 flex-shrink-0">
            <button
              type="button"
              onClick={openCxArchitectModal}
              className="shape-cta-btn"
              aria-label="Talk to a CX Architect"
            >
              <div
                className="shape-cta-filter-wrap"
                style={{ filter: "url(#biButtonFilter)" }}
              >
                <div className="shape-cta-pill">
                  <span>Talk to a CX Architect</span>
                </div>
                <div className="shape-cta-blob" />
              </div>

              <div className="shape-cta-arrow-wrap">
                <svg
                  className="w-3 h-3 fill-current shape-cta-arrow-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 384 512"
                  aria-hidden="true"
                >
                  <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" />
                </svg>
              </div>
            </button>

            {/* Temporarily hidden — uncomment to restore Client Support link in desktop header
            <Link
              href="/contact"
              onClick={closeAllMenus}
              className="text-[12.5px] text-white/70 hover:text-white transition-colors whitespace-nowrap"
            >
              Client Support
            </Link>
            */}
          </div>

          {/* Mobile Hamburger Button */}
          <button
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-full border border-white/20 text-white hover:bg-white/10 transition-colors ml-auto cursor-pointer"
            type="button"
            aria-expanded={mobileMenuOpen}
            aria-controls="menu"
            aria-label="Toggle navigation menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 stroke-current fill-none stroke-2" aria-hidden="true">
              <path d="M4 8h16M4 16h16" />
            </svg>
          </button>
        </nav>

        {/* Mobile Navigation Drawer */}
        <div
          className="menu"
          id="menu"
          data-lenis-prevent
          hidden={!mobileMenuOpen}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation Menu"
        >
          <button
            className="m-icon-btn menu__close cursor-pointer"
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileMenuOpen(false)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <ul className="menu__links m-text-5 space-y-2">
            {TOP_NAV_ITEMS.map((nav) => {
              const isExpanded = mobileExpanded === nav.key;
              const items = getMobileItemsForMenu(nav.key);
              return (
                <li key={nav.key}>
                  <button
                    type="button"
                    className="w-full flex items-center justify-between text-left m-link-2 py-1 bg-transparent border-0 font-inherit cursor-pointer"
                    onClick={() => setMobileExpanded((prev) => (prev === nav.key ? null : nav.key))}
                    aria-expanded={isExpanded}
                  >
                    <span className={currentActiveItem === nav.key ? "text-[#CBFC6B] font-semibold" : ""}>
                      {nav.label}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isExpanded ? "rotate-180 text-[#CBFC6B]" : ""
                      }`}
                    />
                  </button>
                  {isExpanded && (
                    <ul className="pl-4 mt-2 space-y-2 border-l border-white/20 text-sm">
                      {items.map((item) => (
                        <li key={item.label}>
                          <Link
                            href={item.href}
                            className={`block py-1 ${
                              pathname === item.href ? "text-[#CBFC6B] font-semibold" : "text-white/80"
                            }`}
                            onClick={() => setMobileMenuOpen(false)}
                          >
                            {item.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              );
            })}

            {/* Temporarily hidden — uncomment to restore Client Support link in mobile drawer
            <li>
              <Link
                href="/contact"
                className="m-link-2 text-white/75"
                onClick={() => setMobileMenuOpen(false)}
              >
                Client Support
              </Link>
            </li>
            */}
          </ul>

          <div style={{ marginTop: "auto", paddingTop: "2rem", display: "grid", gap: "1rem" }}>
            <button
              type="button"
              className="shape-cta-btn cursor-pointer justify-center"
              onClick={openCxArchitectModal}
              style={{ width: "100%" }}
              aria-haspopup="dialog"
              aria-label="Talk to a CX Architect"
            >
              <div
                className="shape-cta-filter-wrap"
                style={{ filter: "url(#biButtonFilter)" }}
              >
                <div className="shape-cta-pill" style={{ flex: 1, justifyContent: "center" }}>
                  <span>Talk to a CX Architect</span>
                </div>
                <div className="shape-cta-blob" />
              </div>
              <div className="shape-cta-arrow-wrap">
                <svg
                  className="w-3 h-3 fill-current shape-cta-arrow-icon"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 384 512"
                  aria-hidden="true"
                >
                  <path d="M328 96h24v288h-48V177.9L81 401l-17 17-33.9-34 17-17 223-223H64V96h264z" />
                </svg>
              </div>
            </button>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: "0.875rem",
                color: "var(--color-2)",
                opacity: 0.8,
                paddingInline: "0.5rem",
              }}
            >
              <a href="mailto:contact@betterinsights.in">contact@betterinsights.in</a>
              <a href="tel:+919509996730">+91 950 999 6730</a>
            </div>
          </div>
        </div>
      </header>

      {/* Video Showreel Modal */}
      {showreelOpen && (
        <div
          className="shape-video-modal-backdrop"
          onClick={() => setShowreelOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Showreel video player"
        >
          <div
            className="shape-video-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 px-6 border-b border-white/10 bg-[#161619]">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#CBFC6B]" />
                <h3 className="text-sm font-semibold text-white">Better Insights Showreel</h3>
              </div>
              <button
                type="button"
                onClick={() => setShowreelOpen(false)}
                className="p-1 rounded-full text-white/60 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Close video player"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-video w-full bg-black">
              <video
                src="/videos/Banner-Video01.mp4"
                controls
                autoPlay
                playsInline
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default MergedHeader;
