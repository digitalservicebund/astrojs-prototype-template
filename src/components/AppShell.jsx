import { Link, KernWappen } from '../lib/kern.jsx';

const BASE = import.meta.env.BASE_URL;

export const FLAG = {
  1:"#DC0000", 2:"#DC0000", 3:"#DC0000", 4:"#000000",
  6:"#DC0000", 7:"#F0B405", 8:"#DC0000", 9:"#DC0000",
  10:"#DC0000", 11:"#000000", 13:"#DC0000", 14:"#F0B405",
  15:"#F0B405", 17:"#000000"
};

export function GermanFlag() {
  return (
    <span style={{ display:"inline-flex", flexDirection:"column", width:22, height:15, borderRadius:1, overflow:"hidden", flex:"none" }}>
      <span style={{ flex:1, background:"#000" }} />
      <span style={{ flex:1, background:"#DD0000" }} />
      <span style={{ flex:1, background:"#FFCE00" }} />
    </span>
  );
}

export function AppMasthead({ right, wappenColors }) {
  return (
    <header style={{ background:"var(--kern-color-layout-background-default)" }}>
      <div style={{ background:"rgb(240,240,240)", padding:"5px 0" }}>
        <div className="wrap" style={{ display:"flex", alignItems:"center", gap:8 }}>
          <GermanFlag />
          <span style={{ fontSize:14, color:"var(--kern-color-layout-text-default)" }}>Eine offizielle Website der Bundesrepublik Deutschland</span>
        </div>
      </div>
      <div style={{ borderBottom:"1px solid var(--kern-color-layout-border)" }}>
        <div className="wrap" style={{ display:"flex", alignItems:"center", justifyContent:"space-between", gap:24, padding:"16px 0" }}>
          <a href={BASE} style={{ display:"flex", alignItems:"center", gap:10, textDecoration:"none", color:"var(--kern-color-layout-text-default)" }}>
            <KernWappen size={56} color="var(--kern-color-layout-text-default)" colors={wappenColors} />
            <span style={{ fontWeight:600, fontSize:24, lineHeight:1.05, whiteSpace:"pre-line" }}>{"Work and Stay\nin Germany"}</span>
          </a>
          {right}
        </div>
      </div>
    </header>
  );
}

export function Footer({ serviceName, wappenColors, columns = [], legalLinks = ["Impressum", "Datenschutz", "Barrierefreiheit", "Kontakt"] }) {
  return (
    <footer style={{
      background: 'var(--kern-color-layout-background-hued)',
      borderTop: 'var(--kern-metric-border-width-default) solid var(--kern-color-action-default)',
      color: 'var(--kern-color-layout-text-default)',
    }}>
      <div style={{
        display: 'flex', flexWrap: 'wrap',
        gap: 'var(--kern-metric-space-3x-large)',
        padding: 'var(--kern-metric-space-x-large) var(--kern-metric-space-large)',
        maxWidth: '78rem', margin: '0 auto',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--kern-metric-space-x-small)', minWidth: 200 }}>
          <KernWappen size={48} colors={wappenColors} />
          <span style={{ fontWeight: 'var(--kern-typography-font-weight-semi-bold)', fontSize: 'var(--kern-typography-font-size-medium-static)' }}>{serviceName}</span>
        </div>
        {columns.map((col, i) => (
          <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--kern-metric-space-x-small)', minWidth: 160 }}>
            <div style={{
              fontWeight: 'var(--kern-typography-font-weight-semi-bold)',
              fontSize: 'var(--kern-typography-font-size-small-static)',
              marginBottom: 'var(--kern-metric-space-x-small)',
              color: 'var(--kern-color-layout-text-muted-contextual)',
            }}>
              {col.title}
            </div>
            {col.links.map((l, j) => (
              <a key={j} href={l.href || '#'} className="kern-link" style={{ fontSize: 'var(--kern-typography-font-size-medium-static)' }}>{l.label}</a>
            ))}
          </div>
        ))}
      </div>
      <div style={{ borderTop: 'var(--kern-metric-border-width-light) solid var(--kern-color-layout-border)' }}>
        <div style={{
          display: 'flex', flexWrap: 'wrap',
          gap: 'var(--kern-metric-space-large)',
          padding: 'var(--kern-metric-space-default) var(--kern-metric-space-large)',
          maxWidth: '78rem', margin: '0 auto',
          fontSize: 'var(--kern-typography-font-size-small-static)',
        }}>
          {legalLinks.map((l, i) => {
            const link = typeof l === 'string' ? { label: l, href: '#' } : l;
            return <a key={i} href={link.href} className="kern-link">{link.label}</a>;
          })}
        </div>
      </div>
    </footer>
  );
}
