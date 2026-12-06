import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Crosshair } from 'lucide-react';
import { EQUIPMENT_HOTSPOTS, IMAGES } from '../data/siteData';
import { ResilientImage } from './ResilientImage';

interface EquipmentHotspotViewerProps {
  compactHeading?: boolean;
}

export const EquipmentHotspotViewer: React.FC<EquipmentHotspotViewerProps> = ({
  compactHeading = false,
}) => {
  const [activeId, setActiveId] = useState<string>(EQUIPMENT_HOTSPOTS[1].id);
  const activeHotspot =
    EQUIPMENT_HOTSPOTS.find((h) => h.id === activeId) || EQUIPMENT_HOTSPOTS[0];

  return (
    <section className="relative bg-[#F2F5F8] py-20 lg:py-28 border-y border-[#DCE6EF]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between mb-12">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#0197F6] mb-3">
              Equipment Planning Overview
            </p>
            {compactHeading ? (
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#011936]">
                Visualise the Critical Elements of Every Lift
              </h2>
            ) : (
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight text-[#011936] leading-[1.12]">
                The Equipment Experience — Visualise the Lift.
              </h2>
            )}
          </div>
          <p className="max-w-md text-sm sm:text-base text-[#17212B]/75 leading-relaxed">
            Select any technical marker across the crane assembly to understand what our team
            evaluates before recommending equipment for your project.
          </p>
        </div>

        {/* Interactive Hotspot Selector Row (Accessible Keyboard & Mobile Navigation) */}
        <div
          role="tablist"
          aria-label="Crane Assembly Inspection Points"
          className="mb-6 flex flex-wrap gap-2 border-b border-[#DCE6EF] pb-4"
        >
          {EQUIPMENT_HOTSPOTS.map((spot) => {
            const selected = spot.id === activeHotspot.id;
            return (
              <button
                key={spot.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveId(spot.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selected
                    ? 'bg-[#011936] text-white'
                    : 'bg-white text-[#17212B] border border-[#DCE6EF] hover:border-[#0197F6] hover:text-[#011936]'
                }`}
              >
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    selected ? 'text-[#0197F6]' : 'text-[#8794A5]'
                  }`}
                >
                  {spot.code}
                </span>
                <span>{spot.label}</span>
              </button>
            );
          })}
        </div>

        {/* Visual Stage + Inspection Readout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Crane Profile Photograph with Coordinate Hotspots */}
          <div className="lg:col-span-8 relative bg-[#011936] border border-[#DCE6EF] overflow-hidden">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <ResilientImage
                src={IMAGES.equipmentProfile}
                alt="Side profile of a deployed hydraulic all-terrain mobile crane with extended telescopic boom and stabilised outriggers"
                className="h-full w-full object-cover"
                fallbackLabel="Mobile Crane Technical Profile"
              />

              {/* Subtle Blueprint Measurement Frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 border border-[#011936]/15"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-6 top-6 bg-[#011936]/85 px-3 py-1.5 font-mono text-[11px] text-[#DCE6EF] backdrop-blur-xs"
              >
                INSPECTION POINT · {activeHotspot.code} · {activeHotspot.label}
              </div>

              {/* Positioned Interactive Hotspots */}
              {EQUIPMENT_HOTSPOTS.map((spot) => {
                const isSelected = spot.id === activeHotspot.id;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveId(spot.id)}
                    style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                    aria-label={`Inspect ${spot.label}`}
                    aria-pressed={isSelected}
                    className={`group absolute -translate-x-1/2 -translate-y-1/2 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center transition-transform duration-150 cursor-pointer ${
                      isSelected ? 'z-20 scale-110' : 'z-10 hover:scale-105'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center border-2 transition-colors ${
                        isSelected
                          ? 'border-white bg-[#D7263D] text-white shadow-md'
                          : 'border-[#011936] bg-[#0197F6] text-white hover:bg-[#011936]'
                      }`}
                    >
                      <Crosshair className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span
                      className={`pointer-events-none hidden md:block absolute top-full mt-1.5 whitespace-nowrap px-2 py-0.5 font-mono text-[10px] font-medium transition-opacity ${
                        isSelected
                          ? 'bg-[#011936] text-white opacity-100'
                          : 'bg-[#011936]/90 text-[#DCE6EF] opacity-0 group-hover:opacity-100'
                      }`}
                    >
                      {spot.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Selected Hotspot Technical Panel */}
          <div className="lg:col-span-4 flex flex-col justify-between bg-[#011936] text-white p-7 sm:p-8 border border-[#011936]">
            <div>
              <div className="flex items-center justify-between border-b border-white/15 pb-4 mb-6">
                <span className="font-mono text-xs text-[#0197F6] tabular-nums">
                  {activeHotspot.code} / 05
                </span>
                <span className="font-mono text-xs text-[#DCE6EF]/75">
                  {activeHotspot.label}
                </span>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-4">
                {activeHotspot.headline}
              </h3>

              <p className="text-sm leading-relaxed text-[#DCE6EF]/85 mb-6">
                {activeHotspot.summary}
              </p>

              <div className="space-y-3 border-t border-white/10 pt-5">
                <p className="font-mono text-[11px] text-[#8794A5]">
                  Key Review Factors
                </p>
                <ul className="space-y-2.5">
                  {activeHotspot.considerations.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-[#DCE6EF]"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#0197F6]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-6 space-y-4">
              <p className="text-xs leading-relaxed text-[#8794A5]">
                Verified crane models, load charts, and equipment specifications are confirmed
                individually based on your submitted project parameters.
              </p>
              <Link
                to="/request-quote"
                className="inline-flex w-full items-center justify-center gap-2 bg-[#D7263D] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#B51D31]"
              >
                <span>Discuss Your Equipment Requirements</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
