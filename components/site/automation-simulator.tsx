'use client';

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, Sparkles, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { cn } from '@/lib/utils';
import type { AutomationModule } from '@/lib/automation-modules';
import { WorkflowStepCard, type StepStatus } from '@/components/site/workflow-step-card';

export function AutomationSimulator({ module }: { module: AutomationModule }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const [running, setRunning] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);
  const [done, setDone] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const Icon = module.icon;

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };

  const run = () => {
    clearTimers();
    setRunning(true);
    setDone(false);
    setActiveStep(-1);

    const steps = module.buildSteps(values);
    steps.forEach((_, i) => {
      timers.current.push(
        setTimeout(() => setActiveStep(i), 600 + i * 1100)
      );
    });
    timers.current.push(
      setTimeout(() => {
        setRunning(false);
        setDone(true);
      }, 600 + steps.length * 1100 + 400)
    );
  };

  const reset = () => {
    clearTimers();
    setRunning(false);
    setDone(false);
    setActiveStep(-1);
  };

  const steps = module.buildSteps(values);

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,380px)_minmax(0,1fr)]">
      {/* Input panel */}
      <div className="glass rounded-2xl p-6">
        <div className="flex items-center gap-3">
          <span className={cn('flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg', module.accent)}>
            <Icon className="h-5 w-5" />
          </span>
          <div>
            <h3 className="font-display text-lg font-semibold text-foreground">{module.name}</h3>
            <p className="text-xs text-muted-foreground">{module.tagline}</p>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{module.description}</p>

        <div className="mt-5 space-y-4">
          {module.inputFields.map((field) => (
            <div key={field.id}>
              <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                {field.label}
              </label>
              {field.type === 'textarea' ? (
                <Textarea
                  value={values[field.id] || ''}
                  onChange={(e) => setValues((v) => ({ ...v, [field.id]: e.target.value }))}
                  placeholder={field.placeholder}
                  className="min-h-[72px] bg-background/60"
                />
              ) : field.type === 'select' ? (
                <select
                  value={values[field.id] || ''}
                  onChange={(e) => setValues((v) => ({ ...v, [field.id]: e.target.value }))}
                  className="flex h-10 w-full rounded-md border border-input bg-background/60 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="" disabled>{field.placeholder}</option>
                  {field.options?.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              ) : (
                <Input
                  value={values[field.id] || ''}
                  onChange={(e) => setValues((v) => ({ ...v, [field.id]: e.target.value }))}
                  placeholder={field.placeholder}
                  className="bg-background/60"
                />
              )}
            </div>
          ))}
        </div>

        <div className="mt-6 flex gap-2">
          <Button
            onClick={run}
            disabled={running}
            className="flex-1 bg-ember-gradient text-black hover:opacity-90"
          >
            {running ? (
              <>Running…</>
            ) : (
              <>
                <Play className="mr-1.5 h-4 w-4" /> Run workflow
              </>
            )}
          </Button>
          <Button onClick={reset} variant="outline" size="icon" disabled={running && !done}>
            <RotateCcw className="h-4 w-4" />
          </Button>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2">
          {module.metrics.map((m) => (
            <div key={m.label} className="rounded-lg border border-border/60 bg-background/40 p-2.5 text-center">
              <div className="font-display text-base font-bold text-ember-400">{m.value}</div>
              <div className="mt-0.5 text-[10px] leading-tight text-muted-foreground">{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Workflow visualization */}
      <div className="glass relative min-h-[420px] rounded-2xl p-6">
        <div className="mb-5 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-ember-400" />
            <span className="text-sm font-semibold text-foreground">Live workflow</span>
          </div>
          <span className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <span className={cn('h-2 w-2 rounded-full', running ? 'animate-pulse bg-ember-500' : done ? 'bg-emerald-500' : 'bg-muted-foreground/40')} />
            {running ? 'Executing' : done ? 'Completed' : 'Idle'}
          </span>
        </div>

        {activeStep === -1 && !done ? (
          <div className="flex h-[340px] flex-col items-center justify-center text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-dashed border-border/80 bg-background/40">
              <Icon className="h-7 w-7 text-muted-foreground" />
            </div>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Fill in the inputs and press <span className="font-semibold text-ember-400">Run workflow</span> to watch the automation execute step by step.
            </p>
          </div>
        ) : (
          <div className="space-y-0">
            <AnimatePresence>
              {steps.map((step, i) => {
                const status: StepStatus =
                  activeStep > i || done ? 'done' : activeStep === i ? 'active' : 'pending';
                return (
                  <WorkflowStepCard
                    key={step.id}
                    step={step}
                    index={i}
                    status={status}
                    isLast={i === steps.length - 1}
                  />
                );
              })}
            </AnimatePresence>

            {done && (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 flex items-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-500/20">
                  <Sparkles className="h-4 w-4 text-emerald-400" />
                </span>
                <p className="text-sm font-medium text-emerald-200">
                  Workflow completed successfully. Automation is live.
                </p>
                <Button
                  onClick={reset}
                  variant="ghost"
                  size="sm"
                  className="ml-auto text-emerald-200 hover:text-emerald-100"
                >
                  Run again <ArrowRight className="ml-1 h-3.5 w-3.5" />
                </Button>
              </motion.div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
