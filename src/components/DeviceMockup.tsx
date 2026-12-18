export function DeviceMockup() {
  return (
    <div className="relative mx-auto w-full max-w-[940px] lg:ml-auto lg:mr-0 select-none pt-1 pb-4">
      {/* Zero-cost static radial contact shadow beneath hardware */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-2 left-[4%] right-[2%] h-14"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.35) 48%, transparent 76%)',
        }}
      />

      {/* Desktop Monitor + Laptop shifted slightly left to leave clean space for the phone */}
      <img
        src="/assets/hero-devices.webp"
        alt="Jin Sonic desktop app running on a desktop monitor and laptop"
        width={1740}
        height={910}
        decoding="async"
        fetchPriority="high"
        referrerPolicy="no-referrer"
        className="gpu-layer relative z-10 w-[86%] sm:w-[87.5%] mr-auto h-auto object-contain transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:-translate-y-1 hover:scale-[1.015]"
      />

      {/* Compact Tilted Metallic Android Smartphone beside the monitor */}
      <div className="gpu-layer group absolute right-[0.5%] sm:right-[1%] bottom-[1%] z-20 w-[17.5%] sm:w-[15%] max-w-[140px] rotate-[7deg] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform hover:rotate-[3deg] hover:-translate-y-2 hover:scale-[1.05]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-3 left-[6%] right-[6%] h-7 -rotate-[7deg]"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0.32) 55%, transparent 80%)',
          }}
        />
        <img
          src="/assets/hero-phone.webp"
          alt="Jin Sonic Android app screenshot inside a tilted metallic smartphone"
          width={490}
          height={940}
          decoding="async"
          fetchPriority="high"
          referrerPolicy="no-referrer"
          className="relative z-10 w-full h-auto rounded-[11.5%] shadow-[0_22px_42px_rgba(0,0,0,0.8)]"
        />
      </div>
    </div>
  );
}
