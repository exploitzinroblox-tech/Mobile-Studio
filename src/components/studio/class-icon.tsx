import {
  AppWindow,
  Backpack,
  Box,
  Camera,
  Circle,
  Cone,
  Cylinder,
  Database,
  HardDrive,
  Mountain,
  PersonStanding,
  ScrollText,
  Sun,
  Torus,
  Triangle,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { ShapeKind } from "@/lib/studio/scene-types";

const ICONS: Record<string, LucideIcon> = {
  Workspace: Box,
  Camera,
  Terrain: Mountain,
  Players: Users,
  Lighting: Sun,
  ReplicatedStorage: Database,
  ServerStorage: HardDrive,
  ServerScriptService: ScrollText,
  StarterGui: AppWindow,
  StarterPack: Backpack,
  StarterPlayer: PersonStanding,
  StarterPlayerScripts: ScrollText,
  StarterCharacterScripts: ScrollText,
  Part: Box,
  Sphere: Circle,
  Cylinder,
  Wedge: Triangle,
  Cone,
  Torus,
};

export function ClassIcon({
  serviceClass,
  className,
}: {
  serviceClass: string;
  className?: string;
}) {
  const Icon = ICONS[serviceClass] ?? Box;
  return (
    <Icon
      className={className ?? "size-4 shrink-0 text-muted"}
      aria-hidden="true"
    />
  );
}

export function ShapeIcon({
  shape,
  className,
}: {
  shape: ShapeKind;
  className?: string;
}) {
  const Icon = ICONS[shape] ?? Box;
  return (
    <Icon
      className={className ?? "size-4 shrink-0 text-muted"}
      aria-hidden="true"
    />
  );
}
