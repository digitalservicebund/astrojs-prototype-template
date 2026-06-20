import { useState } from 'react';
import { Button, Input, Checkbox, Link, Divider } from '../lib/kern.jsx';
import { AppMasthead, Footer } from './AppShell.jsx';

const APP_BASE_URL = import.meta.env.BASE_URL;

function RegisterForm() {
  const [pw, setPw] = useState("");
  const [pw2, setPw2] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const mismatch = submitted && pw2 && pw !== pw2;
  return (
    <main className="wrap" style={{ padding:"56px 32px", display:"flex", justifyContent:"center" }}>
      <div style={{ width:560, maxWidth:"100%" }}>
        <h1 style={{ font:"600 40px/1.15 var(--kern-typography-font-family-fira-sans)", margin:"0 0 8px", color:"var(--kern-color-layout-text-default)" }}>Konto erstellen</h1>
        <p style={{ font:"400 21px/1.5 var(--kern-typography-font-family-fira-sans)", color:"var(--kern-color-layout-text-muted)", margin:"0 0 32px" }}>
          Mit einem Work&Stay-Konto verwalten Sie Ihre Anträge, Nachweise und Ihren persönlichen Weg an einem Ort.
        </p>

        <div style={{ background:"var(--kern-color-layout-background-default)", borderRadius:"var(--kern-metric-border-radius-default)", boxShadow:"inset 0 0 0 1px var(--kern-color-layout-border)", padding:32, boxSizing:"border-box" }}>
          <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); if (!pw || pw === pw2) window.location.href = APP_BASE_URL + "empty-profile"; }} style={{ display:"flex", flexDirection:"column", gap:20 }}>
            <Input label="E-Mail-Adresse" type="email" placeholder="name@beispiel.de" hint="An diese Adresse senden wir Ihre Bestätigung." required />
            <Input label="Passwort" type="password" hint="Mindestens 8 Zeichen." value={pw} onChange={(e) => setPw(e.target.value)} required />
            <Input label="Passwort wiederholen" type="password" value={pw2} onChange={(e) => setPw2(e.target.value)} error={mismatch ? "Die Passwörter stimmen nicht überein." : undefined} required />
            <Checkbox label={<span>Ich akzeptiere die <a href="#" className="kern-link">Datenschutzbestimmungen</a> und <a href="#" className="kern-link">Nutzungsbedingungen</a>.</span>} required />
            <Button appearance="primary" fullWidth type="submit">Konto erstellen</Button>
          </form>

          <div style={{ margin:"24px 0" }}><Divider label="oder" /></div>

          <Button appearance="secondary" fullWidth icon="account-circle" iconPosition="left">Mit BundID anmelden</Button>

          <p style={{ textAlign:"center", margin:"24px 0 0", font:"400 18px/1.5 var(--kern-typography-font-family-fira-sans)", color:"var(--kern-color-layout-text-muted)" }}>
            Bereits registriert? <a href="#" className="kern-link">Jetzt anmelden</a>
          </p>
        </div>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <div>
      <AppMasthead right={<Link href={APP_BASE_URL} icon="arrow-back" iconPosition="left">Zurück zur Startseite</Link>} />
      <RegisterForm />
      <Footer />
    </div>
  );
}
