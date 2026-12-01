/* Yunon-Baqtriya podsholigi. Darslik: 6-sinf (2017), 33-§ (130–132-betlar). */
{
const MANBA = "Polibiy, Strabon; F. L. Holt, «Thundering Zeus» (1999)";

sulola({
  id: "yunon-baqtriya",
  nomi: "Yunon-Baqtriya",
  yillar: [-250, -130],
  davr: "qadimgi",
  tavsif: "Mil. avv. 250-yilda Baqtriya Salavkiylar davlatidan ajralib chiqqan. Tarkibiga Baqtriya, So‘g‘diyona va Marg‘iyona kirgan; mil. avv. II asrda ko‘chmanchilar (yuechjilar) hujumi bilan qulagan.",
  davlat: ["yunon-baqtriya"],
  b: [{ sinf: 6, bet: [130, 131, 132] }],
  test: [{ sinf: 6, mavzu: 33 }],
  taxtlar: [{ id: "baqtra", nomi: "Baqtriya (Baqtra)" }],
  bogliq: [
    { id: "salavkiylar", izoh: "Baqtriya mil. avv. 250-yilda salavkiylardan ajralgan" },
    { id: "kushonlar", izoh: "Baqtriya hududida keyinchalik Kushon davlati tashkil topgan" },
  ],
  shaxslar: [
    {
      id: "diodot", ism: "Diodot I",
      taxt: [{ t: "baqtra", yildan: -250, yilgacha: -235, joy: "Baqtra", tashqi: { yilgacha: MANBA } }],
      ish: ["«Mingta Baqtriya shahri hukmdori»; mil. avv. 250-yilda o‘zini podsho deb e’lon qilgan – Yunon-Baqtriya tarixi shu bilan boshlangan"],
      b: [{ sinf: 6, bet: [130, 132] }],
    },
    {
      id: "diodot2", ism: "Diodot II", ota: "diodot",
      taxt: [{ t: "baqtra", yildan: -235, yilgacha: -225, joy: "Baqtra", tashqi: { yildan: MANBA, yilgacha: MANBA } }],
      ish: ["Diodot I ning o‘g‘li; Yevtidem tomonidan ag‘darilgan"],
      tashqi: { shaxs: MANBA },
    },
    {
      id: "yevtidem", ism: "Yevtidem I",
      taxt: [{ t: "baqtra", yildan: -225, yilgacha: -200, joy: "Baqtra", tashqi: { yildan: MANBA, yilgacha: MANBA } }],
      ish: ["Diodotlardan keyin hokimiyat unga o‘tgan"],
      b: [{ sinf: 6, bet: [130, 132] }],
      izoh: "Diodotlar bilan qarindosh emas, shuning uchun alohida ko‘rsatilgan.",
    },
    {
      id: "demetriy", ism: "Demetriy I", ota: "yevtidem",
      taxt: [{ t: "baqtra", yildan: -200, yilgacha: -180, joy: "Baqtra", tashqi: { yildan: MANBA, yilgacha: MANBA } }],
      ish: ["Yevtidemning o‘g‘li; davrida Yunon-Baqtriya podsholigi eng katta sarhadlarga yetgan"],
      b: [{ sinf: 6, bet: [130, 132] }],
    },
  ],
});
}
