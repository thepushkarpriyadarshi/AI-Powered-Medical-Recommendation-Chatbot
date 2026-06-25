import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Card } from "@/components/ui/card";
import { tips } from "@/lib/mock-data";
import { Apple, Dumbbell, Brain, Droplets, Moon } from "lucide-react";

export const Route = createFileRoute("/dashboard/tips")({
  head: () => ({ meta: [{ title: "Health Tips — MediAssist AI" }] }),
  component: TipsPage,
});

const iconMap: Record<string, any> = { Nutrition: Apple, Fitness: Dumbbell, "Mental Health": Brain, Hydration: Droplets, Sleep: Moon };

function TipsPage() {
  const [cat, setCat] = useState("All");
  const cats = ["All", "Nutrition", "Fitness", "Mental Health", "Hydration", "Sleep"];
  const list = cat === "All" ? tips : tips.filter((t) => t.category === cat);
  return (
    <div className="p-6 md:p-10 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Health tips</h1>
        <p className="text-muted-foreground mt-1">Small daily habits with outsized impact.</p>
      </div>

      <div className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <button key={c} onClick={() => setCat(c)} className={`text-sm px-3 py-1.5 rounded-full border transition ${cat === c ? "bg-[image:var(--gradient-hero)] text-primary-foreground border-transparent shadow-[var(--shadow-soft)]" : "border-border bg-card hover:bg-accent"}`}>{c}</button>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {list.map((t, i) => {
          const Icon = iconMap[t.category] ?? Apple;
          return (
            <Card key={i} className="p-6 border-border overflow-hidden relative">
              <div className="absolute -top-10 -right-10 h-32 w-32 rounded-full bg-[image:var(--gradient-soft)] opacity-70" />
              <span className="relative inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[image:var(--gradient-hero)] text-primary-foreground"><Icon className="h-5 w-5" /></span>
              <div className="relative mt-3 text-xs uppercase tracking-wider text-primary">{t.category}</div>
              <h3 className="relative font-semibold mt-1">{t.title}</h3>
              <p className="relative text-sm text-muted-foreground mt-2">{t.desc}</p>
            </Card>
          );
        })}
      </div>
    </div>
  );
}