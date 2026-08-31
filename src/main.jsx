import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  Menu,
  X,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Target,
  HeartHandshake,
  CircleDollarSign,
  Eye,
  GraduationCap,
  HardHat,
  Palette,
  Users,
  BriefcaseBusiness,
  WalletCards,
  PhoneCall,
  ShieldCheck,
  Languages,
  Mail,
  MapPin,
  Smartphone,
  Send,
  Bot,
  Sparkles,
  MessageCircle,
} from "lucide-react";
import "./index.css";

const nav = [
  ["Home", "#home"],
  ["Mission", "#mission"],
  ["Vision", "#vision"],
  ["Values", "#values"],
  ["What We Offer", "#offer"],
  ["How It Works", "#how-it-works"],
  ["Contact", "#contact"],
];
const mission = [
  [
    "Work within Reach",
    "Any worker, in any city, can find verified openings near them in minutes — not weeks.",
    Target,
  ],
  [
    "Zero Commission Always",
    "No listing fees for employers, no cut from the worker.",
    CircleDollarSign,
  ],
  [
    "Dignity by design",
    "A hiring experience built for blue-collar India — simple, transparent and respectful.",
    HeartHandshake,
  ],
];
const values = [
  [
    "Fairness First",
    "No Commission, No Hidden charges, No pay to rank listing.",
    HeartHandshake,
  ],
  [
    "Radical simplicity",
    "If a worker with a basic phone can't use it, we haven't built it right.",
    CheckCircle2,
  ],
  [
    "Trust and verification",
    "Real employers, real jobs, verified profiles on both sides.",
    ShieldCheck,
  ],
];
const steps = [
  ["01", "Connect", "Start with a simple, direct connection."],
  [
    "02",
    "Understand Requirements",
    "Make role, skills, availability and expectations clear.",
  ],
  [
    "03",
    "Candidate / Opportunity Matching",
    "Bring the right people and opportunities closer.",
  ],
  [
    "04",
    "Screening & Evaluation",
    "Build trust through relevant profiles and practical evaluation.",
  ],
  [
    "05",
    "Successful Placement",
    "Move from opportunity to a successful work connection.",
  ],
];
const audience = [
  ["Students", GraduationCap],
  ["Gig workers", Users],
  ["Blue & White Collar", HardHat],
  ["Artists & Professionals", Palette],
];
const worker = [
  "Nearby verified jobs",
  "One-tap application experience",
  "Direct employer contact by call",
];
const employer = [
  "Free job posting / listing",
  "Part-time or full-time hiring",
  "Short-term or long-term contracts",
  "Free / paid internships and full-time employment",
];
const qa = [
  "What services do you offer?",
  "How does Workingo work?",
  "Why choose Workingo?",
  "Who can use Workingo?",
  "How can I contact you?",
];
function response(q) {
  q = q.toLowerCase();
  if (q.includes("service") || q.includes("offer"))
    return "Workingo is built for workers and employers. Workers can discover nearby verified jobs and contact employers directly. Employers can post jobs for free and hire for flexible work arrangements.";
  if (q.includes("how") || q.includes("work"))
    return "Workingo follows a simple flow: Connect → Understand Requirements → Candidate / Opportunity Matching → Screening & Evaluation → Successful Placement.";
  if (q.includes("why") || q.includes("commission"))
    return "Workingo is built around fairness: zero commission, no hidden charges, simple design, transparent pay ranges and trust through verification.";
  if (q.includes("who") || q.includes("student") || q.includes("gig"))
    return "Workingo is designed for students, gig workers, retired employees, artists, professionals, and both white- and blue-collar workers.";
  if (q.includes("contact") || q.includes("whatsapp"))
    return "Use the Contact section to reach Workingo. Configure the official WhatsApp number in the environment settings for direct WhatsApp enquiries.";
  return "I can help with Workingo’s mission, vision, values, services, hiring options and contact information.";
}
function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-slate-100/80 bg-white/90 backdrop-blur">
      <div className="container-page flex h-20 items-center justify-between">
        <a href="#home" className="flex items-center gap-3">
          <img
            src="/assets/workingo-logo.png"
            className="h-12 w-12 rounded-xl object-cover"
          />
          <b className="text-2xl tracking-tight text-wg-navy">Workingo</b>
        </a>
        <nav className="hidden lg:flex items-center gap-1">
          {nav.map(([n, h]) => (
            <a
              key={h}
              href={h}
              className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:text-wg-green"
            >
              {n}
            </a>
          ))}
        </nav>
        <a href="#contact" className="btn-primary hidden lg:inline-flex">
          Get the App <ArrowUpRight size={17} />
        </a>
        <button
          className="lg:hidden p-2"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="container-page border-t border-slate-100 py-3 lg:hidden">
          {nav.map(([n, h]) => (
            <a
              key={h}
              href={h}
              onClick={() => setOpen(false)}
              className="block py-3 font-semibold"
            >
              {n}
            </a>
          ))}
          <a href="#contact" className="btn-primary w-full">
            Get the App
          </a>
        </nav>
      )}
    </header>
  );
}
function Heading({ eyebrow, title, copy, center = false }) {
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="section-title">{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </div>
  );
}
function Hero() {
  return (
    <section
      id="home"
      className="overflow-hidden bg-gradient-to-br from-white via-emerald-50/60 to-blue-50/80 pt-20"
    >
      <div className="container-page grid min-h-[720px] items-center gap-14 py-16 lg:grid-cols-2">
        <div>
          <span className="eyebrow">Zero Commission • 100% Fair</span>
          <h1 className="mt-6 text-5xl font-extrabold leading-[1.03] tracking-tight text-wg-navy sm:text-6xl lg:text-7xl">
            India’s best <span className="text-wg-green">job marketplace.</span>
          </h1>
          <p className="mt-6 text-xl font-semibold text-slate-700">
            Real jobs. Real people. Real opportunities.
          </p>
          <p className="mt-3 max-w-xl text-lg leading-8 text-slate-600">
            Workingo connects workers and employers directly. No middleman. No
            hidden charges. Just real work and real people.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#offer" className="btn-primary">
              I’m a Worker <ArrowRight size={17} />
            </a>
            <a href="#contact" className="btn-secondary">
              I’m an Employer <ArrowRight size={17} />
            </a>
          </div>
          <div className="mt-8 flex flex-wrap gap-5 text-sm font-bold text-slate-600">
            {["Nearby verified jobs", "Free job posting", "No commission"].map(
              (x) => (
                <span key={x} className="flex gap-2 items-center">
                  <CheckCircle2 size={17} className="text-wg-green" />
                  {x}
                </span>
              ),
            )}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute inset-10 rounded-[35%] bg-gradient-to-br from-emerald-500 to-blue-800 opacity-90" />
          <div className="relative rounded-[2.5rem] border border-white/80 bg-white/80 p-5 shadow-soft backdrop-blur">
            <div className="flex items-center justify-between rounded-2xl bg-white p-4 shadow-card">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/workingo-logo.png"
                  className="h-11 w-11 rounded-xl"
                />
                <div>
                  <b>Workingo</b>
                  <p className="text-xs text-slate-500">Work within reach.</p>
                </div>
              </div>
              <span className="pill">Verified</span>
            </div>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                ["W", "Workers"],
                ["E", "Employers"],
                ["S", "Students"],
              ].map(([i, l]) => (
                <div
                  key={l}
                  className="rounded-3xl bg-white p-4 text-center shadow-card"
                >
                  <div className="avatar">{i}</div>
                  <p className="mt-3 text-sm font-bold">{l}</p>
                </div>
              ))}
            </div>
            <div className="mt-5 rounded-3xl bg-wg-navy p-6 text-white">
              <b className="text-lg">Find work. Find talent.</b>
              <p className="mt-1 text-sm text-white/70">
                Fast, fair and free to use.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
