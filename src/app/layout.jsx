import '@/styles/reference/base.css';
import '@/styles/globals.scss';

export const metadata = {
  title: 'Askane',
  icons: {
    icon: '/assets/682b0e59f89a1193ce0bc5f4_Frame%201000003065.png',
    apple: '/assets/682b0e0f3feaf5a129cb0600_webclip.png',
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="es"
      className="w-mod-js w-mod-ix"
      data-wf-site="680a00c7aee7d8c715bdbde5"
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
