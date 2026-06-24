"use client";

import {
  Target,
  Users,
  Sparkles,
  HeartPulse,
  Pill,
  Building2,
  FlaskConical,
  MessageCircle,
  Crown,
  Presentation,
  Handshake,
  BookOpen,
  Clock,
  Trophy,
  BadgeCheck,
  Globe,
  MonitorSmartphone,
  Award,
  type LucideIcon,
} from "lucide-react";

export const iconMap: Record<string, LucideIcon> = {
  Target,
  Users,
  Sparkles,
  HeartPulse,
  Pill,
  Building2,
  FlaskConical,
  MessageCircle,
  Crown,
  Presentation,
  Handshake,
  BookOpen,
  Clock,
  Trophy,
  BadgeCheck,
  Globe,
  MonitorSmartphone,
  Award,
};

export function Icon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  const Cmp = iconMap[name] ?? Sparkles;
  return <Cmp className={className} />;
}
