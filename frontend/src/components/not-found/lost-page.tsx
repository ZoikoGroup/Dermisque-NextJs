"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { motion, useReducedMotion, type Transition } from "motion/react";
import { ArrowRight, Search, Sparkles } from "lucide-react";
import { ButtonLink } from "@/components/ui/button";

const PICKS = [
  { name: "3X Vitamin C Face Serum", href: "/product/vitamin-c-face-serum", img: "/products/vitamin-c.webp" },
  { name: "3X Lip Serum", href: "/product/lip-serum", img: "/products/lip-serum.webp" },
  { name: "3X Gluta Glow Face Serum", href: "/product/gluta-glow-face-serum", img: "/products/gluta-glow.webp" },
];

/* ───────────── little beauty illustrations ───────────── */

function DropperBottle() {
  return (
    <svg viewBox="0 0 120 200" className="h-full w-full drop-shadow-[0_18px_30px_rgba(190,90,110,0.28)]" aria-hidden>
      <defs>
        <linearGradient id="nf-glass" x1="0" x2="1">
          <stop offset="0" stopColor="#f7c9d2" />
          <stop offset="0.55" stopColor="#f1a7b6" />
          <stop offset="1" stopColor="#e48aa0" />
        </linearGradient>
        <linearGradient id="nf-serum" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd9a8" />
          <stop offset="1" stopColor="#ffb36b" />
        </linearGradient>
        <linearGradient id="nf-cap" x1="0" x2="1">
          <stop offset="0" stopColor="#d9b67a" />
          <stop offset="0.5" stopColor="#f4dfae" />
          <stop offset="1" stopColor="#b8955a" />
        </linearGradient>
      </defs>
      {/* rubber bulb */}
      <path d="M44 8c0-6 32-6 32 0v30H44z" fill="#2b2230" />
      <ellipse cx="60" cy="9" rx="16" ry="6" fill="#3d3142" />
      {/* gold collar */}
      <rect x="38" y="36" width="44" height="22" rx="5" fill="url(#nf-cap)" />
      <rect x="38" y="44" width="44" height="2" fill="#fff" opacity="0.45" />
      {/* bottle */}
      <path d="M48 58h24v10c18 6 30 20 30 40v62c0 14-10 24-24 24H42c-14 0-24-10-24-24v-62c0-20 12-34 30-40z"
        fill="url(#nf-glass)" />
      {/* serum inside */}
      <path d="M22 128h76v42c0 11-8 19-19 19H41c-11 0-19-8-19-19z" fill="url(#nf-serum)" opacity="0.92" />
      <path d="M22 128c12 6 26 6 38 0s26-6 38 0" fill="none" stroke="#fff" strokeWidth="2" opacity="0.6" />
      {/* label */}
      <rect x="34" y="96" width="52" height="26" rx="6" fill="#fff" opacity="0.92" />
      <text x="60" y="113" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f3d35"
        fontFamily="Georgia, serif" letterSpacing="1.5">Σ 3X</text>
      {/* shine */}
      <path d="M30 98c0-12 6-20 14-24" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />
      <circle cx="30" cy="112" r="3" fill="#fff" opacity="0.6" />
    </svg>
  );
}

function CreamJar() {
  return (
    <svg viewBox="0 0 120 90" className="h-full w-full drop-shadow-[0_12px_20px_rgba(190,90,110,0.22)]" aria-hidden>
      <defs>
        <linearGradient id="nf-jar" x1="0" x2="1">
          <stop offset="0" stopColor="#fbe3e8" />
          <stop offset="1" stopColor="#efb9c6" />
        </linearGradient>
      </defs>
      <path d="M14 34h92v38c0 8-6 14-14 14H28c-8 0-14-6-14-14z" fill="url(#nf-jar)" />
      <rect x="10" y="20" width="100" height="16" rx="6" fill="#d9b67a" />
      {/* whipped cream swirl */}
      <path d="M26 22c4-16 16-20 26-14 6-10 22-8 26 2 10-4 18 2 16 12z" fill="#fffaf5" />
      <path d="M44 14c6-4 14-2 18 4M66 12c6 0 10 4 12 8" stroke="#f4d7de" strokeWidth="2" fill="none" strokeLinecap="round" />
      <rect x="40" y="52" width="40" height="14" rx="4" fill="#fff" opacity="0.8" />
      <path d="M22 44v22" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity="0.55" />
    </svg>
  );
}

function Lipstick() {
  return (
    <svg viewBox="0 0 50 130" className="h-full w-full drop-shadow-[0_12px_20px_rgba(190,60,90,0.25)]" aria-hidden>
      <path d="M16 18c0-10 18-16 18-16v40H16z" fill="#d6456b" />
      <path d="M16 18c0-10 18-16 18-16" stroke="#fff" strokeWidth="2" opacity="0.4" fill="none" />
      <rect x="12" y="40" width="26" height="22" rx="3" fill="#e9cf9a" />
      <rect x="8" y="60" width="34" height="66" rx="6" fill="#2b2230" />
      <rect x="8" y="60" width="34" height="8" fill="#d9b67a" />
      <path d="M15 76v40" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.25" />
    </svg>
  );
}

