"use client";
import Image from "next/image";
import step1 from "../assets/Step 1.webp";
import step2 from "../assets/Step 2.webp";
import step3 from "../assets/Step 3.webp";

export const PhoneMockup = () => {
  return (
    <div className="relative w-[460px] h-[440px] flex items-center justify-center" data-testid="phone-mockup">
      {/* Left phone — cleanly cropped to inner screen inside single titanium frame (no double bezel/notch) */}
      <div
        className="absolute left-0 top-10 z-10 w-[185px] rounded-[34px] bg-[#1C1033] p-[6px] ring-1 ring-white/20 shadow-[0_24px_50px_rgba(0,0,0,0.55)]"
        style={{ transform: "rotate(-9deg) scale(0.92)" }}
        data-testid="phone-left"
      >
        <div className="rounded-[28px] overflow-hidden bg-white aspect-[9/18] relative">
          <Image
            src={step2}
            alt="Schedule Pickup on Spinzo App"
            fill
            sizes="185px"
            className="object-cover object-center scale-[1.15]"
          />
        </div>
      </div>

      {/* Center hero phone — single clean titanium frame, zero duplicate notch */}
      <div
        className="relative z-30 w-[225px] rounded-[40px] bg-[#1C1033] p-[7px] ring-1 ring-white/25 shadow-[0_32px_70px_rgba(0,0,0,0.65)]"
        data-testid="phone-center"
      >
        <div className="rounded-[33px] overflow-hidden bg-white aspect-[9/18] relative">
          <Image
            src={step1}
            alt="Spinzo Home Screen"
            priority
            fill
            sizes="225px"
            className="object-cover object-center scale-[1.15]"
          />
        </div>
      </div>

      {/* Right phone — single clean titanium frame */}
      <div
        className="absolute right-0 top-10 z-10 w-[185px] rounded-[34px] bg-[#1C1033] p-[6px] ring-1 ring-white/20 shadow-[0_24px_50px_rgba(0,0,0,0.55)]"
        style={{ transform: "rotate(9deg) scale(0.92)" }}
        data-testid="phone-right"
      >
        <div className="rounded-[28px] overflow-hidden bg-white aspect-[9/18] relative">
          <Image
            src={step3}
            alt="Live Order Tracking on Spinzo App"
            fill
            sizes="185px"
            className="object-cover object-center scale-[1.15]"
          />
        </div>
      </div>
    </div>
  );
};
