import * as Lucide from "lucide-react";
export function DynIcon({ name, className }: { name: string; className?: string }) {
  const Cmp = (Lucide as any)[name] ?? Lucide.Sparkles;
  return <Cmp className={className} />;
}