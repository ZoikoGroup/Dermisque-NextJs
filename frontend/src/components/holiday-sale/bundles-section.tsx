"use client";

import Image from "next/image";
import { toast } from "sonner";
import { usePrice } from "@/components/store/currency-provider";
import { bundleCartItem, shortName, type DealBundle, type HolidaySale } from "@/lib/holiday-sale";
import { useCart } from "@/store/cart";
import { HOLIDAY_BUNDLES, type HolidayBundle } from "./data";

const COUNT_WORDS = ["No", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight"];

export function BundlesSection({ sale }: { sale: HolidaySale }) {
  const add = useCart((s) => s.add);
  const formatPrice = usePrice();
  const pct = sale.bundlePct;
  // a bundle is only shown when the API offers it (every serum in it is in the catalogue)
  const byKey = new Map(sale.bundles.map((b) => [b.key, b]));
  const bundles = HOLIDAY_BUNDLES.flatMap((look) => {
    const deal = byKey.get(look.key);
    return deal ? [{ look, deal }] : [];
  });

  function handleAddBundle(look: HolidayBundle, deal: DealBundle) {
    if (deal.stock <= 0) return;
    add(bundleCartItem(deal));
    toast.success(`${look.name} added to basket`);
  }

  return (
    <>
      {/* Serum bundles */}
      <section
        id="bundles"
        className="relative w-full overflow-hidden bg-[#092620] py-[50px] scroll-mt-24"
      >
        {/* Subtle radial glows matching Figma */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage: [
              "radial-gradient(circle 8px at 6% 14%, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0) 100%)",
              "radial-gradient(circle 10px at 35% 36%, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0) 100%)",
              "radial-gradient(circle 9px at 65% 73%, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0) 100%)",
              "radial-gradient(circle 8px at 88% 18%, rgba(255, 255, 255, 0.35) 0%, rgba(255, 255, 255, 0) 100%)",
            ].join(", "),
          }}
        />

        {/* Corner red ribbon */}
        <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-10">
          <Image
            src="/holiday-sale/ribbon-bundles-1.svg"
            alt=""
            width={106}
            height={173}
            unoptimized
            className="absolute left-[1px] top-[-0.69px] h-[173px] w-[106px] max-w-none"
          />
          <Image
            src="/holiday-sale/ribbon-bundles-2.svg"
            alt=""
            width={88}
            height={32}
            unoptimized
            className="absolute left-[48px] top-[30.31px] h-[32px] w-[88px] max-w-none"
          />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1180px] flex-col gap-[34px] px-[28px]">
          <div className="flex flex-col justify-between gap-[20px] lg:flex-row lg:items-end">
            <div className="flex flex-col gap-[10px]">
              <p className="font-[family-name:var(--font-dm-sans)] text-[12px] font-semibold uppercase tracking-[0.28em] text-[#BFD0C7]">
                Serum bundles · {pct}% off
              </p>
              <h2 className="font-[family-name:var(--font-cormorant)] text-[40px] font-medium leading-none text-[#F5EEDF] sm:text-[56px]">
                {COUNT_WORDS[bundles.length] ?? bundles.length} doors to <em className="font-medium italic text-[#E7CE97]">bigger savings</em>
              </h2>
            </div>

            <div className="max-w-[420px] font-[family-name:var(--font-dm-sans)] text-[16px] font-normal leading-[1.6] text-[#BFD0C7]">
              <p>
                Each set lists every serum and its regular price, so you
                <br className="hidden sm:inline" /> can see exactly what you save.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-[22px] md:grid-cols-2 lg:grid-cols-3">
            {bundles.map(({ look: bundle, deal }, idx) => (
              <article
                key={bundle.key}
                className={`flex flex-col overflow-hidden rounded-[20px] bg-[#164B40] ${
                  bundle.bestValue
                    ? "border-2 border-[#C8A15A]"
                    : "border border-[rgba(231,206,151,0.25)]"
                }`}
              >
                {/* Header image */}
                <div className="relative h-[210px] w-full shrink-0 overflow-hidden bg-[#4A1A04]">
                  <Image
                    src={bundle.image}
                    alt={`Dermisque ${bundle.name} serums`}
                    width={358}
                    height={210}
                    sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
                    className="h-full w-full object-cover"
                  />
                  <span
                    className="absolute left-[14px] top-[12px] font-[family-name:var(--font-cormorant)] text-[44px] font-semibold leading-none text-white"
                    style={{ textShadow: "0px 4px 14px rgba(0, 0, 0, 0.5)" }}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>

                {/* Card body */}
                <div className="relative flex flex-1 flex-col px-[24px] pb-[22px] pt-[21px]">
                  {/* Dashed 50% OFF stamp */}
                  <div
                    className="absolute right-[10px] top-[8.05px] flex size-[75.91px] flex-col items-center justify-center rounded-[32px] border-2 border-dashed border-[#E7CE97]"
                  >
                    <span className="font-[family-name:var(--font-dm-sans)] text-[16px] font-bold leading-none text-[#E7CE97]">
                      {pct}%
                    </span>
                    <span className="mt-[2px] font-[family-name:var(--font-dm-sans)] text-[8.5px] font-bold leading-none tracking-[0.14em] text-[#E7CE97]">
                      OFF
                    </span>
                  </div>

                  {bundle.badge && (
                    <div className="pb-[8px]">
                      <span className="inline-flex rounded-full bg-[#C8A15A] px-[10px] py-[4px] font-[family-name:var(--font-dm-sans)] text-[10px] font-bold tracking-[0.18em] text-[#1B140A]">
                        {bundle.badge}
                      </span>
                    </div>
                  )}

                  <h3 className="pr-[74px] font-[family-name:var(--font-cormorant)] text-[28px] font-semibold leading-[1.05] text-[#F5EEDF]">
                    {bundle.nameLines
                      ? bundle.nameLines.map((line, i) => (
                          <span key={line}>
                            {i > 0 && <br />}
                            {line}
                          </span>
                        ))
                      : bundle.name}
                  </h3>

                  <p className="pb-[10.8px] pt-[3px] font-[family-name:var(--font-dm-sans)] text-[13px] font-normal leading-[1.6] text-[#BFD0C7]">
                    {bundle.subtitle}
                  </p>

                  <ul className="flex flex-1 flex-col">
                    {deal.items.map((item) => (
                      <li
                        key={item.slug}
                        className="flex items-center justify-between border-b border-dashed border-[rgba(231,206,151,0.3)] py-[5px] font-[family-name:var(--font-dm-sans)] text-[13px] font-normal leading-[1.6] text-[#DCE6E0]"
                      >
                        <span>{shortName(item.name)}</span>
                        <span className="shrink-0 pl-2">{formatPrice(item.regularPrice)}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-center justify-between pt-[32px]">
                    <div className="flex flex-col">
                      <div className="flex items-baseline gap-[6px]">
                        <span className="font-[family-name:var(--font-dm-sans)] text-[14px] font-normal leading-[1.6] text-[#9DB3A8] line-through">
                          {formatPrice(deal.regularPrice)}
                        </span>
                        <span className="font-[family-name:var(--font-dm-sans)] text-[26px] font-bold leading-none text-white">
                          {formatPrice(deal.price)}
                        </span>
                      </div>
                      <span className="mt-[2px] font-[family-name:var(--font-dm-sans)] text-[12px] font-bold leading-[1.6] text-[#E7CE97]">
                        You save {formatPrice(deal.regularPrice - deal.price)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleAddBundle(bundle, deal)}
                      disabled={deal.stock <= 0}
                      className="inline-flex h-[44px] cursor-pointer items-center justify-center rounded-full bg-[#C8A15A] px-[18px] font-[family-name:var(--font-dm-sans)] text-[12.5px] font-bold tracking-[0.06em] text-[#1B140A] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {deal.stock > 0 ? "Add bundle" : "Sold out"}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Build your ritual banner */}
      <section className="mx-auto w-full max-w-[1180px] px-[28px]">
        <div
          className="grid grid-cols-1 items-center gap-[40px] rounded-[34px] p-[28px] sm:p-[40px] lg:h-[375.73px] lg:grid-cols-[minmax(0,0.80fr)_minmax(0,1.20fr)]"
          style={{
            background:
              "linear-gradient(150deg, rgba(247, 227, 220, 1) 0%, rgba(251, 247, 240, 1) 20%, rgba(200, 161, 90, 1) 100%)",
          }}
        >
          <div className="flex flex-col items-start gap-[11.3px]">
            <p className="font-[family-name:var(--font-dm-sans)] text-[12px] font-semibold uppercase tracking-[0.28em] text-[#5C6A63]">
              Build your ritual
            </p>
            <h2 className="pt-[10.7px] font-[family-name:var(--font-cormorant)] text-[42px] font-bold italic leading-[1.05] text-[#16201C] sm:text-[50px]">
              Your routine,
              <br />
              <span className="text-[#B3263A]">wrapped up</span>
            </h2>
            <p className="pb-[10.7px] font-[family-name:var(--font-dm-sans)] text-[16px] font-normal leading-[1.6] text-[#5C6A63]">
              Pick a ready-made bundle at {pct}% off, or choose
              <br className="hidden sm:inline" /> single serums at {sale.singlePct}% off.
            </p>
            <a
              href="#bundles"
              className="inline-flex items-center justify-center rounded-full bg-[#0E3B32] px-[30px] py-[17px] font-[family-name:var(--font-dm-sans)] text-[14px] font-bold tracking-[0.06em] text-white transition-opacity hover:opacity-95"
            >
              Shop bundles
            </a>
          </div>

          {/* Desktop exact Figma positioning (subtracting 40px left / 20px top shadow padding baked into exported WebPs) */}
          <div className="relative hidden h-[295.73px] w-full lg:block">
            <Image
              src="/holiday-sale/ritual/ritual-1.webp"
              alt="Dermisque 3X Dark Spot Corrector serum and box"
              width={267}
              height={347}
              sizes="267px"
              className="pointer-events-none absolute left-[-51.95px] top-[-5.63px] h-[347px] w-[267px] max-w-none"
            />
            <Image
              src="/holiday-sale/ritual/ritual-2.webp"
              alt="Dermisque 3X Aloe Glow serum and box"
              width={297}
              height={376}
              sizes="297px"
              className="pointer-events-none absolute left-[152.79px] top-[-30px] z-10 h-[376px] w-[297px] max-w-none"
            />
            <Image
              src="/holiday-sale/ritual/ritual-3.webp"
              alt="Dermisque 3X Skin Brightening serum and box"
              width={267}
              height={349}
              sizes="267px"
              className="pointer-events-none absolute left-[387.63px] top-[-6.28px] h-[348.5px] w-[267px] max-w-none"
            />
          </div>

          {/* Responsive fallback for smaller screens */}
          <div className="grid grid-cols-3 items-center gap-2 lg:hidden">
            <Image src="/holiday-sale/ritual/ritual-1.webp" alt="Dermisque 3X Dark Spot Corrector serum and box" width={267} height={347} sizes="33vw" className="w-full h-auto" />
            <Image src="/holiday-sale/ritual/ritual-2.webp" alt="Dermisque 3X Aloe Glow serum and box" width={297} height={376} sizes="33vw" className="w-full h-auto scale-105" />
            <Image src="/holiday-sale/ritual/ritual-3.webp" alt="Dermisque 3X Skin Brightening serum and box" width={267} height={349} sizes="33vw" className="w-full h-auto" />
          </div>
        </div>
      </section>
    </>
  );
}
