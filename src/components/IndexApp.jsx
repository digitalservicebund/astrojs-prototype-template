import {
  Icon,
  Button,
  Card,
  Link,
  Badge
} from '../lib/kern.jsx';
import { AppMasthead, Footer } from './AppShell.jsx';

const APP_BASE_URL = import.meta.env.BASE_URL;

export default function IndexApp() {
  const handleLogout = () => {
    document.cookie = 'ui-password=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    window.location.replace(APP_BASE_URL + 'auth');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <AppMasthead
        title="Prototyp Template"
        right={
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Button
              appearance="secondary"
              size="small"
              icon="open-in-new"
              iconPosition="right"
              onClick={() => { window.location.href = APP_BASE_URL + 'storybook'; }}
            >
              Storybook
            </Button>
            <Button
              appearance="tertiary"
              size="small"
              icon="logout"
              iconPosition="left"
              onClick={handleLogout}
            >
              Abmelden
            </Button>
          </div>
        }
      />

      <section className="hero">
        <div className="wrap" style={{ padding: '64px var(--kern-metric-space-x-large)' }}>
          <div style={{ maxWidth: 720 }}>
            <Badge type="neutral" icon="info">Astro 5 + Kern UX</Badge>
            <h1 style={{ marginTop: 16, marginBottom: 16 }}>
              Astro &amp; Kern UX Prototyp Template
            </h1>
            <p style={{ fontSize: 18, lineHeight: 1.6, opacity: 0.95, margin: '0 0 28px' }}>
              Eine schlanke, wiederverwendbare Startvorlage zur schnellen Entwicklung barrierefreier Digitalanwendungen und behördlicher Prototypen.
            </p>
            <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
              <Button
                appearance="primary"
                icon="arrow-forward"
                iconPosition="right"
                onClick={() => { window.location.href = APP_BASE_URL + 'storybook'; }}
              >
                Storybook öffnen
              </Button>
              <Button
                appearance="secondary"
                icon="logout"
                iconPosition="left"
                onClick={() => { window.location.href = APP_BASE_URL + 'auth'; }}
              >
                Auth-Seite testen
              </Button>
            </div>
          </div>
        </div>
      </section>

      <main className="wrap" style={{ flex: 1, padding: '56px var(--kern-metric-space-x-large)' }}>
        <h2 style={{
          font: '600 28px/1.3 var(--kern-typography-font-family-default)',
          margin: '0 0 32px',
          color: 'var(--kern-color-layout-text-default)'
        }}>
          Umfang des Templates
        </h2>

        <div className="services-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 24 }}>
          <Card>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, height: '100%' }}>
              <Icon name="checklist" size={36} color="var(--kern-color-action-default)" />
              <h3 style={{ margin: 0, font: '600 20px/1.3 var(--kern-typography-font-family-default)' }}>
                Kern UX Design System
              </h3>
              <p style={{ margin: 0, color: 'var(--kern-color-layout-text-muted-contextual)', fontSize: 16, lineHeight: 1.5 }}>
                Vorgefertigte React-Komponenten (Buttons, Formulare, Cards, Alerts, Badges) in <code>lib/kern.jsx</code> auf Basis von <code>@kern-ux/native</code>.
              </p>
              <div style={{ marginTop: 'auto', paddingTop: 12 }}>
                <Link href={APP_BASE_URL + 'storybook'} icon="arrow-forward" iconPosition="right">
                  Storybook ansehen
                </Link>
              </div>
            </div>
          </Card>

          <Card>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, height: '100%' }}>
              <Icon name="visibility" size={36} color="var(--kern-color-action-default)" />
              <h3 style={{ margin: 0, font: '600 20px/1.3 var(--kern-typography-font-family-default)' }}>
                Integriertes Password Auth
              </h3>
              <p style={{ margin: 0, color: 'var(--kern-color-layout-text-muted-contextual)', fontSize: 16, lineHeight: 1.5 }}>
                Clientseitige SHA-256 Passwortprüfung zum Absichern interner Vorschauen und Demos mit anpassbarem Hash in <code>package.json</code>.
              </p>
              <div style={{ marginTop: 'auto', paddingTop: 12 }}>
                <Link href={APP_BASE_URL + 'auth'} icon="arrow-forward" iconPosition="right">
                  Auth-Flow testen
                </Link>
              </div>
            </div>
          </Card>

          <Card>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, height: '100%' }}>
              <Icon name="autorenew" size={36} color="var(--kern-color-action-default)" />
              <h3 style={{ margin: 0, font: '600 20px/1.3 var(--kern-typography-font-family-default)' }}>
                Moderne Projektstruktur
              </h3>
              <p style={{ margin: 0, color: 'var(--kern-color-layout-text-muted-contextual)', fontSize: 16, lineHeight: 1.5 }}>
                Basiert auf Astro 5 und React 18 mit dateibasiertem Routing, schnellen Ladezeiten und vorbereitetem Deployment auf GitHub Pages.
              </p>
              <div style={{ marginTop: 'auto', paddingTop: 12 }}>
                <Link href="https://astro.build" target="_blank" icon="open-in-new" iconPosition="right">
                  Astro Dokumentation
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </main>

      <Footer serviceName="Prototyp Template" />
    </div>
  );
}
