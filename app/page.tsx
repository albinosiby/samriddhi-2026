"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Backpack, CalendarDays, CreditCard, Facebook, Instagram, MapPin, MoveUpRight, Phone, ShieldCheck, Sparkles, Utensils } from "lucide-react";

// Participant information: keep these details together for easy updates as plans are confirmed.
const participantInfo = [
  {
    id: "fee",
    title: "Registration fee",
    titleKn: "ನೋಂದಣಿ ಶುಲ್ಕ",
    summary: "₹1,000 per participant",
    summaryKn: "ಪ್ರತಿ ಭಾಗವಹಿಸುವವರಿಗೆ ₹1,000",
    icon: CreditCard,
    details: ["Pay by cash, spot payment, UPI, or bank transfer.", "Partial payment facility is available.", "UPI IDs and bank-transfer instructions will be shared once confirmed."],
    detailsKn: ["ನಗದು, ಸ್ಥಳದಲ್ಲೇ, UPI ಅಥವಾ ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆಯ ಮೂಲಕ ಪಾವತಿಸಬಹುದು.", "ಭಾಗಶಃ ಪಾವತಿ ಸೌಲಭ್ಯ ಲಭ್ಯವಿದೆ.", "UPI ID ಮತ್ತು ಬ್ಯಾಂಕ್ ವರ್ಗಾವಣೆಯ ವಿವರಗಳನ್ನು ಖಚಿತವಾದ ನಂತರ ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ."],
  },
  {
    id: "deadline",
    title: "Registration deadline",
    titleKn: "ನೋಂದಣಿಯ ಕೊನೆಯ ದಿನ",
    summary: "Tentatively 10 December 2026",
    summaryKn: "ತಾತ್ಕಾಲಿಕ ದಿನಾಂಕ: 10 ಡಿಸೆಂಬರ್ 2026",
    icon: CalendarDays,
    details: ["The deadline is tentative and may be updated by the organizers.", "Register early so the team can plan accommodation and meals."],
    detailsKn: ["ಈ ಕೊನೆಯ ದಿನಾಂಕ ತಾತ್ಕಾಲಿಕವಾಗಿದ್ದು, ಆಯೋಜಕರು ಬದಲಾಯಿಸಬಹುದು.", "ವಸತಿ ಮತ್ತು ಊಟದ ವ್ಯವಸ್ಥೆ ಮಾಡಲು ಮುಂಚಿತವಾಗಿ ನೋಂದಾಯಿಸಿ."],
  },
  {
    id: "safety",
    title: "Accommodation & safety",
    titleKn: "ವಸತಿ ಮತ್ತು ಸುರಕ್ಷತೆ",
    summary: "Separate accommodation for boys and girls",
    summaryKn: "ಹುಡುಗರು ಮತ್ತು ಹುಡುಗಿಯರಿಗೆ ಪ್ರತ್ಯೇಕ ವಸತಿ",
    icon: ShieldCheck,
    details: ["Boys and girls will have separate accommodation.", "Same-gender volunteers and responsible security elders will supervise."],
    detailsKn: ["ಹುಡುಗರು ಮತ್ತು ಹುಡುಗಿಯರಿಗೆ ಪ್ರತ್ಯೇಕ ವಸತಿ ವ್ಯವಸ್ಥೆ ಇರುತ್ತದೆ.", "ಒಂದೇ ಲಿಂಗದ ಸ್ವಯಂಸೇವಕರು ಮತ್ತು ಜವಾಬ್ದಾರಿಯುತ ಭದ್ರತಾ ಹಿರಿಯರು ಮೇಲ್ವಿಚಾರಣೆ ಮಾಡುತ್ತಾರೆ."],
  },
  {
    id: "food",
    title: "Food & meals",
    titleKn: "ಊಟ ಮತ್ತು ಆಹಾರ",
    summary: "Vegetarian and non-vegetarian options",
    summaryKn: "ಸಸ್ಯಾಹಾರಿ ಮತ್ತು ಮಾಂಸಾಹಾರಿ ಆಯ್ಕೆಗಳು",
    icon: Utensils,
    details: ["Vegetarian and non-vegetarian meal options will be available.", "Enjoy a mix of Kodagu and Kerala-style cuisine."],
    detailsKn: ["ಸಸ್ಯಾಹಾರಿ ಮತ್ತು ಮಾಂಸಾಹಾರಿ ಊಟದ ಆಯ್ಕೆಗಳು ಲಭ್ಯವಿರುತ್ತವೆ.", "ಕೊಡಗು ಮತ್ತು ಕೇರಳ ಶೈಲಿಯ ಅಡುಗೆಯ ರುಚಿ ಸವಿಯಿರಿ."],
  },
  {
    id: "travel",
    title: "Transportation & directions",
    titleKn: "ಪ್ರಯಾಣ ಮತ್ತು ಮಾರ್ಗದರ್ಶನ",
    summary: "Stuart Hill, Madikeri · Pin 571201",
    summaryKn: "ಸ್ಟುವರ್ಟ್ ಹಿಲ್, ಮಡಿಕೇರಿ · ಅಂಚೆ ಸಂಖ್ಯೆ 571201",
    icon: MapPin,
    details: ["Venue: St. Michael’s School Auditorium, Stuart Hill, Madikeri – 571201.", "From KSRTC Madikeri Bus Stand: about 7 minutes by vehicle or 16–18 minutes on foot.", "From Madikeri Private Bus Station: take an auto-rickshaw or cab towards Stuart Hill and GT Circle."],
    detailsKn: ["ಸ್ಥಳ: ಸೇಂಟ್ ಮೈಕಲ್ ಶಾಲಾ ಸಭಾಂಗಣ, ಸ್ಟುವರ್ಟ್ ಹಿಲ್, ಮಡಿಕೇರಿ – 571201.", "KSRTC ಮಡಿಕೇರಿ ಬಸ್ ನಿಲ್ದಾಣದಿಂದ: ವಾಹನದಲ್ಲಿ ಸುಮಾರು 7 ನಿಮಿಷ ಅಥವಾ ನಡೆದು 16–18 ನಿಮಿಷ.", "ಮಡಿಕೇರಿ ಖಾಸಗಿ ಬಸ್ ನಿಲ್ದಾಣದಿಂದ: ಸ್ಟುವರ್ಟ್ ಹಿಲ್ ಮತ್ತು GT ಸರ್ಕಲ್ ಕಡೆಗೆ ಆಟೋ ಅಥವಾ ಕ್ಯಾಬ್ ಪಡೆಯಿರಿ."],
  },
  {
    id: "packing",
    title: "Things to bring",
    titleKn: "ತಂದುಕೊಳ್ಳಬೇಕಾದವು",
    summary: "A few essentials for four days in Madikeri",
    summaryKn: "ಮಡಿಕೇರಿಯ ನಾಲ್ಕು ದಿನಗಳಿಗೆ ಅಗತ್ಯ ವಸ್ತುಗಳು",
    icon: Backpack,
    details: ["Bible, pen, and notebook.", "Toiletries and enough clothes for four days.", "Ethnic or traditional wear.", "Warm layers for chilly weather: sweaters, comforter or blanket, cap, and hand gloves."],
    detailsKn: ["ಪವಿತ್ರ ಬೈಬಲ್, ಪೆನ್ನು ಮತ್ತು ನೋಟ್‌ಬುಕ್.", "ನಾಲ್ಕು ದಿನಗಳಿಗೆ ಬೇಕಾದ ಶೌಚೋಪಯೋಗಿ ವಸ್ತುಗಳು ಮತ್ತು ಸಾಕಷ್ಟು ಬಟ್ಟೆಗಳು.", "ಸಾಂಪ್ರದಾಯಿಕ ಉಡುಪು.", "ಮಡಿಕೇರಿಯ ಚಳಿಗೆ ಸ್ವೆಟರ್, ಕಂಫರ್ಟರ್ ಅಥವಾ ಕಂಬಳಿ, ಟೋಪಿ ಮತ್ತು ಕೈಗವಸುಗಳು."],
  },
  {
    id: "contacts",
    title: "Organiser & emergency contacts",
    titleKn: "ಆಯೋಜಕರು ಮತ್ತು ತುರ್ತು ಸಂಪರ್ಕ",
    summary: "Official assistance details coming soon",
    summaryKn: "ಅಧಿಕೃತ ಸಹಾಯವಾಣಿ ವಿವರಗಳು ಶೀಘ್ರದಲ್ಲೇ",
    icon: Phone,
    details: ["Official contact details and emergency assistance numbers will be shared via WhatsApp soon."],
    detailsKn: ["ಅಧಿಕೃತ ಸಂಪರ್ಕ ವಿವರಗಳು ಮತ್ತು ತುರ್ತು ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಗಳನ್ನು ಶೀಘ್ರದಲ್ಲೇ WhatsApp ಮೂಲಕ ಹಂಚಿಕೊಳ್ಳಲಾಗುತ್ತದೆ."],
  },
];

