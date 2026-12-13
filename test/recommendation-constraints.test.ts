import { describe, expect, test } from "vitest";
import { extractExcludedTerms, menuContainsExcluded } from "../src/services/recommendation.service";

// Saringan alergi/pantangan rekomendasi AI: tanpa database, hanya fungsi murni.
describe("extractExcludedTerms", () => {
  test.each([
    ["makan siang 8 orang, alergi kacang", ["kacang"]],
    ["10 porsi, alergi kacang dan udang", ["kacang", "udang"]],
    ["alergi sama seafood ya", ["seafood"]],
    ["pantang santan dan hindari sambal, menu sayur", ["santan", "sambal"]],
    ["nasi box tanpa daging atau ikan", ["daging", "ikan"]],
    ["snack bebas gluten untuk rapat", ["gluten"]],
    ["Saya ALERGIK telur!", ["telur"]],
  ])("%s → %j", (text, expected) => {
    expect(extractExcludedTerms(text)).toEqual(expected);
  });

  test.each([
    "makan siang 5 orang tidak pedas", // selera "tidak …" dititipkan ke AI, bukan saringan
    "nasi goreng 5 porsi budget 100 ribu",
    "alergi", // penanda tanpa bahan
    "tanpa 5 orang", // angka bukan bahan
    "bebas aja yang penting murah", // kata umum tidak dijadikan bahan
  ])("tidak ada bahan: %s", (text) => {
    expect(extractExcludedTerms(text)).toEqual([]);
  });
});

describe("menuContainsExcluded", () => {
  test("bahan langsung dan nama lain masakan umum", () => {
    expect(menuContainsExcluded("Gado-gado sayur dengan bumbu kacang Nasi Box", ["kacang"])).toBe(true);
    expect(menuContainsExcluded("Pecel Madiun", ["kacang"])).toBe(true);
    expect(menuContainsExcluded("Nasi Goreng Ebi", ["udang"])).toBe(true);
    expect(menuContainsExcluded("Cumi Saus Padang", ["seafood"])).toBe(true);
    expect(menuContainsExcluded("Roti bakar keju", ["susu"])).toBe(true);
    expect(menuContainsExcluded("Sandwich mayones", ["telur"])).toBe(true);
    expect(menuContainsExcluded("Udangnya segar", ["udang"])).toBe(true);
  });

  test("menu aman tidak tersaring", () => {
    expect(menuContainsExcluded("Nasi Ayam Bakar", ["kacang"])).toBe(false);
    expect(menuContainsExcluded("Es Teh Manis Minuman", ["kacang", "udang"])).toBe(false);
    expect(menuContainsExcluded("apapun", [])).toBe(false);
  });

  test("penyangkal di keterangan menu dihormati", () => {
    expect(menuContainsExcluded("Nasi goreng telur, tidak pedas", ["pedas"])).toBe(false);
    expect(menuContainsExcluded("Brownies bebas kacang", ["kacang"])).toBe(false);
    expect(menuContainsExcluded("Ayam Geprek sambal level pedas", ["pedas"])).toBe(true);
  });
});
