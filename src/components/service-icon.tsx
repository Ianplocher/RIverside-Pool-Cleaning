"use client";

import {
  Droplets,
  Settings,
  AlertTriangle,
  Wrench,
  Cog,
  FlaskConical,
  Filter,
  Calendar,
} from "lucide-react";

const iconMap = {
  droplets: Droplets,
  settings: Settings,
  "alert-triangle": AlertTriangle,
  wrench: Wrench,
  cog: Cog,
  "flask-conical": FlaskConical,
  filter: Filter,
  calendar: Calendar,
} as const;

type IconName = keyof typeof iconMap;

export function ServiceIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Icon = iconMap[name as IconName] || Droplets;
  return <Icon className={className} />;
}
