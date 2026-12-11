import { Button } from "@/components/ui/button";

export function CustomerSupportContent() {
  return (
    <div className="flex flex-col gap-4">
      <Button variant="secondary">Report a Problem</Button>
      <Button variant="secondary">Call Campus Emergency</Button>
      <Button>Request Help</Button>
    </div>
  );
}
