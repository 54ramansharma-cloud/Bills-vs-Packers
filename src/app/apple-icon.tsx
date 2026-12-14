import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: 'linear-gradient(135deg, #0B1F4B 0%, #1D4ED8 55%, #DC2626 100%)',
          borderRadius: 36,
          border: '6px solid #BAE6FD',
          color: '#FFFFFF',
          fontFamily: 'sans-serif',
        }}
      >
        <div style={{ fontSize: 64, fontWeight: 900, letterSpacing: 2 }}>B·P</div>
        <div style={{ fontSize: 18, fontWeight: 700, color: '#BAE6FD', marginTop: 4 }}>
          NFL PORTAL
        </div>
      </div>
    ),
    { ...size },
  );
}
