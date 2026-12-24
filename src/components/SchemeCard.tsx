"use client";

import Link from "next/link";
import {
  Award, BadgeCheck, Bookmark, BookmarkCheck, CheckCircle2, ChevronRight,
  FileText, GitCompareArrows, TriangleAlert, ArrowUpRight,
} from "lucide-react";
import type { MatchResult } from "@/types";
import { formatINR } from "@/lib/matching/engine";
import { useI18n } from "@/lib/i18n/context";

export function ScoreRing({ score, size = 58 }: { score: number; size?: number }) {
  const r = (size - 10) / 2;
  const c = 2 * Math.PI * r;
  const color = score >= 80 ? "#191A23" : score >= 60 ? "#191A23" : "#6B7280";
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#F3F3F3" strokeWidth={6} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          stroke="#B9FF66"
          strokeWidth={6}
          fill="none"
          strokeDasharray={c}
          strokeDashoffset={c - (c * score) / 100}
          strokeLinecap="round"
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-xs font-bold text-[#191A23]">
        {score}%
      </span>
    </div>
  );
}

export default function SchemeCard({
  result,
  rank,
  saved,
  comparing,
  onToggleSave,
  onToggleCompare,
}: {
  result: MatchResult;
  rank: number;
  saved: boolean;
  comparing: boolean;
  onToggleSave: (id: string) => void;
  onToggleCompare: (id: string) => void;
}) {
  const { t } = useI18n();
  const s = result.scheme;
  const isTop = rank === 0;
  const supports = [
    s.loan && "Loan",
    s.subsidy && "Subsidy",
    s.grant && "Grant",
    s.training && "Training",
  ].filter(Boolean) as string[];

  return (
    <div
      className={`relative rounded-[32px] sm:rounded-[40px] border border-[#191A23] bg-white p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:shadow-[0px_7px_0px_#191A23] ${
        isTop ? "shadow-[0px_6px_0px_#191A23] bg-gradient-to-b from-[#B9FF66]/10 via-white to-white" : "shadow-[0px_4px_0px_#191A23]"
      }`}
    >
      {isTop && (
        <span className="absolute -top-3.5 left-7 flex items-center gap-1.5 rounded-[8px] border border-[#191A23] bg-[#B9FF66] px-3.5 py-1 text-xs font-bold text-[#191A23] shadow-[0px_2px_0px_#191A23]">
          <Award size={13} className="text-[#191A23]" /> ✦ {t("topMatch")}
        </span>
      )}

      <div className="flex items-start gap-4">
        <ScoreRing score={result.score} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="text-base sm:text-lg font-bold text-[#191A23] leading-snug">
              {s.name}
            </h3>
            {s.verificationStatus === "verified" ? (
              <span className="inline-flex items-center gap-1 rounded-[6px] border border-[#191A23]/30 bg-[#F3F3F3] px-2 py-0.5 text-[11px] font-bold text-[#191A23]">
                <BadgeCheck size={12} className="text-[#191A23]" /> Verified Official
              </span>
            ) : (
              <span className="rounded-[6px] border border-[#191A23]/30 bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">
                Demo/Prototype
              </span>
            )}
          </div>
          <p className="mt-1 text-xs font-semibold text-[#191A23]/70">{s.ministry}</p>
          <p className="mt-2 line-clamp-2 text-xs sm:text-sm text-[#191A23]/80 leading-relaxed">
            {s.description}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1 rounded-[8px] border border-[#191A23] bg-[#B9FF66] px-2.5 py-1 font-bold text-[#191A23]">
              <CheckCircle2 size={13} /> {t("potentiallyEligible")}
            </span>
            {s.maxFunding && (
              <span className="rounded-[8px] border border-[#191A23] bg-[#F3F3F3] px-2.5 py-1 font-bold text-[#191A23]">
                Up to {formatINR(s.maxFunding)}
              </span>
            )}
            {supports.map((x) => (
              <span
                key={x}
                className="rounded-[8px] border border-[#191A23]/30 bg-white px-2.5 py-1 font-medium text-[#191A23]"
              >
                {x}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Explanations Section */}
      <div className="mt-5 rounded-[20px] border border-[#191A23] bg-[#F3F3F3] p-4">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#191A23]">
          ✦ {t("whyMatches")}
        </p>
        <ul className="mt-2 space-y-1.5">
          {result.reasons.slice(0, 3).map((r, i) => (
            <li key={i} className="flex items-start gap-2 text-xs text-[#191A23] font-medium">
              <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[#191A23]" /> {r}
            </li>
          ))}
          {result.warnings.slice(0, 1).map((w, i) => (
            <li key={`w${i}`} className="flex items-start gap-2 text-xs text-amber-900 font-semibold">
              <TriangleAlert size={14} className="mt-0.5 shrink-0 text-amber-700" /> {w}
            </li>
          ))}
        </ul>
      </div>

      {/* Document hints */}
      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-medium text-[#191A23]/70">
        <FileText size={13} />
        <span>Required:</span>
        <span className="truncate">{s.documents.slice(0, 3).join(" · ")}</span>
        {s.documents.length > 3 && <span className="font-bold">+{s.documents.length - 3} more</span>}
      </div>

      {/* Action Buttons */}
      <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-2 border-t border-[#191A23]/10">
        <Link
          href={`/schemes/${s.id}`}
          className="inline-flex items-center gap-1.5 rounded-[12px] bg-[#191A23] px-4 py-2.5 text-xs sm:text-sm font-bold text-white transition hover:bg-[#B9FF66] hover:text-[#191A23] shadow-[0px_2px_0px_#191A23]"
        >
          {t("viewDetails")} <ArrowUpRight size={15} />
        </Link>
        <button
          onClick={() => onToggleCompare(s.id)}
          className={`inline-flex items-center gap-1.5 rounded-[12px] border border-[#191A23] px-3.5 py-2.5 text-xs sm:text-sm font-semibold transition shadow-[0px_2px_0px_#191A23] ${
            comparing
              ? "bg-[#B9FF66] text-[#191A23]"
              : "bg-white text-[#191A23] hover:bg-[#F3F3F3]"
          }`}
        >
          <GitCompareArrows size={14} /> {comparing ? "Comparing" : t("compare")}
        </button>
        <button
          onClick={() => onToggleSave(s.id)}
          className={`inline-flex items-center gap-1.5 rounded-[12px] border border-[#191A23] px-3.5 py-2.5 text-xs sm:text-sm font-semibold transition shadow-[0px_2px_0px_#191A23] ${
            saved
              ? "bg-[#B9FF66] text-[#191A23]"
              : "bg-white text-[#191A23] hover:bg-[#F3F3F3]"
          }`}
        >
          {saved ? <BookmarkCheck size={14} /> : <Bookmark size={14} />}
          {saved ? t("saved") : t("saveScheme")}
        </button>
      </div>
    </div>
  );
}
