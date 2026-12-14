"use client";

import Image from "next/image";
import Link from "next/link";
import { toast } from "sonner";
import { usePrice } from "@/components/store/currency-provider";
import { bundleCartItem, type DealBundle, type HolidaySale } from "@/lib/holiday-sale";
import { useCart } from "@/store/cart";
import { GIFT_SETS, SKIN_CATEGORIES, type GiftSet } from "./data";

export function GiftsAndSkinSection({ sale }: { sale: HolidaySale }) {
  const add = useCart((s) => s.add);
  const formatPrice = usePrice();
  // a gift set is only shown when the API offers it (every serum in it is in the catalogue)
  const byKey = new Map(sale.bundles.map((b) => [b.key, b]));
  const gifts = GIFT_SETS.flatMap((look) => {
    const deal = byKey.get(look.key);
    return deal ? [{ look, deal }] : [];
  });

  function handleAddGift(look: GiftSet, deal: DealBundle) {
    if (deal.stock <= 0) return;
    add(bundleCartItem(deal));
    toast.success(`${look.name} added to basket`);
  }

  return (
    <>
      {/* Giftable sets · 50% off */}
      <section
        id="gifts"
        className="relative w-full overflow-hidden bg-[#F7E3DC] py-[100px] scroll-mt-24"
      >
        {/* Top-right corner red ribbon */}
        <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 z-10">
          <Image
            src="/holiday-sale/ribbon-gifts-1.svg"
            alt=""
            width={174}
            height={107}
            unoptimized
            className="absolute right-[-0.5px] top-[-0.44px] h-[106.81px] w-[173.5px] max-w-none"
          />
          <Image
            src="/holiday-sale/ribbon-gifts-2.svg"
            alt=""
            width={33}
            height={89}
            unoptimized
            className="absolute right-[30.73px] top-[47.08px] h-[88.15px] w-[32.41px] max-w-none"
          />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[1180px] flex-col gap-[34px] px-[28px]">
          <div className="flex flex-col justify-between gap-[20px] lg:flex-row lg:items-end">
            <div className="flex flex-col gap-[10px]">
              <p className="font-[family-name:var(--font-dm-sans)] text-[12px] font-semibold uppercase tracking-[0.28em] text-[#5C6A63]">
                Giftable sets · {sale.bundlePct}% off
              </p>
              <h2 className="font-[family-name:var(--font-cormorant)] text-[40px] font-medium leading-none text-[#16201C] sm:text-[56px]">
                Wrapped &amp; <em className="font-medium italic text-[#B3263A]">ready to give</em>
              </h2>
            </div>

            <p className="font-[family-name:var(--font-dm-sans)] text-[16px] font-normal leading-[1.6] text-[#5C6A63]">
              Three-serum sets for someone special — or for you.
            </p>
          </div>

          <div className="grid grid-cols-1 justify-items-center gap-[34px] lg:grid-cols-2">
            {gifts.map(({ look: gift, deal }) => (
              <article
                key={gift.key}
                className="relative flex w-full max-w-[545px] flex-col items-center rounded-[6px] bg-white pb-[30px] shadow-[0_30px_60px_0_rgba(90,40,30,0.12)] lg:h-[804.72px]"
              >
                {/* Top pastel header strip + ribbon */}
                <div
                  className="relative h-[70px] w-full rounded-t-[6px]"
                  style={{ backgroundColor: gift.headerBg }}
                >
                  <div
                    aria-hidden="true"
                    className="absolute left-1/2 top-0 h-[70px] w-[26px] -translate-x-1/2"
                    style={{ background: gift.ribbonGradient }}
                  />
                  <Image
                    src="/holiday-sale/gift-bow.svg"
                    alt=""
                    aria-hidden="true"
                    width={120}
                    height={60}
                    unoptimized
                    className="pointer-events-none absolute left-1/2 top-[-30px] z-20 h-[60px] w-[120px] -translate-x-1/2"
                  />
                </div>

                {/* Centered gift set photograph overlapping header */}
                <div
                  className="relative z-10 -mt-[10px] overflow-hidden rounded-b-[18px] shadow-[0_18px_34px_0_rgba(90,40,30,0.15)]"
                  style={{ width: `${gift.imageWidth}px`, maxWidth: "calc(100% - 40px)", height: `${gift.imageHeight}px` }}
                >
                  <Image
                    src={gift.image}
                    alt={`Dermisque ${gift.name}`}
                    width={gift.imageWidth}
                    height={Math.round(gift.imageHeight)}
                    sizes="(min-width: 1024px) 300px, 90vw"
                    className="h-full w-full object-cover"
                  />
                </div>

                <p className="mt-[2px] font-[family-name:var(--font-dm-sans)] text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8A6A3A]">
                  {gift.eyebrow}
                </p>

                <h3 className="mt-[4px] text-center font-[family-name:var(--font-cormorant)] text-[36px] font-semibold leading-[1.15] text-[#16201C]">
                  {gift.name}
                </h3>

                <ul className="mt-[11px] flex w-full flex-col items-center">
                  {deal.items.map((item) => (
                    <li
                      key={item.slug}
                      className="text-center font-[family-name:var(--font-dm-sans)] text-[14px] font-normal leading-[1.6] text-[#5A4A44]"
                    >
                      {item.name}
                    </li>
                  ))}
                </ul>

                <div className="mt-[10px] flex flex-wrap items-center justify-center gap-[12px]">
                  <span className="font-[family-name:var(--font-dm-sans)] text-[16px] font-normal leading-[1.6] text-[#A08F86] line-through">
                    {formatPrice(deal.regularPrice)}
                  </span>
                  <span className="font-[family-name:var(--font-dm-sans)] text-[30px] font-bold leading-none text-[#0E3B32]">
                    {formatPrice(deal.price)}
                  </span>
                  <span className="inline-flex items-center rounded-full bg-[#B3263A] px-[10px] py-[3px] font-[family-name:var(--font-dm-sans)] text-[12px] font-bold leading-tight text-white">
                    {sale.bundlePct}% OFF
                  </span>
                </div>

                <p className="mt-[5px] px-[30px] text-center font-[family-name:var(--font-dm-sans)] text-[12.5px] font-normal leading-[1.6] text-[#8A7A70]">
                  {gift.disclaimer}
                </p>

                <button
                  type="button"
                  onClick={() => handleAddGift(gift, deal)}
                  disabled={deal.stock <= 0}
                  className="mt-[16px] inline-flex h-[52px] cursor-pointer items-center justify-center rounded-full bg-[#0E3B32] px-[30px] font-[family-name:var(--font-dm-sans)] text-[14px] font-bold tracking-[0.06em] text-white transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {deal.stock > 0 ? "Add set to basket" : "Sold out"}
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by skin */}
      <section className="mx-auto flex w-full max-w-[1180px] flex-col gap-[34px] px-[28px]">
        <div className="flex flex-col justify-between gap-[20px] lg:flex-row lg:items-end">
          <div className="flex flex-col gap-[10px]">
            <p className="font-[family-name:var(--font-dm-sans)] text-[12px] font-semibold uppercase tracking-[0.28em] text-[#5C6A63]">
              Shop by skin
            </p>
            <h2 className="font-[family-name:var(--font-cormorant)] text-[40px] font-medium leading-none text-[#16201C] sm:text-[56px]">
              Find your <em className="font-medium italic text-[#B3263A]">place to start</em>
            </h2>
          </div>

          <p className="font-[family-name:var(--font-dm-sans)] text-[16px] font-normal leading-[1.6] text-[#5C6A63]">
            Choose a starting point to see our face serums.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-[24px] sm:grid-cols-2 lg:grid-cols-4">
          {SKIN_CATEGORIES.map((skin) => (
            <Link
              key={skin.title}
              href={skin.href}
              className="group flex flex-col items-center gap-[5px] pb-[3.59px]"
            >
              <div
                className="flex size-[220px] items-center justify-center rounded-[110px] p-[8px] transition-transform duration-300 group-hover:scale-[1.03]"
                style={{
                  background:
                    "conic-gradient(from 0deg at 50% 50%, rgba(200, 161, 90, 1) 0%, rgba(179, 38, 58, 1) 33%, rgba(14, 59, 50, 1) 67%, rgba(200, 161, 90, 1) 100%)",
                }}
              >
                <div
                  className="h-full w-full overflow-hidden rounded-[102px] border-[6px] border-[#FBF7F0]"
                  style={{ background: skin.innerGradient }}
                >
                  <Image
                    src={skin.image}
                    alt={skin.title}
                    width={192}
                    height={192}
                    sizes="192px"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>

              <span className="pt-[9px] text-center font-[family-name:var(--font-cormorant)] text-[24px] font-semibold leading-tight text-[#16201C]">
                {skin.title}
              </span>
              <span className="text-center font-[family-name:var(--font-dm-sans)] text-[13.3px] font-normal leading-[21.33px] text-[#6A766F]">
                {skin.subtitle}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
