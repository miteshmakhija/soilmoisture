import { useEffect, useState } from "react";
import useContent from "./useContent.js";

const NAV = [
  ["about", "About"],
  ["iitkgp", "IIT Kharagpur"],
  ["speakers", "Speakers"],
  ["programme", "Programme"],
  ["eligibility", "Eligibility & Travel"],
  ["sponsors", "Sponsors"],
  ["venue", "Venue"],
  ["contact", "Contact"],
];

const isTBA = (v) => !v || String(v).trim().toUpperCase() === "TBA";

function initials(name) {
  if (!name || name === "To be announced") return "?";
  return name
    .replace(/^(Prof\.|Dr\.|Mr\.|Ms\.)\s*/i, "")
    .split(/\s+/)
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

function Avatar({ photo, name, size = "md" }) {
  return photo ? (
    <img className={`avatar avatar-${size}`} src={photo} alt={name} loading="lazy" />
  ) : (
    <div className={`avatar avatar-${size} avatar-empty`} aria-hidden="true">
      {initials(name)}
    </div>
  );
}

function Section({ id, eyebrow, title, children, tone }) {
  return (
    <section id={id} className={`section ${tone ? `section-${tone}` : ""}`}>
      <div className="container">
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        {title && <h2 className="section-title">{title}</h2>}
        {children}
      </div>
    </section>
  );
}

function Header({ event, application }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className={`header ${scrolled ? "header-solid" : ""}`}>
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={() => setOpen(false)}>
          <img src="/favicon.svg" alt="" width="34" height="34" />
          <span>
            <strong>{event.shortName}</strong>
            <small>IIT Kharagpur</small>
          </span>
        </a>
        <button
          className="menu-btn"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>
        <nav className={`nav ${open ? "nav-open" : ""}`}>
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>
              {label}
            </a>
          ))}
          <a href="#apply" className="btn btn-sm btn-accent" onClick={() => setOpen(false)}>
            {application.isOpen ? "Apply now" : "How to apply"}
          </a>
        </nav>
      </div>
    </header>
  );
}

function Countdown({ startDate }) {
  const target = startDate ? new Date(startDate).getTime() : NaN;
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    if (Number.isNaN(target)) return;
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, [target]);
  if (Number.isNaN(target) || target <= now) return null;
  const s = Math.floor((target - now) / 1000);
  const parts = [
    [Math.floor(s / 86400), "days"],
    [Math.floor((s % 86400) / 3600), "hours"],
    [Math.floor((s % 3600) / 60), "min"],
    [s % 60, "sec"],
  ];
  return (
    <div className="countdown" aria-label="Countdown to the school">
      {parts.map(([v, l]) => (
        <div key={l}>
          <strong>{String(v).padStart(2, "0")}</strong>
          <span>{l}</span>
        </div>
      ))}
    </div>
  );
}

function SoilArt() {
  // Decorative cross-section: sky, satellite, soil layers with moisture droplets.
  return (
    <svg className="soil-art" viewBox="0 0 1440 260" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 70 Q 360 30 720 60 T 1440 50 V260 H0Z" fill="#5c8a3a" />
      <path d="M0 92 Q 360 62 720 86 T 1440 78 V260 H0Z" fill="#8a5a2b" />
      <path d="M0 150 Q 400 130 760 150 T 1440 140 V260 H0Z" fill="#6e4521" />
      <path d="M0 210 Q 420 195 800 212 T 1440 205 V260 H0Z" fill="#53331a" />
      {[120, 300, 470, 640, 820, 990, 1160, 1330].map((x, i) => (
        <circle key={x} cx={x} cy={i % 2 ? 125 : 180} r="5" fill="#7cc8ec" opacity="0.85" />
      ))}
      {[210, 560, 900, 1250].map((x) => (
        <circle key={x} cx={x} cy="232" r="4" fill="#7cc8ec" opacity="0.6" />
      ))}
    </svg>
  );
}

