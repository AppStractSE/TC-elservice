"use client";
import { keepTogether } from "@/util/typo";
import { content } from "@/data/content";
import { socials } from "@/data/socials";
import { ArrowUpRight, Mail, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { forwardRef } from "react";
import { mainLinks, serviceLinks } from "./drawerData";

interface Props {
  pathname: string;
  tel: string;
  offerHref: string;
}

/**
 * Menyn är ett native <dialog>: fokusfälla, Esc och inert bakgrund
 * kommer gratis från webbläsaren.
 */
const Drawer = forwardRef<HTMLDialogElement, Props>(
  ({ pathname, tel, offerHref }, ref) => {
    const close = (e: React.MouseEvent<HTMLDialogElement>) => {
      if (
        e.target === e.currentTarget ||
        (e.target instanceof Element && e.target.closest("a"))
      )
        e.currentTarget.close();
    };

    return (
      <dialog
        ref={ref}
        id="huvudmeny"
        aria-label="Meny"
        onClick={close}
        className="drawer m-0 h-dvh max-h-none w-full max-w-md scroll-pt-[calc(var(--header-h)+env(safe-area-inset-top))] overflow-y-auto overscroll-contain bg-background p-0 text-primary shadow-2xl backdrop:bg-black/50 backdrop:backdrop-blur-sm"
      >
        <div className="flex min-h-full flex-col gap-4 px-[var(--gutter)] pb-[max(1rem,env(safe-area-inset-bottom))]">
          <div className="sticky top-0 z-10 -mx-[var(--gutter)] flex min-h-[calc(var(--header-h)+env(safe-area-inset-top))] items-center justify-between border-b border-primary/10 bg-background px-[var(--gutter)] pt-[env(safe-area-inset-top)]">
            <Image
              src="/logo.png"
              alt="TC Elservice"
              width={144}
              height={20}
              className="h-auto w-[144px]"
            />
            <form method="dialog">
              <button
                aria-label="Stäng meny"
                className="-mr-2.5 inline-flex h-11 w-11 items-center justify-center rounded-full hover:bg-primary/5"
              >
                <X aria-hidden size={26} />
              </button>
            </form>
          </div>

          <nav aria-label="Meny" className="flex flex-col">
            {mainLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={
                    link.href === "/offertforfragan" ? offerHref : link.href
                  }
                  aria-current={active ? "page" : undefined}
                  className="flex min-h-11 items-center text-xl font-medium tracking-tight transition-colors hover:text-accent-ink aria-[current=page]:text-accent-ink"
                >
                  {keepTogether(link.label)}
                </Link>
              );
            })}
          </nav>

          <div className="flex flex-col gap-2 border-t border-primary/10 pt-5">
            <p className="eyebrow text-primary/70">Våra tjänster</p>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-4">
              {serviceLinks.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    aria-current={pathname === s.href ? "page" : undefined}
                    className="group flex flex-col gap-2 text-sm transition-colors hover:text-accent-ink aria-[current=page]:text-accent-ink md:text-base"
                  >
                    <span className="relative block aspect-[3/2] overflow-hidden rounded-md bg-primary/5">
                      <Image
                        src={s.image}
                        alt=""
                        fill
                        sizes="200px"
                        className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.04]"
                      />
                    </span>
                    <span className="leading-snug">{s.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col border-t border-primary/10 pt-3">
            <a
              href={tel}
              className="flex min-h-11 items-center gap-3 hover:text-accent-ink"
            >
              <Phone aria-hidden size={18} />
              {content.company.phone}
            </a>
            <a
              href={`mailto:${content.company.email}`}
              className="flex min-h-11 items-center gap-3 hover:text-accent-ink"
            >
              <Mail aria-hidden size={18} />
              {content.company.email}
            </a>
            {socials.map((social) => (
              <a
                key={social.href}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-11 items-center gap-3 hover:text-accent-ink"
              >
                <ArrowUpRight aria-hidden size={18} />
                {social.name}
              </a>
            ))}
          </div>
        </div>
      </dialog>
    );
  },
);

Drawer.displayName = "Drawer";

export default Drawer;
