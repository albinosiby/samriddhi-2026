"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowDown, ArrowRight, ArrowUpRight, Backpack, BookOpen, CalendarDays, ChevronDown, CreditCard, MapPin, MoveUpRight, Phone, ShieldCheck, Sparkles, Utensils } from "lucide-react";

// Participant information: keep these details together for easy updates as plans are confirmed.
const participantInfo = [
  {
    id: "fee",
    title: "Registration fee",
    summary: "₹1,000 per participant",
    icon: CreditCard,
    details: ["Pay by cash, spot payment, UPI, or bank transfer.", "Partial payment facility is available.", "UPI IDs and bank-transfer instructions will be shared once confirmed."],
  },
  {
    id: "deadline",
    title: "Registration deadline",
    summary: "Tentatively 10 December 2026",
    icon: CalendarDays,
    details: ["The deadline is tentative and may be updated by the organizers.", "Register early so the team can plan accommodation and meals."],
  },
  {
    id: "safety",
    title: "Accommodation & safety",
    summary: "Separate accommodation for boys and girls",
    icon: ShieldCheck,
    details: ["Boys and girls will have separate accommodation.", "Same-gender volunteers and responsible security elders will supervise."],
  },
  {
    id: "food",
    title: "Food & meals",
    summary: "Vegetarian and non-vegetarian options",
    icon: Utensils,
    details: ["Vegetarian and non-vegetarian meal options will be available.", "Enjoy a mix of Kodagu and Kerala-style cuisine."],
  },
  {
    id: "travel",
    title: "Transportation & directions",
    summary: "Stuart Hill, Madikeri · Pin 571201",
    icon: MapPin,
    details: ["Venue: St. Michael’s School Auditorium, Stuart Hill, Madikeri – 571201.", "From KSRTC Madikeri Bus Stand: about 7 minutes by vehicle or 16–18 minutes on foot.", "From Madikeri Private Bus Station: take an auto-rickshaw or cab towards Stuart Hill and GT Circle."],
  },
  {
    id: "packing",
    title: "Things to bring",
    summary: "A few essentials for four days in Madikeri",
    icon: Backpack,
    details: ["Bible, pen, and notebook.", "Toiletries and enough clothes for four days.", "Ethnic or traditional wear.", "Warm layers for chilly weather: sweaters, comforter or blanket, cap, and hand gloves."],
  },
  {
    id: "contacts",
    title: "Organiser & emergency contacts",
    summary: "Official assistance details coming soon",
    icon: Phone,
    details: ["Official contact details and emergency assistance numbers will be shared via WhatsApp soon."],
  },
];

const venueMapLink = "https://maps.app.goo.gl/JcDpipWDyznzg13h9";
const venueMapEmbed = "https://www.google.com/maps?q=St.%20Michael%27s%20School%20Auditorium%2C%20Stuart%20Hill%2C%20Madikeri%20571201&output=embed";

const questions = [
  {
    question: "Who is Samriddhi for?",
    answer: "Samriddhi 2026 is for young people aged 18–35. Come as you are, and bring a friend along.",
  },
  {
    question: "When and where is it happening?",
    answer: "Samriddhi 2026 runs from 27–30 December at St. Michael’s School Auditorium in Madikeri, Kodagu.",
  },
  {
    question: "How do I get updates?",
    answer: "Call Joy, Co-ordinator, on 82773 72791 or Asha, General Co-ordinator, on 89514 72982 for registration details.",
  },
];

