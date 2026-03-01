import { ImageResponse } from 'next/og';

export const alt = 'James Cheng – Frontend Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image() {
  const ibmPlexMono = await fetch(
    new URL(
      'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;700&display=swap',
      import.meta.url,
    ),
  ).then(() =>
    fetch(
      'https://fonts.gstatic.com/s/ibmplexmono/v19/-F63fjptAgt5VM-kVkqdyU8n5igg1l9kn27C.woff2',
    ).then((res) => res.arrayBuffer()),
  );

  const ibmPlexMonoBold = await fetch(
    'https://fonts.gstatic.com/s/ibmplexmono/v19/-F6qfjptAgt5VM-kVkqdyU8n3twJ8ldPg-ICP.woff2',
  ).then((res) => res.arrayBuffer());

  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: '100%',
          height: '100%',
          backgroundColor: '#0a0a0a',
          padding: '80px',
          fontFamily: '"IBM Plex Mono"',
        }}
      >
        {/* Top section */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span
            style={{
              color: '#0066ff',
              fontSize: 20,
              fontFamily: '"IBM Plex Mono"',
            }}
          >
            james.dev
          </span>
        </div>

        {/* Middle section */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <span
            style={{
              color: '#ffffff',
              fontSize: 72,
              fontWeight: 700,
              fontFamily: '"IBM Plex Mono"',
              lineHeight: 1.1,
            }}
          >
            James Cheng
          </span>
          <span
            style={{
              color: '#888888',
              fontSize: 24,
              fontFamily: '"IBM Plex Mono"',
            }}
          >
            Frontend Engineer · React / Next.js / TypeScript
          </span>
        </div>

        {/* Bottom section */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-end',
          }}
        >
          <span
            style={{
              color: '#888888',
              fontSize: 18,
              fontFamily: '"IBM Plex Mono"',
            }}
          >
            London, UK
          </span>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              border: '1px solid #222222',
              borderRadius: 9999,
              padding: '8px 16px',
            }}
          >
            <div
              style={{
                width: 8,
                height: 8,
                borderRadius: 9999,
                backgroundColor: '#16a34a',
              }}
            />
            <span
              style={{
                color: '#888888',
                fontSize: 14,
                fontFamily: '"IBM Plex Mono"',
              }}
            >
              Available for opportunities
            </span>
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        {
          name: 'IBM Plex Mono',
          data: ibmPlexMono,
          weight: 400 as const,
          style: 'normal' as const,
        },
        {
          name: 'IBM Plex Mono',
          data: ibmPlexMonoBold,
          weight: 700 as const,
          style: 'normal' as const,
        },
      ],
    },
  );
}
