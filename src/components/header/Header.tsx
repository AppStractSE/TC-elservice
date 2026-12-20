"use client";
import { content } from "@/data/content";
import { MenuIcon, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { twMerge } from "tailwind-merge";
import Drawer from "../drawer/Drawer";
import OfferDialog from "../offer/OfferDialog";

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const offerRef = useRef<HTMLDialogElement>(null);
  const [offerActive, setOfferActive] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Tjänstesidorna har en ljus hero: headern visas då alltid solid.
  const solid =
    isScrolled || /^\/vara-tjanster\/[^/]+/.test(pathname ?? "");

  useEffect(() => {
    dialogRef.current?.close();
    offerRef.current?.close();
  }, [pathname]);

  const tel = `tel:${content.company.phone.replace(/[^+\d]/g, "")}`;

  const linkBase =
    "inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium transition-colors duration-200";
  const linkTone = solid
    ? "text-primary hover:text-accent-ink"
    : "text-background hover:text-accent";

  return (
    <>
      <header
        className={twMerge(
          "fixed inset-x-0 top-0 z-50 pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow,color] duration-300 ease-out",
          solid
            ? "bg-background/90 shadow-[0_1px_0_rgb(0_0_0/0.06)] supports-[backdrop-filter]:bg-background/80 supports-[backdrop-filter]:backdrop-blur-lg"
            : "on-dark bg-gradient-to-b from-black/40 to-transparent",
        )}
      >
        <div className="max-page-width flex h-[var(--header-h)] items-center justify-between gap-3">
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Utan JS: länk till sidfotens meny. Med JS: öppnar menyn. */}
            <a
              href="#meny"
              aria-label="Meny"
              aria-haspopup="dialog"
              aria-controls="huvudmeny"
              onClick={(e) => {
                e.preventDefault();
                dialogRef.current?.showModal();
              }}
              className={twMerge(
                "-ml-2.5 inline-flex h-11 w-11 items-center justify-center rounded-full transition-colors",
                solid
                  ? "text-primary hover:bg-primary/5"
                  : "text-background hover:bg-white/10",
              )}
            >
              <MenuIcon aria-hidden size={24} />
            </a>
            <Link
              href="/"
              aria-label="TC Elservice – till startsidan"
              className="relative inline-flex h-11 items-center"
            >
              <Image
                src="/logo_white.png"
                alt=""
                width={144}
                height={20}
                loading="eager"
                className={twMerge(
                  "h-auto w-[116px] transition-opacity duration-300 md:w-[144px]",
                  solid ? "opacity-0" : "opacity-100",
                )}
              />
              <Image
                src="/logo.png"
                alt=""
                width={144}
                height={20}
                loading="eager"
                className={twMerge(
                  "absolute left-0 h-auto w-[116px] transition-opacity duration-300 md:w-[144px]",
                  solid ? "opacity-100" : "opacity-0",
                )}
              />
            </Link>
          </div>

          <nav
            aria-label="Huvudmeny"
            className="flex items-center gap-1 lg:gap-2"
          >
            <a
              href={tel}
              aria-label={`Ring oss på ${content.company.phone}`}
              className={twMerge(
                linkBase,
                linkTone,
                "w-11 justify-center gap-2 px-0 lg:w-auto lg:px-3",
              )}
            >
              <Phone aria-hidden size={18} />
              <span className="hidden lg:inline">{content.company.phone}</span>
            </a>
            {/* Utan JS (eller med Ctrl/Cmd-klick): vanlig länk till sidan. Med JS: modal. */}
            <Link
              href="/offertforfragan"
              aria-haspopup="dialog"
              aria-controls="offertmodal"
              onClick={(e) => {
                if (
                  pathname === "/offertforfragan" ||
                  e.metaKey ||
                  e.ctrlKey ||
                  e.shiftKey ||
                  e.button !== 0
                )
                  return;
                e.preventDefault();
                setOfferActive(true);
                offerRef.current?.showModal();
              }}
              className="ml-1 inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full bg-accent px-4 text-sm font-medium text-primary transition-colors duration-200 hover:bg-[#5fe0f3] sm:px-5"
            >
              Boka oss
            </Link>
          </nav>
        </div>
      </header>
      <Drawer ref={dialogRef} pathname={pathname} tel={tel} />
      <OfferDialog ref={offerRef} active={offerActive} />
    </>
  );
};

export default Header;
