import { createFileRoute, Outlet } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { DashboardSidebar } from "@/components/site/DashboardSidebar";
import FloatingChatbot from "@/components/site/FloatingChatbot";

export const Route = createFileRoute("/dashboard")({
  component: DashboardLayout,
});

function DashboardLayout() {
  const [isAuth, setIsAuth] = useState<boolean | null>(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    setIsAuth(true);
  }, []);

  if (isAuth === null) {
    return <div className="p-6">Loading...</div>;
  }

  return (
    <div className="min-h-screen flex bg-background">
      <DashboardSidebar />
     <div className="flex-1 min-w-0 pb-20 md:pb-0">
  <Outlet />
</div>

<FloatingChatbot />
    </div>
  );
}