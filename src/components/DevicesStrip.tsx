import { Car, Gamepad2, Laptop, Monitor, Smartphone, Speaker, Tablet, Tv } from 'lucide-react';

const DEVICES = [
  { label: 'Desktop Computer', Icon: Monitor },
  { label: 'Laptop', Icon: Laptop },
  { label: 'Smartphone', Icon: Smartphone },
  { label: 'Tablet', Icon: Tablet },
  { label: 'Smart TV', Icon: Tv },
  { label: 'Game Console', Icon: Gamepad2 },
  { label: 'Smart Speaker', Icon: Speaker },
  { label: 'Car Audio', Icon: Car },
];

export function DevicesStrip() {
  return (
    <section
      aria-label="Supported devices"
      className="perf-section w-full border-b border-white/[0.08] bg-[#09090c]/80"
    >
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-center gap-x-6 gap-y-3 px-6 py-4 sm:px-10 lg:px-12">
        <p className="font-display text-[15px] font-semibold tracking-[-0.01em] text-white">
          One account, listen everywhere
        </p>

        <div className="flex flex-wrap items-center justify-center gap-2.5 text-zinc-400">
          {DEVICES.map(({ label, Icon }) => (
            <span
              key={label}
              title={label}
              aria-label={label}
              className="butter-box inline-flex items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] p-2 hover:text-white"
            >
              <Icon className="h-[18px] w-[18px] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]" strokeWidth={1.7} />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
