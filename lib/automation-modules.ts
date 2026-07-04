import {
  MessageCircle,
  Mail,
  UserPlus,
  CalendarCheck,
  Webhook,
  Brain,
  Send,
  Inbox,
  Filter,
  Tag,
  Clock,
  Zap,
  CheckCircle2,
  Bell,
  FileText,
  Reply,
  Database,
  Sparkles,
  type LucideIcon,
} from 'lucide-react';
import type { WorkflowStep } from '@/components/site/workflow-step-card';

export interface AutomationModule {
  id: string;
  name: string;
  tagline: string;
  description: string;
  icon: LucideIcon;
  accent: string;
  inputFields: {
    id: string;
    label: string;
    placeholder: string;
    type: 'text' | 'textarea' | 'select';
    options?: string[];
  }[];
  buildSteps: (input: Record<string, string>) => WorkflowStep[];
  metrics: { label: string; value: string }[];
}

export const AUTOMATION_MODULES: AutomationModule[] = [
  {
    id: 'whatsapp',
    name: 'WhatsApp Automation',
    tagline: 'Conversational commerce on autopilot',
    description:
      'Capture inbound messages, qualify leads with an AI agent, and route conversations to the right team — all inside WhatsApp Business.',
    icon: MessageCircle,
    accent: 'from-emerald-400 to-emerald-600',
    inputFields: [
      { id: 'business', label: 'Business name', placeholder: 'Lumen Dental Clinic', type: 'text' },
      { id: 'intent', label: 'Primary intent', placeholder: 'Book appointment', type: 'select', options: ['Book appointment', 'Product inquiry', 'Support request', 'Order status'] },
      { id: 'message', label: 'Incoming customer message', placeholder: 'Hi, do you have any slots tomorrow afternoon?', type: 'textarea' },
    ],
    metrics: [
      { label: 'Avg. response time', value: '1.4s' },
      { label: 'Qualification rate', value: '78%' },
      { label: 'Conversations / day', value: '1,240' },
    ],
    buildSteps: (input) => [
      {
        id: 'w1',
        phase: 'Trigger',
        title: 'Inbound message received',
        description: `WhatsApp Business webhook fires on new message to ${input.business || 'your number'}.`,
        icon: Webhook,
        detail: `POST /webhooks/whatsapp  ·  payload: { from: "+1…", body: "${(input.message || 'Hi').slice(0, 48)}…" }`,
      },
      {
        id: 'w2',
        phase: 'Action',
        title: 'AI intent classifier',
        description: `Classified intent as "${input.intent || 'Book appointment'}" with 94% confidence.`,
        icon: Brain,
        detail: `model: phoenix-intent-v3  ·  intent="${input.intent || 'Book appointment'}"  ·  confidence=0.94`,
      },
      {
        id: 'w3',
        phase: 'Action',
        title: 'Qualify & fetch context',
        description: 'Looked up customer record and available slots from your calendar.',
        icon: Database,
        detail: `SELECT * FROM customers WHERE phone=…  ·  3 slots found: 14:00, 15:30, 16:00`,
      },
      {
        id: 'w4',
        phase: 'Action',
        title: 'Compose reply',
        description: 'Drafted a contextual reply with slot options and a booking link.',
        icon: Reply,
        detail: `template: appointment_offer  ·  tokens: 142  ·  tone: friendly, concise`,
      },
      {
        id: 'w5',
        phase: 'Result',
        title: 'Reply sent to customer',
        description: 'Message delivered in 1.4s. Customer can tap to confirm a slot.',
        icon: Send,
        detail: `✓ delivered  ·  message_id: wamid.HBgL…  ·  status: sent`,
      },
    ],
  },
  {
    id: 'email',
    name: 'Email Automation',
    tagline: 'Lifecycle sequences that convert',
    description:
      'Trigger personalized email sequences based on behavior — welcome, nurture, re-engagement, and transactional — with smart send-time optimization.',
    icon: Mail,
    accent: 'from-ember-400 to-ember-600',
    inputFields: [
      { id: 'sequence', label: 'Sequence type', placeholder: 'Welcome series', type: 'select', options: ['Welcome series', 'Abandoned cart', 'Re-engagement', 'Onboarding'] },
      { id: 'audience', label: 'Target audience', placeholder: 'New signups from pricing page', type: 'text' },
      { id: 'goal', label: 'Goal of the sequence', placeholder: 'Drive users to activate their trial', type: 'textarea' },
    ],
    metrics: [
      { label: 'Open rate', value: '64%' },
      { label: 'Click rate', value: '21%' },
      { label: 'Sequences active', value: '38' },
    ],
    buildSteps: (input) => [
      {
        id: 'e1',
        phase: 'Trigger',
        title: 'Audience entered sequence',
        description: `${input.audience || 'New signups'} matched the entry criteria.`,
        icon: UserPlus,
        detail: `event: user.signup  ·  segment="${input.sequence || 'Welcome series'}"  ·  count: 1`,
      },
      {
        id: 'e2',
        phase: 'Action',
        title: 'Send-time optimization',
        description: 'Predicted best send window for each recipient based on past engagement.',
        icon: Clock,
        detail: `model: sendtime-v2  ·  best_window: Tue 09:40  ·  score=0.88`,
      },
      {
        id: 'e3',
        phase: 'Action',
        title: 'Render personalized email',
        description: `Composed email aligned to goal: "${(input.goal || 'Activate trial').slice(0, 60)}".`,
        icon: FileText,
        detail: `template: ${input.sequence?.toLowerCase().replace(/\s/g, '_') || 'welcome'}_step_1  ·  merge_fields: 6  ·  subject: A/B`,
      },
      {
        id: 'e4',
        phase: 'Action',
        title: 'Spam & deliverability check',
        description: 'Verified DKIM/SPF, scored 0.2 (low risk), queued for send.',
        icon: CheckCircle2,
        detail: `dkim=pass  ·  spf=pass  ·  spam_score=0.2  ·  provider: SES`,
      },
      {
        id: 'e5',
        phase: 'Result',
        title: 'Email delivered & tracked',
        description: 'Opens, clicks, and replies are tracked back to the contact timeline.',
        icon: Send,
        detail: `✓ delivered  ·  message_id: <…@phoenixai.mail>  ·  tracking: enabled`,
      },
    ],
  },
  {
    id: 'lead',
    name: 'Lead Workflow Automation',
    tagline: 'From capture to CRM, instantly',
    description:
      'Capture leads from any source, enrich them, score with AI, and route to the right rep — with instant Slack alerts and CRM sync.',
    icon: UserPlus,
    accent: 'from-amber-400 to-ember-600',
    inputFields: [
      { id: 'source', label: 'Lead source', placeholder: 'Website contact form', type: 'select', options: ['Website contact form', 'LinkedIn ad', 'Webinar signup', 'Cold outbound reply'] },
      { id: 'company', label: 'Company / target', placeholder: 'Northwind Logistics', type: 'text' },
      { id: 'criteria', label: 'Qualification criteria', placeholder: 'Revenue > $5M, 50+ employees, US-based', type: 'textarea' },
    ],
    metrics: [
      { label: 'Lead-to-MQL time', value: '3 min' },
      { label: 'Enrichment coverage', value: '92%' },
      { label: 'Routing accuracy', value: '96%' },
    ],
    buildSteps: (input) => [
      {
        id: 'l1',
        phase: 'Trigger',
        title: 'New lead captured',
        description: `Lead from "${input.source || 'Website form'}" hit the webhook.`,
        icon: Zap,
        detail: `source="${input.source || 'Website contact form'}"  ·  email=…@${(input.company || 'company').toLowerCase().replace(/\s/g, '')}.com`,
      },
      {
        id: 'l2',
        phase: 'Action',
        title: 'Data enrichment',
        description: `Pulled firmographics for ${input.company || 'the company'} — size, revenue, industry.`,
        icon: Database,
        detail: `enrich: clearbit+apollo  ·  employees=240  ·  revenue=$12M  ·  industry=Logistics`,
      },
      {
        id: 'l3',
        phase: 'Action',
        title: 'AI lead scoring',
        description: `Scored against criteria: "${(input.criteria || 'ICP fit').slice(0, 60)}".`,
        icon: Brain,
        detail: `model: phoenix-score-v4  ·  score=87/100  ·  tier=A  ·  fit=strong`,
      },
      {
        id: 'l4',
        phase: 'Action',
        title: 'Route to owner & alert',
        description: 'Assigned to the matching account exec and posted a Slack alert.',
        icon: Tag,
        detail: `owner=alex@team  ·  channel=#leads  ·  sla=15min  ·  priority=high`,
      },
      {
        id: 'l5',
        phase: 'Result',
        title: 'Lead in CRM, rep notified',
        description: 'Contact created in CRM with full context. Rep alerted in 3 minutes.',
        icon: CheckCircle2,
        detail: `✓ crm.contact.created  ·  slack.notified  ·  response_sla: 15:00`,
      },
    ],
  },
  {
    id: 'appointment',
    name: 'Appointment Booking Automation',
    tagline: 'Self-serve scheduling, zero back-and-forth',
    description:
      'Let customers book, reschedule, and cancel on their own. Syncs with your calendar, sends reminders, and handles no-shows automatically.',
    icon: CalendarCheck,
    accent: 'from-sky-400 to-ember-500',
    inputFields: [
      { id: 'service', label: 'Service type', placeholder: 'Discovery call', type: 'select', options: ['Discovery call', 'Product demo', 'Consultation', 'Technical audit'] },
      { id: 'duration', label: 'Duration', placeholder: '30 minutes', type: 'select', options: ['15 minutes', '30 minutes', '45 minutes', '60 minutes'] },
      { id: 'host', label: 'Host / team member', placeholder: 'Jordan Lee, Solutions Architect', type: 'text' },
    ],
    metrics: [
      { label: 'No-show rate', value: '4.2%' },
      { label: 'Booking conversion', value: '38%' },
      { label: 'Hours saved / mo', value: '120' },
    ],
    buildSteps: (input) => [
      {
        id: 'a1',
        phase: 'Trigger',
        title: 'Customer picks a slot',
        description: `Selected a ${input.duration || '30-minute'} ${input.service || 'Discovery call'} slot.`,
        icon: CalendarCheck,
        detail: `event: slot.selected  ·  service="${input.service || 'Discovery call'}"  ·  time=2026-07-04T15:00Z`,
      },
      {
        id: 'a2',
        phase: 'Action',
        title: 'Calendar conflict check',
        description: `Verified ${input.host || 'the host'} is free and locked the slot.`,
        icon: Filter,
        detail: `calendar: ${input.host || 'host'}  ·  conflicts=0  ·  hold=15min  ·  tz=America/New_York`,
      },
      {
        id: 'a3',
        phase: 'Action',
        title: 'Create meeting & invite',
        description: 'Generated a video link and sent calendar invites to both parties.',
        icon: Bell,
        detail: `provider: google_cal  ·  meet_link=…  ·  ical.ics  ·  attendees=2`,
      },
      {
        id: 'a4',
        phase: 'Action',
        title: 'Schedule reminders',
        description: 'Queued reminders 24h and 1h before, plus a no-show follow-up.',
        icon: Clock,
        detail: `reminders: [T-24h email, T-1h sms, T+1h no-show]  ·  channel: multi`,
      },
      {
        id: 'a5',
        phase: 'Result',
        title: 'Booking confirmed',
        description: 'Customer sees a confirmation screen and gets an instant receipt email.',
        icon: CheckCircle2,
        detail: `✓ booking.confirmed  ·  id=apt_8f3…  ·  status=confirmed`,
      },
    ],
  },
];

export const MODULE_ICONS = { MessageCircle, Mail, UserPlus, CalendarCheck, Sparkles };
