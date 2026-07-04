'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, RotateCcw, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { WorkflowDef, FlowNode } from '@/lib/workflows';
import { Button } from '@/components/ui/button';

const PHASE_COLOR: Record<FlowNode['phase'], string> = {
  Trigger: 'from-ember-400 to-ember-500',
  Action: 'from-amber-400 to-amber-500',
  Result: 'from-emerald-400 to-emerald-500',
};

const PHASE_RING: Record<FlowNode['phase'], string> = {
  Trigger: 'ring-ember-500/40',
  Action: 'ring-amber-500/40',
  Result: 'ring-emerald-500/40',
};

export function WorkflowCard({ workflow, index }: { workflow: WorkflowDef; index: number }) {
  const [playing, setPlaying] = useState(false);
  const [active, setActive] = useState(-1);

  const play = () => {
    setPlaying(true);
    setActive(-1);
    workflow.nodes.forEach((_, i) => {
      setTimeout(() => setActive(i), 300 + i * 700);
    });
    setTimeout(() => {
      setPlaying(false);
      setActive(workflow.nodes.length);
    }, 300 + workflow.nodes.length * 700 + 300);
  };

  const reset = () => {
    setPlaying(false);
    setActive(-1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay: (index % 2) * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="glass ember-border group relative overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:glow-ember"
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <span className="text-xs font-semibold uppercase tracking-wider text-ember-400">
            {workflow.category}
          </span>
          <h3 className="mt-1.5 font-display text-xl font-bold text-foreground">{workflow.name}</h3>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{workflow.description}</p>
        </div>
        <div className="flex shrink-0 gap-1.5">
          <Button
            size="icon"
            variant="ghost"
            onClick={playing ? undefined : play}
            className="h-8 w-8 text-ember-400 hover:bg-ember-500/10"
          >
            <Play className="h-4 w-4" />
          </Button>
          <Button
            size="icon"
            variant="ghost"
            onClick={reset}
            className="h-8 w-8 text-muted-foreground hover:bg-muted/50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      {/* Node flow */}
      <div className="mt-6 flex items-center gap-1 overflow-x-auto no-scrollbar pb-2">
        {workflow.nodes.map((node, i) => {
          const isActive = active === i;
          const isDone = active > i;
          const Icon = node.icon;
          return (
            <div key={i} className="flex items-center">
              <motion.div
                animate={{
                  scale: isActive ? 1.08 : 1,
                  opacity: active === -1 ? 0.7 : 1,
                }}
                className={cn(
                  'relative flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-xl border bg-background/60 transition-all duration-300',
                  (isActive || isDone) && cn('ring-2', PHASE_RING[node.phase]),
                  isActive && 'glow-ember'
                )}
              >
                <span
                  className={cn(
                    'flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br text-white',
                    PHASE_COLOR[node.phase]
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <AnimatePresence>
                  {isActive && (
                    <motion.span
                      initial={{ scale: 0.6, opacity: 0.8 }}
                      animate={{ scale: 1.6, opacity: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1, repeat: Infinity }}
                      className="absolute inset-0 rounded-xl ring-2 ring-ember-500/50"
                    />
                  )}
                </AnimatePresence>
              </motion.div>
              {i < workflow.nodes.length - 1 && (
                <div className="relative mx-0.5 h-px w-6 shrink-0 bg-border/80">
                  <motion.div
                    initial={{ width: '0%' }}
                    animate={{ width: active > i ? '100%' : '0%' }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-y-0 left-0 bg-ember-500"
                  />
                  <ArrowRight className="absolute -right-1 -top-1.5 h-3 w-3 text-ember-500/60" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Node labels */}
      <div className="mt-3 flex gap-1 overflow-x-auto no-scrollbar">
        {workflow.nodes.map((node, i) => (
          <div key={i} className="flex w-14 shrink-0 flex-col items-center text-center">
            <span className="text-[10px] font-medium leading-tight text-foreground">{node.label}</span>
            <span className="text-[9px] uppercase tracking-wider text-muted-foreground">{node.sub}</span>
          </div>
        ))}
      </div>

      {/* Stats */}
      <div className="mt-5 flex gap-2 border-t border-border/60 pt-4">
        {workflow.stats.map((s) => (
          <div key={s.label} className="flex-1 rounded-lg bg-background/40 px-3 py-2">
            <div className="font-display text-sm font-bold text-ember-400">{s.value}</div>
            <div className="text-[10px] leading-tight text-muted-foreground">{s.label}</div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
