'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  MessageCircle,
  Mail,
  UserPlus,
  CalendarCheck,
  Zap,
  ShieldCheck,
  Gauge,
  Workflow,
  Sparkles,
  Play,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Reveal } from '@/components/site/reveal';
import { SectionHeading } from '@/components/site/section-heading';
import { AUTOMATION_MODULES } from '@/lib/automation-modules';

const STATS = [
  { value: '4.2M+', label: 'Automations executed' },
  { value: '99.98%', label: 'Platform uptime' },
  { value: '1.4s', label: 'Avg. response time' },
  { value: '120h', label: 'Saved per client / mo' },
];

const HOW_IT_WORKS = [
  {
    icon: Zap,
    title: 'Trigger',
    description: 'An event fires — a message, a form submit, a calendar pick, a webhook.',
  },
  {
    icon: Workflow,
    title: 'Action',
    description: 'PhoenixAI enriches, classifies, scores, and routes through your stack.',
  },
  {
    icon: Sparkles,
    title: 'Result',
    description: 'The outcome lands where it should — a reply, a CRM record, a booking.',
  },
];

const TRUST = [
  { icon: ShieldCheck, label: 'SOC 2 Type II' },
  { icon: Gauge, label: 'Sub-second latency' },
  { icon: Workflow, label: '200+ integrations' },
];

