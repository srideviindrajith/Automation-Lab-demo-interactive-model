import {
  MessageCircle,
  Mail,
  UserPlus,
  CalendarCheck,
  ShoppingCart,
  Star,
  Bell,
  Brain,
  Database,
  Send,
  Webhook,
  Clock,
  FileText,
  Tag,
  Reply,
  Filter,
  Zap,
  CheckCircle2,
  type LucideIcon,
} from 'lucide-react';

export interface FlowNode {
  label: string;
  sub: string;
  icon: LucideIcon;
  phase: 'Trigger' | 'Action' | 'Result';
}

export interface WorkflowDef {
  id: string;
  name: string;
  category: string;
  description: string;
  nodes: FlowNode[];
  stats: { label: string; value: string }[];
}

export const WORKFLOWS: WorkflowDef[] = [
  {
    id: 'wf-whatsapp-booking',
    name: 'WhatsApp → Booking',
    category: 'WhatsApp Automation',
    description: 'A customer messages on WhatsApp, the AI qualifies them, offers slots, and confirms a booking — end to end.',
    nodes: [
      { label: 'Inbound message', sub: 'Trigger', icon: MessageCircle, phase: 'Trigger' },
      { label: 'Intent classifier', sub: 'Action', icon: Brain, phase: 'Action' },
      { label: 'Fetch calendar slots', sub: 'Action', icon: Clock, phase: 'Action' },
      { label: 'Compose reply', sub: 'Action', icon: Reply, phase: 'Action' },
      { label: 'Booking confirmed', sub: 'Result', icon: CalendarCheck, phase: 'Result' },
    ],
    stats: [
      { label: 'Avg. handle time', value: '1.4s' },
      { label: 'Booking rate', value: '38%' },
    ],
  },
  {
    id: 'wf-cart-recovery',
    name: 'Abandoned Cart Recovery',
    category: 'Email Automation',
    description: 'Cart abandoned → wait → personalized email with the items → recovered revenue.',
    nodes: [
      { label: 'Cart abandoned', sub: 'Trigger', icon: ShoppingCart, phase: 'Trigger' },
      { label: 'Wait 2 hours', sub: 'Action', icon: Clock, phase: 'Action' },
      { label: 'Render email', sub: 'Action', icon: FileText, phase: 'Action' },
      { label: 'Send + track', sub: 'Action', icon: Send, phase: 'Action' },
      { label: 'Order placed', sub: 'Result', icon: CheckCircle2, phase: 'Result' },
    ],
    stats: [
      { label: 'Recovery rate', value: '12.4%' },
      { label: 'Revenue / mo', value: '$48k' },
    ],
  },
  {
    id: 'wf-lead-routing',
    name: 'Lead Capture → Rep',
    category: 'Lead Workflow',
    description: 'A lead lands from any source, gets enriched and scored, then routed to the right rep with a Slack alert.',
    nodes: [
      { label: 'Lead captured', sub: 'Trigger', icon: Zap, phase: 'Trigger' },
      { label: 'Enrich data', sub: 'Action', icon: Database, phase: 'Action' },
      { label: 'AI score', sub: 'Action', icon: Brain, phase: 'Action' },
      { label: 'Route + alert', sub: 'Action', icon: Tag, phase: 'Action' },
      { label: 'Rep notified', sub: 'Result', icon: Bell, phase: 'Result' },
    ],
    stats: [
      { label: 'Lead→MQL', value: '3 min' },
      { label: 'Routing acc.', value: '96%' },
    ],
  },
  {
    id: 'wf-self-serve-booking',
    name: 'Self-Serve Scheduling',
    category: 'Appointment Automation',
    description: 'Customer picks a slot, the system checks conflicts, creates the meeting, and schedules reminders.',
    nodes: [
      { label: 'Slot selected', sub: 'Trigger', icon: CalendarCheck, phase: 'Trigger' },
      { label: 'Conflict check', sub: 'Action', icon: Filter, phase: 'Action' },
      { label: 'Create meeting', sub: 'Action', icon: Bell, phase: 'Action' },
      { label: 'Queue reminders', sub: 'Action', icon: Clock, phase: 'Action' },
      { label: 'Confirmed', sub: 'Result', icon: CheckCircle2, phase: 'Result' },
    ],
    stats: [
      { label: 'No-show rate', value: '4.2%' },
      { label: 'Hours saved', value: '120/mo' },
    ],
  },
  {
    id: 'wf-review-request',
    name: 'Post-Service Review Request',
    category: 'Email Automation',
    description: 'After a service is marked complete, request a review at the optimal time and route negative feedback to support.',
    nodes: [
      { label: 'Service complete', sub: 'Trigger', icon: CheckCircle2, phase: 'Trigger' },
      { label: 'Wait 24h', sub: 'Action', icon: Clock, phase: 'Action' },
      { label: 'Send review email', sub: 'Action', icon: Mail, phase: 'Action' },
      { label: 'Sentiment check', sub: 'Action', icon: Brain, phase: 'Action' },
      { label: 'Review / alert', sub: 'Result', icon: Star, phase: 'Result' },
    ],
    stats: [
      { label: 'Review rate', value: '18%' },
      { label: 'Avg. rating', value: '4.7' },
    ],
  },
  {
    id: 'wf-webhook-orchestration',
    name: 'Webhook Orchestration',
    category: 'Lead Workflow',
    description: 'Any external system fires a webhook; PhoenixAI fans out to CRM, Slack, email, and a custom API in one pass.',
    nodes: [
      { label: 'Webhook received', sub: 'Trigger', icon: Webhook, phase: 'Trigger' },
      { label: 'Validate payload', sub: 'Action', icon: Filter, phase: 'Action' },
      { label: 'Fan-out (4 systems)', sub: 'Action', icon: Zap, phase: 'Action' },
      { label: 'Sync CRM', sub: 'Action', icon: Database, phase: 'Action' },
      { label: 'All systems synced', sub: 'Result', icon: CheckCircle2, phase: 'Result' },
    ],
    stats: [
      { label: 'Fan-out time', value: '0.8s' },
      { label: 'Success rate', value: '99.9%' },
    ],
  },
];
