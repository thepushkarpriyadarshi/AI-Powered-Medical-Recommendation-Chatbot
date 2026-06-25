import { useState } from "react";
import { X, Send, Sparkles } from "lucide-react";
import botImage from "@/assets/bot.png";

type Doctor = {
  _id?: string;
  name: string;
  specialization: string;
  experience: number;
  rating: number;
  location: string;
  availability: boolean;
};

type ChatMessage = {
  role: "bot" | "user";
  text: string;
  doctors?: Doctor[];
};

export default function FloatingChatbot() {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const [bookedDoctors, setBookedDoctors] = useState<string[]>([]);
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "bot",
      text: "Hi 👋 I’m MediAssist AI. How can I help you today?",
    },
  ]);

  async function bookAppointment(doctor: Doctor) {
    if (!appointmentDate || !appointmentTime) {
      alert("Please select appointment date and time.");
      return;
    }

    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");

      const response = await fetch("http://localhost:5000/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: user.id,
          doctorId: doctor._id,
          doctorName: doctor.name,
          specialization: doctor.specialization,
          location: doctor.location,
          appointmentDate,
          appointmentTime,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Appointment request failed");
        return;
      }

      setBookedDoctors((prev) => [...prev, doctor._id || ""]);
      alert(`Appointment request sent for ${doctor.name}`);
    } catch (error) {
      alert("Backend server is not running.");
    }
  }

  async function handleSend() {
    const text = message.trim();
    if (!text) return;

    setMessages((prev) => [...prev, { role: "user", text }]);
    setMessage("");
    setLoading(true);

    try {
      const user = JSON.parse(localStorage.getItem("user") || "{}");

      const response = await fetch("http://localhost:5000/api/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          symptoms: text,
          userId: user.id,
        }),
      });

      const data = await response.json();

      if (data.type === "chat") {
        setMessages((prev) => [
          ...prev,
          {
            role: "bot",
            text: data.message || "Hello 👋 Please tell me your symptoms.",
          },
        ]);
        return;
      }

      const doctors = data.doctors || [];

      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text:
            doctors.length > 0
              ? `${data.message || "Based on your symptoms, I found a suitable specialist."}\n\nRecommended Specialist: ${data.specialization}\n\nYou can book an appointment from the doctors below.`
              : `Recommended Specialist: ${
                  data.specialization || "General Physician"
                }\n\nNo matching doctor found in database.`,
          doctors,
        },
      ]);
    } catch (error) {
      setMessages((prev) => [
        ...prev,
        {
          role: "bot",
          text: "Backend server is not running or recommendation failed.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {!open && (
        <button
          onClick={() => setOpen(true)}
         className="fixed bottom-24 lg:bottom-5 right-5 z-50 group flex items-center gap-3 rounded-full bg-white px-3 py-2 shadow-2xl border border-blue-100 hover:scale-105 transition-all duration-300"
        >
          <div className="relative">
            <span className="absolute inset-0 rounded-full bg-blue-400 blur-lg opacity-40 animate-pulse" />
            <img
              src={botImage}
              alt="MediAssist Bot"
              className="relative h-14 w-14 rounded-full object-cover"
            />
          </div>

          <div className="hidden sm:block text-left pr-2">
            <p className="text-sm font-semibold text-gray-900">
              How can I help you?
            </p>
            <p className="text-xs text-blue-600 flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              Online AI Assistant
            </p>
          </div>
        </button>
      )}

      {open && (
        <div className="fixed bottom-5 right-5 w-[360px] h-[520px] bg-white rounded-3xl shadow-2xl border border-blue-100 z-50 flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-300">
          <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-cyan-500 to-blue-700 p-4 text-white">
            <div className="absolute -top-10 -right-10 h-28 w-28 rounded-full bg-white/20 blur-2xl" />
            <div className="absolute -bottom-10 -left-10 h-28 w-28 rounded-full bg-white/10 blur-2xl" />

            <div className="relative flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <img
                    src={botImage}
                    alt="MediAssist Bot"
                    className="h-12 w-12 rounded-full bg-white object-cover shadow-lg"
                  />
                  <span className="absolute bottom-0 right-0 h-3 w-3 rounded-full bg-green-400 border-2 border-white" />
                </div>

                <div>
                  <h2 className="font-semibold leading-tight">
                    MediAssist AI
                  </h2>
                  <p className="text-xs opacity-90">
                    Your Personal Health Companion
                  </p>
                </div>
              </div>

              <button
                onClick={() => setOpen(false)}
                className="h-8 w-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          <div className="bg-blue-50 px-4 py-2 text-xs text-blue-700 flex items-center gap-2">
            <Sparkles className="h-3.5 w-3.5" />
            How can I help you? Tell me your symptoms or ask anything.
          </div>

          <div className="flex-1 p-4 overflow-auto space-y-3 bg-gradient-to-b from-white to-blue-50/40">
            {messages.map((m, i) => (
              <div key={i}>
                <div
                  className={`whitespace-pre-line text-sm p-3 rounded-2xl max-w-[86%] shadow-sm ${
                    m.role === "user"
                      ? "ml-auto bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-br-sm"
                      : "bg-white text-gray-900 border border-blue-100 rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>

                {m.doctors && m.doctors.length > 0 && (
                  <div className="mt-3 space-y-3">
                    {m.doctors.slice(0, 3).map((doctor) => (
                      <div
                        key={doctor._id || doctor.name}
                        className="bg-white border border-blue-100 rounded-2xl p-3 text-sm shadow-md hover:shadow-lg transition"
                      >
                        <p className="font-semibold text-gray-900">
                          {doctor.name}
                        </p>
                        <p className="text-gray-600">
                          {doctor.specialization} • {doctor.experience} yrs
                        </p>
                        <p className="text-gray-600">
                          ⭐ {doctor.rating} • 📍 {doctor.location}
                        </p>

                        <div className="grid grid-cols-2 gap-2">
                          <input
                            type="date"
                            value={appointmentDate}
                            onChange={(e) => setAppointmentDate(e.target.value)}
                            className="mt-3 w-full border border-blue-100 rounded-lg px-2 py-2 text-xs outline-none focus:ring-2 focus:ring-blue-300"
                          />

                          <input
                            type="time"
                            value={appointmentTime}
                            onChange={(e) => setAppointmentTime(e.target.value)}
                            className="mt-3 w-full border border-blue-100 rounded-lg px-2 py-2 text-xs outline-none focus:ring-2 focus:ring-blue-300"
                          />
                        </div>

                        <button
                          onClick={() => bookAppointment(doctor)}
                          disabled={bookedDoctors.includes(doctor._id || "")}
                          className={`mt-3 w-full py-2 rounded-xl text-xs text-white font-medium transition-all ${
                            bookedDoctors.includes(doctor._id || "")
                              ? "bg-green-600 cursor-not-allowed"
                              : "bg-gradient-to-r from-blue-600 to-cyan-500 hover:scale-[1.02]"
                          }`}
                        >
                          {bookedDoctors.includes(doctor._id || "")
                            ? "✓ Appointment Requested"
                            : "Confirm Appointment"}
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {loading && (
              <div className="bg-white border border-blue-100 text-gray-900 text-sm p-3 rounded-2xl rounded-bl-sm max-w-[85%] shadow-sm flex gap-1">
                <span className="h-2 w-2 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.2s]" />
                <span className="h-2 w-2 rounded-full bg-blue-500 animate-bounce [animation-delay:-0.1s]" />
                <span className="h-2 w-2 rounded-full bg-blue-500 animate-bounce" />
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-4 border-t border-blue-100 flex gap-2 bg-white"
          >
            <input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type in Hindi or English..."
              className="flex-1 border border-blue-100 rounded-xl px-3 py-2 bg-white text-sm outline-none focus:ring-2 focus:ring-blue-300"
            />

            <button
              type="submit"
              disabled={loading}
              className="bg-gradient-to-r from-blue-600 to-cyan-500 text-white px-4 rounded-xl disabled:opacity-60 hover:scale-105 transition"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}