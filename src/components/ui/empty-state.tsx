import React from 'react';
import { MapPinOff } from 'lucide-react';
import { cn } from '../../utils/cn';

export interface EmptyStateProps {
  title?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No Features Found',
  description = 'Try adjusting your search criteria or layer toggles to discover geographic elements.',
  action,
  className,
}) => {
  return (
    <div className={cn('flex flex-col items-center justify-center p-8 text-center glass-card rounded-2xl max-w-md mx-auto', className)}>
      <div className="p-3 rounded-full bg-slate-800 text-slate-400 mb-4 border border-slate-700">
        <MapPinOff className="w-8 h-8" />
      </div>
      <h3 className="text-lg font-bold text-slate-100 mb-1">{title}</h3>
      <p className="text-xs text-slate-400 mb-6">{description}</p>
      {action}
    </div>
  );
};
