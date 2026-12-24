"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  Menu, X, Globe, LogOut, LayoutDashboard, FileCheck2,
  ClipboardList, FileText, ShieldCheck, Search, UserCircle2, ArrowRight
} from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import { LANGUAGES, type Lang } from "@/lib/i18n/translations";
import { getUser, clearUser } from "@/lib/client/store";
import type { AppUser } from "@/types";

export default function Navbar() {
  const { t, lang, setLang } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [user, setUserState] = useState<AppUser | null>(null);

  useEffect(() => {
    setUserState(getUser());
  }, [pathname]);

  const links = [
    { href: "/schemes", label: t("exploreSchemes"), icon: Search },
    { href: "/dashboard", label: t("dashboard"), icon: LayoutDashboard },
    { href: "/documents", label: t("documents"), icon: FileCheck2 },
    { href: "/applications", label: t("applications"), icon: ClipboardList },
    { href: "/business-plan", label: t("businessPlan"), icon: FileText },
    { href: "/admin", label: t("admin"), icon: ShieldCheck },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#191A23]/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Logo with Positivus Star */}
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#191A23] text-[#B9FF66] transition-transform duration-200 group-hover:rotate-12 group-hover:scale-105">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="currentColor"
              className="text-[#B9FF66]"
            >
              {/* Positivus 4-point star geometric shape */}
              <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z" />
            </svg>
          </span>
          <span className="text-2xl font-bold tracking-tight text-[#191A23]">
            UdyamSetu <span className="bg-[#B9FF66] text-[#191A23] px-1.5 py-0.5 rounded-[6px] text-lg font-bold border border-[#191A23]/20">AI</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-1 xl:gap-2 lg:flex">
          {links.map((l) => {
            const isActive = pathname.startsWith(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`rounded-[10px] px-3.5 py-2 text-sm font-medium transition duration-150 ${
                  isActive
                    ? "bg-[#B9FF66] text-[#191A23] border border-[#191A23] shadow-[0px_2px_0px_#191A23] font-semibold"
                    : "text-[#191A23] hover:bg-[#F3F3F3] hover:text-black"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
        </nav>

        {/* Right CTA & Controls */}
        <div className="flex items-center gap-3">
          {/* Language Selector */}
          <div className="relative hidden items-center sm:flex">
            <Globe size={15} className="pointer-events-none absolute left-3 text-[#191A23]" />
            <select
              aria-label="Language"
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              className="appearance-none rounded-[12px] border border-[#191A23] bg-white py-2 pl-9 pr-7 text-xs font-semibold text-[#191A23] shadow-[0px_2px_0px_#191A23] hover:bg-[#F3F3F3] focus:outline-none transition cursor-pointer"
            >
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.native}
                </option>
              ))}
            </select>
          </div>

          {user ? (
            <div className="hidden items-center gap-2 lg:flex">
              <span className="flex items-center gap-2 rounded-[14px] border border-[#191A23] bg-[#F3F3F3] px-3.5 py-2 text-sm font-semibold text-[#191A23] shadow-[0px_2px_0px_#191A23]">
                <UserCircle2 size={16} className="text-[#191A23]" />
                {user.name.split(" ")[0]}
              </span>
              <button
                onClick={() => {
                  clearUser();
                  setUserState(null);
                  router.push("/");
                }}
                title={t("logout")}
                className="rounded-[14px] border border-[#191A23] p-2 text-[#191A23] hover:bg-[#191A23] hover:text-[#B9FF66] transition shadow-[0px_2px_0px_#191A23]"
              >
                <LogOut size={16} />
              </button>
            </div>
          ) : (
            <Link
              href="/login"
              className="hidden rounded-[14px] border border-[#191A23] bg-transparent px-5 py-2 text-sm font-medium text-[#191A23] transition duration-200 hover:bg-[#191A23] hover:text-white lg:block shadow-[0px_2px_0px_#191A23]"
            >
              {t("login")}
            </Link>
          )}

          <Link
            href="/onboarding"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-[14px] bg-[#191A23] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#B9FF66] hover:text-[#191A23] border border-[#191A23] shadow-[0px_3px_0px_#191A23] active:translate-y-0.5 active:shadow-none"
          >
            Match Now <ArrowRight size={14} />
          </Link>

          {/* Mobile Menu Button */}
          <button
            className="rounded-[12px] border border-[#191A23] p-2 text-[#191A23] hover:bg-[#F3F3F3] shadow-[0px_2px_0px_#191A23] lg:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div className="border-t border-[#191A23] bg-[#F3F3F3] px-5 py-5 lg:hidden shadow-[0px_8px_0px_#191A23]">
          <div className="grid gap-2">
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2.5 rounded-[12px] border px-4 py-3 text-sm font-semibold transition ${
                  pathname.startsWith(l.href)
                    ? "border-[#191A23] bg-[#B9FF66] text-[#191A23] shadow-[0px_2px_0px_#191A23]"
                    : "border-transparent bg-white text-[#191A23] hover:border-[#191A23]"
                }`}
              >
                <l.icon size={18} className="text-[#191A23]" />
                {l.label}
              </Link>
            ))}
            <div className="mt-3 flex items-center gap-2 border-t border-[#191A23]/20 pt-4">
              <Globe size={16} className="text-[#191A23]" />
              <select
                value={lang}
                onChange={(e) => setLang(e.target.value as Lang)}
                className="flex-1 rounded-[12px] border border-[#191A23] bg-white px-3 py-2 text-sm font-medium"
              >
                {LANGUAGES.map((l) => (
                  <option key={l.code} value={l.code}>
                    {l.native}
                  </option>
                ))}
              </select>
              {user ? (
                <button
                  onClick={() => { clearUser(); setUserState(null); setOpen(false); router.push("/"); }}
                  className="rounded-[12px] border border-[#191A23] bg-white px-4 py-2 text-sm font-semibold text-[#191A23]"
                >
                  {t("logout")}
                </button>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-[12px] border border-[#191A23] bg-[#191A23] px-5 py-2 text-sm font-semibold text-white"
                >
                  {t("login")}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
