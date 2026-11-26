import { Suspense } from "react";
import {
  PlayWorkspace,
  PlayWorkspaceSkeleton,
} from "@/components/hud/PlayWorkspace";

export default function PlayModulePage() {
  return (
    <Suspense fallback={<PlayWorkspaceSkeleton />}>
      <PlayWorkspace />
    </Suspense>
  );
}
