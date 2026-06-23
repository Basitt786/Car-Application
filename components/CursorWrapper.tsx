"use client";

import dynamic from "next/dynamic";

const TargetCursor = dynamic(() => import("@/components/TargetCursor"), {
    ssr: false,
  });

export default function CursorWrapper() {
  return (
    <TargetCursor 
      spinDuration={2}
      hideDefaultCursor={true}
      parallaxOn={true}
      hoverDuration={0.2}
      cursorColor="#ffffff"
      cursorColorOnTarget="#EF4444"
    />
  );
}