'use client';

import { useEffect, useState } from 'react';

/** The time at the house, Tashkent (UTC+5), ticking. Empty until the client knows it, so the server HTML never lies. */
export function TashkentClock({ label }: { label: string }) {
  const [now, setNow] = useState('');
  useEffect(() => {
    const f = new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: 'Asia/Tashkent' });
    const tick = () => setNow(f.format(new Date()));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return <span className="ft-clock"><span>{label}</span> <time suppressHydrationWarning>{now}</time></span>;
}
