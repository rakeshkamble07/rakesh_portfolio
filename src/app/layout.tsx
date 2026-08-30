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
  title: "Rakesh Kamble | Full Stack Developer – React.js | TypeScript | Python",
  description:
    "Portfolio of Rakesh Kamble, Full Stack Developer with 3 years of experience building scalable enterprise applications using React.js, TypeScript, Python, Django, and FastAPI. Experienced in REST APIs, Microservices, RBAC, PostgreSQL, Azure, Docker, and RAG/GenAI pipelines.",
  keywords: [
    "Rakesh Kamble",
    "Full Stack Developer",
    "React.js Developer",
    "TypeScript Developer",
    "Python Developer",
    "FastAPI Developer",
    "Django Developer",
    "PostgreSQL",
    "Azure OpenAI",
    "RAG Pipeline",
    "Docker & Kubernetes",
    "Microservices",
    "Bangalore Full Stack Developer",
    "Yokogawa",
  ],
  authors: [{ name: "Rakesh Kamble" }],
  openGraph: {
    title: "Rakesh Kamble | Full Stack Developer – React.js | Python | TypeScript",
    description:
      "Building scalable enterprise platforms, RAG AI pipelines & high-performance full-stack systems. 3 years experience at Yokogawa India Limited.",
    url: "https://rakeshkamble.dev",
    siteName: "Rakesh Kamble Portfolio",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Rakesh Kamble | Full Stack Developer – React.js | TypeScript | Python",
    description:
      "Building scalable enterprise platforms, RAG AI pipelines & high-performance full-stack systems.",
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
