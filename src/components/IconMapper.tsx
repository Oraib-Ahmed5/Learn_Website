import React from 'react';
import {
  Cpu,
  ShieldCheck,
  Palette,
  Globe,
  Smartphone,
  Gamepad2,
  Network,
  Database,
  Code2,
  Sparkles,
  type LucideProps,
} from 'lucide-react';

const iconMap: Record<string, React.ComponentType<LucideProps>> = {
  Cpu,
  ShieldCheck,
  Palette,
  Globe,
  Smartphone,
  Gamepad2,
  Network,
  Database,
  Code2,
  Sparkles,
};

export const IconMapper: React.FC<{ name: string; className?: string; style?: React.CSSProperties }> = ({
  name,
  className = 'w-6 h-6',
  style,
}) => {
  const Icon = iconMap[name] || Code2;
  return <Icon className={className} style={style} />;
};
