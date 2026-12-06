import {
  BarChart3,
  Boxes,
  CloudUpload,
  FileText,
  HandCoins,
  Lock,
  MessageSquareText,
  ShieldCheck,
  Smartphone,
  WifiOff,
  type LucideIcon,
} from "lucide-react";
import { company } from "../data";

const features: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: MessageSquareText,
    title: "Reads your M-Pesa SMS",
    text: "Till, Paybill, Pochi la Biashara and personal payments are added for you as they arrive.",
  },
  {
    icon: BarChart3,
    title: "Know your numbers",
    text: "Money in, money out, profit and balances by day, week or month, in clear charts.",
  },
  {
    icon: HandCoins,
    title: "Debts",
    text: "Track who owes you and who you owe, and record part payments as they come.",
  },
  {
    icon: Boxes,
    title: "Stock",
    text: "Keep count of your products, restock and see what is running low.",
  },
  {
    icon: FileText,
    title: "Invoices & statements",
    text: "Send invoices to customers and import M-Pesa statements to fill in past months.",
  },
  {
    icon: WifiOff,
    title: "Works offline",
    text: "Everything runs on your phone. No internet needed to record or check your books.",
  },
];

const privacy: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Smartphone,
    title: "Your books stay on your phone",
    text: "Transactions, debts, stock and invoices are stored on your device, not on our servers.",
  },
  {
    icon: ShieldCheck,
    title: "Only M-Pesa messages",
    text: "Daftari reads SMS from M-Pesa only. Other messages are ignored, and it never sends SMS.",
  },
  {
    icon: CloudUpload,
    title: "Backup to your own Google Drive",
    text: "Turn on backup and a copy of your books is saved in a private Daftari folder in your Google Drive.",
  },
  {
    icon: Lock,
    title: "PIN protected",
    text: "A 4-digit PIN keeps your books private, even if someone else picks up your phone.",
  },
];

export default function Daftari() {
  return (
    <>
      <section className="relative overflow-hidden bg-ink-950 pt-32 pb-20 text-white lg:pt-40 lg:pb-28">
        <div className="grid-bg absolute inset-0" aria-hidden="true" />
        <div className="absolute -top-40 right-0 size-[36rem] rounded-full bg-violet-600/25 blur-3xl" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-400/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-violet-200 uppercase">
              Android app · by {company.name}
            </span>
            <h1 className="mt-6 text-4xl leading-tight font-extrabold tracking-tight text-balance sm:text-5xl lg:text-6xl">
              Daftari: <span className="text-violet-300">M-Pesa books, done for you</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              Daftari turns the M-Pesa messages on your phone into simple, accurate books for your business and
              personal money. See what came in, what went out and what is left, without writing anything down.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-violet-500 px-7 py-3.5 font-semibold text-white">
                Coming soon to Google Play
              </span>
              <a
                href="#privacy"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                Your privacy
              </a>
            </div>
          </div>

          <PhoneMock />
        </div>
      </section>

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Heading eyebrow="What it does" title="Everything a small business needs to keep books" />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => (
              <div key={f.title} className="rounded-2xl border border-slate-200 p-6">
                <div className="grid size-11 place-items-center rounded-xl bg-violet-100 text-violet-700">
                  <f.icon className="size-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-ink-900">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="privacy" className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Heading eyebrow="Privacy first" title="Your money, your data" />
          <div className="mt-16 grid gap-6 sm:grid-cols-2">
            {privacy.map((p) => (
              <div key={p.title} className="flex gap-4 rounded-2xl bg-white p-6 shadow-sm">
                <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-violet-600 text-white">
                  <p.icon className="size-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-ink-900">{p.title}</h3>
                  <p className="mt-1 leading-relaxed text-slate-600">{p.text}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-10 text-center text-slate-600">
            Read the full{" "}
            <a href="/daftari/privacy" className="font-semibold text-violet-700 underline underline-offset-2">
              Privacy Policy
            </a>{" "}
            and{" "}
            <a href="/daftari/terms" className="font-semibold text-violet-700 underline underline-offset-2">
              Terms of Service
            </a>
            .
          </p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink-900">Questions about Daftari?</h2>
          <p className="mt-4 text-lg text-slate-600">
            Email{" "}
            <a href={`mailto:${company.email}`} className="font-semibold text-violet-700">
              {company.email}
            </a>{" "}
            or call{" "}
            <a href={company.phoneHref} className="font-semibold text-violet-700">
              {company.phone}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}

function Heading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className="text-sm font-bold tracking-widest text-violet-600 uppercase">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-balance text-ink-900 sm:text-4xl">{title}</h2>
    </div>
  );
}

/** A simple drawing of the app's home screen. */
function PhoneMock() {
  const rows = [
    { name: "Sale · Till", amount: "+ 1,200", tone: "text-emerald-300" },
    { name: "Stock · Supplier", amount: "− 4,500", tone: "text-rose-300" },
    { name: "Sale · Pochi", amount: "+ 650", tone: "text-emerald-300" },
  ];
  return (
    <div className="mx-auto w-full max-w-xs" aria-hidden="true">
      <div className="rounded-[2.5rem] border border-white/15 bg-ink-900 p-3 shadow-2xl shadow-violet-900/40">
        <div className="rounded-[2rem] bg-gradient-to-b from-violet-600 to-purple-800 p-5">
          <p className="text-xs text-violet-100">Business M-Pesa balance</p>
          <p className="mt-1 text-2xl font-extrabold">KES 48,350</p>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <div className="rounded-xl bg-white/15 p-3">
              <p className="text-[10px] text-violet-100">Money in</p>
              <p className="text-sm font-bold">KES 6,850</p>
            </div>
            <div className="rounded-xl bg-white/15 p-3">
              <p className="text-[10px] text-violet-100">Money out</p>
              <p className="text-sm font-bold">KES 4,500</p>
            </div>
          </div>
        </div>
        <ul className="space-y-2 p-4">
          {rows.map((r) => (
            <li key={r.name} className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2.5 text-xs">
              <span className="text-slate-200">{r.name}</span>
              <span className={`font-bold ${r.tone}`}>{r.amount}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
