import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

export function AccessibilityContent() {
  return (
    <div className="flex flex-col gap-4 ">
      <div className="flex items-center space-x-2 justify-between">
        <Label>Ramp Deployment</Label>
        <Switch id="ramp-deployment" defaultChecked />
      </div>
      <div className="flex items-center space-x-2 justify-between">
        <Label>Wheelchair Space</Label>
        <Switch id="wheelchair-space" defaultChecked />
      </div>
      <div className="flex items-center space-x-2 justify-between">
        <Label>Extra Boarding Time</Label>
        <Switch id="extra-time" defaultChecked />
      </div>
    </div>
  );
}
