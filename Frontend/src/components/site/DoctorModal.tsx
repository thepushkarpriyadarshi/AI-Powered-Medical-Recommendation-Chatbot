import { useState } from "react";

type Doctor = {
  _id?: string;
  name: string;
  specialization: string;
  experience: number;
  rating: number;
  location: string;
  availability: boolean;
};

type Props = {
  doctor: Doctor | null;
  open: boolean;
  onClose: () => void;
};

export default function DoctorModal({ doctor, open, onClose }: Props) {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  if (!open || !doctor) return null;

  async function requestAppointment() {
    try {
      setLoading(true);
      setMsg("");

      const user = JSON.parse(localStorage.getItem("user") || "{}");

      const response = await fetch("http://localhost:5000/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user.id,
          doctorId: doctor?._id,
          doctorName: doctor?.name,
          specialization: doctor?.specialization,
          location: doctor?.location,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setMsg(data.message || "Appointment request failed");
        return;
      }

      setMsg("Appointment request sent successfully ✅");
    } catch (error) {
      setMsg("Backend server is not running.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-[100]">
      <div className="bg-background rounded-2xl border border-border shadow-2xl w-[90%] max-w-md p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Doctor Details</h2>
          <button onClick={onClose} className="text-muted-foreground hover:text-foreground">
            ✕
          </button>
        </div>

        <div className="mt-6 space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Doctor Name</p>
            <p className="font-medium">{doctor.name}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Specialization</p>
            <p>{doctor.specialization}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Experience</p>
            <p>{doctor.experience} Years</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Rating</p>
            <p>⭐ {doctor.rating}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Location</p>
            <p>{doctor.location}</p>
          </div>

          <div>
            <p className="text-sm text-muted-foreground">Availability</p>
            <p>{doctor.availability ? "Available Today" : "Available Tomorrow"}</p>
          </div>
        </div>

        {msg && <p className="mt-4 text-sm text-primary">{msg}</p>}

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            onClick={onClose}
            className="w-full border border-border py-2 rounded-lg"
          >
            Close
          </button>

          <button
            onClick={requestAppointment}
            disabled={loading}
            className="w-full bg-primary text-primary-foreground py-2 rounded-lg disabled:opacity-60"
          >
            {loading ? "Sending..." : "Request Appointment"}
          </button>
        </div>
      </div>
    </div>
  );
}