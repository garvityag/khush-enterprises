/* Lucide-style line icons (1.5–2px stroke). Single source of truth. */

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
};

function Icon({ children, size = 24, ...rest }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} {...rest} aria-hidden="true">
      {children}
    </svg>
  );
}

export const BoltIcon = (p) => (
  <Icon {...p}>
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
  </Icon>
);

export const NetworkIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <line x1="2" y1="12" x2="22" y2="12" />
    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
  </Icon>
);

export const BuildingIcon = (p) => (
  <Icon {...p}>
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
    <line x1="3" y1="9" x2="21" y2="9" />
    <line x1="9" y1="21" x2="9" y2="9" />
  </Icon>
);

export const BankIcon = (p) => (
  <Icon {...p}>
    <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
    <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
    <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
    <line x1="10" y1="6" x2="10" y2="6.01" />
    <line x1="14" y1="6" x2="14" y2="6.01" />
    <line x1="10" y1="10" x2="10" y2="10.01" />
    <line x1="14" y1="10" x2="14" y2="10.01" />
    <line x1="10" y1="14" x2="10" y2="14.01" />
    <line x1="14" y1="14" x2="14" y2="14.01" />
  </Icon>
);

export const ActivityIcon = (p) => (
  <Icon {...p}>
    <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
  </Icon>
);

export const MapPinIcon = (p) => (
  <Icon {...p}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </Icon>
);

export const ClockIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </Icon>
);

export const ShieldCheckIcon = (p) => (
  <Icon {...p}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <polyline points="9 12 11 14 15 10" />
  </Icon>
);

export const LayersIcon = (p) => (
  <Icon {...p}>
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </Icon>
);

export const ArrowRightIcon = (p) => (
  <Icon {...p}>
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </Icon>
);

export const ServerIcon = (p) => (
  <Icon {...p}>
    <rect x="2" y="2" width="20" height="8" rx="2" />
    <rect x="2" y="14" width="20" height="8" rx="2" />
    <line x1="6" y1="6" x2="6.01" y2="6" />
    <line x1="6" y1="18" x2="6.01" y2="18" />
  </Icon>
);

export const WifiIcon = (p) => (
  <Icon {...p}>
    <path d="M5 13a10 10 0 0 1 14 0" />
    <path d="M8.5 16.5a5 5 0 0 1 7 0" />
    <path d="M2 8.82a15 15 0 0 1 20 0" />
    <line x1="12" y1="20" x2="12.01" y2="20" />
  </Icon>
);

export const PlugIcon = (p) => (
  <Icon {...p}>
    <path d="M12 22v-5" />
    <path d="M9 8V2" />
    <path d="M15 8V2" />
    <path d="M18 8v5a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4V8z" />
  </Icon>
);

export const AirVentIcon = (p) => (
  <Icon {...p}>
    <path d="M18 17.5a2.5 2.5 0 1 1-4 2.03V12" />
    <rect x="2" y="4" width="20" height="8" rx="2" />
    <path d="M6 8h.01M10 8h.01M14 8h.01" />
  </Icon>
);

export const SofaIcon = (p) => (
  <Icon {...p}>
    <path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3" />
    <path d="M2 11a2 2 0 0 1 2 2v3h16v-3a2 2 0 1 1 4 0v0" />
    <path d="M4 18v2M20 18v2" />
    <path d="M2 13h20" />
  </Icon>
);

export const TargetIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="6" />
    <circle cx="12" cy="12" r="2" />
  </Icon>
);

export const EyeIcon = (p) => (
  <Icon {...p}>
    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
    <circle cx="12" cy="12" r="3" />
  </Icon>
);

export const FileIcon = (p) => (
  <Icon {...p}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
  </Icon>
);

export const AwardIcon = (p) => (
  <Icon {...p}>
    <circle cx="12" cy="8" r="6" />
    <path d="M15.5 13 17 22l-5-3-5 3 1.5-9" />
  </Icon>
);

