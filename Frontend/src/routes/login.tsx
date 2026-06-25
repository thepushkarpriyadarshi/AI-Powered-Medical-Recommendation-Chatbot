import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useState } from "react";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Login — MediAssist AI" }, { name: "description", content: "Sign in to MediAssist AI." }] }),
  component: LoginPage,
});

function LoginPage() {
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState("");
  

  async function onSubmit(e: React.FormEvent) {
  e.preventDefault();

  if (!email.includes("@") || pwd.length < 6) {
    setErr("Enter a valid email and a password of 6+ characters.");
    return;
  }

  try {
    setErr("");

    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password: pwd,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setErr(data.message || "Login failed");
      return;
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));

    window.location.href = "/dashboard/";
  } catch (error) {
    setErr("Backend server is not running.");
  }
}

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-background">
      <div className="hidden md:block relative bg-[image:var(--gradient-hero)]">
        <div className="absolute inset-0 p-12 text-primary-foreground flex flex-col justify-between">
          <Link to="/" className="flex items-center gap-2 font-semibold">
            <Activity className="h-5 w-5" /> MediAssist AI
          </Link>
          <div>
            <h2 className="text-4xl font-semibold leading-tight">Welcome back.</h2>
            <p className="mt-3 opacity-90 max-w-md">Continue your conversations and pick up where you left off.</p>
          </div>
          <p className="text-xs opacity-75">© MediAssist AI</p>
        </div>
      </div>
      <div className="flex items-center justify-center p-6 md:p-10">
        <Card className="w-full max-w-md p-8 border-border">
          <h1 className="text-2xl font-semibold">Sign in</h1>
          <p className="text-sm text-muted-foreground mt-1">Use your MediAssist account.</p>
          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <div className="space-y-2"><Label>Email</Label><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></div>
            <div className="space-y-2"><Label>Password</Label><Input type="password" value={pwd} onChange={(e) => setPwd(e.target.value)} placeholder="••••••••" /></div>
            {err && <p className="text-sm text-destructive">{err}</p>}
            <Button type="submit" className="w-full bg-[image:var(--gradient-hero)] shadow-[var(--shadow-soft)]">Sign in</Button>
          </form>
          <p className="text-sm text-muted-foreground mt-6 text-center">
            New here? <Link to="/register" className="text-primary font-medium">Create an account</Link>
          </p>
          <p className="text-xs text-muted-foreground mt-4 text-center">Authentication will be connected later.</p>
        </Card>
      </div>
    </div>
  );
}