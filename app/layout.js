import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import RevealInit from "../components/RevealInit";
import ChatWidget from "../components/ChatWidget";
import { SITE } from "../lib/site";

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: "Vaidahi Tours & Travels", template: "%s | Vaidahi Tours & Travels" },
  description: "Safe and comfortable tours and travel services.",
  icons: { icon: "/logo.png", apple: "/logo.png" },
  openGraph: { title: "Vaidahi Tours & Travels", description: "Safe and comfortable tours and travel services.", type: "website", images: ["/logo.png"] },
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#0f2a4a" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
        <ChatWidget />
        <RevealInit />
      </body>
    </html>
  );
}
