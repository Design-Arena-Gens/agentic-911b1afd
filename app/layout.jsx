import './globals.css';

export const metadata = {
  title: 'Thirty-Second Story: Spider-Man & Pikachu',
  description: 'A gentle, 30-second bedtime story starring Spider-Man and Pikachu.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
