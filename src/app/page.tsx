// @ts-nocheck
"use client";

import { useRouter } from "next/navigation";
import P3Menu from "@/components/p3/P3Menu";

const menuVideo = "/assets/main1.mp4";

export default function Home() {
  const router = useRouter();

  return (
    <div id="menu-screen" className="relative w-full h-screen overflow-hidden bg-black">
      <video
        src={menuVideo}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-40"
      />

      {/* FIX #5 — scanlines and gradient mask now actually rendered */}
      <div className="p3-scanlines" />
      <div className="p3-mask" />

      <P3Menu onNavigate={(page) => {
        router.push(`/${page}`);
      }} />

      {/* Development Credit */}
      <div className="absolute bottom-10 left-10 z-30 pointer-events-none">
        <p className="font-[family-name:var(--font-bebas)] text-2xl text-white italic opacity-30 uppercase tracking-[0.3em]">
          DEVELOPED BY RAHMANI MOSTAPHA
        </p>
      </div>
    </div>
  );
}
