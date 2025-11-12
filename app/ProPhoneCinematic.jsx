"use client";



import React, { useEffect, useMemo, useRef, useState } from "react";

import {
  Phone,
  Zap,
  Shield,
  TrendingUp,
  Users,
  Clock,
  ChevronRight,
  Star,
  Sparkles,
  Calendar as CalendarIcon,
  AlertTriangle,
  Wrench,
  Target,
  Check,
  FileDown,
  Calculator,
  PlayCircle,
  BadgeCheck,
  Menu,
  X,
} from "lucide-react";

const HERO_VIDEO_SRC =
  "/assets/robotic-hand.mp4";
const HERO_POSTER_SRC =
  "/assets/Generated-Image-November-11-2025-10_06PM.jpg";

const GradientSpacer = () => (
  <section
    aria-hidden="true"
    className="relative py-12 sm:py-16 lg:py-20 overflow-hidden"
  >
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#1B1C2F] to-transparent opacity-80" />
    <div className="relative mx-auto max-w-5xl h-px bg-white/15 rounded-full" />
  </section>
);

const FlowCtaBlock = ({
  eyebrow,
  title,
  subtitle,
  primaryLabel = "Termin sichern",
  secondaryLabel = "Oder kurz Rückruf anfordern",
  secondaryHref = "#kontakt",
  primaryClass = "",
  secondaryClass = "",
}) => (
  <section className="px-4 sm:px-6 md:px-10 py-10">
    <div className="max-w-4xl mx-auto rounded-3xl border border-white/10 bg-gradient-to-r from-[#101528] via-[#1A1F35] to-[#0A0F1F] px-6 py-10 text-center shadow-[0_25px_60px_rgba(0,0,0,0.45)]">
      {eyebrow && (
        <p className="text-xs font-light uppercase tracking-[0.4em] text-gold mb-3">
          {eyebrow}
        </p>
      )}
      <h3 className="text-[30px] sm:text-[38px] font-black text-white mb-4 leading-tight">
        {title}
      </h3>
      <p className="text-base sm:text-lg text-gray-300 mb-6 max-w-2xl mx-auto">
        {subtitle}
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <a href="#kalender" className={`${primaryClass} w-full sm:w-auto justify-center`}>
          {primaryLabel}
        </a>
        {secondaryLabel && (
          <a href={secondaryHref} className={`${secondaryClass} w-full sm:w-auto justify-center`}>
            {secondaryLabel}
          </a>
        )}
      </div>
    </div>
  </section>
);

