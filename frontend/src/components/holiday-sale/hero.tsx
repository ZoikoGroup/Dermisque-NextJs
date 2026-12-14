import Image from "next/image";
import { ANNOUNCEMENT_TEXT } from "./data";

const ORNAMENTS = [
  {
    id: "serums",
    pct: "40%",
    label: "serums",
    leftClass: "left-[calc(50%-221px)]",
    topClass: "top-[-92px]",
    cordHeight: "h-[110px]",
    ballGradient:
      "radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0) 28%), radial-gradient(circle at 50% 50%, rgba(241, 26, 57, 1) 0%, rgba(50, 17, 22, 1) 100%)",
  },
  {
    id: "bundles",
    pct: "50%",
    label: "bundles",
    leftClass: "left-[calc(50%-55px)]",
    topClass: "top-[-29px]",
    cordHeight: "h-[104px]",
    ballGradient:
      "radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0) 28%), radial-gradient(circle at 50% 50%, rgba(255, 195, 85, 1) 0%, rgba(55, 46, 29, 1) 100%)",
  },
  {
    id: "gift-sets",
    pct: "50%",
    label: "gift sets",
    leftClass: "left-[calc(50%+111px)]",
    topClass: "top-[-81px]",
    cordHeight: "h-[210px]",
    ballGradient:
      "radial-gradient(circle at 32% 28%, rgba(255, 255, 255, 0.55) 0%, rgba(255, 255, 255, 0) 28%), radial-gradient(circle at 50% 50%, rgba(53, 177, 186, 1) 0%, rgba(16, 47, 49, 1) 100%)",
  },
] as const;

const OFFER_CARDS = [
  {
    href: "#singles",
    pct: "40%",
    title: "Off every serum",
    lines: ["All 11 face, lip and hair serums"],
    widthClass: "w-[357.33px]",
    padClass: "pt-[38.09px] pr-[26px] pb-[38.1px] pl-[46px]",
    pctWidthClass: "w-[72.25px]",
    copyWidthClass: "w-[193.08px]",
    dotTopClass: "top-[57.09px]",
  },
  {
    href: "#bundles",
    pct: "50%",
    title: "Off serum bundles",
    lines: ["Six ready-made duos, trios", "and a ritual"],
    widthClass: "w-[357.33px]",
    padClass: "pt-[26px] pr-[26px] pb-[26px] pl-[46px]",
    pctWidthClass: "w-[70.09px]",
    copyWidthClass: "w-[195.23px]",
    dotTopClass: "top-[56.55px]",
  },
  {
    href: "#gifts",
    pct: "50%",
    title: "Off gift sets",
    lines: ["Two beautifully boxed sets"],
    widthClass: "w-[357.34px]",
    padClass: "pt-[38.09px] pr-[26px] pb-[38.1px] pl-[46px]",
    pctWidthClass: "w-[70.09px]",
    copyWidthClass: "w-[195.25px]",
    dotTopClass: "top-[57.09px]",
  },
] as const;

export function HolidayAnnouncementStrip() {
  return (
    <div className="w-full bg-[#B3263A] px-4 py-[9px] text-center">
      <p className="font-[family-name:var(--font-dm-sans)] text-[13px] font-semibold leading-normal tracking-[0.06em] text-white">
        {ANNOUNCEMENT_TEXT}
      </p>
    </div>
  );
}

