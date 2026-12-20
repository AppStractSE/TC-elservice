import CtaBand from "@/components/sections/CtaBand";
import GallerySection from "@/components/sections/GallerySection";
import CenterSection from "@/components/sections/CenterSection";
import ServicesSection from "@/components/sections/ServicesSection";
import SubPageHeroSection from "@/components/sections/SubPageHeroSection";
import TwoPaneSection from "@/components/sections/TwoPaneSection";
import { content } from "@/data/content";
import { rotBand } from "@/data/rot";
import { redirect } from "next/navigation";
export async function generateStaticParams() {
  return content.services.map((service) => ({
    id: service.id,
  }));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function generateMetadata({ params }: any) {
  const param = await params;
  const service = content.services.find((service) => service.id === param.id);
  if (!service) redirect("/404");
  const imageSize =
    service.id === "laddbox"
      ? { width: 1536, height: 1024 }
      : { width: 1200, height: 630 };
  return {
    title: service.title,
    description: service.description,
    openGraph: {
      title: `TC Elservice | ${service.title}`,
      description: service.description,
      url: `/vara-tjanster/${service.id}`,
      siteName: "TC Elservice",
      images: [
        {
          url: service.image,
          ...imageSize,
          alt: `TC Elservice | ${service.title}`,
        },
      ],
      locale: "sv_SE",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      site: "@",
      title: "TC Elservice",
      images: [
        {
          url: service.image,
          ...imageSize,
          alt: `TC Elservice | ${service.title}`,
        },
      ],
      description: service.description,
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const param = await params;
  const service = content.services.find((service) => service.id === param.id);
  if (!service) redirect("/404");

  return (
    <>
      <SubPageHeroSection
        title="Våra tjänster"
        text={service.title}
        lead={service.description}
        variant="light"
        titleHref="/vara-tjanster"
        cta={{
          href: { pathname: "/offertforfragan", query: { s: service.id } },
          text: "Begär offert",
        }}
      />
      <TwoPaneSection
        title={service.sellingPointTitle}
        text={service.sellingPointDesc}
        image={service.image}
        button={{
          href: {
            pathname: "/offertforfragan",
            query: {
              s: service.id,
            },
          },
          text: "Begär offert",
        }}
      />
      {(service.id === "belysning" || service.id === "elinstallation") && (
        <GallerySection service={service.id} title="Exempel från våra jobb" />
      )}
      <CenterSection
        {...rotBand}
        title="Du vet väl om att du kan nyttja ROT-avdrag hos oss?"
      />
      <ServicesSection />
      <CtaBand serviceId={service.id} />
    </>
  );
}
