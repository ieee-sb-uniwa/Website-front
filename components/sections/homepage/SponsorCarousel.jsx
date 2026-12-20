"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Link } from "@i18n/navigation";
import { cn } from "@/lib/utils";

const tierStyles = {
  diamond: {
    border: "border-cyan-400/80 hover:border-cyan-400",
    text: "text-cyan-400",
    badgeBorder: "border-cyan-400/60",
    glow: "hover:shadow-[0_0_24px_rgba(34,211,238,0.25)]",
  },
  platinum: {
    border: "border-slate-300/80 hover:border-slate-200",
    text: "text-slate-200",
    badgeBorder: "border-slate-300/60",
    glow: "hover:shadow-[0_0_24px_rgba(203,213,225,0.22)]",
  },
  gold: {
    border: "border-yellow-400/80 hover:border-yellow-300",
    text: "text-yellow-400",
    badgeBorder: "border-yellow-400/60",
    glow: "hover:shadow-[0_0_24px_rgba(250,204,21,0.22)]",
  },
  silver: {
    border: "border-gray-400/80 hover:border-gray-300",
    text: "text-gray-300",
    badgeBorder: "border-gray-400/60",
    glow: "hover:shadow-[0_0_24px_rgba(156,163,175,0.22)]",
  },
  bronze: {
    border: "border-amber-700/90 hover:border-amber-600",
    text: "text-amber-500",
    badgeBorder: "border-amber-700/70",
    glow: "hover:shadow-[0_0_24px_rgba(180,83,9,0.25)]",
  },
};

function SponsorLogoItem({ card, itemKey, hoveredKey, setHoveredKey, showTier }) {
  const tier = card.tier?.toLowerCase();
  const style = showTier && tier && tierStyles[tier] ? tierStyles[tier] : null;
  const isHovered = hoveredKey === itemKey;
  const isDimmed = hoveredKey !== null && !isHovered;

  const content = (
    <div
      onMouseEnter={() => setHoveredKey(itemKey)}
      onMouseLeave={() => setHoveredKey(null)}
      className={cn(
        "relative flex flex-col items-center justify-center rounded-2xl transition-all duration-300 ease-out",
        showTier
          ? cn(
              "w-56 sm:w-64 h-32 sm:h-36 px-6 py-5 border-2 bg-s2/80 backdrop-blur-sm",
              style?.border || "border-p2/50",
              style?.glow
            )
          : "w-44 sm:w-52 h-24 sm:h-28 px-5 py-4 border border-p5/20 bg-s2/50 backdrop-blur-sm hover:border-p1/50 hover:shadow-[0_0_20px_rgba(46,242,255,0.15)]",
        "hover:scale-105 hover:-translate-y-1",
        isDimmed && "opacity-50 scale-95"
      )}
    >
      {showTier && tier && (
        <span
          className={cn(
            "absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center justify-center",
            "pl-[calc(0.75rem+0.2em)] pr-3 pt-[5px] pb-[3px] rounded-full leading-none",
            "bg-s1 border text-[11px] font-bold uppercase tracking-[0.2em] whitespace-nowrap",
            style?.text || "text-p4",
            style?.badgeBorder || "border-p2/50"
          )}
        >
          {tier}
        </span>
      )}

      <div className="w-full h-full flex items-center justify-center overflow-visible">
        <Image
          src={card.img}
          alt={card.title || "Sponsor logo"}
          width={card.imgWidth || 100}
          height={card.imgHeight || 100}
          className="object-contain max-h-full max-w-full"
          style={{ transform: `scale(${card.scale || 1})` }}
        />
      </div>
    </div>
  );

  if (card.url) {
    return (
      <Link
        href={card.url}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={card.title}
        className="shrink-0 block"
      >
        {content}
      </Link>
    );
  }

  return <div className="shrink-0">{content}</div>;
}

export function SponsorCarousel({
  cards,
  direction = "left",
  duration = "35s",
  showTier = false,
  label,
}) {
  const [hoveredKey, setHoveredKey] = useState(null);

  if (!cards || cards.length === 0) return null;

  const animationClass =
    direction === "right" ? "animate-marquee-right" : "animate-marquee-left";

  return (
    <div className="w-full">
      {label && (
        <div className="flex items-center justify-center gap-4 mb-5">
          <span className="h-[1px] w-12 sm:w-24 g8 opacity-50" />
          <h4 className="small-2 uppercase text-p4/90 tracking-[0.25em]">
            {label}
          </h4>
          <span className="h-[1px] w-12 sm:w-24 g8 opacity-50" />
        </div>
      )}

      <div className="group relative w-full overflow-hidden py-5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div
          className={cn(
            "flex w-max items-center group-hover:[animation-play-state:paused]",
            animationClass
          )}
          style={{ "--marquee-duration": duration }}
        >
          {[0, 1].map((copyIndex) => (
            <div
              key={copyIndex}
              aria-hidden={copyIndex === 1}
              className="flex shrink-0 items-center gap-6 sm:gap-8 pr-6 sm:pr-8"
            >
              {cards.map((card, idx) => (
                <SponsorLogoItem
                  key={`${copyIndex}-${card.title || idx}`}
                  itemKey={`${copyIndex}-${card.title || idx}`}
                  card={card}
                  hoveredKey={hoveredKey}
                  setHoveredKey={setHoveredKey}
                  showTier={showTier}
                />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
