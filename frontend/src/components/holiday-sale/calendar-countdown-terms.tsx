"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { CALENDAR_DAYS, HOLIDAY_FAQS, OFFER_TERMS } from "./data";

const SALE_END_UTC = Date.UTC(2027, 0, 10, 23, 59, 59); // 10 January 2027, 23:59 UK time (GMT = UTC)

const STRIPE_GRADIENT_A =
  "linear-gradient(90deg, rgba(232, 223, 207, 0) 0%, rgba(232, 223, 207, 0) 5%, rgba(232, 223, 207, 1) 5%, rgba(232, 223, 207, 1) 7%, rgba(232, 223, 207, 0) 7%, rgba(232, 223, 207, 0) 11%, rgba(232, 223, 207, 1) 11%, rgba(232, 223, 207, 1) 13%, rgba(232, 223, 207, 0) 13%, rgba(232, 223, 207, 0) 18%, rgba(232, 223, 207, 1) 18%, rgba(232, 223, 207, 1) 20%, rgba(232, 223, 207, 0) 20%, rgba(232, 223, 207, 0) 25%, rgba(232, 223, 207, 1) 25%, rgba(232, 223, 207, 1) 27%, rgba(232, 223, 207, 0) 27%, rgba(232, 223, 207, 0) 31%, rgba(232, 223, 207, 1) 31%, rgba(232, 223, 207, 1) 33%, rgba(232, 223, 207, 0) 33%, rgba(232, 223, 207, 0) 38%, rgba(232, 223, 207, 1) 38%, rgba(232, 223, 207, 1) 40%, rgba(232, 223, 207, 0) 40%, rgba(232, 223, 207, 0) 45%, rgba(232, 223, 207, 1) 45%, rgba(232, 223, 207, 1) 47%, rgba(232, 223, 207, 0) 47%, rgba(232, 223, 207, 0) 51%, rgba(232, 223, 207, 1) 51%, rgba(232, 223, 207, 1) 53%, rgba(232, 223, 207, 0) 53%, rgba(232, 223, 207, 0) 58%, rgba(232, 223, 207, 1) 58%, rgba(232, 223, 207, 1) 60%, rgba(232, 223, 207, 0) 60%, rgba(232, 223, 207, 0) 65%, rgba(232, 223, 207, 1) 65%, rgba(232, 223, 207, 1) 67%, rgba(232, 223, 207, 0) 67%, rgba(232, 223, 207, 0) 71%, rgba(232, 223, 207, 1) 71%, rgba(232, 223, 207, 1) 73%, rgba(232, 223, 207, 0) 73%, rgba(232, 223, 207, 0) 78%, rgba(232, 223, 207, 1) 78%, rgba(232, 223, 207, 1) 80%, rgba(232, 223, 207, 0) 80%, rgba(232, 223, 207, 0) 85%, rgba(232, 223, 207, 1) 85%, rgba(232, 223, 207, 1) 87%, rgba(232, 223, 207, 0) 87%, rgba(232, 223, 207, 0) 91%, rgba(232, 223, 207, 1) 91%, rgba(232, 223, 207, 1) 93%, rgba(232, 223, 207, 0) 93%, rgba(232, 223, 207, 0) 98%, rgba(232, 223, 207, 1) 98%, rgba(232, 223, 207, 1) 100%)";

function getTimeLeft(nowMs: number) {
  const diff = Math.max(0, SALE_END_UTC - nowMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    days: pad(days),
    hours: pad(hours),
    minutes: pad(minutes),
    seconds: pad(seconds),
  };
}

