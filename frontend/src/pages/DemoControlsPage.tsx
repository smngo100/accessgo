import { useNavigate } from "react-router";
import {
  FieldDescription,
  FieldGroup,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field";
import { Button } from "@/components/ui/button";

export function DemoControlsPage() {
  const navigate = useNavigate();

  function handleShuttleArrives() {
    navigate("/requestedTrip");
  }

  function handleRampFailure() {
    navigate("/rampFailure");
  }

  return (
    <div className="screen min-h-dvh justify-center">
      <FieldGroup>
        <FieldSet>
          <FieldLegend>Demo Controls</FieldLegend>
          <FieldDescription>
            Simulates the shuttle system. Choose what happens on the trip.{" "}
          </FieldDescription>
        </FieldSet>
      </FieldGroup>
      <div className="btn-stack">
        <Button onClick={handleShuttleArrives}>
          {" "}
          Simulate shuttle arrives
        </Button>
        <Button onClick={handleRampFailure}> Simulate ramp failure</Button>
      </div>
    </div>
  );
}
