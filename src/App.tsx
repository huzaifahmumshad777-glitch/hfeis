import type { ComponentType } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  CalendarCheck2,
  ChevronRight,
  FileText,
  Lock,
  Sparkles,
  Stethoscope,
  Users,
} from 'lucide-react';

type Feature = { icon: ComponentType<{ className?: string }>; title: string; desc: string };
type Plan = { name: string; price: string; period: string; features: string[]; highlighted?: boolean };

type Testimonial = { name: string; role: string; quote: string };

const features: Feature[] = [
  { icon: Users, title: 'Patient Management', desc: 'Centralize patient profiles, visit history, and care journeys in one secure dashboard.' },
  { icon: CalendarCheck2, title: 'Appointment System', desc: 'Reduce no-shows with automated reminders, online booking, and smart schedule optimization.' },
  { icon: FileText, title: 'Medical Records', desc: 'Access structured, searchable digital records instantly with role-based permissions.' },
  { icon: Activity, title: 'AI Analytics Dashboard', desc: 'Monitor clinic growth, patient outcomes, and operational KPIs with predictive insights.' },
  { icon: Lock, title: 'Fast & Secure System', desc: 'HIPAA-ready architecture, end-to-end encryption, and enterprise-grade reliability.' },
];

const plans: Plan[] = [
  { name: 'Basic', price: '$49', period: '/month', features: ['1 clinic workspace', 'Patient & appointment modules', 'Email support'] },
  { name: 'Pro', price: '$149', period: '/month', highlighted: true, features: ['Everything in Basic', 'AI analytics suite', 'Automations & integrations', 'Priority support'] },
  { name: 'Enterprise', price: 'Custom', period: 'pricing', features: ['Multi-location support', 'Advanced security controls', 'Dedicated success manager'] },
];

const testimonials: Testimonial[] = [
  { name: 'Dr. Amelia Ross', role: 'Medical Director, Nova Clinic', quote: 'We cut admin time by 42% within 8 weeks. The dashboard gave us clarity and control overnight.' },
  { name: 'Dr. Jonathan Lee', role: 'Owner, Lee Family Practice', quote: 'Appointment automation and AI insights helped us increase retention and improve patient satisfaction.' },
  { name: 'Maya Patel', role: 'COO, Beacon Health Group', quote: 'Investors loved our data visibility. This platform turned clinic operations into measurable growth.' },
];

const glassCard =
  'rounded-3xl border border-white/15 bg-white/10 backdrop-blur-xl shadow-[0_10px_60px_-20px_rgba(123,97,255,0.6)]';

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-slate-950 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,.35),transparent_40%),radial-gradient(circle_at_85%_10%,rgba(236,72,153,.3),transparent_40%),radial-gradient(circle_at_50%_85%,rgba(34,211,238,.18),transparent_45%)]" />

      <main className="relative z-10 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <section className="pt-10 sm:pt-20">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="mx-auto max-w-4xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-white/90 backdrop-blur-lg">
              <Stethoscope className="h-4 w-4 text-cyan-300" /> AI-Powered Public Clinic Dashboard
            </div>
            <h1 className="text-balance text-4xl font-semibold leading-tight tracking-tight sm:text-6xl">Run a Smarter Clinic with One Intelligent Command Center</h1>
            <p className="mx-auto mt-6 max-w-2xl text-base text-white/75 sm:text-lg">A premium SaaS platform for doctors and clinic owners to streamline operations, elevate patient care, and unlock growth with real-time AI insights.</p>
            <div className="mx-auto mt-10 flex max-w-2xl flex-col gap-3 sm:flex-row">
              <input type="email" placeholder="Enter your work email" className="h-13 w-full rounded-xl border border-white/20 bg-white/10 px-4 text-white placeholder:text-white/50 outline-none ring-cyan-300/50 transition focus:ring-2" />
              <button className="h-13 rounded-xl bg-gradient-to-r from-indigo-500 via-violet-500 to-fuchsia-500 px-6 font-semibold transition hover:brightness-110">Get Started</button>
              <button className="h-13 rounded-xl border border-white/25 bg-white/10 px-6 font-semibold transition hover:bg-white/20">Book Demo</button>
            </div>
          </motion.div>
        </section>

        <section className="mt-20 sm:mt-28">
          <h2 className="text-center text-3xl font-semibold sm:text-4xl">Built for Modern Clinics</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {features.map((feature, i) => (
              <motion.article key={feature.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: i * 0.08 }} className={`${glassCard} p-6`}>
                <feature.icon className="h-10 w-10 text-cyan-300" />
                <h3 className="mt-5 text-xl font-semibold">{feature.title}</h3>
                <p className="mt-2 text-white/70">{feature.desc}</p>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="mt-20 sm:mt-28">
          <h2 className="text-center text-3xl font-semibold sm:text-4xl">Simple, Scalable Pricing</h2>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <article key={plan.name} className={`${glassCard} p-7 ${plan.highlighted ? 'ring-2 ring-fuchsia-400/70' : ''}`}>
                {plan.highlighted && <div className="mb-4 inline-flex rounded-full bg-fuchsia-500/20 px-3 py-1 text-xs font-medium text-fuchsia-200">Most Popular</div>}
                <h3 className="text-2xl font-semibold">{plan.name}</h3>
                <div className="mt-4 flex items-baseline gap-2"><span className="text-4xl font-bold">{plan.price}</span><span className="text-white/65">{plan.period}</span></div>
                <ul className="mt-6 space-y-3 text-white/80">
                  {plan.features.map((item) => <li key={item}>• {item}</li>)}
                </ul>
                <button className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white/15 py-3 font-semibold transition hover:bg-white/25">Choose Plan <ChevronRight className="h-4 w-4" /></button>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-20 sm:mt-28">
          <h2 className="text-center text-3xl font-semibold sm:text-4xl">Trusted by Healthcare Leaders</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <article key={item.name} className={`${glassCard} p-6`}>
                <Sparkles className="h-5 w-5 text-fuchsia-300" />
                <p className="mt-4 text-white/80">“{item.quote}”</p>
                <p className="mt-5 font-semibold">{item.name}</p>
                <p className="text-sm text-white/60">{item.role}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-20 sm:mt-28">
          <div className={`${glassCard} bg-gradient-to-r from-indigo-500/30 to-fuchsia-500/30 p-8 text-center sm:p-12`}>
            <h2 className="text-3xl font-semibold sm:text-5xl">Transform Your Clinic Today</h2>
            <p className="mx-auto mt-4 max-w-2xl text-white/80">Unify operations, improve outcomes, and scale confidently with a platform designed for clinical excellence.</p>
            <button className="mt-8 rounded-xl bg-white px-7 py-3 font-semibold text-slate-900 transition hover:brightness-95">Start Free Trial</button>
          </div>
        </section>

        <footer className="mt-20 border-t border-white/15 py-8 text-sm text-white/70 sm:mt-28">
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <p className="font-semibold text-white">ClinicFlow AI</p>
            <div className="flex items-center gap-6"><a href="#" className="hover:text-white">Privacy</a><a href="#" className="hover:text-white">Terms</a><a href="#" className="hover:text-white">Contact</a></div>
          </div>
        </footer>
      </main>
    </div>
  );
}
