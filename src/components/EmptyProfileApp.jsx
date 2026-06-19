import { Button, Card, Input, Select, Link, Icon, ProgressBar } from '../lib/kern.jsx';
import { AppMasthead, FLAG } from './AppShell.jsx';

const BASE = import.meta.env.BASE_URL;

const SECTIONS = [
  { id: "person",    icon: "person",      title: "Persönliche Daten",             status: "progress" },
  { id: "ausbildung",icon: "school",      title: "Ausbildung",                    status: "open" },
  { id: "beruf",     icon: "work",        title: "Beruflicher Werdegang",         status: "open" },
  { id: "stelle",    icon: "badge",       title: "Stellenangebot",                status: "open" },
  { id: "familie",   icon: "groups",      title: "Familiäre Situation",           status: "open" },
  { id: "aufenthalt",icon: "flight_land", title: "Voraufenthalte in Deutschland", status: "open" },
];

const STATUS = {
  done:     { label: "Vollständig",    type: "success", icon: "check_circle" },
  progress: { label: "In Bearbeitung", type: "warning", icon: "pending" },
  open:     { label: "Offen",          type: "neutral", icon: "radio_button_unchecked" },
};

function UserChip() {
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:8, fontWeight:500, fontSize:18, color:"var(--kern-color-layout-text-default)" }}>
      <span style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", width:36, height:36, borderRadius:"50%", background:"var(--kern-color-darkblue-150)", color:"var(--kern-color-action-default)", fontWeight:700, fontSize:15 }}>AK</span>
      Amira Khan
    </span>
  );
}

const STATUS_CHIP_STYLES = {
  done:     { background:"var(--kern-color-feedback-success-background)",  color:"var(--kern-color-feedback-success)",  borderColor:"var(--kern-color-feedback-success)" },
  progress: { background:"var(--kern-color-feedback-warning-background)",  color:"var(--kern-color-feedback-warning)",  borderColor:"var(--kern-color-feedback-warning)" },
  open:     { background:"var(--kern-color-neutral-050)",                  color:"var(--kern-color-layout-text-default)", borderColor:"var(--kern-color-layout-text-default)" },
};

function StatusChip({ status }) {
  const s = STATUS[status];
  const cs = STATUS_CHIP_STYLES[status];
  return (
    <span style={{
      display:"inline-flex", alignItems:"center", gap:6,
      fontFamily:"var(--kern-typography-font-family-default)",
      fontWeight:"var(--kern-typography-font-weight-semi-bold)",
      fontSize:"var(--kern-font-size-16)", lineHeight:1,
      padding:"6px 12px", borderRadius:"9999px",
      background:cs.background, color:cs.color,
      border:`var(--kern-metric-border-width-light) solid ${cs.borderColor}`,
      whiteSpace:"nowrap",
    }}>
      <Icon name={s.icon} size={18} />
      {s.label}
    </span>
  );
}

function SectionShell({ sec, children, action }) {
  return (
    <Card style={{ scrollMarginTop: 24 }}>
      <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:16, marginBottom: children ? 20 : 0 }}>
        <div style={{ display:"flex", alignItems:"center", gap:12 }}>
          <span style={{ color:"var(--kern-color-action-default)", display:"inline-flex" }}><Icon name={sec.icon} size={28} /></span>
          <h2 style={{ font:"600 24px/1.3 var(--kern-typography-font-family-default)", margin:0, color:"var(--kern-color-layout-text-default)" }}>{sec.title}</h2>
        </div>
        <div style={{ display:"flex", alignItems:"center", gap:16 }}>
          <StatusChip status={sec.status} />
          {action}
        </div>
      </div>
      {children}
    </Card>
  );
}

function EmptyRow() {
  return <p style={{ font:"400 18px/1.5 var(--kern-typography-font-family-fira-sans)", color:"var(--kern-color-layout-text-muted)", margin:0 }}>Noch keine Angaben.</p>;
}

