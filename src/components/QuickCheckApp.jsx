import { useState } from 'react';
import { Button, Link, Icon, ProgressBar } from '../lib/kern.jsx';
import { AppMasthead, Footer } from './AppShell.jsx';

const APP_BASE_URL = import.meta.env.BASE_URL;

const OPTIONS = [
  { id: "arbeiten",   icon: "work",        label: "arbeiten." },
  { id: "studieren",  icon: "school",      label: "studieren." },
  { id: "ausbildung", icon: "construction",label: "eine Ausbildung machen." },
  { id: "gruenden",   icon: "storefront",  label: "eine Existenz gründen." },
  { id: "forschen",   icon: "science",     label: "forschen." },
];


function OptionRow({ opt, checked, onSelect }) {
  return (
    <label
      style={{
        display:"flex", alignItems:"center", gap:16, cursor:"pointer",
        padding:"18px 20px", borderRadius:"var(--kern-metric-border-radius-default)",
        background: checked ? "var(--kern-color-layout-background-hued)" : "var(--kern-color-layout-background-default)",
        boxShadow: `inset 0 0 0 ${checked ? "2px var(--kern-color-action-default)" : "1px var(--kern-color-layout-border)"}`,
        transition:"box-shadow .12s ease, background-color .12s ease",
      }}
    >
      <input type="radio" name="quickcheck" value={opt.id} checked={checked} onChange={onSelect}
        style={{ position:"absolute", opacity:0, width:0, height:0 }} />
      <span style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", width:48, height:48,
        borderRadius:"var(--kern-metric-border-radius-default)",
        background: checked ? "var(--kern-color-action-default)" : "var(--kern-color-neutral-050)",
        color: checked ? "var(--kern-color-action-on-default)" : "var(--kern-color-layout-text-muted)", flex:"none" }}>
        <Icon name={opt.icon} size={28} />
      </span>
      <span style={{ flex:1, fontSize:24, fontWeight: checked ? 600 : 400, color:"var(--kern-color-layout-text-default)" }}>{opt.label}</span>
      <span style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", width:26, height:26, borderRadius:"50%",
        border:`2px solid ${checked ? "var(--kern-color-action-default)" : "var(--kern-color-form-input-border)"}`, flex:"none" }}>
        {checked && <span style={{ width:12, height:12, borderRadius:"50%", background:"var(--kern-color-action-default)" }} />}
      </span>
    </label>
  );
}

export default function App() {
  const [choice, setChoice] = useState(null);
  return (
    <div>
      <AppMasthead right={<Link href={APP_BASE_URL} icon="close" iconPosition="left">Check abbrechen</Link>} />
      <main className="wrap" style={{ padding:"40px 32px 64px" }}>
        <div className="col">
          <ProgressBar value={1} max={5} label="Schritt 1 von 5" />
          <h1 style={{ font:"600 48px/1.1 var(--kern-typography-font-family-default)", margin:"24px 0 12px", color:"var(--kern-color-layout-text-default)" }}>Quick Check</h1>
          <p style={{ font:"400 21px/1.5 var(--kern-typography-font-family-default)", color:"var(--kern-color-layout-text-muted)", margin:"0 0 32px" }}>
            Prüfen Sie Ihre Möglichkeiten, in Deutschland zu leben und zu arbeiten. In wenigen Schritten zeigen wir Ihnen den passenden Weg.
          </p>
          <fieldset style={{ border:"none", margin:0, padding:0 }}>
            <legend style={{ font:"600 32px/1.25 var(--kern-typography-font-family-default)", color:"var(--kern-color-layout-text-default)", padding:0, marginBottom:20 }}>Ich möchte…</legend>
            <div style={{ display:"flex", flexDirection:"column", gap:12 }}>
              {OPTIONS.map((opt) => (
                <OptionRow key={opt.id} opt={opt} checked={choice===opt.id} onSelect={() => setChoice(opt.id)} />
              ))}
            </div>
          </fieldset>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop:32 }}>
            <Button appearance="tertiary" icon="arrow-back" iconPosition="left" onClick={() => { window.location.href = APP_BASE_URL; }}>Zurück</Button>
            <Button appearance="primary" icon="arrow-forward" disabled={!choice} onClick={() => { if (choice) window.location.href = APP_BASE_URL + "result"; }}>Weiter</Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
