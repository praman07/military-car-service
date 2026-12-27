"use client";

/**
 * Soft, GPU-composited rising flame-like gradient in cobalt, sky blue, and white.
 * Heavily blurred and restrained so it feels alive behind WebGL cards without overloading the eye.
 */
export function LiveAuraBg({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden bg-gradient-to-b from-[#f4f7fc] via-white to-[#eef5ff] ${className}`}
    >
      {/* Rising flame-like plumes (GPU transform-only animation) */}
      <div
        className="live-plume-a absolute -bottom-[18%] left-[4%] h-[78svh] w-[42vw] rounded-[46%_54%_52%_48%/60%_56%_44%_40%] blur-[82px]"
        style={{
          background:
            "linear-gradient(0deg, rgba(37,99,235,0.48) 0%, rgba(56,189,248,0.34) 44%, rgba(255,255,255,0.0) 88%)",
        }}
      />
      <div
        className="live-plume-b absolute -bottom-[22%] left-[32%] h-[88svh] w-[46vw] rounded-[54%_46%_44%_56%/56%_62%_38%_44%] blur-[92px]"
        style={{
          background:
            "linear-gradient(0deg, rgba(29,78,216,0.42) 0%, rgba(96,165,250,0.32) 48%, rgba(224,242,254,0.18) 76%, rgba(255,255,255,0) 96%)",
        }}
      />
      <div
        className="live-plume-c absolute -bottom-[16%] right-[0%] h-[74svh] w-[40vw] rounded-[48%_52%_58%_42%/52%_48%_52%_48%] blur-[86px]"
        style={{
          background:
            "linear-gradient(0deg, rgba(59,130,246,0.44) 0%, rgba(125,211,252,0.28) 50%, rgba(255,255,255,0) 90%)",
        }}
      />

      {/* Descending cool top shimmer to complete top-to-bottom vertical flow */}
      <div
        className="live-plume-top absolute -top-[20%] left-[18%] h-[58svh] w-[64vw] rounded-full blur-[96px]"
        style={{
          background:
            "linear-gradient(180deg, rgba(147,197,253,0.42) 0%, rgba(219,234,254,0.22) 55%, rgba(255,255,255,0) 100%)",
        }}
      />

      {/* Frosted white veil so it stays airy and high-contrast */}
      <div className="absolute inset-0 bg-white/36 backdrop-blur-xl" />

      {/* Seamless top & bottom fades into #f4f4f6 */}
      <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#f4f4f6] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#f4f4f6] to-transparent" />
    </div>
  );
}
