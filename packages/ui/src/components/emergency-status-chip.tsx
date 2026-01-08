import * as React from 'react';
import { Badge } from './badge';
import { cn } from '../lib/utils';

export type EmergencyStatus =
  | 'pending'
  | 'assigned'
  | 'dispatched'
  | 'arrived'
  | 'in_transit'
  | 'completed'
  | 'cancelled';

interface EmergencyStatusChipProps {
  status: EmergencyStatus;
  className?: string;
}

const statusConfig: Record<EmergencyStatus, { label: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  pending: { label: 'Pending', variant: 'outline' },
  assigned: { label: 'Assigned', variant: 'secondary' },
  dispatched: { label: 'Dispatched', variant: 'default' },
  arrived: { label: 'Arrived', variant: 'default' },
  in_transit: { label: 'In Transit', variant: 'default' },
  completed: { label: 'Completed', variant: 'secondary' },
  cancelled: { label: 'Cancelled', variant: 'destructive' },
};

export function EmergencyStatusChip({ status, className }: EmergencyStatusChipProps) {
  const config = statusConfig[status];
  return (
    <Badge variant={config.variant} className={cn(className)}>
      {config.label}
    </Badge>
  );
}



