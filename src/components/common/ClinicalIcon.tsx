import React from 'react';
import {
  Activity,
  Crown,
  FlaskConical,
  HeartPulse,
  Layers,
  Scan,
  Scissors,
  ShieldCheck,
  Sliders,
  Smile,
  Stethoscope,
  Syringe,
} from 'lucide-react';

interface ClinicalIconProps {
  name: string;
  className?: string;
}

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Activity,
  Layers,
  Crown,
  HeartPulse,
  Scissors,
  Smile,
  Sliders,
  Scan,
  Syringe,
  ShieldCheck,
  FlaskConical,
  Stethoscope,
};

export const ClinicalIcon: React.FC<ClinicalIconProps> = ({ name, className = 'w-5 h-5' }) => {
  const IconComponent = ICON_MAP[name] ?? Stethoscope;
  return <IconComponent className={className} aria-hidden="true" />;
};
