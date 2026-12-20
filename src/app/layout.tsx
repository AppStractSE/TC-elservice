import { electricianJsonLd } from "@/util/structuredData";
import Footer from "@/components/footer/Footer";
import Header from "@/components/header/Header";
import { DMSans } from "@/util/fonts";
import { Metadata, Viewport } from "next";
import "./globals.scss";

export const metadata: Metadata = {
  metadataBase: new URL("https://tc-elservice.se"),
  title: {
    template: "%s | TC Elservice",
    default: "Vi har lösningen | TC Elservice",
  },
  description:
    "Elektriker i Örebro & Lindesberg. Vi fixar allt från små reparationer till stora elprojekt med kvalitet och snabb service – vi har lösningen!",
  openGraph: {
    title: "TC Elservice",
    description: "Vi har lösningen",
    url: "/",
    siteName: "TC Elservice",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TC Elservice - Vi har lösningen",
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
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "TC Elservice - Vi har lösningen",
      },
    ],
    description: "Vi har lösningen",
  },
  robots: "max-image-preview:large",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  viewportFit: "cover",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv" className={DMSans.variable}>
      {/* Webbläsartillägg (t.ex. "vc-init") ändrar body-klasser före hydrering */}
      <body
        suppressHydrationWarning
        className="bg-background font-sans text-primary antialiased"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(electricianJsonLd) }}
        />
        <a href="#innehall" className="skip-link">
          Hoppa till innehållet
        </a>
        <Header />
        <main id="innehall" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
