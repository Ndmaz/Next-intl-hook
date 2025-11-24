// src/app/page.tsx
"use client";

import React from "react";
import { useTranslations } from "@/components/LocaleProvider.client";
import LanguageSwitcher from "@/components/LanguageSwitcher.client";

export default function HomePage() {
  const t = useTranslations("hero");

  return (
    <main className="container mx-auto p-6">
      <header className="flex justify-end">
        <LanguageSwitcher />
      </header>

      <section className="mt-8 text-center">
        <h1 className="text-4xl font-bold">{t("title")}</h1>
        <p className="mt-4 text-lg">{t("subtitle")}</p>
      </section>
    </main>
  );
}
