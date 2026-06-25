import { useEffect, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  MessageSquareHeart,
  Stethoscope,
  UserRound,
  HeartPulse,
  ArrowRight,
} from "lucide-react";

export const Route = createFileRoute("/dashboard/")({
  head: () => ({ meta: [{ title: "Dashboard — MediAssist AI" }] }),
  component: DashboardHome,
});

type RecentChat = {
  _id: string;
  symptoms: string;
  specialization: string;
  createdAt: string;
};

function DashboardHome() {
  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const [statsData, setStatsData] = useState({
    totalChats: 0,
    lastSymptom: "N/A",
    lastSpecialization: "N/A",
    recentChats: [] as RecentChat[],
  });

  useEffect(() => {
    async function loadStats() {
      try {
        const response = await fetch(
          `http://localhost:5000/api/history/stats/${user.id}`
        );

        const data = await response.json();

        setStatsData({
          totalChats: data.totalChats || 0,
          lastSymptom: data.lastSymptom || "N/A",
          lastSpecialization: data.lastSpecialization || "N/A",
          recentChats: data.recentChats || [],
        });
      } catch (error) {
        console.log(error);
      }
    }

    if (user.id) {
      loadStats();
    }
  }, [user.id]);

  const stats = [
    {
      label: "Total chats",
      value: statsData.totalChats.toString(),
      icon: MessageSquareHeart,
    },
    {
      label: "Symptom checks",
      value: statsData.totalChats.toString(),
      icon: Stethoscope,
    },
    {
      label: "Last specialist",
      value: statsData.lastSpecialization,
      icon: UserRound,
    },
    {
      label: "Health tips",
      value: "8",
      icon: HeartPulse,
    },
  ];

  return (
    <div className="p-6 md:p-10 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold">
            Welcome, {user.name || "User"} 👋
          </h1>
          <p className="text-muted-foreground mt-1">
            Welcome to your doctor recommendation dashboard.
          </p>
        </div>

        <Button
          asChild
          className="bg-[image:var(--gradient-hero)] shadow-[var(--shadow-soft)]"
        >
          <Link to="/dashboard/Doctors">
           Find Specialists <ArrowRight className="ml-1 h-4 w-4" />
          </Link>
        </Button>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5 border-border">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-muted-foreground">{s.label}</div>
                <div className="text-2xl font-semibold mt-1 break-words">
                  {s.value}
                </div>
              </div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-primary">
                <s.icon className="h-5 w-5" />
              </span>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-5">
        <Card className="p-6 lg:col-span-2 border-border">
          <h2 className="font-semibold">Recent chats</h2>

          {statsData.recentChats.length === 0 ? (
            <p className="text-sm text-muted-foreground mt-3">
              No recent chats found.
            </p>
          ) : (
            <div className="mt-4 space-y-3">
              {statsData.recentChats.map((chat) => (
                <div
                  key={chat._id}
                  className="p-4 rounded-xl border border-border flex items-center justify-between gap-4"
                >
                  <div>
                    <div className="font-medium">{chat.symptoms}</div>
                    <div className="text-sm text-muted-foreground">
                      Recommended: {chat.specialization}
                    </div>
                  </div>

                  <div className="text-xs text-muted-foreground">
                    {new Date(chat.createdAt).toLocaleDateString()}
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        <Card className="p-6 border-border">
          <h2 className="font-semibold">Quick actions</h2>
          <div className="grid gap-3 mt-4">
            <Link
              to="/dashboard/symptoms"
              className="p-4 rounded-xl border border-border hover:border-primary/40"
            >
              Symptoms
            </Link>
            <Link
              to="/dashboard/doctors"
              className="p-4 rounded-xl border border-border hover:border-primary/40"
            >
              Doctors
            </Link>
            <Link
              to="/dashboard/tips"
              className="p-4 rounded-xl border border-border hover:border-primary/40"
            >
              Health Tips
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}