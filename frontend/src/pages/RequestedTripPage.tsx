import { LocationSelector } from "@/components/LocationSelector";

export function RequestedTripPage() {
  return (
    <div className="p-4">
      <LocationSelector defaultFrom="SRWC" defaultTo="McIntosh Building" />
    </div>
  );
}
