'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  CheckCircle2,
  Loader2,
  MessageSquare,
  Clock,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Reveal } from '@/components/site/reveal';

const MODULE_OPTIONS = [
  'WhatsApp Automation',
  'Email Automation',
  'Lead Workflow Automation',
  'Appointment Booking Automation',
  'Not sure yet',
];

const CONTACT_INFO = [
  { icon: Mail, label: 'Email', value: 'lab@phoenixai.io' },
  { icon: Phone, label: 'Phone', value: '+1 (415) 555-0142' },
  { icon: MapPin, label: 'Lab', value: 'Remote-first · SF / Berlin' },
  { icon: Clock, label: 'Response time', value: 'Within 4 hours' },
];

type Status = 'idle' | 'submitting' | 'success' | 'error';

export default function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    company: '',
    module: '',
    message: '',
  });
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  const update = (k: string, v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;
    setStatus('submitting');
    setError('');

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error');
      setError('Please fill in your name, email, and message.');
      return;
    }

    // Simulated mock submission
    await new Promise((resolve) => setTimeout(resolve, 800));
    console.log('Simulated form submission:', {
      name: form.name.trim(),
      email: form.email.trim(),
      company: form.company.trim() || null,
      module: form.module || null,
      message: form.message.trim(),
    });

    setStatus('success');
    setForm({ name: '', email: '', company: '', module: '', message: '' });
  };

  return (
    <div className="relative px-4 pb-24 pt-12 sm:px-6 lg:px-8">
      <section className="mx-auto max-w-5xl pb-10 pt-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-ember-500/30 bg-ember-500/5 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-ember-400">
            <MessageSquare className="h-3.5 w-3.5" />
            Book a demo
          </span>
          <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            Let's ship your first <span className="ember-text">automation.</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
            Tell us what you do manually today. We'll map one real workflow from your
            business and ship it live — usually within a week.
          </p>
        </motion.div>
      </section>

      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]">
        {/* Form */}
        <Reveal>
          <div className="glass-strong rounded-2xl p-7 sm:p-8">
            <AnimatePresence mode="wait">
              {status === 'success' ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center py-16 text-center"
                >
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 ring-1 ring-inset ring-emerald-500/40"
                  >
                    <CheckCircle2 className="h-8 w-8 text-emerald-400" />
                  </motion.span>
                  <h3 className="mt-5 font-display text-2xl font-bold text-foreground">
                    Request received
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                    Thanks — our automation team will reach out within 4 hours to
                    schedule your demo and map your first workflow.
                  </p>
                  <Button
                    onClick={() => setStatus('idle')}
                    variant="outline"
                    className="mt-6 border-border/80 bg-background/40"
                  >
                    Send another request
                  </Button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={submit}
                  className="space-y-5"
                >
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Full name" required>
                      <Input
                        value={form.name}
                        onChange={(e) => update('name', e.target.value)}
                        placeholder="Jordan Lee"
                        className="bg-background/60"
                      />
                    </Field>
                    <Field label="Work email" required>
                      <Input
                        type="email"
                        value={form.email}
                        onChange={(e) => update('email', e.target.value)}
                        placeholder="jordan@company.com"
                        className="bg-background/60"
                      />
                    </Field>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Company">
                      <Input
                        value={form.company}
                        onChange={(e) => update('company', e.target.value)}
                        placeholder="Northwind Logistics"
                        className="bg-background/60"
                      />
                    </Field>
                    <Field label="Interested in">
                      <select
                        value={form.module}
                        onChange={(e) => update('module', e.target.value)}
                        className="flex h-10 w-full rounded-md border border-input bg-background/60 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      >
                        <option value="" disabled>Select a module</option>
                        {MODULE_OPTIONS.map((m) => (
                          <option key={m} value={m}>{m}</option>
                        ))}
                      </select>
                    </Field>
                  </div>

                  <Field label="What would you like to automate?" required>
                    <Textarea
                      value={form.message}
                      onChange={(e) => update('message', e.target.value)}
                      placeholder="e.g. We get 200+ WhatsApp messages a day and reply manually. We want an AI to qualify and book appointments."
                      className="min-h-[120px] bg-background/60"
                    />
                  </Field>

                  {status === 'error' && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive"
                    >
                      {error}
                    </motion.p>
                  )}

                  <Button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="w-full bg-ember-gradient text-black hover:opacity-90"
                    size="lg"
                  >
                    {status === 'submitting' ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Sending…
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-4 w-4" /> Send request
                      </>
                    )}
                  </Button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Contact info */}
        <Reveal delay={0.1}>
          <div className="flex h-full flex-col gap-4">
            <div className="glass rounded-2xl p-6">
              <h3 className="font-display text-lg font-semibold text-foreground">Reach the lab</h3>
              <div className="mt-5 space-y-4">
                {CONTACT_INFO.map((c) => (
                  <div key={c.label} className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ember-500/15 text-ember-400">
                      <c.icon className="h-4 w-4" />
                    </span>
                    <div>
                      <div className="text-xs uppercase tracking-wider text-muted-foreground">{c.label}</div>
                      <div className="text-sm font-medium text-foreground">{c.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass relative overflow-hidden rounded-2xl p-6">
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-ember-500/15 blur-[40px]" />
              <div className="relative">
                <h3 className="font-display text-lg font-semibold text-foreground">What happens next</h3>
                <ol className="mt-4 space-y-3">
                  {[
                    'We review your request within 4 hours.',
                    'A 20-minute discovery call to map one workflow.',
                    'We build and ship it live — usually within a week.',
                  ].map((step, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-ember-gradient text-xs font-bold text-black">
                        {i + 1}
                      </span>
                      <span className="text-sm text-muted-foreground">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </div>
  );
}

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">
        {label} {required && <span className="text-ember-400">*</span>}
      </label>
      {children}
    </div>
  );
}
