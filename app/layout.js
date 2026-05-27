import './globals.css';
import { ThemeProvider } from '@/hooks/useTheme';

export const metadata = {
  title: 'Akileswaran · Frontend, Full Stack & MERN Developer',
  description: 'Professional Frontend, Full Stack, and MERN Developer from Chennai, Tamil Nadu, India. React, Next.js, Node.js, Express, MySQL, MongoDB, Graphic Designing, and Video Editing.',
  keywords: ['full stack developer', 'react', 'next.js', 'portfolio', 'akileswaran', 'mern developer', 'frontend developer', 'graphic designer', 'video editor'],
  openGraph: {
    title: 'Akileswaran · Frontend, Full Stack & MERN Developer',
    description: 'Professional Frontend, Full Stack, and MERN Developer. Building responsive web products and creative designs.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700;800&family=Inter:ital,wght@0,300;0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body suppressHydrationWarning>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
