"use client";
import { motion } from "framer-motion";
import { Star, ArrowLeft, ArrowRight, BadgeCheck } from "lucide-react";
import React from "react";
import useEmblaCarousel from "embla-carousel-react";

const testimonials = [
  {
    name: "Ananya S.",
    location: "BTM 2nd Stage, Bangalore",
    service: "Wash & Fold",
    initial: "A",
    text: "Best laundry in BTM! They picked up in 20 minutes from 2nd Stage and returned everything neatly folded and smelling fresh the same evening.",
  },
  {
    name: "Vikram D.",
    location: "Koramangala NGV, Bangalore",
    service: "Steam Ironing",
    initial: "V",
    text: "Life saver for NGV residents. Steam ironing is crisp with zero shine marks on formal trousers — way better than the local istri shop.",
  },
  {
    name: "Priya K.",
    location: "Jayanagar 4th Block, Bangalore",
    service: "Saree Dry Cleaning",
    initial: "P",
    text: "Fast pickup near Ashoka Pillar. Took great care with my Kanjeevaram silk sarees and returned them in protective covers with roll press finish.",
  },
  {
    name: "Karthik R.",
    location: "Silk Board Metro, Bangalore",
    service: "Express 6-Hr Laundry",
    initial: "K",
    text: "They picked up from right outside Silk Board metro in 15 minutes and I had everything back the same evening. Lifesaver before a flight.",
  },
  {
    name: "Neha V.",
    location: "HSR Layout 27th Main, Bangalore",
    service: "Wash & Iron",
    initial: "N",
    text: "Always rely on Spinzo. Live digital weighing at the doorstep builds instant trust — transparent pricing with zero surprise charges.",
  },
  {
    name: "Arjun M.",
    location: "JP Nagar, Bangalore",
    service: "Blanket Wash",
    initial: "A",
    text: "Sent two heavy double comforters and they came back ultra-fluffy, sanitized, and packed cleanly. Highly recommend for winter bedding.",
  },
];

const TestimonialCard = ({ testimonial, colorClass }) => (
  <div className="flex-shrink-0 w-[305px] sm:w-[345px] md:w-[390px] bg-white p-6 md:p-7 rounded-3xl shadow-sm hover:shadow-md transition-shadow border border-purple-100 select-none flex flex-col justify-between">
    <div>
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="flex items-center gap-3.5">
          <div className={`w-11 h-11 rounded-full flex items-center justify-center font-bold text-base text-white shrink-0 ${colorClass}`}>
            {testimonial.initial}
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h4 className="font-bold text-[#1F0B3F] text-base">{testimonial.name}</h4>
              <BadgeCheck className="w-4 h-4 text-[#994BFF] shrink-0" />
            </div>
            <p className="text-xs text-zinc-600">{testimonial.location}</p>
          </div>
        </div>
      </div>
      <p className="text-sm md:text-[15px] text-zinc-700 leading-relaxed mb-6">
        &ldquo;{testimonial.text}&rdquo;
      </p>
    </div>
    <div className="flex justify-between items-center border-t border-purple-100/80 pt-4">
      <span className="text-xs font-semibold text-[#994BFF] bg-purple-50 px-3 py-1 rounded-full border border-purple-100">
        {testimonial.service}
      </span>
      <div className="flex gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={15} fill="currentColor" />
        ))}
      </div>
    </div>
  </div>
);

export const Testimonials = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });

  const bgColors = ["bg-[#994BFF]", "bg-[#1F0B3F]", "bg-purple-600", "bg-[#994BFF]", "bg-[#1F0B3F]", "bg-purple-600"];

  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-[#FAF7FF] border-y border-purple-100/70 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 max-w-3xl mx-auto"
        >
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#994BFF] mb-2.5 block">
            Verified Neighborhood Reviews
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1F0B3F] mb-4 font-display">
            Loved Across South Bangalore
          </h2>
          <p className="text-base md:text-lg text-zinc-700 leading-relaxed">
            Real feedback from residents across Koramangala, BTM Layout, HSR Layout, Jayanagar, and JP Nagar.
          </p>
        </motion.div>
      </div>

      <div className="relative max-w-7xl mx-auto px-5 md:px-8">
        <div className="overflow-hidden py-3 cursor-grab active:cursor-grabbing" ref={emblaRef}>
          <div className="flex gap-5">
            {testimonials.map((t, i) => (
              <TestimonialCard key={t.name} testimonial={t} colorClass={bgColors[i % bgColors.length]} />
            ))}
          </div>
        </div>
      </div>

      <div className="flex justify-center gap-3 mt-8">
        <button
          onClick={() => emblaApi && emblaApi.scrollPrev()}
          className="w-11 h-11 rounded-full border border-purple-200 flex items-center justify-center text-[#1F0B3F] bg-white hover:bg-purple-50 hover:border-[#994BFF] transition-colors duration-200 shadow-sm cursor-pointer"
          aria-label="Previous testimonial"
        >
          <ArrowLeft size={18} />
        </button>
        <button
          onClick={() => emblaApi && emblaApi.scrollNext()}
          className="w-11 h-11 rounded-full border border-purple-200 flex items-center justify-center text-[#1F0B3F] bg-white hover:bg-purple-50 hover:border-[#994BFF] transition-colors duration-200 shadow-sm cursor-pointer"
          aria-label="Next testimonial"
        >
          <ArrowRight size={18} />
        </button>
      </div>
    </section>
  );
};
