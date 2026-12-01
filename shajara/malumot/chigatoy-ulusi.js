/* Chig‘atoy ulusi va Mo‘g‘uliston. Darslik: 7-sinf, 23–24-§, 30-§ (82–87, 110–113-betlar). */
{
const MANBA = "C. E. Bosworth, «The New Islamic Dynasties» (1996)";

sulola({
  id: "chigatoy-ulusi",
  nomi: "Chig‘atoy ulusi",
  yillar: [1224, 1370],
  davr: "mogul",
  tavsif: "Chingizxon o‘g‘li Chig‘atoyga tekkan ulus. XIV asr o‘rtasida ikkiga bo‘lingan: sharqiy qismi – Mo‘g‘uliston (Chig‘atoy naslidan bo‘lgan xonlar), g‘arbiy qismi – Movarounnahr (amalda amirlar boshqargan).",
  davlat: ["chigatoy-ulusi", "mogoliston"],
  b: [{ sinf: 7, bet: [82, 83, 84, 86, 87, 110, 111, 113] }],
  test: [{ sinf: 7, mavzu: 23 }, { sinf: 7, mavzu: 24 }, { sinf: 7, mavzu: 30 }],
  taxtlar: [
    { id: "ulus", nomi: "Chig‘atoy xonlari" },
    { id: "mogul", nomi: "Mo‘g‘uliston" },
    { id: "movarounnahr", nomi: "Movarounnahr amirlari" },
  ],
  bogliq: [
    { id: "chingiziylar", izoh: "Chig‘atoy – Chingizxonning o‘g‘li" },
    { id: "temuriylar", izoh: "Amir Temur Qazog‘onning nabirasi Uljoy Turkon og‘oga uylangan; 1370-yilda Amir Husaynni yengib, hokimiyatni olgan" },
  ],
  shaxslar: [
    {
      id: "chigatoy", ism: "Chig‘atoy",
      kopruk: [{ sulola: "chingiziylar", id: "chigatoy" }],
      taxt: [{ t: "ulus", yildan: 1224, yilgacha: 1242, joy: "Ili bo‘yidagi o‘rda", tashqi: { yilgacha: MANBA } }],
      ish: ["Chingizxonning o‘g‘li; 1224-yilda ulus unga berilgan", "Movarounnahrni mahalliy savdogar Mahmud Yalavoch orqali boshqargan", "1238-yilda soliq islohoti o‘tkazgan"],
      b: [{ sinf: 7, bet: [82, 83, 84] }],
    },
    {
      id: "kebek", ism: "Kebekxon",
      taxt: [{ t: "ulus", yildan: 1318, yilgacha: 1326, joy: "Qarshi" }],
      ish: ["O‘troqlikka intilgan xonlardan; o‘rdasini Movarounnahrga ko‘chirib, Nasaf yonida saroy qurdirgan («Qarshi» – saroy)", "Ma’muriy va pul islohoti o‘tkazgan: «kepaki» deb atalgan kumush dinor va dirhamlar"],
      b: [{ sinf: 7, bet: 86 }],
      izoh: "Chig‘atoy avlodi; oraliq avlodlar darslikda yo‘q, shuning uchun alohida ko‘rsatilgan.",
    },
    {
      id: "tugluqtemur", ism: "Tug‘luq Temur",
      taxt: [{ t: "mogul", yildan: 1348, yilgacha: 1363, joy: "Mo‘g‘uliston", tashqi: { yilgacha: MANBA } }],
      ish: ["Chig‘atoy naslidan; 1348-yilda Mo‘g‘uliston xoni etib ko‘tarilgan", "1360–1361-yillarda Movarounnahrga ikki marta bostirib kirgan", "Temurni Kesh dorug‘asi qilib tayinlagan"],
      b: [{ sinf: 7, bet: [87, 111] }],
      izoh: "Chig‘atoy avlodi; oraliq avlodlar darslikda yo‘q.",
    },
    {
      id: "ilyosxoja", ism: "Ilyosxo‘ja", ota: "tugluqtemur",
      taxt: [{ t: "mogul", yildan: 1363, yilgacha: 1368, joy: "Mo‘g‘uliston", tashqi: { yildan: MANBA, yilgacha: MANBA } }],
      ish: ["Otasi uni Movarounnahrga hokim qilgan", "1365-yilgi «Loy jangi»da Temur va Husaynni yenggan, lekin Samarqandda sarbadorlardan yengilib chekingan"],
      b: [{ sinf: 7, bet: [111, 112, 113] }],
    },
    {
      id: "qazogon", ism: "Amir Qazog‘on", vaf: 1358,
      taxt: [{ t: "movarounnahr", yildan: 1346, yilgacha: 1358, joy: "Movarounnahr", tashqi: { yildan: MANBA, yilgacha: MANBA } }],
      ish: ["Amir Husayn va Uljoy Turkon og‘oning bobosi"],
      b: [{ sinf: 7, bet: 110 }],
      tashqi: { vaf: MANBA },
      izoh: "Darslikda «Chig‘atoy xonlaridan Qazog‘on» deyilgan; manbalarda u chingiziy xon emas, qara’unas qabilasidan bo‘lgan amir – Movarounnahrni amalda boshqargan.",
    },
    {
      id: "musallo", ism: "Amir Musallo", ota: "qazogon",
      ish: ["Qazog‘onning o‘g‘li, Amir Husayn va Uljoy Turkon og‘oning otasi"],
      tashqi: { shaxs: MANBA },
      izoh: "Darslikda tilga olinmagan; Husayn «Qazog‘onning nabirasi» deyilgani uchun oraliq avlod sifatida qo‘shildi.",
    },
    {
      id: "husayn", ism: "Amir Husayn", ota: "musallo", vaf: 1370,
      taxt: [{ t: "movarounnahr", yildan: 1366, yilgacha: 1370, joy: "Samarqand, Balx", tashqi: { yildan: MANBA } }],
      ish: ["Balx hokimi; singlisi Temurga turmushga chiqqach, Temur bilan ittifoq tuzgan", "1366-yilda sarbadorlar yetakchilarini dorga osib, Movarounnahrda hukmronligini o‘rnatgan", "1366–1370-yillarda Temur bilan kurashib, 1370-yilda Balxda yengilgan"],
      b: [{ sinf: 7, bet: [110, 112, 113, 114, 115] }],
    },
    {
      id: "uljoy", ism: "Uljoy Turkon og‘o", ayol: true, ota: "musallo",
      kopruk: [{ sulola: "temuriylar", id: "uljoy" }],
      ish: ["Qazog‘onning nabirasi, Amir Husaynning singlisi", "Amir Temurning xotini"],
      b: [{ sinf: 7, bet: 110 }],
    },
  ],
});
}
