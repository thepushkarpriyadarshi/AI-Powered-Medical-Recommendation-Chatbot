import { createFileRoute, Link } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Footer } from "@/components/site/Footer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { features, testimonials, faqs } from "@/lib/mock-data";
import { DynIcon } from "@/components/site/DynIcon";
import { CheckCircle2, ShieldCheck, Clock, Sparkles } from "lucide-react";
import hero from "@/assets/hero.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "MediAssist AI — Your AI Healthcare Assistant" },
      { name: "description", content: "Chat with MediAssist AI for symptom guidance, doctor recommendations, and daily health tips." },
      { property: "og:title", content: "MediAssist AI — Your AI Healthcare Assistant" },
      { property: "og:description", content: "AI-powered healthcare guidance, symptom triage, and personalized health tips." },
    ],
  }),
  component: Landing,
});

function Landing() {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Navbar />
      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden">
          <div className="absolute inset-0 bg-[image:var(--gradient-soft)] opacity-60 pointer-events-none" />
          <div className="container mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-12 items-center relative">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur px-3 py-1 text-xs text-muted-foreground">
                <Sparkles className="h-3.5 w-3.5 text-primary" /> Trusted AI guidance — not a replacement for doctors
              </span>
              <h1 className="mt-5 text-4xl md:text-6xl font-semibold tracking-tight leading-[1.05]">
                Your personal <span className="bg-[image:var(--gradient-hero)] bg-clip-text text-transparent">AI healthcare</span> companion.
              </h1>
              <p className="mt-5 text-lg text-muted-foreground max-w-xl">
                Describe symptoms, get instant suggestions, find the right doctor, and learn daily health habits — all in one calm, private place.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Button asChild size="lg" className="bg-[image:var(--gradient-hero)] shadow-[var(--shadow-soft)]">
                  <Link to="/register">Get Started Free</Link>
                </Button>
                <Button asChild size="lg" variant="outline">
                  <Link to="/login">Login</Link>
                </Button>
              </div>
              <div className="mt-8 flex flex-wrap gap-6 text-sm text-muted-foreground">
                <span className="inline-flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-primary" /> Secure UI Design</span>
                <span className="inline-flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> 24/7 guidance</span>
                <span className="inline-flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-primary" /> Doctor-reviewed content</span>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -inset-6 bg-[image:var(--gradient-hero)] opacity-20 blur-3xl rounded-[3rem]" />
              <img src={hero} alt="MediAssist AI illustration" className="relative rounded-3xl shadow-[var(--shadow-glass)] border border-border" />
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="container mx-auto px-4 py-20">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Everything you need for everyday health</h2>
            <p className="mt-3 text-muted-foreground">Six tools, one calm interface — designed with safety and clarity first.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((f) => (
              <Card key={f.title} className="p-6 hover:shadow-[var(--shadow-soft)] transition border-border bg-card/70 backdrop-blur">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent text-primary">
                  <DynIcon name={f.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-lg">{f.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
              </Card>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section id="benefits" className="bg-muted/40 py-20 border-y border-border">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Designed for clarity, built for trust.</h2>
              <p className="mt-4 text-muted-foreground">MediAssist AI translates complex symptoms into plain language and always reminds you when to see a professional.</p>
              <ul className="mt-6 space-y-3">
                {["Personalized symptom triage", "Evidence-based health tips", "Find specialists near you", "Save & revisit every chat"].map((b) => (
                  <li key={b} className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-primary" /><span>{b}</span></li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[["100%", "Responsive UI"], ["Doctor", "Only Suggestions"], ["MongoDB", "Doctor Data"], ["Grok AI", "n8n Ready"]].map(([n, l]) => (
                <Card key={l} className="p-6 text-center bg-card/80 backdrop-blur border-border">
                  <div className="text-3xl font-semibold bg-[image:var(--gradient-hero)] bg-clip-text text-transparent">{n}</div>
                  <div className="text-sm text-muted-foreground mt-1">{l}</div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="testimonials" className="container mx-auto px-4 py-20">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-center">Loved by patients & professionals</h2>
          <div className="mt-10 grid md:grid-cols-3 gap-5">
            {testimonials.map((t) => (
              <Card key={t.name} className="p-6 border-border">
                <p className="text-foreground/90">"{t.quote}"</p>
                <div className="mt-4 text-sm">
                  <div className="font-medium">{t.name}</div>
                  <div className="text-muted-foreground">{t.role}</div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="container mx-auto px-4 pb-24">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-center mb-8">Frequently asked questions</h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={i} value={`item-${i}`}>
                  <AccordionTrigger className="text-left">{f.q}</AccordionTrigger>
                  <AccordionContent>{f.a}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
