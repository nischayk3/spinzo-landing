"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const defaultFaqs = [
  {
    question: "How does Spinzo's laundry service work?",
    answer:
      "Schedule a pickup in seconds on the Spinzo app or spinzo.in. Our rider arrives at your doorstep in as little as 30 minutes, weighs your clothes on a digital scale in front of you, washes them separately (zero mixing), and delivers them back fresh in 6–8 hours with Express or 12–24 working hours with Standard.",
  },
  {
    question: "How fast is Express vs Standard delivery?",
    answer:
      "Pickup is within 30 minutes across our core South Bangalore zones. Our Express service guarantees delivery in 6–8 hours (book in the morning, wear it tonight). Our Standard service takes 12–24 working hours — for example, place an order at 8 PM after work and receive your clothes fresh the very next day.",
  },
  {
    question: "Where can I check Spinzo's service rates?",
    answer:
      "We publish 100% transparent per-kg and per-piece rates on our dedicated Pricing page (/pricing) and inside the Spinzo app before you confirm your order. Every per-kg load is weighed live on a digital scale at your doorstep.",
  },
  {
    question: "Are my clothes washed separately or mixed with other orders?",
    answer:
      "Every single order is washed 100% separately in its own dedicated load using bio-degradable detergents and softened water. Your clothes never touch another customer's garments.",
  },
  {
    question: "Which areas in Bangalore does Spinzo serve?",
    answer:
      "We serve 20 neighborhoods across South Bangalore including Koramangala, BTM Layout (1st & 2nd Stage), Silk Board, HSR Layout, Jayanagar, JP Nagar, Madiwala, Tavarekere, SG Palya, Adugodi, Kudlu, Bommanahalli, Wilson Garden, Shanti Nagar, Bellandur, Sarjapur Road, Bannerghatta Road, Electronic City, Begur, and Arekere.",
  },
  {
    question: "What if my clothes get damaged or lost?",
    answer:
      "We follow strict barcoded tagging and multi-stage quality checks. In the rare event of any garment damage, Spinzo provides a 100% safety guarantee with compensation up to 2× the service value.",
  },
  {
    question: "Can I include innerwear in Wash & Fold?",
    answer:
      "Yes, absolutely. Innerwear can be included in both Wash & Fold and Wash & Iron orders. Since every customer's load is washed strictly separately with hygienic sanitized cycles, your garments stay completely private and fresh.",
  },
  {
    question: "What payment methods do you accept?",
    answer:
      "We accept UPI, Google Pay, PhonePe, Paytm, debit/credit cards, and cash on delivery. You can pay securely in the Spinzo app or upon delivery.",
  },
];

const AccordionItem = ({ faq, isOpen, onClick }) => {
  return (
    <div className="border-b border-purple-100 last-of-type:border-b-0">
      <button
        type="button"
        aria-expanded={isOpen}
        className="w-full flex justify-between items-center gap-4 text-left py-5 px-2 font-semibold text-[#1F0B3F] transition-colors duration-200 hover:text-[#994BFF] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#994BFF] rounded-lg"
        onClick={onClick}
      >
        <span className="text-base md:text-lg leading-snug">{faq.question}</span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="shrink-0"
        >
          <ChevronDown className={`w-5 h-5 ${isOpen ? "text-[#994BFF]" : "text-zinc-400"}`} />
        </motion.div>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial="collapsed"
            animate="open"
            exit="collapsed"
            variants={{
              open: { opacity: 1, height: "auto" },
              collapsed: { opacity: 0, height: 0 },
            }}
            transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
            className="overflow-hidden"
          >
            <p className="pb-5 px-2 text-sm md:text-base text-zinc-700 leading-relaxed">
              {faq.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const FAQ = ({ customFaqs }) => {
  const [openIndex, setOpenIndex] = useState(0);
  const faqs = customFaqs || defaultFaqs;

  return (
    <section id="faq" className="py-16 lg:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10 md:mb-12"
        >
          <span className="text-xs sm:text-sm font-bold uppercase tracking-widest text-[#994BFF] mb-2.5 block">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-[#1F0B3F] font-display">
            Your Questions, Answered
          </h2>
        </motion.div>

        <div className="bg-white p-4 sm:p-6 md:p-8 rounded-3xl shadow-sm border border-purple-100">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={faq.question}
              faq={faq}
              isOpen={openIndex === i}
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
