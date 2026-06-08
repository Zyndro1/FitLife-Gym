import { useEffect, useState } from "react";

const navLinks = [
  { label: "Programs", href: "#programs" },
  { label: "Pricing", href: "#pricing" },
  { label: "Trainers", href: "#trainers" },
  { label: "Results", href: "#results" },
  { label: "Contact", href: "#contact" },
];

const programs = [
  {
    tag: "Most Popular",
    title: "Strength Training",
    desc: "Structured lifting plans built for visible muscle and real power.",
    icon: "🏋️",
    tone: "program-warm",
  },
  {
    tag: "Fat Burn",
    title: "HIIT Cardio",
    desc: "High-output circuits that torch calories without wasting time.",
    icon: "⚡",
    tone: "program-red",
  },
  {
    tag: "Recovery",
    title: "Yoga & Wellness",
    desc: "Mobility, breathwork and balance for stronger everyday movement.",
    icon: "🧘",
    tone: "program-steel",
  },
  {
    tag: "Combat Fit",
    title: "Kickboxing",
    desc: "Explosive bag work, conditioning and technique in every session.",
    icon: "🥊",
    tone: "program-smoke",
  },
];

const trainers = [
  {
    initials: "AR",
    name: "Arjun Rao",
    spec: "Strength & Hypertrophy",
    bio: "NSCA-certified coach building disciplined lifters since 2016.",
  },
  {
    initials: "NK",
    name: "Neha Kapoor",
    spec: "HIIT & Fat Loss",
    bio: "Transforms busy professionals with measurable 12-week systems.",
  },
  {
    initials: "VS",
    name: "Vikram Singh",
    spec: "Combat Conditioning",
    bio: "Former state boxer focused on stamina, speed and confidence.",
  },
  {
    initials: "PM",
    name: "Priya Menon",
    spec: "Yoga & Mobility",
    bio: "Restores strength, posture and mobility for long-term performance.",
  },
];

const plans = [
  {
    name: "Starter",
    price: "₹999",
    featured: false,
    features: [
      ["Gym floor access", true],
      ["Basic workout plan", true],
      ["Group classes", false],
      ["Personal coaching", false],
    ],
  },
  {
    name: "Pro",
    price: "₹1,799",
    featured: true,
    features: [
      ["Gym floor access", true],
      ["Structured workout plan", true],
      ["Unlimited group classes", true],
      ["Monthly progress check", true],
    ],
  },
  {
    name: "Elite",
    price: "₹2,999",
    featured: false,
    features: [
      ["24/7 access", true],
      ["Personal coaching", true],
      ["Nutrition guidance", true],
      ["Weekly body analysis", true],
    ],
  },
] as const;

const transformations = [
  ["Rohan", "Lost 18 kg", "16 weeks"],
  ["Aisha", "Gained 7 kg muscle", "6 months"],
  ["Karan", "Lost 11 kg", "12 weeks"],
  ["Meera", "Strength doubled", "5 months"],
  ["Dev", "Lost 22 kg", "8 months"],
  ["Sana", "Lean bulk", "20 weeks"],
];

const testimonials = [
  {
    initials: "RS",
    name: "Ritesh Sharma",
    result: "Lost 18 kg · 2 Years",
    quote:
      "FitLife gave me a plan, a coach and the discipline I never found in other gyms.",
  },
  {
    initials: "AP",
    name: "Ananya Patil",
    result: "Gained Strength · 14 Months",
    quote:
      "The trainers correct every rep. I feel stronger, safer and more confident every week.",
  },
  {
    initials: "MK",
    name: "Mohit Khanna",
    result: "Lost 12 kg · 90 Days",
    quote:
      "No random workouts. Every session had a purpose and the results came fast.",
  },
];

