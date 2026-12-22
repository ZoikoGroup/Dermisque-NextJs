"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, X } from "lucide-react";
import { HOLIDAY_PATH, type HolidaySale } from "@/lib/holiday-sale";

type Campaign = Pick<HolidaySale, "startsAt" | "endsAt" | "singlePct" | "bundlePct">;
type Status = "upcoming" | "live" | "ended";

const status = (c: Campaign, now = Date.now()): Status =>
  now < Date.parse(c.startsAt) ? "upcoming" : now <= Date.parse(c.endsAt) ? "live" : "ended";

const dayFmt = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", timeZone: "Europe/London" });

/**
 * Holiday sale announcement. Opens every time the home page is shown (first visit, refresh,
 * or navigating back to Home) while the sale is upcoming or live; never after it ends.
 */
export function HolidaySalePopup({ campaign }: { campaign: Campaign }) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const dismiss = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (status(campaign) === "ended") return;
    // on a first visit, wait for the intro splash to finish
    const t = setTimeout(() => setOpen(true), document.documentElement.classList.contains("dq-seen") ? 900 : 2600);
    return () => clearTimeout(t);
  }, [campaign]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && dismiss();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, dismiss]);

  const live = status(campaign) === "live";

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[70] grid grid-cols-[minmax(0,1fr)] place-items-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={dismiss}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="holiday-popup-title"
            className="relative grid w-full max-w-3xl overflow-hidden rounded-2xl bg-[#03392F] text-[#F5EEDF] shadow-2xl grid-cols-1 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]"
            initial={{ opacity: 0, y: 40, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              ref={closeRef}
              type="button"
              onClick={dismiss}
              aria-label="Close"
              className="absolute right-3 top-3 z-20 grid size-9 place-items-center rounded-full bg-white/90 text-[#16201C] shadow transition hover:rotate-90 hover:bg-white"
            >
              <X className="size-4" />
            </button>

            {/* photo */}
            <div className="relative h-56 overflow-hidden bg-[#F4EEE6] sm:h-72 md:h-auto md:min-h-[27rem]">
              <Image
                src="/holiday-sale/gifts/radiance-set.webp"
                alt="Dermisque Radiance gift set: Vitamin C, Skin Brightening and Skin Hydrating serums"
                fill
                priority
                sizes="(min-width:768px) 340px, 100vw"
                className="object-cover object-[50%_70%]"
              />
              <div className="absolute bottom-4 left-4 grid size-24 place-items-center rounded-full border-2 border-dashed border-[#B3263A] bg-[#B3263A] text-center text-white shadow-lg md:size-28">
                <span className="leading-none">
                  <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.2em]">Up to</span>
                  <span className="block font-[family-name:var(--font-bodoni)] text-3xl font-bold md:text-4xl">
                    {Math.max(campaign.singlePct, campaign.bundlePct)}%
                  </span>
                  <span className="block text-[0.6rem] font-semibold uppercase tracking-[0.2em]">off</span>
                </span>
              </div>
            </div>

            {/* copy */}
            <div className="relative flex min-w-0 flex-col p-6 sm:p-8">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.3em] text-[#E7CE97]">
                Dermisque · Holiday sale
              </p>
              <h2
                id="holiday-popup-title"
                className="mt-3 font-[family-name:var(--font-bodoni)] text-3xl font-semibold leading-[1.08] sm:text-4xl"
              >
                {campaign.singlePct}% off every serum.{" "}
                <em className="font-bold text-[#E7CE97]">{campaign.bundlePct}% off bundles &amp; gift sets.</em>
              </h2>
              <p className="mt-3 text-sm text-[#BFD0C7]">
                {dayFmt.format(new Date(campaign.startsAt))} – {dayFmt.format(new Date(campaign.endsAt))}, ending
                23:59 UK time. Prices already include the discount.
              </p>

              <p className="mt-5 text-[0.6rem] font-semibold uppercase tracking-[0.22em] text-[#9DB3A8]">
                {live ? "Sale ends in" : "Sale starts in"}
              </p>
              <Countdown to={live ? campaign.endsAt : campaign.startsAt} />

              <Link
                href={HOLIDAY_PATH}
                onClick={dismiss}
                className="group mt-6 flex h-12 items-center justify-center gap-2 rounded-full bg-[#FFC55C] text-[0.72rem] font-bold uppercase tracking-[0.2em] text-[#1B140A] transition hover:shadow-xl"
              >
                {live ? "Shop the holiday sale" : "Preview the sale"}
                <ArrowRight className="size-4 transition group-hover:translate-x-1" />
              </Link>
              <button
                type="button"
                onClick={dismiss}
                className="mt-3 w-full text-center text-xs text-[#9DB3A8] underline-offset-4 hover:text-white hover:underline"
              >
                Maybe later
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function Countdown({ to }: { to: string }) {
  const target = Date.parse(to);
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);
  const s = Math.max(0, Math.floor((target - now) / 1000));
  const parts: [number, string][] = [
    [Math.floor(s / 86400), "Days"],
    [Math.floor((s % 86400) / 3600), "Hrs"],
    [Math.floor((s % 3600) / 60), "Min"],
    [s % 60, "Sec"],
  ];
  return (
    <div className="mt-2 grid grid-cols-4 gap-2" aria-live="off">
      {parts.map(([n, label]) => (
        <div key={label} className="rounded-lg border border-[rgba(231,206,151,0.3)] bg-[#164B40] py-2 text-center">
          <span className="block text-2xl font-bold tabular-nums text-white">{String(n).padStart(2, "0")}</span>
          <span className="block text-[0.58rem] font-semibold uppercase tracking-[0.18em] text-[#BFD0C7]">{label}</span>
        </div>
      ))}
    </div>
  );
}
