import './globals.css';

export const metadata = {
  title: 'Smart Bus Pass Checker – Chennai MTC',
  description: 'Check which Chennai MTC buses accept your ₹1000 or ₹2000 monthly pass. 215 real bus routes.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
