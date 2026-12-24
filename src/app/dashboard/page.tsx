"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  Bookmark, ChevronDown, ClipboardList, GitCompareArrows, Loader2, Pencil,
  ShieldAlert, Sparkles, TrendingUp, UserRound, XCircle, ArrowRight,
} from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import SchemeCard from "@/components/SchemeCard";
import {
  getCompareList, getMatches, getProfile, getSaved, getUser, profileCompletion,
  setMatches, toggleCompare, toggleSaved, type CachedMatches,
} from "@/lib/client/store";
import { formatINR } from "@/lib/matching/engine";
import type { UserProfile } from "@/types";

export default function DashboardPage() {
  const { t } = useI18n();
  const router = useRouter();
  const [profile, setProfileState] = useState<UserProfile | null>(null);
  const [matches, setMatchesState] = useState<CachedMatches | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [saved, setSaved] = useState<string[]>([]);
  const [compare, setCompare] = useState<string[]>([]);
  const [showIneligible, setShowIneligible] = useState(false);
  const [appCount, setAppCount] = useState(0);

  const refresh = useCallback(async (p: UserProfile) => {
    setLoading(true);
    setError("");
    try {
      const user = getUser();
      const res = await fetch("/api/match", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ profile: p, userId: user?.id }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Matching failed");
      const cached = { eligible: data.eligible, ineligible: data.ineligible, generatedAt: new Date().toISOString() };
      setMatches(cached);
      setMatchesState(cached);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not load recommendations");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const p = getProfile();
    setProfileState(p);
    setSaved(getSaved());
    setCompare(getCompareList());
    if (!p) { setLoading(false); return; }
    const cached = getMatches();
    if (cached) { setMatchesState(cached); setLoading(false); }
    else refresh(p);

    const user = getUser();
    if (user)
      fetch(`/api/applications?userId=${user.id}`)
        .then((r) => r.json())
        .then((d) => setAppCount(d.applications?.length ?? 0))
        .catch(() => {});
  }, [refresh]);

  if (!loading && !profile) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#191A23] bg-[#B9FF66] shadow-[0px_4px_0px_#191A23]">
          <UserRound size={32} className="text-[#191A23]" />
        </div>
        <h1 className="mt-6 text-2xl font-bold text-[#191A23]">No profile created yet</h1>
        <p className="mt-2 text-sm text-[#191A23]/70">
          Complete our quick 3-minute profile intake to receive ranked, explainable government scheme recommendations.
        </p>
        <Link
          href="/onboarding"
          className="mt-8 positivus-btn-primary shadow-[0px_4px_0px_#191A23] px-7 py-3.5"
        >
          <Sparkles size={16} /> {t("findMySchemes")} <ArrowRight size={16} />
        </Link>
      </div>
    );
  }

  const eligible = matches?.eligible ?? [];
  const ineligible = matches?.ineligible ?? [];
  const completion = profileCompletion(profile);

  const stats = [
    { label: t("profileCompletion"), value: `${completion}%`, icon: UserRound, href: "/onboarding", color: "#F3F3F3" },
    { label: t("recommendedSchemes"), value: String(eligible.length), icon: TrendingUp, href: "#recommendations", color: "#B9FF66" },
    { label: t("savedSchemes"), value: String(saved.length), icon: Bookmark, href: "#recommendations", color: "#F3F3F3" },
    { label: t("myApplications"), value: String(appCount), icon: ClipboardList, href: "/applications", color: "#FFFFFF" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Positivus Header & Quick Controls */}
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-[#191A23]/10 pb-8">
        <div>
          <span className="positivus-badge text-3xl sm:text-4xl font-semibold px-3 py-1">
            {t("yourRecommendations")}
          </span>
          <p className="mt-3 text-sm font-semibold text-[#191A23]">
            Namaste{profile ? `, ${profile.fullName}` : ""} 👋
          </p>
          <p className="mt-1 text-xs sm:text-sm text-[#191A23]/70">
            {profile && (
              <>
                Category: <strong className="text-[#191A23]">{profile.category}</strong> · {profile.gender} · {profile.state} · Sector: <strong className="text-[#191A23]">{profile.sector}</strong> · Funding Goal: <strong className="text-[#191A23]">{formatINR(profile.fundingRequired)}</strong>
              </>
            )}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link
            href="/onboarding"
            className="positivus-btn-secondary text-xs sm:text-sm px-4 py-2.5 shadow-[0px_2px_0px_#191A23]"
          >
            <Pencil size={14} /> Edit Profile
          </Link>
          <button
            onClick={() => profile && refresh(profile)}
            className="positivus-btn-primary text-xs sm:text-sm px-5 py-2.5 shadow-[0px_3px_0px_#191A23] cursor-pointer"
          >
            <Sparkles size={14} /> Re-match AI
          </button>
        </div>
      </div>

      {/* 4 Stat Cards in Positivus Style */}
      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="rounded-[28px] border border-[#191A23] p-6 shadow-[0px_4px_0px_#191A23] transition-all hover:-translate-y-1 hover:shadow-[0px_6px_0px_#191A23]"
            style={{ backgroundColor: s.color }}
          >
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#191A23] bg-white text-[#191A23]">
                <s.icon size={18} />
              </span>
              <span className="text-xs font-bold text-[#191A23]">✦</span>
            </div>
            <p className="mt-4 text-3xl sm:text-4xl font-extrabold text-[#191A23] tracking-tight">{s.value}</p>
            <p className="mt-1 text-xs font-bold text-[#191A23]/70">{s.label}</p>
          </Link>
        ))}
      </div>

      {/* Comparison Banner */}
      {compare.length >= 2 && (
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-4 rounded-[24px] border border-[#191A23] bg-[#B9FF66] px-6 py-4 shadow-[0px_4px_0px_#191A23]">
          <p className="text-sm font-bold text-[#191A23]">
            ✦ {compare.length} schemes queued for side-by-side comparison
          </p>
          <Link
            href="/compare"
            className="positivus-btn-primary text-xs sm:text-sm px-5 py-2.5 shadow-[0px_2px_0px_#191A23]"
          >
            <GitCompareArrows size={15} /> Compare Now
          </Link>
        </div>
      )}

      {/* Policy Disclaimer Pill */}
      <div className="mt-6 flex items-start gap-3 rounded-[20px] border border-[#191A23] bg-[#F3F3F3] p-4 text-xs font-medium text-[#191A23] shadow-[0px_2px_0px_#191A23]">
        <ShieldAlert size={16} className="mt-0.5 shrink-0 text-[#191A23]" />
        <span>
          {t("disclaimer")} Match scores are calculated using verified scheme guidelines. Final sanction decisions rest exclusively with the designated bank or ministry portal.
        </span>
      </div>

      {/* Recommendations Feed */}
      <div id="recommendations" className="mt-10 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#191A23]">
            Eligible Schemes Ranked By Suitability ({eligible.length})
          </h2>
          <span className="text-xs font-semibold text-[#191A23]/60">
            Weighted Score: Category (20%) + Sector (15%) + Income (15%) + Other (50%)
          </span>
        </div>

        {loading ? (
          <div className="flex flex-col items-center gap-3 py-24 text-[#191A23]">
            <Loader2 size={36} className="animate-spin text-[#191A23]" />
            <p className="text-base font-bold">Evaluating eligibility rules & ranking schemes…</p>
          </div>
        ) : error ? (
          <div className="rounded-[28px] border border-[#191A23] bg-red-100 p-8 text-center">
            <p className="text-base font-bold text-red-900">{error}</p>
            <button
              onClick={() => profile && refresh(profile)}
              className="mt-4 positivus-btn-primary px-6 py-2.5 text-xs font-bold"
            >
              Try Again
            </button>
          </div>
        ) : eligible.length === 0 ? (
          <div className="rounded-[36px] border border-[#191A23] bg-[#F3F3F3] p-12 text-center shadow-[0px_4px_0px_#191A23]">
            <XCircle size={44} className="mx-auto text-[#191A23]/50" />
            <p className="mt-4 text-lg font-bold text-[#191A23]">{t("noMatches")}</p>
            <p className="mt-1 text-xs text-[#191A23]/70">
              Try adjusting your funding amount or business sector in your profile.
            </p>
            <Link
              href="/onboarding"
              className="mt-6 positivus-btn-primary text-xs font-bold px-6 py-3"
            >
              Update Profile
            </Link>
          </div>
        ) : (
          <div className="space-y-6">
            {eligible.map((r, i) => (
              <SchemeCard
                key={r.schemeId}
                result={r}
                rank={i}
                saved={saved.includes(r.schemeId)}
                comparing={compare.includes(r.schemeId)}
                onToggleSave={(id) => setSaved(toggleSaved(id))}
                onToggleCompare={(id) => setCompare(toggleCompare(id))}
              />
            ))}
          </div>
        )}
      </div>

      {/* Ineligible Schemes Accordion for Full Transparency */}
      {!loading && ineligible.length > 0 && (
        <div className="mt-14">
          <button
            onClick={() => setShowIneligible(!showIneligible)}
            className="flex w-full items-center justify-between rounded-[24px] border border-[#191A23] bg-[#F3F3F3] px-6 py-4 text-sm font-bold text-[#191A23] shadow-[0px_3px_0px_#191A23] transition hover:bg-[#eaeaea] cursor-pointer"
          >
            <span>
              ✦ View {ineligible.length} Schemes Where Specific Hard Rules Were Not Met (Audit & Transparency)
            </span>
            <ChevronDown size={18} className={`transition-transform duration-200 ${showIneligible ? "rotate-180" : ""}`} />
          </button>

          {showIneligible && (
            <div className="mt-4 space-y-4">
              {ineligible.map((r) => (
                <div
                  key={r.schemeId}
                  className="rounded-[24px] border border-[#191A23] bg-white p-5 shadow-[0px_2px_0px_#191A23]"
                >
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-base font-bold text-[#191A23]">{r.schemeName}</p>
                    <span className="shrink-0 rounded-[8px] border border-[#191A23] bg-[#F3F3F3] px-2.5 py-1 text-xs font-bold text-[#191A23]">
                      Hard Rule Mismatch
                    </span>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {r.hardFailures.map((f, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs font-semibold text-red-700">
                        <XCircle size={14} className="mt-0.5 shrink-0 text-red-600" /> {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
