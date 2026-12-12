import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'HINA — Little Wardrobe',
  description: "HINA little wardrobe: an interactive rail of soft children's clothing.",
  icons: {
    icon: 'data:,',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) { document.documentElement.classList.add('pre'); }`,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
