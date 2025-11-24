// src/app/layout.tsx
import "./globals.css";
import { LocaleProvider } from "@/components/LocaleProvider.client";

export const metadata = {
  title: "Next-Intl",
  description: "Bilingual portfolio — EN / FA",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  // Root layout owns the <html> / <body> tags.
  // LocaleProvider is a client component so it's fine to render it inside body.
  return (
    <html lang="en">
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
