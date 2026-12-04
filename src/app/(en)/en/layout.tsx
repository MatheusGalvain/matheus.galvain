import '../../globals.css';
import { fontClass } from '@/lib/fonts';
import { buildMetadata, viewport as vp } from '@/lib/meta';

export const metadata = buildMetadata('en');
export const viewport = vp;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={fontClass}>
      <body className="ini">{children}</body>
    </html>
  );
}