export default function ProPhoneCinematic() {

  const [scrollY, setScrollY] = useState(0);

  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const [currentMonth, setCurrentMonth] = useState(() => {

    const now = new Date();

    return new Date(now.getFullYear(), now.getMonth(), 1);

  });

  const [selectedDate, setSelectedDate] = useState(null);

  const [showSavingsModal, setShowSavingsModal] = useState(false);

  const [teamSize, setTeamSize] = useState(10);

  const [showReward, setShowReward] = useState(false);

  const [email, setEmail] = useState("");

  const [offerRequested, setOfferRequested] = useState(false);

  const [tariffLoss, setTariffLoss] = useState(0);

  const [roiSpend, setRoiSpend] = useState(1200);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [allowMotion, setAllowMotion] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const heroVideoRef = useRef(null);

  const offerDeadline = useMemo(

    () => new Date("2025-12-31T23:59:59"),

    []

  );

  const getTimeLeft = () => {

    const diff = offerDeadline.getTime() - Date.now();

    if (diff <= 0) {

      return { days: 0, hours: 0, minutes: 0, seconds: 0 };

    }

    return {

      days: Math.floor(diff / (1000 * 60 * 60 * 24)),

      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),

      minutes: Math.floor((diff / (1000 * 60)) % 60),

      seconds: Math.floor((diff / 1000) % 60),

    };

  };

  const [timeLeft, setTimeLeft] = useState(getTimeLeft());
  const stickyHeaderVisible = scrollY > 300;



  useEffect(() => {

    if (typeof window === "undefined") return;

    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const handleChange = (event) => setAllowMotion(!event.matches);

    setAllowMotion(!mediaQuery.matches);

    if (mediaQuery.addEventListener) {

      mediaQuery.addEventListener("change", handleChange);

    } else {

      mediaQuery.addListener(handleChange);

    }

    return () => {

      if (mediaQuery.removeEventListener) {

        mediaQuery.removeEventListener("change", handleChange);

      } else {

        mediaQuery.removeListener(handleChange);

      }

    };

  }, []);

  useEffect(() => {
    const video = heroVideoRef.current;
    if (!video) return;
    if (allowMotion) {
      const playPromise = video.play();
      if (playPromise && typeof playPromise.then === "function") {
        playPromise.catch(() => {});
      }
    } else {
      video.pause();
    }
  }, [allowMotion]);



  useEffect(() => {

    const handleScroll = () => setScrollY(window.scrollY);

    const timer = setTimeout(() => setShowSavingsModal(true), 8000);

    window.addEventListener("scroll", handleScroll, { passive: true });

    let handleMouse;

    if (allowMotion) {

      handleMouse = (event) => setMousePosition({ x: event.clientX, y: event.clientY });

      window.addEventListener("mousemove", handleMouse, { passive: true });

    }

    return () => {

      window.removeEventListener("scroll", handleScroll);

      if (handleMouse) {

        window.removeEventListener("mousemove", handleMouse);

      }

      clearTimeout(timer);

    };

  }, [allowMotion]);

  useEffect(() => {

    const handleResize = () => {

      if (window.innerWidth >= 768) {

        setIsMenuOpen(false);

      }

    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);

  }, []);

  useEffect(() => {

    if (!stickyHeaderVisible) {

      setIsMenuOpen(false);

    }

  }, [stickyHeaderVisible]);



  useEffect(() => {

    let frame;

    const duration = 2000;

    let start;



    const animate = (timestamp) => {

      if (!start) start = timestamp;

      const progress = Math.min((timestamp - start) / duration, 1);

      setTariffLoss(Math.floor(progress * 5040));

      if (progress < 1) {

        frame = requestAnimationFrame(animate);

      }

    };



    frame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(frame);

  }, []);



  useEffect(() => {

    const interval = setInterval(() => {

      setTimeLeft(getTimeLeft());

    }, 1000);

    return () => clearInterval(interval);

  }, [offerDeadline]);



  const particles = useMemo(() => {

    if (!allowMotion) return [];

    const pseudoRandom = (seed) => {

      const val = Math.sin(seed) * 10000;

      return val - Math.floor(val);

    };

    return Array.from({ length: 12 }).map((_, index) => ({

      left: `${pseudoRandom(index * 3 + 1) * 100}%`,

      top: `${pseudoRandom(index * 3 + 2) * 100}%`,

      delay: `${pseudoRandom(index * 3 + 3) * 4}s`,

      duration: `${5 + pseudoRandom(index * 3 + 4) * 6}s`,

    }));

  }, [allowMotion]);



  const monthLabel = currentMonth.toLocaleDateString("de-DE", {

    month: "long",

    year: "numeric",

  });

  const daysInMonth = new Date(

    currentMonth.getFullYear(),

    currentMonth.getMonth() + 1,

    0

  ).getDate();

  const firstWeekday =

    (new Date(

      currentMonth.getFullYear(),

      currentMonth.getMonth(),

      1

    ).getDay() +

      6) %

    7; // Monday = 0



  const problems = [

    {

      icon: AlertTriangle,

      title: "Tarifdschungel",

      hook: "Sie zahlen jeden Monat – aber wissen Sie wirklich, wofür?",

      story:

        "78 % der Geschäftskunden überzahlen durchschnittlich 420 € pro Monat für ungenutzte Leistungen.",

      storyDetail: "Das sind 5.040 € pro Jahr – direkt aus Ihrer Kasse.",

      statLabel: "Verlust pro Jahr",

      statDetail:

        "durch Doppelbuchungen, Aktivierungsgebühren und nicht genutzte Optionen.",

      dynamicCounter: true,

      solution: "Vollständige Transparenz. Jeden Monat. Für immer.",

      before: "Vorher: 12-seitige Rechnung voller kryptischer Kürzel.",

      after: "Nachher: 1 Dashboard, jede Position erklärbar.",

      bonus: "Animated Counter verstärkt die Verlust-Aversion.",

    },

    {

      icon: Wrench,

      title: "Tech-Chaos",

      hook: "Systemausfall zur falschen Zeit? Schon 18 Minuten Stillstand kosten Aufträge.",

      story:

        "42 % aller Support-Tickets erreichen den Anbieter erst nach 18 Stunden Wartezeit.",

      storyDetail:

        "Währenddessen verlieren Teams Produktivität, Projekte und Kundenvertrauen.",

      statLabel: "Notfall-Einsätze",

      statValue: "18/Jahr",

      statDetail: "kritische Störungen pro Durchschnittsunternehmen.",

      solution: "24/7 Eskalationspfad – Reaktion in < 15 Minuten.",

      before: "Vorher: Hotline-Warteschleife, Ticketnummer, hoffen.",

      after: "Nachher: Direkter Zugriff auf unser Einsatzteam + Live-Monitoring.",

      bonus: "Wir alerten, bevor Ihre Kunden etwas merken.",

    },

    {

      icon: Target,

      title: "Verpasste Chancen",

      hook: "Während Sie liefern, verhandelt der Wettbewerb bessere Konditionen.",

      story:

        "Jedes Quartal erscheinen neue Business-Tarife – 63 % erfahren erst davon, wenn der Vertrag verlängert wird.",

      storyDetail:

        "Die Folge: verpasste Einsparungen und fehlende Features, die Wachstum bremsen.",

      statLabel: "Verpasste Optimierungen",

      statValue: "3x/Jahr",

      statDetail: "durchschnittlich nicht genutzte Tarifwechsel pro Unternehmen.",

      solution: "Proaktive Optimierung – wir melden uns, bevor ein besserer Tarif live geht.",

      before: "Vorher: Anbieter meldet sich nur bei Preiserhöhungen.",

      after: "Nachher: ProPhone ruft an, bevor ein Cent zu viel abgebucht wird.",

      bonus: "Exklusive Alerts & Benchmarks aus 500+ Projekten.",

    },

  ];



  const services = [

    {

      icon: Phone,

      title: "Mobilfunk Elite",

      desc: "Premium-Tarife für Geschäftskunden.",

      features: ["Unbegrenzte Business-Daten", "eSIM & Multi-SIM inklusive"],

    },

    {

      icon: Zap,

      title: "Blitz-Optimierung",

      desc: "Automatische Tarifanpassung.",

      features: ["Tarif-Monitoring in Echtzeit", "Automatischer Wechsel mit Freigabe"],

    },

    {

      icon: Shield,

      title: "Fortress Support",

      desc: "Unzerstörbarer 24/7 Service.",

      features: ["Echte Menschen, 24/7 erreichbar", "Eskalation binnen 15 Minuten"],

    },

    {

      icon: TrendingUp,

      title: "Profit Maximizer",

      desc: "Nachweisbare Kostenreduktion.",

      features: ["Monatliche Savings-Reports", "Benchmarking mit 500+ Projekten"],

    },

    {

      icon: Users,

      title: "Team Solutions",

      desc: "Skalierbare Lösungen für Teams.",

      features: ["Rollouts für 5 bis 5.000 Nutzer", "Onboarding & Device-Management"],

    },

    {

      icon: Clock,

      title: "Time Saver",

      desc: "Automatisierte Verwaltung.",

      features: ["Vertragsverwaltung & Kündigungen", "Automatisierte Rechnungsprüfung"],

    },

  ];





  const testimonials = [
    {
      text: "ProPhone hat unsere Mobilfunkkosten um 47 % gesenkt - und das innerhalb von sechs Monaten.",
      author: "Sarah M.",
      role: "CEO, TechStyle Boutique",
      avatar: "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=facearea&w=200&h=200&q=80",
      verifiedSince: "seit 2021",
      caseLink: "#case-sarah",
      caseLabel: "Ihre Erfolgs-Story lesen",
    },
    {
      text: "Der 24/7 Support ist real. Malik half uns nachts um drei - und hielt unsere Produktion am Laufen.",
      author: "Thomas K.",
      role: "Geschäftsführer, Kornfeld GmbH",
      avatar: "https://images.unsplash.com/photo-1502767089025-6572583495b4?auto=format&fit=facearea&w=200&h=200&q=80",
      verifiedSince: "seit 2019",
      caseLink: "#case-thomas",
      caseLabel: "3-Minuten-Fallstudie",
    },
    {
      text: "Sie rufen an, bevor ich weiß, dass ein Problem existiert. Das ist echte Proaktivität.",
      author: "Anna L.",
      role: "Inhaberin, Rosenrot Floristik",
      avatar: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=facearea&w=200&h=200&q=80",
      verifiedSince: "seit 2022",
      caseLink: "#case-anna",
      caseLabel: "Story lesen (PDF, 3 Min)",
    },
  ];

  const cardBaseClass =
    "p-6 rounded-2xl border border-[#1F2A44]/50 bg-gradient-to-br from-[#0A0F1F] via-[#14172C] to-[#06070F] flex flex-col gap-4 text-white transition-shadow duration-300 hover:border-[var(--gold-500)] hover:shadow-[0_25px_55px_rgba(0,0,0,0.45)]";
  const iconRingClass =
    "w-12 h-12 rounded-full bg-[#003366]/40 text-gold flex items-center justify-center shadow-inner shadow-[#003366]/60";
  const primaryCtaClass =
    "inline-flex min-w-[280px] min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--gold-500)] px-6 py-4 text-xl font-bold tracking-[1px] text-[#1C1C1C] shadow-[0_15px_35px_rgba(0,0,0,0.25)] transition duration-200 hover:bg-[var(--gold-400)] hover:shadow-[0_18px_40px_rgba(0,0,0,0.3)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#66B2FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0E27]";
  const primaryCtaCompactClass =
    "inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[var(--gold-500)] px-6 py-3 text-base font-semibold tracking-[0.5px] text-[#1C1C1C] shadow-[0_10px_25px_rgba(0,0,0,0.25)] transition duration-200 hover:bg-[var(--gold-400)] hover:shadow-[0_15px_35px_rgba(0,0,0,0.35)] active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#66B2FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0E27]";
  const secondaryLinkGlassClass =
    "inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#13213A]/80 px-5 py-3 text-base font-semibold text-white border border-white/10 transition hover:bg-[#1C2B4C]/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#66B2FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0A0E27]";

  const socialProofHighlights = [
    {
      icon: Shield,
      label: "Authority",
      title: "Von Telekom-Insidern gegründet",
      description: "20 Jahre Carrier-Erfahrung, direkte Eskalationspfade und Premium-Zugänge.",
    },
    {
      icon: Star,
      label: "Award",
      title: "Deutscher Digitalpreis 2024",
      description: "Auszeichnung für Innovation & Service-Design in der Telekommunikation.",
    },
    {
      icon: TrendingUp,
      label: "Impact",
      title: "12 Mio. € Einsparungen realisiert",
      description: "Messbare Ergebnisse aus 500+ Projekten mit Mittelstand & Enterprise.",
    },
    {
      icon: Users,
      label: "Zufriedenheit",
      title: "98,7% Kundenzufriedenheit",
      description: "Verifiziert auf Trustpilot (4,9★) und laufende NPS-Auswertungen.",
    },
  ];

  const caseStudies = [
    {
      icon: Target,
      label: "Case Study",
      title: "Bäckerei Müller spart 67% in 90 Tagen",
      description: "Transparente Rechnung, Tarif-Bundles und Prior-Support für 48 Mitarbeitende.",
      result: "67% weniger Kosten",
    },
    {
      icon: Zap,
      label: "Case Study",
      title: "SaaS-Startup spart 312€ pro Mitarbeiter",
      description: "Automatisierte Tarifanpassung, Device-Flottenpflege und 24/7 Tech-Support.",
      result: "312€ pro Seat",
    },
  ];

  const heroStats = [

    { label: "SUPPORT", value: "24/7" },

    { label: "KUNDEN", value: "500+" },

    { label: "ERSPARNIS", value: "47 %" },

  ];

  const navLinks = [
    { label: "Services", href: "#leistungen" },
    { label: "Über Uns", href: "#ueber-uns" },
    { label: "FAQ", href: "#faq" },
  ];


  const faqEntries = [
    {
      question: "Wie viel kann ich mit ProPhone durchschnittlich sparen?",
      answer:
        "Unsere Kunden reduzieren ihre Mobilfunkkosten im Schnitt um 47 Prozent, weil wir Tarife monatlich optimieren und ungenutzte Optionen entfernen.",
    },
    {
      question: "Wie schnell bekomme ich Unterstützung bei einem Problem?",
      answer:
        "Unser 24/7-Eskalationspfad reagiert in weniger als 15 Minuten und sorgt dafür, dass kritische Leitungen sofort stabilisiert werden.",
    },
    {
      question: "Brauche ich interne Ressourcen für den Wechsel?",
      answer:
        "Nein. Wir koordinieren den kompletten Wechselprozess, inklusive Vertragsprüfung, Anbieterwechsel und laufender Optimierung.",
    },
  ];

  const organizationSchema = {
    "@type": "Organization",
    name: "ProPhone",
    url: "https://prophone.de",
    logo: "https://prophone.de/logo.png",
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+49-123-456-789",
        contactType: "customer service",
        availableLanguage: ["de", "en"],
      },
    ],
  };

  const localBusinessSchema = {
    "@type": "LocalBusiness",
    name: "ProPhone",
    image: "https://prophone.de/prophone-hero.png",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Torstraße 123",
      addressLocality: "Berlin",
      postalCode: "10115",
      addressCountry: "DE",
    },
    telephone: "+49-123-456-789",
  };

  const breadcrumbSchema = {
    "@type": "BreadcrumbList",
    itemListElement: navLinks.map((link, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: link.label,
      item: `https://prophone.de/${link.href.replace("#", "")}`,
    })),
  };

  const faqSchema = {
    "@type": "FAQPage",
    mainEntity: faqEntries.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  const reviewSchema = {
    "@type": "ItemList",
    itemListElement: testimonials.map((testimonial, index) => ({
      "@type": "Review",
      position: index + 1,
      author: {
        "@type": "Person",
        name: testimonial.author,
      },
      reviewBody: testimonial.text,
      itemReviewed: {
        "@type": "Product",
        name: "ProPhone Mobilfunkservice",
      },
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
        bestRating: "5",
      },
    })),
  };

  const schemaGraph = {
    "@context": "https://schema.org",
    "@graph": [organizationSchema, localBusinessSchema, breadcrumbSchema, faqSchema, reviewSchema],
  };



  const gotoPrevMonth = () =>

    setCurrentMonth(

      (current) => new Date(current.getFullYear(), current.getMonth() - 1, 1)

    );

  const gotoNextMonth = () =>

    setCurrentMonth(

      (current) => new Date(current.getFullYear(), current.getMonth() + 1, 1)

    );



  const isToday = (day) => {

    const today = new Date();

    return (

      today.getDate() === day &&

      today.getMonth() === currentMonth.getMonth() &&

      today.getFullYear() === currentMonth.getFullYear()

    );

  };



  const handleSelectDate = (day) => {

    setSelectedDate(

      new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day)

    );

  };



  const handleTeamSizeChange = (event) => {

    setTeamSize(Number(event.target.value));

    setShowReward(true);

  };



  const estimatedSavings = teamSize * 80;

  const estimatedRoi = Math.max(Math.round(roiSpend * 0.47), 0);



  return (

    <div className="bg-[#0A0E27] text-white overflow-hidden scroll-smooth">

      {/* // === SECTION: Navigation === */}
      <header

        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${

          stickyHeaderVisible

            ? "bg-[#05071a]/95 border-b border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.45)] backdrop-blur"

            : "bg-gradient-to-r from-[#03050d]/90 via-[#07142f]/85 to-[#03050d]/90 border-b border-white/5 backdrop-blur"

        }`}

      >

        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 md:px-8 py-4">

          <a

            href="#home"

            className="text-lg font-black tracking-widest relative group text-white"

          >

            <span className="absolute -inset-1 rounded-full bg-gradient-to-r from-[var(--gold-600)] to-[var(--gold-300)] opacity-30 blur transition group-hover:opacity-60 shadow-gold" />

            <span className="relative bg-gradient-to-r from-[var(--gold-600)] via-[var(--gold-500)] to-[var(--gold-300)] bg-clip-text text-transparent">

              PROPHONE

            </span>

          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm text-gray-300">

            {navLinks.map((link) => (

              <a

                key={link.label}

                href={link.href}

                className="relative text-gray-300 hover:text-[var(--gold-400)] transition group"

              >

                {link.label}

                <span className="absolute -bottom-1 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[var(--gold-400)] to-transparent opacity-0 transition group-hover:opacity-100" />

              </a>

            ))}

          </nav>

          <div className="hidden md:flex items-center gap-4">

            <a
              href="#kalender"
              className={`${primaryCtaCompactClass} w-auto`}
            >

              Jetzt buchen

              <ChevronRight className="w-4 h-4" />

            </a>

          </div>

          <button

            type="button"

            className="md:hidden inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-white/20 p-3 text-white"

            aria-label="Menü öffnen"

            aria-expanded={isMenuOpen}

            onClick={() => setIsMenuOpen((prev) => !prev)}

          >

            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}

          </button>

        </div>

      </header>

      <div

        className={`fixed inset-0 z-40 md:hidden transition ${

          isMenuOpen ? "visible opacity-100" : "invisible opacity-0"

        }`}

      >

        <div

          className="absolute inset-0 bg-black/70"

          onClick={() => setIsMenuOpen(false)}

        />

        <div

          className={`absolute top-0 left-0 h-full w-64 bg-[#003366] text-white p-6 flex flex-col gap-6 transform transition-transform duration-300 ${

            isMenuOpen ? "translate-x-0" : "-translate-x-full"

          }`}

        >

          <div className="flex items-center justify-between">

            <span className="font-bold tracking-[0.3em] text-gold">PROPHONE</span>

            <button

              type="button"

              aria-label="Menü schließen"

              onClick={() => setIsMenuOpen(false)}

            >

              <X className="w-5 h-5 text-white" />

            </button>

          </div>

          <nav className="flex flex-col gap-4 text-sm">

            {navLinks.map((link) => (

              <a

                key={link.label}

                href={link.href}

                onClick={() => setIsMenuOpen(false)}

                className="text-white/80 hover:text-[var(--gold-400)] transition"

              >

                {link.label}

              </a>

            ))}

          </nav>

          <div className="mt-auto">

            <a
              href="#kalender"
              onClick={() => setIsMenuOpen(false)}
              className={`${primaryCtaCompactClass} w-full justify-center`}
            >

              Jetzt buchen

              <ChevronRight className="w-4 h-4" />

            </a>

          </div>

        </div>

      </div>



      <div

        className="fixed w-96 h-96 rounded-full pointer-events-none z-40 mix-blend-screen"
        style={{
          background:
            "radial-gradient(circle, rgba(255,215,0,0.18) 0%, transparent 70%)",

          left: mousePosition.x - 192,

          top: mousePosition.y - 192,

          transition: "transform 0.1s",

        }}

      />


      <main className="pt-24">

      {/* // === SECTION: Hero === */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden py-20 md:py-24"
      >
        <div className="absolute inset-0 pointer-events-none">
          <video
            className="hidden sm:block w-full h-full object-cover"
            ref={heroVideoRef}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={HERO_POSTER_SRC}
            aria-hidden="true"
          >
            <source src={HERO_VIDEO_SRC} type="video/mp4" />
          </video>
          <div
            className="sm:hidden w-full h-full bg-center bg-cover"
            style={{ backgroundImage: `url(${HERO_POSTER_SRC})` }}
            aria-hidden="true"
          />
          <div className="absolute inset-0 bg-black/40" aria-hidden="true" />
        </div>

        <div className="absolute top-6 right-6 z-30 flex">
          <button
            type="button"
            aria-pressed={!allowMotion}
            aria-label={allowMotion ? "Animation pausieren" : "Animation fortsetzen"}
            onClick={() => setAllowMotion((prev) => !prev)}
            className="min-h-[48px] rounded-full border border-white/30 bg-[#0A0F1F]/70 px-5 py-2 text-sm font-semibold text-white shadow-lg backdrop-blur focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#66B2FF]"
          >
            {allowMotion ? "Animation pausieren" : "Animation fortsetzen"}
          </button>
        </div>

        <div className="absolute inset-0 opacity-30">

          <div

            className="absolute inset-0"

            style={{

              backgroundImage:

                "linear-gradient(rgba(0,51,102,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(0,51,102,0.25) 1px, transparent 1px)",

              backgroundSize: "50px 50px",

              transform: allowMotion ? `translateY(${scrollY * 0.5}px)` : undefined,

            }}

          />

        </div>



        <div className="absolute inset-0 pointer-events-none">

          {allowMotion &&

            particles.map((particle, index) => (

              <div

                key={index}

                className="absolute w-1 h-1 bg-[var(--gold-400)] rounded-full animate-float"

                style={{

                  left: particle.left,

                  top: particle.top,

                  animationDelay: particle.delay,

                  animationDuration: particle.duration,

                }}

              />

            ))}

        </div>



        <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">

          <div className="max-w-3xl mx-auto space-y-10">
            <h1 className="text-[44px] sm:text-[60px] md:text-[80px] font-black leading-[1.15] tracking-[1px] text-transparent">
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(110deg, #b8901c 0%, #d4af37 45%, #f1d97a 70%, #e4c86b 100%)",
                }}
              >
                47% weniger
              </span>{" "}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    "linear-gradient(120deg, #d4af37 0%, #e4c86b 40%, #f1d97a 60%, #b8901c 100%)",
                }}
              >
                Mobilfunkkosten. Garantiert.
              </span>
            </h1>

            <p className="text-[18px] sm:text-[22px] md:text-[26px] font-light text-[#E0E0E0] leading-relaxed">

              Wir analysieren jede Leitung, optimieren Tarife proaktiv und begleiten Ihr Team ohne Wartezeit durch den kompletten Mobilfunkalltag.

            </p>

            <div className="flex justify-center">

              <a href="#kalender" className={`${primaryCtaClass} min-w-[220px] justify-center`}>

                Termin sichern

                <ChevronRight className="w-6 h-6" />

              </a>

            </div>

            <p className="text-sm text-gray-300">

              24/7 Erreichbarkeit, persönlicher Ansprechpartner und transparente Einspargarantie.

            </p>

          </div>

        </div>

      </section>



      <section

        aria-label="Kennzahlen und Leistungsversprechen"

        className="border-t border-white/10 bg-gradient-to-b from-[#05071A] via-[#11152A] to-[#05071A] py-12 px-6"

      >

        <div className="max-w-6xl mx-auto space-y-10 text-center">

          <div className="flex flex-wrap justify-center gap-4 text-xs sm:text-sm text-gray-400 font-light">

            <span className="text-gold font-semibold">500+ Unternehmen vertrauen ProPhone</span>

            <span>98,7 % Zufriedenheit</span>

            <span>24/7 Support</span>

            <span>TÜV-zertifizierte Sicherheit</span>

          </div>



          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-gray-200">

            {heroStats.map((stat) => (

              <div

                key={stat.label}

                className="border rounded-xl p-6 backdrop-blur-sm bg-white/5"

                style={{ borderColor: "var(--gold-500)" }}

              >

                <div className="text-4xl font-semibold text-gold">

                  {stat.value}

                </div>

                <div className="text-xs tracking-widest text-gray-400">

                  {stat.label}

                </div>

              </div>

            ))}

          </div>



          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8 text-left text-gray-200">

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3">

              <p className="text-sm uppercase tracking-widest text-gold mb-2 font-light">

                Was wir liefern

              </p>

              <p className="text-[18px]">

                Maßgeschneiderte Mobilfunk- & IT-Tarife mit proaktiver Betreuung.

              </p>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3">

              <p className="text-sm uppercase tracking-widest text-gold mb-2 font-light">

                Warum es hilft

              </p>

              <p className="text-[18px]">

                Mehr Gewinn, weniger Ausfälle, ein Ansprechpartner für alles.

              </p>

            </div>

            <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-3">

              <p className="text-sm uppercase tracking-widest text-gold mb-2 font-light">

                Dein nächster Schritt

              </p>

              <p className="text-[18px]">

                20-Minuten-Klarheitscall buchen und wir übernehmen den Rest.

              </p>

            </div>

          </div>

        </div>

      </section>

      <FlowCtaBlock
        eyebrow="Problem erkannt?"
        title="Stoppen Sie Ihre teuersten Leitungen in 20 Minuten"
        subtitle="Wir rechnen Ihre aktuelle Mobilfunkrechnung live durch und zeigen, wo bis zu 47 % Einsparung realistisch sind."
        primaryLabel="Kosten-Check buchen"
        primaryClass={primaryCtaClass}
        secondaryClass={secondaryLinkGlassClass}
      />

      <GradientSpacer />



      {/* // === SECTION: Risikoanalyse === */}
      <section className="relative py-20 md:py-24 px-4 sm:px-6 md:px-10" id="leistungen">

        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0E27] via-[#003366] to-[#0A0E27]" />

        <div className="relative z-10 max-w-7xl mx-auto">

          <div className="text-center mb-16 space-y-4">

            <p className="text-xs font-light uppercase tracking-[0.4em] text-gold">

              Gefahrenradar

            </p>

            <h2 className="text-[40px] md:text-[48px] font-bold tracking-[1px]">

              DER FEIND

            </h2>

            <p className="text-[18px] text-gray-400">

              Probleme, die Ihr Business zurückhalten.

            </p>

            <p className="text-[16px] text-gray-300 max-w-3xl mx-auto">

              Das sind die häufigsten Probleme, die unsere Partner kennen – und genau hier setzt ProPhone mit proaktiven Lösungen an.

            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">

            {problems.map((problem, index) => {

              const Icon = problem.icon;

              const statValue = problem.dynamicCounter ? `EUR ${tariffLoss.toLocaleString("de-DE")}` : problem.statValue;

              return (

                <div

                  key={problem.title}

                  className={`${cardBaseClass} border-[#003366]/40 bg-gradient-to-br from-[#003366] to-[#0A0E27]`}

                >

                  <div className="flex items-start justify-between gap-3">

                    <div className="flex items-center gap-3">

                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#0A0E27] to-white text-gold flex items-center justify-center shadow-inner">

                        <Icon className="w-7 h-7" />

                      </div>

                      <div>

                        <p
                          className="text-[11px] uppercase tracking-[0.5em]"
                          style={{ color: "rgba(var(--gold-rgb),0.8)" }}
                        >

                          Gefahr {index + 1}

                        </p>

                        <h3 className="text-[24px] sm:text-[32px] font-black text-gold tracking-[1px] leading-tight">

                          {problem.title}

                        </h3>

                      </div>

                    </div>

                  </div>



                  <h4 className="text-[16px] italic text-[#E0E0E0] leading-[1.5]">

                    {problem.hook}

                  </h4>

                  <div className="space-y-2 text-[15px] text-[#E0E0E0] leading-[1.6]">

                    <p>{problem.story}</p>

                    <p>{problem.storyDetail}</p>

                  </div>



                  <div
                    className="rounded-2xl border p-4 text-[#1C1C1C]"
                    style={{
                      borderColor: "rgba(var(--gold-rgb),0.35)",
                      backgroundColor: "var(--gold-500)",
                      boxShadow: "0 12px 24px rgba(var(--gold-rgb),0.35)",
                    }}
                  >

                    <p className="text-[11px] uppercase tracking-[0.5em] text-[#1C1C1C]/80 mb-1">

                      {problem.statLabel}

                    </p>

                    <p className="text-[28px] font-black text-[#1C1C1C]">

                      {statValue}

                    </p>

                    <p className="text-sm text-[#1C1C1C]/80">{problem.statDetail}</p>

                  </div>



                  <div className="grid grid-cols-2 gap-3 text-xs text-[#E0E0E0]">

                    <div className="rounded-xl border border-[#003366]/50 bg-[#0A0E27] p-3">

                      <p className="text-[10px] uppercase text-gold mb-1 font-light">

                        Vorher

                      </p>

                      <p>{problem.before}</p>

                    </div>

                    <div
                      className="rounded-xl border bg-[#003366]/40 p-3"
                      style={{ borderColor: "rgba(var(--gold-rgb),0.6)" }}
                    >

                      <p className="text-[10px] uppercase mb-1 text-gold">

                        Nachher

                      </p>

                      <p>{problem.after}</p>

                    </div>

                  </div>



                  <div className="space-y-3">

                    <div className="flex items-center gap-2 text-gold font-semibold">

                      <Sparkles className="w-5 h-5" />

                      {problem.solution}

                    </div>

                    {problem.bonus && (

                      <p className="text-xs text-[#E0E0E0]">{problem.bonus}</p>

                    )}

                    <button

                      type="button"

                      className={`${primaryCtaCompactClass} w-full justify-center`}

                    >

                      ⚡ Sofort berechnen

                      <ChevronRight className="w-4 h-4" />

                    </button>

                  </div>

                </div>

              );

            })}

          </div>

        </div>

      </section>

      <FlowCtaBlock
        eyebrow="Lösungs-Blueprint"
        title="In einem Call zur passenden Mobilfunk-Strategie"
        subtitle="Wir zeigen Ihnen Schritt für Schritt, wie Ihr Unternehmen Betreuung, Tarife und Hardware in einem Paket erhält."
        primaryLabel="Strategie-Call sichern"
        primaryClass={primaryCtaClass}
        secondaryClass={secondaryLinkGlassClass}
      />

      <GradientSpacer />


      {/* // === SECTION: Services & Story === */}
      <section id="ueber-uns" className="relative py-20 md:py-24 px-4 sm:px-6 md:px-10">

        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0E27]/80 via-[#003366]/70 to-[#0A0E27]/80" />

          <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

            <div className="relative">

              <Sparkles className="w-24 h-24 text-white/80 absolute -top-10 -left-6" />

              <div

                className="rounded-3xl border p-10 backdrop-blur bg-white/5 space-y-5 text-gray-300 leading-relaxed"

                style={{ borderColor: "var(--gold-500)" }}

              >

                <p>

                  <span className="text-gold font-bold">2019, eine Werkstatt in Dortmund.</span> Malik sitzt um 3:12 Uhr nachts am Schreibtisch eines Kunden. Ein kleiner Handwerksbetrieb droht zu scheitern – nicht wegen schlechter Arbeit,

                  sondern wegen explodierender Mobilfunkkosten und eines Anbieters, der seit Tagen nicht ans Telefon geht.

                </p>

                <p>

                  Malik ruft Joussef an. Gemeinsam beschließen sie: <span className="text-white font-semibold">Kein Unternehmer sollte wegen Tarifchaos seine Existenz riskieren.</span> Noch in derselben Nacht verhandeln sie neue Konditionen,

                  stabilisieren die Leitungen und retten den Betrieb vor der Insolvenz.

                </p>

                <p>

                  Aus dieser Nacht entstand ProPhone. Keine anonyme Hotline, sondern ein Schutzschild für Unternehmer. Heute

                  schützen Joussef und Malik mit ihrem Team über 500 Unternehmen vor genau diesem Albtraum – und reagieren,

                  bevor es wieder 3 Uhr morgens wird.

                </p>

              </div>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">

              {services.map((service) => {

                const Icon = service.icon;

                return (

                  <div key={service.title} className={`${cardBaseClass} h-full`}>

                    <div className="flex items-center gap-3">

                      <div className={`${iconRingClass} shrink-0`}>

                        <Icon className="w-6 h-6" />

                      </div>

                      <span className="text-xs font-light uppercase tracking-[0.4em] text-[#E0E0E0]">

                        Service

                      </span>

                    </div>

                    <div className="space-y-2">

                      <h3 className="text-[24px] sm:text-[30px] font-black text-white tracking-[0.5px] leading-tight">

                        {service.title}

                      </h3>

                      <p className="text-[16px] leading-[1.6]">{service.desc}</p>

                    </div>

                    {service.features && (

                      <ul className="space-y-2">

                        {service.features.map((feature) => (

                          <li key={feature} className="flex items-start gap-2 text-sm leading-[1.6]">

                            <Check className="w-4 h-4 text-gold mt-[2px]" />

                            <span>{feature}</span>

                          </li>

                        ))}

                      </ul>

                    )}

                    <a href="#kontakt" className={`${secondaryLinkGlassClass} mt-2 w-fit text-sm`}>

                      Mehr erfahren

                      <ChevronRight className="w-4 h-4" />

                    </a>

                  </div>

                );

              })}

            </div>

        </div>

      </section>

      <FlowCtaBlock
        eyebrow="Beweis geliefert"
        title="Starten Sie den gleichen Prozess wie unsere Referenzen"
        subtitle="Wählen Sie einen Kalenderslot – wir übernehmen Vorbereitung, Benchmarking und ROI-Vorschau für Ihr Team."
        primaryLabel="Kalender öffnen"
        primaryClass={primaryCtaClass}
        secondaryClass={secondaryLinkGlassClass}
      />

      <GradientSpacer />


      {/* // === SECTION: Social Proof === */}
      <section id="stimmen" className="relative py-20 md:py-24 px-4 sm:px-6 md:px-10 overflow-hidden">

        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0E27] via-[#003366] to-[#0A0E27]" />

        <div className="relative z-10 max-w-6xl mx-auto space-y-12">

          <div className="text-center space-y-4">

            <p className="text-xs font-light uppercase tracking-[0.4em] text-gold">

              Social Proof System

            </p>

            <h2 className="text-[40px] md:text-[48px] font-bold tracking-[1px]">

              Vertrauen, das man fühlen kann

            </h2>

            <p className="text-[18px] text-gray-400 max-w-3xl mx-auto">

              Wir kombinieren 7 Formen von Social Proof - damit Sie wissen: ProPhone liefert.

            </p>

          </div>



          <div className="grid md:grid-cols-4 gap-x-6 gap-y-8">

            {socialProofHighlights.map((item) => {

              const Icon = item.icon;

              return (

                <div key={item.title} className={`${cardBaseClass} h-full`}>

                  <div className="flex items-center gap-3">

                    <div className={`${iconRingClass} shrink-0`}>

                      <Icon className="w-6 h-6" />

                    </div>

                    <span className="text-xs font-light uppercase tracking-[0.4em] text-[#E0E0E0]">

                      {item.label}

                    </span>

                  </div>

                  <h3 className="text-[22px] sm:text-[26px] font-black text-white leading-tight">{item.title}</h3>

                  <p className="text-sm text-[#E0E0E0] opacity-80 leading-[1.6] max-w-[65ch]">{item.description}</p>

                </div>

              );

            })}

          </div>



          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-8">

            {caseStudies.map((study) => {

              const Icon = study.icon;

              return (

                <div key={study.title} className={`${cardBaseClass} h-full`}>

                  <div className="flex items-center gap-3">

                    <div className={`${iconRingClass} shrink-0`}>

                      <Icon className="w-6 h-6" />

                    </div>

                    <span className="text-xs font-light uppercase tracking-[0.4em] text-[#E0E0E0]">

                      {study.label}

                    </span>

                  </div>

                  <h3 className="text-[24px] sm:text-[32px] font-black text-white leading-tight">

                    {study.title}

                  </h3>

                  <p className="text-[16px] leading-[1.6] max-w-[65ch]">{study.description}</p>

                  <div className="rounded-lg bg-[#003366]/30 p-3 text-sm font-semibold text-gold">

                    {study.result}

                  </div>

                  <a href="#kontakt" className={`${secondaryLinkGlassClass} mt-4 w-fit text-sm`}>

                    Story lesen

                    <ChevronRight className="w-4 h-4" />

                  </a>

                </div>

              );

            })}

          </div>



          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
            {testimonials.map((testimonial) => (
              <div key={testimonial.author} className={`${cardBaseClass} h-full`}>
                <div className="flex items-center gap-1 text-gold">
                  {Array.from({ length: 5 }).map((_, ratingIndex) => (
                    <Star
                      key={`${testimonial.author}-star-${ratingIndex}`}
                      className="w-4 h-4"
                      fill="currentColor"
                    />
                  ))}
                </div>
                <p className="text-[20px] italic leading-[1.6] text-[#E0E0E0] max-w-[65ch] text-balance">
                  "{testimonial.text}"
                </p>
                <div className="h-px bg-gradient-to-r from-transparent via-[#E0E0E0] to-transparent my-4" />
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.avatar}
                    alt={`Foto von ${testimonial.author}`}
                    loading="lazy"
                    className="w-14 h-14 rounded-full object-cover border-2 border-white shadow"
                  />
                  <div>
                    <p className="text-[16px] font-semibold text-white">{testimonial.author}</p>
                    <p className="text-[14px] text-[#E0E0E0]">{testimonial.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-gold">
                  <BadgeCheck className="w-4 h-4 text-gold" />
                  ✓ Verifizierter Kunde {testimonial.verifiedSince}
                </div>
                <a
                  href={testimonial.caseLink}
                  className={`${secondaryLinkGlassClass} mt-4 w-fit text-sm`}
                >
                  {testimonial.caseLabel}
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            ))}

          </div>

        </div>

      </section>

      <GradientSpacer />


      {/* // === SECTION: Value Tools === */}
      <section id="faq" data-section="value-tools" className="relative py-20 md:py-24 px-4 sm:px-6 md:px-10">

        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0E27] via-[#003366] to-[#0A0E27]" />

        <div className="relative z-10 max-w-6xl mx-auto space-y-10">

          <div className="text-center space-y-3">

            <p className="text-xs font-light uppercase tracking-[0.4em] text-gold">

              Mehr Wert vor dem ersten Gespräch

            </p>

            <h2 className="text-[40px] font-bold tracking-[1px]">Wir geben zuerst</h2>

            <p className="text-[18px] text-gray-400 max-w-3xl mx-auto">

              Laden Sie Wissen herunter, rechnen Sie Ihre Einsparungen aus und lernen Sie unsere Methodik kennen - völlig kostenlos.

            </p>

          </div>



          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">

            <div className={`${cardBaseClass} h-full`}>

              <div className="flex items-center gap-3">

                <div className={`${iconRingClass} shrink-0`}>

                  <FileDown className="w-6 h-6" />

                </div>

                <span className="text-xs font-light uppercase tracking-[0.4em] text-[#E0E0E0]">Lead Magnet</span>

              </div>

              <h3 className="text-[24px] sm:text-[30px] font-black text-white leading-tight">Gratis-Download: Die 7 teuersten Tarif-Fehler</h3>

              <p className="text-[16px] leading-[1.6] max-w-[65ch]">Checkliste + Verlust-Rechner, damit Sie sofort sehen, wo Geld verbrennt.</p>

              <ul className="space-y-2 text-sm leading-[1.6]">

                <li className="flex items-start gap-2">

                  <Check className="w-4 h-4 text-gold mt-[2px]" />

                  <span>Audit-Vorlage für Ihre nächste Rechnung.</span>

                </li>

                <li className="flex items-start gap-2">

                  <Check className="w-4 h-4 text-gold mt-[2px]" />

                  <span>Verlust-Aversion: Animated Counter gegen schleichende Kosten.</span>

                </li>

              </ul>

              <button className={`mt-auto ${primaryCtaCompactClass}`}>

                PDF sichern

              </button>

            </div>



            <div className={`${cardBaseClass} h-full`}>

              <div className="flex items-center gap-3">

                <div className={`${iconRingClass} shrink-0`}>

                  <Calculator className="w-6 h-6" />

                </div>

                <span className="text-xs font-light uppercase tracking-[0.4em] text-[#E0E0E0]">ROI-Rechner</span>

              </div>

              <h3 className="text-[24px] sm:text-[30px] font-black text-white leading-tight">Berechnen Sie Ihr Einspar-Potenzial</h3>

              <p className="text-sm text-[#E0E0E0] max-w-[60ch]">Keine E-Mail nötig - 100 % anonym.</p>

              <div className="space-y-3">

                <div className="flex items-center justify-between text-sm text-[#E0E0E0]">

                  <span>Aktuelle Kosten pro Monat</span>

                  <strong className="text-gold">{roiSpend.toLocaleString("de-DE")} €</strong>

                </div>

                <input

                  type="range"

                  min="500"

                  max="5000"

                  value={roiSpend}

                  onChange={(event) => setRoiSpend(Number(event.target.value))}

                  className="w-full accent-[var(--gold-500)]"

                />

              </div>

              <div className="rounded-lg bg-[#0A0E27] p-4 text-center">

                <p className="text-xs font-light uppercase tracking-[0.4em] text-[#E0E0E0]">Potenzielle Einsparung</p>

                <p className="text-3xl font-black text-gold">{estimatedRoi.toLocaleString("de-DE")} € / Monat</p>

                <p className="text-xs text-[#E0E0E0]">Basierend auf 47 % Durchschnittsersparnis aus 500+ Projekten.</p>

              </div>

            </div>



            <div className={`${cardBaseClass} h-full`}>

              <div className="flex items-center gap-3">

                <div className={`${iconRingClass} shrink-0`}>

                  <PlayCircle className="w-6 h-6" />

                </div>

                <span className="text-xs font-light uppercase tracking-[0.4em] text-[#E0E0E0]">Video-Serie</span>

              </div>

              <h3 className="text-[24px] sm:text-[30px] font-black text-white leading-tight">3-teiliger Crash-Kurs</h3>

              <ul className="text-sm leading-[1.6] space-y-2">

                <li>1. Tarife neu verhandeln - auch ohne uns.</li>

                <li>2. Checkliste: Ist Ihr Anbieter zu teuer?</li>

                <li>3. Live-Verhandlung inkl. Skript & Vorlagen.</li>

              </ul>

              <button className={`mt-auto ${primaryCtaCompactClass}`}>

                Serie sofort streamen

              </button>

            </div>

          </div>

        </div>

      </section>

      <GradientSpacer />


      {/* // === SECTION: Angebot & Countdown === */}
      <section className="relative py-20 md:py-24 px-4 sm:px-6 md:px-10">

        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0E27] via-[#003366] to-[#0A0E27]" />

        <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

          <div className="space-y-4">

            <p className="text-xs font-light uppercase tracking-[0.5em] text-red-300">

              Limited Time Offer

            </p>

            <h2 className="text-[40px] md:text-[48px] font-bold text-white tracking-[1px]">

              ⚡ Nur diese Woche: 500 € Startbonus + doppelte Ersparnis für 2025 & 2026

            </h2>

            <p className="text-gray-300">

              Wechseln Sie bis Jahresende zu ProPhone und sichern Sie sich den „Jahresendaktion“-Status. Wir garantieren Ihre

              Einsparung für die nächsten zwei Jahre – schriftlich.

            </p>

            <div className="flex flex-wrap gap-4">

              <div className="min-w-[120px] rounded-2xl bg-white/10 border border-white/10 p-4 text-center">

                <p className="text-xs font-light uppercase tracking-[0.4em] text-gray-400">Tage</p>

                <p className="text-3xl font-black text-white">{timeLeft.days}</p>

              </div>

              <div className="min-w-[120px] rounded-2xl bg-white/10 border border-white/10 p-4 text-center">

                <p className="text-xs font-light uppercase tracking-[0.4em] text-gray-400">Stunden</p>

                <p className="text-3xl font-black text-white">{String(timeLeft.hours).padStart(2, "0")}</p>

              </div>

              <div className="min-w-[120px] rounded-2xl bg-white/10 border border-white/10 p-4 text-center">

                <p className="text-xs font-light uppercase tracking-[0.4em] text-gray-400">Minuten</p>

                <p className="text-3xl font-black text-white">{String(timeLeft.minutes).padStart(2, "0")}</p>

              </div>

              <div className="min-w-[120px] rounded-2xl bg-white/10 border border-white/10 p-4 text-center">

                <p className="text-xs font-light uppercase tracking-[0.4em] text-gray-400">Sekunden</p>

                <p className="text-3xl font-black text-white">{String(timeLeft.seconds).padStart(2, "0")}</p>

              </div>

            </div>

          </div>

          <div className="space-y-6 rounded-3xl border border-white/10 bg-white/5 p-6">

            <div className="flex items-center gap-3 text-lg text-gray-200">

              <span role="img" aria-hidden="true">🔥</span>

              12 Unternehmen haben heute bereits gewechselt – sichern Sie sich Ihren Platz.

            </div>

          <div
            className="rounded-2xl border p-4 text-gray-100 text-sm"
            style={{ borderColor: "rgba(var(--gold-rgb),0.35)", backgroundColor: "rgba(var(--gold-rgb),0.08)" }}
          >

              🔥 Jahresendaktion: Wer jetzt wechselt, spart doppelt – für 2025 <em>und</em> 2026. Bonus endet am{" "}

              {offerDeadline.toLocaleDateString("de-DE")}.

            </div>

            <button

              onClick={() => document.getElementById("kalender")?.scrollIntoView({ behavior: "smooth" })}

              className={`${primaryCtaClass} w-full`}

            >

              Jetzt 47 % sparen

              <ChevronRight className="w-6 h-6" />

            </button>

          </div>

        </div>

      </section>

      <GradientSpacer />


      {/* // === SECTION: Kalender === */}
      <section id="kalender" className="relative py-20 md:py-24 px-4 sm:px-6 md:px-10">

        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0E27] via-[#003366] to-[#0A0E27]" />

        <div className="relative z-10 max-w-4xl mx-auto">

          <div className="text-center mb-10 space-y-4">

            <p className="text-xs font-light uppercase tracking-[0.4em] text-gold">

              Termin sichern

            </p>

            <h2 className="text-[40px] font-bold tracking-[1px]">Kalender</h2>

            <p className="text-[18px] text-gray-300 max-w-2xl mx-auto">

              Nur noch <span className="text-red-400 font-bold">3 Slots</span> diese Woche frei.

              Buchen Sie heute und sichern Sie sich{" "}

              <span className="text-gold font-semibold">

                1 Monat kostenlos + Gratis Tarifanalyse (Wert: 299 €)

              </span>.

            </p>

          </div>



          <div
            className="rounded-2xl p-6 backdrop-blur bg-white/5 space-y-6 border"
            style={{ borderColor: "var(--gold-500)" }}
          >

            <div className="flex flex-wrap gap-4 text-sm text-gray-400">

              <div className="flex items-center gap-2">

                <span className="inline-block h-3 w-3 rounded-full bg-[var(--gold-500)]" />

                Frei

              </div>

              <div className="flex items-center gap-2">

                <span className="inline-block h-3 w-3 rounded-full bg-red-500" />

                Ausgebucht

              </div>

              <div className="flex items-center gap-2 text-red-300">

                ⏳ Nur 3 Slots verfügbar

              </div>

            </div>



            <div className="flex items-center justify-between mb-6">

              <button

                onClick={gotoPrevMonth}

                className="px-3 py-2 rounded-md border border-white/10 hover:border-[var(--gold-500)] text-gray-300 hover:text-white transition"

              >

                ‹

              </button>

              <div className="text-xl font-bold text-gold">

                {monthLabel}

              </div>

              <button

                onClick={gotoNextMonth}

                className="px-3 py-2 rounded-md border border-white/10 hover:border-[var(--gold-500)] text-gray-300 hover:text-white transition"

              >

                ›

              </button>

            </div>



            <div className="grid grid-cols-7 gap-2 text-center text-xs font-light uppercase text-gray-400 mb-2">

              {["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"].map((day) => (

                <div key={day} className="py-2">

                  {day}

                </div>

              ))}

            </div>



            <div className="grid grid-cols-7 gap-2">

              {Array.from({ length: firstWeekday }).map((_, index) => (

                <div key={`blank-${index}`} className="py-3" />

              ))}

              {Array.from({ length: daysInMonth }).map((_, index) => {

                const day = index + 1;

                const selected =

                  selectedDate &&

                  selectedDate.getDate() === day &&

                  selectedDate.getMonth() === currentMonth.getMonth() &&

                  selectedDate.getFullYear() === currentMonth.getFullYear();

                const isScarce = day <= 3 && currentMonth.getMonth() === new Date().getMonth();

                const isSoldOut = day === 4 || day === 5;

                const baseClasses =

                  "relative py-3 rounded-lg border text-sm transition-all bg-gray-800/40";

                let stateClasses = "border-white/10 text-gray-300 hover:border-[var(--gold-500)] hover:text-white";

                if (isSoldOut) {

                  stateClasses = "border-red-500/50 text-red-300 bg-red-500/10 cursor-not-allowed";

                } else if (selected) {

                  stateClasses = "border-[var(--gold-500)] bg-[rgba(var(--gold-rgb),0.2)] text-[#003366]";

                }

                return (

                  <button

                    key={day}

                    onClick={() => !isSoldOut && handleSelectDate(day)}

                    disabled={isSoldOut}

                    className={`${baseClasses} ${stateClasses}`}

                  >

                    {day}

                    {isScarce && !selected && !isSoldOut && (

                      <span className="absolute -top-2 right-1 text-[10px] text-red-400 font-semibold">

                        Hot

                      </span>

                    )}

                    {isToday(day) && !selected && !isSoldOut && (

                      <span

                        className="absolute inset-0 rounded-lg"

                        style={{ boxShadow: "0 0 0 1px var(--gold-500)" }}

                      />

                    )}

                  </button>

                );

              })}

            </div>



            {selectedDate && (

              <div className="space-y-4">

                <div className="text-center text-gray-300">

                  Ausgewählt:{" "}

                  <span className="text-white font-semibold">

                    {selectedDate.toLocaleDateString("de-DE", {

                      weekday: "long",

                      day: "2-digit",

                      month: "long",

                      year: "numeric",

                    })}

                  </span>

                </div>

                <div
                  className="rounded-2xl border p-4 text-center text-sm font-semibold"
                  style={{
                    borderColor: "var(--gold-500)",
                    backgroundColor: "rgba(var(--gold-rgb),0.08)",
                    color: "var(--gold-500)",
                  }}
                >

                  Bonus aktiviert: 1 Monat kostenlos + Tarifanalyse (299 €) inklusive – nur wenn Sie heute buchen.

                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">

                  <p className="text-sm text-gray-300 font-semibold mb-2">

                    Fast geschafft!

                  </p>

                  <p className="text-gray-400 text-sm mb-3">

                    Laden Sie jetzt Ihre letzte Mobilfunkrechnung hoch, damit wir Sie beim Termin optimal beraten können.

                  </p>

                  <label className="block">

                    <span className="sr-only">Letzte Rechnung hochladen</span>

                    <input

                      type="file"

                      className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[rgba(var(--gold-rgb),0.2)] file:text-gold hover:file:bg-[rgba(var(--gold-rgb),0.3)]"

                    />

                  </label>

                </div>

              </div>

            )}

          </div>

        </div>

      </section>

      <GradientSpacer />


      {/* // === SECTION: Finale CTA === */}
      <section id="kontakt" className="relative py-20 md:py-24 px-4 sm:px-6 md:px-10">

        <div className="absolute inset-0 bg-gradient-to-r from-[#0A0E27] via-[#003366] to-[#0A0E27]" />

        <div className="absolute inset-0 backdrop-blur-3xl" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">

          <p className="text-xs font-light uppercase tracking-[0.5em] text-gold">

            Kontakt

          </p>

          <h2 className="text-[40px] md:text-[48px] font-black mb-6 text-white">READY?</h2>

          <p className="text-[18px] text-gray-300 mb-10">

            Ihre digitale Transformation beginnt jetzt.

          </p>

          <button className={`${primaryCtaClass} w-full md:w-auto justify-center`}>

            Ihr Angebot erhalten

            <ChevronRight className="w-7 h-7" />

          </button>

        </div>

      </section>



      {showSavingsModal && (

        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-4">

          <div className="relative w-full max-w-xl rounded-3xl border border-white/10 bg-gray-900/90 p-8 shadow-2xl">

            <button

              type="button"

              onClick={() => setShowSavingsModal(false)}

              className="absolute top-4 right-4 text-gray-400 hover:text-white transition"

              aria-label="Pop-up schließen"

            >

              ×

            </button>

            <p className="text-xs font-light uppercase tracking-[0.3em] text-gold mb-3">

              EXTERNER TRIGGER

            </p>

            <h3 className="text-3xl font-black text-white mb-3">

              ❓ Wie viel könnten <span className="text-gold">Sie</span> sparen?

            </h3>

            <p className="text-gray-300 mb-6">

              Kostenloser Tarifcheck in 60 Sekunden – kein Verkaufsgespräch, nur Ergebnisse.

            </p>



            <div className="mb-6">

              <div className="flex items-center justify-between text-sm text-gray-300 mb-2">

                <span>Wie viele Mitarbeitende?</span>

                <strong className="text-gold">{teamSize} Personen</strong>

              </div>

              <input

                type="range"

                min="1"

                max="50"

                value={teamSize}

                onChange={handleTeamSizeChange}

                className="w-full accent-[var(--gold-500)]"

              />

              <p className="text-xs text-gray-500 mt-2">

                Keine E-Mail nötig – 100 % anonym. Ziehen und sparen.

              </p>

            </div>



            {showReward && (

              <div

                className="mb-6 rounded-2xl border bg-white/5 p-5"

                style={{ borderColor: "var(--gold-500)" }}

              >

                <p className="text-lg font-semibold text-white mb-2">

                  💡 Sie könnten bis zu{" "}

                  <span className="text-gold">

                    {estimatedSavings.toLocaleString("de-DE")} €

                  </span>{" "}

                  pro Jahr sparen!

                </p>

                <p className="text-gray-300 mb-3">

                  Ihr individueller Plan: Premium-Tarife + proaktive Betreuung + Sofort-Monitoring.

                </p>

                <div className="text-sm text-gold font-semibold">

                  Bonus: Exklusiv für Sie – 3 Monate kostenloser Premium-Support.

                </div>

              </div>

            )}



            <div className="space-y-4">

              <p className="text-gray-200">

                Wollen Sie Ihr persönliches Angebot per E-Mail erhalten?

              </p>

              <div className="flex flex-col sm:flex-row gap-3">

                <input

                  type="email"

                  value={email}

                  onChange={(event) => setEmail(event.target.value)}

                  placeholder="Ihre E-Mail-Adresse"

                  className="flex-1 rounded-full border border-white/15 bg-transparent px-4 py-3 text-white placeholder:text-gray-500 focus:border-[var(--gold-500)] outline-none"

                />

                <button

                  type="button"

                  onClick={() => setOfferRequested(true)}

                  className={primaryCtaCompactClass}

                >

                  Angebot sichern

                </button>

              </div>

              {offerRequested && (

                <p className="text-sm text-gold">

                  Danke! Wir erstellen gerade Ihr persönliches Angebot und melden uns gleich.

                </p>

              )}

            </div>

          </div>

        </div>

      )}

      <GradientSpacer />

    </main>

      {/* // === SECTION: Footer === */}
      <footer className="relative border-t border-[#003366]/40 bg-[#0A0E27] py-16 px-4 sm:px-6 md:px-10 text-sm text-gray-400">
        <div className="max-w-6xl mx-auto grid gap-10 md:grid-cols-5">
          <div className="space-y-4">
            <div>
              <span className="text-2xl font-black tracking-[0.4em] text-gold block">PROPHONE</span>
              <p className="mt-3 text-gray-300 text-base">
                Die Zukunft der Mobilfunk-Partnerschaft - wir sind 24/7 fuer Sie da.
              </p>
            </div>
            <ul className="space-y-1 text-gray-300">
              <li>TUV-zertifiziert</li>
              <li>Trustpilot Score 4,9 / 5</li>
            </ul>
          </div>
          <div>
            <h4 className="text-gold font-semibold uppercase tracking-[0.3em] text-xs mb-4">Loesungen</h4>
            <ul className="space-y-2">
              <li><a href="#leistungen" className="hover:text-white transition">Mobilfunk Elite</a></li>
              <li><a href="#leistungen" className="hover:text-white transition">Tarifoptimierung</a></li>
              <li><a href="#leistungen" className="hover:text-white transition">Digital Consulting</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-gold font-semibold uppercase tracking-[0.3em] text-xs mb-4">Support</h4>
            <ul className="space-y-2">
              <li>Telefon: +49 (0) 123 456 789</li>
              <li>Live-Chat: live-chat.prophone.de</li>
              <li>E-Mail: support@prophone.de</li>
            </ul>
          </div>
          <div>
            <h4 className="text-gold font-semibold uppercase tracking-[0.3em] text-xs mb-4">Legal</h4>
            <ul className="space-y-2">
              <li><a href="#datenschutz" className="hover:text-white transition">Datenschutz</a></li>
              <li><a href="#agb" className="hover:text-white transition">AGB</a></li>
              <li><a href="#impressum" className="hover:text-white transition">Impressum</a></li>
              <li><a href="#disclaimer" className="hover:text-white transition">Disclaimer</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-gold font-semibold uppercase tracking-[0.3em] text-xs mb-4">Newsletter</h4>
            <p className="text-gray-300 mb-4">Bleiben Sie auf dem neuesten Stand - monatliche Insights in Ihr Postfach.</p>
            <form className="space-y-3" onSubmit={(event) => { event.preventDefault(); setNewsletterSubscribed(true); setNewsletterEmail(''); }}>
              <input
                type="email"
                value={newsletterEmail}
                onChange={(event) => { setNewsletterEmail(event.target.value); setNewsletterSubscribed(false); }}
                required
                placeholder="Ihre E-Mail-Adresse"
                className="w-full rounded-full border border-white/20 bg-transparent px-4 py-2 text-white placeholder:text-gray-500 focus:border-[var(--gold-500)] outline-none"
              />
              <button
                type="submit"
                className="w-full rounded-full bg-[#003366] px-4 py-2 min-h-[48px] font-semibold text-gold border hover:bg-[#003366]/90 transition"
                style={{ borderColor: "rgba(var(--gold-rgb),0.6)" }}
              >
                Subscribe
              </button>
              {newsletterSubscribed && (
                <p className="text-xs text-gold">Danke! Wir bestaetigen Ihre Anmeldung gleich.</p>
              )}
            </form>
          </div>
        </div>
        <div className="max-w-6xl mx-auto mt-12 flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-gray-500 md:flex-row md:items-center md:justify-between">
          <p>Copyright 2025 ProPhone | Made with Herz in Berlin</p>
          <div className="flex items-center gap-4 text-gray-400">
            <a href="https://www.linkedin.com" className="hover:text-white transition">LinkedIn</a>
            <a href="https://www.instagram.com" className="hover:text-white transition">Instagram</a>
            <a href="https://twitter.com" className="hover:text-white transition">X/Twitter</a>
          </div>
        </div>
      </footer>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaGraph) }}
      />

      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap');

        :global(:root) {
          --color-navy: #003366;
          --color-gold: var(--gold-500);
          --color-dark: #0A0E27;
          --color-white: #ffffff;
          --color-gray: #E0E0E0;
        }

        :global(body) {
          font-family: 'Poppins', 'Inter', 'Helvetica Neue', Arial, sans-serif;
          line-height: 1.6;
          font-weight: 400;
          letter-spacing: 0.01em;
          background-color: var(--color-dark);
          color: var(--color-white);
        }

        :global(section) {
          scroll-margin-top: 110px;
        }

        :global(.text-gray-100) {
          color: var(--color-white) !important;
        }

        :global(.text-gray-200),
        :global(.text-gray-300),
        :global(.text-gray-400),
        :global(.text-gray-500) {
          color: var(--color-gray) !important;
        }

        :global(.bg-gray-800\/40),
        :global(.bg-gray-900),
        :global(.bg-gray-800) {
          background-color: rgba(10, 14, 39, 0.65) !important;
        }

        :global(.text-gray-500) {
          opacity: 0.8;
        }

        @keyframes float {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-12px);
          }
        }

        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }

        .animate-float {
          animation: float 6s ease-in-out infinite;
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 3s ease infinite;
        }
      `}</style>

    </div>

  );

}









