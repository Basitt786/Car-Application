import { Button } from "@/components/ui/button";
import { ArrowRight, Megaphone } from "lucide-react";
import React from "react";

const NEWS_ITEMS = [
  "Premium car wrapping & PPF installation now available",
  "Book your install today — limited slots this week",
  "Free consultation on all custom wrap designs",
  "Contact us for fleet & commercial vehicle packages",
];

const NewsTicker = () => {
  const tickerText = NEWS_ITEMS.join("   •   ");

  return (
    <div className="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
      <div className="news-ticker-shell relative flex min-w-0 flex-1 items-center overflow-hidden rounded-2xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-zinc-950 shadow-[0_0_24px_rgba(220,38,38,0.12)] ring-1 ring-white/10">
        <span className="relative z-10 flex shrink-0 items-center justify-center bg-gradient-to-br from-red-500 to-red-700 px-3 py-2.5 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25)]">
          <Megaphone className="size-4 animate-pulse" aria-hidden="true" />
          <span className="sr-only">Latest updates</span>
        </span>

        <div className="news-ticker-fade relative min-w-0 flex-1 overflow-hidden py-2.5">
          {/* 🛠️ Yahan style={{ animationDuration: '40s' }} lagaya hai, isko 30s se 50s tak kar ke apni pasand se adjust kar sakte ho */}
          <div 
            className="news-ticker-track flex w-max items-center gap-8 whitespace-nowrap px-4 font-heading text-sm font-semibold tracking-wider text-zinc-100 uppercase"
            style={{ animationDuration: '40s' }}
          >
            <span>{tickerText}</span>
            <span aria-hidden="true">{tickerText}</span>
          </div>
        </div>

        <div
          className="pointer-events-none absolute inset-y-0 left-12 w-8 bg-gradient-to-r from-zinc-950 to-transparent"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-zinc-950 to-transparent"
          aria-hidden="true"
        />
      </div>

      <Button
        size="xs"
        className="h-8 shrink-0 gap-1 rounded-xl border-0 bg-gradient-to-r from-red-500 to-red-600 px-2.5 text-xs font-bold text-white shadow-[0_4px_12px_rgba(220,38,38,0.3)] transition-all duration-300 hover:scale-[1.02] hover:from-red-400 hover:to-red-500 hover:shadow-[0_6px_16px_rgba(220,38,38,0.4)] active:scale-[0.98]"
      >
        Shop New Arrival
        <ArrowRight className="size-3 transition-transform duration-300 group-hover/button:translate-x-0.5" />
      </Button>
    </div>
  );
};

export default NewsTicker;