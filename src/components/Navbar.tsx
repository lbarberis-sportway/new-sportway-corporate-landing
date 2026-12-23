"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "./ui/Button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Home" },
  { href: "/servizi", label: "Servizi" },
  { href: "/chi-siamo", label: "Chi siamo" },
  { href: "/negozi", label: "Negozi" },
  { href: "/eventi", label: "Eventi" },
  { href: "/marchi", label: "Marchi" },
  { href: "/promozioni", label: "Promozioni" },
] as const;

export function Navbar() {
  const pathname = usePathname();
  // Legare il drawer al pathname lo chiude automaticamente su navigazione o back/forward.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    toggleRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    const desktop = window.matchMedia("(min-width: 48rem)");
    const onDesktop = (e: MediaQueryListEvent) => {
      if (e.matches) setOpenPath(null);
    };

    window.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onDesktop);
    };
  }, [open]);

  return (
    <>
      <nav
        aria-label="Principale"
        className="absolute inset-x-0 top-0 z-30 flex items-center justify-between p-5 text-white md:px-14 md:py-7"
      >
        <Link href="/" className="dp text-3xl md:text-4xl" onClick={() => setOpenPath(null)}>
          Sportway
        </Link>
        <ul className="hidden gap-9 text-[15px] md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                aria-current={pathname === l.href ? "page" : undefined}
                className={cn(
                  "transition-opacity duration-200",
                  pathname === l.href
                    ? "opacity-100 [box-shadow:0_2px_0_#8E9BB0] pb-1.5"
                    : "opacity-80 hover:opacity-100",
                )}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="hidden md:block">
          <Button href="/servizi#team-line" color="#4b5a72">
            Shop TeamLine
          </Button>
        </div>
        <button
          ref={toggleRef}
          type="button"
          aria-label={open ? "Chiudi menu" : "Apri menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpenPath(open ? null : pathname)}
          className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-steel text-white md:hidden"
        >
          {open ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
              <path d="M4 4L16 16M16 4L4 16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden>
              <path d="M3 5.5H17M3 10H17M3 14.5H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </nav>

      {open && (
        <div
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Menu di navigazione"
          className="fixed inset-0 z-20 flex flex-col justify-between overflow-y-auto bg-lake px-5 pt-24 pb-9 text-white md:hidden"
        >
          <ul className="flex flex-col">
            {links.map((l) => (
              <li key={l.href} className="border-b-[1.5px] border-white/20">
                <Link
                  href={l.href}
                  onClick={() => setOpenPath(null)}
                  aria-current={pathname === l.href ? "page" : undefined}
                  className={cn(
                    "dp block py-3 text-[clamp(32px,9vw,56px)] transition-colors",
                    pathname === l.href ? "text-accent" : "hover:text-accent",
                  )}
                >
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="border-b-[1.5px] border-white/20">
              <Link
                href="/contatti"
                onClick={() => setOpenPath(null)}
                className={cn(
                  "dp block py-3 text-[clamp(32px,9vw,56px)] transition-colors",
                  pathname === "/contatti" ? "text-accent" : "hover:text-accent",
                )}
              >
                Contatti
              </Link>
            </li>
          </ul>
          <div className="mt-8 flex flex-col items-start gap-4 text-[15px] text-pass">
            <a href="mailto:assistenza@sportway.net">assistenza@sportway.net</a>
            <div onClick={() => setOpenPath(null)}>
              <Button href="/servizi#team-line" color="#4b5a72">
                Shop TeamLine
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
