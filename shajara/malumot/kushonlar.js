/* Kushonlar. Darslik: 6-sinf (2017), 35-§ (137–141-betlar). */
{
const MANBA = "Rabatak bitigi (Kanishka nasabnomasi); J. Cribb, Kushon tangalari tadqiqotlari";

sulola({
  id: "kushonlar",
  nomi: "Kushonlar",
  yillar: [30, 300],
  davr: "qadimgi",
  tavsif: "Birlashgan yuechji qabilalaridan chiqqan sulola. Kushon podsholigi Kanishka davrida taraqqiyot cho‘qqisiga chiqib, O‘rta Osiyo, Afg‘oniston va Shimoliy Hindistonni birlashtirgan. Hukmronlik yillari taxminiy – ilmiy adabiyotda tortishuvli.",
  davlat: ["kushon"],
  b: [{ sinf: 6, bet: [137, 138, 139, 140] }],
  test: [{ sinf: 6, mavzu: 35 }],
  taxtlar: [{ id: "kushon", nomi: "Kushon podsholigi" }],
  bogliq: [{ id: "yunon-baqtriya", izoh: "yuechjilar Yunon-Baqtriya podsholigi o‘rnida joylashgan" }],
  shaxslar: [
    {
      id: "kudzula", ism: "Kudzula Kadfiz",
      taxt: [{ t: "kushon", yildan: 30, yilgacha: 80, joy: "Baqtriya", tashqi: { yildan: MANBA, yilgacha: MANBA } }],
      ish: ["Birlashgan yuechji qabilalarining birinchi hukmdori", "Afg‘oniston va Kashmirni Kushon davlatiga qo‘shib olgan"],
      b: [{ sinf: 6, bet: 138 }],
    },
    {
      id: "vimatakto", ism: "Vima Takto", ota: "kudzula",
      taxt: [{ t: "kushon", yildan: 80, yilgacha: 105, tashqi: { yildan: MANBA, yilgacha: MANBA } }],
      ish: ["Kudzula Kadfizning o‘g‘li, Vima Kadfizning otasi"],
      tashqi: { shaxs: MANBA },
      izoh: "Darslikda tilga olinmagan; Kanishka nasabnomasidagi bo‘g‘in sifatida qo‘shildi.",
    },
    {
      id: "vimakadfiz", ism: "Vima Kadfiz", ota: "vimatakto",
      taxt: [{ t: "kushon", yildan: 105, yilgacha: 127, tashqi: { yildan: MANBA, yilgacha: MANBA } }],
      ish: ["Kudzula Kadfizning vorisi; Kushon davlati hududini yanada kengaytirgan", "Davridan hukmdor nomi yozilgan tangalar zarb etila boshlangan; pul islohoti o‘tkazgan"],
      b: [{ sinf: 6, bet: 138 }],
      tashqi: { ota: MANBA },
      izoh: "Darslikda Kudzula Kadfizning «vorisi» deyilgan.",
    },
    {
      id: "kanishka", ism: "Kanishka", ota: "vimakadfiz",
      taxt: [{ t: "kushon", yildan: 127, yilgacha: 150, joy: "Purushapura (Peshovar)", tashqi: { yildan: MANBA, yilgacha: MANBA } }],
      ish: ["Davrida Kushon podsholigi taraqqiyotining cho‘qqisiga erishgan", "Poytaxtni Purushapura (Peshovar)ga ko‘chirgan", "Davrida Hindistonning bir qismi qo‘shib olingan; Kushon davlati hududiga buddaviylik kirib kelib, Surxon vohasi orqali O‘rta Osiyoga tarqalgan"],
      b: [{ sinf: 6, bet: [138, 140] }],
      tashqi: { ota: MANBA },
    },
  ],
});
}
