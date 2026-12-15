import "./globals.css";

export const metadata = {
  title: "The Rise of AI Data Centers",
  description: "Interactive analysis of AI data center compute, power and environmental impact.",
};

// Dark navy is the default. A saved choice is applied before the page paints, so there is no flash.
const themeInit = `try{var t=localStorage.getItem("theme-v2");document.documentElement.dataset.theme=t==="light"?"light":"dark"}catch(e){document.documentElement.dataset.theme="dark"}`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeInit }} /></head>
      <body>{children}</body>
    </html>
  );
}