export const SendIcon = (p) => (
  <Icon {...p}>
    <line x1="22" y1="2" x2="11" y2="13" />
    <polygon points="22 2 15 22 11 13 2 9 22 2" />
  </Icon>
);

export const PhoneIcon = (p) => (
  <Icon {...p}>
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.45 2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 9a16 16 0 0 0 6 6l1.27-.95a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </Icon>
);

export const MailIcon = (p) => (
  <Icon {...p}>
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
  </Icon>
);

export const UserIcon = (p) => (
  <Icon {...p}>
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </Icon>
);

export const ExternalIcon = (p) => (
  <Icon {...p}>
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </Icon>
);

export const GradCapIcon = (p) => (
  <Icon {...p}>
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c3 3 9 3 12 0v-5" />
  </Icon>
);

export const FacebookIcon = (p) => (
  <Icon {...p}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </Icon>
);

export const WhatsAppIcon = ({ size = 24, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...rest}>
    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.07.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.08 1.76-.72 2-1.41.25-.7.25-1.29.18-1.41-.08-.12-.27-.2-.57-.35M12.05 21.78a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.89-9.88 2.64 0 5.12 1.03 6.99 2.9a9.83 9.83 0 0 1 2.89 6.99c0 5.45-4.44 9.88-9.89 9.88m8.41-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.17-3.48-8.42" />
  </svg>
);

