"use client";
import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { PlusIcon, MinusIcon, PhoneIcon, ArrowRightIcon } from "@phosphor-icons/react";
import { HOME_FAQS } from "@/lib/faqs";
import { trackPhoneClick } from "@/lib/deviceRouting";
import { STUDIO_EASE } from "./MotionPrimitives";

const AccordionItem = ({ faq, index, isOpen, onClick }) => {
  const panelId = `faq-panel-${index}`;
  const buttonId = `faq-button-${index}`;
  return (
    <div className="border-b border-[#E4E8F0] last-of-type:border-b-0">
      <h3 className="m-0">
        <button
          id={buttonId}
          type="button"
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="w-full flex justify-between items-start gap-3 lg:gap-4 text-left py-4 px-1 lg:py-5 lg:px-2 font-bold text-[#160C28] hover:text-[#7C3AED] transition-colors cursor-pointer group"
          onClick={onClick}
        >
          <div className="flex items-baseline gap-2.5 lg:gap-3.5">
            <span className="font-spec text-xs font-bold text-[#7C3AED] shrink-0">
              0{index + 1}
            </span>
            <span className="text-[14.5px] sm:text-[17px] leading-snug font-display">
              {faq.question}
            </span>
          </div>
          <span
            className={`mt-0.5 w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
              isOpen
                ? "bg-[#7C3AED] text-white"
                : "bg-[#F3EEFF] text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white"
            }`}
          >
            {isOpen ? <MinusIcon size={14} weight="bold" /> : <PlusIcon size={14} weight="bold" />}
          </span>
        </button>
      </h3>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: STUDIO_EASE }}
            className="overflow-hidden"
          >
            <div className="pb-4 pl-6 pr-1 lg:pb-5 lg:pl-9 lg:pr-4 text-[13.5px] lg:text-[14.5px] text-[#3F4E6B] leading-[1.62] lg:leading-[1.68]">
              {faq.answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQ = ({ customFaqs }) => {
  const [openIndex, setOpenIndex] = useState(0);
  const faqs = customFaqs || HOME_FAQS;

  return (
    <section id="faq" className="py-12 lg:py-24 bg-white text-[#160C28]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14 items-start">
          {/* Left Rail (4 cols) */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#F3EEFF] text-[#7C3AED] font-spec text-xs sm:text-[13px] font-extrabold uppercase tracking-[0.09em] mb-3.5">
              GOOD TO KNOW
            </span>
            <h2 className="text-[28px] sm:text-4xl font-extrabold tracking-[-0.035em] leading-[1.06] text-[#160C28] font-display mb-3 lg:mb-4">
              Clear answers before you hand over a{" "}
              <em className="font-editorial font-normal italic text-[#7C3AED]">
                single
              </em>{" "}
              shirt.
            </h2>
            <p className="text-[14.5px] lg:text-[15px] text-[#3F4E6B] leading-[1.6] mb-0 lg:mb-6">
              Questions about delicate fabrics, gated-society handoffs, or monthly SpinZo Pass plans? Speak directly with our support desk from 8 AM to 10 PM.
            </p>

            {/* Desktop Support Desk Card */}
            <div className="hidden lg:block p-5 rounded-[24px] bg-[#FAF8F3] border border-[#E4E8F0] space-y-3">
              <a
                href="tel:+917676878832"
                onClick={() => trackPhoneClick("faq_support_desk")}
                className="inline-flex items-center gap-2.5 text-sm font-extrabold text-[#160C28] hover:text-[#7C3AED] transition-colors"
              >
                <span className="w-9 h-9 rounded-xl bg-[#7C3AED] text-white flex items-center justify-center shrink-0">
                  <PhoneIcon size={17} weight="duotone" />
                </span>
                <div>
                  <span className="block font-spec text-[10px] uppercase tracking-[0.08em] text-[#475569]">
                    CALL SUPPORT · 8 AM–10 PM
                  </span>
                  <span className="font-spec text-xs font-bold">+91 76768 78832</span>
                </div>
              </a>

              <div className="pt-2 border-t border-[#E4E8F0]">
                <Link
                  href="/pricing"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7C3AED] hover:underline"
                >
                  <span>Review complete service rate card</span>
                  <ArrowRightIcon size={13} weight="bold" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column (8 cols): Smooth Animated Diamorphic Accordion */}
          <div className="lg:col-span-8">
            <div className="spinzo-card rounded-[22px] lg:rounded-[28px] px-3.5 sm:px-8 py-1.5 lg:py-3">
              {faqs.map((faq, i) => (
                <AccordionItem
                  key={faq.question}
                  faq={faq}
                  index={i}
                  isOpen={openIndex === i}
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                />
              ))}
            </div>

            {/* Mobile Support Desk Card (placed cleanly below FAQs) */}
            <div className="lg:hidden mt-5 p-4 rounded-[20px] bg-[#FAF8F3] border border-[#E4E8F0] flex items-center justify-between gap-3">
              <a
                href="tel:+917676878832"
                onClick={() => trackPhoneClick("faq_support_desk_mobile")}
                className="inline-flex items-center gap-2.5 text-xs font-extrabold text-[#160C28]"
              >
                <span className="w-9 h-9 rounded-xl bg-[#7C3AED] text-white flex items-center justify-center shrink-0">
                  <PhoneIcon size={16} weight="duotone" />
                </span>
                <div>
                  <span className="block font-spec text-[9.5px] uppercase tracking-[0.06em] text-[#475569]">
                    CALL SUPPORT · 8–10 PM
                  </span>
                  <span className="font-spec text-xs font-bold">+91 76768 78832</span>
                </div>
              </a>
              <Link
                href="/pricing"
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-white border border-[#E4E8F0] text-xs font-bold text-[#7C3AED] shrink-0"
              >
                <span>Rate card</span>
                <ArrowRightIcon size={12} weight="bold" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
