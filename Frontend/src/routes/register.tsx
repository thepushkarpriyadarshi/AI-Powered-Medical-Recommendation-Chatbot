import { createFileRoute, Link } from "@tanstack/react-router";
import { Activity } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { useState } from "react";

export const Route = createFileRoute("/register")({
  head: () => ({ meta: [{ title: "Create account — MediAssist AI" }, { name: "description", content: "Create your MediAssist AI account." }] }),
  component: RegisterPage,
});

function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [err, setErr] = useState("");

  async function onSubmit(e: React.FormEvent) {
  e.preventDefault();

  if (name.trim().length < 2) return setErr("Enter your full name.");
  if (!email.includes("@")) return setErr("Enter a valid email.");
  if (pwd.length < 6) return setErr("Password must be at least 6 characters.");

  try {
    setErr("");

    const response = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password: pwd,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setErr(data.message || "Registration failed");
      return;
    }

    alert("Account created successfully. Please login.");
    window.location.href = "/login";
  } catch (error) {
    setErr("Backend server is not running.");
  }
}

  return (
    <div className="min-h-screen grid md:grid-cols-2 bg-background">
      <div className="flex items-center justify-center p-6 md:p-10 order-2 md:order-1">
        <Card className="w-full max-w-md p-8 border-border">
          <h1 className="text-2xl font-semibold">Create your account</h1>
          <p className="text-sm text-muted-foreground mt-1">Start chatting in seconds.</p>
          <form className="mt-6 space-y-4" onSubmit={onSubmit}>
            <div className="space-y-2"><Label>Full name</Label><Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Jane Doe" /></div>
            <div className="space-y-2"><Label>Email</Label><Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" /></div>
            <div className="space-y-2"><Label>Password</Label><Input type="password" value={pwd} onChange={(e) => setPwd(e.target.value)} placeholder="At least 6 characters" /></div>
            {err && <p className="text-sm text-destructive">{err}</p>}
            <Button type="submit" className="w-full bg-[image:var(--gradient-hero)] shadow-[var(--shadow-soft)]">Create account</Button>
          </form>
          <p className="text-sm text-muted-foreground mt-6 text-center">
            Already have an account? <Link to="/login" className="text-primary font-medium">Sign in</Link>
          </p>
          <p className="text-xs text-muted-foreground mt-4 text-center">Your account will be saved securely.</p>
        </Card>
      </div>
      <div className="hidden md:block relative bg-[image:var(--gradient-hero)] order-1 md:order-2">
        <div className="absolute inset-0 p-12 text-primary-foreground flex flex-col justify-between">
          <Link to="/" className="flex items-center gap-2 font-semibold"><Activity className="h-5 w-5" /> MediAssist AI</Link>
          <div>
            <h2 className="text-4xl font-semibold leading-tight">Health, simplified.</h2>
            <p className="mt-3 opacity-90 max-w-md">Join thousands using AI guidance for calm, clear health decisions.</p>
          </div>
          <p className="text-xs opacity-75">© MediAssist AI</p>
        </div>
      </div>
    </div>
  );
}