const venueMapLink = "https://maps.app.goo.gl/JcDpipWDyznzg13h9";
const venueMapEmbed = "https://www.google.com/maps?q=St.%20Michael%27s%20School%20Auditorium%2C%20Stuart%20Hill%2C%20Madikeri%20571201&output=embed";
const socialLinks = [
  { label: "Instagram", href: "https://www.instagram.com/jesusyouthcoorg", icon: Instagram },
  { label: "Facebook", href: "https://www.facebook.com/jesusyouthcoorg", icon: Facebook },
];

const questions = [
  {
    question: "Who is Samriddhi for?",
    answer: "Samriddhi 2026 is for young people aged 18–35. Come as you are, and bring a friend along.",
    questionKn: "ಸಮೃದ್ಧಿ ಯಾರಿಗಾಗಿ?",
    answerKn: "18–35 ವರ್ಷದ ಯುವಜನರಿಗಾಗಿ ಸಮೃದ್ಧಿ 2026. ನಿಮ್ಮಂತೆಯೇ ಬನ್ನಿ, ಸ್ನೇಹಿತರನ್ನೂ ಕರೆತನ್ನಿ.",
  },
  {
    question: "When and where is it happening?",
    answer: "Samriddhi 2026 runs from 27–30 December at St. Michael’s School Auditorium in Madikeri, Kodagu.",
    questionKn: "ಸಮೃದ್ಧಿ ಯಾವಾಗ ಮತ್ತು ಎಲ್ಲಿ ನಡೆಯುತ್ತದೆ?",
    answerKn: "ಸಮೃದ್ಧಿ 2026 ಡಿಸೆಂಬರ್ 27–30ರಂದು ಕೊಡಗಿನ ಮಡಿಕೇರಿಯ ಸೇಂಟ್ ಮೈಕಲ್ ಶಾಲಾ ಸಭಾಂಗಣದಲ್ಲಿ ನಡೆಯಲಿದೆ.",
  },
  {
    question: "How do I get updates?",
    answer: "Call Joy, Co-ordinator, on 82773 72791 or Asha, General Co-ordinator, on 89514 72982 for registration details.",
    questionKn: "ಮಾಹಿತಿ ಮತ್ತು ನೋಂದಣಿ ವಿವರಗಳನ್ನು ಹೇಗೆ ಪಡೆಯಲಿ?",
    answerKn: "ನೋಂದಣಿ ವಿವರಗಳಿಗಾಗಿ ಸಂಯೋಜಕಿ ಜಾಯ್ (82773 72791) ಅಥವಾ ಪ್ರಧಾನ ಸಂಯೋಜಕಿ ಆಶಾ (89514 72982) ಅವರನ್ನು ಸಂಪರ್ಕಿಸಿ.",
  },
];

