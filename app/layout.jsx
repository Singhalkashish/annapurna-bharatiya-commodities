import "./globals.css";

export const metadata = {
  title: "Annapurna Bharatiya Commodities | Everyday Goodness",
  description: "A preview website concept for Annapurna Bharatiya Commodities."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
