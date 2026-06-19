import { useState } from 'react';

export function Icon({ name, size = 24, fill = false, weight = 400, color, style = {}, className = '', ...rest }) {
  return (
    <span
      className={`material-symbols-rounded${className ? ` ${className}` : ''}`}
      aria-hidden="true"
      style={{
        fontFamily: "'Material Symbols Rounded'",
        fontSize: typeof size === 'number' ? `${size}px` : size,
        lineHeight: 1,
        width: typeof size === 'number' ? `${size}px` : size,
        height: typeof size === 'number' ? `${size}px` : size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        color,
        userSelect: 'none',
        flex: 'none',
        fontVariationSettings: `'FILL' ${fill ? 1 : 0}, 'wght' ${weight}, 'GRAD' 0, 'opsz' ${typeof size === 'number' ? Math.max(20, Math.min(48, size)) : 24}`,
        ...style,
      }}
      {...rest}
    >
      {name}
    </span>
  );
}

const BTN_SIZES = {
  small:   { padV: 8,  padH: 16, font: 16, icon: 20, min: 40, gap: 8 },
  default: { padV: 12, padH: 20, font: 18, icon: 24, min: 48, gap: 8 },
  large:   { padV: 16, padH: 24, font: 21, icon: 24, min: 56, gap: 8 },
};
const BTN_SKINS = {
  primary:   { bg: 'var(--kern-color-action-default)',            color: 'var(--kern-color-action-on-default)',  border: 'var(--kern-color-action-default)' },
  secondary: { bg: 'var(--kern-color-layout-background-default)', color: 'var(--kern-color-action-default)',    border: 'var(--kern-color-action-default)' },
  tertiary:  { bg: 'transparent',                                 color: 'var(--kern-color-action-default)',    border: 'transparent' },
  danger:    { bg: 'var(--kern-color-feedback-danger)',           color: 'var(--kern-color-action-on-default)', border: 'var(--kern-color-feedback-danger)' },
};

export function Button({ appearance = 'primary', icon, iconPosition = 'right', fullWidth, size, children, onClick, disabled, type = 'button', style = {}, ...rest }) {
  const [hover, setHover] = useState(false);
  const s = BTN_SIZES[size] || BTN_SIZES.default;
  const skin = BTN_SKINS[appearance] || BTN_SKINS.primary;
  const hoverBg = hover && !disabled
    ? appearance === 'primary' ? 'color-mix(in srgb, var(--kern-color-action-default) 82%, white)'
    : appearance === 'danger'  ? 'color-mix(in srgb, var(--kern-color-feedback-danger) 82%, white)'
    : 'color-mix(in srgb, var(--kern-color-action-default) 8%, transparent)'
    : skin.bg;
  return (
    <button
      type={type}
      disabled={disabled}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={onClick}
      style={{
        fontFamily: 'var(--kern-typography-font-family-default)',
        fontWeight: 600,
        fontSize: s.font,
        lineHeight: 1.2,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: s.gap,
        padding: `${s.padV}px ${s.padH}px`,
        minHeight: s.min,
        width: fullWidth ? '100%' : undefined,
        border: `2px solid ${skin.border}`,
        borderRadius: 'var(--kern-metric-border-radius-default)',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.38 : 1,
        textDecoration: 'none',
        boxSizing: 'border-box',
        transition: 'background-color .12s ease, color .12s ease, border-color .12s ease',
        background: hoverBg,
        color: skin.color,
        appearance: 'none',
        ...style,
      }}
      {...rest}
    >
      {icon && iconPosition === 'left' && <Icon name={icon} size={s.icon} />}
      {children}
      {icon && iconPosition === 'right' && <Icon name={icon} size={s.icon} />}
    </button>
  );
}

export function Card({ children, style, padding = '24px' }) {
  return (
    <div style={{
      display: 'block',
      background: 'var(--kern-color-layout-background-default-contextual, #FFF)',
      borderRadius: 'var(--kern-metric-border-radius-default, 4px)',
      boxShadow: 'inset 0 0 0 1px var(--kern-color-decorative-border-contextual, #C0C3D5)',
      padding,
      boxSizing: 'border-box',
      color: 'var(--kern-color-layout-text-default-contextual)',
      ...style,
    }}>
      {children}
    </div>
  );
}

const ACTION_COLOR = 'var(--kern-color-action-default)';

