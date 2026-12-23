import React from 'react';
import { ShieldCheck, AlertCircle, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { normalizeRiskLevel } from '../utils/format';

interface RiskLevelBadgeProps {
  level: string;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const RiskLevelBadge: React.FC<RiskLevelBadgeProps> = ({
  level,
  size = 'md',
  showLabel = true,
}) => {
  const normalized = normalizeRiskLevel(level);

  let colorClasses = '';
  let IconComponent = CheckCircle2;
  let labelText = 'LOW';

  if (normalized === 'HIGH') {
    colorClasses = 'bg-rose-600 text-white border-rose-700 shadow-rose-200/50';
    IconComponent = AlertTriangle;
    labelText = 'HIGH';
  } else if (normalized === 'MODERATE') {
    colorClasses = 'bg-amber-500 text-white border-amber-600 shadow-amber-200/50';
    IconComponent = AlertCircle;
    labelText = 'MEDIUM';
  } else {
    colorClasses = 'bg-emerald-600 text-white border-emerald-700 shadow-emerald-200/50';
    IconComponent = ShieldCheck;
    labelText = 'LOW';
  }

  const sizeClasses =
    size === 'sm'
      ? 'px-2 py-0.5 text-[10px] gap-1 rounded-lg'
      : size === 'lg'
      ? 'px-4 py-2 text-sm gap-2 rounded-2xl'
      : 'px-3 py-1 text-xs gap-1.5 rounded-xl';

  const iconSizes =
    size === 'sm' ? 'w-3 h-3' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4';

  return (
    <span
      className={`inline-flex items-center font-extrabold uppercase tracking-wider border shadow-xs transition-all ${colorClasses} ${sizeClasses}`}
    >
      <IconComponent className={`${iconSizes} shrink-0`} />
      {showLabel && <span>{labelText} RISK</span>}
    </span>
  );
};
