import { useState } from "react";
import { LocationSelector } from "@/components/LocationSelector";
import { MapMarkers } from "@/components/MapMarkers";
import { MapRoutes } from "@/components/MapRoutes";
import { ShuttleInfoCard } from "@/components/ShuttleInfoCard";

export function RequestedTripPage() {
  const [hasBoarded, setHasBoarded] = useState(false);

  return (
    <div className="flex flex-col h-dvh w-full overflow-hidden">
      <div className="bg-background p-4">
        <LocationSelector defaultFrom="SRWC" defaultTo="McIntosh Building" />
      </div>

      <div className="relative min-h-0 flex-1">
        {hasBoarded ? <MapRoutes /> : <MapMarkers />}
        <div className="absolute inset-x-4 top-4 z-10">
          <ShuttleInfoCard onBoard={() => setHasBoarded(true)} />
        </div>
      </div>
    </div>
  );
}