export const SbiLogo = ({ size = 34, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...p}>
    <circle cx="12" cy="12" r="10" fill="#0063A6" />
    <circle cx="12" cy="12" r="4" fill="#0063A6" stroke="#FFFFFF" strokeWidth="2.5" />
    <line x1="12" y1="16" x2="12" y2="22" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const PnbLogo = ({ size = 34, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...p}>
    <circle cx="12" cy="12" r="10" fill="#A11846" />
    <circle cx="12" cy="12" r="4.5" fill="none" stroke="#F1C40F" strokeWidth="2.0" />
    <circle cx="12" cy="12" r="2.5" fill="#F1C40F" />
  </svg>
);

export const CanaraLogo = ({ size = 34, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...p}>
    <path d="M4 14 L14 4 L14 14 Z" fill="#0091FF" opacity="0.9" />
    <path d="M20 10 L10 20 L10 10 Z" fill="#00D2FF" opacity="0.9" />
  </svg>
);

export const IndianBankLogo = ({ size = 34, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...p}>
    <circle cx="12" cy="8" r="4.5" stroke="#E74C3C" strokeWidth="2" fill="none" />
    <circle cx="8" cy="15" r="4.5" stroke="#F39C12" strokeWidth="2" fill="none" />
    <circle cx="16" cy="15" r="4.5" stroke="#F39C12" strokeWidth="2" fill="none" />
  </svg>
);

export const HospitalLogo = ({ size = 34, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" {...p}>
    <path d="M12 2 L20 5 L20 11 C20 16.5 16.5 20.5 12 22 C7.5 20.5 4 16.5 4 11 L4 5 Z" fill="rgba(201, 168, 76, 0.12)" stroke="#C9A84C" strokeWidth="1.5" />
    <path d="M12 7 V15 M8 11 H16" stroke="#E74C3C" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

export const KhushLogo = ({ size = 36, variant = 'primary', ...p }) => {
  let frameColor = '#1B3A6B';
  let stemColor = '#FFFFFF';
  let armColor = '#C9A84C';

  if (variant === 'reversed') {
    frameColor = '#C9A84C';
    stemColor = '#FFFFFF';
    armColor = '#FFFFFF';
  } else if (variant === 'mono-gold') {
    frameColor = 'var(--gold)';
    stemColor = 'var(--black)';
    armColor = 'var(--black)';
  } else if (variant === 'portal') {
    frameColor = 'rgba(255, 255, 255, 0.03)';
    stemColor = '#FFFFFF';
    armColor = 'var(--gold)';
  }

  return (
    <svg width={size} height={size} viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" {...p} aria-label="Khush Enterprises Logo">
      <rect x="0" y="0" width="200" height="200" rx="22" ry="22" fill={frameColor} />
      <rect x="40" y="40" width="28" height="120" fill={stemColor} />
      <path d="M 68 98 L 132 40 L 160 40 L 96 98 Z" fill={armColor} />
      <path d="M 68 102 L 132 160 L 160 160 L 96 102 Z" fill={armColor} />
    </svg>
  );
};

export const KhushLogoLockup = ({ size = 'medium', theme = 'light', showSubtitle = false, ...p }) => {
  // size can be 'small', 'medium', 'large', 'xl'
  // theme can be 'light' (white text for dark bg), 'dark' (navy/slate text for light bg), 'reversed', 'mono-gold'
  
  let markSize = 36;
  let khushFontSize = '20px';
  let enterprisesFontSize = '7.5px';
  let enterprisesSpacing = '0.36em';
  let gap = '10px';
  let mt = '3px';
  
  if (size === 'small') {
    markSize = 32;
    khushFontSize = '18px';
    enterprisesFontSize = '6.8px';
    enterprisesSpacing = '0.34em';
    gap = '8px';
    mt = '2px';
  } else if (size === 'medium') {
    markSize = 40;
    khushFontSize = '24px';
    enterprisesFontSize = '8.5px';
    enterprisesSpacing = '0.38em';
    gap = '12px';
    mt = '4px';
  } else if (size === 'large') {
    markSize = 64;
    khushFontSize = '36px';
    enterprisesFontSize = '10px';
    enterprisesSpacing = '0.40em';
    gap = '16px';
    mt = '6px';
  } else if (size === 'xl') {
    markSize = 104;
    khushFontSize = '68px';
    enterprisesFontSize = '13.5px';
    enterprisesSpacing = '0.44em';
    gap = '24px';
    mt = '10px';
  }

  // Set colors based on theme
  let logoVariant = 'primary';
  let khushColor = 'var(--white)';
  let enterprisesColor = 'var(--text-dim)';
  
  if (theme === 'dark') {
    logoVariant = 'primary';
    khushColor = '#1B3A6B'; // navy from Logo.html
    enterprisesColor = '#6B7A92'; // slate from Logo.html
  } else if (theme === 'reversed') {
    logoVariant = 'reversed';
    khushColor = '#FFFFFF';
    enterprisesColor = 'rgba(246,242,234,0.72)';
  } else if (theme === 'mono-gold') {
    logoVariant = 'mono-gold';
    khushColor = 'var(--gold)';
    enterprisesColor = 'rgba(201, 168, 76, 0.65)';
  }

  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap, textDecoration: 'none' }} {...p}>
      <KhushLogo size={markSize} variant={logoVariant} style={{ flexShrink: 0 }} />
      <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1, minWidth: 0, textAlign: 'left' }}>
        <span style={{
          fontFamily: 'var(--font-head)',
          fontWeight: 800,
          fontSize: khushFontSize,
          letterSpacing: '-0.028em',
          lineHeight: 0.92,
          color: khushColor,
          whiteSpace: 'nowrap'
        }}>
          KHUSH
        </span>
        <span style={{
          fontFamily: 'var(--font-body)',
          fontWeight: 500,
          fontSize: enterprisesFontSize,
          letterSpacing: enterprisesSpacing,
          color: enterprisesColor,
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
          marginTop: mt,
          paddingLeft: enterprisesSpacing // offset for tracking so it centers/aligns visually
        }}>
          ENTERPRISES
        </span>
        {showSubtitle && (
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontSize: '9px',
            color: 'var(--text-dim)',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            marginTop: '6px',
            opacity: 0.7
          }}>
            EST. 2006 · UDAIPUR
          </span>
        )}
      </div>
    </div>
  );
};


