import { useState } from 'react';
import {
  Icon,
  Button,
  Card,
  Link,
  Badge,
  Alert,
  Select,
  Input,
  Checkbox,
  Divider,
  ProgressBar,
  SectionCard,
  SummaryRow,
  DescriptionList,
  KernWappen,
  FLAG
} from '../lib/kern.jsx';
import { AppMasthead, Footer, GermanFlag } from './AppShell.jsx';

const APP_BASE_URL = import.meta.env.BASE_URL;

const KERN_ICONS = [
  'home', 'arrow-up', 'arrow-down', 'arrow-forward', 'arrow-back', 'info', 'success', 'warning', 'danger',
  'open-in-new', 'download', 'logout', 'checklist', 'mail', 'edit', 'sign-language', 'easy-language',
  'autorenew', 'add', 'close', 'delete', 'search', 'question-mark', 'more-vert', 'content-copy',
  'visibility', 'visibility-off', 'check', 'drive-folder-upload', 'chevron-left', 'chevron-right',
  'keyboard-double-arrow-left', 'keyboard-double-arrow-right', 'language', 'dehaze', 'account-circle'
];

export default function StorybookApp() {
  // Interactive states
  const [inputValue, setInputValue] = useState('Max Mustermann');
  const [inputError, setInputError] = useState('');
  const [selectedOption, setSelectedOption] = useState('de');
  const [checked1, setChecked1] = useState(true);
  const [checked2, setChecked2] = useState(false);
  const [progressVal, setProgressVal] = useState(65);

  const handleLogout = () => {
    document.cookie = 'ui-password=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;';
    window.location.reload();
  };

  return (
    <div>
      <AppMasthead
        title="Prototyp Template"
        right={
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <Button appearance="tertiary" size="small" icon="home" iconPosition="left" onClick={() => { window.location.href = APP_BASE_URL; }}>
              Startseite
            </Button>
            <Badge type="success" icon="check">Auth Aktiv</Badge>
            <Button appearance="secondary" size="small" icon="logout" iconPosition="left" onClick={handleLogout}>
              Abmelden
            </Button>
          </div>
        }
      />

      <section className="hero">
        <div className="wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 24 }}>
            <div>
              <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                <Link href={APP_BASE_URL} icon="chevron-left" iconPosition="left" style={{ color: '#fff' }}>
                  Startseite
                </Link>
                <span style={{ opacity: 0.7 }}>/</span>
                <Badge type="neutral" icon="info">Storybook Showcase</Badge>
              </div>
              <h1 style={{ marginTop: 16 }}>Kern UX Storybook</h1>
              <p>
                Interaktive Komponentensammlung aller in <code>lib/kern.jsx</code> definierten React-Komponenten.
              </p>
              <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                <Button appearance="primary" icon="arrow-down" iconPosition="right" onClick={() => {
                  document.getElementById('components-start')?.scrollIntoView({ behavior: 'smooth' });
                }}>
                  Komponenten erkunden
                </Button>
                <Button appearance="secondary" icon="open-in-new" iconPosition="right" onClick={() => {
                  window.open('https://kern.digitalservice.bund.de', '_blank');
                }}>
                  Kern UX Doku
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="wrap showcase-container" id="components-start">
        
        {/* SECTION 1: BUTTONS & LINKS */}
        <section className="showcase-section">
          <h2 className="showcase-section-title">
            <Icon name="touch_app" size={28} color="var(--kern-color-action-default)" />
            Buttons &amp; Links
          </h2>
          <div className="showcase-grid">
            <div className="component-box">
              <h3 className="component-box-title">Button Appearances</h3>
              <div className="component-row">
                <Button appearance="primary">Primary</Button>
                <Button appearance="secondary">Secondary</Button>
                <Button appearance="tertiary">Tertiary</Button>
                <Button appearance="danger">Danger</Button>
              </div>
            </div>

            <div className="component-box">
              <h3 className="component-box-title">Button Sizes &amp; Icons</h3>
              <div className="component-row">
                <Button appearance="primary" size="small" icon="add" iconPosition="left">Klein (Left Icon)</Button>
                <Button appearance="secondary" size="x-small">Sehr klein</Button>
                <Button appearance="primary" icon="arrow-forward" iconPosition="right">Weiter (Right Icon)</Button>
                <Button appearance="secondary" disabled>Deaktiviert</Button>
              </div>
            </div>

            <div className="component-box">
              <h3 className="component-box-title">Links &amp; Full Width Button</h3>
              <div className="component-row" style={{ flexDirection: 'column', alignItems: 'stretch', gap: 16 }}>
                <div style={{ display: 'flex', gap: 16, alignItems: 'center', flexWrap: 'wrap' }}>
                  <Link href="#" icon="arrow-forward" iconPosition="right">Standard Link</Link>
                  <Link href="#" size="small" icon="open-in-new" iconPosition="right">Kleiner Link</Link>
                  <Link href="#" icon="chevron-left" iconPosition="left">Zurück</Link>
                </div>
                <Button appearance="secondary" fullWidth icon="checklist" iconPosition="left">
                  Full Width Button (kern-btn--block)
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: FORM CONTROLS */}
        <section className="showcase-section">
          <h2 className="showcase-section-title">
            <Icon name="edit" size={28} color="var(--kern-color-action-default)" />
            Formulare &amp; Eingabefelder
          </h2>
          <div className="showcase-grid">
            <div className="component-box">
              <h3 className="component-box-title">Text Input &amp; Validierung</h3>
              <Input
                label="Vollständiger Name"
                hint="Geben Sie Vor- und Nachname ein."
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  if (e.target.value.length < 3) {
                    setInputError('Name muss mindestens 3 Zeichen lang sein.');
                  } else {
                    setInputError('');
                  }
                }}
                error={inputError}
              />
              <Input
                label="E-Mail-Adresse (erforderlich)"
                type="email"
                required
                placeholder="name@beispiel.de"
              />
            </div>

            <div className="component-box">
              <h3 className="component-box-title">Select Dropdown &amp; Checkboxen</h3>
              <Select
                label="Sprache auswählen"
                options={[
                  { value: 'de', label: 'Deutsch' },
                  { value: 'en', label: 'English' },
                  { value: 'fr', label: 'Français' },
                  { value: 'es', label: 'Español' },
                ]}
                defaultValue={selectedOption}
                onChange={(e) => setSelectedOption(e.target.value)}
              />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginTop: 8 }}>
                <Checkbox
                  label="Ich akzeptiere die Datenschutzbestimmungen"
                  checked={checked1}
                  onChange={(e) => setChecked1(e.target.checked)}
                />
                <Checkbox
                  label="Benachrichtigungen per E-Mail erhalten"
                  checked={checked2}
                  onChange={(e) => setChecked2(e.target.checked)}
                />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: ALERTS & BADGES */}
        <section className="showcase-section">
          <h2 className="showcase-section-title">
            <Icon name="info" size={28} color="var(--kern-color-action-default)" />
            Hinweise (Alerts &amp; Badges)
          </h2>
          <div className="showcase-grid">
            <div className="component-box" style={{ gap: 12 }}>
              <h3 className="component-box-title">Badges</h3>
              <div className="component-row">
                <Badge type="info" icon="info">Information</Badge>
                <Badge type="success" icon="check">Erfolgreich</Badge>
                <Badge type="warning" icon="warning">Warnung</Badge>
                <Badge type="danger" icon="danger">Fehler</Badge>
                <Badge type="neutral">Neutral</Badge>
              </div>
            </div>

            <div className="component-box" style={{ gridColumn: 'span 2' }}>
              <h3 className="component-box-title">Alert Varianten</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <Alert type="info" title="Information">
                  Dies ist ein informativer Hinweis für Benutzer des Portals.
                </Alert>
                <Alert type="success" title="Erfolg">
                  Der Antrag wurde erfolgreich übermittelt und wird bearbeitet.
                </Alert>
                <Alert type="warning" title="Wichtiger Hinweis">
                  Bitte prüfen Sie Ihre Eingaben sorgfältig vor dem Absenden.
                </Alert>
                <Alert type="danger" title="Fehlgeschlagen">
                  Die Verbindung zum Server konnte nicht hergestellt werden.
                </Alert>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 4: PROGRESS & DIVIDERS */}
        <section className="showcase-section">
          <h2 className="showcase-section-title">
            <Icon name="autorenew" size={28} color="var(--kern-color-action-default)" />
            Fortschritt &amp; Trennlinien
          </h2>
          <div className="showcase-grid">
            <div className="component-box">
              <h3 className="component-box-title">Interaktiver Fortschrittsbalken</h3>
              <ProgressBar
                value={progressVal}
                max={100}
                label="Bearbeitungsstatus"
                showValue
              />
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 12 }}>
                <label style={{ fontSize: 14 }}>Wert anpassen:</label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={progressVal}
                  onChange={(e) => setProgressVal(Number(e.target.value))}
                  style={{ flex: 1 }}
                />
              </div>
            </div>

            <div className="component-box">
              <h3 className="component-box-title">Divider (Trennlinien)</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div>
                  <p style={{ margin: '0 0 8px', fontSize: 14 }}>Standard-Trennlinie:</p>
                  <Divider />
                </div>
                <div>
                  <p style={{ margin: '0 0 8px', fontSize: 14 }}>Trennlinie mit Beschriftung:</p>
                  <Divider label="oder" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 5: CARDS & DATA STRUCTURES */}
        <section className="showcase-section">
          <h2 className="showcase-section-title">
            <Icon name="drive-folder-upload" size={28} color="var(--kern-color-action-default)" />
            Karten &amp; Datenansichten
          </h2>
          <div className="showcase-grid">
            <div style={{ gridColumn: 'span 2' }}>
              <SectionCard
                sec={{ icon: 'account-circle', title: 'Benutzerprofil Übersicht' }}
                badge={<Badge type="success">Aktiv</Badge>}
                action={<Button appearance="tertiary" size="small" icon="edit" iconPosition="left">Bearbeiten</Button>}
              >
                <SummaryRow>
                  Dies ist ein Beispielsatz im Format <code>SummaryRow</code> für einleitenden Fließtext.
                </SummaryRow>
                <div style={{ marginTop: 20 }}>
                  <DescriptionList
                    items={[
                      { label: 'Benutzer-ID', value: 'USR-84920' },
                      { label: 'Rolle', value: 'Administrator / Entwickler' },
                      { label: 'Organisation', value: 'DigitalService GmbH' },
                      { label: 'Erstellt am', value: '29. Juli 2026' },
                    ]}
                  />
                </div>
              </SectionCard>
            </div>
          </div>
        </section>

        {/* SECTION 6: ICONS & WAPPEN */}
        <section className="showcase-section">
          <h2 className="showcase-section-title">
            <Icon name="language" size={28} color="var(--kern-color-action-default)" />
            Branding &amp; KERN Icon Library
          </h2>
          <div className="showcase-grid">
            <div className="component-box">
              <h3 className="component-box-title">KernWappen &amp; Flagge</h3>
              <div className="component-row" style={{ gap: 24 }}>
                <div style={{ textAlign: 'center' }}>
                  <KernWappen size={36} colors={FLAG} />
                  <div style={{ fontSize: 12, marginTop: 4 }}>36px</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <KernWappen size={52} colors={FLAG} />
                  <div style={{ fontSize: 12, marginTop: 4 }}>52px</div>
                </div>
                <div style={{ textAlign: 'center' }}>
                  <KernWappen size={68} colors={FLAG} />
                  <div style={{ fontSize: 12, marginTop: 4 }}>68px</div>
                </div>
                <div style={{ textAlign: 'center', marginLeft: 16 }}>
                  <GermanFlag />
                  <div style={{ fontSize: 12, marginTop: 4 }}>GermanFlag</div>
                </div>
              </div>
            </div>

            <div className="component-box" style={{ gridColumn: 'span 2' }}>
              <h3 className="component-box-title">KERN Icon Set ({KERN_ICONS.length} Icons)</h3>
              <div className="icon-grid">
                {KERN_ICONS.map((name) => (
                  <div key={name} className="icon-tile">
                    <Icon name={name} size={28} color="var(--kern-color-action-default)" />
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 7: AUTH & CONFIG TEMPLATE INFO */}
        <section className="showcase-section">
          <h2 className="showcase-section-title">
            <Icon name="logout" size={28} color="var(--kern-color-action-default)" />
            Authentifizierung &amp; Konfiguration
          </h2>
          <Card>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <h3 style={{ margin: 0, font: '600 20px/1.3 var(--kern-typography-font-family-default)' }}>
                Clientseitige Passwort-Sicherung
              </h3>
              <p style={{ margin: 0, color: 'var(--kern-color-layout-text-muted-contextual)' }}>
                Dieses Template enthält eine vorlagenfertige Cookie-basierte Passwortprüfung. Der Hash wird in <code>package.json</code> unter <code>config.passwordHash</code> hinterlegt.
              </p>
              <div className="component-row">
                <span className="code-badge">bun password myNewPassword</span>
                <span style={{ fontSize: 14, color: 'var(--kern-color-layout-text-muted-contextual)' }}>
                  Generiert einen SHA-256 Hash und aktualisiert die <code>package.json</code>.
                </span>
              </div>
              <div style={{ marginTop: 8 }}>
                <Button appearance="secondary" icon="logout" iconPosition="left" onClick={handleLogout}>
                  Test-Abmeldung (Cookie löschen &amp; zur Auth-Seite)
                </Button>
              </div>
            </div>
          </Card>
        </section>

      </main>

      <Footer serviceName="Prototyp Template" />
    </div>
  );
}
