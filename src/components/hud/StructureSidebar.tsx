"use client";

import { Check } from "lucide-react";
import { useMemo } from "react";
import { CATEGORY_ORDER, shortName } from "@/components/hud/anatomyMeta";
import { soundManager } from "@/lib/audio/soundManager";
import { useGameStore } from "@/stores/useGameStore";
import type { HotspotCategory, OrganHotspotDTO } from "@/types/anatomy";

interface StructureSidebarProps {
  hotspots: OrganHotspotDTO[];
  moduleSlug?: string;
}

export function StructureSidebar({
  hotspots,
  moduleSlug,
}: StructureSidebarProps) {
  const selectedMesh = useGameStore((s) => s.selectedMesh);
  const exploredMeshes = useGameStore((s) => s.exploredMeshes);
  const setSelectedMesh = useGameStore((s) => s.setSelectedMesh);
  const reproFilter = useGameStore((s) => s.reproFilter);

  const visibleHotspots = useMemo(() => {
    if (moduleSlug !== "reproduksi" || reproFilter === "ALL") return hotspots;
    const targetCategory =
      reproFilter === "MALE" ? "REPRO_MALE" : "REPRO_FEMALE";
    return hotspots.filter((h) => h.category === targetCategory);
  }, [hotspots, moduleSlug, reproFilter]);

  const groups = useMemo(() => {
    const map = new Map<HotspotCategory, OrganHotspotDTO[]>();
    for (const item of visibleHotspots) {
      const key = item.category ?? "CHAMBER";
      map.set(key, [...(map.get(key) ?? []), item]);
    }
    return CATEGORY_ORDER.filter(({ key }) => map.has(key)).map(
      ({ key, label }) => ({ key, label, items: map.get(key) ?? [] })
    );
  }, [visibleHotspots]);

  return (
    <aside
      aria-label="Daftar struktur anatomi"
      className="flex flex-col gap-1.5 border-line bg-cream p-5 max-lg:border-t lg:overflow-y-auto lg:border-r"
    >
      {groups.map((group, groupIdx) => (
        <div key={group.key} className="flex flex-col gap-1.5">
          <div
            className={`mb-1 text-xs font-bold uppercase tracking-[0.08em] text-muted ${
              groupIdx > 0 ? "mt-3.5" : ""
            }`}
          >
            {group.label}
          </div>
          {group.items.map((item) => {
            const active = item.meshName === selectedMesh;
            const explored = exploredMeshes.includes(item.meshName);

            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSelectedMesh(item.meshName);
                  soundManager.playSelect();
                }}
                className={`flex min-h-11 items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-left text-[15px] transition ${
                  active
                    ? "bg-crimson font-semibold text-white"
                    : "text-ink hover:bg-sand"
                }`}
              >
                <span>{shortName(item.nameId)}</span>
                {explored && !active && (
                  <Check
                    className="h-4 w-4 shrink-0 text-[#1E6B3A]"
                    aria-label="Sudah dipelajari"
                  />
                )}
              </button>
            );
          })}
        </div>
      ))}
    </aside>
  );
}
