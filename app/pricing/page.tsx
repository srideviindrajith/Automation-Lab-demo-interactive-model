'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Check, Sparkles, ArrowRight, Zap, Building2, Rocket } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { SectionHeading } from '@/components/site/section-heading';
import { Reveal } from '@/components/site/reveal';
import { cn } from '@/lib/utils';

const TIERS = [
  {
    id: 'starter',
    name: 'Starter',
    icon: Zap,
    price: { monthly: 290, yearly: 232 },
    tagline: 'One automation, running live',
    features: [
      '1 automation module',
      'Up to 1,000 runs / month',
      'Email + WhatsApp channels',
      'Standard integrations (20+)',
      'Dashboard analytics',
      'Email support',
    ],
    cta: 'Start with Starter',
    highlighted: false,
  },
  {
    id: 'growth',
    name: 'Growth',
    icon: Building2,
    price: { monthly: 890, yearly: 712 },
    tagline: 'The full lab, multi-channel',
    features: [
      'All 4 automation modules',
      'Up to 25,000 runs / month',
      'WhatsApp, Email, Lead, Booking',
      'All integrations (200+)',
      'AI intent + lead scoring',
      'Custom workflow builder',
      'Priority support (4h SLA)',
      'Weekly performance review',
    ],
    cta: 'Choose Growth',
    highlighted: true,
  },
  {
    id: 'scale',
    name: 'Scale',
    icon: Rocket,
    price: { monthly: null, yearly: null },
    tagline: 'Dedicated automation engineering',
    features: [
      'Unlimited modules',
      'Unlimited runs',
      'Dedicated automation engineer',
      'Custom integrations & APIs',
      'On-prem / private cloud option',
      'SOC 2 + DPA',
      '24/7 support (1h SLA)',
      'Quarterly roadmap session',
    ],
    cta: 'Talk to sales',
    highlighted: false,
  },
];

const FAQ = [
  {
    q: 'What counts as a "run"?',
    a: 'A run is one full execution of a workflow — from trigger to result. A WhatsApp conversation that fires 3 actions counts as one run.',
  },
  {
    q: 'Can I switch modules later?',
    a: 'Yes. On Growth and Scale you can reconfigure modules anytime. On Starter you can swap your single module once per billing cycle.',
  },
  {
    q: 'How fast can we go live?',
    a: 'Most Starter deployments are live in 2–3 days. Growth typically takes a week. Scale depends on integration scope.',
  },
  {
    q: 'Do you offer a trial?',
    a: 'We offer a 14-day pilot on Growth where we ship one real workflow for your business. Book a demo to start.',
  },
];

export default function PricingPage() {
  const [yearly, setYearly] = useState(true);

  return (
    <div className="relative px-4 pb-24 pt-12 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-5xl pb-10 pt-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-ember-500/30 bg-ember-500/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-ember-400">
            <Sparkles className="h-3.5 w-3.5" />
            Pricing
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Pay for automation, <span className="ember-text">not seats.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Every plan includes the full PhoenixAI engine. You scale by runs and modules —
            not by how many humans sit at a dashboard.
          </p>

          {/* Billing toggle */}
          <div className="mt-8 inline-flex items-center gap-1 rounded-full border border-border/70 bg-background/40 p-1">
            <button
              onClick={() => setYearly(false)}
              className={cn(
                'rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                !yearly ? 'bg-ember-gradient text-black' : 'text-muted-foreground'
              )}
            >
              Monthly
            </button>
            <button
              onClick={() => setYearly(true)}
              className={cn(
                'rounded-full px-4 py-1.5 text-sm font-medium transition-colors',
                yearly ? 'bg-ember-gradient text-black' : 'text-muted-foreground'
              )}
            >
              Yearly
              <span className="ml-1.5 rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-bold text-emerald-300">
                -20%
              </span>
            </button>
          </div>
        </motion.div>
      </section>

      {/* Tiers */}
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 lg:grid-cols-3">
          {TIERS.map((tier, i) => (
            <Reveal key={tier.id} delay={i * 0.1}>
              <div
                className={cn(
                  'relative flex h-full flex-col rounded-2xl p-7 transition-all duration-300',
                  tier.highlighted
                    ? 'glass-strong ember-border glow-ember lg:-translate-y-3'
                    : 'glass hover:-translate-y-1'
                )}
              >
                {tier.highlighted && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-ember-gradient px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-black">
                    Most popular
                  </span>
                )}
                <div className="flex items-center gap-3">
                  <span
                    className={cn(
                      'flex h-11 w-11 items-center justify-center rounded-xl',
                      tier.highlighted ? 'bg-ember-gradient text-black' : 'bg-ember-500/15 text-ember-400'
                    )}
                  >
                    <TierIcon icon={tier.icon} />
                  </span>
                  <div>
                    <h3 className="font-display text-xl font-bold text-foreground">{tier.name}</h3>
                    <p className="text-xs text-muted-foreground">{tier.tagline}</p>
                  </div>
                </div>

                <div className="mt-6">
                  {tier.price.monthly !== null ? (
                    <div className="flex items-end gap-1">
                      <span className="font-display text-4xl font-extrabold text-foreground">
                        ${yearly ? tier.price.yearly : tier.price.monthly}
                      </span>
                      <span className="mb-1 text-sm text-muted-foreground">/mo</span>
                      {yearly && (
                        <span className="mb-1 ml-1 text-xs text-emerald-400">billed yearly</span>
                      )}
                    </div>
                  ) : (
                    <div className="font-display text-4xl font-extrabold text-foreground">Custom</div>
                  )}
                </div>

                <Button
                  asChild
                  className={cn(
                    'mt-6',
                    tier.highlighted
                      ? 'bg-ember-gradient text-black hover:opacity-90'
                      : 'border border-border/80 bg-background/40 text-foreground hover:bg-muted/50'
                  )}
                  variant={tier.highlighted ? 'default' : 'outline'}
                >
                  <Link href="/contact">{tier.cta} <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>

                <ul className="mt-7 space-y-3 border-t border-border/60 pt-6">
                  {tier.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-ember-500/15">
                        <Check className="h-3 w-3 text-ember-400" strokeWidth={3} />
                      </span>
                      <span className="text-muted-foreground">{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <section className="mx-auto mt-24 max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="mt-10 space-y-3">
          {FAQ.map((item, i) => (
            <Reveal key={item.q} delay={i * 0.06}>
              <div className="glass rounded-xl p-5">
                <h4 className="font-display text-base font-semibold text-foreground">{item.q}</h4>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}

function TierIcon({ icon: Icon }: { icon: React.ComponentType<{ className?: string }> }) {
  return <Icon className="h-5 w-5" />;
}
