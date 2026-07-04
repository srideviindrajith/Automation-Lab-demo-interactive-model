import Link from 'next/link';
import { Flame, Github, Twitter, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-border/60 bg-background/40">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-ember-gradient">
                <Flame className="h-5 w-5 text-black" strokeWidth={2.5} />
              </span>
              <span className="font-display text-base font-bold text-foreground">PhoenixAI</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              We design and deploy production-grade automation systems for businesses.
              Trigger → Action → Result — running while you sleep.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {[Twitter, Github, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex h-9 w-9 items-center justify-center rounded-lg border border-border/60 text-muted-foreground transition-colors hover:border-ember-500/40 hover:text-ember-400"
                  aria-label="social link"
                >
                  <Icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Platform</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li><Link href="/automation" className="hover:text-ember-400">Automation</Link></li>
              <li><Link href="/workflows" className="hover:text-ember-400">Workflows</Link></li>
              <li><Link href="/pricing" className="hover:text-ember-400">Pricing</Link></li>
              <li><Link href="/contact" className="hover:text-ember-400">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground">Modules</h4>
            <ul className="mt-4 space-y-2.5 text-sm text-muted-foreground">
              <li>WhatsApp Automation</li>
              <li>Email Automation</li>
              <li>Lead Workflow</li>
              <li>Appointment Booking</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© {new Date().getFullYear()} PhoenixAI Automation Lab. All systems operational.</p>
          <p className="flex items-center gap-2">
            <span className="inline-flex h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
            99.98% uptime
          </p>
        </div>
      </div>
    </footer>
  );
}
