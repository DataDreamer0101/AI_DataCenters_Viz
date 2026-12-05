import "./globals.css";

export const metadata = {
  title: "The Rise of AI Data Centers",
  description: "Interactive analysis of AI data center compute, power and environmental impact.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
