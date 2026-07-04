'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Check, Loader2, type LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export type StepStatus = 'pending' | 'active' | 'done';

export interface WorkflowStep {
  id: string;
  phase: 'Trigger' | 'Action' | 'Result';
  title: string;
  description: string;
  icon: LucideIcon;
  detail: string;
}

const PHASE_STYLES: Record<WorkflowStep['phase'], { ring: string; chip: string; bar: string }> = {
  Trigger: {
    ring: 'ring-ember-500/40',
    chip: 'bg-ember-500/15 text-ember-300 border-ember-500/30',
    bar: 'from-ember-400 to-ember-500',
  },
  Action: {
    ring: 'ring-amber-500/40',
    chip: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    bar: 'from-amber-400 to-amber-500',
  },
  Result: {
    ring: 'ring-emerald-500/40',
    chip: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    bar: 'from-emerald-400 to-emerald-500',
  },
};

export function WorkflowStepCard({
  step,
  index,
  status,
  isLast,
}: {
  step: WorkflowStep;
  index: number;
  status: StepStatus;
  isLast: boolean;
}) {
  const Icon = step.icon;
  const styles = PHASE_STYLES[step.phase];

  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.45, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
        className={cn(
          'glass relative overflow-hidden rounded-2xl p-5 ring-1 transition-all duration-500',
          status === 'active' && cn('glow-ember', styles.ring),
          status === 'done' && 'ring-emerald-500/20',
          status === 'pending' && 'opacity-50'
        )}
      >
        <div className="flex items-start gap-4">
          <div
            className={cn(
              'relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors',
              status === 'done'
                ? 'border-emerald-500/40 bg-emerald-500/10'
                : 'border-ember-500/30 bg-ember-500/10'
            )}
          >
            {status === 'active' && (
              <Loader2 className="h-5 w-5 animate-spin text-ember-400" />
            )}
            {status === 'done' && <Check className="h-5 w-5 text-emerald-400" strokeWidth={2.5} />}
            {status === 'pending' && <Icon className="h-5 w-5 text-muted-foreground" />}
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <span
                className={cn(
                  'rounded-full border px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider',
                  styles.chip
                )}
              >
                {step.phase}
              </span>
              <span className="text-[11px] font-medium text-muted-foreground">
                Step {index + 1}
              </span>
            </div>
            <h4 className="mt-2 font-display text-base font-semibold text-foreground">
              {step.title}
            </h4>
            <p className="mt-1 text-sm text-muted-foreground">{step.description}</p>

            <AnimatePresence>
              {(status === 'active' || status === 'done') && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div className="mt-3 rounded-lg border border-border/60 bg-background/60 px-3 py-2 font-mono text-xs text-ember-200">
                    {step.detail}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {status === 'active' && (
          <div className="absolute bottom-0 left-0 h-0.5 w-full overflow-hidden">
            <div className={cn('h-full w-full bg-gradient-to-r animate-shimmer', styles.bar)} />
          </div>
        )}
      </motion.div>

      {!isLast && (
        <div className="relative ml-[22px] h-8 w-px">
          <div
            className={cn(
              'absolute inset-0 transition-colors duration-500',
              status === 'done' ? 'bg-emerald-500/50' : 'bg-border/60'
            )}
          />
          {status === 'done' && (
            <motion.div
              initial={{ top: '100%' }}
              animate={{ top: '0%' }}
              transition={{ duration: 0.4 }}
              className="absolute inset-x-0 top-0 h-1/2 bg-emerald-400/60 blur-[2px]"
            />
          )}
        </div>
      )}
    </div>
  );
}
