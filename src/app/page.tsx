"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  ArrowRight, ArrowUpRight, Award, CheckCircle2, ChevronLeft, ChevronRight,
  FileCheck2, Lightbulb, Mic, Minus, PlayCircle, Plus, ShieldCheck, Sparkles,
  Users, Bot, Target, FileText, Landmark,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import { DEMO_PROFILE, setMatches, setProfile, getUser, setUser } from "@/lib/client/store";
import { readJsonResponse } from "@/lib/http/api";
import type { MatchResult } from "@/types";

export default function LandingPage() {
  const { t } = useI18n();
  const router = useRouter();
  const [demoLoading, setDemoLoading] = useState(false);

  // Accordion state (01 to 06)
  const [activeStep, setActiveStep] = useState<number | null>(0);

  // Testimonial Carousel state
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Contact form state
  const [contactType, setContactType] = useState<"match" | "quote">("match");
  const [contactSubmitted, setContactSubmitted] = useState(false);

  const runDemo = async () => {
    setDemoLoading(true);
    try {
      if (!getUser()) {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name: "Priya Murugan", email: "priya@demo.udyamsetu.in" }),
        });
        const data = await readJsonResponse<{ user?: { id: number; name: string; email: string; role: string } }>(res);
        if (data.user) setUser(data.user);
      }
      setProfile(DEMO_PROFILE);
      const user = getUser();
      const res = await fetch("/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile: DEMO_PROFILE, userId: user?.id }),
      });
      const data = await readJsonResponse<{ eligible?: MatchResult[]; ineligible?: MatchResult[]; error?: string }>(res);
      if (data.eligible) {
        setMatches({
          eligible: Array.isArray(data.eligible) ? data.eligible : [],
          ineligible: Array.isArray(data.ineligible) ? data.ineligible : [],
          generatedAt: new Date().toISOString(),
        });
        router.push("/dashboard?demo=1");
      }
    } catch {
      router.push("/onboarding?demo=1");
    } finally {
      setDemoLoading(false);
    }
  };

  // Positivus Working Process Accordion Data
  const processSteps = [
    {
      num: "01",
      title: "Consultation & Profile Intake",
      desc: "Entrepreneurs provide basic details through a step-by-step guided form, natural language text, or direct voice input in their native language (Tamil, Hindi, Telugu, or English).",
    },
    {
      num: "02",
      title: "Hard Eligibility Rule Filtering",
      desc: "Our deterministic rule engine immediately eliminates ineligible schemes based on age limits, income ceilings, gender specifications, state restrictions, and social categories (SC/ST/OBC/Women/Rural/PwD).",
    },
    {
      num: "03",
      title: "AI Multi-Factor Match Scoring",
      desc: "The AI engine calculates a weighted 0–100 match score across 9 key factors: Social Category (20%), Business Sector (15%), Income (15%), Gender (10%), Location (10%), Stage (10%), Funding Need (10%), Age (5%), and Support Type (5%).",
    },
    {
      num: "04",
      title: "Personalized Document Checklist",
      desc: "For every matched scheme, an instant document matrix is synthesized showing Ready, Missing, and Optional certificates (Aadhaar, Udyam, Caste, ITR, Project Report) so your application never gets rejected.",
    },
    {
      num: "05",
      title: "AI Business Plan Generation",
      desc: "Generate a bank-ready, DPR-compliant business plan tailored to your chosen scheme and local district economy, ready to attach to your bank or portal application.",
    },
    {
      num: "06",
      title: "Application Roadmap & Tracking",
      desc: "Follow verified step-by-step submission instructions with official portal links, district office contacts, and track application milestones from submission to sanction.",
    },
  ];

  // Testimonials Data
  const testimonials = [
    {
      quote:
        "\"UdyamSetu matched my small food packaging unit in Madurai with the PMFME 35% capital subsidy scheme in under two minutes. I didn't even know this scheme existed for SC women founders. The document checklist helped us get sanctioned without any bribe or delay.\"",
      author: "Priya Murugan",
      role: "Founder, Madurai Organics & Food Processing",
    },
    {
      quote:
        "\"Applying for government loans used to mean visiting ten different offices and getting turned away for minor missing papers. UdyamSetu's explainable matching showed us exactly why Stand-Up India was our best fit and gave us a bank-ready project report.\"",
      author: "Rajesh S.",
      role: "Managing Director, GreenRoots Agri-Tech, Dharmapuri",
    },
    {
      quote:
        "\"The voice assistant answered all my questions in Tamil. Being able to speak my business requirement and get a list of MUDRA and state grants tailored to handloom artisans felt like magic. A revolutionary tool for rural entrepreneurs.\"",
      author: "Meenakshi Sundaram",
      role: "Artisan Co-operative Lead, Coimbatore",
    },
  ];

  // Team Data in Positivus style
  const teamMembers = [
    {
      name: "Dr. A. Ramanathan",
      role: "Policy & MSME Advisor",
      desc: "Former Joint Director at MSME Development Institute with 22+ years advancing financial inclusion for SC/ST and rural micro-enterprises.",
      avatarSeed: "advisor1",
    },
    {
      name: "Priya Murugan",
      role: "Community Lead & Beneficiary",
      desc: "Grassroots entrepreneur from Madurai who scaled her spice processing unit using PMFME; now mentors hundreds of women entrepreneurs.",
      avatarSeed: "priya",
    },
    {
      name: "K. Senthil Kumar",
      role: "Chief AI Architect",
      desc: "Expert in NLP and deterministic matching algorithms. Built explainable scoring systems for public finance and inclusive banking.",
      avatarSeed: "architect",
    },
    {
      name: "Anandhi Krishnan",
      role: "Voice & Accessibility Lead",
      desc: "Specialist in Indic speech-to-text models and regional language UX, ensuring zero digital divide for semi-literate founders.",
      avatarSeed: "voice",
    },
    {
      name: "V. Meenakshi",
      role: "Banking & Credit Specialist",
      desc: "15 years experience in priority sector lending, CGTMSE credit guarantees, and bank sanction procedures across Southern India.",
      avatarSeed: "banker",
    },
    {
      name: "Rajesh Varma",
      role: "Field Outreach Director",
      desc: "Coordinates with District Industries Centres (DIC) and SHG federations to run on-ground digital matching camps.",
      avatarSeed: "field",
    },
  ];

  return (
    <div className="space-y-24 sm:space-y-32">
      {/* 1. HERO SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-8 sm:pt-16">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Hero Left Content */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#191A23] bg-[#F3F3F3] px-3.5 py-1 text-xs font-semibold text-[#191A23] shadow-[0px_2px_0px_#191A23]">
              <span className="text-[#191A23] font-bold">✦</span> Smart India Hackathon · SIH26092 Prototype
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-[#191A23] leading-[1.12]">
              Navigating the scheme landscape for business success
            </h1>

            <p className="text-base sm:text-lg text-[#191A23]/80 leading-relaxed max-w-xl">
              Our AI-driven platform matches marginalized and grassroots entrepreneurs with central and state government schemes, grants, and subsidies — with 100% eligibility transparency and document guidance.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Link
                href="/onboarding"
                className="positivus-btn-primary shadow-[0px_4px_0px_#191A23] active:translate-y-1 active:shadow-none text-base px-7 py-4"
              >
                Find My Schemes <ArrowRight size={18} />
              </Link>

              <button
                onClick={runDemo}
                disabled={demoLoading}
                className="positivus-btn-green shadow-[0px_4px_0px_#191A23] active:translate-y-1 active:shadow-none text-base px-6 py-4 disabled:opacity-60"
              >
                <PlayCircle size={18} />
                {demoLoading ? "Loading Demo…" : "One-Click Demo"}
              </button>

              <Link
                href="/schemes"
                className="positivus-btn-secondary shadow-[0px_2px_0px_#191A23] text-base px-6 py-4"
              >
                Explore 17+ Schemes
              </Link>
            </div>

            <div className="pt-2 flex items-center gap-2 text-xs font-medium text-[#191A23]/70">
              <ShieldCheck size={16} className="text-[#191A23]" />
              <span>100% Free · Verified government guidelines · Direct application portals</span>
            </div>
          </div>

          {/* Hero Right Visual: Positivus Hero Art & Live Match Card */}
          <div className="lg:col-span-6 relative">
            {/* Background geometric decorative shapes */}
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Positivus Neo-Brutalist Live Match Preview Card */}
              <div className="positivus-card p-6 sm:p-8 relative bg-white overflow-hidden">
                {/* Decorative header in card */}
                <div className="flex items-center justify-between border-b border-[#191A23]/15 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="flex h-3 w-3 rounded-full bg-[#B9FF66] border border-[#191A23]" />
                    <span className="text-sm font-bold tracking-tight text-[#191A23]">
                      Live Match Simulation
                    </span>
                  </div>
                  <span className="positivus-badge text-xs font-bold">
                    Priya M. · SC Woman · Madurai
                  </span>
                </div>

                {/* Simulated ranked scheme matches */}
                <div className="mt-5 space-y-3.5">
                  {[
                    {
                      name: "PMFME Food Processing Subsidy",
                      score: 95,
                      badge: "Top Match",
                      amount: "35% Subsidy up to ₹10 Lakhs",
                      color: "#B9FF66",
                    },
                    {
                      name: "NSFDC Term Loan (SC Entrepreneurs)",
                      score: 91,
                      badge: "Concessional",
                      amount: "Up to ₹50 Lakhs @ 6% p.a.",
                      color: "#F3F3F3",
                    },
                    {
                      name: "Stand-Up India Scheme",
                      score: 87,
                      badge: "Greenfield",
                      amount: "₹10 Lakhs to ₹1 Crore",
                      color: "#FFFFFF",
                    },
                  ].map((s, idx) => (
                    <div
                      key={s.name}
                      className="flex items-center justify-between rounded-[20px] border border-[#191A23] p-3.5 sm:p-4 transition hover:-translate-y-0.5 hover:shadow-[0px_3px_0px_#191A23]"
                      style={{ backgroundColor: s.color }}
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        {/* Circular score ring */}
                        <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#191A23] bg-white font-bold text-xs text-[#191A23]">
                          {s.score}%
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-bold text-[#191A23]">
                            {s.name}
                          </p>
                          <p className="text-[11px] font-medium text-[#191A23]/70">
                            {s.amount}
                          </p>
                        </div>
                      </div>

                      <span className="shrink-0 rounded-[8px] border border-[#191A23] bg-[#191A23] px-2.5 py-1 text-[11px] font-bold text-white">
                        {s.badge}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Explanation pill */}
                <div className="mt-5 rounded-[18px] border border-[#191A23] bg-[#B9FF66] p-4 text-xs font-semibold text-[#191A23] flex items-center gap-2.5">
                  <CheckCircle2 size={18} className="shrink-0 text-[#191A23]" />
                  <span>
                    3 Schemes matched with &gt;85% eligibility score based on SC category, Tamil Nadu domicile, and food processing sector!
                  </span>
                </div>
              </div>

              {/* Positivus geometric star tag floating */}
              <div className="absolute -bottom-6 -left-6 hidden sm:flex items-center gap-2 rounded-[18px] border border-[#191A23] bg-[#191A23] px-5 py-3 text-white shadow-[0px_4px_0px_#B9FF66]">
                <span className="text-[#B9FF66] text-xl">✦</span>
                <span className="text-xs font-bold">100% Explainable AI Engine</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. LOGO TICKER / PARTNER MINISTRIES (Positivus Marquee) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 overflow-hidden">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-[#191A23]/60 mb-6">
          Supporting Schemes From Leading Central & State Government Bodies
        </p>
        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-14 py-4 opacity-80 grayscale hover:grayscale-0 transition-all duration-300">
          {[
            "Ministry of MSME",
            "Stand-Up India",
            "SIDBI",
            "NABARD",
            "PM MUDRA Yojana",
            "Startup India",
            "NSFDC",
          ].map((partner) => (
            <div
              key={partner}
              className="flex items-center gap-2 rounded-[12px] border border-[#191A23]/20 bg-[#F3F3F3] px-4 py-2 text-xs sm:text-sm font-bold text-[#191A23] shadow-[0px_2px_0px_#191A23]"
            >
              <Landmark size={15} />
              <span>{partner}</span>
            </div>
          ))}
        </div>
      </section>

      {/* 3. SERVICES SECTION (The Famous Positivus 6-Card Grid) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Positivus Section Header: Title badge + description */}
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-16">
          <span className="positivus-badge text-3xl sm:text-4xl font-semibold px-3 py-1 self-start">
            Services
          </span>
          <p className="max-w-xl text-base text-[#191A23]/80 leading-relaxed">
            At UdyamSetu AI, we provide end-to-end guidance to help grassroots entrepreneurs discover, qualify for, and secure government backing. These services include:
          </p>
        </div>

        {/* 6 Positivus Cards (2 Columns x 3 Rows with 3 Alternating Themes) */}
        <div className="grid gap-8 md:grid-cols-2">
          {/* Card 1: Grey Theme */}
          <div className="positivus-card-grey p-8 sm:p-12 flex flex-col justify-between min-h-[310px] relative overflow-hidden transition-all duration-200 hover:-translate-y-1">
            <div className="space-y-4">
              <div>
                <span className="positivus-badge text-2xl sm:text-3xl font-medium">
                  AI Scheme
                </span>
                <br />
                <span className="positivus-badge text-2xl sm:text-3xl font-medium mt-1">
                  Matching Engine
                </span>
              </div>
              <p className="text-sm text-[#191A23]/80 max-w-xs pt-2">
                Multi-factor weighted scoring from 0–100 across 9 economic and demographic parameters.
              </p>
            </div>

            <div className="flex items-center justify-between pt-8">
              <Link
                href="/onboarding"
                className="group flex items-center gap-3 text-base font-semibold text-[#191A23]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#191A23] text-[#B9FF66] transition group-hover:scale-110">
                  <ArrowUpRight size={20} />
                </span>
                <span className="hidden sm:inline group-hover:underline">Start matching</span>
              </Link>

              {/* Line Art Vector Illustration */}
              <div className="text-[#191A23] opacity-90">
                <Target size={64} strokeWidth={1.5} />
              </div>
            </div>
          </div>

          {/* Card 2: Green Theme */}
          <div className="positivus-card-green p-8 sm:p-12 flex flex-col justify-between min-h-[310px] relative overflow-hidden transition-all duration-200 hover:-translate-y-1">
            <div className="space-y-4">
              <div>
                <span className="positivus-badge-white text-2xl sm:text-3xl font-medium">
                  Marginalized
                </span>
                <br />
                <span className="positivus-badge-white text-2xl sm:text-3xl font-medium mt-1">
                  Community Focus
                </span>
              </div>
              <p className="text-sm text-[#191A23]/85 max-w-xs pt-2">
                Specialized logic for SC, ST, OBC, Women, Rural, PwD, and EWS entrepreneurs.
              </p>
            </div>

            <div className="flex items-center justify-between pt-8">
              <Link
                href="/schemes"
                className="group flex items-center gap-3 text-base font-semibold text-[#191A23]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#191A23] text-[#B9FF66] transition group-hover:scale-110">
                  <ArrowUpRight size={20} />
                </span>
                <span className="hidden sm:inline group-hover:underline">Explore categories</span>
              </Link>

              <div className="text-[#191A23] opacity-90">
                <Users size={64} strokeWidth={1.5} />
              </div>
            </div>
          </div>

          {/* Card 3: Dark Theme */}
          <div className="positivus-card-dark p-8 sm:p-12 flex flex-col justify-between min-h-[310px] relative overflow-hidden transition-all duration-200 hover:-translate-y-1">
            <div className="space-y-4">
              <div>
                <span className="positivus-badge-white text-2xl sm:text-3xl font-medium">
                  Explainable
                </span>
                <br />
                <span className="positivus-badge-white text-2xl sm:text-3xl font-medium mt-1">
                  Scoring & Reasons
                </span>
              </div>
              <p className="text-sm text-slate-300 max-w-xs pt-2">
                No black-box answers. Clear bullet points showing exact reasons for eligibility and potential flags.
              </p>
            </div>

            <div className="flex items-center justify-between pt-8">
              <Link
                href="/dashboard"
                className="group flex items-center gap-3 text-base font-semibold text-white"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#191A23] transition group-hover:scale-110">
                  <ArrowUpRight size={20} />
                </span>
                <span className="hidden sm:inline group-hover:underline">View sample breakdown</span>
              </Link>

              <div className="text-[#B9FF66] opacity-90">
                <Lightbulb size={64} strokeWidth={1.5} />
              </div>
            </div>
          </div>

          {/* Card 4: Grey Theme */}
          <div className="positivus-card-grey p-8 sm:p-12 flex flex-col justify-between min-h-[310px] relative overflow-hidden transition-all duration-200 hover:-translate-y-1">
            <div className="space-y-4">
              <div>
                <span className="positivus-badge text-2xl sm:text-3xl font-medium">
                  Personalized
                </span>
                <br />
                <span className="positivus-badge text-2xl sm:text-3xl font-medium mt-1">
                  Document Checklist
                </span>
              </div>
              <p className="text-sm text-[#191A23]/80 max-w-xs pt-2">
                Never face application rejection. Dynamic tracking of Ready, Missing, and Optional certificates.
              </p>
            </div>

            <div className="flex items-center justify-between pt-8">
              <Link
                href="/documents"
                className="group flex items-center gap-3 text-base font-semibold text-[#191A23]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#191A23] text-[#B9FF66] transition group-hover:scale-110">
                  <ArrowUpRight size={20} />
                </span>
                <span className="hidden sm:inline group-hover:underline">Check documents</span>
              </Link>

              <div className="text-[#191A23] opacity-90">
                <FileCheck2 size={64} strokeWidth={1.5} />
              </div>
            </div>
          </div>

          {/* Card 5: Green Theme */}
          <div className="positivus-card-green p-8 sm:p-12 flex flex-col justify-between min-h-[310px] relative overflow-hidden transition-all duration-200 hover:-translate-y-1">
            <div className="space-y-4">
              <div>
                <span className="positivus-badge-white text-2xl sm:text-3xl font-medium">
                  AI Business
                </span>
                <br />
                <span className="positivus-badge-white text-2xl sm:text-3xl font-medium mt-1">
                  Plan Generator
                </span>
              </div>
              <p className="text-sm text-[#191A23]/85 max-w-xs pt-2">
                Turn your business profile into bank-ready project proposals and revenue projections with 1-click.
              </p>
            </div>

            <div className="flex items-center justify-between pt-8">
              <Link
                href="/business-plan"
                className="group flex items-center gap-3 text-base font-semibold text-[#191A23]"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#191A23] text-[#B9FF66] transition group-hover:scale-110">
                  <ArrowUpRight size={20} />
                </span>
                <span className="hidden sm:inline group-hover:underline">Generate plan</span>
              </Link>

              <div className="text-[#191A23] opacity-90">
                <FileText size={64} strokeWidth={1.5} />
              </div>
            </div>
          </div>

          {/* Card 6: Dark Theme */}
          <div className="positivus-card-dark p-8 sm:p-12 flex flex-col justify-between min-h-[310px] relative overflow-hidden transition-all duration-200 hover:-translate-y-1">
            <div className="space-y-4">
              <div>
                <span className="positivus-badge text-2xl sm:text-3xl font-medium">
                  Voice & Multi-
                </span>
                <br />
                <span className="positivus-badge text-2xl sm:text-3xl font-medium mt-1">
                  lingual Assistant
                </span>
              </div>
              <p className="text-sm text-slate-300 max-w-xs pt-2">
                Speak or type in Tamil, Hindi, English, and regional languages. 24/7 grounded factual support.
              </p>
            </div>

            <div className="flex items-center justify-between pt-8">
              <button
                onClick={() => {
                  const chatBtn = document.getElementById("chatbot-toggle-button");
                  if (chatBtn) chatBtn.click();
                }}
                className="group flex items-center gap-3 text-base font-semibold text-white"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#191A23] transition group-hover:scale-110">
                  <ArrowUpRight size={20} />
                </span>
                <span className="hidden sm:inline group-hover:underline">Talk with Udyam AI</span>
              </button>

              <div className="text-[#B9FF66] opacity-90">
                <Bot size={64} strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. "LET'S MAKE THINGS HAPPEN" CTA BANNER */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="positivus-card-grey p-8 sm:p-14 relative overflow-hidden">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#191A23]">
                Let&apos;s make things happen
              </h3>
              <p className="text-base text-[#191A23]/80 max-w-lg leading-relaxed">
                Contact us today or start our guided intake to discover which central and state government schemes can fund your dream business. Zero cost, zero middlemen.
              </p>
              <div className="pt-2">
                <Link
                  href="/onboarding"
                  className="positivus-btn-primary text-base px-8 py-4 shadow-[0px_4px_0px_#191A23] active:translate-y-1 active:shadow-none"
                >
                  Get your free scheme match
                </Link>
              </div>
            </div>

            {/* Right decorative geometric illustration */}
            <div className="lg:col-span-5 hidden lg:flex justify-end">
              <div className="relative flex h-48 w-48 items-center justify-center rounded-full border-2 border-[#191A23] bg-[#B9FF66] shadow-[0px_6px_0px_#191A23]">
                <Sparkles size={80} className="text-[#191A23] animate-pulse" />
                <span className="absolute -top-3 -right-3 rounded-full bg-[#191A23] px-3 py-1 text-xs font-bold text-white">
                  100% Free
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CASE STUDIES SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-16">
          <span className="positivus-badge text-3xl sm:text-4xl font-semibold px-3 py-1 self-start">
            Case Studies
          </span>
          <p className="max-w-xl text-base text-[#191A23]/80 leading-relaxed">
            Explore real-life examples of how our AI-driven scheme matching platform helped grassroots entrepreneurs secure life-changing capital:
          </p>
        </div>

        {/* Large Positivus Dark Container */}
        <div className="positivus-card-dark p-8 sm:p-14">
          <div className="grid gap-10 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-slate-700">
            {/* Case 1 */}
            <div className="space-y-4 md:pr-8">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                For Priya Murugan, a woman food-processing founder from Madurai, UdyamSetu identified the PMFME scheme with a 95% match and guided her to a 35% capital subsidy worth ₹5 Lakhs.
              </p>
              <Link
                href="/dashboard?demo=1"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#B9FF66] hover:underline"
              >
                Learn more <ArrowUpRight size={16} />
              </Link>
            </div>

            {/* Case 2 */}
            <div className="space-y-4 pt-8 md:pt-0 md:px-8">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                For Rajesh Kumar in Dharmapuri, seeking ₹25 Lakhs for an organic fertilizer venture, the platform eliminated collateral hurdles by pairing him with Stand-Up India and CGTMSE guarantee.
              </p>
              <Link
                href="/schemes"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#B9FF66] hover:underline"
              >
                Learn more <ArrowUpRight size={16} />
              </Link>
            </div>

            {/* Case 3 */}
            <div className="space-y-4 pt-8 md:pt-0 md:pl-8">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                A Coimbatore handloom weavers co-operative received instant document guidance for MUDRA Tarun loan, reducing their bank sanction cycle from 90 days to under 18 days.
              </p>
              <Link
                href="/documents"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#B9FF66] hover:underline"
              >
                Learn more <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 6. OUR WORKING PROCESS SECTION (Interactive Positivus Accordion) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-16">
          <span className="positivus-badge text-3xl sm:text-4xl font-semibold px-3 py-1 self-start">
            Our Working Process
          </span>
          <p className="max-w-xl text-base text-[#191A23]/80 leading-relaxed">
            Step-by-Step Guide to Achieving Your Business Goals and Securing Government Backing
          </p>
        </div>

        {/* 6 Accordion Items */}
        <div className="space-y-6">
          {processSteps.map((step, idx) => {
            const isOpen = activeStep === idx;
            return (
              <div
                key={step.num}
                className={`border border-[#191A23] rounded-[36px] sm:rounded-[45px] transition-all duration-300 ${
                  isOpen ? "bg-[#B9FF66] shadow-[0px_5px_0px_#191A23]" : "bg-[#F3F3F3] shadow-[0px_5px_0px_#191A23] hover:bg-[#eaeaea]"
                }`}
              >
                {/* Accordion header click target */}
                <button
                  type="button"
                  onClick={() => setActiveStep(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between p-6 sm:p-9 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-4 sm:gap-7">
                    <span className="text-3xl sm:text-5xl font-extrabold text-[#191A23]">
                      {step.num}
                    </span>
                    <span className="text-lg sm:text-2xl font-semibold text-[#191A23]">
                      {step.title}
                    </span>
                  </div>

                  {/* Circular Positivus Plus/Minus icon button */}
                  <span className="flex h-11 w-11 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-full border border-[#191A23] bg-[#F3F3F3] text-[#191A23] transition-transform duration-200">
                    {isOpen ? <Minus size={24} /> : <Plus size={24} />}
                  </span>
                </button>

                {/* Expanded content */}
                {isOpen && (
                  <div className="px-6 sm:px-9 pb-8 sm:pb-10">
                    <div className="h-[1px] w-full bg-[#191A23]/30 mb-6" />
                    <p className="text-base sm:text-lg text-[#191A23] leading-relaxed max-w-4xl">
                      {step.desc}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. TEAM SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-16">
          <span className="positivus-badge text-3xl sm:text-4xl font-semibold px-3 py-1 self-start">
            Team
          </span>
          <p className="max-w-xl text-base text-[#191A23]/80 leading-relaxed">
            Meet the experienced advisors and engineers dedicated to inclusive public finance and grassroots entrepreneurship:
          </p>
        </div>

        {/* 6 Team Member Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {teamMembers.map((m) => (
            <div
              key={m.name}
              className="positivus-card p-8 bg-white transition hover:-translate-y-1 hover:shadow-[0px_7px_0px_#191A23]"
            >
              <div className="flex items-start justify-between border-b border-[#191A23]/20 pb-6">
                <div className="flex items-center gap-4">
                  {/* Avatar with Positivus star badge */}
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#191A23] bg-[#B9FF66] font-extrabold text-lg text-[#191A23]">
                    {m.name.charAt(0)}
                    <span className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#191A23] text-[10px] text-[#B9FF66]">
                      ✦
                    </span>
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-[#191A23]">{m.name}</h4>
                    <p className="text-xs text-[#191A23]/70">{m.role}</p>
                  </div>
                </div>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#191A23] text-[#B9FF66] hover:scale-105 transition"
                  aria-label={`LinkedIn for ${m.name}`}
                >
                  <ArrowUpRight size={16} />
                </a>
              </div>

              <p className="mt-5 text-sm text-[#191A23]/80 leading-relaxed">
                {m.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-end">
          <Link
            href="/onboarding"
            className="positivus-btn-primary px-8 py-4 shadow-[0px_3px_0px_#191A23]"
          >
            Connect with our mentors <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* 8. TESTIMONIALS SECTION (Positivus Speech Bubbles & Carousel) */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-16">
          <span className="positivus-badge text-3xl sm:text-4xl font-semibold px-3 py-1 self-start">
            Testimonials
          </span>
          <p className="max-w-xl text-base text-[#191A23]/80 leading-relaxed">
            Hear from grassroots entrepreneurs who unlocked government capital using our platform:
          </p>
        </div>

        {/* Big Positivus Dark Carousel Container */}
        <div className="positivus-card-dark p-8 sm:p-16 relative">
          <div className="max-w-3xl mx-auto">
            {/* Speech Bubble Card with Green Border */}
            <div className="positivus-speech-bubble">
              <p className="text-base sm:text-lg leading-relaxed text-white">
                {testimonials[activeTestimonial].quote}
              </p>
            </div>

            {/* Author info below bubble */}
            <div className="mt-10 pl-16">
              <h5 className="text-lg font-bold text-[#B9FF66]">
                {testimonials[activeTestimonial].author}
              </h5>
              <p className="text-sm text-slate-300">
                {testimonials[activeTestimonial].role}
              </p>
            </div>

            {/* Carousel navigation controls (Arrows + Stars) */}
            <div className="mt-12 flex items-center justify-center gap-8">
              <button
                onClick={() =>
                  setActiveTestimonial((prev) => (prev > 0 ? prev - 1 : testimonials.length - 1))
                }
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white hover:bg-[#B9FF66] hover:text-[#191A23] hover:border-[#B9FF66] transition cursor-pointer"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft size={20} />
              </button>

              {/* Star Indicators */}
              <div className="flex items-center gap-3">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTestimonial(i)}
                    className="cursor-pointer transition-transform hover:scale-125"
                    aria-label={`Slide ${i + 1}`}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill={activeTestimonial === i ? "#B9FF66" : "rgba(255,255,255,0.3)"}
                    >
                      <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
                    </svg>
                  </button>
                ))}
              </div>

              <button
                onClick={() =>
                  setActiveTestimonial((prev) => (prev < testimonials.length - 1 ? prev + 1 : 0))
                }
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 text-white hover:bg-[#B9FF66] hover:text-[#191A23] hover:border-[#B9FF66] transition cursor-pointer"
                aria-label="Next Testimonial"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CONTACT US SECTION */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center gap-6 mb-16">
          <span className="positivus-badge text-3xl sm:text-4xl font-semibold px-3 py-1 self-start">
            Contact Us
          </span>
          <p className="max-w-xl text-base text-[#191A23]/80 leading-relaxed">
            Connect with Us: Let&apos;s Discuss Your Entrepreneurship Funding Needs or Demo the Platform
          </p>
        </div>

        {/* Positivus Form Container in Grey */}
        <div className="positivus-card-grey p-8 sm:p-16 relative overflow-hidden">
          <div className="grid gap-12 lg:grid-cols-12 items-center">
            {/* Form */}
            <div className="lg:col-span-7">
              {contactSubmitted ? (
                <div className="rounded-[20px] border border-[#191A23] bg-[#B9FF66] p-8 text-center space-y-3">
                  <span className="text-3xl">🎉</span>
                  <h4 className="text-2xl font-bold text-[#191A23]">Thank you for reaching out!</h4>
                  <p className="text-sm font-medium text-[#191A23]/80">
                    Our MSME advisors will reach out to you within 24 business hours.
                  </p>
                  <button
                    onClick={() => setContactSubmitted(false)}
                    className="mt-4 rounded-[12px] border border-[#191A23] bg-[#191A23] px-6 py-2.5 text-xs font-bold text-white"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setContactSubmitted(true);
                  }}
                  className="space-y-6"
                >
                  {/* Radio buttons */}
                  <div className="flex items-center gap-8">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="contactType"
                        checked={contactType === "match"}
                        onChange={() => setContactType("match")}
                        className="h-5 w-5 accent-[#191A23]"
                      />
                      <span className="text-sm font-semibold text-[#191A23]">
                        Instant Scheme Match
                      </span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="contactType"
                        checked={contactType === "quote"}
                        onChange={() => setContactType("quote")}
                        className="h-5 w-5 accent-[#191A23]"
                      />
                      <span className="text-sm font-semibold text-[#191A23]">
                        General Inquiry / Feedback
                      </span>
                    </label>
                  </div>

                  {/* Name field */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#191A23]">Name*</label>
                    <input
                      required
                      placeholder="Your full name"
                      className="positivus-input w-full"
                    />
                  </div>

                  {/* Email field */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#191A23]">Email*</label>
                    <input
                      type="email"
                      required
                      placeholder="your.email@example.com"
                      className="positivus-input w-full"
                    />
                  </div>

                  {/* Message field */}
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-[#191A23]">Message*</label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Describe your business idea, required funding amount, or scheme questions…"
                      className="positivus-input w-full resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="positivus-btn-primary w-full py-4 text-base font-semibold shadow-[0px_4px_0px_#191A23] active:translate-y-1 active:shadow-none"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Right side Positivus geometric art */}
            <div className="lg:col-span-5 hidden lg:flex justify-center">
              <div className="relative">
                <div className="h-64 w-64 rounded-full border-2 border-[#191A23] bg-white p-6 shadow-[0px_8px_0px_#191A23] flex flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#B9FF66] border border-[#191A23] text-[#191A23] mb-3">
                    <Sparkles size={28} />
                  </div>
                  <h5 className="text-lg font-bold text-[#191A23]">Free Advisory</h5>
                  <p className="text-xs text-[#191A23]/70 mt-1 max-w-[170px]">
                    No fee. Supported under Smart India Hackathon 2024–2026.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
