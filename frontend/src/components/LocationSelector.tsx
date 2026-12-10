import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const locations = [
  { label: "Lot G12", value: "lotG12" },
  { label: "SRWC", value: "srwc" },
  { label: "Engineering", value: "engineering" },
  { label: "East Turnaround", value: "eastTurnaround" },
  { label: "McIntosh Building", value: "mcintoshBuilding" },
];

export function LocationSelector({
  defaultFrom,
  defaultTo,
}: {
  defaultFrom: string;
  defaultTo: string;
}) {
  return (
    <div className="flex gap-2">
      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Label>From</Label>
        <Select items={locations} defaultValue={defaultFrom}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {locations.map((location) => (
                <SelectItem key={location.value} value={location.value}>
                  {location.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2">
        <Label>To</Label>
        <Select items={locations} defaultValue={defaultTo}>
          <SelectTrigger className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              {locations.map((location) => (
                <SelectItem key={location.value} value={location.value}>
                  {location.label}
                </SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
