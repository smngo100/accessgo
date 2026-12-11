import { useState } from "react";
import { Person, CircleQuestionMark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LocationSelector } from "@/components/LocationSelector";
import { MapMarkers } from "@/components/MapMarkers";
import { MapRoutes } from "@/components/MapRoutes";
import { ShuttleInfoCard } from "@/components/ShuttleInfoCard";
import { BottomSheet } from "@/components/BottomSheet";
import { AccessibilityContent } from "@/components/AccessibilityContent";
import { CustomerSupportContent } from "@/components/CustomerSupportContent";

export function TripPage({ rampFailure = false }: { rampFailure?: boolean }) {
  const [hasBoarded, setHasBoarded] = useState(false);
  const [sheet, setSheet] = useState<"accessibility" | "help" | null>(null);

  return (
    <div className="flex flex-col h-dvh w-full overflow-hidden">
      <div className="bg-background p-4">
        <LocationSelector defaultFrom="SRWC" defaultTo="McIntosh Building" />
      </div>

      <div className="relative min-h-0 flex-1">
        {hasBoarded ? <MapRoutes /> : <MapMarkers />}
        <div className="absolute inset-x-4 top-4 z-10">
          <ShuttleInfoCard
            rampFailure={rampFailure}
            onBoard={() => setHasBoarded(true)}
          />
        </div>
      </div>

      <div className="absolute bottom-6 right-4 z-10 flex flex-col gap-3">
        <Button
          variant="secondary"
          size="icon"
          className="size-14 rounded-full shadow-lg"
          aria-label="Accessibility settings"
          onClick={() => setSheet("accessibility")}
        >
          <Person className="size-6" />
        </Button>
        <Button
          variant="secondary"
          size="icon"
          className="size-14 rounded-full shadow-lg"
          aria-label="Help"
          onClick={() => setSheet("help")}
        >
          <CircleQuestionMark className="size-6" />
        </Button>
      </div>

      <BottomSheet
        open={sheet === "accessibility"}
        onOpenChange={(open) => !open && setSheet(null)}
        heading="Accessibility"
        description="Adjust accessibility settings for a better experience"
        content={<AccessibilityContent />}
      />
      <BottomSheet
        open={sheet === "help"}
        onOpenChange={(open) => !open && setSheet(null)}
        heading="Contact Support "
        description="Get help for any questions or issues"
        content={<CustomerSupportContent />}
      />
    </div>
  );
}
