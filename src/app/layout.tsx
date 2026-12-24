import type { Metadata } from "next";
import "./globals.css";
import { LanguageProvider } from "@/lib/i18n/context";
import Navbar from "@/components/Navbar";
import Chatbot from "@/components/Chatbot";
import Link from "next/link";
import NewsletterForm from "@/components/NewsletterForm";

export const metadata: Metadata = {
  title: "UdyamSetu AI — AI-Driven Scheme Matching Platform",
  description:
    "AI-driven scheme matching for marginalized and grassroots entrepreneurs. Smart India Hackathon SIH26092 prototype.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="min-h-screen bg-white text-[#191A23] antialiased selection:bg-[#B9FF66] selection:text-[#191A23]">
        <LanguageProvider>
          <Navbar />
          <main className="min-h-[calc(100vh-5rem)]">{children}</main>

          {/* Positivus Figma Master Footer */}
          <footer className="mt-20 px-4 sm:px-6 lg:px-8 pb-10">
            <div className="mx-auto max-w-7xl rounded-t-[36px] sm:rounded-t-[45px] bg-[#191A23] px-6 sm:px-14 pt-14 pb-10 text-white">
              {/* Header row: Brand + Nav Links + Socials */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 pb-10 border-b border-white/15">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#B9FF66] text-[#191A23]">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                    </svg>
                  </span>
                  <span className="text-2xl font-bold tracking-tight text-white">
                    UdyamSetu <span className="text-[#B9FF66]">AI</span>
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-6 text-sm text-slate-300">
                  <Link href="/schemes" className="hover:text-[#B9FF66] underline-offset-4 hover:underline transition">
                    Explore Schemes
                  </Link>
                  <Link href="/dashboard" className="hover:text-[#B9FF66] underline-offset-4 hover:underline transition">
                    Dashboard
                  </Link>
                  <Link href="/documents" className="hover:text-[#B9FF66] underline-offset-4 hover:underline transition">
                    Document Checklist
                  </Link>
                  <Link href="/business-plan" className="hover:text-[#B9FF66] underline-offset-4 hover:underline transition">
                    Business Plan AI
                  </Link>
                  <Link href="/admin" className="hover:text-[#B9FF66] underline-offset-4 hover:underline transition">
                    Admin Analytics
                  </Link>
                </div>

                {/* Social media round buttons */}
                <div className="flex items-center gap-3">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#191A23] hover:bg-[#B9FF66] transition font-bold text-xs"
                    aria-label="LinkedIn"
                  >
                    in
                  </a>
                  <a
                    href="https://twitter.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#191A23] hover:bg-[#B9FF66] transition font-bold text-xs"
                    aria-label="X / Twitter"
                  >
                    𝕏
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#191A23] hover:bg-[#B9FF66] transition font-bold text-xs"
                    aria-label="Facebook"
                  >
                    f
                  </a>
                </div>
              </div>

              {/* Main content row: Contact Info + Newsletter Box */}
              <div className="grid gap-10 py-12 lg:grid-cols-12 items-start">
                {/* Contact info */}
                <div className="lg:col-span-5 space-y-4">
                  <span className="positivus-badge text-xs font-bold uppercase tracking-wider">
                    Contact us:
                  </span>
                  <div className="space-y-2 text-sm text-slate-300">
                    <p>
                      <strong className="text-white">Email:</strong> contact@udyamsetu.ai
                    </p>
                    <p>
                      <strong className="text-white">National Toll-Free:</strong> 1800-180-MSME (6763)
                    </p>
                    <p>
                      <strong className="text-white">Address:</strong> Innovation Hub, Anna University / MSME Development Institute, Guindy, Chennai, Tamil Nadu — 600032
                    </p>
                  </div>
                </div>

                {/* Positivus Newsletter subscribe card */}
                <div className="lg:col-span-7 rounded-[14px] bg-[#292A32] p-6 sm:p-8 border border-white/10">
                  <h4 className="text-sm font-semibold text-white uppercase tracking-wider mb-2 flex items-center gap-2">
                    <span className="text-[#B9FF66]">✦</span> Stay Updated on New Scheme Notifications
                  </h4>
                  <p className="text-xs text-slate-300 mb-4">
                    Receive weekly updates whenever state or central ministries release new subsidies, seed grants, or loan margin relief.
                  </p>
                  <NewsletterForm />
                </div>
              </div>

              {/* Legal & Copyright */}
              <div className="border-t border-white/15 pt-8 text-xs text-slate-400 flex flex-col md:flex-row items-center justify-between gap-4">
                <p>
                  © 2026 UdyamSetu AI · Smart India Hackathon SIH26092 Prototype. All rights reserved.
                </p>
                <div className="flex items-center gap-6">
                  <span className="hover:text-white transition cursor-pointer">
                    Privacy Policy
                  </span>
                  <span className="hover:text-white transition cursor-pointer">
                    Terms of Service
                  </span>
                  <span className="hover:text-white transition cursor-pointer">
                    Scheme Data Source Verification
                  </span>
                </div>
              </div>
            </div>
          </footer>

          <Chatbot />
        </LanguageProvider>
      </body>
    </html>
  );
}
