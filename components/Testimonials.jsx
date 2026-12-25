"use client";
import useEmblaCarousel from "embla-carousel-react";
import AutoScroll from "embla-carousel-auto-scroll";
import { StarIcon, QuotesIcon, MapPinIcon } from "@phosphor-icons/react";

const DISPATCH_NOTES = [
  {
    zone: "BTM 2nd Stage",
    pin: "560068",
    lot: "Weekly Wash & Fold",
    author: "Kavya N.",
    quote:
      "Haven't unfolded my balcony drying rack since October. They pick up at 9 AM and everything is back folded before dinner — even when it pours all afternoon.",
  },
  {
    zone: "Koramangala NGV",
    pin: "560034",
    lot: "Office Shirts & Chinos",
    author: "Vishwa P.",
    quote:
      "Quit our corner ironing guy after two black trousers got that shiny coal-iron patch. SpinZo's steam press keeps everything matte and ready to hang straight in the closet.",
  },
  {
    zone: "HSR Sector 2",
    pin: "560102",
    lot: "Same-Day Express",
    author: "Rakesh T.",
    quote:
      "Realized at 10 AM I had zero clean shirts for a Delhi flight the next morning. Booked near 27th Main, weighed at my flat door, and hanging crisp by 5:30 PM.",
  },
  {
    zone: "Kudlu Gate",
    pin: "560068",
    lot: "White Linens & Tees",
    author: "Arjun P.",
    quote:
      "Tanker water in our society was turning white tees dull grey in a month. Switching my weekly load to SpinZo fixed it immediately — and gate handoff on MyGate is effortless.",
  },
  {
    zone: "Jayanagar 4th Block",
    pin: "560041",
    lot: "Family Cottons & Kurtas",
    author: "Bishal N.",
    quote:
      "My mom refused outside laundry for years because she hated mixed loads. Once she saw how clean and neatly pressed the kurtas came back, she started booking weekly herself.",
  },
  {
    zone: "JP Nagar 6th Phase",
    pin: "560078",
    lot: "Winter Comforters",
    author: "Suresh R.",
    quote:
      "Sent two heavy double quilts from Brigade Millennium that never fit a home machine. Came back fluffy, completely dry to the core, and smelling genuinely fresh.",
  },
];

export const Testimonials = () => {
  const [emblaRef] = useEmblaCarousel(
    { loop: true, dragFree: true, align: "start" },
    [
      AutoScroll({
        speed: 0.75,
        stopOnInteraction: false,
        stopOnMouseEnter: true,
      }),
    ]
  );

  return (
    <section
      id="testimonials"
      className="py-12 lg:py-24 bg-[#FAF8F3] text-[#160C28] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 mb-6 sm:mb-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 sm:gap-4">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#FEF3C7] text-[#92400E] font-spec text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.09em] mb-3.5">
              <StarIcon size={15} weight="fill" className="text-[#F59E0B]" />
              NEIGHBORHOOD NOTES
            </span>
            <h2 className="text-[28px] sm:text-4xl lg:text-[46px] font-extrabold tracking-[-0.035em] leading-[1.04] text-[#160C28] font-display">
              Loved by apartments &amp; homes on our{" "}
              <em className="font-editorial font-normal italic text-[#7C3AED]">
                daily
              </em>{" "}
              route.
            </h2>
          </div>
          <p className="lg:hidden font-spec text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#475569]">
            SWIPE TO EXPLORE · SOUTH BENGALURU
          </p>
          <p className="hidden lg:block font-spec text-xs font-bold uppercase tracking-[0.08em] text-[#64748B]">
            HOVER OR DRAG TO PAUSE · SOUTH BENGALURU
          </p>
        </div>
      </div>

      {/* Smooth Infinite Auto-Scrolling Editorial Review Strip */}
      <div className="lg:marquee-mask">
        <div ref={emblaRef} className="overflow-hidden cursor-grab active:cursor-grabbing px-4 sm:px-0">
          <div className="flex gap-4 sm:gap-5">
            {[...DISPATCH_NOTES, ...DISPATCH_NOTES].map((item, idx) => (
              <article
                key={`${item.zone}-${item.author}-${idx}`}
                className="shrink-0 grow-0 w-[82vw] sm:w-[360px] lg:w-[400px] py-2"
              >
                <div className="spinzo-card spinzo-card-hover h-full rounded-[24px] lg:rounded-[28px] p-5 sm:p-7 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-5">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3EEFF] text-[#7C3AED] font-spec text-[10.5px] font-bold">
                        <MapPinIcon size={12} weight="fill" />
                        {item.zone} · {item.pin}
                      </span>
                      <div
                        className="flex gap-0.5 text-[#FFB324]"
                        aria-label="5 out of 5 stars"
                      >
                        {[...Array(5)].map((_, sIdx) => (
                          <StarIcon key={sIdx} size={14} weight="fill" />
                        ))}
                      </div>
                    </div>

                    <QuotesIcon
                      size={28}
                      weight="duotone"
                      className="text-[#7C3AED]/25 mb-2"
                    />
                    <p className="text-[15px] text-[#160C28] leading-[1.65] font-medium mb-6">
                      {item.quote}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#E4E8F0] flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-[#160C28] font-display">
                      {item.author}
                    </span>
                    <span className="font-spec text-[10px] font-semibold uppercase tracking-[0.05em] text-[#64748B] truncate">
                      {item.lot}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
