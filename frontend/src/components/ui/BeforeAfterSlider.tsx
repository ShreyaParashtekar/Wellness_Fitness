"use client";

import React, { useState } from "react";
import Image from "next/image";

export function BeforeAfterSlider({
  beforeImageUrl,
  afterImageUrl,
  clientName,
}: {
  beforeImageUrl: string;
  afterImageUrl: string;
  clientName: string;
}) {
  const [position, setPosition] = useState(50);

  return (
    <div className="space-y-2">
      <div className="relative h-64 w-full overflow-hidden rounded-2xl border border-[#244D3D]/10">
        <Image src={afterImageUrl} alt={`${clientName} after`} fill className="object-cover" />
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image src={beforeImageUrl} alt={`${clientName} before`} fill className="object-cover" />
        </div>
        <div
          className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white shadow"
          style={{ left: `${position}%` }}
        />
        <span className="absolute top-3 left-3 rounded-full bg-[#202A25]/70 px-2.5 py-0.5 text-[10px] font-semibold text-white">
          Before
        </span>
        <span className="absolute top-3 right-3 rounded-full bg-[#244D3D]/85 px-2.5 py-0.5 text-[10px] font-semibold text-white">
          After
        </span>
      </div>
      <input
        type="range"
        min={5}
        max={95}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
        aria-label={`Compare before and after for ${clientName}`}
        className="w-full accent-[#244D3D]"
      />
    </div>
  );
}
