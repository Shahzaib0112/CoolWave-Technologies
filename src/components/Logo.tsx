import { Snowflake } from 'lucide-react';

export function Logo({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-sky-400 to-sky-600 shadow-lg shadow-sky-500/30">
        <Snowflake className="h-5 w-5 text-white" strokeWidth={2.5} />
        <span className="absolute inset-0 rounded-xl ring-1 ring-white/30" />
      </div>
      <div className="leading-none">
        <span className="block font-display text-lg font-extrabold tracking-tight text-navy-900">
          CoolWave
        </span>
        <span className="block text-[10px] font-semibold uppercase tracking-[0.2em] text-sky-600">
          Technologies
        </span>
      </div>
    </div>
  );
}
