import { Button, Input, Select, Link, SectionCard, SummaryRow } from '../lib/kern.jsx';
import { AppMasthead, Footer } from './AppShell.jsx';
import { UserChip, StatusChip, ProfileSidebar } from './ProfileShared.jsx';

const APP_BASE_URL = import.meta.env.BASE_URL;

const SECTIONS_DATA = [
  { id: "person",    icon: "account-circle", title: "Persönliche Daten",             status: "progress" },
  { id: "ausbildung",icon: "school",         title: "Ausbildung",                    status: "open" },
  { id: "beruf",     icon: "work",           title: "Beruflicher Werdegang",         status: "open" },
  { id: "stelle",    icon: "badge", title: "Stellenangebot",                status: "open" },
  { id: "familie",   icon: "groups", title: "Familiäre Situation",           status: "open" },
  { id: "aufenthalt",icon: "flight_land",    title: "Voraufenthalte in Deutschland", status: "open" },
];

export default function App() {
  return (
    <div>
      <AppMasthead right={<div style={{ display:"flex", alignItems:"center", gap:24 }}><Link href={APP_BASE_URL} icon="arrow-back" iconPosition="left">Zur Startseite</Link><UserChip /></div>}  />
      <main className="wrap" style={{ padding:"40px 32px 64px" }}>
        <h1 style={{ font:"600 40px/1.15 var(--kern-typography-font-family-fira-sans)", margin:"0 0 8px", color:"var(--kern-color-layout-text-default)" }}>Mein Profil</h1>
        <p style={{ font:"400 21px/1.5 var(--kern-typography-font-family-fira-sans)", color:"var(--kern-color-layout-text-muted)", margin:"0 0 32px" }}>
          Willkommen, Amira! Beginnen Sie mit Ihren persönlichen Daten – die übrigen Abschnitte füllen Sie nach und nach aus.
        </p>
        <div className="profile-grid">
          <ProfileSidebar sections={SECTIONS_DATA} subtitle="Profil neu angelegt" progress={0} progressLabel="Profil zu 0 % vollständig" />
          <div style={{ display:"flex", flexDirection:"column", gap:24 }}>
            <div id="person">
              <SectionCard sec={SECTIONS_DATA[0]} badge={<StatusChip status={SECTIONS_DATA[0].status} />}>
                <form onSubmit={(e) => { e.preventDefault(); window.location.href = APP_BASE_URL + "profile"; }} style={{ display:"flex", flexDirection:"column", gap:20 }}>
                  <div className="form-grid">
                    <Input label="Vorname" defaultValue="Amira" required />
                    <Input label="Nachname" defaultValue="Khan" required />
                    <Input label="Geburtsdatum" type="date" defaultValue="1992-03-14" required />
                    <Select label="Staatsangehörigkeit" defaultValue="Indien" options={["Indien","Brasilien","Philippinen","Marokko","Vietnam"]} />
                    <Input label="E-Mail-Adresse" type="email" defaultValue="amira.khan@beispiel.de" required />
                    <Input label="Telefonnummer" type="tel" defaultValue="+49 151 23456789" />
                    <Input label="Wohnort" defaultValue="Mumbai, Indien" style={{ gridColumn:"1 / -1" }} />
                  </div>
                  <div style={{ display:"flex", gap:12 }}>
                    <Button appearance="primary" type="submit" icon="check" iconPosition="left">Speichern</Button>
                    <Button appearance="tertiary" type="button">Abbrechen</Button>
                  </div>
                </form>
              </SectionCard>
            </div>
            <div id="ausbildung">
              <SectionCard sec={SECTIONS_DATA[1]} badge={<StatusChip status={SECTIONS_DATA[1].status} />} action={<Button appearance="primary" size="small" icon="add" iconPosition="left">Ausfüllen</Button>}>
                <SummaryRow>Noch keine Angaben.</SummaryRow>
              </SectionCard>
            </div>
            <div id="beruf">
              <SectionCard sec={SECTIONS_DATA[2]} badge={<StatusChip status={SECTIONS_DATA[2].status} />} action={<Button appearance="primary" size="small" icon="add" iconPosition="left">Ausfüllen</Button>}>
                <SummaryRow>Noch keine Angaben.</SummaryRow>
              </SectionCard>
            </div>
            <div id="stelle">
              <SectionCard sec={SECTIONS_DATA[3]} badge={<StatusChip status={SECTIONS_DATA[3].status} />} action={<Button appearance="primary" size="small" icon="add" iconPosition="left">Ausfüllen</Button>}>
                <SummaryRow>Noch keine Angaben.</SummaryRow>
              </SectionCard>
            </div>
            <div id="familie">
              <SectionCard sec={SECTIONS_DATA[4]} badge={<StatusChip status={SECTIONS_DATA[4].status} />} action={<Button appearance="primary" size="small" icon="add" iconPosition="left">Ausfüllen</Button>}>
                <SummaryRow>Noch keine Angaben.</SummaryRow>
              </SectionCard>
            </div>
            <div id="aufenthalt">
              <SectionCard sec={SECTIONS_DATA[5]} badge={<StatusChip status={SECTIONS_DATA[5].status} />} action={<Button appearance="primary" size="small" icon="add" iconPosition="left">Ausfüllen</Button>}>
                <SummaryRow>Noch keine Angaben.</SummaryRow>
              </SectionCard>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
