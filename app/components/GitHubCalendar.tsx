"use client";

// GitHub contribution calendar, styled like the profile graph.
// Data comes from /api/github-contributions (server-side, hourly cache),
// fetched only when the Projects section mounts near the viewport, so it
// adds nothing to the initial page load. Desktop shows the full year;
// phone shows the latest months clipped to width, no sideways scrolling.
import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Github } from "lucide-react";

type Day = { date: string; count: number; level: number };
type CalendarData = { total: number; days: Day[] };

// Portfolio blue scale (sky/accent family) instead of GitHub green;
// level 0 stays neutral so empty days recede on the dark card.
const LEVEL_COLOURS = ["#21262d", "#082f49", "#075985", "#0284c7", "#38bdf8"];
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function buildWeeks(days: Day[]): (Day | null)[][] {
  if (days.length === 0) return [];
  const sorted = [...days].sort((a, b) => a.date.localeCompare(b.date));
  const first = new Date(`${sorted[0].date}T00:00:00Z`);
  const cells: (Day | null)[] = Array(first.getUTCDay()).fill(null);
  cells.push(...sorted);
  while (cells.length % 7 !== 0) cells.push(null);
  const weeks: (Day | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));
  return weeks;
}

function dayLabel(day: Day): string {
  const date = new Date(`${day.date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  if (day.count === 0) return `No contributions on ${date}`;
  return `${day.count} contribution${day.count === 1 ? "" : "s"} on ${date}`;
}

export default function GitHubCalendar() {
  const [data, setData] = useState<CalendarData | null>(null);
  const [failed, setFailed] = useState(false);
  const [activeDate, setActiveDate] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{ label: string; x: number; y: number; below: boolean } | null>(null);
  const squareRefs = useRef(new Map<string, HTMLButtonElement>());
  const tooltipRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    fetch("/api/github-contributions")
      .then((res) => {
        if (!res.ok) throw new Error(String(res.status));
        return res.json();
      })
      .then((json: CalendarData) => {
        if (!cancelled) setData(json);
      })
      .catch(() => {
        if (!cancelled) setFailed(true);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const weeks = useMemo(() => (data ? buildWeeks(data.days) : []), [data]);
  const orderedDays = useMemo(
    () => weeks.flatMap((week) => week.filter((d): d is Day => d !== null)),
    [weeks]
  );
  const focusableDate = activeDate ?? orderedDays[orderedDays.length - 1]?.date;

  function showTooltip(day: Day, el: HTMLElement) {
    const rect = el.getBoundingClientRect();
    setActiveDate(day.date);
    setTooltip({
      label: dayLabel(day),
      // Exact square centre; edge clamping happens after render using the
      // tooltip's measured width, so it never sits displaced from the square.
      x: rect.left + rect.width / 2,
      y: rect.top < 72 ? rect.bottom : rect.top,
      below: rect.top < 72,
    });
  }

  function hideTooltip() {
    setTooltip(null);
  }

  // Clamp only at viewport edges, based on actual rendered tooltip width.
  useEffect(() => {
    if (!tooltip || !tooltipRef.current) return;
    const half = tooltipRef.current.offsetWidth / 2;
    const clamped = Math.min(Math.max(tooltip.x, half + 8), window.innerWidth - half - 8);
    if (Math.abs(clamped - tooltip.x) > 0.5) {
      setTooltip({ ...tooltip, x: clamped });
    }
  }, [tooltip]);

  useEffect(() => {
    if (!tooltip) return;
    const hide = () => setTooltip(null);
    window.addEventListener("scroll", hide, { passive: true });
    window.addEventListener("resize", hide);
    return () => {
      window.removeEventListener("scroll", hide);
      window.removeEventListener("resize", hide);
    };
  }, [tooltip]);

  function onSquareKeyDown(event: React.KeyboardEvent, day: Day) {
    const index = orderedDays.findIndex((d) => d.date === day.date);
    const moves: Record<string, number> = {
      ArrowRight: 7,
      ArrowLeft: -7,
      ArrowDown: 1,
      ArrowUp: -1,
    };
    let nextIndex: number | null = null;
    if (event.key in moves) nextIndex = index + moves[event.key];
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = orderedDays.length - 1;
    if (nextIndex === null) return;
    event.preventDefault();
    const next = orderedDays[Math.min(Math.max(nextIndex, 0), orderedDays.length - 1)];
    if (next) squareRefs.current.get(next.date)?.focus();
  }

  const monthLabels = useMemo(() => {
    let previousMonth = -1;
    return weeks.map((week) => {
      const firstDay = week.find((d): d is Day => d !== null);
      if (!firstDay) return "";
      const month = new Date(`${firstDay.date}T00:00:00Z`).getUTCMonth();
      if (month === previousMonth) return "";
      previousMonth = month;
      return MONTHS[month];
    });
  }, [weeks]);

  return (
    <div className="mt-8 rounded-2xl border border-zinc-800/90 bg-zinc-950/90 p-5 shadow-xl shadow-black/40 backdrop-blur sm:p-7">
      <div className="mb-4 flex items-center justify-between gap-4">
        <h3 className="flex items-center gap-2 text-sm font-semibold text-white sm:text-base">
          <Github className="h-4 w-4 shrink-0" aria-hidden />
          {data
            ? `${data.total.toLocaleString("en-GB")} contributions in the last year`
            : "GitHub contributions"}
        </h3>
        <a
          href="https://github.com/abdullahmetlo"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="View on GitHub"
          title="View on GitHub"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-800 bg-zinc-900/80 text-zinc-300 shadow-sm transition-colors hover:border-sky-400/50 hover:bg-zinc-800 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
        >
          <Github className="h-5 w-5" aria-hidden />
        </a>
      </div>

      {failed ? (
        <p className="py-6 text-center text-sm text-zinc-400">
          The calendar could not load just now.{" "}
          <a
            href="https://github.com/abdullahmetlo"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-sky-400 underline underline-offset-4 hover:text-sky-300"
          >
            See it on GitHub
          </a>
        </p>
      ) : !data ? (
        <div className="h-[132px] animate-pulse rounded-lg bg-zinc-900/80" aria-hidden />
      ) : (
        <>
          <div className="flex gap-2" role="group" aria-label={`GitHub contribution calendar: ${data.total} contributions in the last year. Use arrow keys to move between days.`} onMouseLeave={hideTooltip}>
            {/* Weekday labels */}
            <div className="grid shrink-0 grid-rows-[16px_repeat(7,1fr)] gap-[3px] pt-0 text-[10px] leading-none text-zinc-400">
              <span aria-hidden />
              {["", "Mon", "", "Wed", "", "Fri", ""].map((label, i) => (
                <span key={i} className="flex items-center" aria-hidden>
                  {label}
                </span>
              ))}
            </div>

            {/* Calendar: full year on desktop, latest months clipped on phone */}
            {/* justify-end (not ml-auto, which collapses to 0 when the
                700px grid is wider than the phone container and showed
                the oldest months) so the latest weeks are the visible,
                highlighted ones on phone. */}
            <div className="flex min-w-0 flex-1 justify-end overflow-hidden sm:justify-start">
              <div className="w-[700px] shrink-0 sm:w-full sm:shrink">
                <div
                  className="grid h-4 gap-[3px] text-[10px] leading-none text-zinc-400"
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
                  aria-hidden
                >
                  {monthLabels.map((label, i) => (
                    <span key={i} className="overflow-visible whitespace-nowrap">
                      {label}
                    </span>
                  ))}
                </div>
                <div
                  className="grid grid-flow-col grid-rows-7 gap-[3px]"
                  style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}
                >
                  {weeks.flatMap((week, w) =>
                    week.map((day, d) =>
                      day ? (
                        <button
                          key={`${w}-${d}`}
                          type="button"
                          ref={(el) => {
                            if (el) squareRefs.current.set(day.date, el);
                            else squareRefs.current.delete(day.date);
                          }}
                          aria-label={dayLabel(day)}
                          aria-describedby={tooltip && activeDate === day.date ? "github-day-tooltip" : undefined}
                          tabIndex={day.date === focusableDate ? 0 : -1}
                          onMouseEnter={(e) => showTooltip(day, e.currentTarget)}
                          onFocus={(e) => showTooltip(day, e.currentTarget)}
                          onBlur={hideTooltip}
                          onClick={(e) => {
                            if (tooltip && activeDate === day.date) hideTooltip();
                            else showTooltip(day, e.currentTarget);
                          }}
                          onKeyDown={(e) => onSquareKeyDown(e, day)}
                          className="aspect-square w-full cursor-pointer rounded-[2px] outline-none transition-transform hover:scale-125 hover:ring-1 hover:ring-sky-300 focus-visible:ring-2 focus-visible:ring-sky-400 focus-visible:ring-offset-1 focus-visible:ring-offset-zinc-950"
                          style={{ backgroundColor: LEVEL_COLOURS[day.level] ?? LEVEL_COLOURS[0] }}
                        />
                      ) : (
                        <span key={`${w}-${d}`} className="aspect-square w-full" aria-hidden />
                      )
                    )
                  )}
                </div>
              </div>
            </div>
          </div>

          {tooltip &&
            // Portal to body: ancestors with backdrop-filter/transform would
            // otherwise become the containing block for position:fixed and
            // displace the tooltip far from the hovered square.
            createPortal(
              <div
                id="github-day-tooltip"
                ref={tooltipRef}
                role="tooltip"
                className="pointer-events-none fixed z-50 w-max whitespace-nowrap rounded-md border border-sky-400/40 bg-sky-950 px-2.5 py-1.5 text-center text-[11px] font-medium text-sky-50 shadow-lg shadow-sky-950/50"
                style={{
                  left: tooltip.x,
                  top: tooltip.y,
                  transform: tooltip.below
                    ? "translate(-50%, 8px)"
                    : "translate(-50%, calc(-100% - 8px))",
                }}
              >
                {tooltip.label}
              </div>,
              document.body
            )}

          <div className="mt-3 flex items-center justify-between gap-4 text-[11px] text-zinc-400">
            <a
              href="https://docs.github.com/en/account-and-profile/setting-up-and-managing-your-github-profile/managing-contribution-settings-on-your-profile/why-are-my-contributions-not-showing-up-on-my-profile"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-zinc-200"
            >
              Learn how we count contributions
            </a>
            <span className="flex shrink-0 items-center gap-1" aria-hidden>
              Less
              {LEVEL_COLOURS.map((colour) => (
                <span
                  key={colour}
                  className="h-[11px] w-[11px] rounded-[2px]"
                  style={{ backgroundColor: colour }}
                />
              ))}
              More
            </span>
          </div>
        </>
      )}
    </div>
  );
}
