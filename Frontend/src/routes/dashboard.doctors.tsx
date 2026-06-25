import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Star, MapPin } from "lucide-react";
import DoctorModal from "@/components/site/DoctorModal";


export const Route = createFileRoute("/dashboard/doctors")({
  head: () => ({ meta: [{ title: "Doctors — MediAssist AI" }] }),
  component: DoctorsPage,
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

function DoctorsPage() {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [q, setQ] = useState("");
  const [spec, setSpec] = useState("all");
  const [loading, setLoading] = useState(true);

  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  const [openModal, setOpenModal] = useState(false);

  useEffect(() => {
    async function fetchDoctors() {
      try {
        const response = await fetch("http://localhost:5000/api/doctors");
        const data = await response.json();
        setDoctors(data);
      } catch (error) {
        console.error("Error fetching doctors:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchDoctors();
  }, []);

  const specs = ["all", ...Array.from(new Set(doctors.map((d) => d.specialization)))];

  const filtered = doctors.filter((d) =>
    (spec === "all" || d.specialization === spec) &&
    (d.name.toLowerCase().includes(q.toLowerCase()) ||
      d.specialization.toLowerCase().includes(q.toLowerCase()))
  );

  return (
    <div className="p-6 md:p-10 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">Find a doctor</h1>
        <p className="text-muted-foreground mt-1">
          Browse doctors directly from MongoDB database.
        </p>
      </div>

      <Card className="p-4 border-border flex flex-col md:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by name or specialization"
            className="pl-9"
          />
        </div>

        <Select value={spec} onValueChange={setSpec}>
          <SelectTrigger className="md:w-56">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {specs.map((s) => (
              <SelectItem key={s} value={s}>
                {s === "all" ? "All specializations" : s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </Card>

      {loading ? (
        <p className="text-muted-foreground">Loading doctors...</p>
      ) : filtered.length === 0 ? (
        <p className="text-muted-foreground">No doctors found.</p>
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((d) => (
            <Card
              key={d._id || d.name}
              className="p-6 border-border hover:shadow-[var(--shadow-soft)] transition"
            >
              <div className="flex items-start gap-4">
                <div className="h-14 w-14 rounded-full bg-[image:var(--gradient-hero)] text-primary-foreground inline-flex items-center justify-center font-semibold">
                  {d.name
                    .split(" ")
                    .map((n) => n[0])
                    .slice(0, 2)
                    .join("")}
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

              <div className="mt-4 flex items-center justify-between">
                <span
                  className={`text-xs px-2 py-1 rounded-full ${
                    d.availability
                      ? "bg-accent text-primary"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {d.availability ? "Available today" : "Next: Tomorrow"}
                </span>

                <Button
               size="sm"
                  className="bg-[image:var(--gradient-hero)] shadow-[var(--shadow-soft)]"
                   onClick={() => {
                   setSelectedDoctor(d);
                  setOpenModal(true);
              }}
>
  View Doctor
</Button>
              </div>
            </Card>
          ))}
        </div>
            )}

      <DoctorModal
        doctor={selectedDoctor}
        open={openModal}
        onClose={() => setOpenModal(false)}
      />
    </div>
  );
}