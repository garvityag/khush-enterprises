export default function GoldDivider({ fullWidth = false, withDot = false }) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '100%',
      padding: fullWidth ? '0' : '0 calc(50% - 40px)',
    }}>
      <div style={{
        height: '1px',
        width: fullWidth ? '100%' : '80px',
        background: 'linear-gradient(90deg, transparent, var(--gold), transparent)',
        position: 'relative',
      }}>
        {withDot && (
          <div style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '4px',
            height: '4px',
            borderRadius: '50%',
            background: 'var(--gold)',
          }} />
        )}
      </div>
    </div>
  );
}
