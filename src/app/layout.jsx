import {
  Bebas_Neue,
  DM_Sans,
  Inter,
  League_Spartan,
  Manrope,
  Parisienne,
  Space_Grotesk,
} from "next/font/google";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { Footer } from "@/components/layout/Footer";
import { GlobalMatchScoreBar } from "@/components/layout/GlobalMatchScoreBar";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollToTopButton } from "@/components/layout/ScrollToTopButton";
import { siteConfig } from "@/config/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-gf-space-grotesk",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-gf-manrope",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-gf-inter",
  display: "swap",
});

const leagueSpartan = League_Spartan({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-gf-league-spartan",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-gf-dm-sans",
  display: "swap",
});

const bebasNeue = Bebas_Neue({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gf-bebas-neue",
  display: "swap",
});

const parisienne = Parisienne({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-gf-parisienne",
  display: "swap",
});

export const metadata = {
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${manrope.variable} ${inter.variable} ${leagueSpartan.variable} ${dmSans.variable} ${bebasNeue.variable} ${parisienne.variable}`}
    >
      <body className="flex min-h-screen flex-col overflow-x-clip bg-background font-body text-text antialiased">
        <Navbar />
        <div className="flex-1 pt-[var(--navbar-height)]">{children}</div>
        <Footer />
        <GlobalMatchScoreBar />
        <ScrollToTopButton />
        <CookieConsent />
      </body>
    </html>
  );
}
