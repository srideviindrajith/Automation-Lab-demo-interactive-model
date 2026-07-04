'use client';

import { motion } from 'framer-motion';
import { AUTOMATION_MODULES } from '@/lib/automation-modules';
import { AutomationSimulator } from '@/components/site/automation-simulator';
import { SectionHeading } from '@/components/site/section-heading';
import { Reveal } from '@/components/site/reveal';

export default function AutomationPage() {
  return (
    <div className="relative px-4 pb-24 pt-12 sm:px-6 lg:px-8">
      {/* Header */}
      <section className="mx-auto max-w-5xl pb-12 pt-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-ember-500/30 bg-ember-500/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-ember-400">
            <span className="h-1.5 w-1.5 rounded-full bg-ember-500 animate-pulse-glow" />
            Live automation lab
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Build a workflow. <span className="ember-text">Watch it run.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Each module below is a real, configurable automation system. Enter your inputs,
            generate the workflow, and watch it execute step by step — Trigger → Action → Result.
          </p>
        </motion.div>
      </section>

      {/* Module simulators */}
      <div className="mx-auto max-w-6xl space-y-20">
        {AUTOMATION_MODULES.map((module, i) => {
          const MIcon = module.icon;
          return (
          <section key={module.id} id={module.id} className="scroll-mt-24">
            <Reveal>
              <div className="mb-6 flex items-center gap-3">
                <span className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${module.accent} text-white shadow-lg`}>
                  <MIcon className="h-6 w-6" />
                </span>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                    <span className="h-px w-6 bg-border" />
                    <span className="text-xs font-semibold uppercase tracking-wider text-ember-400">
                      Module {i + 1}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-foreground sm:text-3xl">
                    {module.name}
                  </h2>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <AutomationSimulator module={module} />
            </Reveal>
          </section>
          );
        })}
      </div>

      {/* Footer note */}
      <section className="mx-auto mt-24 max-w-3xl">
        <Reveal>
          <div className="glass rounded-2xl p-8 text-center">
            <SectionHeading
              eyebrow="Beyond the demo"
              title="These run in production today"
              description="The simulators above mirror real deployments we operate for clients. Connect your WhatsApp Business, email provider, CRM, and calendar — and the same workflows run live."
            />
          </div>
        </Reveal>
      </section>
    </div>
  );
}
