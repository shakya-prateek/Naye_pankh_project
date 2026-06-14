import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowRight,
  BookOpen,
  HeartHandshake,
  Mail,
  MapPin,
  Menu,
  Phone,
  Users,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../components/Logo.jsx";
import Toast from "../components/Toast.jsx";
import VolunteerForm from "../components/VolunteerForm.jsx";

const work = [
  {
    number: "01",
    icon: BookOpen,
    title: "Education",
    text: "Mentoring, learning support, and access to resources that help young people move forward.",
  },
  {
    number: "02",
    icon: HeartHandshake,
    title: "Community care",
    text: "Ground-level initiatives shaped around what communities genuinely need.",
  },
  {
    number: "03",
    icon: Users,
    title: "Youth action",
    text: "A thoughtful space for young people to turn their time and skills into visible impact.",
  },
];

const reveal = {
  initial: { opacity: 0, y: 14 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5 },
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 5000);
    return () => clearTimeout(timer);
  }, [toast]);

  const navItems = [
    ["About", "#about"],
    ["Our work", "#work"],
    ["Volunteer", "#volunteer"],
    ["Contact", "#contact"],
  ];

  return (
    <div className="min-h-screen overflow-hidden bg-[#f6f3eb]">
      <Toast toast={toast} onClose={() => setToast(null)} />

      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#d9d7cf] bg-[#f6f3eb]/90 backdrop-blur-md">
        <div className="section-shell flex h-[72px] items-center justify-between">
          <a href="#home" aria-label="NayePankh home">
            <Logo />
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="text-sm font-medium text-[#596159] transition hover:text-ink"
              >
                {label}
              </a>
            ))}
            <Link
              to="/admin/login"
              className="border-b border-ink pb-1 text-sm font-semibold text-ink"
            >
              Admin login
            </Link>
          </nav>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="p-2 text-ink md:hidden"
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-[#d9d7cf] bg-[#f6f3eb] px-5 py-4 md:hidden">
            <div className="mx-auto flex max-w-7xl flex-col">
              {navItems.map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="border-b border-[#dedcd4] py-3 text-sm font-medium text-ink"
                >
                  {label}
                </a>
              ))}
              <Link to="/admin/login" className="pt-4 text-sm font-semibold text-brand-700">
                Admin login
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main>
        <section id="home" className="pt-[72px]">
          <div className="section-shell grid min-h-[720px] items-center gap-14 py-16 lg:grid-cols-[1.25fr_.75fr]">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
            >
              <span className="eyebrow">People helping people, since 2021</span>
              <h1 className="mt-8 max-w-4xl font-editorial text-[4.1rem] leading-[0.97] tracking-[-0.035em] text-ink sm:text-[5.5rem] lg:text-[7rem]">
                Your time can
                <span className="block italic text-brand-600">change a story.</span>
              </h1>
              <div className="mt-9 flex max-w-2xl flex-col gap-7 border-t border-[#cbc9c0] pt-7 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-md text-base leading-7 text-[#616961]">
                  Join NayePankh Foundation and use what you know to support
                  education, care, and opportunity.
                </p>
                <a
                  href="#volunteer"
                  className="inline-flex shrink-0 items-center justify-center gap-3 rounded-full bg-ink px-6 py-3.5 text-sm font-bold text-white transition hover:bg-brand-700"
                >
                  Join us <ArrowRight size={16} />
                </a>
              </div>
            </motion.div>

            <motion.aside
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="relative mx-auto w-full max-w-md"
            >
              <div className="aspect-square rounded-full bg-[#dce6d9] p-10 sm:p-14">
                <div className="flex h-full flex-col justify-between">
                  <ArrowDownRight className="ml-auto text-brand-700" size={30} strokeWidth={1.4} />
                  <p className="font-editorial text-3xl leading-tight text-ink sm:text-4xl">
                    “Change starts quietly, with someone choosing to show up.”
                  </p>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">
                    NayePankh community
                  </p>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-3 rounded-full bg-[#d97757] px-5 py-3 text-sm font-bold text-white sm:left-0">
                180+ active volunteers
              </div>
            </motion.aside>
          </div>
        </section>

        <section id="about" className="bg-ink py-24 text-white sm:py-32">
          <div className="section-shell grid gap-14 lg:grid-cols-[.45fr_1.55fr]">
            <motion.div {...reveal}>
              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#a9c4ae]">
                About NayePankh
              </span>
            </motion.div>
            <motion.div {...reveal}>
              <h2 className="max-w-4xl font-editorial text-4xl leading-[1.08] text-white sm:text-6xl">
                We believe care should be practical, local, and built to last.
              </h2>
              <div className="mt-12 grid gap-8 border-t border-white/20 pt-8 text-sm leading-7 text-white/65 sm:grid-cols-2">
                <p>
                  We are a youth-led nonprofit working to make education and
                  opportunity more accessible. Every initiative begins by
                  listening before acting.
                </p>
                <p>
                  Our volunteers bring different abilities to one shared
                  purpose: helping communities move forward with dignity and
                  confidence.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="work" className="py-24 sm:py-32">
          <div className="section-shell">
            <motion.div {...reveal} className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <div>
                <span className="eyebrow">Where we focus</span>
                <h2 className="mt-5 font-editorial text-5xl leading-none text-ink sm:text-6xl">
                  Work that stays human.
                </h2>
              </div>
              <p className="max-w-sm text-sm leading-7">
                Clear programs, honest relationships, and progress that can be
                felt in everyday life.
              </p>
            </motion.div>

            <div className="mt-16 border-t border-[#c9c7be]">
              {work.map(({ number, icon: Icon, title, text }, index) => (
                <motion.article
                  key={title}
                  {...reveal}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className="grid gap-5 border-b border-[#c9c7be] py-8 sm:grid-cols-[.2fr_.15fr_.65fr] sm:items-center"
                >
                  <span className="text-xs font-bold tracking-[0.18em] text-brand-700">
                    {number}
                  </span>
                  <Icon size={24} strokeWidth={1.5} className="text-brand-700" />
                  <div className="grid gap-3 md:grid-cols-2 md:items-center">
                    <h3 className="font-editorial text-3xl text-ink">{title}</h3>
                    <p className="max-w-md text-sm leading-7">{text}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="volunteer" className="border-y border-[#d7d4ca] bg-[#ebe7dc] py-24 sm:py-32">
          <div className="section-shell grid gap-14 lg:grid-cols-[.55fr_1.45fr]">
            <motion.div {...reveal}>
              <span className="eyebrow">Become a volunteer</span>
              <h2 className="mt-6 font-editorial text-5xl leading-[1.02] text-ink sm:text-6xl">
                There is room for what you bring.
              </h2>
              <p className="mt-7 max-w-sm text-sm leading-7">
                Share your interests and availability. Our team will connect
                you with work that suits your skills.
              </p>
              <p className="mt-10 border-t border-[#c9c6bb] pt-5 text-xs font-medium uppercase tracking-[0.14em] text-[#777d76]">
                Takes about three minutes
              </p>
            </motion.div>

            <motion.div {...reveal} className="border-l border-[#c9c6bb] lg:pl-14">
              <div className="mb-8 flex items-end justify-between border-b border-[#c9c6bb] pb-5">
                <h3 className="font-editorial text-3xl text-ink">Your details</h3>
                <span className="hidden text-xs text-[#777d76] sm:block">All fields required</span>
              </div>
              <VolunteerForm onToast={setToast} />
            </motion.div>
          </div>
        </section>

        <footer id="contact" className="bg-[#f6f3eb] py-14">
          <div className="section-shell">
            <div className="grid gap-12 border-b border-[#cfcdc4] pb-12 md:grid-cols-[1fr_1.3fr]">
              <div>
                <Logo />
                <p className="mt-5 max-w-xs text-sm leading-7">
                  Small actions, shared purpose, lasting change.
                </p>
              </div>
              <div className="grid gap-7 sm:grid-cols-3">
                {[
                  [Mail, "Email", "contact@nayepankh.org"],
                  [Phone, "Phone", "+91 98765 43210"],
                  [MapPin, "Based in", "India"],
                ].map(([Icon, label, value]) => (
                  <div key={label}>
                    <Icon size={17} strokeWidth={1.6} className="text-brand-700" />
                    <p className="mt-4 text-[10px] font-bold uppercase tracking-[0.18em] text-[#868b84]">
                      {label}
                    </p>
                    <p className="mt-2 break-words text-sm font-semibold text-ink">{value}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3 pt-6 text-xs text-[#858a83] sm:flex-row sm:justify-between">
              <p>© {new Date().getFullYear()} NayePankh Foundation</p>
              <p>Made for people who choose to care.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
