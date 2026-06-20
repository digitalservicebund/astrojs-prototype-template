import { Button, Card, Badge, Alert, Link, Icon } from '../lib/kern.jsx';
import { AppMasthead, Footer } from './AppShell.jsx';

const APP_BASE_URL = import.meta.env.BASE_URL;

export default function App() {
  return (
    <div>
      <AppMasthead right={<Link href={APP_BASE_URL} icon="arrow-back" iconPosition="left">Zur Startseite</Link>} />
      <main className="wrap" style={{ padding:"40px 32px 64px" }}>
        <div className="col">
          <div style={{ marginBottom:16 }}>
            <Badge type="success" icon="success">Ihr Ergebnis</Badge>
          </div>
          <h1 style={{ font:"600 48px/1.12 var(--kern-typography-font-family-fira-sans)", margin:"0 0 24px", color:"var(--kern-color-layout-text-default)" }}>IT-Kräfte: Ihr Weg nach Deutschland</h1>

          <Alert type="success" title="Herzlichen Glückwunsch!" style={{ marginBottom:32 }}>
            Als IT-Kraft mit einem verbindlichen Jobangebot haben Sie gute Chancen, um in Deutschland zu arbeiten und zu leben. Hier erfahren Sie die wichtigsten Schritte, um Ihren Weg nach Deutschland erfolgreich zu planen.
          </Alert>

          <h2 style={{ font:"600 32px/1.25 var(--kern-typography-font-family-fira-sans)", margin:"0 0 12px", color:"var(--kern-color-layout-text-default)" }}>Das richtige Visum beantragen</h2>
          <p style={{ font:"400 18px/1.6 var(--kern-typography-font-family-fira-sans)", color:"var(--kern-color-layout-text-default)", margin:"0 0 20px", textWrap:"pretty" }}>
            Um in Deutschland zu arbeiten, benötigen Sie ein Visum zur Einreise und Arbeitsaufnahme. Welches Visum infrage kommt, hängt von Ihrer Qualifikation und Ihrem Stellenangebot ab. Für IT-Fachkräfte sind vor allem diese drei Optionen relevant:
          </p>

          <div className="visa-list">
            {[
              { icon:"school", title:"Blaue Karte EU",
                desc:"Für Hochqualifizierte mit einem anerkannten Hochschulabschluss und einem Stellenangebot ab einer festgelegten Gehaltsgrenze." },
              { icon:"badge", title:"Visum zum Arbeiten für Fachkräfte",
                desc:"Für Fachkräfte mit einem in Deutschland anerkannten Berufs- oder Hochschulabschluss und einem konkreten Stellenangebot." },
              { icon:"work", title:"Visum zum Arbeiten für Berufserfahrene",
                desc:"Für Personen ohne formal anerkannten Abschluss, aber mit ausreichender Berufserfahrung und einem passenden Stellenangebot." },
            ].map((v) => (
              <a key={v.title} href="#" className="visa-opt" aria-label={v.title}>
                <span className="visa-opt__icon"><Icon name={v.icon} size={28} /></span>
                <span className="visa-opt__body">
                  <span className="visa-opt__title">{v.title}</span>
                  <span className="visa-opt__desc">{v.desc}</span>
                </span>
                <span className="visa-opt__chevron"><Icon name="arrow-forward" size={24} /></span>
              </a>
            ))}
          </div>

          <p style={{ font:"400 18px/1.6 var(--kern-typography-font-family-fira-sans)", color:"var(--kern-color-layout-text-default)", margin:"0 0 32px", textWrap:"pretty" }}>
            Alle Visumarten und Details zum Einreiseprozess finden Sie in der Rubrik <a href="#" className="kern-link">„Visum &amp; Aufenthalt"</a>.
          </p>

          <Card style={{ background:"var(--kern-color-darkblue-150)", boxShadow:"inset 0 0 0 2px var(--kern-color-action-default)" }}>
            <div style={{ display:"flex", gap:20, alignItems:"flex-start" }}>
              <span style={{ color:"var(--kern-color-action-default)", display:"inline-flex", flex:"none" }}><Icon name="rocket_launch" size={40} /></span>
              <div style={{ flex:1, minWidth:0 }}>
                <h3 style={{ font:"600 24px/1.3 var(--kern-typography-font-family-fira-sans)", margin:"0 0 8px", color:"var(--kern-color-layout-text-default)" }}>Planen Sie jetzt Ihren Weg nach Deutschland</h3>
                <p style={{ font:"400 18px/1.5 var(--kern-typography-font-family-fira-sans)", color:"var(--kern-color-layout-text-default)", margin:"0 0 20px" }}>
                  Erstellen Sie ein kostenloses Work&amp;Stay-Konto, um Ihre persönlichen Schritte zu speichern und Ihren Antrag vorzubereiten.
                </p>
                <div style={{ display:"flex", gap:12, flexWrap:"wrap" }}>
                  <Button appearance="primary" icon="arrow-forward" onClick={() => { window.location.href = APP_BASE_URL + "register"; }}>Konto erstellen &amp; Antrag starten</Button>
                  <Button appearance="secondary">Zu Visum &amp; Aufenthalt</Button>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