export default function Home() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const revealTargets = document.querySelectorAll<HTMLElement>(
      ".section-kicker:not(.participant-kicker), .intro-grid, .value-strip, .experience-photo, .experience-panel, .outcomes-heading, .outcome-card, .speakers-heading, .speaker-card, .gallery-heading, .gallery-item, .scripture-main, .scripture-youth, .connect-main, .connect-side",
    );
    const groups = [".outcome-cards", ".speaker-grid", ".gallery-grid", ".participant-grid"];
    groups.forEach((selector) => {
      document.querySelectorAll(selector).forEach((group) => {
        Array.from(group.children).forEach((item, index) => {
          (item as HTMLElement).style.setProperty("--reveal-delay", `${Math.min(index * 100, 300)}ms`);
        });
      });
    });

    document.documentElement.classList.add("has-scroll-motion");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -5% 0px" });
    revealTargets.forEach((target) => {
      target.dataset.scrollReveal = "true";
      observer.observe(target);
    });

    let frame = 0;
    const updateScrollEffects = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        document.documentElement.style.setProperty("--scroll-progress", String(progress));
        document.documentElement.style.setProperty("--hero-parallax", `${Math.min(window.scrollY, 720) * 0.035}px`);
        frame = 0;
      });
    };
    window.addEventListener("scroll", updateScrollEffects, { passive: true });
    window.addEventListener("resize", updateScrollEffects);
    updateScrollEffects();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", updateScrollEffects);
      window.removeEventListener("resize", updateScrollEffects);
      if (frame) window.cancelAnimationFrame(frame);
      document.documentElement.classList.remove("has-scroll-motion");
      document.documentElement.style.removeProperty("--scroll-progress");
      document.documentElement.style.removeProperty("--hero-parallax");
    };
  }, []);

  return (
    <main>
      <div className="scroll-progress" aria-hidden="true" />
      <header className="site-header">
        <a className="brand program-logo-link" href="#home" aria-label="Samriddhi 2026 home">
          <Image className="program-logo" src="/samriddhi-logo-en.png" alt="Samriddhi Youth Conference 2026 logo" width={986} height={513} priority />
        </a>
      </header>

      <section id="home" className="hero">
        <div className="hero-image" role="img" aria-label="A worship leader and a crowd praising beneath blue stage lights" />
        <div className="hero-shade" aria-hidden="true" />
        <div className="hero-organizer-mark" aria-label="Organized by Jesus Youth Coorg">
          <span className="hero-organizer-seal"><Image src="/jesus-youth-logo.png" alt="Jesus Youth logo" width={64} height={64} /></span>
          <span>JESUS YOUTH<br />COORG</span>
        </div>
        <div className="hero-content">
          <div className="eyebrow light"><span className="eyebrow-dot" /> ಸಮೃದ್ಧಿ 2026 · JESUS YOUTH COORG</div>
          <h1 className="hero-title-kn" lang="kn">ಒಂದೇ ಧ್ವನಿ.<br />ಎಲ್ಲರೂ <em>ಒಂದಾಗಿ.</em></h1>
          <p className="hero-title-en">One voice. All in.</p>
          <p className="hero-description hero-kannada" lang="kn">ಆರಾಧನೆಯ ಸಂಭ್ರಮ, ದೇವರ ಸಾನ್ನಿಧ್ಯ, ಸ್ನೇಹದ ಆತ್ಮೀಯತೆ—ನಿಮ್ಮವರನ್ನು ಕಂಡುಕೊಳ್ಳುವ ನಾಲ್ಕು ದಿನಗಳು.</p>
          <p className="hero-description hero-description-en">Live worship, heartfelt adoration, and the joy of finding your people.</p>
          <p className="hero-kannada" lang="kn">ನಂಬಿಕೆಯಲ್ಲಿ ಬೆಳೆದು, ಸ್ನೇಹದಲ್ಲಿ ಒಂದಾಗಿ, ಹೊಸ ಕನಸುಗಳೊಂದಿಗೆ ಮುಂದೆ ಸಾಗೋಣ.</p>
          <div className="hero-actions">
            <a className="button button-register" href="https://docs.google.com/forms/d/e/1FAIpQLSfDuj3-WSekabp9TADvA1TtWlCkdLX61NT8Rpl7mE8fVbFW3g/viewform?usp=publish-editor" target="_blank" rel="noreferrer"><span><strong lang="kn">ನೋಂದಾಯಿಸಿ</strong><small>Register now</small></span> <ArrowRight size={18} /></a>
            <a className="button button-explore" href="#about"><span><strong lang="kn">ಸಮಾರಂಭದ ವಿವರಗಳು</strong><small>Explore the meet</small></span> <ArrowDown size={18} /></a>
          </div>
          <nav className="hero-socials" aria-label="ಸಾಮಾಜಿಕ ಜಾಲತಾಣಗಳು · Social media">
            {socialLinks.map(({ label, href, icon: Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`${label} · Jesus Youth Coorg`}><Icon size={17} aria-hidden="true" /><span>{label}</span></a>)}
          </nav>
        </div>
        <div className="hero-note"><span className="note-star">✳</span><span>Praise loud.<br />Live bright.</span></div>
        <a className="scroll-cue" href="#about" aria-label="Scroll to discover"><span>SCROLL TO DISCOVER</span><ArrowDown size={14} /></a>
        <div className="hero-vertical">COORG · INDIA</div>
      </section>

      <section className="ticker" aria-label="ನಂಬಿಕೆಯಲ್ಲಿ ಬೆಳೆಯಿರಿ, ಪ್ರೀತಿಯಿಂದ ಬೆಳಗಿರಿ, ಜೊತೆಯಾಗಿ ನಡೆಯಿರಿ"><div className="ticker-track">
        {Array.from({ length: 4 }, (_, i) => <span key={i} lang="kn">ನಂಬಿಕೆಯಲ್ಲಿ ಬೆಳೆಯಿರಿ <i>✳</i> ಪ್ರೀತಿಯಿಂದ ಬೆಳಗಿರಿ <i>✳</i> ಜೊತೆಯಾಗಿ ನಡೆಯಿರಿ <i>✳</i></span>)}
      </div></section>

      <section id="about" className="section intro-section">
        <div className="section-kicker"><span>01</span><span className="kicker-line" /> ನಮ್ಮ ಮನದ ಮಾತು · THE HEART OF IT</div>
        <div className="intro-grid">
          <h2><span className="kn-primary" lang="kn">ಇದು ವಾರಾಂತ್ಯದ ಭೇಟಿಯಷ್ಟೇ ಅಲ್ಲ.<br />ನೀವು ಅರಳುವ <em>ಹೊಸ ಹೆಜ್ಜೆ.</em></span><span className="en-secondary">Not just a weekend away. A step toward who you’re becoming.</span></h2>
          <div className="intro-copy">
            <span className="sunburst">✳</span>
            <p className="large-copy kn-copy" lang="kn">ಸಮೃದ್ಧಿ ಎಂದರೆ ಒಳಗಿನ ಸಮೃದ್ಧಿ—ನಂಬಿಕೆಯಲ್ಲಿ ಆಳವಾಗಿ, ಸ್ನೇಹದಲ್ಲಿ ಆತ್ಮೀಯವಾಗಿ, ನಿಮ್ಮ ನಿಜಸ್ವರೂಪದಲ್ಲಿ ಪೂರ್ಣವಾಗಿ ಅರಳುವುದು.</p>
            <p className="en-copy">Samriddhi means abundance: growing quietly in faith and friendship, and becoming fully yourself.</p>
            <p className="kn-copy" lang="kn">ಕೊಡಗಿನ ಹೃದಯಭಾಗದಲ್ಲಿ ನಡೆಯುವ ಸಮೃದ್ಧಿ 2026 ಯುವಜನರಿಗೆ ಚಿಂತನೆ, ದೇವರ ಸಾನ್ನಿಧ್ಯದ ಅನುಭವ, ಮುಕ್ತ ಹಂಚಿಕೆ ಮತ್ತು ಜೊತೆಯಾಗಿ ಮುಂದಿನ ಹೆಜ್ಜೆ ಇಡುವ ಅವಕಾಶ ನೀಡುತ್ತದೆ.</p>
            <p>Samriddhi 2026 brings young people together in Coorg to reflect, encounter God, share honestly, and take the next step in community.</p>
            <a className="text-link" href="#experience"><span lang="kn">ಈ ಒಕ್ಕೂಟದ ಅನುಭವ ತಿಳಿಯಿರಿ</span> <ArrowRight size={16} /></a>
          </div>
        </div>
        <div className="value-strip">
          <div><span className="value-icon"><Sparkles size={19} /></span><span lang="kn">ನಂಬಿಕೆಯಲ್ಲಿ ಬೇರೂರಿ</span></div>
          <span className="value-separator">✳</span>
          <div><span className="value-icon value-icon-peach">♡</span><span lang="kn">ಸಮುದಾಯಕ್ಕಾಗಿ ಒಂದಾಗಿ</span></div>
          <span className="value-separator">✳</span>
          <div><span className="value-icon value-icon-green">↗</span><span lang="kn">ಹೊಸ ಹೆಜ್ಜೆಗೆ ಸಿದ್ಧರಾಗಿ</span></div>
        </div>
      </section>

      <section id="experience" className="experience-section">
        <div className="experience-photo">
          <Image
            className="experience-photo-image"
            src="/adoration-altar.webp"
            alt="A monstrance at an altar surrounded by candlelight and flowers during adoration"
            fill
            sizes="(max-width: 700px) 100vw, 50vw"
            loading="lazy"
          />
        </div>
        <div className="experience-panel">
          <div className="section-kicker light"><span>02</span><span className="kicker-line" /> ಮನಸ್ಸಿಗೆ ನೆಮ್ಮದಿ, ಬದುಕಿಗೆ ಹೊಸ ಚೈತನ್ಯ</div>
          <h2 className="bilingual-heading"><span lang="kn">ದೇವರನ್ನು <em>ಅನುಭವಿಸಲು ಬನ್ನಿ.</em><br />ನಿಮ್ಮವರೊಂದಿಗೆ ಬೆಳೆಯಿರಿ.</span><small>Come for the encounter. Stay for your people.</small></h2>
          <p className="experience-intro kn-copy" lang="kn">ದೇವರೊಂದಿಗೆ, ಪರಸ್ಪರರೊಂದಿಗೆ ಮತ್ತು ನಿಮ್ಮೊಳಗಿನ ಕರೆಯೊಂದಿಗೆ ಮತ್ತೆ ಬೆಸೆಯಲು—ನಿಧಾನವಾಗಿ ಉಸಿರಾಡುವ ಆತ್ಮೀಯ ವೇದಿಕೆ.</p>
          <p className="experience-intro experience-intro-en">A welcoming space to slow down and reconnect—with God, each other, and who you’re called to be.</p>
          <div className="experience-list">
            <div><span>01</span><p><strong lang="kn">ಒಂದು ಕ್ಷಣ ನಿಲ್ಲಿ</strong><small lang="kn">ದಿನದ ಗಡಿಬಿಡಿಯಿಂದ ದೂರ ಸರಿದು, ಮುಖ್ಯವಾದುದನ್ನು ಆಲಿಸಿ.</small><small className="en-copy">Step away from the rush and listen for what matters.</small></p><span className="list-mark">✳</span></div>
            <div><span>02</span><p><strong lang="kn">ನಿಮ್ಮವರನ್ನು ಕಂಡುಕೊಳ್ಳಿ</strong><small lang="kn">ನಂಬಿಕೆ ಮತ್ತು ಬದುಕಿನ ಪಯಣದಲ್ಲಿರುವ ಯುವಜನರನ್ನು ಭೇಟಿಯಾಗಿ.</small><small className="en-copy">Meet others who are figuring out faith and life, too.</small></p><span className="list-mark">✳</span></div>
            <div><span>03</span><p><strong lang="kn">ಹೊಸ ಧೈರ್ಯದಿಂದ ಮುಂದುವರಿಯಿರಿ</strong><small lang="kn">ದಿನನಿತ್ಯದ ಬದುಕಿಗೆ ಹೊಸ ಧೈರ್ಯ ಮತ್ತು ಭರವಸೆಯೊಂದಿಗೆ ಮರಳಿ.</small><small className="en-copy">Leave with renewed courage for the everyday.</small></p><span className="list-mark">✳</span></div>
          </div>
          <p className="details-note" lang="kn">ಮಡಿಕೇರಿಯಲ್ಲಿ ನಾಲ್ಕು ದಿನಗಳ ಒಕ್ಕೂಟ · 27–30 ಡಿಸೆಂಬರ್ 2026.</p>
        </div>
      </section>

      <section id="participant-guide" className="participant-section">
        <div className="section-kicker participant-kicker"><span>✳</span><span className="kicker-line" /> ಭಾಗವಹಿಸುವವರ ಮಾರ್ಗದರ್ಶಿ · ವಾಸ್ತವ್ಯಕ್ಕೆ ಸಿದ್ಧರಾಗಿ</div>
        <div className="participant-heading">
          <h2><span className="kn-primary" lang="kn">ಕೊಡಗಿನ ನಿಮ್ಮ ದಿನಗಳಿಗೆ<br /><em>ಎಲ್ಲಾ ಅಗತ್ಯ ಮಾಹಿತಿ.</em></span><span className="en-secondary">Everything for your days in Coorg.</span></h2>
          <p className="kn-copy" lang="kn">ಸಮೃದ್ಧಿ 2026ರ ನಿಮ್ಮ ವಾಸ್ತವ್ಯಕ್ಕೆ ಬೇಕಾದ ಮಾಹಿತಿ. ಆಯೋಜಕರು ವಿವರಗಳನ್ನು ಖಚಿತಪಡಿಸಿದಂತೆ ಈ ಮಾರ್ಗದರ್ಶಿಯನ್ನು ನವೀಕರಿಸುತ್ತೇವೆ.</p>
          <p className="en-copy">Practical details for your Samriddhi stay. We’ll update this guide as plans are confirmed.</p>
        </div>
        <div className="participant-deadline" role="status">
          <span className="deadline-icon"><CalendarDays size={22} aria-hidden="true" /></span>
          <div className="deadline-copy"><span lang="kn">ನೋಂದಣಿಯ ಕೊನೆಯ ದಿನ · ತಾತ್ಕಾಲಿಕ</span><strong>10 ಡಿಸೆಂಬರ್ 2026</strong><small lang="kn">ನಿಮ್ಮ ವಸತಿ ವ್ಯವಸ್ಥೆಗೆ ಮುಂಚಿತವಾಗಿ ನೋಂದಾಯಿಸಿ.</small></div>
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSfDuj3-WSekabp9TADvA1TtWlCkdLX61NT8Rpl7mE8fVbFW3g/viewform?usp=publish-editor" target="_blank" rel="noreferrer"><span lang="kn">ನೋಂದಾಯಿಸಿ</span> <ArrowUpRight size={15} /></a>
        </div>
        <div className="participant-grid">
          {participantInfo.map((card) => {
            const Icon = card.icon;
            return (
              <article className="participant-card" key={card.id}>
                <div className="participant-card-heading">
                  <span className="participant-icon"><Icon size={20} aria-hidden="true" /></span>
                  <span className="participant-card-label"><strong lang="kn">{card.titleKn}</strong><small lang="kn">{card.summaryKn}</small><small className="en-copy">{card.title} · {card.summary}</small></span>
                </div>
                <div className="participant-card-body">
                  <ul>{card.detailsKn.map((detail) => <li key={detail} lang="kn">{detail}</li>)}</ul>
                  <ul className="en-copy">{card.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                  {card.id === "travel" && <div className="participant-map-wrap">
                    <iframe
                      className="participant-map"
                      src={venueMapEmbed}
                      title="Map to St. Michael’s School Auditorium, Stuart Hill, Madikeri"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                    <a className="participant-directions" href={venueMapLink} target="_blank" rel="noreferrer"><MapPin size={15} aria-hidden="true" /> Google Maps‌ನಲ್ಲಿ ಮಾರ್ಗ ನೋಡಿ <ArrowUpRight size={14} aria-hidden="true" /></a>
                  </div>}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section id="outcomes" className="section outcomes-section">
        <div className="section-kicker"><span>03</span><span className="kicker-line" /> ನಿಮ್ಮೊಂದಿಗೆ ಉಳಿಯುವ ಅನುಭವಗಳು</div>
        <div className="outcomes-heading"><h2><span className="kn-primary" lang="kn">ನಿಮ್ಮ ನಿತ್ಯದ ಬದುಕಿಗೂ<br /><em>ಹೊಸ ಬೆಳಕು ತರಲಿ.</em></span><span className="en-secondary">Let it change your ordinary.</span></h2><p className="kn-copy" lang="kn">ಈ ಕೂಡುವಿಕೆಯ ಅನುಭವ ಇಲ್ಲಿಗೇ ಮುಗಿಯುವುದಿಲ್ಲ.<br />ನಿಮ್ಮ ಪ್ರತಿದಿನದ ಬದುಕಿನಲ್ಲೂ ಮುಂದುವರಿಯುತ್ತದೆ.</p><p className="en-copy">Some things don’t stay at the gathering. They find their way into everyday life.</p></div>
        <div className="outcome-cards">
          <article className="outcome-card outcome-card-lime"><div className="card-index">01 / ಒಳಗಿನಿಂದ</div><span className="outcome-art art-sun">✳</span><h3 lang="kn">ಮನದ ಸ್ಥಿರತೆ,<br />ಸ್ವತಃ ಅರಿವು.</h3><p lang="kn">ನಿಮ್ಮೊಳಗಿನ ಧ್ವನಿಯನ್ನು ಆಲಿಸಿ, ಅದು ತೋರಿಸುವ ದಾರಿಯಲ್ಲಿ ಭರವಸೆಯಿಂದ ನಡೆಯಿರಿ.</p><small className="en-copy">Hear your own voice again, and trust where it leads.</small><span className="card-bottom">ROOTED & RENEWED <ArrowUpRight size={16} /></span></article>
          <article className="outcome-card outcome-card-peach"><div className="card-index">02 / ಜೊತೆಯಾಗಿ</div><span className="outcome-art art-heart">♡</span><h3 lang="kn">ನಿಮ್ಮನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವ<br />ಸ್ನೇಹಿತರು.</h3><p lang="kn">ಜೊತೆಯಾಗಿ ಬೆಳೆದು, ನಿಮ್ಮ ಪಯಣದಲ್ಲಿ ಬೆಂಬಲವಾಗಿ ನಿಲ್ಲುವ ಸಮುದಾಯ.</p><small className="en-copy">Real connections with a community that keeps showing up.</small><span className="card-bottom">KNOWN & HELD <ArrowUpRight size={16} /></span></article>
          <article className="outcome-card outcome-card-lavender"><div className="card-index">03 / ಮುಂದಕ್ಕೆ</div><span className="outcome-art art-arrow">↗</span><h3 lang="kn">ಮುಂದಿನ ಹೆಜ್ಜೆಗೆ<br />ಹೊಸ ಧೈರ್ಯ.</h3><p lang="kn">ಮುಂದಿನ ದಾರಿಗೆ ಸ್ವಲ್ಪ ಹೆಚ್ಚು ಸ್ಪಷ್ಟತೆ, ಭರವಸೆ ಮತ್ತು ಧೈರ್ಯ.</p><small className="en-copy">A little more clarity, hope, and courage for the road ahead.</small><span className="card-bottom">READY TO GROW <ArrowUpRight size={16} /></span></article>
        </div>
      </section>

      <section id="speakers" className="speakers-section">
        <div className="section-kicker"><span>04</span><span className="kicker-line" /> ನಮಗೆ ದಾರಿ ತೋರಿಸುವವರು</div>
        <div className="speakers-heading"><h2><span className="kn-primary" lang="kn">ನಂಬಿಕೆಯ ಧ್ವನಿಗಳು.<br /><em>ಒಂದೇ ಪಯಣ.</em></span><span className="en-secondary">Faith-filled voices. One shared journey.</span></h2><p className="kn-copy" lang="kn">ಮಡಿಕೇರಿಯಲ್ಲಿ ಸಮೃದ್ಧಿ 2026ರೊಂದಿಗೆ ಪಯಣಿಸಲಿರುವ ಅತಿಥಿಗಳನ್ನು ಭೇಟಿಯಾಗಿ.</p><p className="en-copy">Meet the guests joining Samriddhi 2026 in Madikeri.</p></div>
        <div className="speaker-grid">
          <article className="speaker-card"><span className="speaker-index">ಉದ್ಘಾಟನೆ · 01</span><span className="speaker-symbol">✳</span><h3>Most Rev. Dr. Francis Serrao, SJ</h3><p lang="kn">ಮೈಸೂರು ಧರ್ಮಕ್ಷೇತ್ರದ ಬಿಷಪ್</p><small className="en-copy">Bishop of Mysore Diocese</small></article>
          <article className="speaker-card"><span className="speaker-index">ಸಂಪನ್ಮೂಲ ವ್ಯಕ್ತಿ · 02</span><span className="speaker-symbol">✳</span><h3>Rev. Fr. Fraaklin D’Souza</h3><p lang="kn">ಶಿವಮೊಗ್ಗ ಧರ್ಮಕ್ಷೇತ್ರ</p><small className="en-copy">Diocese of Shimoga</small></article>
          <article className="speaker-card"><span className="speaker-index">ಸಂಪನ್ಮೂಲ ವ್ಯಕ್ತಿ · 03</span><span className="speaker-symbol">✳</span><h3>Rev. Fr. Maria Xavier</h3><p lang="kn">ಯುವಜನ ಆಯೋಗದ ನಿರ್ದೇಶಕರು<br />ಮೈಸೂರು ಧರ್ಮಕ್ಷೇತ್ರ</p><small className="en-copy">Director, Youth Commission · Diocese of Mysore</small></article>
          <article className="speaker-card"><span className="speaker-index">ಪ್ರಾರ್ಥನಾಪೂರ್ವಕ ಶುಭಾಶಯಗಳು · 04</span><span className="speaker-symbol">✳</span><h3>Most Rev. James Patteril, CMF</h3><p lang="kn">ಬೆಳ್ತಂಗಡಿ ಸಿರೋ-ಮಲಬಾರ್ ಕ್ಯಾಥೋಲಿಕ್ ಧರ್ಮಪ್ರಾಂತ್ಯದ ಬಿಷಪ್</p><small className="en-copy">Bishop of the Syro-Malabar Catholic Eparchy of Belthangady</small></article>
        </div>
      </section>

      <section id="gallery" className="gallery-section">
        <div className="section-kicker"><span>05</span><span className="kicker-line" /> ನೆನಪಿನಲ್ಲಿ ಉಳಿಯುವ ಕ್ಷಣಗಳು</div>
        <div className="gallery-heading"><h2><span className="kn-primary" lang="kn">ನಾವು ಒಂದಾಗುವ<br /><em>ಆ ಸುಂದರ ಕ್ಷಣಗಳು.</em></span><span className="en-secondary">The moments we gather for.</span></h2><p className="kn-copy" lang="kn">ಆರಾಧನೆ, ಸ್ನೇಹ ಮತ್ತು ಒಟ್ಟಾಗಿ ಬೆಳೆಯುವ ಸಂತಸದ ಒಂದು ನೋಟ.</p><p className="en-copy">A glimpse of the energy: praise, connection, and room to grow.</p></div>
        <div className="gallery-grid">
          <figure className="gallery-item gallery-feature">
            <Image className="gallery-image" src="/community-worship.jpg" alt="Worshippers raising their hands together under blue stage lights" fill sizes="(max-width: 700px) 84vw, 34vw" />
            <figcaption><span>01 · ಆರಾಧನೆ</span><strong lang="kn">ಒಂದಾಗಿ ಎದ್ದ ಧ್ವನಿ.</strong><small>One voice, lifted.</small></figcaption>
          </figure>
          <figure className="gallery-item gallery-community">
            <Image className="gallery-image" src="/community-youth.jpg" alt="Young people gathered together outdoors, smiling and listening at a youth event" fill sizes="(max-width: 700px) 84vw, 58vw" />
            <figcaption><span>02 · ಸಮುದಾಯ</span><strong lang="kn">ನಿಮ್ಮವರನ್ನು ಕಂಡುಕೊಳ್ಳಿ.</strong><small>Find your people.</small></figcaption>
          </figure>
          <figure className="gallery-item gallery-journey">
            <Image className="gallery-image" src="/forest-youth.jpg" alt="A group of young people hiking together through a forest" fill sizes="(max-width: 700px) 84vw, 58vw" />
            <figcaption><span>03 · ಪಯಣ</span><strong lang="kn">ಮುಂದಿನ ಹೆಜ್ಜೆ ಇಡಿ.</strong><small>Take the next step.</small></figcaption>
          </figure>
          <figure className="gallery-item">
            <Image className="gallery-image" src="/stage-story-apple.webp" alt="Young performer on stage holding an apple beside a basket" fill sizes="(max-width: 700px) 92vw, 42vw" loading="lazy" />
            <figcaption><span>04 · ವೇದಿಕೆಯಲ್ಲಿ</span><strong lang="kn">ನೆನಪಿನಲ್ಲುಳಿಯುವ ದೃಶ್ಯ.</strong><small>A scene to remember.</small></figcaption>
          </figure>
          <figure className="gallery-item">
            <Image className="gallery-image" src="/youth-awareness-performance.webp" alt="Clown performer making a stop gesture during an awareness skit" fill sizes="(max-width: 700px) 92vw, 42vw" loading="lazy" />
            <figcaption><span>05 · ನಿಮ್ಮ ಧ್ವನಿ</span><strong lang="kn">ಸಂದೇಶ ಎಲ್ಲರಿಗೂ ತಲುಪಲಿ.</strong><small>Make the message heard.</small></figcaption>
          </figure>
          <figure className="gallery-item">
            <Image className="gallery-image" src="/community-laugh.webp" alt="Youth volunteer holding a playful directional sign at the event" fill sizes="(max-width: 700px) 92vw, 42vw" loading="lazy" />
            <figcaption><span>06 · ನಲಿವು</span><strong lang="kn">ನಗುವಿನ ಹಾದಿಯಲ್ಲಿ ಸಾಗಿರಿ.</strong><small>Follow the laughter.</small></figcaption>
          </figure>
          <figure className="gallery-item">
            <Image className="gallery-image" src="/creative-performance.webp" alt="Two young women working together on a basket at the event" fill sizes="(max-width: 700px) 92vw, 42vw" loading="lazy" />
            <figcaption><span>07 · ಜೊತೆಯಾಗಿ</span><strong lang="kn">ಒಟ್ಟಾಗಿ ಏನಾದರೂ ಸೃಷ್ಟಿಸಿ.</strong><small>Make something together.</small></figcaption>
          </figure>
          <figure className="gallery-item">
            <Image className="gallery-image" src="/community-stage-story.webp" alt="A youth cast performing a folk-inspired scene on stage" fill sizes="(max-width: 700px) 92vw, 42vw" loading="lazy" />
            <figcaption><span>08 · ಪ್ರದರ್ಶನ</span><strong lang="kn">ಚಲಿಸುವ ಕಥೆಗಳು.</strong><small>Stories in motion.</small></figcaption>
          </figure>
          <figure className="gallery-item">
            <Image className="gallery-image" src="/youth-stage-moment.webp" alt="Young performer carrying an apple under stage lights" fill sizes="(max-width: 700px) 92vw, 42vw" loading="lazy" />
            <figcaption><span>09 · ವೇದಿಕೆಯಲ್ಲಿ</span><strong lang="kn">ವಿಸ್ಮಯದ ಒಂದು ಕ್ಷಣ.</strong><small>A moment of wonder.</small></figcaption>
          </figure>
          <figure className="gallery-item">
            <Image className="gallery-image" src="/cultural-celebration.webp" alt="Young people performing together on a decorated stage" fill sizes="(max-width: 700px) 92vw, 42vw" loading="lazy" />
            <figcaption><span>10 · ಸಂಭ್ರಮ</span><strong lang="kn">ಒಂದೇ ವೇದಿಕೆ, ಹಲವು ಕಥೆಗಳು.</strong><small>One stage, many stories.</small></figcaption>
          </figure>
        </div>
      </section>

      <section className="scripture-section" aria-label="Words from Scripture">
        <div className="scripture-main">
          <div className="eyebrow"><span className="eyebrow-dot" /> ಸಮೃದ್ಧಿ 2026 · ಧ್ಯೇಯವಾಕ್ಯ</div>
          <p className="kannada-scripture theme-kannada" lang="kn">ಕ್ರಿಸ್ತ ಯೇಸುವಿನ ವಾಕ್ಯ ನಿಮ್ಮಲ್ಲಿ ನೆಲೆಸಿ, ಸಮೃದ್ಧಿಯಾಗಿ ಬೆಳೆಯಲಿ.</p>
          <blockquote>“Let the word of Christ dwell in you <em>richly.</em>”</blockquote>
          <cite><a href="https://www.biblegateway.com/passage/?search=Colossians%203%3A16&version=WEB" target="_blank" rel="noreferrer">COLOSSIANS 3:16 · WORLD ENGLISH BIBLE</a></cite>
        </div>
        <aside className="scripture-youth">
          <span>ಯುವಜನರಿಗಾಗಿ · FOR THE YOUNG</span>
          <p className="kannada-scripture" lang="kn">ನಿನ್ನ ಯೌವನವನ್ನು ಯಾರೂ ತಿರಸ್ಕರಿಸದಿರಲಿ. ಮಾತು, ನಡತೆ, ಪ್ರೀತಿ, ನಂಬಿಕೆ ಮತ್ತು ಶುದ್ಧತೆಯಲ್ಲಿ ವಿಶ್ವಾಸಿಗಳಿಗೆ ಮಾದರಿಯಾಗಿರು.</p>
          <blockquote>“Let no man despise your youth.”</blockquote>
          <cite><a href="https://www.biblegateway.com/passage/?search=1%20Timothy%204%3A12&version=WEB" target="_blank" rel="noreferrer">1 TIMOTHY 4:12 · WEB</a></cite>
          <small className="kannada-source" lang="kn">1 ತಿಮೋಥೆಯನಿಗೆ 4:12 · ಕನ್ನಡ ಭಾವಾನುವಾದ</small>
        </aside>
      </section>



      <section id="connect" className="connect-section">
        <div className="connect-main">
          <div className="section-kicker light"><span>07</span><span className="kicker-line" /> ನಿಮ್ಮ ಮುಂದಿನ ಹೆಜ್ಜೆ · YOUR NEXT STEP</div>
          <h2><span className="kn-primary" lang="kn">ನಿಮಗಾಗಿ ಇಲ್ಲಿ<br /><em>ಒಂದು ಜಾಗವಿದೆ.</em></span><span className="en-secondary">We saved you a place.</span></h2>
          <p className="kn-copy" lang="kn">ಮಡಿಕೇರಿಯಲ್ಲಿ ನಾಲ್ಕು ದಿನಗಳ ನಂಬಿಕೆ, ಸ್ನೇಹ ಮತ್ತು ಹೊಸ ಚೈತನ್ಯಕ್ಕಾಗಿ 300ಕ್ಕೂ ಹೆಚ್ಚು ಯುವಜನರೊಂದಿಗೆ ಸೇರಿ. ಸಮೃದ್ಧಿ 2026ಕ್ಕೆ ನೋಂದಾಯಿಸಿ—ನಿಮ್ಮ ಜಾಗವನ್ನು ಕಾಯ್ದಿರಿಸಿ.</p>
          <p className="en-copy">Join 300+ young people in Madikeri for four days of faith, fellowship, and renewal. Register for Samriddhi 2026.</p>
          <a className="button button-orange" href="https://docs.google.com/forms/d/e/1FAIpQLSfDuj3-WSekabp9TADvA1TtWlCkdLX61NT8Rpl7mE8fVbFW3g/viewform?usp=publish-editor" target="_blank" rel="noreferrer"><span lang="kn">ಸಮೃದ್ಧಿಗೆ ನೋಂದಾಯಿಸಿ</span> <MoveUpRight size={17} /></a>
        </div>
        <div className="connect-side">
          <div className="connect-stamp"><Image className="jy-logo-mark" src="/jesus-youth-logo.png" alt="Jesus Youth logo" width={45} height={45} /><span className="connect-stamp-copy"><strong>JESUS YOUTH</strong><small>COORG · 2026</small></span></div>
            <div className="info-row"><span lang="kn">ಸ್ಥಳ</span><p><a href="https://maps.app.goo.gl/JcDpipWDyznzg13h9" target="_blank" rel="noreferrer">ಸೇಂಟ್ ಮೈಕಲ್ ಶಾಲಾ ಸಭಾಂಗಣ<br />ಮಡಿಕೇರಿ, ಕೊಡಗು</a><small className="en-copy">St. Michael’s School Auditorium, Madikeri</small></p></div>
          <div className="info-row"><span lang="kn">ಯಾವಾಗ</span><p>27–30 ಡಿಸೆಂಬರ್ 2026<br /><small>ನಾಲ್ಕು ದಿನಗಳ ಯುವಜನ ಸಮಾವೇಶ</small><small className="en-copy">Four-day youth conference</small></p></div>
          <div className="info-row"><span lang="kn">ಯಾರು</span><p>18–35 ವಯಸ್ಸಿನವರು<br /><small>ನಿಮ್ಮಂತೆಯೇ ಬನ್ನಿ</small><small className="en-copy">Ages 18–35 · Come as you are</small></p></div>
          <div className="info-row"><span lang="kn">ನಿರೀಕ್ಷೆ</span><p>300ಕ್ಕೂ ಹೆಚ್ಚು ಯುವಜನರು<br /><small>ನಂಬಿಕೆ ಮತ್ತು ಸ್ನೇಹದಲ್ಲಿ ಒಂದಾಗಿ</small><small className="en-copy">Gathering in faith and fellowship</small></p></div>
          <div className="info-row"><span lang="kn">ಸಂಪರ್ಕ</span><p><strong>Joy · Co-ordinator</strong><a className="contact-phone" href="tel:+918277372791" aria-label="Call Joy at 82773 72791"><Phone size={12} aria-hidden="true" />82773 72791 <span>Call Joy</span></a><strong>Asha · General Co-ordinator</strong><a className="contact-phone" href="tel:+918951472982" aria-label="Call Asha at 89514 72982"><Phone size={12} aria-hidden="true" />89514 72982 <span>Call Asha</span></a></p></div>
          <div className="faq">
            <h3 lang="kn">ಒಂದಿಷ್ಟು ತ್ವರಿತ ಮಾಹಿತಿ</h3>
            {questions.map((item, index) => <div className="faq-item" key={item.question}>
              <button aria-expanded={openQuestion === index} onClick={() => setOpenQuestion(openQuestion === index ? null : index)}><span className="faq-question"><strong lang="kn">{item.questionKn}</strong><small>{item.question}</small></span><span className="faq-toggle">{openQuestion === index ? "−" : "+"}</span></button>
              {openQuestion === index && <p><span className="kn-copy" lang="kn">{item.answerKn}</span><small className="en-copy">{item.answer}</small></p>}
            </div>)}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand program-logo-link program-logo-link-kn" href="#home" aria-label="Samriddhi 2026 home"><Image className="program-logo" src="/samriddhi-logo-kn.png" alt="Samriddhi 2026 logo in Kannada" width={1032} height={676} /></a>
        <span className="footer-thought"><span lang="kn">ನಂಬಿಕೆಯಲ್ಲಿ ಬೆಳೆಯಿರಿ · ಪ್ರೀತಿಯಿಂದ ಬೆಳಗಿರಿ · ಜೊತೆಯಾಗಿ ನಡೆಯಿರಿ</span><small>GROW DEEPER. LIVE BRIGHTER. WALK TOGETHER.</small></span>
        <a className="footer-directions" href="https://maps.app.goo.gl/JcDpipWDyznzg13h9" target="_blank" rel="noreferrer"><MapPin size={13} aria-hidden="true" /> <span lang="kn">ಮಾರ್ಗದರ್ಶನ</span> <ArrowUpRight size={12} aria-hidden="true" /></a>
        <nav className="footer-socials" aria-label="Follow Jesus Youth Coorg">
          {socialLinks.map(({ label, href, icon: Icon }) => <a key={label} href={href} target="_blank" rel="noreferrer" aria-label={`Follow Jesus Youth Coorg on ${label}`}><Icon size={17} aria-hidden="true" /><span>{label}</span></a>)}
        </nav>
        <a className="back-top" href="#home"><span lang="kn">ಮೇಲಕ್ಕೆ</span> ↑</a>
        <span className="copyright">© 2026 JESUS YOUTH COORG</span>
      </footer>
    </main>
  );
}