function Hero({ event, application, image }) {
  return (
    <section id="top" className={`hero ${image ? "hero-photo" : ""}`}>
      {image && <img className="hero-bg" src={image.src} alt="" fetchpriority="high" />}
      <div className="hero-glow" />
      <svg className="satellite" viewBox="0 0 120 60" aria-hidden="true">
        <rect x="45" y="20" width="30" height="20" rx="3" fill="#e8eef7" />
        <rect x="2" y="24" width="38" height="12" fill="#4fb3d9" />
        <rect x="80" y="24" width="38" height="12" fill="#4fb3d9" />
        <path d="M60 40 L60 52" stroke="#e8eef7" strokeWidth="2" />
      </svg>
      <div className="container hero-inner">
        <p className="hero-kicker">{event.sponsorLine}</p>
        <h1>
          {event.title}
          <span>{event.shortName.replace(/^ISMS\s*/, "")} · {event.edition}</span>
        </h1>
        <p className="hero-tagline">{event.tagline}</p>
        <div className="hero-meta">
          <div>
            <span className="meta-label">When</span>
            <strong>{event.datesText}</strong>
          </div>
          <div>
            <span className="meta-label">Where</span>
            <strong>{event.host}</strong>
          </div>
          <div>
            <span className="meta-label">Apply by</span>
            <strong>{event.applicationDeadlineText}</strong>
          </div>
        </div>
        <div className="hero-cta">
          <a href="#apply" className="btn btn-accent">
            {application.isOpen ? "Apply now" : "Application details"}
          </a>
          <a href="#about" className="btn btn-ghost">
            About the school
          </a>
        </div>
        <Countdown startDate={event.startDate} />
      </div>
      <SoilArt />
    </section>
  );
}

function Credit({ img }) {
  if (!img) return null;
  return (
    <a className="credit" href={img.page} target="_blank" rel="noreferrer">
      {img.author} · {img.license}
    </a>
  );
}

