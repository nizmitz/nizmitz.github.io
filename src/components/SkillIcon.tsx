import React from 'react';
import { Boxes, Cloud, CloudLightning, Code, GitBranch, Layers, Lock, Ship, Terminal } from 'lucide-react';

// Named imports only: `import * as Icons` pulled every lucide icon (~1 MB) into the bundle.
// Add an icon here when data.ts starts using a new name.
const ICONS: Record<string, React.ElementType> = {
  Boxes,
  Cloud,
  CloudLightning,
  GitBranch,
  Layers,
  Lock,
  Ship,
  Terminal,
};

interface SkillIconProps {
  name: string;
  size?: number;
  className?: string;
}

export function SkillIcon({ name, size = 24, className = '' }: SkillIconProps) {
  const IconComponent = ICONS[name] ?? Code;
  return <IconComponent size={size} className={className} />;
}
