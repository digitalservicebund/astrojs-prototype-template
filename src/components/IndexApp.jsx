import { Button, Card, Select, Icon, Link, KernWappen } from '../lib/kern.jsx';
import { GermanFlag, FLAG } from './AppShell.jsx';

const BASE = import.meta.env.BASE_URL;

const SERVICES = [
  { icon: "work", badge: "37.579 Jobs!", title: "Job in Deutschland finden",
    links: ["Arbeiten in Deutschland", "Gefragte Berufe", "Bewerbung"], cta: "Zum Jobboard" },
  { icon: "school", badge: "Online Antrag", title: "Anerkennung von Qualifikationen",
    links: ["Wer benötigt eine Anerkennung?", "Anerkennungsverfahren erklärt", "Reglementierte Berufe"], cta: "Anerkennung beantragen" },
  { icon: "badge", badge: "Online Antrag", title: "Visa und Einreise",
    links: ["Visa im Überblick", "Von Antrag zu Genehmigung", "Visum-Status prüfen"], cta: "Visum beantragen" },
  { icon: "groups", badge: null, title: "Mit Familie kommen",
    links: ["Familiennachzug", "Aufenthalt für Angehörige", "Kinderbetreuung"], cta: "Mehr erfahren" },
  { icon: "menu_book", badge: "Förderung möglich", title: "Deutsch lernen",
    links: ["Sprachkurse finden", "Online lernen", "Sprachnachweise"], cta: "Kurse finden" },
  { icon: "public", badge: null, title: "Relocation-Services",
    links: ["Wohnung finden", "Behördengänge", "Ankommen vor Ort"], cta: "Mehr erfahren" },
];


function TopUtility() {
  const items = ["Leichte Sprache", "Gebärdensprache", "Für Arbeitgeber"];
  return (
    <div className="util">
      <a href="#" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--kern-color-action-default)", textDecoration: "none", fontWeight: 500, fontSize: 18 }}>
        <Icon name="arrow_forward" size={22} /> Deutsch <Icon name="expand_more" size={22} />
      </a>
      {items.map((l) => (
        <a key={l} href="#" style={{ display: "inline-flex", alignItems: "center", gap: 6, color: "var(--kern-color-action-default)", textDecoration: "none", fontWeight: 500, fontSize: 18 }}>
          <Icon name="arrow_forward" size={22} /> {l}
        </a>
      ))}
    </div>
  );
}

function Masthead() {
  return (
    <header>
      <div style={{ display: "flex", alignItems: "center", gap: 8, background: "rgb(240,240,240)", padding: "5px 0" }}>
        <div className="wrap" style={{ display: "flex", alignItems: "center", gap: 8 }}>
          <GermanFlag />
          <span style={{ fontSize: 14, color: "var(--kern-color-layout-text-default)" }}>Eine offizielle Website der Bundesrepublik Deutschland</span>
        </div>
      </div>
      <div className="wrap">
        <TopUtility />
        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24, padding: "16px 0 28px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <KernWappen size={56} color="var(--kern-color-layout-text-default)" colors={FLAG} />
            <span style={{ fontWeight: 600, fontSize: 24, lineHeight: 1.05, whiteSpace: "pre-line", color: "var(--kern-color-layout-text-default)" }}>{"Work and Stay\nin Germany"}</span>
          </div>
          <div style={{ display: "flex", alignItems: "stretch", gap: 16 }}>
            <input aria-label="Suche" style={{
              width: 360, maxWidth: "40vw", border: "none", borderBottom: "2px solid rgb(23, 26, 43)",
              background: "rgb(247, 247, 249)", padding: "12px 16px", fontSize: 18, fontFamily: "var(--kern-typography-font-family-default)",
              boxSizing: "content-box",
            }} />
            <Button appearance="secondary" icon="search" iconPosition="left">Suchen</Button>
            <Button appearance="secondary" icon="menu" iconPosition="right">Menü</Button>
          </div>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="wrap hero-inner" style={{ display: "grid", gridTemplateColumns: "1.1fr 0.9fr", gap: 40, alignItems: "center", paddingTop: 72, paddingBottom: 72, position: "relative" }}>
        <h1 style={{ color: "#fff", font: "600 64px/1.08 var(--kern-typography-font-family-default)", margin: 0 }}>Deutschland.<br/>Hier lebt es sich gut!</h1>
        <div className="checkcard" style={{
          background: "#fff", borderRadius: "var(--kern-metric-border-radius-default, 4px)", padding: 32, boxSizing: "border-box",
          boxShadow: "inset 0 0 0 1px var(--kern-color-layout-border)", marginBottom: -160, alignSelf: "start",
        }}>
          <h2 style={{ font: "600 32px/1.2 var(--kern-typography-font-family-default)", margin: "0 0 24px", color: "var(--kern-color-layout-text-default)" }}>Work&Stay Check</h2>
          <Select label="Ich bin Staatsbürger:in von" options={["Brasilien", "Indien", "Philippinen", "Marokko", "Vietnam"]} />
          <div style={{ marginTop: 24 }}>
            <Button appearance="primary" fullWidth onClick={() => { window.location.href = BASE + "quick-check"; }}>Check beginnen</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ServiceCard({ s }) {
  return (
    <Card style={{ display: "flex", flexDirection: "column", height: "100%", boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 16 }}>
        <Icon name={s.icon} size={40} color="var(--kern-color-layout-text-default)" />
        {s.badge && (
          <span style={{ display: "inline-flex", alignItems: "center", padding: "6px 12px", borderRadius: 9999,
            background: "rgb(224, 244, 252)", color: "rgb(26, 61, 165)", fontWeight: 600, fontSize: 16,
            border: "1px solid rgb(146, 171, 223)" }}>{s.badge}</span>
        )}
      </div>
      <h3 style={{ font: "600 21px/1.3 var(--kern-typography-font-family-default)", margin: "0 0 16px", color: "var(--kern-color-layout-text-default)" }}>{s.title}</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 24 }}>
        {s.links.map((l) => (
          <Link key={l} href="#" icon="arrow_forward" iconPosition="left">{l}</Link>
        ))}
      </div>
      <div style={{ marginTop: "auto" }}>
        <Button appearance="secondary" fullWidth>{s.cta}</Button>
      </div>
    </Card>
  );
}

function Services() {
  return (
    <section className="wrap" style={{ paddingTop: 200, paddingBottom: 72 }}>
      <h2 style={{ font: "600 40px/1.15 var(--kern-typography-font-family-default)", margin: "0 0 40px", color: "var(--kern-color-layout-text-default)" }}>Alle Services für Fachkräfte im Ausland<br/>– an einem Ort.</h2>
      <div className="services-grid">
        {SERVICES.map((s) => <ServiceCard key={s.title} s={s} />)}
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div>
      <Masthead />
      <Hero />
      <Services />
    </div>
  );
}