function Measurement({ measurement, images }) {
  if (!measurement) return null;
  return (
    <div className="measure">
      <h3 className="sub-title">{measurement.title}</h3>
      <p className="lead">{measurement.intro}</p>
      <div className="grid grid-4">
        {measurement.items.map((m) => {
          const img = images?.[m.image];
          return (
            <article className="card measure-card" key={m.title}>
              {img && (
                <figure>
                  <img src={img.src} alt={img.alt} loading="lazy" />
                  <Credit img={img} />
                </figure>
              )}
              <div className="measure-body">
                <span className="tag">{m.tag}</span>
                <h4>{m.title}</h4>
                <p>{m.text}</p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function About({ aboutSchool, topics, measurement, images }) {
  return (
    <Section id="about" eyebrow="About the school" title="Why a school on soil moisture?">
      <div className="two-col">
        <div className="prose">
          {aboutSchool.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <a className="text-link" href={aboutSchool.parentSiteUrl} target="_blank" rel="noreferrer">
            Visit the IEEE GRSS ISMS website →
          </a>
        </div>
        <div className="card editions">
          <h3>Previous editions</h3>
          <ol className="timeline">
            {aboutSchool.pastEditions.map((e) => (
              <li key={e.year} className={e.current ? "current" : ""}>
                <span className="year">{e.year}</span>
                <span>{e.place}</span>
                {e.current && <em>This edition</em>}
              </li>
            ))}
          </ol>
        </div>
      </div>
      <Measurement measurement={measurement} images={images} />
      <h3 className="sub-title">What you will learn</h3>
      <div className="grid grid-3">
        {topics.map((t, i) => (
          <div className="card topic" key={t.title}>
            <span className="topic-num">{String(i + 1).padStart(2, "0")}</span>
            <h4>{t.title}</h4>
            <p>{t.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function IITKGP({ aboutIITKGP, organizers, images }) {
  const img = images?.[aboutIITKGP.image];
  return (
    <Section id="iitkgp" eyebrow="The host" title="IIT Kharagpur" tone="tint">
      <div className="host-grid">
        {img && (
          <figure className="host-photo">
            <img src={img.src} alt={img.alt} loading="lazy" />
            <figcaption>
              {img.subject}
              <Credit img={img} />
            </figcaption>
          </figure>
        )}
        <div className="prose">
          {aboutIITKGP.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
          <div className="facts">
            {aboutIITKGP.facts.map((f) => (
              <div key={f.label}>
                <strong>{f.value}</strong>
                <span>{f.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {organizers.map((o) => (
        <div className="card organizer organizer-wide" key={o.name}>
          <Avatar photo={o.photo} name={o.name} size="xl" />
          <div>
            <p className="role">{o.role}</p>
            <h3>{o.name}</h3>
            <p className="muted">{o.affiliation}</p>
            <p className="organizer-bio">{o.bio}</p>
            {o.email && (
              <a className="text-link" href={`mailto:${o.email}`}>
                {o.email}
              </a>
            )}
          </div>
        </div>
      ))}
    </Section>
  );
}

function Speakers({ speakers }) {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && setActive(null);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);
  return (
    <Section id="speakers" eyebrow="Faculty" title="Instructors & speakers">
      <p className="lead">
        Leading scientists from international universities and space agencies, including MIT and NASA JPL.
        More names will be announced soon.
      </p>
      <div className="grid grid-4">
        {speakers.map((s, i) => {
          const tba = s.name === "To be announced";
          return (
            <button
              key={i}
              className={`card speaker ${tba ? "speaker-tba" : ""}`}
              onClick={() => !tba && s.bio && setActive(s)}
              disabled={tba || !s.bio}
            >
              <Avatar photo={s.photo} name={s.name} />
              <h4>{s.name}</h4>
              {s.title && <p className="muted">{s.title}</p>}
              <p className="affil">{s.affiliation}</p>
              {!tba && s.bio && <span className="text-link">Read bio</span>}
            </button>
          );
        })}
      </div>
      {active && (
        <div className="modal" role="dialog" aria-modal="true" onClick={() => setActive(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" aria-label="Close" onClick={() => setActive(null)}>
              ×
            </button>
            <div className="organizer-head">
              <Avatar photo={active.photo} name={active.name} size="lg" />
              <div>
                <h3>{active.name}</h3>
                <p className="muted">{active.title}</p>
                <p className="affil">{active.affiliation}</p>
              </div>
            </div>
            <p>{active.bio}</p>
          </div>
        </div>
      )}
    </Section>
  );
}

function Programme({ programme, programmeNote, importantDates }) {
  return (
    <Section id="programme" eyebrow="Programme" title="Schedule & important dates" tone="tint">
      <div className="two-col two-col-wide">
        <div>
          <div className="days">
            {programme.map((d) => (
              <div className="card day" key={d.day}>
                <span className="day-badge">{d.day}</span>
                <h4>{d.title}</h4>
                <ul>
                  {d.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="note">{programmeNote}</p>
        </div>
        <div className="card dates">
          <h3>Important dates</h3>
          <ul>
            {importantDates.map((d) => (
              <li key={d.label}>
                <span>{d.label}</span>
                <strong className={isTBA(d.date) ? "tba" : ""}>{d.date}</strong>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Eligibility({ eligibility, travelSupport, event }) {
  return (
    <Section id="eligibility" eyebrow="Participation" title="Eligibility & travel support">
      <div className="grid grid-2">
        <div className="card">
          <h3>Who can apply</h3>
          <ul className="checks">
            {eligibility.who.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
          <p className="muted">{eligibility.selection}</p>
          <div className="pill-row">
            <span className="pill">Seats: {event.seats}</span>
            <span className="pill">Fee: {eligibility.fee}</span>
            <span className="pill">{event.durationDays}-day school</span>
          </div>
        </div>
        <div className="card card-accent">
          <h3>Travel support</h3>
          <p>{travelSupport.summary}</p>
          <ul className="checks">
            {travelSupport.points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Apply({ application, event }) {
  const ready = application.isOpen && application.googleFormUrl;
  return (
    <section id="apply" className="apply">
      <div className="container apply-inner">
        <div>
          <p className="eyebrow eyebrow-light">Apply</p>
          <h2>Join {event.shortName} at IIT Kharagpur</h2>
          <p>{ready ? application.note : application.closedMessage}</p>
          <p className="apply-deadline">
            Last date to apply: <strong>{event.applicationDeadlineText}</strong>
          </p>
        </div>
        <div className="apply-cta">
          {ready ? (
            <a className="btn btn-accent btn-lg" href={application.googleFormUrl} target="_blank" rel="noreferrer">
              Open application form ↗
            </a>
          ) : (
            <span className="btn btn-lg btn-disabled">Applications opening soon</span>
          )}
        </div>
      </div>
      {ready && application.googleFormEmbedUrl && (
        <div className="container">
          <iframe className="form-embed" src={application.googleFormEmbedUrl} title="Application form" loading="lazy">
            Loading…
          </iframe>
        </div>
      )}
    </section>
  );
}

function Sponsors({ sponsors, sponsorCallout, contact }) {
  return (
    <Section id="sponsors" eyebrow="Support" title="Sponsors & partners" tone="tint">
      <div className="grid grid-3 sponsors">
        {sponsors.map((s) => (
          <a key={s.name} className="card sponsor" href={s.url} target="_blank" rel="noreferrer">
            {s.logo ? <img src={s.logo} alt={s.name} /> : <div className="logo-slot">Logo</div>}
            <span className="role">{s.tier}</span>
            <strong>{s.name}</strong>
          </a>
        ))}
      </div>
      <p className="note">
        {sponsorCallout}{" "}
        {contact.emails[0] && (
          <a className="text-link" href={`mailto:${contact.emails[0]}`}>
            {contact.emails[0]}
          </a>
        )}
      </p>
    </Section>
  );
}

function Venue({ venue }) {
  return (
    <Section id="venue" eyebrow="Getting here" title="Venue & travel">
      <div className="two-col">
        <div>
          <div className="card">
            <h3>{venue.name}</h3>
            <p className="muted">{venue.address}</p>
          </div>
          <div className="reach">
            {venue.howToReach.map((r) => (
              <div key={r.mode}>
                <h4>{r.mode}</h4>
                <p>{r.text}</p>
              </div>
            ))}
          </div>
        </div>
        <iframe className="map" src={venue.mapEmbedUrl} title="Map of IIT Kharagpur" loading="lazy" />
      </div>
    </Section>
  );
}

function Footer({ contact, event, images }) {
  return (
    <footer id="contact" className="footer">
      <div className="container footer-grid">
        <div>
          <div className="brand brand-light">
            <img src="/favicon.svg" alt="" width="34" height="34" />
            <span>
              <strong>{event.shortName}</strong>
              <small>{event.title}</small>
            </span>
          </div>
          <p className="muted-light">{event.sponsorLine}. Hosted by IIT Kharagpur.</p>
        </div>
        <div>
          <h4>Contact</h4>
          {contact.emails.map((e) => (
            <p key={e}>
              <a href={`mailto:${e}`}>{e}</a>
            </p>
          ))}
          {contact.phone && <p>{contact.phone}</p>}
          <p className="muted-light">{contact.address}</p>
        </div>
        <div>
          <h4>Quick links</h4>
          {NAV.slice(0, 6).map(([id, label]) => (
            <p key={id}>
              <a href={`#${id}`}>{label}</a>
            </p>
          ))}
        </div>
      </div>
      {images && (
        <details className="container credits">
          <summary>Image credits</summary>
          <ul>
            {Object.values(images).map((img) => (
              <li key={img.src}>
                {img.subject}: {img.author},{" "}
                {img.licenseUrl ? (
                  <a href={img.licenseUrl} target="_blank" rel="noreferrer">{img.license}</a>
                ) : (
                  img.license
                )}
                , via{" "}
                <a href={img.page} target="_blank" rel="noreferrer">Wikimedia Commons</a>
              </li>
            ))}
          </ul>
        </details>
      )}
      <div className="container footer-bottom">
        © {new Date().getFullYear()} {event.shortName} · IIT Kharagpur
      </div>
    </footer>
  );
}

export default function App() {
  const c = useContent();
  return (
    <>
      <Header event={c.event} application={c.application} />
      <main>
        <Hero event={c.event} application={c.application} image={c.images?.hero} />
        <About aboutSchool={c.aboutSchool} topics={c.topics} measurement={c.measurement} images={c.images} />
        <IITKGP aboutIITKGP={c.aboutIITKGP} organizers={c.organizers} images={c.images} />
        <Speakers speakers={c.speakers} />
        <Programme programme={c.programme} programmeNote={c.programmeNote} importantDates={c.importantDates} />
        <Eligibility eligibility={c.eligibility} travelSupport={c.travelSupport} event={c.event} />
        <Apply application={c.application} event={c.event} />
        <Sponsors sponsors={c.sponsors} sponsorCallout={c.sponsorCallout} contact={c.contact} />
        <Venue venue={c.venue} />
      </main>
      <Footer contact={c.contact} event={c.event} images={c.images} />
    </>
  );
}
