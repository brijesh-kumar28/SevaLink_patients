'use client';

import * as React from 'react';
import { cn } from '../lib/utils';
import { Coordinates } from '@sevalink/map';

export interface MapContainerProps {
  center: Coordinates;
  zoom?: number;
  markers?: Array<{
    id: string;
    position: Coordinates;
    label?: string;
  }>;
  className?: string;
  height?: string;
}

/**
 * Map container component
 * Note: This is a placeholder. In production, integrate with Google Maps or Mapbox
 */
export function MapContainer({
  center,
  zoom = 15,
  markers = [],
  className,
  height = '400px',
}: MapContainerProps) {
  return (
    <div
      className={cn('w-full bg-muted rounded-lg flex items-center justify-center', className)}
      style={{ height }}
    >
      <div className="text-center text-muted-foreground">
        <p className="text-sm">Map View</p>
        <p className="text-xs mt-1">
          Center: {center.lat.toFixed(4)}, {center.lng.toFixed(4)}
        </p>
        {markers.length > 0 && (
          <p className="text-xs mt-1">{markers.length} marker(s)</p>
        )}
      </div>
    </div>
  );
}



