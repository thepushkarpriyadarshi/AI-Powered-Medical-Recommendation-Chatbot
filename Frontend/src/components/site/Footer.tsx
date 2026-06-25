import { Activity } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-muted/40">
      <div className="container mx-auto px-4 py-12 grid gap-8 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-2 font-semibold">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[image:var(--gradient-hero)] text-primary-foreground">
              <Activity className="h-4 w-4" />
            </span>
            MediAssist AI
          </div>
          <p className="mt-3 text-sm text-muted-foreground">Compassionate AI guidance for everyday health.</p>
        </div>
        <div>
          <h4 className="font-medium mb-3">Product</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Chatbot</li><li>Symptom Check</li><li>Doctors</li><li>Health Tips</li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium mb-3">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>About</li><li>Careers</li><li>Press</li><li>Contact</li>
          </ul>
        </div>
        <div>
          <h4 className="font-medium mb-3">Legal</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li>Privacy</li><li>Terms</li><li>Medical Disclaimer</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} MediAssist AI. For informational use only.
      </div>
    </footer>
  );
}