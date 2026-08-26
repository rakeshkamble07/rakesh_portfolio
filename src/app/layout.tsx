import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/ThemeContext";
import CustomCursor from "@/components/ui/CustomCursor";
import ParticleCanvas from "@/components/background/ParticleCanvas";
import TerminalModal from "@/components/terminal/TerminalModal";
import ProjectModal from "@/components/projects/ProjectModal";
import ResumeModal from "@/components/resume/ResumeModal";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rakesh Kamble | Frontend Developer – React.js | TypeScript",
  description:
    "Portfolio of Rakesh Kamble, Frontend Developer with 2.5+ years experience building scalable enterprise RBAC platforms, AI chat streaming interfaces, and high-performance React/Next.js architectures.",
  keywords: [
    "Rakesh Kamble",
    "Frontend Developer",
    "React.js Developer",
    "TypeScript Developer",
    "Next.js Developer",
    "Redux Toolkit",
    "AI Streaming UI",
    "RBAC Architecture",
    "Bangalore Frontend Developer",
    "Yokogawa",
  ],
  authors: [{ name: "Rakesh Kamble" }],
  openGraph: {
    title: "Rakesh Kamble | Frontend Developer – React.js | TypeScript",
    description:
      "Crafting high-performance enterprise UIs & AI-powered real-time streaming experiences. 2.5+ years experience at Yokogawa India Limited.",
    url: "https://rakeshkamble.dev",
    siteName: "Rakesh Kamble Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rakesh Kamble | Frontend Developer – React.js | TypeScript",
    description:
      "Crafting high-performance enterprise UIs & AI-powered real-time streaming experiences.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-[var(--bg-primary)] text-[var(--text-primary)] antialiased selection:bg-indigo-500 selection:text-white relative transition-colors duration-300`}
      >
        <ThemeProvider>
          {/* Constellation Particle Canvas Background */}
          <ParticleCanvas />

          {/* Interactive Trailing Cursor */}
          <CustomCursor />

          {/* Core Page Content */}
          <div className="relative z-10">{children}</div>

          {/* Global Interactive Modals */}
          <TerminalModal />
          <ProjectModal />
          <ResumeModal />
        </ThemeProvider>
      </body>
    </html>
  );
}
