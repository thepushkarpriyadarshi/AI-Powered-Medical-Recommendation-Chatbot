import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { UserRound, Star, MapPin } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Disclaimer } from "@/components/site/Disclaimer";

export const Route = createFileRoute("/dashboard/symptoms")({
  head: () => ({ meta: [{ title: "Symptom Checker — MediAssist AI" }] }),
  component: SymptomsPage,
});

type Doctor = {
  _id?: string;
  name: string;
  specialization: string;
  experience: number;
  rating: number;
  location: string;
  availability: boolean;
};

function SymptomsPage() {
  const [symptoms, setSymptoms] = useState("");
  const [severity, setSeverity] = useState("mild");
  const [duration, setDuration] = useState("");
  const [specialization, setSpecialization] = useState("");
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!symptoms.trim()) {
      setErr("Please describe your symptoms.");
      return;
    }

    try {
      setLoading(true);
      setErr("");
      setDoctors([]);
      setSpecialization("");

      const response = await fetch("http://localhost:5000/api/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          symptoms,
          severity,
          duration,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErr(data.message || "Something went wrong.");
        return;
      }

      setSpecialization(data.specialization);
      setDoctors(data.doctors || []);
    } catch (error) {
      setErr("Backend server is not running.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="p-6 md:p-10 space-y-8 max-w-6xl">
      <div>
        <h1 className="text-3xl font-semibold">Symptom checker</h1>
        <p className="text-muted-foreground mt-1">
          Tell us your symptoms — we will suggest suitable doctors, not medicines.
        </p>
      </div>

      <Card className="p-6 border-border">
        <form onSubmit={handleSubmit} className="grid md:grid-cols-2 gap-5">
          <div className="space-y-2 md:col-span-2">
            <Label>Describe your symptoms</Label>
            <Textarea
              value={symptoms}
              onChange={(e) => setSymptoms(e.target.value)}
              placeholder="e.g. fever, cough, headache since yesterday"
              rows={4}
            />
          </div>

          <div className="space-y-2">
            <Label>Severity</Label>
            <Select value={severity} onValueChange={setSeverity}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="mild">Mild</SelectItem>
                <SelectItem value="moderate">Moderate</SelectItem>
                <SelectItem value="severe">Severe</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label>Duration</Label>
            <Input
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              placeholder="e.g. 2 days"
            />
          </div>

          {err && (
            <p className="md:col-span-2 text-sm text-destructive">{err}</p>
          )}

          <div className="md:col-span-2">
            <Button
              type="submit"
              disabled={loading}
              className="bg-[image:var(--gradient-hero)] shadow-[var(--shadow-soft)]"
            >
              {loading ? "Finding doctors..." : "Suggest Doctor"}
            </Button>
          </div>
        </form>
      </Card>

      {specialization && (
        <Card className="p-6 border-border">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-primary">
              <UserRound className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-semibold">Recommended Specialization</h2>
              <p className="text-sm text-muted-foreground">
                Based on your symptoms, you should consult a{" "}
                <span className="text-primary font-medium">{specialization}</span>.
              </p>
            </div>
          </div>
        </Card>
      )}

      {doctors.length > 0 && (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {doctors.map((d) => (
            <Card key={d._id || d.name} className="p-6 border-border hover:shadow-[var(--shadow-soft)] transition">
              <div className="flex items-start gap-4">
                <div className="h-14 w-14 rounded-full bg-[image:var(--gradient-hero)] text-primary-foreground inline-flex items-center justify-center font-semibold">
                  {d.name.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                </div>

                <div className="min-w-0">
                  <div className="font-semibold truncate">{d.name}</div>
                  <div className="text-sm text-muted-foreground">
                    {d.specialization} · {d.experience} yrs
                  </div>
                  <div className="text-xs text-primary mt-1 inline-flex items-center gap-1">
                    <Star className="h-3 w-3 fill-current" /> {d.rating}
                  </div>
                </div>
              </div>

              <div className="mt-4 text-xs text-muted-foreground inline-flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {d.location}
              </div>

              <div className="mt-4">
                <span className={`text-xs px-2 py-1 rounded-full ${d.availability ? "bg-accent text-primary" : "bg-muted text-muted-foreground"}`}>
                  {d.availability ? "Available today" : "Next: Tomorrow"}
                </span>
              </div>
            </Card>
          ))}
        </div>
      )}

      {specialization && doctors.length === 0 && !loading && (
        <p className="text-sm text-muted-foreground">
          No doctors found for this specialization in MongoDB.
        </p>
      )}

      <Disclaimer />
    </div>
  );
}