"use client";

import { content } from "@/data/content";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function useServiceOffer() {
  const pathname = usePathname();
  const service = content.services.find(
    (item) => pathname === "/vara-tjanster/" + item.id,
  );
  const offerHref = service
    ? "/offertforfragan?s=" + service.id
    : "/offertforfragan";
  return { service, offerHref };
}

export default function ServiceOfferLink({ className }: { className: string }) {
  const { offerHref } = useServiceOffer();
  return (
    <Link href={offerHref} className={className}>
      Offertförfrågan
    </Link>
  );
}
