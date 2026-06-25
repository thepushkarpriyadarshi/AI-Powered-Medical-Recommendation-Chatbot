import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";

export const Route = createFileRoute("/dashboard/appointments")({
  head: () => ({
    meta: [
      {
        title: "Appointments — MediAssist AI",
      },
    ],
  }),
  component: AppointmentsPage,
});

type Appointment = {
  _id: string;
  doctorName: string;
  specialization: string;
  location: string;
  status: string;

  appointmentDate: string;
  appointmentTime: string;

  createdAt: string;
};

function AppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);

  async function cancelAppointment(id: string) {
  try {
    const response = await fetch(
      `http://localhost:5000/api/appointments/${id}/cancel`,
      {
        method: "PATCH",
      }
    );

    if (!response.ok) {
      throw new Error("Failed");
    }

    setAppointments((prev) =>
      prev.map((a) =>
        a._id === id
          ? { ...a, status: "Cancelled" }
          : a
      )
    );
  } catch (error) {
    alert("Failed to cancel appointment");
  }
}

  useEffect(() => {
    async function fetchAppointments() {
      try {
        const user = JSON.parse(localStorage.getItem("user") || "{}");

        const response = await fetch(
          `http://localhost:5000/api/appointments/${user.id}`
        );

        const data = await response.json();
        setAppointments(data);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    fetchAppointments();
  }, []);

  return (
    <div className="p-6 md:p-10 space-y-6">
      <div>
        <h1 className="text-3xl font-semibold">My Appointments</h1>
        <p className="text-muted-foreground mt-1">
          View your requested doctor appointments.
        </p>
      </div>

      {loading ? (
        <p className="text-muted-foreground">Loading appointments...</p>
      ) : appointments.length === 0 ? (
        <p className="text-muted-foreground">No appointments found.</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {appointments.map((a) => (
            <Card key={a._id} className="p-6 border-border">
              <h2 className="font-semibold">{a.doctorName}</h2>
              <p className="text-sm text-muted-foreground mt-1">
                {a.specialization}
              </p>
              <p className="text-sm mt-3">📍 {a.location}</p>
              <p className="text-sm mt-2">
  Status:
  <span
    className={`ml-2 px-2 py-1 rounded-full text-xs font-medium ${
      a.status === "Confirmed"
        ? "bg-green-100 text-green-700"
        : a.status === "Cancelled"
        ? "bg-red-100 text-red-700"
        : "bg-yellow-100 text-yellow-700"
    }`}
  >
    {a.status}
  </span>
</p>

              <p className="text-sm mt-2">
  Date: <span className="font-medium">{a.appointmentDate}</span>
</p>

<p className="text-sm mt-2">
  Time: <span className="font-medium">{a.appointmentTime}</span>
</p>

              <p className="text-xs text-muted-foreground mt-3">
                Requested on {new Date(a.createdAt).toLocaleDateString()}
              </p>
              {a.status === "Pending" && (
  <button
    onClick={() => cancelAppointment(a._id)}
    className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg text-sm"
  >
    Cancel Appointment
  </button>
)}
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}