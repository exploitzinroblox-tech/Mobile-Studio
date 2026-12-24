import {
  AppWindow,
  Backpack,
  Box,
  Camera,
  Database,
  HardDrive,
  Mountain,
  PersonStanding,
  ScrollText,
  Sun,
  Users,
  type LucideIcon,
} from "lucide-react";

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
};

export function ClassIcon({ serviceClass }: { serviceClass: string }) {
  const Icon = ICONS[serviceClass] ?? Box;
  return <Icon className="size-4 shrink-0 text-muted" aria-hidden="true" />;
}