export function Link({ href = '#', icon, iconPosition = 'right', size = 'default', children, style = {}, ...rest }) {
  const fontSize = size === 'large' ? 21 : size === 'small' ? 16 : 18;
  const iconSize = size === 'large' ? 24 : size === 'small' ? 20 : 24;
  const [hover, setHover] = useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        fontFamily: 'var(--kern-typography-font-family-default)',
        fontWeight: 500,
        fontSize,
        color: ACTION_COLOR,
        textDecoration: 'none',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        cursor: 'pointer',
        ...style,
      }}
      {...rest}
    >
      {icon && iconPosition === 'left' && <Icon name={icon} size={iconSize} style={{ marginTop: '-0.1em' }} />}
      <span style={{ textDecorationLine: 'underline', textUnderlineOffset: '2px', textDecorationThickness: hover ? '3px' : '1px' }}>
        {children}
      </span>
      {icon && iconPosition === 'right' && <Icon name={icon} size={iconSize} style={{ marginTop: '-0.1em' }} />}
    </a>
  );
}

function resolveIcon(icon) {
  const map = { check_circle: 'success', info: 'info', warning: 'warning', error: 'danger', danger: 'danger', success: 'success' };
  return map[icon] || icon;
}

export function Badge({ type = 'info', icon, children }) {
  const effectiveType = type === 'neutral' ? 'info' : type;
  const mappedIcon = icon ? resolveIcon(icon) : null;
  return (
    <span className={`kern-badge kern-badge--${effectiveType}`}>
      {mappedIcon && <span className={`kern-icon kern-icon--${mappedIcon}`} aria-hidden="true" />}
      <span className="kern-label">{children}</span>
    </span>
  );
}

export function Alert({ type = 'info', title, children, style }) {
  const iconName = { info: 'info', success: 'success', warning: 'warning', danger: 'danger' }[type] || 'info';
  return (
    <div className={`kern-alert kern-alert--${type}`} role="alert" style={style}>
      <div className="kern-alert__header">
        <span className={`kern-icon kern-icon--${iconName}`} aria-hidden="true" />
        {title && <span className="kern-title">{title}</span>}
      </div>
      <div className="kern-alert__body">
        <p className="kern-body">{children}</p>
      </div>
    </div>
  );
}

let _id = 0;
function uid() { return `k-${++_id}`; }

export function Select({ label, options = [], defaultValue, id }) {
  const inputId = id || uid();
  return (
    <div style={{ fontFamily: 'var(--kern-typography-font-family-default)' }}>
      {label && (
        <label htmlFor={inputId} style={{
          display: 'block',
          fontWeight: 'var(--kern-typography-font-weight-semi-bold)',
          fontSize: 'var(--kern-typography-font-size-medium-static)',
          marginBottom: 'var(--kern-metric-space-2x-small)',
          color: 'var(--kern-color-layout-text-default)',
        }}>{label}</label>
      )}
      <div style={{
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        background: 'var(--kern-color-layout-background-hued)',
        border: 'var(--kern-metric-border-width-default) solid var(--kern-color-form-input-border-contextual)',
        borderRadius: 'var(--kern-metric-border-radius-default)',
      }}>
        <select
          id={inputId}
          defaultValue={defaultValue}
          style={{
            flex: 1,
            appearance: 'none',
            border: 'none',
            outline: 'none',
            background: 'transparent',
            fontFamily: 'var(--kern-typography-font-family-default)',
            fontWeight: 'var(--kern-typography-font-weight-regular)',
            fontSize: 'var(--kern-typography-font-size-medium-static)',
            color: 'var(--kern-color-layout-text-default)',
            padding: '12px var(--kern-metric-space-default)',
            paddingRight: 44,
            cursor: 'pointer',
          }}
        >
          {options.map((o) => (
            <option key={o}>{o}</option>
          ))}
        </select>
        <span style={{ position: 'absolute', right: 10, pointerEvents: 'none', color: 'var(--kern-color-layout-text-default)', display: 'inline-flex' }}>
          <Icon name="expand_more" size={24} />
        </span>
      </div>
    </div>
  );
}

export function Input({ label, type = 'text', id, required, hint, error, prefix, style, ...rest }) {
  const inputId = id || uid();
  return (
    <div className="kern-form-input" style={style}>
      <label className="kern-label" htmlFor={inputId}>{label}</label>
      {hint && <span className="kern-hint kern-body kern-body--small">{hint}</span>}
      <div style={{ position: 'relative', width: '100%' }}>
        {prefix && (
          <span style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--kern-color-layout-text-muted)' }}>
            {prefix}
          </span>
        )}
        <input
          id={inputId}
          type={type}
          className="kern-form-input__input"
          required={required}
          style={prefix ? { paddingLeft: 44 } : undefined}
          {...rest}
        />
      </div>
      {error && (
        <span className="kern-label" style={{ color: 'var(--kern-color-feedback-danger-contextual, #C31C13)', fontSize: 16 }}>{error}</span>
      )}
    </div>
  );
}

