'use client';

export function AuroraBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute -top-40 left-1/2 h-[40rem] w-[60rem] -translate-x-1/2 rounded-full bg-ember-600/10 blur-[120px]" />
      <div className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-ember-500/8 blur-[100px]" />
      <div className="absolute bottom-0 -left-40 h-[36rem] w-[36rem] rounded-full bg-ember-800/10 blur-[120px]" />
      <div className="absolute inset-0 grid-bg opacity-40" />
    </div>
  );
}
