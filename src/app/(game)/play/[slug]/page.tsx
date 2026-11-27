import { Suspense } from "react";
import {
  PlayWorkspace,
  PlayWorkspaceSkeleton,
} from "@/components/hud/PlayWorkspace";
import { ALL_MOCK_MODULES } from "@/lib/mock/modulesRegistry";

export function generateStaticParams() {
  return ALL_MOCK_MODULES.map((item) => ({
    slug: item.module.slug,
  }));
}

export default function PlayModulePage() {
  return (
    <Suspense fallback={<PlayWorkspaceSkeleton />}>
      <PlayWorkspace />
    </Suspense>
  );
}
