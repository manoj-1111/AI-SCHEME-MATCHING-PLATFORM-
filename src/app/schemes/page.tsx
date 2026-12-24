"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  BadgeCheck, ChevronLeft, ChevronRight, Landmark, Loader2, Search, SlidersHorizontal, ArrowUpRight,
} from "lucide-react";
import type { Scheme } from "@/types";
import { formatINR } from "@/lib/matching/engine";

const PAGE_SIZE = 6;

export default function SchemesPage() {
  const [all, setAll] = useState<Scheme[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [support, setSupport] = useState("All");
  const [page, setPage] = useState(1);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    fetch("/api/schemes")
      .then((r) => r.json())
      .then((d) => {
        if (d.schemes) setAll(d.schemes);
        else setError(d.error || "Failed to load schemes");
      })
      .catch(() => setError("Network error — could not load schemes"))
      .finally(() => setLoading(false));
  }, []);

  // Debounced search
  useEffect(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setDebounced(query);
      setPage(1);
    }, 300);
    return () => { if (timer.current) clearTimeout(timer.current); };
  }, [query]);

  const filtered = useMemo(() => {
    const q = debounced.toLowerCase();
    return all.filter((s) => {
      const okQ =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.ministry.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q) ||
        s.sectors.some((x) => x.toLowerCase().includes(q));
      const okS =
        support === "All" ||
        (support === "Loan" && s.loan) ||
        (support === "Subsidy" && s.subsidy) ||
        (support === "Grant" && s.grant) ||
        (support === "Training" && s.training);
      return okQ && okS;
    });
  }, [all, debounced, support]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      {/* Positivus Header */}
      <div className="flex flex-col md:flex-row md:items-center gap-6 mb-10">
        <span className="positivus-badge text-3xl sm:text-4xl font-semibold px-3 py-1 self-start">
          Explore Schemes
        </span>
        <p className="max-w-xl text-base text-[#191A23]/80 leading-relaxed">
          {all.length} central & state government schemes in our verified database. Filter by financial support type or search by keyword:
        </p>
      </div>

      {/* Positivus Filter & Search Bar */}
      <div className="flex flex-wrap items-center gap-4 rounded-[24px] border border-[#191A23] bg-[#F3F3F3] p-4 shadow-[0px_4px_0px_#191A23]">
        <div className="relative min-w-[260px] flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#191A23]/60" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search schemes by name, sector, ministry…"
            className="positivus-input w-full pl-11 py-3 text-sm"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <SlidersHorizontal size={16} className="text-[#191A23] mr-1 hidden sm:inline" />
          {["All", "Loan", "Subsidy", "Grant", "Training"].map((s) => (
            <button
              key={s}
              onClick={() => { setSupport(s); setPage(1); }}
              className={`rounded-[12px] border border-[#191A23] px-4 py-2 text-xs font-bold transition shadow-[0px_2px_0px_#191A23] cursor-pointer ${
                support === s
                  ? "bg-[#B9FF66] text-[#191A23]"
                  : "bg-white text-[#191A23] hover:bg-slate-100"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-24">
          <Loader2 className="animate-spin text-[#191A23]" size={32} />
        </div>
      ) : error ? (
        <div className="mt-10 rounded-[24px] border border-[#191A23] bg-red-100 p-8 text-center text-sm font-semibold text-red-900 shadow-[0px_4px_0px_#191A23]">
          {error}
        </div>
      ) : filtered.length === 0 ? (
        <div className="mt-10 rounded-[32px] border border-[#191A23] bg-[#F3F3F3] p-12 text-center shadow-[0px_4px_0px_#191A23]">
          <Search size={36} className="mx-auto text-[#191A23]/40" />
          <p className="mt-4 text-base font-semibold text-[#191A23]">
            No schemes found for &quot;{debounced}&quot;.
          </p>
          <p className="text-xs text-[#191A23]/70 mt-1">
            Try adjusting your search keywords or switching support filter back to &quot;All&quot;.
          </p>
        </div>
      ) : (
        <>
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {visible.map((s) => (
              <Link
                key={s.id}
                href={`/schemes/${s.id}`}
                className="group rounded-[32px] border border-[#191A23] bg-white p-7 shadow-[0px_4px_0px_#191A23] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0px_7px_0px_#191A23] flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[14px] border border-[#191A23] bg-[#B9FF66] text-[#191A23]">
                      <Landmark size={20} />
                    </span>
                    {s.verificationStatus === "verified" ? (
                      <span className="inline-flex items-center gap-1 rounded-[8px] border border-[#191A23] bg-[#F3F3F3] px-2.5 py-1 text-[11px] font-bold text-[#191A23]">
                        <BadgeCheck size={12} /> Verified Source
                      </span>
                    ) : (
                      <span className="rounded-[8px] border border-[#191A23] bg-amber-100 px-2.5 py-1 text-[11px] font-bold text-amber-900">
                        Demo Data
                      </span>
                    )}
                  </div>

                  <h3 className="mt-4 text-lg font-bold text-[#191A23] group-hover:text-black leading-snug">
                    {s.name}
                  </h3>
                  <p className="text-xs font-semibold text-[#191A23]/70 mt-1">{s.ministry}</p>
                  <p className="mt-3 line-clamp-2 text-xs sm:text-sm text-[#191A23]/80 leading-relaxed">
                    {s.description}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-[#191A23]/10 flex items-center justify-between">
                  <div className="flex flex-wrap gap-1.5 text-[11px] font-semibold">
                    {s.loan && <span className="rounded-[6px] border border-[#191A23]/30 bg-[#F3F3F3] px-2 py-0.5 text-[#191A23]">Loan</span>}
                    {s.subsidy && <span className="rounded-[6px] border border-[#191A23] bg-[#B9FF66] px-2 py-0.5 text-[#191A23]">Subsidy</span>}
                    {s.grant && <span className="rounded-[6px] border border-[#191A23]/30 bg-[#F3F3F3] px-2 py-0.5 text-[#191A23]">Grant</span>}
                    {s.training && <span className="rounded-[6px] border border-[#191A23]/30 bg-[#F3F3F3] px-2 py-0.5 text-[#191A23]">Training</span>}
                    {s.maxFunding && (
                      <span className="rounded-[6px] border border-[#191A23] bg-[#191A23] px-2 py-0.5 text-white">
                        Up to {formatINR(s.maxFunding)}
                      </span>
                    )}
                  </div>

                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#191A23] text-[#B9FF66] transition group-hover:scale-110 ml-2">
                    <ArrowUpRight size={16} />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {pages > 1 && (
            <div className="mt-10 flex items-center justify-center gap-2">
              <button
                onClick={() => setPage(Math.max(1, page - 1))}
                disabled={page === 1}
                className="rounded-[12px] border border-[#191A23] p-2.5 text-[#191A23] bg-white hover:bg-[#F3F3F3] disabled:opacity-30 shadow-[0px_2px_0px_#191A23] cursor-pointer"
                aria-label="Previous page"
              >
                <ChevronLeft size={18} />
              </button>
              {Array.from({ length: pages }, (_, i) => (
                <button
                  key={i}
                  onClick={() => setPage(i + 1)}
                  className={`h-10 w-10 rounded-[12px] text-sm font-bold border border-[#191A23] transition cursor-pointer shadow-[0px_2px_0px_#191A23] ${
                    page === i + 1
                      ? "bg-[#B9FF66] text-[#191A23]"
                      : "bg-white text-[#191A23] hover:bg-[#F3F3F3]"
                  }`}
                >
                  {i + 1}
                </button>
              ))}
              <button
                onClick={() => setPage(Math.min(pages, page + 1))}
                disabled={page === pages}
                className="rounded-[12px] border border-[#191A23] p-2.5 text-[#191A23] bg-white hover:bg-[#F3F3F3] disabled:opacity-30 shadow-[0px_2px_0px_#191A23] cursor-pointer"
                aria-label="Next page"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
