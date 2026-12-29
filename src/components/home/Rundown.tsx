import { useMemo, useState } from "react";
import { rundown } from "../../data/rundown";
import type { RundownItem } from "../../types/fe27";

type SessionTabId = "pagi-sore" | "malam";

interface SessionTab {
  id: SessionTabId;
  label: string;
  headerLabel: string;
  date: string;
  items: RundownItem[];
}

function getHour(time: string): number {
  const hour = Number.parseInt(time.split(":")[0] ?? "0", 10);
  return Number.isNaN(hour) ? 0 : hour;
}

interface RundownProps {
  items?: RundownItem[];
}

export default function Rundown({ items = rundown }: RundownProps) {
  const [activeTabId, setActiveTabId] = useState<SessionTabId>("pagi-sore");

  const tabs: SessionTab[] = useMemo(() => {
    const pagiSoreItems = items.filter((item) => getHour(item.startTime) < 18);
    const malamItems = items.filter((item) => getHour(item.startTime) >= 18);

    return [
      {
        id: "pagi-sore",
        label: "PAGI–SORE",
        headerLabel: "SESI 1 / PAGI–SORE",
        date: "Jumat, 15 Jan 2027",
        items: pagiSoreItems,
      },
      {
        id: "malam",
        label: "MALAM",
        headerLabel: "SESI 2 / MALAM",
        date: "Jumat, 15 Jan 2027",
        items: malamItems,
      },
    ];
  }, [items]);

  const currentTab = tabs.find((t) => t.id === activeTabId) ?? tabs[0];
  if (!currentTab) return null;

  return (
    <section id="rundown" className="bg-white py-14 text-black md:py-20">
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        {/* Header + Toggle PAGI–SORE / MALAM */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-display text-[10px] tracking-wider text-[var(--fe-indigo)]">
              04 / QUEST LOG
            </p>
            <h2 className="font-display mt-2.5 text-xl leading-snug text-black sm:text-2xl md:text-[28px]">
              RUNDOWN HARI-H
            </h2>
            <p className="mt-2 text-sm text-[var(--fe-muted)]">
              Jumat, 15 Januari 2027 · Semua sesi mengikuti waktu WIB.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="hidden text-right sm:block">
              <p className="font-display text-[9px] text-[var(--fe-indigo)]">
                {currentTab.headerLabel}
              </p>
              <p className="mt-1 text-xs font-semibold text-black">{currentTab.date}</p>
            </div>
            <div role="tablist" aria-label="Pilih sesi rundown" className="flex items-center gap-3">
              {tabs.map((tab) => {
                const isActive = tab.id === currentTab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`pixel-btn !min-h-[44px] !px-5 !text-[10px] ${
                      isActive ? "pixel-btn-yellow" : "pixel-btn-blue"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Vertical Dashed Timeline (zig-zag di desktop, 1 kolom rapi di mobile) */}
        <div className="relative mt-12">
          {/* Garis tengah putus-putus vertikal (desktop) */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-0 border-l-4 border-dashed border-[var(--fe-indigo)] md:left-1/2 md:-translate-x-1/2"
          />

          <ul className="space-y-8 md:space-y-10">
            {currentTab.items.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              const loc = item.location && item.location !== "-" ? item.location : null;
              return (
                <li
                  key={item.id}
                  className="relative grid grid-cols-1 items-start pl-12 md:grid-cols-2 md:gap-12 md:pl-0"
                >
                  {/* Milestone Marker */}
                  <span
                    aria-hidden="true"
                    className="absolute top-1 left-1.5 z-10 flex h-6 w-6 items-center justify-center border-2 border-black bg-[var(--fe-wood)] shadow-[2px_2px_0_#000] md:left-1/2 md:-translate-x-1/2"
                  >
                    <span className="h-2 w-2 bg-[var(--fe-yellow)]" />
                  </span>

                  {/* Card */}
                  <div
                    className={`pixel-box-sm bg-[var(--fe-cream-light)] p-4 sm:p-5 ${
                      isLeft
                        ? "md:col-start-1 md:mr-4 md:text-right"
                        : "md:col-start-2 md:ml-4 md:text-left"
                    }`}
                  >
                    <div
                      className={`flex flex-wrap items-center gap-2 ${
                        isLeft ? "md:justify-end" : "md:justify-start"
                      }`}
                    >
                      {loc && (
                        <span className="border-2 border-black bg-[var(--fe-sand)] px-2 py-0.5 font-display text-[8px] text-black">
                          {loc}
                        </span>
                      )}
                      <span className="border-2 border-black bg-[var(--fe-yellow)] px-2.5 py-0.5 font-display text-[9px] text-black">
                        {item.startTime}–{item.endTime}
                      </span>
                    </div>

                    <h3 className="mt-3 text-sm font-bold text-black sm:text-[15px]">
                      {item.activity}
                    </h3>
                    {item.description && (
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--fe-muted)]">
                        {item.description}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
