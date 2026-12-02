import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Menu, X, Download } from 'lucide-react';
import { navItems, personalInfo } from '../data';

export default function Navbar({ active, onSelect }) {
  const [open, setOpen] = useState(false);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });
  const tabRefs = useRef({});
  const listRef = useRef(null);

  // Move the sliding highlight under the active tab. Re-measure whenever any tab
  // changes size (e.g. when the web font finishes loading or the window resizes).
  useLayoutEffect(() => {
    const measure = () => {
      const el = tabRefs.current[active];
      if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
    };
    measure();
    const observer = new ResizeObserver(measure);
    Object.values(tabRefs.current).forEach((el) => el && observer.observe(el));
    if (listRef.current) observer.observe(listRef.current);
    document.fonts?.addEventListener('loadingdone', measure);
    window.addEventListener('load', measure);
    return () => {
      observer.disconnect();
      document.fonts?.removeEventListener('loadingdone', measure);
      window.removeEventListener('load', measure);
    };
  }, [active]);

  // Mobile menu: close with Escape or when resizing to desktop.
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener('keydown', onKey);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('resize', onResize);
    };
  }, [open]);

  const select = (id) => {
    onSelect(id);
    setOpen(false);
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 animate-nav-in px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Sections"
        className="glass mx-auto flex h-16 w-fit max-w-full items-center justify-center rounded-2xl px-2 shadow-2xl shadow-black/40"
      >
        {/* Desktop tabs */}
        <div ref={listRef} role="tablist" className="relative hidden items-center rounded-xl p-1 lg:flex">
          <span
            aria-hidden
            className={`absolute top-1 bottom-1 rounded-lg bg-gradient-to-r from-blue-600/90 to-sky-500/90 shadow-lg shadow-blue-600/25 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              pill.ready ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ left: pill.left, width: pill.width }}
          />
          {navItems.map((item) => {
            const isActive = active === item.id;
            return (
              <button
                key={item.id}
                ref={(el) => (tabRefs.current[item.id] = el)}
                role="tab"
                aria-selected={isActive}
                onClick={() => select(item.id)}
                className={`relative z-10 rounded-lg px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Mobile: one button that shows the current section and opens the menu */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 items-center gap-3 rounded-xl px-4 text-sm font-medium text-slate-200 transition hover:bg-white/10 lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          {open ? <X size={20} /> : <Menu size={20} />}
          {navItems.find((item) => item.id === active)?.label}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`glass mx-auto mt-2 max-w-6xl origin-top overflow-hidden rounded-2xl bg-ink-900/90 shadow-2xl shadow-black/50 transition-all duration-300 lg:hidden ${
          open ? 'scale-100 opacity-100' : 'pointer-events-none scale-95 opacity-0'
        }`}
      >
        <div className="grid grid-cols-2 gap-2 p-3">
          {navItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => select(id)}
              className={`flex items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition ${
                active === id
                  ? 'bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-lg shadow-blue-600/25'
                  : 'text-slate-300 hover:bg-white/5'
              }`}
            >
              <Icon size={18} /> {label}
            </button>
          ))}
          <a
            href={personalInfo.cv}
            download="Remy_Dukundane_CV.pdf"
            className="col-span-2 mt-1 flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-semibold text-ink-950"
          >
            <Download size={18} /> Download Resume
          </a>
        </div>
      </div>
    </header>
  );
}