export function HolidayCalendarSection() {
  return (
    <section className="mx-auto flex w-full max-w-[1180px] flex-col gap-[34px] px-[28px]">
      <div className="flex flex-col justify-between gap-[20px] lg:flex-row lg:items-end">
        <div className="flex flex-col gap-[10px]">
          <p className="font-[family-name:var(--font-dm-sans)] text-[12px] font-semibold uppercase tracking-[0.28em] text-[#5C6A63]">
            The holiday calendar
          </p>
          <h2 className="font-[family-name:var(--font-cormorant)] text-[40px] font-medium leading-none text-[#16201C] sm:text-[56px]">
            Four weeks, <em className="font-medium italic text-[#B3263A]">one price</em>
          </h2>
        </div>

        <div className="max-w-[420px] font-[family-name:var(--font-dm-sans)] text-[16px] font-normal leading-[1.6] text-[#5C6A63]">
          <p>
            The same holiday prices run from 12 December to 10
            <br className="hidden sm:inline" /> January. We won’t restart the clock.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-[18px] sm:grid-cols-2 lg:grid-cols-5">
        {CALENDAR_DAYS.map((card) => (
          <article
            key={`${card.month}-${card.day}`}
            className={`relative flex flex-col items-center overflow-hidden rounded-[14px] bg-white shadow-[0_14px_30px_0_rgba(20,30,25,0.08)] ${
              card.isNow ? "border-[3px] border-[#C8A15A]" : ""
            } ${card.isLastDay ? "pb-[40.79px]" : "pb-[20px]"}`}
          >
            {/* Perforated top strip */}
            <div
              className="h-[14px] w-full"
              style={{ backgroundImage: STRIPE_GRADIENT_A }}
            />

            {/* Month band */}
            <div
              className={`relative flex w-full items-center justify-center p-[8px] ${
                card.isLastDay ? "bg-[#B3263A]" : "bg-[#0E3B32]"
              }`}
            >
              <span className="font-[family-name:var(--font-dm-sans)] text-[12px] font-bold tracking-[0.22em] text-white">
                {card.month}
              </span>
              {card.isNow && (
                <span className="absolute right-[10px] top-1/2 -translate-y-1/2 rounded-full bg-[#C8A15A] px-[8px] py-[3px] font-[family-name:var(--font-dm-sans)] text-[9.5px] font-bold tracking-[0.14em] text-[#16201C]">
                  NOW
                </span>
              )}
            </div>

            {/* Day number */}
            <div className="px-[14px] pt-[10px]">
              <span className="block text-center font-[family-name:var(--font-cormorant)] text-[72px] font-semibold leading-none text-[#0E3B32]">
                {card.day}
              </span>
            </div>

            {/* Weekday */}
            <div className="px-[14px]">
              <span className="block text-center font-[family-name:var(--font-dm-sans)] text-[11px] font-semibold tracking-[0.22em] text-[#8A8070]">
                {card.weekday}
              </span>
            </div>

            {/* Title */}
            <div className="pt-[10px]">
              <h3 className="text-center font-[family-name:var(--font-dm-sans)] text-[16px] font-bold text-[#16201C]">
                {card.title}
              </h3>
            </div>

            {/* Description */}
            <div className="px-[14px] pb-[0.69px] pt-[2.89px] text-center font-[family-name:var(--font-dm-sans)] text-[13px] font-normal leading-[1.6] text-[#5C6A63]">
              {card.descLines.map((line, i) => (
                <span key={line}>
                  {i > 0 && <br />}
                  {line}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function HolidayCountdownSection() {
  const [time, setTime] = useState({
    days: "29",
    hours: "18",
    minutes: "32",
    seconds: "30",
  });

  useEffect(() => {
    const update = () => setTime(getTimeLeft(Date.now()));
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  const units = [
    { val: time.days, label: "DAYS" },
    { val: time.hours, label: "HOURS" },
    { val: time.minutes, label: "MINUTES" },
    { val: time.seconds, label: "SECONDS" },
  ];

  return (
    <section className="relative flex min-h-[495.01px] w-full items-center justify-center overflow-hidden bg-[#0B241F] px-[20px] py-[90px]">
      <Image
        src="/holiday-sale/countdown-bg.webp"
        alt=""
        aria-hidden="true"
        fill
        sizes="100vw"
        className="pointer-events-none object-cover opacity-35"
      />

      {/* Top-left corner red ribbon */}
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-10">
        <Image
          src="/holiday-sale/ribbon-countdown-1.svg"
          alt=""
          width={106}
          height={173}
          unoptimized
          className="absolute left-[1px] top-[-0.84px] h-[173px] w-[106px] max-w-none"
        />
        <Image
          src="/holiday-sale/ribbon-countdown-2.svg"
          alt=""
          width={88}
          height={32}
          unoptimized
          className="absolute left-[48px] top-[30.16px] h-[32px] w-[88px] max-w-none"
        />
      </div>

      {/* Frosted glass countdown card */}
      <div className="relative z-10 flex w-full max-w-[744px] flex-col items-center gap-[4px] rounded-[28px] border border-white/20 bg-white/[0.08] px-[24px] py-[40px] text-center backdrop-blur-[10px] sm:px-[50px]">
        <h2 className="font-[family-name:var(--font-cormorant)] text-[36px] font-medium leading-tight text-white sm:text-[46px]">
          Christmas to New Year
        </h2>
        <p className="font-[family-name:var(--font-dm-sans)] text-[16px] font-normal leading-[1.6] text-[#CFE0D7]">
          Ends 10 January 2027 at 23:59
        </p>

        <div className="flex flex-wrap items-center justify-center gap-[12px] pb-[14px] pt-[20px] sm:gap-[18px]">
          {units.map((unit, idx) => (
            <div key={unit.label} className="contents">
              {idx > 0 && (
                <span
                  aria-hidden="true"
                  className="self-start pt-[2px] font-[family-name:var(--font-cormorant)] text-[40px] font-normal leading-none text-[#E7CE97]/50 sm:text-[50px]"
                >
                  :
                </span>
              )}
              <div className="flex min-w-[72px] flex-col items-center gap-[7px] sm:min-w-[96px]">
                <span
                  suppressHydrationWarning
                  className="font-[family-name:var(--font-cormorant)] text-[50px] font-semibold leading-none text-[#E7CE97] tabular-nums sm:text-[64px]"
                >
                  {unit.val}
                </span>
                <span className="font-[family-name:var(--font-dm-sans)] text-[11px] font-bold tracking-[0.22em] text-[#CFE0D7]">
                  {unit.label}
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="font-[family-name:var(--font-dm-sans)] text-[12.5px] font-normal leading-[1.6] text-[#BFD0C7]">
          Counts to the real dates (UK time): opens 12 December 2026, ends 10 January 2027 at 23:59. We never reset it.
        </p>
      </div>
    </section>
  );
}

export function OfferTermsAndFaqsSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="mx-auto flex w-full max-w-[1180px] flex-col gap-[30px] px-[28px]">
      <div className="flex flex-col justify-between gap-[20px] lg:flex-row lg:items-end">
        <div className="flex flex-col gap-[10px]">
          <p className="font-[family-name:var(--font-dm-sans)] text-[12px] font-semibold uppercase tracking-[0.28em] text-[#5C6A63]">
            Offer terms
          </p>
          <h2 className="font-[family-name:var(--font-cormorant)] text-[40px] font-medium leading-none text-[#16201C] sm:text-[56px]">
            Clear terms, <em className="font-medium italic text-[#B3263A]">before you buy</em>
          </h2>
        </div>

        <p className="font-[family-name:var(--font-dm-sans)] text-[16px] font-normal leading-[1.6] text-[#5C6A63]">
          Every condition of the holiday offer, in plain English.
        </p>
      </div>

      {/* 2x4 grid of terms */}
      <div className="grid grid-cols-1 gap-[16px] pt-[4px] md:grid-cols-2">
        {OFFER_TERMS.map((term) => (
          <div
            key={term.title}
            className="flex min-h-[87.59px] items-start gap-[16px] rounded-[16px] border border-[#E8DFCF] bg-white px-[22px] py-[20px]"
          >
            <div className="flex size-[44px] shrink-0 items-center justify-center rounded-[12px] bg-[#F7E3DC] font-[family-name:var(--font-cormorant)] text-[18px] font-bold text-[#B3263A]">
              {term.icon}
            </div>
            <div className="flex flex-col gap-[1.5px]">
              <h3 className="font-[family-name:var(--font-dm-sans)] text-[15px] font-bold leading-snug text-[#16201C]">
                {term.title}
              </h3>
              <p className="font-[family-name:var(--font-dm-sans)] text-[14px] font-normal leading-[1.6] text-[#5C6A63]">
                {term.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* FAQ accordion */}
      <div className="w-full border-t border-[#E2D7C3]">
        {HOLIDAY_FAQS.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={faq.question} className="border-b border-[#E2D7C3]">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-[20px] text-left"
              >
                <span className="font-[family-name:var(--font-cormorant)] text-[22px] font-semibold leading-snug text-[#16201C] sm:text-[24px]">
                  {faq.question}
                </span>
                <span className="shrink-0 font-[family-name:var(--font-cormorant)] text-[24px] font-semibold leading-none text-[#B3263A]">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              {isOpen && (
                <p className="pb-[20px] pr-8 font-[family-name:var(--font-dm-sans)] text-[14px] font-normal leading-[1.6] text-[#5C6A63]">
                  {faq.answer}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
