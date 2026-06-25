import { ShieldAlert } from "lucide-react";
import { DISCLAIMER } from "@/lib/mock-data";

export function Disclaimer() {
  return (
    <div className="flex gap-3 rounded-xl border border-border bg-accent/40 p-4 text-sm text-accent-foreground">
      <ShieldAlert className="h-5 w-5 shrink-0 text-primary" />
      <p>{DISCLAIMER}</p>
    </div>
  );
}