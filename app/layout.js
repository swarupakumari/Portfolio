import { GoogleTagManager } from "@next/third-parties/google";
import { Geist, Geist_Mono } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Footer from "./components/footer";
import ScrollToTop from "./components/helper/scroll-to-top";
import Navbar from "./components/navbar";
import "./css/card.scss";
import "./css/globals.scss";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });

const title = "Swarupa Kumari | Full-Stack Engineering, AI Systems & Client Delivery";
const description =
  "Swarupa Kumari builds software that solves real business problems, working across full-stack engineering, AI integrations and workflow automation. Open to Full-Stack, AI Engineering and Forward Deployed Engineering roles.";

// NEXT_PUBLIC_APP_URL wins; on Vercel the production domain is used automatically.
const siteUrl =
  process.env.NEXT_PUBLIC_APP_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "") ||
  "http://localhost:3000";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  applicationName: "Swarupa Kumari",
  authors: [{ name: "Swarupa Kumari" }],
  keywords: [
    "Swarupa Kumari",
    "AI Systems",
    "AI Integration",
    "Full-Stack Developer",
    "RAG",
    "LLM",
    "LangChain",
    "React",
    "Node.js",
    "Automation",
  ],
  openGraph: {
    title,
    description,
    type: "website",
    siteName: "Swarupa Kumari",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport = {
  themeColor: "#0b0d12",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body className="min-h-screen bg-ink font-sans text-fg" suppressHydrationWarning>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-ink"
        >
          Skip to content
        </a>
        <ToastContainer theme="dark" position="bottom-right" />
        <div className="relative overflow-x-clip">
          <div className="page-backdrop" aria-hidden="true" />
          <div className="relative mx-auto px-6 sm:px-12 lg:max-w-[70rem] xl:max-w-[76rem]">
            <Navbar />
            <main id="main">{children}</main>
          </div>
          <Footer />
        </div>
        <ScrollToTop />
      </body>
      {process.env.NEXT_PUBLIC_GTM && <GoogleTagManager gtmId={process.env.NEXT_PUBLIC_GTM} />}
    </html>
  );
}
