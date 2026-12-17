import React from 'react';

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="w-12 h-12 rounded-2xl bg-white p-1.5 shadow-md flex flex-col items-center justify-center shrink-0 border border-amber-400/50">
        <svg viewBox="0 0 100 80" className="w-9 h-7">
          <path
            d="M28 14 C12 14, 10 34, 24 38 C36 41, 46 22, 42 14 C38 28, 30 56, 20 68 M40 44 C52 42, 64 26, 74 14 C64 32, 54 54, 62 66 C68 72, 78 66, 82 58 M68 18 C58 34, 50 52, 56 64"
            fill="none"
            stroke="#E5B552"
            strokeWidth="5.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="text-[7px] font-extrabold leading-none tracking-tight">
          <span className="text-[#E5B552]">HairEpic</span>
          <span className="text-[#D6336C]">byAJ</span>
        </span>
      </div>
      <div>
        <h1 className="text-xl sm:text-2xl font-extrabold leading-none tracking-tight">
          <span className="text-[#E5B552]">HairEpic</span>
          <span className="text-[#E64980]">byAJ</span>
        </h1>
        <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-neutral-300 mt-1">
          Unisex / Kids Salon • 79, Ogudu Rd, Lagos
        </p>
      </div>
    </div>
  );
}