function Mission() {
  return (
    <section id="mission" className="section">
      <div className="container-page">
        <Heading
          eyebrow="Our Mission"
          title="To build the country’s best job marketplace"
          copy="Our mission is to create the best job marketplace and portal app in the country — one where every worker finds real work quickly, and every employer finds the right person without a middleman in between."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {mission.map(([t, d, I], i) => (
            <article
              key={t}
              className="card bg-emerald-50/60 border-emerald-100"
            >
              <div className="icon-green">
                <I />
              </div>
              <span className="num">0{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Vision() {
  return (
    <section id="vision" className="section bg-slate-50">
      <div className="container-page">
        <Heading
          eyebrow="Our Vision"
          title="Finding your next job should take minutes, not months."
          copy="We see a future where every driver, electrician, rider, technician and helper carries their work record with them and is hired on merit alone."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_.95fr]">
          <div className="card">
            <div className="icon-blue">
              <Eye />
            </div>
            <p className="mt-6 text-lg leading-8">
              We want to onboard all types of personnel — Student, Gig workers,
              retired employees, artists, professionals, White and Blue Collar
              workers. Our app is fit for all and accommodative to everyone.
            </p>
            <h3 className="mt-8 border-t pt-7">
              Employers can hire someone for:
            </h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {[
                "Part time or Full time",
                "Short term contract or Long term contract",
                "Free / Paid Internships",
                "Full time employment",
              ].map((x) => (
                <li key={x} className="flex gap-2 text-sm font-semibold">
                  <CheckCircle2 className="text-wg-blue" size={18} />
                  {x}
                </li>
              ))}
            </ul>
          </div>
          <aside className="rounded-3xl bg-gradient-to-br from-wg-navy to-blue-800 p-8 text-white shadow-soft">
            <p className="eyebrow bg-white/10 border-white/10 text-emerald-200">
              Built for everyone
            </p>
            <h3 className="mt-5 text-3xl font-extrabold">
              One app. Every kind of worker.
            </h3>
            <p className="mt-4 leading-7 text-white/70">
              Workingo is designed to accommodate different work journeys and
              connect people to opportunities that fit them.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {audience.map(([t, I]) => (
                <div
                  key={t}
                  className="rounded-2xl border border-white/10 bg-white/10 p-4"
                >
                  <I className="text-emerald-300" size={22} />
                  <p className="mt-3 text-sm font-bold">{t}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
function Values() {
  return (
    <section id="values" className="section">
      <div className="container-page">
        <Heading
          eyebrow="Our Values"
          title="The principles behind a fairer hiring experience."
          copy="One platform that serves workers and employers with the same promise — fast, fair and free to use."
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {values.map(([t, d, I], i) => (
            <article key={t} className="card">
              <div className="flex justify-between">
                <div className="icon-green">
                  <I />
                </div>
                <span className="text-4xl font-extrabold text-slate-100">
                  0{i + 1}
                </span>
              </div>
              <h3>{t}</h3>
              <p>{d}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function Offer() {
  return (
    <section id="offer" className="section bg-slate-50">
      <div className="container-page">
        <Heading
          eyebrow="What We Offer"
          title="Fast, fair and free to use."
          copy="One platform that serves workers and employers with the same promise — fast, fair and free to use."
          center
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <article className="card bg-emerald-50 border-emerald-100">
            <div className="icon-green">
              <Users />
            </div>
            <span className="label">For Workers</span>
            <h3>Find work closer to you.</h3>
            <p>
              Nearby verified jobs, one tap apply. Reach out to employers
              directly via call.
            </p>
            <ul>
              {worker.map((x) => (
                <li key={x}>
                  <CheckCircle2 size={18} />
                  {x}
                </li>
              ))}
            </ul>
          </article>
          <article className="card bg-blue-50 border-blue-100">
            <div className="icon-blue">
              <BriefcaseBusiness />
            </div>
            <span className="label blue">For Employers</span>
            <h3>Hire without the middleman.</h3>
            <p>Free Job Posting / Listing with flexible hiring options.</p>
            <ul>
              {employer.map((x) => (
                <li key={x}>
                  <CheckCircle2 size={18} />
                  {x}
                </li>
              ))}
            </ul>
          </article>
        </div>
        <div className="mt-6 card">
          <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex gap-2 items-center">
                <Languages className="text-wg-blue" />
                <h3 className="m-0 text-xl">
                  Support in the language you work in.
                </h3>
              </div>
              <p>Currently available in the app: English, Hindi and Kannada.</p>
            </div>
            <div className="flex gap-2">
              <span className="language">English</span>
              <span className="language">हिंदी</span>
              <span className="language">ಕನ್ನಡ</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
function How() {
  return (
    <section id="how-it-works" className="section">
      <div className="container-page">
        <Heading
          eyebrow="How It Works"
          title="A simple path from opportunity to placement."
          copy="Keep the experience clear, direct and respectful for everyone."
          center
        />
        <div className="mt-12 grid gap-4 md:grid-cols-5">
          {steps.map(([n, t, d]) => (
            <article key={n} className="card">
              <span className="num">{n}</span>
              <h3>{t}</h3>
              <p>{d}</p>
              <CheckCircle2 className="mt-5 text-emerald-200" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
function CTA() {
  return (
    <section className="pb-8">
      <div className="container-page">
        <div className="rounded-[2rem] bg-gradient-to-r from-emerald-600 to-blue-800 p-8 text-white shadow-soft sm:p-12">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-bold uppercase tracking-[.18em] text-emerald-100">
                Workingo
              </p>
              <h2 className="mt-2 text-3xl font-extrabold">
                Work within reach. Dignity by design.
              </h2>
              <p className="mt-2 text-white/70">
                Join a fairer way to connect workers and employers.
              </p>
            </div>
            <a href="#contact" className="btn-light">
              Get the App <ArrowRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
function Contact() {
  const [f, setF] = useState({ name: "", email: "", phone: "", message: "" });
  const [s, setS] = useState("");
  const wa = import.meta.env.VITE_WHATSAPP_NUMBER || "";
  const submit = (e) => {
    e.preventDefault();
    if (Object.values(f).some((v) => !v.trim()))
      return setS("Please complete all fields.");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email))
      return setS("Please enter a valid email address.");
    if (wa) {
      const msg = encodeURIComponent(
        `Workingo enquiry\nName: ${f.name}\nEmail: ${f.email}\nPhone: ${f.phone}\nMessage: ${f.message}`,
      );
      window.open(
        `https://wa.me/${wa.replace(/\D/g, "")}?text=${msg}`,
        "_blank",
        "noopener,noreferrer",
      );
      setS("Your enquiry is ready to send on WhatsApp.");
    } else
      setS(
        "Enquiry validated. Configure VITE_WHATSAPP_NUMBER to enable WhatsApp delivery.",
      );
  };
  return (
    <section id="contact" className="section bg-slate-50">
      <div className="container-page grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
        <div>
          <Heading
            eyebrow="Contact"
            title="Let’s connect the right people."
            copy="Whether you are looking for work or looking to hire, reach out to Workingo."
          />
          <div className="mt-8 space-y-3">
            <a
              href={`mailto:${import.meta.env.VITE_CONTACT_EMAIL || "support@workingo.in"}`}
              className="contact-card"
            >
              <Mail />
              <div>
                <small>Email</small>
                <b>
                  {import.meta.env.VITE_CONTACT_EMAIL || "support@workingo.in"}
                </b>
              </div>
            </a>
            <a
              href={`tel:${import.meta.env.VITE_CONTACT_PHONE || "+910000000000"}`}
              className="contact-card"
            >
              <PhoneCall />
              <div>
                <small>Phone</small>
                <b>{import.meta.env.VITE_CONTACT_PHONE || "+91 00000 00000"}</b>
              </div>
            </a>
            <div className="contact-card">
              <MapPin />
              <div>
                <small>Address</small>
                <b>India</b>
              </div>
            </div>
          </div>
        </div>
        <form onSubmit={submit} className="card">
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ["name", "Name", "text", "Your name"],
              ["email", "Email", "email", "you@example.com"],
              ["phone", "Phone", "tel", "+91"],
            ].map(([k, l, t, p]) => (
              <label key={k}>
                {l}
                <input
                  type={t}
                  value={f[k]}
                  placeholder={p}
                  onChange={(e) => setF({ ...f, [k]: e.target.value })}
                />
              </label>
            ))}
          </div>
          <label className="mt-5 block">
            Message
            <textarea
              rows="5"
              value={f.message}
              onChange={(e) => setF({ ...f, message: e.target.value })}
              placeholder="Tell us how we can help..."
            />
          </label>
          {s && <p className="status">{s}</p>}
          <div className="mt-5 flex gap-3">
            <button className="btn-primary flex-1" type="submit">
              Send Enquiry <Send size={17} />
            </button>
            <a
              className="btn-outline flex-1"
              href={wa ? `https://wa.me/${wa.replace(/\D/g, "")}` : "#contact"}
              target={wa ? "_blank" : undefined}
              rel={wa ? "noreferrer" : undefined}
            >
              <Smartphone size={17} /> WhatsApp
            </a>
          </div>
        </form>
      </div>
    </section>
  );
}
function Footer() {
  return (
    <footer>
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/assets/workingo-logo.png"
              className="h-12 w-12 rounded-xl"
            />
            <b className="text-2xl">Workingo</b>
          </div>
          <p className="mt-5 text-sm leading-7 text-white/60">
            India’s best job marketplace. No commission. No middleman. Just real
            jobs and real people.
          </p>
        </div>
        {[
          [
            "Quick Links",
            ["Home", "Mission", "Vision", "Values", "What We Offer"],
          ],
          ["For Workers", ["Find Jobs", "How It Works", "Help & Support"]],
          ["For Employers", ["Post a Job", "How It Works", "Help & Support"]],
        ].map(([t, ls]) => (
          <div key={t}>
            <b>{t}</b>
            <ul className="mt-5 space-y-3">
              {ls.map((x) => (
                <li key={x}>
                  <a
                    href={`#${x === "Home" ? "home" : x === "Mission" ? "mission" : x === "Vision" ? "vision" : x === "Values" ? "values" : x === "What We Offer" ? "offer" : x === "How It Works" ? "how-it-works" : "contact"}`}
                  >
                    {x}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container-page border-t border-white/10 py-6 text-xs text-white/50 flex flex-col gap-2 sm:flex-row sm:justify-between">
        <span>© {new Date().getFullYear()} Workingo. All rights reserved.</span>
        <span>Privacy Policy &nbsp; | &nbsp; Terms & Conditions</span>
      </div>
    </footer>
  );
}
function Chatbot() {
  const [open, setOpen] = useState(false),
    [input, setInput] = useState(""),
    [msgs, setMsgs] = useState([
      {
        r: "a",
        t: "Hi! I’m Workingo AI. Ask me about services, how Workingo works, or who can use the platform.",
      },
    ]);
  const send = (q) => {
    q = q.trim();
    if (!q) return;
    setInput("");
    setMsgs((m) => [...m, { r: "u", t: q }, { r: "a", t: response(q) }]);
  };
  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="chat-launch"
        aria-label="Open Workingo AI Assistant"
      >
        {open ? (
          <X />
        ) : (
          <>
            <Sparkles size={18} />
            <span>Workingo AI</span>
          </>
        )}
      </button>
      {open && (
        <div className="chat">
          <div className="chat-head">
            <div className="flex gap-3 items-center">
              <Bot />
              <div>
                <b>Workingo AI</b>
                <small>Website assistant</small>
              </div>
            </div>
            <button onClick={() => setOpen(false)}>
              <X size={18} />
            </button>
          </div>
          <div className="chat-body">
            {msgs.map((m, i) => (
              <div key={i} className={m.r === "u" ? "msg user" : "msg"}>
                {m.t}
              </div>
            ))}
          </div>
          <div className="quick">
            {qa.slice(0, 3).map((x) => (
              <button key={x} onClick={() => send(x)}>
                {x}
              </button>
            ))}
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="chat-form"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Workingo AI..."
            />
            <button>
              <Send size={16} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Mission />
        <Vision />
        <Values />
        <Offer />
        <How />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <Chatbot />
    </>
  );
}

createRoot(document.getElementById("root")).render(<App />);
