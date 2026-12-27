"use client";

import { ParallaxHero } from "@/components/ParallaxHero";
import {
  ArrivalChapter,
  MarquesWhisper,
  CraftBento,
} from "@/components/StorySections";
import { CustomerReviews } from "@/components/CustomerReviews";

export default function HomePage() {
  return (
    <div className="pb-0">
      {/* Hero preserved verbatim */}
      <ParallaxHero />

      {/* Focused flow: intro → trust logos → wave-framed dark Bento → minimal white reviews → sky footer */}
      <ArrivalChapter />
      <MarquesWhisper />
      <CraftBento />
      <CustomerReviews />
    </div>
  );
}
