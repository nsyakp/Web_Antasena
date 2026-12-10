import {
  Cog, Wrench, Zap, Drill, Pipette, Waves, Factory, HardHat, Ruler, Compass, Layers,
  ShieldCheck, Truck, Construction, Flame, Droplets, Cable, Gauge, Hammer, Mountain,
  Network, Plug, Satellite, Settings2, Workflow, Fuel, Building2, Map, type LucideIcon,
} from "lucide-react";

export const ICONS: Record<string, LucideIcon> = {
  Cog, Wrench, Zap, Drill, Pipette, Waves, Factory, HardHat, Ruler, Compass, Layers,
  ShieldCheck, Truck, Construction, Flame, Droplets, Cable, Gauge, Hammer, Mountain,
  Network, Plug, Satellite, Settings2, Workflow, Fuel, Building2, Map,
};

export const ICON_NAMES = Object.keys(ICONS);

export function resolveIcon(name: string): LucideIcon {
  return ICONS[name] ?? Cog;
}