export default function Home() {
  return (
    <div className="relative">
      {/* Hero */}
      <section className="relative overflow-hidden px-4 pb-20 pt-16 sm:px-6 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-ember-500/30 bg-ember-500/5 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-ember-400"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-ember-500 animate-pulse-glow" />
            Real automation systems for business
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05 }}
            className="mt-6 font-display text-4xl font-extrabold leading-[1.05] tracking-tight text-foreground text-balance sm:text-6xl md:text-7xl"
          >
            Automation that runs
            <br />
            <span className="ember-text">while you sleep.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground text-balance"
          >
            PhoenixAI Automation Lab designs and ships production-grade systems for
            WhatsApp, Email, Lead, and Appointment workflows — built around a simple
            contract: <span className="text-foreground">Trigger → Action → Result.</span>
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Button asChild size="lg" className="bg-ember-gradient text-black hover:opacity-90">
              <Link href="/automation">
                <Play className="mr-2 h-4 w-4" /> Try a live automation
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-border/80 bg-background/40 backdrop-blur">
              <Link href="/pricing">
                View pricing <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3"
          >
            {TRUST.map((t) => {
              const TIcon = t.icon;
              return (
              <div key={t.label} className="flex items-center gap-2 text-sm text-muted-foreground">
                <TIcon className="h-4 w-4 text-ember-400" />
                {t.label}
              </div>
              );
            })}
          </motion.div>
        </div>

        {/* Floating workflow preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="mx-auto mt-16 max-w-4xl"
        >
          <HeroWorkflowPreview />
        </motion.div>
      </section>

      {/* Stats */}
      <section className="px-4 py-12 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {STATS.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.08}>
                <div className="glass rounded-2xl p-6 text-center">
                  <div className="font-display text-3xl font-bold ember-text sm:text-4xl">{s.value}</div>
                  <div className="mt-1.5 text-sm text-muted-foreground">{s.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Modules */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <SectionHeading
            eyebrow="Automation modules"
            title={<>Four systems. One lab.</>}
            description="Each module is a complete, production-ready automation system — not a demo. Configure inputs, generate the workflow, and watch it execute."
          />
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {AUTOMATION_MODULES.map((m, i) => {
              const MIcon = m.icon;
              return (
              <Reveal key={m.id} delay={i * 0.08}>
                <Link href={`/automation#${m.id}`} className="group block h-full">
                  <div className="glass ember-border h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:glow-ember">
                    <div className="flex items-start justify-between">
                      <span className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${m.accent} text-white shadow-lg`}>
                        <MIcon className="h-6 w-6" />
                      </span>
                      <ArrowRight className="h-5 w-5 text-muted-foreground transition-all group-hover:translate-x-1 group-hover:text-ember-400" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-foreground">{m.name}</h3>
                    <p className="mt-1 text-sm font-medium text-ember-400">{m.tagline}</p>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{m.description}</p>
                    <div className="mt-5 flex gap-2">
                      {m.metrics.map((metric) => (
                        <div key={metric.label} className="flex-1 rounded-lg border border-border/60 bg-background/40 px-2 py-2 text-center">
                          <div className="font-display text-sm font-bold text-foreground">{metric.value}</div>
                          <div className="text-[10px] leading-tight text-muted-foreground">{metric.label}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </Link>
              </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl">
          <SectionHeading
            eyebrow="How it works"
            title={<>Trigger → Action → Result</>}
            description="Every PhoenixAI automation follows the same predictable, observable contract. You always know what fired, what happened, and what came out."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {HOW_IT_WORKS.map((step, i) => {
              const SIcon = step.icon;
              return (
              <Reveal key={step.title} delay={i * 0.12}>
                <div className="relative">
                  <div className="glass rounded-2xl p-6">
                    <div className="flex items-center gap-3">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ember-500/15 text-ember-400 ring-1 ring-inset ring-ember-500/30">
                        <SIcon className="h-5 w-5" />
                      </span>
                      <span className="font-display text-3xl font-bold text-border">0{i + 1}</span>
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-foreground">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                  </div>
                  {i < HOW_IT_WORKS.length - 1 && (
                    <div className="absolute -right-3 top-1/2 hidden h-px w-6 bg-gradient-to-r from-ember-500/50 to-transparent md:block" />
                  )}
                </div>
              </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 py-20 sm:px-6 lg:px-8">
        <Reveal className="mx-auto max-w-4xl">
          <div className="glass-strong relative overflow-hidden rounded-3xl p-10 text-center glow-ember sm:p-16">
            <div className="absolute -top-20 left-1/2 h-60 w-60 -translate-x-1/2 rounded-full bg-ember-500/20 blur-[80px]" />
            <div className="relative">
              <h2 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Ready to put your business on autopilot?
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground">
                Book a 20-minute demo. We'll map one real workflow from your business and
                ship it live before the call ends.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button asChild size="lg" className="bg-ember-gradient text-black hover:opacity-90">
                  <Link href="/contact">Book a demo <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-border/80 bg-background/40">
                  <Link href="/workflows">Explore workflows</Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}

function HeroWorkflowPreview() {
  const nodes = [
    { icon: MessageCircle, label: 'WhatsApp message', sub: 'Trigger' },
    { icon: Mail, label: 'AI classifier', sub: 'Action' },
    { icon: UserPlus, label: 'CRM + Slack', sub: 'Action' },
    { icon: CalendarCheck, label: 'Booking confirmed', sub: 'Result' },
  ];
  return (
    <div className="glass-strong rounded-3xl p-6 glow-ember sm:p-8">
      <div className="mb-5 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-ember-500" />
          <span className="flex h-2 w-2 rounded-full bg-amber-500/60" />
          <span className="flex h-2 w-2 rounded-full bg-emerald-500/60" />
        </div>
        <span className="font-mono text-xs text-muted-foreground">phoenixai://workflow/whatsapp-lead</span>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {nodes.map((n, i) => {
          const NIcon = n.icon;
          return (
          <motion.div
            key={n.label}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 + i * 0.15, duration: 0.5 }}
            className="relative"
          >
            <div className="glass rounded-xl p-4 text-center">
              <span className="mx-auto flex h-10 w-10 items-center justify-center rounded-lg bg-ember-500/15 text-ember-400">
                <NIcon className="h-5 w-5" />
              </span>
              <div className="mt-2.5 text-xs font-semibold text-foreground">{n.label}</div>
              <div className="text-[10px] uppercase tracking-wider text-muted-foreground">{n.sub}</div>
            </div>
            {i < nodes.length - 1 && (
              <div className="absolute -right-2 top-1/2 hidden -translate-y-1/2 sm:block">
                <ArrowRight className="h-4 w-4 text-ember-500/50" />
              </div>
            )}
          </motion.div>
          );
        })}
      </div>
      <motion.div
        initial={{ width: '0%' }}
        animate={{ width: '100%' }}
        transition={{ delay: 0.6, duration: 2.4, ease: 'easeInOut' }}
        className="mt-5 h-1 overflow-hidden rounded-full bg-ember-gradient"
      />
    </div>
  );
}
