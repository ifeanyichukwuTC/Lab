import { useEffect, useState } from 'react';

function getLagosTimeParts(date: Date) {
  const time = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Lagos',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).format(date);

  const formattedDate = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Africa/Lagos',
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  }).format(date);

  return { time, formattedDate };
}

export default function NigerianClock() {
  const [now, setNow] = useState<Date>(() => new Date());

  useEffect(() => {
    setNow(new Date());
    const interval = window.setInterval(() => {
      setNow(new Date());
    }, 1000);

    return () => window.clearInterval(interval);
  }, []);

  const { time, formattedDate } = getLagosTimeParts(now);

  return (
    <div
      aria-label="Current local time in Lagos, Nigeria"
      className="flex flex-col items-end justify-center leading-tight shrink-0 whitespace-nowrap md:pl-4 lg:pl-6 md:border-l md:border-[#30271B]"
    >
      <time
        dateTime={now.toISOString()}
        className="font-sans text-[11px] sm:text-[12px] lg:text-[13px] font-medium tracking-[0.04em] sm:tracking-[0.08em] text-[#D4AF70] tabular-nums whitespace-nowrap"
      >
        {time}
      </time>
      <span className="font-sans text-[9px] sm:text-[10px] tracking-[0.1em] sm:tracking-[0.14em] text-[#C0B7A8] uppercase whitespace-nowrap mt-0.5">
        {formattedDate} · NG
      </span>
    </div>
  );
}
