"use client";

import Image from "next/image";
import { toast } from "sonner";
import { useCart } from "@/store/cart";
import { SINGLE_SERUMS, type SingleSerum } from "./data";

export type LiveProductLookup = Record<
  string,
  { id: string; slug: string; name: string; price: number; image: string; stock: number }
>;

export function SinglesSection({ liveProducts = {} }: { liveProducts?: LiveProductLookup }) {
  const add = useCart((s) => s.add);

  function handleAdd(serum: SingleSerum) {
    const live = liveProducts[serum.slug];
    add({
      id: live?.id ?? `holiday-single:${serum.slug}`,
      slug: serum.slug,
      name: serum.fullName,
      price: serum.saleCents,
      image: serum.image,
      stock: live?.stock ?? 50,
    });
    toast.success(`${serum.fullName} added to basket`);
  }

  return (
    <section id="singles" className="mx-auto flex w-full max-w-[1180px] flex-col gap-[34px] px-[28px] scroll-mt-24">
      <div className="flex flex-col justify-between gap-[20px] lg:flex-row lg:items-end">
        <div className="flex flex-col gap-[10px]">
          <p className="font-[family-name:var(--font-dm-sans)] text-[12px] font-semibold uppercase tracking-[0.28em] text-[#5C6A63]">
            Singles · 40% off
          </p>
          <h2 className="font-[family-name:var(--font-cormorant)] text-[40px] font-medium leading-none text-[#16201C] sm:text-[56px]">
            Every serum, <em className="font-medium italic text-[#B3263A]">40% off</em>
          </h2>
        </div>

        <div className="max-w-[420px] font-[family-name:var(--font-dm-sans)] text-[16px] font-normal leading-[1.6] text-[#5C6A63]">
          <p>
            Every price already includes the holiday discount. Prices
            <br className="hidden sm:inline" /> in £ and include VAT.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-[22px] pt-[2px] sm:grid-cols-2 lg:grid-cols-4">
        {SINGLE_SERUMS.map((serum) => (
          <article
            key={serum.slug}
            className="flex h-[457.48px] flex-col rounded-[6px] border border-[#E6E2DC] p-[17px] shadow-[0_10px_20px_0_rgba(0,0,0,0.1)]"
            style={{ backgroundColor: serum.cardBg }}
          >
            {/* Product visual box */}
            <div
              className="relative h-[240px] w-full shrink-0 overflow-hidden rounded-[4px]"
              style={{
                backgroundImage: `radial-gradient(circle at 50% 92%, rgba(0, 0, 0, 0.1) 0%, rgba(0, 0, 0, 0) 55%), linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, ${serum.imgGradientEnd} 100%)`,
              }}
            >
              <Image
                src={serum.image}
                alt={serum.fullName}
                width={203}
                height={208}
                sizes="203px"
                className="mx-auto mt-[18px] h-[208px] w-[202.5px] object-contain"
              />
              <span className="absolute left-[10px] top-[10px] rounded-[2px] bg-[#D7263D] px-[8px] py-[4px] font-[family-name:var(--font-inter)] text-[12px] font-extrabold leading-none text-white">
                −40%
              </span>
              <span className="absolute right-[10px] top-[10px] bg-black px-[7px] py-[4px] font-[family-name:var(--font-inter)] text-[9.5px] font-bold uppercase leading-none tracking-[0.14em] text-white">
                Black Friday
              </span>
            </div>

            {/* Card details */}
            <div className="flex flex-1 flex-col pt-[13.125px]">
              <h3 className="font-[family-name:var(--font-inter)] text-[15px] font-medium leading-[20.25px] text-[#1A1A1A]">
                {serum.titleLines.map((line, i) => (
                  <span key={line}>
                    {i > 0 && <br />}
                    {line}
                  </span>
                ))}
              </h3>

              <p className="mt-[6px] font-[family-name:var(--font-inter)] text-[11px] font-normal uppercase leading-[17.6px] tracking-[0.14em] text-[#5F5F5F]">
                {serum.category}
              </p>

              <div className="mt-auto flex flex-col">
                <div className="flex items-baseline gap-[9.6px] pb-[4px] pt-[6px]">
                  <span className="font-[family-name:var(--font-inter)] text-[14px] font-normal leading-[22.4px] text-[#8A8A8A] line-through">
                    {serum.regularPrice}
                  </span>
                  <span className="font-[family-name:var(--font-inter)] text-[21px] font-bold leading-none text-black">
                    {serum.salePrice}
                  </span>
                </div>

                <p className="pb-[14px] font-[family-name:var(--font-inter)] text-[12px] font-bold leading-normal text-[#D7263D]">
                  {serum.savingsText}
                </p>

                <button
                  type="button"
                  onClick={() => handleAdd(serum)}
                  className="w-full cursor-pointer rounded-[2px] border border-black bg-black px-[28px] py-[11.5px] text-center font-[family-name:var(--font-inter)] text-[12px] font-semibold uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#1f1f1f]"
                >
                  Add to basket
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
