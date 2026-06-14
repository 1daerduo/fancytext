import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'FancyText - 花式文字生成器 | Unicode Font Generator',
  description: '免费在线花式文字生成器，支持30+种Unicode字体样式，一键复制粘贴到Instagram、TikTok、Discord等社交平台。',
  keywords: ['花式文字生成器', '特殊字体生成', '酷炫文字', 'Instagram字体', 'TikTok字体', 'Discord字体', 'fancy text generator', 'unicode font'],
  authors: [{ name: 'FancyText' }],
  viewport: 'width=device-width, initial-scale=1',
  themeColor: '#0ea5e9',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="zh-CN">
      <head>
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      </head>
      <body className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
        {children}
      </body>
    </html>
  );
}