const faqs = [
  [
    "Can I try FitLife before joining?",
    "Yes. Your first 7 days are free, including gym access and a trainer consultation.",
  ],
  [
    "What are the gym timings?",
    "We are open 24/7 for Pro and Elite members. Staffed coaching hours are 6 AM to 10 PM.",
  ],
  [
    "Do beginners get support?",
    "Every new member receives a fitness assessment, starter plan and floor support from certified coaches.",
  ],
  [
    "Are personal trainers included?",
    "Elite includes personal coaching. Starter and Pro members can add PT sessions anytime.",
  ],
  [
    "Is nutrition guidance available?",
    "Yes. Pro includes monthly guidance and Elite includes weekly nutrition check-ins.",
  ],
  [
    "Are there hidden fees?",
    "No. Pricing is transparent, and you can cancel anytime according to your membership cycle.",
  ],
  [
    "Do you have separate changing rooms?",
    "Yes. FitLife has clean changing rooms, lockers, showers and women-friendly workout zones.",
  ],
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const reveals = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    reveals.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.classList.toggle("menu-locked", menuOpen);
    return () => document.body.classList.remove("menu-locked");
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <nav className="nav-shell" aria-label="Primary navigation">
          <a className="brand" href="#top" onClick={closeMenu} aria-label="FitLife home">
            <span>FIT</span>LIFE
          </a>
          <div className="desktop-links">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </div>
          <a className="btn btn-gold nav-cta" href="#pricing">
            Join Now
          </a>
          <button
            className={`hamburger ${menuOpen ? "is-open" : ""}`}
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            <span />
            <span />
            <span />
          </button>
        </nav>
      </header>

      <div className={`mobile-menu ${menuOpen ? "is-open" : ""}`} aria-hidden={!menuOpen}>
        <a className="brand mobile-brand" href="#top" onClick={closeMenu}>
          <span>FIT</span>LIFE
        </a>
        {navLinks.map((link) => (
          <a key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </a>
        ))}
        <a className="btn btn-black" href="#pricing" onClick={closeMenu}>
          Join Now
        </a>
      </div>

      <main id="top">
        <section className="hero section-grid" aria-labelledby="hero-title">
          <div className="hero-content">
            <div className="badge hero-load delay-1">
              <span className="pulse-dot" /> Bengaluru's #1 Premium Gym
            </div>
            <h1 id="hero-title" className="hero-title hero-load delay-2">
              FORGE
              <span>YOUR</span>
              BEST SELF
            </h1>
            <p className="hero-copy hero-load delay-3">
              Expert coaching, structured programs and a community built for transformation.
            </p>
            <div className="hero-actions hero-load delay-4">
              <a className="btn btn-gold" href="#pricing">
                Start Free Trial
              </a>
              <a className="btn btn-outline" href="#programs">
                Explore Programs
              </a>
            </div>
          </div>
          <div className="hero-stats hero-load delay-5" aria-label="FitLife achievements">
            <div>
              <strong>2000+</strong>
              <span>Members</span>
            </div>
            <div>
              <strong>15+</strong>
              <span>Trainers</span>
            </div>
            <div>
              <strong>8</strong>
              <span>Years</span>
            </div>
            <div>
              <strong>24/7</strong>
              <span>Access</span>
            </div>
          </div>
        </section>

        <section className="marquee" aria-label="FitLife programs">
          <div className="marquee-track">
            {Array.from({ length: 2 }).map((_, group) => (
              <div className="marquee-group" key={group} aria-hidden={group === 1}>
                <span>STRENGTH TRAINING</span><b>·</b>
                <span>CARDIO ZONE</span><b>·</b>
                <span>YOGA & WELLNESS</span><b>·</b>
                <span>PERSONAL TRAINING</span><b>·</b>
                <span>ZUMBA</span><b>·</b>
                <span>CROSSFIT</span><b>·</b>
                <span>NUTRITION COACHING</span><b>·</b>
              </div>
            ))}
          </div>
        </section>

        <section className="section about" id="about" data-reveal>
          <div className="about-stats">
            <div><strong>2000+</strong><span>Members transformed</span></div>
            <div><strong>15+</strong><span>Certified coaches</span></div>
            <div><strong>8</strong><span>Years in Bengaluru</span></div>
            <div><strong>12K</strong><span>Sq.ft training floor</span></div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">Not just a gym</p>
            <h2>A TRANSFORMATION ENGINE</h2>
            <p>
              FitLife is built for people who want proof, structure and pressure-tested coaching.
              Every member gets a clear plan, tracked progress and a floor team that knows when to push.
            </p>
            <ul className="gold-list">
              <li>Expert Trainers</li>
              <li>Premium Equipment</li>
              <li>Proven Results</li>
            </ul>
            <a className="text-link" href="#results">View Our Story</a>
          </div>
        </section>

        <section className="section" id="programs" data-reveal>
          <div className="section-heading">
            <p className="eyebrow">Programs</p>
            <h2>CHOOSE YOUR <span>BATTLE</span></h2>
          </div>
          <div className="program-grid">
            {programs.map((program) => (
              <article className={`program-card ${program.tone}`} key={program.title}>
                <div className="program-icon" aria-hidden="true">{program.icon}</div>
                <div className="program-content">
                  <p className="program-tag">{program.tag}</p>
                  <h3>{program.title}</h3>
                  <p>{program.desc}</p>
                  <a href="#pricing">Explore Program <span>→</span></a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section trainers" id="trainers" data-reveal>
          <div className="section-heading compact">
            <p className="eyebrow">Coaching team</p>
            <h2>MEET THE <span>COACHES</span></h2>
          </div>
          <div className="trainer-grid">
            {trainers.map((trainer) => (
              <article className="trainer-card" key={trainer.name}>
                <div className="avatar" aria-hidden="true">{trainer.initials}</div>
                <h3>{trainer.name}</h3>
                <p className="trainer-spec">{trainer.spec}</p>
                <p>{trainer.bio}</p>
                <div className="social-row" aria-label={`${trainer.name} social links`}>
                  <a href="#contact" aria-label="Instagram">IG</a>
                  <a href="#contact" aria-label="Facebook">FB</a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section pricing" id="pricing" data-reveal>
          <div className="section-heading compact">
            <p className="eyebrow">Membership</p>
            <h2>PICK YOUR <span>PLAN</span></h2>
          </div>
          <div className="pricing-grid">
            {plans.map((plan) => (
              <article className={`price-card ${plan.featured ? "featured" : ""}`} key={plan.name}>
                {plan.featured && <div className="popular-badge">MOST POPULAR</div>}
                <h3>{plan.name}</h3>
                <div className="price"><span>{plan.price}</span>/mo</div>
                <ul>
                  {plan.features.map(([feature, included]) => (
                    <li className={!included ? "disabled" : ""} key={feature}>
                      <span>{included ? "✓" : "×"}</span>{feature}
                    </li>
                  ))}
                </ul>
                <a className={`btn ${plan.featured ? "btn-gold" : "btn-outline"}`} href="#contact">
                  Start Free Trial
                </a>
              </article>
            ))}
          </div>
          <p className="pricing-note">First 7 days free. No hidden fees. Cancel anytime.</p>
        </section>

        <section className="section results" id="results" data-reveal>
          <div className="section-heading compact">
            <p className="eyebrow">Transformation gallery</p>
            <h2>REAL <span>RESULTS</span></h2>
          </div>
          <div className="result-grid">
            {transformations.map(([name, result, duration], index) => (
              <article className="result-tile" key={`${name}-${result}`}>
                <div className="before-after" aria-label={`${name} transformation placeholder`}>
                  <div>BEFORE</div>
                  <div>AFTER</div>
                </div>
                <div className="result-overlay">
                  <strong>{name}</strong>
                  <span>{result} · {duration}</span>
                </div>
                <span className="result-number">0{index + 1}</span>
              </article>
            ))}
          </div>
          <a className="text-link centered" href="#contact">See More Transformations →</a>
        </section>

        <section className="section testimonials" data-reveal>
          <div className="section-heading compact">
            <p className="eyebrow">Member proof</p>
            <h2>MEMBERS WHO <span>SHOW UP</span></h2>
          </div>
          <div className="testimonial-grid">
            {testimonials.map((testimonial) => (
              <article className="testimonial-card" key={testimonial.name}>
                <div className="stars" aria-label="5 star rating">★★★★★</div>
                <blockquote>“{testimonial.quote}”</blockquote>
                <div className="member-row">
                  <div className="avatar small" aria-hidden="true">{testimonial.initials}</div>
                  <div>
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.result}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section faq" data-reveal>
          <div className="section-heading compact">
            <p className="eyebrow">Questions</p>
            <h2>NO EXCUSES <span>LEFT</span></h2>
          </div>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => {
              const isOpen = openFaq === index;
              return (
                <article className={`faq-item ${isOpen ? "is-open" : ""}`} key={question}>
                  <button type="button" onClick={() => setOpenFaq(isOpen ? -1 : index)} aria-expanded={isOpen}>
                    <span>{question}</span>
                    <strong>{isOpen ? "−" : "+"}</strong>
                  </button>
                  <div className="faq-answer" style={{ maxHeight: isOpen ? "160px" : "0px" }}>
                    <p>{answer}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="cta-section" id="contact" data-reveal>
          <p className="eyebrow">Limited trial slots this week</p>
          <h2>YOUR JOURNEY BEGINS NOW</h2>
          <p>Book your free trial today and train with a coach before you commit.</p>
          <div className="hero-actions centered-actions">
            <a className="btn btn-gold" href="tel:+919876543210">📞 Call Now</a>
            <a className="btn btn-outline" href="https://wa.me/919876543210" target="_blank" rel="noreferrer">WhatsApp Us</a>
          </div>
          <address>FitLife Gym, Indiranagar, Bengaluru · Open 24/7 · Staffed 6 AM - 10 PM</address>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-grid">
          <div>
            <a className="brand" href="#top"><span>FIT</span>LIFE</a>
            <p>Not just a gym. A transformation engine for serious Indian fitness enthusiasts.</p>
          </div>
          <div>
            <h3>Programs</h3>
            <a href="#programs">Strength Training</a>
            <a href="#programs">HIIT Cardio</a>
            <a href="#programs">Yoga & Wellness</a>
            <a href="#programs">Kickboxing</a>
          </div>
          <div>
            <h3>Gym</h3>
            <a href="#trainers">Trainers</a>
            <a href="#pricing">Pricing</a>
            <a href="#results">Results</a>
            <a href="#contact">Contact</a>
          </div>
          <div>
            <h3>Contact</h3>
            <p>Indiranagar, Bengaluru, Karnataka 560038</p>
            <a href="tel:+919876543210">+91 98765 43210</a>
            <a href="mailto:join@fitlifegym.in">join@fitlifegym.in</a>
            <div className="social-row footer-social">
              <a href="#contact" aria-label="Instagram">IG</a>
              <a href="#contact" aria-label="Facebook">FB</a>
              <a href="#contact" aria-label="YouTube">YT</a>
              <a href="https://wa.me/919876543210" aria-label="WhatsApp">WA</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 FitLife Gym. All rights reserved.</span>
          <span>Built for discipline, strength and results.</span>
        </div>
      </footer>
    </>
  );
}

export default App;