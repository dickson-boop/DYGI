'use client';

import { useEffect, useState } from 'react';

/**
 * Light/dark theme switch.
 * The actual class is applied before paint by the inline script in layout.tsx;
 * this component only reflects and updates it, and remembers the choice.
 */
export function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(true);
    setIsDark(document.documentElement.classList.contains('dark'));
  }, []);

  function toggle() {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle('dark', next);
    try {
      localStorage.setItem('theme', next ? 'dark' : 'light');
    } catch {
      /* storage unavailable — choice applies to this session only */
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={isDark}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-line text-base hover:bg-line/60"
    >
      <span aria-hidden="true">{ready ? (isDark ? '☀' : '☾') : '◐'}</span>
    </button>
  );
}
