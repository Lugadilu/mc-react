import { Server, Shield, Database, Globe, Cpu, Cloud } from 'lucide-react';

export default function TechIllustration() {
  const icons = [
    { Icon: Server, top: '10%', left: '15%', delay: '0s', size: 'h-12 w-12' },
    { Icon: Shield, top: '20%', right: '10%', delay: '1s', size: 'h-10 w-10' },
    { Icon: Database, bottom: '30%', left: '5%', delay: '2s', size: 'h-10 w-10' },
    { Icon: Globe, top: '50%', right: '20%', delay: '0.5s', size: 'h-14 w-14' },
    { Icon: Cpu, bottom: '15%', right: '15%', delay: '1.5s', size: 'h-12 w-12' },
    { Icon: Cloud, top: '5%', left: '50%', delay: '2.5s', size: 'h-16 w-16' },
  ];

  return (
    <div className="relative h-[500px] w-full animate-float">
      {/* Central Hub */}
      <div className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-3xl bg-gradient-to-br from-accent to-amber-600 shadow-2xl shadow-accent/20">
        <div className="flex h-full w-full items-center justify-center">
          <div className="h-16 w-16 rounded-2xl bg-navy-900/20 backdrop-blur-sm" />
        </div>
      </div>

      {/* Orbiting Rings */}
      <div className="absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-700/50" />
      <div className="absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full border border-slate-700/30" />

      {/* Connection Lines (CSS only representation) */}
      <svg className="absolute inset-0 h-full w-full opacity-20">
        <line x1="50%" y1="50%" x2="15%" y2="10%" stroke="#fbbf24" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="50%" y1="50%" x2="90%" y2="20%" stroke="#fbbf24" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="50%" y1="50%" x2="5%" y2="70%" stroke="#fbbf24" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="50%" y1="50%" x2="80%" y2="50%" stroke="#fbbf24" strokeWidth="1" strokeDasharray="4 4" />
        <line x1="50%" y1="50%" x2="85%" y2="85%" stroke="#fbbf24" strokeWidth="1" strokeDasharray="4 4" />
      </svg>

      {/* Floating Icons */}
      {icons.map(({ Icon, top, left, right, bottom, delay, size }, i) => (
        <div
          key={i}
          className="absolute flex items-center justify-center rounded-2xl bg-navy-800 p-3 shadow-xl shadow-black/20"
          style={{ top, left, right, bottom, animationDelay: delay }}
        >
          <Icon className={`${size} text-accent`} />
        </div>
      ))}

      {/* Decorative Dots */}
      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={`dot-${i}`}
          className="absolute h-1.5 w-1.5 rounded-full bg-slate-600"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            opacity: 0.3 + Math.random() * 0.4,
          }}
        />
      ))}
    </div>
  );
}