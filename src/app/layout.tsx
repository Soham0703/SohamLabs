import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/ui/MotionPrimitives";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { isResumeFileAvailable } from "@/lib/resume";
import { profileData } from "@/data/profile";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://sohamlabs.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profileData.brandName} | ${profileData.ownerName} — ${profileData.roleTitle}`,
    template: `%s | ${profileData.brandName}`,
  },
  description:
    "AI/ML engineering portfolio of Soham Akre (SohamLabs), featuring SentinelAI, VisionGuard AI, NeuralSearch, PredictIQ, and Python/ML internship work.",
  keywords: [
    "Soham Akre",
    "AI Engineer",
    "Machine Learning Engineer",
    "PyTorch",
    "Scikit-learn",
    "XGBoost",
    "FastAPI",
    "Computer Vision",
    "RAG",
    "Predictive Maintenance",
    "Fraud Detection",
    "SohamLabs",
  ],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: profileData.brandName,
    title: `${profileData.brandName} | ${profileData.ownerName} — ${profileData.roleTitle}`,
    description:
      "AI/ML engineering portfolio of Soham Akre featuring SentinelAI, VisionGuard AI, NeuralSearch, and PredictIQ.",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profileData.brandName} | ${profileData.ownerName}`,
    description:
      "AI/ML engineering portfolio of Soham Akre: PyTorch, XGBoost, Scikit-learn, OpenCV, FastAPI & React.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const resumeAvailable = isResumeFileAvailable();

  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} dark`}
    >
      <body className="min-h-screen bg-[#06080F] text-[#F8FAFC] antialiased">
        <MotionProvider>
          <ScrollProgress />
          <div className="flex min-h-screen flex-col">
            <Navbar resumeAvailable={resumeAvailable} />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </MotionProvider>
      </body>
    </html>
  );
}