function Sidebar() {
  return (
    <aside className="side">
      <Card>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
          <span style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", width:56, height:56, borderRadius:"50%", background:"var(--kern-color-darkblue-150)", color:"var(--kern-color-action-default)", fontWeight:700, fontSize:22 }}>AK</span>
          <div>
            <div style={{ fontWeight:600, fontSize:21, color:"var(--kern-color-layout-text-default)" }}>Amira Khan</div>
            <div style={{ fontSize:16, color:"var(--kern-color-layout-text-muted)" }}>Profil neu angelegt</div>
          </div>
        </div>
        <ProgressBar value={0} max={6} label="Profil zu 0 % vollständig" />
        <div style={{ height:1, background:"var(--kern-color-layout-border)", margin:"20px 0" }} />
        <nav style={{ display:"flex", flexDirection:"column", gap:2 }}>
          {SECTIONS.map((sec, i) => {
            const s = STATUS[sec.status];
            return (
              <a key={sec.id} href={"#"+sec.id} style={{
                display:"flex", alignItems:"center", gap:10, padding:"10px 12px", borderRadius:"var(--kern-metric-border-radius-default)",
                textDecoration:"none", color:"var(--kern-color-layout-text-default)", fontSize:18,
                fontWeight: i===0 ? 600 : 400, background: i===0 ? "var(--kern-color-layout-background-hued)" : "transparent",
                borderLeft: i===0 ? "4px solid var(--kern-color-action-default)" : "4px solid transparent",
              }}>
                <span style={{ color: s.type==="success" ? "var(--kern-color-feedback-success)" : s.type==="warning" ? "var(--kern-color-feedback-warning)" : "var(--kern-color-layout-text-muted)", display:"inline-flex" }}>
                  <Icon name={s.icon} size={22} />
                </span>
                <span style={{ flex:1 }}>{sec.title}</span>
              </a>
            );
          })}
        </nav>
      </Card>
    </aside>
  );
}

export default function App() {
  return (
    <div>
      <AppMasthead right={<div style={{ display:"flex", alignItems:"center", gap:24 }}><Link href={BASE} icon="arrow_back" iconPosition="left">Zur Startseite</Link><UserChip /></div>} wappenColors={FLAG} />
      <main className="wrap" style={{ padding:"40px 32px 64px" }}>
        <h1 style={{ font:"600 40px/1.15 var(--kern-typography-font-family-fira-sans)", margin:"0 0 8px", color:"var(--kern-color-layout-text-default)" }}>Mein Profil</h1>
        <p style={{ font:"400 21px/1.5 var(--kern-typography-font-family-fira-sans)", color:"var(--kern-color-layout-text-muted)", margin:"0 0 32px" }}>
          Willkommen, Amira! Beginnen Sie mit Ihren persönlichen Daten – die übrigen Abschnitte füllen Sie nach und nach aus.
        </p>
        <div className="profile-grid">
          <Sidebar />
          <div style={{ display:"flex", flexDirection:"column", gap:24 }}>
            <div id="person">
              <SectionShell sec={SECTIONS[0]}>
                <form onSubmit={(e) => { e.preventDefault(); window.location.href = BASE + "profile"; }} style={{ display:"flex", flexDirection:"column", gap:20 }}>
                  <div className="form-grid">
                    <Input label="Vorname" defaultValue="Amira" required />
                    <Input label="Nachname" defaultValue="Khan" required />
                    <Input label="Geburtsdatum" type="date" defaultValue="1992-03-14" required />
                    <Select label="Staatsangehörigkeit" defaultValue="Indien" options={["Indien","Brasilien","Philippinen","Marokko","Vietnam"]} />
                    <Input label="E-Mail-Adresse" type="email" defaultValue="amira.khan@beispiel.de" required />
                    <Input label="Telefonnummer" type="tel" prefix="+49" defaultValue="151 23456789" />
                    <Input label="Wohnort" defaultValue="Mumbai, Indien" style={{ gridColumn:"1 / -1" }} />
                  </div>
                  <div style={{ display:"flex", gap:12 }}>
                    <Button appearance="primary" type="submit" icon="check" iconPosition="left">Speichern</Button>
                    <Button appearance="tertiary" type="button">Abbrechen</Button>
                  </div>
                </form>
              </SectionShell>
            </div>
            <div id="ausbildung">
              <SectionShell sec={SECTIONS[1]} action={<Button appearance="primary" size="small" icon="add" iconPosition="left">Ausfüllen</Button>}>
                <EmptyRow />
              </SectionShell>
            </div>
            <div id="beruf">
              <SectionShell sec={SECTIONS[2]} action={<Button appearance="primary" size="small" icon="add" iconPosition="left">Ausfüllen</Button>}>
                <EmptyRow />
              </SectionShell>
            </div>
            <div id="stelle">
              <SectionShell sec={SECTIONS[3]} action={<Button appearance="primary" size="small" icon="add" iconPosition="left">Ausfüllen</Button>}>
                <EmptyRow />
              </SectionShell>
            </div>
            <div id="familie">
              <SectionShell sec={SECTIONS[4]} action={<Button appearance="primary" size="small" icon="add" iconPosition="left">Ausfüllen</Button>}>
                <EmptyRow />
              </SectionShell>
            </div>
            <div id="aufenthalt">
              <SectionShell sec={SECTIONS[5]} action={<Button appearance="primary" size="small" icon="add" iconPosition="left">Ausfüllen</Button>}>
                <EmptyRow />
              </SectionShell>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
