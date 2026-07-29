import { useState } from 'react';

async function sha256(message) {
  const buf = new TextEncoder().encode(message);
  const hash = await crypto.subtle.digest('SHA-256', buf);
  return Array.from(new Uint8Array(hash)).map(b => b.toString(16).padStart(2, '0')).join('');
}

export default function AuthApp({ passwordHash, base, title = "Prototyp Template" }) {
  const [input, setInput] = useState('');
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const hash = await sha256(input);
    if (hash === passwordHash) {
      const expires = new Date(Date.now() + 30 * 864e5).toUTCString();
      document.cookie = `ui-password=${hash}; expires=${expires}; path=/; SameSite=Strict`;
      window.location.replace(base);
    } else {
      setError(true);
      setInput('');
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'var(--kern-color-layout-background-default)',
    }}>
      <form onSubmit={handleSubmit} style={{
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        padding: '40px 32px',
        maxWidth: 380,
        width: '100%',
        border: '1px solid var(--kern-color-layout-border)',
        borderRadius: 8,
      }}>
        <h1 style={{ margin: 0, fontSize: 22, fontWeight: 600 }}>{title}</h1>
        <p style={{ margin: 0, color: 'var(--kern-color-layout-text-muted-contextual)' }}>
          Bitte geben Sie das Passwort ein, um fortzufahren.
        </p>
        {error && (
          <p style={{ margin: 0, color: '#c00', fontSize: 14 }}>
            Falsches Passwort. Bitte erneut versuchen.
          </p>
        )}
        <input
          type="password"
          value={input}
          onChange={e => { setInput(e.target.value); setError(false); }}
          placeholder="Passwort"
          autoFocus
          disabled={loading}
          style={{
            padding: '10px 12px',
            fontSize: 16,
            border: '1px solid var(--kern-color-layout-border)',
            borderRadius: 4,
            fontFamily: 'inherit',
            background: 'var(--kern-color-layout-background-default)',
            color: 'var(--kern-color-layout-text-default)',
          }}
        />
        <button
          type="submit"
          disabled={loading || !input}
          style={{
            padding: '10px 16px',
            fontSize: 16,
            cursor: loading || !input ? 'default' : 'pointer',
            background: 'var(--kern-color-action-default)',
            color: '#fff',
            border: 'none',
            borderRadius: 4,
            fontFamily: 'inherit',
            opacity: loading || !input ? 0.6 : 1,
          }}
        >
          Weiter
        </button>
      </form>
    </div>
  );
}