export function Checkbox({ label, required, ...rest }) {
  const inputId = uid();
  return (
    <div className="kern-form-check">
      <input type="checkbox" id={inputId} className="kern-form-check__checkbox" required={required} {...rest} />
      <label htmlFor={inputId} className="kern-label kern-form-check__label">{label}</label>
    </div>
  );
}

export function Divider({ label }) {
  if (!label) return <hr className="kern-divider" />;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <hr className="kern-divider" style={{ flex: 1, margin: 0 }} />
      <span className="kern-body kern-body--small">{label}</span>
      <hr className="kern-divider" style={{ flex: 1, margin: 0 }} />
    </div>
  );
}

export function ProgressBar({ value = 0, max = 100, height = 8, label, showValue = false, style = {}, ...rest }) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div style={{ fontFamily: 'var(--kern-typography-font-family-default)', ...style }} {...rest}>
      {(label || showValue) && (
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 16, fontWeight: 600, color: 'var(--kern-color-layout-text-muted)', marginBottom: 4 }}>
          <span>{label}</span>
          {showValue && <span>{Math.round(pct)}%</span>}
        </div>
      )}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        style={{ height, width: '100%', background: 'rgb(222, 246, 237)', borderRadius: 9999, overflow: 'hidden' }}
      >
        <div style={{ height: '100%', width: `${pct}%`, background: 'var(--kern-color-action-default)', borderRadius: 9999, transition: 'width .3s ease' }} />
      </div>
    </div>
  );
}

