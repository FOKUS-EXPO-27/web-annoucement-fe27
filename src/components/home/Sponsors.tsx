import { useState } from "react";
import { sponsors } from "../../data/sponsor";
import type { Sponsor } from "../../types/fe27";

interface SponsorsProps {
  items?: Sponsor[];
}

export default function Sponsors({ items = sponsors }: SponsorsProps) {
  const [brokenIds, setBrokenIds] = useState<Record<number, boolean>>({});

  if (items.length === 0) return null;

  return (
    <section
      aria-label="Sponsor dan pendukung acara"
      className="bg-[var(--fe-sand)] pt-2 pb-10 text-black md:pb-12"
    >
      <div className="mx-auto max-w-6xl px-4 md:px-6">
        <div className="border-t-2 border-dashed border-black/30 pt-6">
          <p className="font-display mb-4 text-[10px] tracking-wider text-[var(--fe-muted)]">
            DIDUKUNG OLEH
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:flex md:flex-wrap md:gap-3.5">
            {items.map((sponsor) => {
              const isBroken = !sponsor.logo || Boolean(brokenIds[sponsor.id]);
              const content = (
                <div className="pixel-box-sm flex h-14 w-full items-center justify-center bg-white px-4 transition-transform hover:-translate-y-0.5 md:w-40">
                  {isBroken ? (
                    <span className="font-display text-center text-[8px] leading-tight text-[var(--fe-muted)]">
                      {sponsor.name}
                    </span>
                  ) : (
                    <img
                      src={sponsor.logo}
                      alt={sponsor.name}
                      loading="lazy"
                      onError={() =>
                        setBrokenIds((prev) => ({
                          ...prev,
                          [sponsor.id]: true,
                        }))
                      }
                      className="max-h-9 w-auto object-contain"
                    />
                  )}
                </div>
              );

              return sponsor.website ? (
                <a
                  key={sponsor.id}
                  href={sponsor.website}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={sponsor.name}
                >
                  {content}
                </a>
              ) : (
                <div key={sponsor.id}>{content}</div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
