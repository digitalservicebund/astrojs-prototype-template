import { Card, ProgressBar, Icon, Badge } from '../lib/kern.jsx';

export const STATUS = {
  done:     { label: "Vollständig",    type: "success", icon: "success" },
  progress: { label: "In Bearbeitung", type: "warning", icon: "pending" },
  open:     { label: "Offen",          type: "neutral", icon: "circle" },
};

export function UserChip() {
  return (
    <span style={{ display:"inline-flex", alignItems:"center", gap:8, fontWeight:500, fontSize:18, color:"var(--kern-color-layout-text-default)" }}>
      <span style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", width:36, height:36, borderRadius:"50%", background:"var(--kern-color-darkblue-150)", color:"var(--kern-color-action-default)", fontWeight:700, fontSize:15 }}>AK</span>
      Amira Khan
    </span>
  );
}

export function StatusChip({ status }) {
  const s = STATUS[status];
  return <Badge type={s.type} icon={s.icon}>{s.label}</Badge>;
}

export function ProfileSidebar({ sections, subtitle, progress, progressLabel }) {
  return (
    <aside className="side">
      <Card>
        <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:20 }}>
          <span style={{ display:"inline-flex", alignItems:"center", justifyContent:"center", width:56, height:56, borderRadius:"50%", background:"var(--kern-color-darkblue-150)", color:"var(--kern-color-action-default)", fontWeight:700, fontSize:22 }}>AK</span>
          <div>
            <div style={{ fontWeight:600, fontSize:21, color:"var(--kern-color-layout-text-default)" }}>Amira Khan</div>
            <div style={{ fontSize:16, color:"var(--kern-color-layout-text-muted)" }}>{subtitle}</div>
          </div>
        </div>
        <ProgressBar value={progress} max={6} label={progressLabel} />
        <div style={{ height:1, background:"var(--kern-color-layout-border)", margin:"20px 0" }} />
        <nav style={{ display:"flex", flexDirection:"column", gap:2 }}>
          {sections.map((sec, i) => {
            const s = STATUS[sec.status];
            return (
              <a key={sec.id} href={"#"+sec.id} style={{
                display:"flex", alignItems:"center", gap:10, padding:"10px 12px", borderRadius:"var(--kern-metric-border-radius-default)",
                textDecoration:"none", color:"var(--kern-color-layout-text-default)", fontSize:18,
                fontWeight: i===0 ? 600 : 400, background: i===0 ? "var(--kern-color-layout-background-hued)" : "transparent",
                borderLeft: i===0 ? "4px solid var(--kern-color-action-default)" : "4px solid transparent",
              }}>
                <Icon name={s.icon} size={22} color={s.type==="success" ? "var(--kern-color-feedback-success-contextual)" : s.type==="warning" ? "var(--kern-color-feedback-warning-contextual)" : "var(--kern-color-layout-text-muted-contextual)"} />
                <span style={{ flex:1 }}>{sec.title}</span>
              </a>
            );
          })}
        </nav>
      </Card>
    </aside>
  );
}