function Compact() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full drop-shadow-[0_12px_20px_rgba(190,90,110,0.22)]" aria-hidden>
      <circle cx="50" cy="50" r="44" fill="#d9b67a" />
      <circle cx="50" cy="50" r="36" fill="#f6d2da" />
      <circle cx="50" cy="50" r="36" fill="none" stroke="#fff" strokeWidth="2" opacity="0.6" />
      <path d="M30 40c6-10 18-14 28-10" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.7" />
      <circle cx="62" cy="60" r="6" fill="#fff" opacity="0.45" />
    </svg>
  );
}

function Sparkle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 0c1 7 5 11 12 12-7 1-11 5-12 12-1-7-5-11-12-12 7-1 11-5 12-12z" fill="currentColor" />
    </svg>
  );
}

/* ───────────── page ───────────── */

export function LostPage() {
  const still = useReducedMotion();
  const router = useRouter();
  const [q, setQ] = useState("");

  const float = (y: number, rotate: number, duration: number, delay = 0) =>
    still ? {} : {
      animate: { y: [0, -y, 0], rotate: [0, rotate, 0] },
      transition: { duration, delay, repeat: Infinity, ease: "easeInOut" } as Transition,
    };

  return (
    <main className="relative isolate flex min-h-svh flex-col overflow-hidden bg-[radial-gradient(120%_90%_at_50%_0%,#fff4f1_0%,#fde7ea_45%,#f9dfe5_70%,#f4efe7_100%)] text-ink">
      {/* soft blobs */}
      <div aria-hidden className="pointer-events-none absolute -left-24 top-10 size-[380px] rounded-full bg-[#ffc6d3]/60 blur-[90px]" />
      <div aria-hidden className="pointer-events-none absolute -right-24 bottom-0 size-[420px] rounded-full bg-[#ffd9b0]/55 blur-[100px]" />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 size-[300px] -translate-x-1/2 rounded-full bg-white/60 blur-[80px]" />

      {/* rising bubbles */}
      {!still && (
        <div aria-hidden className="pointer-events-none absolute inset-0">
          {Array.from({ length: 14 }).map((_, i) => (
            <motion.span
              key={i}
              className="absolute bottom-[-40px] rounded-full border border-white/80 bg-white/30 backdrop-blur-[1px]"
              style={{ left: `${(i * 71) % 100}%`, width: 10 + ((i * 7) % 22), height: 10 + ((i * 7) % 22) }}
              animate={{ y: [0, -900], x: [0, i % 2 ? 24 : -24, 0], opacity: [0, 0.9, 0] }}
              transition={{ duration: 9 + (i % 5) * 2, delay: i * 0.8, repeat: Infinity, ease: "easeOut" }}
            />
          ))}
        </div>
      )}

      {/* top bar */}
      <header className="relative z-10 flex items-center justify-between px-6 py-5 sm:px-10">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.png" alt="Dermisque" width={140} height={36} className="h-8 w-auto" priority />
        </Link>
        <Link href="/shop" className="text-sm font-medium text-[#8a3a52] underline-offset-4 hover:underline">
          Shop serums
        </Link>
      </header>

      <section className="relative z-10 mx-auto flex w-full max-w-5xl flex-1 flex-col items-center justify-center px-6 pb-16 text-center">
        {/* floating beauty kit */}
        <motion.div className="absolute left-[4%] top-[6%] hidden h-24 w-32 sm:block" {...float(14, -6, 6)}>
          <CreamJar />
        </motion.div>
        <motion.div className="absolute right-[6%] top-[4%] hidden h-32 w-12 sm:block" {...float(18, 10, 5.2, 0.6)}>
          <Lipstick />
        </motion.div>
        <motion.div className="absolute bottom-[36%] left-[6%] hidden size-20 md:block" {...float(12, 14, 7, 1.2)}>
          <Compact />
        </motion.div>
        <motion.div className="absolute bottom-[36%] right-[5%] hidden h-20 w-28 md:block" {...float(10, 6, 6.5, 0.3)}>
          <CreamJar />
        </motion.div>

        {/* twinkles */}
        {[
          "left-[18%] top-[18%] size-5 text-[#e48aa0]",
          "right-[20%] top-[24%] size-4 text-[#d9b67a]",
          "left-[28%] bottom-[34%] size-3 text-[#d9b67a]",
          "right-[26%] bottom-[30%] size-5 text-[#e48aa0]",
          "left-1/2 top-[8%] size-3 text-[#f1a7b6]",
        ].map((c, i) => (
          <motion.span
            key={c}
            aria-hidden
            className={`absolute ${c}`}
            animate={still ? undefined : { scale: [0.4, 1.15, 0.4], opacity: [0.2, 1, 0.2], rotate: [0, 90, 0] }}
            transition={{ duration: 2.4, delay: i * 0.45, repeat: Infinity, ease: "easeInOut" }}
          >
            <Sparkle className="size-full" />
          </motion.span>
        ))}

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-[#e48aa0]/40 bg-white/70 px-4 py-1.5 text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#8a3a52]"
        >
          <Sparkles className="size-3.5" /> Error 404
        </motion.p>

        {/* 4 [bottle] 4 */}
        <div className="mt-6 flex items-end justify-center gap-2 sm:gap-5" aria-label="404">
          {["4", null, "4"].map((ch, i) =>
            ch ? (
              <motion.span
                key={i}
                aria-hidden
                initial={{ opacity: 0, y: 40, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ type: "spring", stiffness: 140, damping: 12, delay: i * 0.15 }}
                className="bg-[linear-gradient(160deg,#f29bb0_0%,#d6456b_55%,#8a3a52_100%)] bg-clip-text font-display text-[7.5rem] leading-[0.85] text-transparent drop-shadow-[0_10px_25px_rgba(214,69,107,0.25)] sm:text-[11rem]"
              >
                {ch}
              </motion.span>
            ) : (
              <div key={i} className="relative h-[8.5rem] w-[5.2rem] sm:h-[12.5rem] sm:w-[7.5rem]">
                <motion.div
                  className="h-full w-full origin-bottom"
                  initial={{ opacity: 0, y: -60, rotate: -20 }}
                  animate={still ? { opacity: 1, y: 0, rotate: 0 } : { opacity: 1, y: 0, rotate: [0, -6, 6, 0] }}
                  transition={
                    still
                      ? { duration: 0.4 }
                      : { opacity: { duration: 0.5 }, y: { type: "spring", stiffness: 120, damping: 10 },
                          rotate: { duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 } }
                  }
                >
                  <DropperBottle />
                </motion.div>
                {/* serum drops falling from the dropper */}
                {!still && [0, 1, 2].map((d) => (
                  <motion.span
                    key={d}
                    aria-hidden
                    className="absolute left-1/2 top-full block size-3 -translate-x-1/2 rounded-[50%_50%_50%_50%/60%_60%_40%_40%] bg-[linear-gradient(180deg,#ffd9a8,#ff9e6b)] shadow-[0_2px_6px_rgba(255,140,90,0.45)]"
                    initial={{ y: -6, opacity: 0, scale: 0.6 }}
                    animate={{ y: [-6, 30], opacity: [0, 1, 0], scale: [0.6, 1, 0.8] }}
                    transition={{ duration: 1.8, delay: 1.2 + d * 0.6, repeat: Infinity, repeatDelay: 0.6, ease: "easeIn" }}
                  />
                ))}
              </div>
            ),
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-12"
        >
          <h1 className="font-display text-3xl leading-tight text-[#3a1f2a] sm:text-5xl">
            Oops, this page slipped out of your routine
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[#6b4a55] sm:text-lg">
            Like the last drop of your favourite serum, it&apos;s gone. The link may be old or the page has moved.
            Let&apos;s get your glow back on track.
          </p>

          <form
            role="search"
            onSubmit={(e) => {
              e.preventDefault();
              router.push(q.trim() ? `/shop?q=${encodeURIComponent(q.trim())}` : "/shop");
            }}
            className="mx-auto mt-8 flex max-w-md items-center gap-2 rounded-full border border-[#e48aa0]/40 bg-white/85 p-1.5 pl-5 shadow-[0_10px_30px_rgba(214,69,107,0.12)] backdrop-blur"
          >
            <Search className="size-4 shrink-0 text-[#b0627a]" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search serums, e.g. Vitamin C"
              aria-label="Search products"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[#b98a98]"
            />
            <button
              type="submit"
              className="rounded-full bg-[linear-gradient(135deg,#e46b8b,#c23c63)] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
            >
              Search
            </button>
          </form>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <ButtonLink href="/">Back to home</ButtonLink>
            <ButtonLink href="/skin-assessment" variant="outline">Find my routine</ButtonLink>
          </div>
        </motion.div>

        {/* glow picks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-14 w-full"
        >
          <p className="text-[0.7rem] font-semibold uppercase tracking-[0.28em] text-[#8a3a52]">
            While you&apos;re here, loved by our customers
          </p>
          <div className="mx-auto mt-5 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
            {PICKS.map((p) => (
              <motion.div key={p.href} whileHover={still ? undefined : { y: -6 }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
                <Link
                  href={p.href}
                  className="group flex items-center gap-3 rounded-2xl border border-white/80 bg-white/70 p-3 text-left shadow-[0_8px_24px_rgba(190,90,110,0.12)] backdrop-blur transition hover:bg-white"
                >
                  <span className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-[#fde7ea]">
                    <Image src={p.img} alt="" fill sizes="64px" className="object-cover transition duration-500 group-hover:scale-110" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-semibold leading-snug text-[#3a1f2a]">{p.name}</span>
                    <span className="mt-1 inline-flex items-center gap-1 text-xs text-[#b0627a]">
                      Shop now <ArrowRight className="size-3 transition group-hover:translate-x-0.5" />
                    </span>
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>
    </main>
  );
}
