/* Tohiriylar va safforiylar. Darslik: 7-sinf, 12–13-§ (43–46-betlar). */
{
const BOSW = "C. E. Bosworth, «The New Islamic Dynasties» (1996)";

sulola({
  id: "tohiriylar",
  nomi: "Tohiriylar va safforiylar",
  yillar: [821, 900],
  davr: "ilk-orta",
  tavsif: "Tohiriylar – Xurosonda rasman abbosiylarga qaram sulola (821–873). 873-yilda ularni miskar hunarmand aka-uka Ya’qub va Amr ibn Lays boshliq safforiylar ag‘dargan.",
  davlat: ["tohiriylar", "safforiylar"],
  b: [{ sinf: 7, bet: [43, 44, 46] }],
  test: [{ sinf: 7, mavzu: 12 }, { sinf: 7, mavzu: 13 }],
  taxtlar: [
    { id: "tohiriy", nomi: "Xuroson – tohiriylar (Marv, keyin Nishopur)" },
    { id: "safforiy", nomi: "Safforiylar" },
  ],
  bogliq: [
    { id: "xalifalik", izoh: "Tohir ibn Husayn Ma’munga taxtni olishda yordam bergan" },
    { id: "somoniylar", izoh: "somoniylar avval tohiriylarga tobe noiblar edi; 900-yilda Ismoil Somoniy Amr ibn Laysni yenggan" },
  ],
  shaxslar: [
    {
      id: "tohir", ism: "Tohir ibn Husayn", vaf: 822,
      taxt: [{ t: "tohiriy", yildan: 821, yilgacha: 822, joy: "Marv" }],
      ish: ["Hirot zodagonlaridan; 813-yilda Bag‘dodga yurib, Ma’munni xalifa qilgan", "821-yilda Xuroson va Movarounnahr noibi etib tayinlangan – tohiriylar sulolasiga asos solgan", "822-yilda xalifa nomini xutbadan chiqartirgan, ko‘p o‘tmay to‘satdan vafot etgan"],
      b: [{ sinf: 7, bet: [43, 44] }],
    },
    {
      id: "talxa", ism: "Talxa", ota: "tohir",
      taxt: [{ t: "tohiriy", yildan: 822, yilgacha: 828, joy: "Marv", tashqi: { yildan: BOSW, yilgacha: BOSW } }],
      ish: ["Otasining o‘rniga noiblik qilgan"],
      b: [{ sinf: 7, bet: 43 }],
    },
    {
      id: "abdulloh", ism: "Abul Abbos Abdulloh", ota: "tohir",
      taxt: [{ t: "tohiriy", yildan: 830, yilgacha: 844, joy: "Nishopur" }],
      ish: ["Talxadan keyin otasi o‘rnida noiblik qilgan", "Poytaxtni Marvdan Nishopurga ko‘chirgan", "Somonxudot avlodlarining Movarounnahrdagi noibligini tan olgan"],
      b: [{ sinf: 7, bet: [43, 44] }],
    },
    {
      id: "tohir2", ism: "Tohir II", ota: "abdulloh",
      taxt: [{ t: "tohiriy", yildan: 844, yilgacha: 862, joy: "Nishopur", tashqi: { yildan: BOSW, yilgacha: BOSW } }],
      ish: ["Abdullohning o‘g‘li va vorisi"],
      tashqi: { shaxs: BOSW },
    },
    {
      id: "muhammad", ism: "Muhammad ibn Tohir", ota: "tohir2",
      taxt: [{ t: "tohiriy", yildan: 862, yilgacha: 873, joy: "Nishopur", tashqi: { yildan: BOSW } }],
      ish: ["Tohiriylarning so‘nggi hukmdori; 873-yilda safforiylar Nishopurni olgach hokimiyatdan ayrilgan"],
      tashqi: { shaxs: BOSW },
    },
    {
      id: "lays", ism: "Lays",
      ish: ["Ya’qub va Amrning otasi; ularning ismi «ibn Lays» – «Laysning o‘g‘li»"],
      b: [{ sinf: 7, bet: 44 }],
      izoh: "Darslikda faqat o‘g‘illarining ismi orqali ma’lum.",
    },
    {
      id: "yaqub", ism: "Ya’qub ibn Lays", laqab: "as-Saffor (miskar)", ota: "lays", vaf: 879,
      taxt: [{ t: "safforiy", yildan: 873, yilgacha: 879, joy: "Nishopur" }],
      ish: ["Miskar hunarmand; tohiriylarga qarshi xalq qo‘zg‘oloniga boshchilik qilgan", "873-yilda Nishopurni olib, tohiriylar hukmronligini tugatgan", "Safforiylar nomi uning «as-Saffor» laqabidan olingan"],
      b: [{ sinf: 7, bet: 44 }],
    },
    {
      id: "amr", ism: "Amr ibn Lays", ota: "lays",
      taxt: [{ t: "safforiy", yildan: 879, yilgacha: 900, joy: "Nishopur" }],
      ish: ["Akasi Ya’qubdan keyin hukm surgan", "Xalifa Mu’tazid unga Movarounnahr ustidan hukm yuritish farmonini bergan", "900-yilda Ismoil Somoniydan yengilgan; Xuroson somoniylarga o‘tgan"],
      b: [{ sinf: 7, bet: [44, 46] }],
    },
  ],
});
}