export function HolidayHero() {
  return (
    <section
      className="relative w-full overflow-hidden bg-[#03392F] lg:h-[670px]"
      style={{
        backgroundImage:
          "radial-gradient(circle at 70% 10%, rgba(31, 90, 76, 1) 0%, rgba(31, 90, 76, 0) 55%), radial-gradient(ellipse 65% 150% at 65.4% 50%, rgba(0, 188, 153, 1) 0%, rgba(3, 57, 47, 1) 35.1%)",
      }}
    >
      {/* Hero photographic glow + bottle + model (WebP, sized to exact 1x render dimensions) */}
      <style>{`
        .holiday-hero-img {
          width: 100%;
          height: 320px;
          object-fit: cover;
          object-position: top;
          opacity: 0.4;
        }
        @media (min-width: 640px) {
          .holiday-hero-img {
            height: 380px;
          }
        }
        @media (min-width: 1024px) {
          .holiday-hero-img {
            position: absolute;
            top: -101px;
            left: calc(50% - 346px);
            width: 1166px;
            height: 965px;
            max-width: none;
            object-fit: fill;
            opacity: 1;
          }
        }
        @media (min-width: 1440px) {
          .holiday-hero-img {
            left: auto;
            right: -101px;
          }
        }
      `}</style>
      <Image
        src="/holiday-sale/hero-bg.webp"
        alt=""
        aria-hidden="true"
        width={1166}
        height={965}
        priority
        sizes="(min-width: 1024px) 1166px, 100vw"
        className="holiday-hero-img pointer-events-none block select-none"
      />

      {/* Corner SALE ribbon */}
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-20">
        <Image
          src="/holiday-sale/ribbon-hero-1.svg"
          alt=""
          width={132}
          height={215}
          unoptimized
          className="absolute left-[1px] top-[-0.5px] h-[215px] w-[132px] max-w-none"
        />
        <Image
          src="/holiday-sale/ribbon-hero-2.svg"
          alt=""
          width={110}
          height={40}
          unoptimized
          className="absolute left-[59.5px] top-[38.5px] h-[39.5px] w-[109.5px] max-w-none"
        />
        <span
          className="absolute left-[23px] top-[25px] flex h-[59.04px] w-[58.32px] items-center font-[family-name:var(--font-dm-sans)] text-[20px] font-semibold uppercase tracking-[0.13em] text-white"
          style={{ transform: "rotate(-45.94deg)", transformOrigin: "center" }}
        >
          SALE
        </span>
      </div>

      {/* Hanging ornaments (desktop, matching Figma positions) */}
      <div aria-hidden="true" className="pointer-events-none hidden lg:block">
        {ORNAMENTS.map((orn) => (
          <div
            key={orn.id}
            className={`absolute ${orn.leftClass} ${orn.topClass} z-10 flex flex-col items-center`}
          >
            <div
              className={`w-[2px] ${orn.cordHeight}`}
              style={{
                background:
                  "linear-gradient(180deg, rgba(231, 206, 151, 1) 0%, rgba(200, 161, 90, 1) 100%)",
              }}
            />
            <div
              className="h-[14px] w-[22px] rounded-t-[4px] rounded-b-[2px]"
              style={{
                background:
                  "linear-gradient(90deg, rgba(156, 122, 58, 1) 0%, rgba(231, 206, 151, 1) 50%, rgba(156, 122, 58, 1) 100%)",
              }}
            />
            <div className="relative h-[116px] w-[118px]">
              <div
                className="absolute left-0 top-[-2px] flex h-[118px] w-[118px] flex-col items-center justify-center rounded-[59px]"
                style={{
                  backgroundImage: orn.ballGradient,
                  boxShadow: "0px 18px 30px 0px rgba(0, 0, 0, 0.4)",
                }}
              >
                <span className="flex h-[34px] items-center justify-center font-[family-name:var(--font-cormorant)] text-[34px] font-semibold leading-none text-white">
                  {orn.pct}
                </span>
                <span className="flex h-[12px] items-center justify-center font-[family-name:var(--font-dm-sans)] text-[9.5px] font-bold uppercase tracking-[0.16em] text-white">
                  {orn.label}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Foreground Hero Content Grid */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1180px] grid-cols-1 px-[28px] pt-[70px] lg:h-[670px] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-[20px]">
        <div className="flex flex-col items-start self-end pb-[48px] pt-[60px] lg:pb-[90px] lg:pt-0">
          <p className="font-[family-name:var(--font-dm-sans)] text-[12px] font-semibold uppercase tracking-[0.28em] text-[#FFC55C]">
            Dermisque UK · Holiday 2026
          </p>

          <h1 className="mt-[16.9px] pb-[0.69px] font-[family-name:var(--font-cormorant)] text-[52px] font-bold italic leading-[0.95] tracking-[-0.01em] text-[#F5EEDF] sm:text-[68px] lg:text-[84px]">
            The gift of <span className="text-[#FFC55C]">glow</span>,
            <br />
            beautifully given.
          </h1>

          <p className="mt-[16.9px] max-w-[470px] pt-[4.5px] font-[family-name:var(--font-dm-sans)] text-[16px] font-normal leading-[1.6] text-[#D8E3DC] sm:text-[18px]">
            Give the gift of a skincare routine — with our biggest
            <br className="hidden sm:inline" /> holiday savings on serums, bundles and gift sets.
          </p>

          <div className="flex flex-wrap items-center gap-[14px] pb-[17.1px] pt-[30px]">
            <a
              href="#singles"
              className="inline-flex h-[52px] items-center justify-center rounded-full bg-[#FFC55C] px-[30px] font-[family-name:var(--font-dm-sans)] text-[14px] font-bold tracking-[0.06em] text-[#1B140A] transition-opacity hover:opacity-95"
            >
              Shop the edit
            </a>
            <a
              href="#gifts"
              className="inline-flex h-[52px] items-center justify-center rounded-full border border-[#F5EEDF] px-[30px] font-[family-name:var(--font-dm-sans)] text-[14px] font-bold tracking-[0.06em] text-[#F5EEDF] transition-colors hover:bg-white/10"
            >
              Find a gift
            </a>
          </div>

          <div className="mt-[16.9px] flex w-full flex-wrap items-stretch gap-x-[26px] gap-y-[14px] border-t border-[rgba(231,206,151,0.3)] pt-[22px]">
            {[
              { val: "40%", label: "off serums" },
              { val: "50%", label: "off bundles" },
              { val: "50%", label: "off gift sets" },
              { val: "10 Jan", label: "sale ends" },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-[family-name:var(--font-cormorant)] text-[26px] font-medium leading-[1.15] text-[#E7CE97]">
                  {stat.val}
                </span>
                <span className="mt-[-0.5px] font-[family-name:var(--font-dm-sans)] text-[13.5px] font-normal leading-[1.6] text-[#BFD0C7]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="hidden lg:block" />
      </div>
    </section>
  );
}

export function HolidayOffersStrip() {
  return (
    <section
      aria-label="This season’s offers"
      className="mx-auto flex w-full max-w-[1180px] flex-wrap justify-center gap-[26px] px-[28px] lg:flex-nowrap"
    >
      {OFFER_CARDS.map((card) => (
        <a
          key={card.title}
          href={card.href}
          className="group relative block h-[126.19px] w-full max-w-[357.34px] shrink-0 transition-transform duration-200 hover:-translate-y-0.5"
          style={{
            clipPath: "polygon(22px 0%, 100% 0%, 100% 100%, 22px 100%, 0% 50%)",
          }}
        >
          <div
            className={`relative flex h-full w-full items-center justify-center gap-[18px] border border-[#E8DFCF] bg-white ${card.padClass}`}
          >
            {/* Gold eyelet ring */}
            <span
              aria-hidden="true"
              className={`absolute left-[21px] ${card.dotTopClass} size-[16px] rounded-[8px] border-2 border-[#C8A15A]`}
            />

            <div className={`shrink-0 ${card.pctWidthClass}`}>
              <span className="font-[family-name:var(--font-cormorant)] text-[48px] font-semibold leading-none text-[#B3263A]">
                {card.pct}
              </span>
            </div>

            <div className={`flex flex-col gap-[2.5px] pb-[1.09px] ${card.copyWidthClass}`}>
              <strong className="font-[family-name:var(--font-dm-sans)] text-[16px] font-bold leading-[1.3] text-[#16201C]">
                {card.title}
              </strong>
              <div className="font-[family-name:var(--font-dm-sans)] text-[13.5px] font-normal leading-[1.6] text-[#5C6A63]">
                {card.lines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>
          </div>
        </a>
      ))}
    </section>
  );
}
