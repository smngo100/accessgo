import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { AlertPopup } from "@/components/AlertPopup";

export function ShuttleInfoCard({
  onBoard,
  rampFailure = false,
}: {
  onBoard: () => void;
  rampFailure?: boolean;
}) {
  const navigate = useNavigate();

  const [status, setStatus] = useState<
    "idle" | "confirmed" | "arrived" | "boarded" | "destination" | "completed"
  >("idle");
  const [open, setOpen] = useState(rampFailure);

  useEffect(() => {
    const next =
      status === "confirmed"
        ? "arrived"
        : status === "boarded"
          ? "destination"
          : null;
    if (!next) return;

    const timer = setTimeout(() => {
      setStatus(next);
      setOpen(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, [status]);

  function handleBackToDemoControls() {
    navigate("/");
  }

  return (
    <>
      <Card className="py-2">
        <CardContent>
          <Accordion defaultValue={["item-1"]}>
            <AccordionItem value="item-1">
              <AccordionTrigger className="flex items-center gap-2">
                <span className="text-xl">Shuttle 24</span>
                <span className="text-sm text-slate-400">ETA 7:35am</span>
              </AccordionTrigger>
              <AccordionContent>
                <div className="row">
                  <Checkbox checked={!rampFailure} disabled />
                  <p>{rampFailure ? "Ramp unavailable" : "Ramp available"}</p>
                </div>
                <div className="row">
                  <Checkbox checked={true} disabled />
                  <p>Wheelchair space</p>
                </div>
                <div className="row">
                  <Checkbox checked={true} disabled />
                  <p>Extra boarding time</p>
                </div>

                <div className="btn-stack pt-4">
                  {!rampFailure &&
                    (status === "idle" || status === "confirmed") && (
                      <>
                        <Button
                          variant="secondary"
                          onClick={() => setStatus("idle")}
                        >
                          Cancel Request
                        </Button>
                        <Button
                          disabled={status === "confirmed"}
                          onClick={() => {
                            setStatus("confirmed");
                            setOpen(true);
                          }}
                        >
                          Confirm Request
                        </Button>
                      </>
                    )}

                  {(status === "arrived" || status === "boarded") &&
                    !rampFailure && (
                      <Button
                        disabled={status === "boarded"}
                        onClick={() => {
                          setStatus("boarded");
                          onBoard();
                        }}
                      >
                        I have boarded
                      </Button>
                    )}

                  {rampFailure && (
                    <>
                      <Button variant="outline" onClick={() => navigate("/")}>
                        Cancel Ride
                      </Button>
                      <Button variant="outline">Report a Problem</Button>
                      <Button>Request Help</Button>
                    </>
                  )}

                  {status === "destination" && (
                    <Button onClick={() => setStatus("completed")}>
                      I have exited
                    </Button>
                  )}

                  {(rampFailure || status === "completed") && (
                    <div className="btn-stack">
                      {!rampFailure && (
                        <div className="text-center">Trip complete</div>
                      )}
                      <Button
                        variant="outline"
                        className="border-3 border-dashed"
                        onClick={handleBackToDemoControls}
                      >
                        Back to Demo Controls
                      </Button>
                    </div>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>

      <AlertPopup
        open={open}
        onOpenChange={setOpen}
        title={
          rampFailure
            ? "Do not board. The ramp did not deploy. Please choose another route above to request a ride."
            : status === "arrived"
              ? "Shuttle 24 has arrived"
              : status === "destination"
                ? "Destination reached"
                : "Request Confirmed"
        }
      />
    </>
  );
}