export function DescriptionList({ items = [] }) {
  return (
    <dl className="kern-description-list">
      {items.map((item, i) => (
        <div key={i} className="kern-description-list-item">
          <dt className="kern-description-list-item__key">{item.label || item.key}</dt>
          <dd className="kern-description-list-item__value">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

const WAPPEN_PATHS = [
  "M 26.498 10.408 L 26.498 25.735 C 26.498 26.46 27.09 27.039 27.816 27.039 L 27.816 9.454 C 27.389 9.786 26.95 10.106 26.498 10.408 Z",
  "M 23.191 12.237 L 23.191 23.773 C 23.191 24.498 23.783 25.077 24.509 25.077 L 24.509 11.591 C 24.076 11.82 23.637 12.038 23.191 12.237 Z",
  "M 19.884 13.414 L 19.884 21.805 C 19.884 22.53 20.476 23.109 21.202 23.109 L 21.202 13.01 C 21.099 13.046 20.995 13.082 20.885 13.112 C 20.885 13.112 20.873 13.112 20.867 13.118 C 20.781 13.142 20.696 13.173 20.611 13.197 C 20.531 13.221 20.446 13.245 20.366 13.269 C 20.269 13.299 20.165 13.33 20.067 13.354 C 20.006 13.372 19.945 13.39 19.878 13.402 L 19.878 13.414 L 19.884 13.414 Z",
  "M 20.549 0.875 C 20.549 1.238 20.696 1.564 20.934 1.799 C 21.172 2.034 21.501 2.179 21.867 2.179 L 23.832 2.179 C 25.302 2.179 26.498 3.363 26.498 4.817 L 26.498 7.896 C 26.95 7.594 27.389 7.275 27.816 6.942 L 27.816 4.817 C 27.816 2.638 26.029 0.875 23.832 0.875 L 20.543 0.875 L 20.549 0.875 Z",
  "M 18.878 8.862 L 19.116 10.088 C 19.659 9.955 20.159 9.84 20.623 9.719 C 20.769 9.683 20.903 9.641 21.044 9.605 C 21.385 9.508 21.697 9.4 21.996 9.267 C 22.075 9.23 22.154 9.194 22.233 9.152 C 22.825 8.856 23.338 8.458 23.783 7.854 C 24.399 7.015 24.515 6.164 24.515 5.795 L 24.515 5.391 C 24.515 4.667 23.924 4.087 23.197 4.087 L 23.197 5.536 C 23.197 5.964 23.197 6.641 22.258 7.54 C 21.514 8.252 20.659 8.566 18.878 8.868 L 18.878 8.862 Z",
  "M 16.559 21.202 L 17.877 21.202 C 17.877 20.501 17.895 19.795 17.92 19.053 C 17.956 17.61 18.005 15.998 17.932 13.837 C 17.572 13.903 17.212 13.957 16.852 14.006 C 16.791 14.012 16.736 14.018 16.675 14.03 C 16.657 14.03 16.639 14.03 16.62 14.036 C 16.687 16.082 16.645 17.628 16.602 19.016 C 16.584 19.771 16.559 20.483 16.559 21.202 Z",
  "M 20.043 27.456 L 18.933 27.915 C 18.237 28.138 17.865 28.875 18.091 29.563 L 20.519 28.633 L 20.519 31.718 C 21.245 31.718 21.837 31.133 21.843 30.414 L 21.843 29.122 C 23.033 30.215 23.972 31.054 24.046 31.126 C 24.54 30.595 24.509 29.774 23.985 29.279 C 23.704 29.02 23.356 28.694 22.966 28.337 L 25.266 28.337 C 25.266 27.975 25.119 27.649 24.881 27.414 C 24.644 27.178 24.314 27.033 23.948 27.033 L 21.55 27.033 C 20.348 25.923 19.097 24.739 18.365 23.967 C 18.011 23.592 17.938 23.357 17.938 23.103 L 16.62 23.103 C 16.62 23.743 16.858 24.287 17.401 24.854 C 18.054 25.548 19.036 26.496 20.049 27.45 L 20.043 27.45 L 20.043 27.456 Z",
  "M 1.318 10.408 L 1.318 25.735 C 1.318 26.46 0.726 27.039 0 27.039 L 0 9.454 C 0.427 9.786 0.866 10.106 1.318 10.408 Z",
  "M 4.625 12.237 L 4.625 23.773 C 4.625 24.498 4.033 25.077 3.307 25.077 L 3.307 11.591 C 3.74 11.82 4.179 12.038 4.625 12.237 Z",
  "M 7.932 13.414 L 7.932 21.805 C 7.932 22.53 7.34 23.109 6.614 23.109 L 6.614 13.01 C 6.718 13.046 6.821 13.082 6.931 13.112 C 6.931 13.112 6.943 13.112 6.949 13.118 C 7.035 13.142 7.12 13.173 7.206 13.197 C 7.285 13.221 7.37 13.245 7.45 13.269 C 7.547 13.299 7.651 13.33 7.749 13.354 C 7.81 13.372 7.871 13.39 7.938 13.402 L 7.938 13.414 L 7.932 13.414 Z",
  "M 7.273 0.875 C 7.273 1.238 7.126 1.564 6.888 1.799 C 6.651 2.034 6.321 2.179 5.955 2.179 L 3.99 2.179 C 2.52 2.179 1.324 3.363 1.324 4.817 L 1.324 7.896 C 0.872 7.594 0.433 7.275 0.006 6.942 L 0.006 4.817 C 0 2.638 1.794 0.875 3.99 0.875 L 7.279 0.875 L 7.273 0.875 Z",
  "M 8.945 8.862 L 8.707 10.088 C 8.164 9.955 7.663 9.84 7.2 9.719 C 7.053 9.683 6.919 9.641 6.779 9.605 C 6.437 9.508 6.126 9.4 5.827 9.267 C 5.748 9.23 5.668 9.194 5.589 9.152 C 4.997 8.856 4.485 8.458 4.039 7.854 C 3.423 7.015 3.307 6.164 3.307 5.795 L 3.307 5.391 C 3.307 4.667 3.899 4.087 4.625 4.087 L 4.625 5.536 C 4.625 5.964 4.625 6.641 5.564 7.54 C 6.309 8.252 7.163 8.566 8.945 8.868 L 8.945 8.862 Z",
  "M 11.263 21.202 L 9.945 21.202 C 9.945 20.501 9.927 19.795 9.903 19.053 C 9.866 17.61 9.817 15.998 9.89 13.837 C 10.25 13.903 10.61 13.957 10.97 14.006 C 11.031 14.012 11.086 14.018 11.147 14.03 C 11.166 14.03 11.184 14.03 11.202 14.036 C 11.135 16.082 11.178 17.628 11.22 19.016 C 11.239 19.771 11.263 20.483 11.263 21.202 Z",
  "M 7.779 27.456 L 8.89 27.915 C 9.585 28.138 9.957 28.875 9.732 29.563 L 7.303 28.633 L 7.303 31.718 C 6.577 31.718 5.985 31.133 5.979 30.414 L 5.979 29.122 C 4.79 30.215 3.85 31.054 3.777 31.126 C 3.283 30.595 3.313 29.774 3.838 29.279 C 4.118 29.02 4.466 28.694 4.857 28.337 L 2.556 28.337 C 2.556 27.975 2.703 27.649 2.941 27.414 C 3.179 27.178 3.508 27.033 3.874 27.033 L 6.272 27.033 C 7.474 25.923 8.725 24.739 9.457 23.967 C 9.811 23.592 9.884 23.357 9.884 23.103 L 11.202 23.103 C 11.202 23.743 10.964 24.287 10.421 24.854 C 9.768 25.548 8.786 26.496 7.773 27.45 L 7.779 27.456 Z",
  "M 19.83 34.187 L 18.914 34.561 C 17.517 35.135 15.644 35.479 13.911 35.479 C 12.178 35.479 10.305 35.135 8.908 34.561 L 7.993 34.187 L 8.694 33.499 C 9.726 32.485 10.391 31.609 10.958 29.871 C 11.257 28.953 11.404 27.45 11.105 26.031 L 12.227 25.096 C 12.258 25.192 12.282 25.283 12.3 25.337 C 12.813 27.227 12.575 29.177 12.221 30.263 C 11.715 31.809 11.123 32.781 10.342 33.668 C 11.434 33.988 12.709 34.163 13.917 34.163 C 15.125 34.163 16.401 33.982 17.493 33.668 C 16.712 32.781 16.12 31.803 15.613 30.263 C 15.26 29.171 15.022 27.227 15.534 25.337 C 15.546 25.283 15.577 25.192 15.607 25.096 L 16.73 26.031 C 16.431 27.45 16.577 28.953 16.876 29.871 C 17.444 31.609 18.109 32.485 19.14 33.499 L 19.842 34.187 L 19.83 34.187 Z",
  "M 10.58 3.489 C 10.623 3.483 10.69 3.483 10.604 3.489 L 10.58 3.489 Z",
  "M 16.693 4.606 C 16.791 5.041 16.889 5.524 17.005 6.037 C 17.291 7.347 17.56 8.892 17.712 10.408 C 17.279 10.48 16.846 10.541 16.401 10.589 C 16.26 9.122 15.998 7.594 15.717 6.309 C 15.601 5.789 15.491 5.3 15.406 4.854 C 15.174 3.695 15.406 2.916 16.12 2.36 L 13.82 1.503 C 13.283 1.292 12.88 1.425 12.483 1.853 L 12.349 1.95 L 12.038 1.853 C 12.038 1.853 11.715 1.763 11.306 1.727 C 10.921 1.69 10.58 2.047 10.58 2.505 L 10.58 3.477 C 10.549 3.477 10.525 3.477 10.58 3.477 L 10.616 3.477 C 11.22 3.477 11.684 3.574 11.91 3.707 C 12.569 4.087 12.996 4.54 12.691 5.892 C 12.569 6.435 12.477 6.997 12.191 7.878 C 11.916 8.723 11.629 9.641 11.44 10.577 L 11.44 10.589 C 10.995 10.541 10.555 10.48 10.122 10.408 L 10.122 10.396 C 10.317 9.406 10.61 8.464 10.897 7.546 C 11.153 6.713 11.208 6.604 11.3 6.17 C 11.41 5.675 11.532 5.27 11.318 5.029 C 11.056 4.733 10.409 4.781 10.238 4.787 L 9.256 4.787 L 9.256 2.439 C 9.256 1.871 9.408 1.28 9.842 0.912 C 10.214 0.592 10.61 0.471 11.086 0.471 C 11.562 0.471 11.727 0.549 11.977 0.598 C 12.801 -0.042 13.46 -0.048 14.326 0.302 L 18.804 2.167 L 18.597 2.252 C 18.597 2.252 16.346 3.079 16.693 4.606 Z",
];

export function KernWappen({ size = 48, color, colors, title = "Bundesadler", style = {}, ...rest }) {
  const h = typeof size === 'number' ? size : 48;
  const w = Math.round(h * (28 / 35.702));
  return (
    <svg
      role="img"
      aria-label={title}
      width={w}
      height={h}
      viewBox="0 0 28 35.702"
      fill="none"
      style={{ color, flex: 'none', ...style }}
      xmlns="http://www.w3.org/2000/svg"
      {...rest}
    >
      {WAPPEN_PATHS.map((d, i) => (
        <path key={i} d={d} fill={(colors && colors[i + 1]) || 'currentColor'} fillRule="nonzero" />
      ))}
    </svg>
  );
}

