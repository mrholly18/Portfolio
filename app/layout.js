import { Inter, Space_Grotesk } from "next/font/google";
import { siteUrl } from "../lib/site";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

const title = "Allan Cabase | Computer Science Student & Front-End Developer";
const description =
  "Portfolio of Allan McCarl E. Cabase, a BS Computer Science student at Taguig City University. Explore academic projects in web and mobile development, skills, resume, and contact details.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  keywords: [
    "Allan Cabase",
    "Allan McCarl Cabase",
    "Taguig City University",
    "computer science student",
    "front-end developer",
    "web developer portfolio",
    "React Native",
    "Philippines portfolio",
  ],
  authors: [{ name: "Allan McCarl E. Cabase" }],
  creator: "Allan McCarl E. Cabase",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_PH",
    url: "/",
    siteName: "Allan Cabase — Personal Portfolio",
    title,
    description,
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "Allan McCarl E. Cabase — Computer Science Student and Front-End Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#071426",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        {children}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
