import React from 'react';
import {
  Globe,
  ShoppingBag,
  UtensilsCrossed,
  Stethoscope,
  Layers,
  Cpu,
  Sparkles,
  Wrench,
  Search,
  Workflow,
  Zap,
  Cloud,
  BarChart3,
  Smartphone,
  ShieldCheck,
} from 'lucide-react';

interface ServiceIconProps {
  name: string;
  size?: number;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({ name, size = 22 }) => {
  switch (name) {
    case 'globe':
      return <Globe size={size} aria-hidden="true" />;
    case 'shopping-bag':
      return <ShoppingBag size={size} aria-hidden="true" />;
    case 'utensils':
      return <UtensilsCrossed size={size} aria-hidden="true" />;
    case 'stethoscope':
      return <Stethoscope size={size} aria-hidden="true" />;
    case 'layers':
      return <Layers size={size} aria-hidden="true" />;
    case 'cpu':
      return <Cpu size={size} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles size={size} aria-hidden="true" />;
    case 'wrench':
      return <Wrench size={size} aria-hidden="true" />;
    case 'search':
      return <Search size={size} aria-hidden="true" />;
    case 'workflow':
      return <Workflow size={size} aria-hidden="true" />;
    case 'zap':
      return <Zap size={size} aria-hidden="true" />;
    case 'cloud':
      return <Cloud size={size} aria-hidden="true" />;
    case 'bar-chart':
      return <BarChart3 size={size} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone size={size} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck size={size} aria-hidden="true" />;
    default:
      return <Layers size={size} aria-hidden="true" />;
  }
};
