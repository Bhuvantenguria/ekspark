import { addDays, format } from 'date-fns';

export interface ParsedTaskInput {
  title: string;
  date: string; // YYYY-MM-DD
  time?: string; // HH:mm
  displayHint?: string;
}

/**
 * Lightweight natural-language parser matching EkSpark's quick-add task bar.
 * Example: "Call Alex tomorrow 8pm" -> { title: "Call Alex", date: "2026-12-30", time: "20:00" }
 */
export function parseQuickTask(raw: string, baseDate = new Date(2026, 11, 29)): ParsedTaskInput {
  let working = raw.trim();
  let targetDate = baseDate;
  let time: string | undefined;

  // Match time like "8pm", "8:30pm", "14:30", "9 am"
  const timeMatch = working.match(/\b(\d{1,2})(?::(\d{2}))?\s*(am|pm)\b/i);
  const militaryMatch = !timeMatch ? working.match(/\b([01]?\d|2[0-3]):([0-5]\d)\b/) : null;

  if (timeMatch) {
    let hour = parseInt(timeMatch[1], 10);
    const min = timeMatch[2] ? parseInt(timeMatch[2], 10) : 0;
    const meridiem = timeMatch[3].toLowerCase();
    if (meridiem === 'pm' && hour < 12) hour += 12;
    if (meridiem === 'am' && hour === 12) hour = 0;
    time = `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
    working = working.replace(timeMatch[0], '').trim();
  } else if (militaryMatch) {
    const hour = parseInt(militaryMatch[1], 10);
    const min = parseInt(militaryMatch[2], 10);
    time = `${String(hour).padStart(2, '0')}:${String(min).padStart(2, '0')}`;
    working = working.replace(militaryMatch[0], '').trim();
  }

  // Match relative dates
  if (/\btomorrow\b/i.test(working)) {
    targetDate = addDays(baseDate, 1);
    working = working.replace(/\btomorrow\b/gi, '').trim();
  } else if (/\btoday\b/i.test(working)) {
    targetDate = baseDate;
    working = working.replace(/\btoday\b/gi, '').trim();
  } else if (/\bnext week\b/i.test(working)) {
    targetDate = addDays(baseDate, 7);
    working = working.replace(/\bnext week\b/gi, '').trim();
  }

  // Clean trailing connectors like "at" or "on"
  const cleaned = working.replace(/\s+(at|on|by)\s*$/i, '').replace(/\s{2,}/g, ' ').trim();
  const dateStr = format(targetDate, 'yyyy-MM-dd');
  const displayDate = format(targetDate, 'MMM d');
  const displayHint = time ? `${displayDate} · ${time}` : displayDate;

  return {
    title: cleaned || raw.trim(),
    date: dateStr,
    time,
    displayHint,
  };
}
