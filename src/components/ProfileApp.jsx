import { Button, Link, DescriptionList, SectionCard, SummaryRow } from '../lib/kern.jsx';
import { AppMasthead, Footer } from './AppShell.jsx';
import { UserChip, StatusChip, ProfileSidebar } from './ProfileShared.jsx';

const APP_BASE_URL = import.meta.env.BASE_URL;

const SECTIONS_DATA = [
  { id: "person",    icon: "person", title: "Persönliche Daten",              status: "done" },
  { id: "ausbildung",icon: "school",         title: "Ausbildung",                     status: "done" },
  { id: "beruf",     icon: "work",           title: "Beruflicher Werdegang",          status: "progress" },
  { id: "stelle",    icon: "badge", title: "Stellenangebot",                 status: "done" },
  { id: "familie",   icon: "groups", title: "Familiäre Situation",            status: "open" },
  { id: "aufenthalt",icon: "flight_land",    title: "Voraufenthalte in Deutschland",  status: "open" },
];

export default function App() {
  return (
    <div>
      <AppMasthead right={<div style={{ display:"flex", alignItems:"center", gap:24 }}><Link href={APP_BASE_URL} icon="arrow-back" iconPosition="left">Zur Startseite</Link><UserChip /></div>} />
      <main className="wrap" style={{ padding:"40px 32px 64px" }}>
        <h1 style={{ font:"600 40px/1.15 var(--kern-typography-font-family-fira-sans)", margin:"0 0 8px", color:"var(--kern-color-layout-text-default)" }}>Mein Profil</h1>
        <p style={{ font:"400 21px/1.5 var(--kern-typography-font-family-fira-sans)", color:"var(--kern-color-layout-text-muted)", margin:"0 0 32px" }}>
          Vervollständigen Sie Ihr Profil, damit wir Ihren Weg nach Deutschland passend begleiten können.
        </p>
        <div className="profile-grid">
          <ProfileSidebar sections={SECTIONS_DATA} subtitle="Pflegefachkraft · Indien" progress={4} progressLabel="Profil zu 67 % vollständig" />
          <div style={{ display:"flex", flexDirection:"column", gap:24 }}>
            <div id="person">
              <SectionCard sec={SECTIONS_DATA[0]} badge={<StatusChip status={SECTIONS_DATA[0].status} />} action={<Button appearance="secondary" size="small" icon="edit" iconPosition="left">Bearbeiten</Button>}>
                <DescriptionList items={[
                  { label:"Vor- und Nachname", value:"Amira Khan" },
                  { label:"Geburtsdatum",      value:"14.03.1992" },
                  { label:"Staatsangehörigkeit",value:"Indien" },
                  { label:"E-Mail-Adresse",    value:"amira.khan@beispiel.de" },
                  { label:"Telefonnummer",     value:"+49 151 23456789" },
                  { label:"Wohnort",           value:"Mumbai, Indien" },
                ]} />
              </SectionCard>
            </div>
            <div id="ausbildung">
              <SectionCard sec={SECTIONS_DATA[1]} badge={<StatusChip status={SECTIONS_DATA[1].status} />} action={<Link href="#" icon="arrow-forward">Bearbeiten</Link>}>
                <SummaryRow>B.Sc. Krankenpflege · Universität Mumbai · Abschluss 2014. Anerkennung in Bearbeitung.</SummaryRow>
              </SectionCard>
            </div>
            <div id="beruf">
              <SectionCard sec={SECTIONS_DATA[2]} badge={<StatusChip status={SECTIONS_DATA[2].status} />} action={<Link href="#" icon="arrow-forward">Fortsetzen</Link>}>
                <SummaryRow>3 Stationen erfasst · zuletzt: Stationsleitung, Apollo Hospital (2019–2024). Eine Station unvollständig.</SummaryRow>
              </SectionCard>
            </div>
            <div id="stelle">
              <SectionCard sec={SECTIONS_DATA[3]} badge={<StatusChip status={SECTIONS_DATA[3].status} />} action={<Link href="#" icon="arrow-forward">Bearbeiten</Link>}>
                <SummaryRow>Pflegefachkraft (m/w/d) · Klinikum München · Vertrag liegt vor.</SummaryRow>
              </SectionCard>
            </div>
            <div id="familie">
              <SectionCard sec={SECTIONS_DATA[4]} badge={<StatusChip status={SECTIONS_DATA[4].status} />} action={<Button appearance="primary" size="small" icon="add" iconPosition="left">Ausfüllen</Button>}>
                <SummaryRow>Noch keine Angaben zu Ehepartner:in, Kindern oder Familiennachzug.</SummaryRow>
              </SectionCard>
            </div>
            <div id="aufenthalt">
              <SectionCard sec={SECTIONS_DATA[5]} badge={<StatusChip status={SECTIONS_DATA[5].status} />} action={<Button appearance="primary" size="small" icon="add" iconPosition="left">Ausfüllen</Button>}>
                <SummaryRow>Noch keine früheren Aufenthalte (Visum, Studium, Praktikum) erfasst.</SummaryRow>
              </SectionCard>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