export default function Home() {
  const [openQuestion, setOpenQuestion] = useState<number | null>(0);
  const [openParticipantCard, setOpenParticipantCard] = useState<string | null>("travel");

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    const revealTargets = document.querySelectorAll<HTMLElement>(
      ".section-kicker, .intro-grid, .value-strip, .experience-photo, .experience-panel, .outcomes-heading, .outcome-card, .speakers-heading, .speaker-card, .gallery-heading, .gallery-item, .participant-heading, .participant-deadline, .participant-card, .scripture-main, .scripture-youth, .connect-main, .connect-side",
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
          <div className="eyebrow light"><span className="eyebrow-dot" /> SAMRIDDHI 2026 · JESUS YOUTH COORG</div>
          <h1>One voice.<br />All <em>in.</em></h1>
          <p className="hero-description">Live worship, heartfelt adoration, and the joy of finding your people.</p>
          <p className="hero-kannada" lang="kn">ನಂಬಿಕೆಯಲ್ಲಿ ಬೆಳೆದು, ಸ್ನೇಹದಲ್ಲಿ ಒಂದಾಗಿ, ಹೊಸ ಕನಸುಗಳೊಂದಿಗೆ ಮುಂದೆ ಸಾಗೋಣ.</p>
          <div className="hero-actions">
            <a className="button button-cream" href="#about">Discover Samriddhi <ArrowRight size={17} /></a>
            <a className="button button-orange" href="https://docs.google.com/forms/d/e/1FAIpQLSfDuj3-WSekabp9TADvA1TtWlCkdLX61NT8Rpl7mE8fVbFW3g/viewform?usp=publish-editor" target="_blank" rel="noreferrer">Register now <ArrowUpRight size={16} /></a>
            <a className="button button-guide" href="#participant-guide"><BookOpen size={16} /> Participant Guide <ArrowDown size={14} /></a>
          </div>
        </div>
        <div className="hero-note"><span className="note-star">✳</span><span>Praise loud.<br />Live bright.</span></div>
        <a className="scroll-cue" href="#about" aria-label="Scroll to discover"><span>SCROLL TO DISCOVER</span><ArrowDown size={14} /></a>
        <div className="hero-vertical">COORG · INDIA</div>
      </section>

      <section className="ticker" aria-label="A time to grow"><div className="ticker-track">
        {Array.from({ length: 4 }, (_, i) => <span key={i}>GROW DEEPER <i>✳</i> LIVE BRIGHTER <i>✳</i> WALK TOGETHER <i>✳</i></span>)}
      </div></section>

      <section id="about" className="section intro-section">
        <div className="section-kicker"><span>01</span><span className="kicker-line" /> THE HEART OF IT</div>
        <div className="intro-grid">
          <h2>Not just a<br />weekend away.<br /><span>A step toward</span><br /><em>who you’re becoming.</em></h2>
          <div className="intro-copy">
            <span className="sunburst">✳</span>
            <p className="large-copy">Samriddhi means abundance. Not the loud, more-is-more kind. The kind that grows quietly: in faith, in friendship, in becoming fully yourself.</p>
            <p>Samriddhi 2026 brings young people together in the heart of Coorg for space to reflect, encounter God, share honestly, and take the next step with a community beside you.</p>
            <a className="text-link" href="#experience">Get a feel for the gathering <ArrowRight size={16} /></a>
          </div>
        </div>
        <div className="value-strip">
          <div><span className="value-icon"><Sparkles size={19} /></span><span>Rooted in faith</span></div>
          <span className="value-separator">✳</span>
          <div><span className="value-icon value-icon-peach">♡</span><span>Made for community</span></div>
          <span className="value-separator">✳</span>
          <div><span className="value-icon value-icon-green">↗</span><span>Open to what’s next</span></div>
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
          <div className="section-kicker light"><span>02</span><span className="kicker-line" /> A GATHERING WITH ROOM TO BREATHE</div>
          <h2>Come for the<br />encounter.<br /><em>Stay for your people.</em></h2>
          <p className="experience-intro">A welcoming space to slow down and reconnect—with God, with each other, and with the person you’re called to be.</p>
          <div className="experience-list">
            <div><span>01</span><p><strong>Make space</strong><small>Step away from the rush and listen for what matters.</small></p><span className="list-mark">✳</span></div>
            <div><span>02</span><p><strong>Find your people</strong><small>Meet others who are figuring out faith and life, too.</small></p><span className="list-mark">✳</span></div>
            <div><span>03</span><p><strong>Carry it forward</strong><small>Leave with renewed courage for the everyday.</small></p><span className="list-mark">✳</span></div>
          </div>
          <p className="details-note">Four days together in Madikeri · 27–30 December 2026.</p>
        </div>
      </section>

      <section id="outcomes" className="section outcomes-section">
        <div className="section-kicker"><span>03</span><span className="kicker-line" /> WHAT YOU TAKE WITH YOU</div>
        <div className="outcomes-heading"><h2>Let it change<br /><em>your ordinary.</em></h2><p>Some things don’t stay at the gathering.<br />They find their way into Monday morning.</p></div>
        <div className="outcome-cards">
          <article className="outcome-card outcome-card-lime"><div className="card-index">01 / WITHIN</div><span className="outcome-art art-sun">✳</span><h3>A steadier<br />sense of self.</h3><p>Space to hear your own voice again—and trust where it’s leading.</p><span className="card-bottom">ROOTED & RENEWED <ArrowUpRight size={16} /></span></article>
          <article className="outcome-card outcome-card-peach"><div className="card-index">02 / TOGETHER</div><span className="outcome-art art-heart">♡</span><h3>People who<br />get it.</h3><p>Real connections with a community that keeps showing up.</p><span className="card-bottom">KNOWN & HELD <ArrowUpRight size={16} /></span></article>
          <article className="outcome-card outcome-card-lavender"><div className="card-index">03 / OUTWARD</div><span className="outcome-art art-arrow">↗</span><h3>Courage for<br />what’s next.</h3><p>A little more clarity, hope, and courage for the road ahead.</p><span className="card-bottom">READY TO GROW <ArrowUpRight size={16} /></span></article>
        </div>
      </section>

      <section id="speakers" className="speakers-section">
        <div className="section-kicker"><span>04</span><span className="kicker-line" /> PEOPLE WHO GUIDE US</div>
        <div className="speakers-heading"><h2>Faith-filled voices.<br /><em>One shared journey.</em></h2><p>Meet the guests joining Samriddhi 2026 in Madikeri.</p></div>
        <div className="speaker-grid">
          <article className="speaker-card"><span className="speaker-index">INAUGURATION · 01</span><span className="speaker-symbol">✳</span><h3>Most Rev. Dr. Francis Serrao, SJ</h3><p>Bishop of Mysore Diocese</p></article>
          <article className="speaker-card"><span className="speaker-index">RESOURCE PERSON · 02</span><span className="speaker-symbol">✳</span><h3>Rev. Fr. Fraaklin D’Souza</h3><p>Diocese of Shimoga</p></article>
          <article className="speaker-card"><span className="speaker-index">RESOURCE PERSON · 03</span><span className="speaker-symbol">✳</span><h3>Rev. Fr. Maria Xavier</h3><p>Director, Youth Commission<br />Diocese of Mysore</p></article>
          <article className="speaker-card"><span className="speaker-index">PRAYERFUL WISHES · 04</span><span className="speaker-symbol">✳</span><h3>Most Rev. James Patteril, CMF</h3><p>Bishop of the Syro-Malabar Catholic Eparchy of Belthangady</p></article>
        </div>
      </section>

      <section id="gallery" className="gallery-section">
        <div className="section-kicker"><span>05</span><span className="kicker-line" /> THE GALLERY</div>
        <div className="gallery-heading"><h2>The moments<br /><em>we gather for.</em></h2><p>A glimpse of the energy: praise, connection, and room to grow.</p></div>
        <div className="gallery-grid">
          <figure className="gallery-item gallery-feature">
            <Image className="gallery-image" src="/community-worship.jpg" alt="Worshippers raising their hands together under blue stage lights" fill sizes="(max-width: 700px) 84vw, 34vw" />
            <figcaption><span>01 · PRAISE</span><strong>One voice, lifted.</strong></figcaption>
          </figure>
          <figure className="gallery-item gallery-community">
            <Image className="gallery-image" src="/community-youth.jpg" alt="Young people gathered together outdoors, smiling and listening at a youth event" fill sizes="(max-width: 700px) 84vw, 58vw" />
            <figcaption><span>02 · COMMUNITY</span><strong>Find your people.</strong></figcaption>
          </figure>
          <figure className="gallery-item gallery-journey">
            <Image className="gallery-image" src="/forest-youth.jpg" alt="A group of young people hiking together through a forest" fill sizes="(max-width: 700px) 84vw, 58vw" />
            <figcaption><span>03 · THE JOURNEY</span><strong>Take the next step.</strong></figcaption>
          </figure>
          <figure className="gallery-item">
            <Image className="gallery-image" src="/stage-story-apple.webp" alt="Young performer on stage holding an apple beside a basket" fill sizes="(max-width: 700px) 92vw, 42vw" loading="lazy" />
            <figcaption><span>04 · ON STAGE</span><strong>A scene to remember.</strong></figcaption>
          </figure>
          <figure className="gallery-item">
            <Image className="gallery-image" src="/youth-awareness-performance.webp" alt="Clown performer making a stop gesture during an awareness skit" fill sizes="(max-width: 700px) 92vw, 42vw" loading="lazy" />
            <figcaption><span>05 · USE YOUR VOICE</span><strong>Make the message heard.</strong></figcaption>
          </figure>
          <figure className="gallery-item">
            <Image className="gallery-image" src="/community-laugh.webp" alt="Youth volunteer holding a playful directional sign at the event" fill sizes="(max-width: 700px) 92vw, 42vw" loading="lazy" />
            <figcaption><span>06 · THE FUN</span><strong>Follow the laughter.</strong></figcaption>
          </figure>
          <figure className="gallery-item">
            <Image className="gallery-image" src="/creative-performance.webp" alt="Two young women working together on a basket at the event" fill sizes="(max-width: 700px) 92vw, 42vw" loading="lazy" />
            <figcaption><span>07 · TOGETHER</span><strong>Make something together.</strong></figcaption>
          </figure>
          <figure className="gallery-item">
            <Image className="gallery-image" src="/community-stage-story.webp" alt="A youth cast performing a folk-inspired scene on stage" fill sizes="(max-width: 700px) 92vw, 42vw" loading="lazy" />
            <figcaption><span>08 · PERFORMANCE</span><strong>Stories in motion.</strong></figcaption>
          </figure>
          <figure className="gallery-item">
            <Image className="gallery-image" src="/youth-stage-moment.webp" alt="Young performer carrying an apple under stage lights" fill sizes="(max-width: 700px) 92vw, 42vw" loading="lazy" />
            <figcaption><span>09 · ON STAGE</span><strong>A moment of wonder.</strong></figcaption>
          </figure>
          <figure className="gallery-item">
            <Image className="gallery-image" src="/cultural-celebration.webp" alt="Young people performing together on a decorated stage" fill sizes="(max-width: 700px) 92vw, 42vw" loading="lazy" />
            <figcaption><span>10 · CELEBRATION</span><strong>One stage, many stories.</strong></figcaption>
          </figure>
        </div>
      </section>

      <section className="scripture-section" aria-label="Words from Scripture">
        <div className="scripture-main">
          <div className="eyebrow"><span className="eyebrow-dot" /> SAMRIDDHI 2026 · THEME VERSE</div>
          <blockquote>“Let the word of Christ dwell in you <em>richly.</em>”</blockquote>
          <cite><a href="https://www.biblegateway.com/passage/?search=Colossians%203%3A16&version=WEB" target="_blank" rel="noreferrer">COLOSSIANS 3:16 · WORLD ENGLISH BIBLE</a></cite>
          <p className="kannada-scripture theme-kannada" lang="kn">ಕ್ರಿಸ್ತ ಯೇಸುವಿನ ವಾಕ್ಯ ನಿಮ್ಮಲ್ಲಿ ನೆಲೆಸಿ, ಸಮೃದ್ಧಿಯಾಗಿ ಬೆಳೆಯಲಿ.</p>
        </div>
        <aside className="scripture-youth">
          <span>FOR THE YOUNG</span>
          <blockquote>“Let no man despise your youth.”</blockquote>
          <cite><a href="https://www.biblegateway.com/passage/?search=1%20Timothy%204%3A12&version=WEB" target="_blank" rel="noreferrer">1 TIMOTHY 4:12 · WEB</a></cite>
          <p className="kannada-scripture" lang="kn">ನಿನ್ನ ಯೌವನವನ್ನು ಯಾರೂ ತಿರಸ್ಕರಿಸದಿರಲಿ. ಮಾತು, ನಡತೆ, ಪ್ರೀತಿ, ನಂಬಿಕೆ ಮತ್ತು ಶುದ್ಧತೆಯಲ್ಲಿ ವಿಶ್ವಾಸಿಗಳಿಗೆ ಮಾದರಿಯಾಗಿರು.</p>
          <small className="kannada-source" lang="kn">1 ತಿಮೋಥೆಯನಿಗೆ 4:12 · ಕನ್ನಡ ಭಾವಾನುವಾದ</small>
        </aside>
      </section>

      <section id="participant-guide" className="participant-section">
        <div className="section-kicker"><span>06</span><span className="kicker-line" /> PARTICIPANT GUIDE · PLAN YOUR STAY</div>
        <div className="participant-heading">
          <h2>Everything for<br /><em>your days in Coorg.</em></h2>
          <p>Practical details for your Samriddhi stay. We’ll update this guide as the organizing team confirms more information.</p>
        </div>
        <div className="participant-deadline" role="status">
          <span className="deadline-icon"><CalendarDays size={22} aria-hidden="true" /></span>
          <div className="deadline-copy"><span>REGISTRATION DEADLINE · TENTATIVE</span><strong>10 December 2026</strong><small>Register early to help us plan your stay.</small></div>
          <a href="https://docs.google.com/forms/d/e/1FAIpQLSfDuj3-WSekabp9TADvA1TtWlCkdLX61NT8Rpl7mE8fVbFW3g/viewform?usp=publish-editor" target="_blank" rel="noreferrer">Register now <ArrowUpRight size={15} /></a>
        </div>
        <div className="participant-grid">
          {participantInfo.map((card) => {
            const Icon = card.icon;
            const isOpen = openParticipantCard === card.id;
            const panelId = `participant-panel-${card.id}`;
            return (
              <article className={`participant-card${isOpen ? " is-open" : ""}`} key={card.id}>
                <button className="participant-card-trigger" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenParticipantCard(isOpen ? null : card.id)}>
                  <span className="participant-icon"><Icon size={20} aria-hidden="true" /></span>
                  <span className="participant-card-label"><strong>{card.title}</strong><small>{card.summary}</small></span>
                  <ChevronDown className="participant-chevron" size={18} aria-hidden="true" />
                </button>
                {isOpen && <div className="participant-card-body" id={panelId}>
                  <ul>{card.details.map((detail) => <li key={detail}>{detail}</li>)}</ul>
                  {card.id === "travel" && <div className="participant-map-wrap">
                    <iframe
                      className="participant-map"
                      src={venueMapEmbed}
                      title="Map to St. Michael’s School Auditorium, Stuart Hill, Madikeri"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                    <a className="participant-directions" href={venueMapLink} target="_blank" rel="noreferrer"><MapPin size={15} aria-hidden="true" /> Open navigation in Google Maps <ArrowUpRight size={14} aria-hidden="true" /></a>
                  </div>}
                </div>}
              </article>
            );
          })}
        </div>
      </section>

      <section id="connect" className="connect-section">
        <div className="connect-main">
          <div className="section-kicker light"><span>07</span><span className="kicker-line" /> YOUR NEXT STEP</div>
          <h2>We saved<br />you <em>a place.</em></h2>
          <p>Join 300+ young people expected in Madikeri for four days of faith, fellowship, and renewal. Register for Samriddhi 2026 and reserve your place.</p>
          <a className="button button-orange" href="https://docs.google.com/forms/d/e/1FAIpQLSfDuj3-WSekabp9TADvA1TtWlCkdLX61NT8Rpl7mE8fVbFW3g/viewform?usp=publish-editor" target="_blank" rel="noreferrer">Register for Samriddhi <MoveUpRight size={17} /></a>
        </div>
        <div className="connect-side">
          <div className="connect-stamp"><Image className="jy-logo-mark" src="/jesus-youth-logo.png" alt="Jesus Youth logo" width={45} height={45} /><span className="connect-stamp-copy"><strong>JESUS YOUTH</strong><small>COORG · 2026</small></span></div>
          <div className="info-row"><span>WHERE</span><p><a href="https://maps.app.goo.gl/JcDpipWDyznzg13h9" target="_blank" rel="noreferrer">St. Michael’s School Auditorium<br />Madikeri, Kodagu</a></p></div>
          <div className="info-row"><span>WHEN</span><p>27–30 December 2026<br /><small>Four-day youth conference</small></p></div>
          <div className="info-row"><span>WHO</span><p>Ages 18–35<br /><small>Come as you are</small></p></div>
          <div className="info-row"><span>EXPECTED</span><p>300+ young people<br /><small>Gathering in faith and fellowship</small></p></div>
          <div className="info-row"><span>CONTACT</span><p><strong>Joy · Co-ordinator</strong><a className="contact-phone" href="tel:+918277372791" aria-label="Call Joy at 82773 72791"><Phone size={12} aria-hidden="true" />82773 72791 <span>Call Joy</span></a><strong>Asha · General Co-ordinator</strong><a className="contact-phone" href="tel:+918951472982" aria-label="Call Asha at 89514 72982"><Phone size={12} aria-hidden="true" />89514 72982 <span>Call Asha</span></a></p></div>
          <div className="faq">
            <h3>A few quick things</h3>
            {questions.map((item, index) => <div className="faq-item" key={item.question}>
              <button aria-expanded={openQuestion === index} onClick={() => setOpenQuestion(openQuestion === index ? null : index)}>{item.question}<span>{openQuestion === index ? "−" : "+"}</span></button>
              {openQuestion === index && <p>{item.answer}</p>}
            </div>)}
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand program-logo-link program-logo-link-kn" href="#home" aria-label="Samriddhi 2026 home"><Image className="program-logo" src="/samriddhi-logo-kn.png" alt="Samriddhi 2026 logo in Kannada" width={1032} height={676} /></a>
        <span className="footer-thought">GROW DEEPER. LIVE BRIGHTER. WALK TOGETHER.</span>
        <a className="footer-directions" href="https://maps.app.goo.gl/JcDpipWDyznzg13h9" target="_blank" rel="noreferrer"><MapPin size={13} aria-hidden="true" /> GET DIRECTIONS <ArrowUpRight size={12} aria-hidden="true" /></a>
        <a className="back-top" href="#home">BACK TO TOP ↑</a>
        <span className="copyright">© 2026 JESUS YOUTH COORG</span>
      </footer>
    </main>
  );
}
