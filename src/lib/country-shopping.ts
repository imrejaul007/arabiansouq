import countryShopping from "./content/country-shopping.json";
import type { Locale } from "./catalog";

const names = {
  en: new Intl.DisplayNames(["en"], { type: "region" }),
  ar: new Intl.DisplayNames(["ar"], { type: "region" }),
};

export function shoppingAnchor(country: string) {
  return "/international#shopping-" + country.toLowerCase();
}

export function shoppingQuestion(country: string, locale: Locale) {
  const name = names[locale].of(country) ?? country;
  return locale === "ar"
    ? "كيف أختار العطور والهدايا للشراء من " + name + "؟"
    : "How do I choose Arabian fragrance and gifts for " + name + "?";
}

export const countryShoppingAnswers = countryShopping.map((entry) => ({
  path: shoppingAnchor(entry.country),
  question: {
    en: shoppingQuestion(entry.country, "en"),
    ar: shoppingQuestion(entry.country, "ar"),
  },
  answer: { en: entry.en, ar: entry.ar },
  sources: [] as string[],
}));

export const countryShoppingPhrases = Object.fromEntries(
  countryShopping.map((entry) => [
    shoppingAnchor(entry.country),
    [...entry.terms.split(/[;؛]/), ...entry.questions.split(";")].map((value) =>
      value.trim(),
    ),
  ]),
);
