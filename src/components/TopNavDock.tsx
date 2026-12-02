import React, { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { id: 'overview', label: '总览' },
  { id: 'pear', label: '01 Pear' },
  { id: 'topology', label: '02 Topology' },
  { id: 'andreas', label: '03 Andreas' },
  { id: 'sebg', label: '04 SebG' },
  { id: 'prompts', label: '05 提示词' },
];

export const TopNavDock: React.FC = () => {
  const [activeId, setActiveId] = useState('overview');

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );

    const onScroll = () => {
      const marker = window.scrollY + 140;
      let current = 'overview';
      for (const sec of sections) {
        if (sec.offsetTop <= marker) {
          current = sec.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label="Aesthetic Recipe Navigation"
      className="fixed left-1/2 top-4 z-50 -translate-x-1/2"
    >
      <div className="flex items-center gap-0.5 rounded-full border border-black/10 bg-white/82 p-1 shadow-[0_10px_32px_rgba(15,23,42,0.12)] backdrop-blur-xl sm:gap-1">
        {NAV_ITEMS.map((item) => {
          const isActive = activeId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => jumpTo(item.id)}
              className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-medium transition-all sm:px-3.5 sm:text-xs ${
                isActive
                  ? 'bg-[#141518] text-white shadow-sm'
                  : 'text-neutral-600 hover:bg-black/5 hover:text-neutral-950'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
