'use client';

import { motion } from 'framer-motion';
import { WORKFLOWS } from '@/lib/workflows';
import { WorkflowCard } from '@/components/site/workflow-card';
import { SectionHeading } from '@/components/site/section-heading';
import { Reveal } from '@/components/site/reveal';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowRight, Workflow } from 'lucide-react';

const CATEGORIES = ['All', 'WhatsApp Automation', 'Email Automation', 'Lead Workflow', 'Appointment Automation'];

export default function WorkflowsPage() {
  return (
    <div className="relative px-4 pb-24 pt-12 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-5xl pb-10 pt-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-ember-500/30 bg-ember-500/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-ember-400">
            <Workflow className="h-3.5 w-3.5" />
            Workflow library
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Real workflows, <span className="ember-text">ready to deploy.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            A library of production automation flows we run for clients. Tap play on any
            card to watch the data move from Trigger to Result.
          </p>
        </motion.div>
      </section>

      {/* Category chips (visual) */}
      <div className="mx-auto mb-10 flex max-w-4xl flex-wrap items-center justify-center gap-2">
        {CATEGORIES.map((c, i) => (
          <span
            key={c}
            className={
              i === 0
                ? 'rounded-full bg-ember-gradient px-4 py-1.5 text-xs font-semibold text-black'
                : 'rounded-full border border-border/70 bg-background/40 px-4 py-1.5 text-xs font-medium text-muted-foreground'
            }
          >
            {c}
          </span>
        ))}
      </div>

      {/* Workflow grid */}
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-5 md:grid-cols-2">
          {WORKFLOWS.map((wf, i) => (
            <WorkflowCard key={wf.id} workflow={wf} index={i} />
          ))}
        </div>
      </div>

      {/* CTA */}
      <section className="mx-auto mt-20 max-w-3xl">
        <Reveal>
          <div className="glass-strong relative overflow-hidden rounded-3xl p-10 text-center glow-ember">
            <div className="absolute -top-16 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-ember-500/20 blur-[70px]" />
            <div className="relative">
              <SectionHeading
                eyebrow="Don't see your flow?"
                title="We'll build it for you"
                description="Send us the steps you do manually today. We'll design the workflow, build it, and ship it live — usually within a week."
              />
              <div className="mt-8">
                <Button asChild size="lg" className="bg-ember-gradient text-black hover:opacity-90">
                  <Link href="/contact">Request a custom workflow <ArrowRight className="ml-2 h-4 w-4" /></Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
