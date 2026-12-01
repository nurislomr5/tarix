/* Turk xoqonligi (Ashina xonadoni). Darslik: 7-sinf, 4–5-§ (14–18-betlar). */
{
const MANBA = "P. B. Golden, «An Introduction to the History of the Turkic Peoples» (1992)";

sulola({
  id: "turk-xoqonligi",
  nomi: "Turk xoqonligi (Ashina)",
  yillar: [552, 659],
  davr: "ilk-orta",
  tavsif: "Oltoy va Janubiy Sibir turkiy qabilalarini birlashtirgan Ashina xonadoni. VI asr 80-yillari oxirida Sharqiy va G‘arbiy turk xoqonligiga bo‘lingan; O‘rta Osiyo G‘arbiy xoqonlik tarkibida bo‘lgan.",
  davlat: ["turk-xoqonligi", "garbiy-turk-xoqonligi"],
  b: [{ sinf: 7, bet: [14, 15, 16, 17, 18] }],
  test: [{ sinf: 7, mavzu: 4 }, { sinf: 7, mavzu: 5 }],
  taxtlar: [
    { id: "turk", nomi: "Turk xoqonligi (Oltoy, O‘tukan)" },
    { id: "garbiy", nomi: "G‘arbiy yabg‘u – G‘arbiy turk xoqonligi" },
  ],
  shaxslar: [
    {
      id: "tuu", ism: "Tuu (Tuvu)",
      ish: ["Bumin va Istamining otasi, Ashina urug‘i boshlig‘i"],
      tashqi: { shaxs: MANBA },
      izoh: "Darslikda tilga olinmagan; aka-uka Bumin va Istamini bog‘lab turgani uchun qo‘shildi.",
    },
    {
      id: "bumin", ism: "Bumin", ota: "tuu", vaf: 553,
      taxt: [{ t: "turk", yildan: 552, yilgacha: 553, joy: "Oltoy", tashqi: { yilgacha: MANBA } }],
      ish: ["Turk xoqonligining asoschisi", "552-yilda «xoqon» deb e’lon qilingan; Oltoy xoqonlik markazi bo‘lgan"],
      b: [{ sinf: 7, bet: 14 }],
      tashqi: { ota: MANBA, vaf: MANBA },
    },
    {
      id: "istami", ism: "Istami", laqab: "Yabg‘u xoqon", ota: "tuu", vaf: 576,
      taxt: [{ t: "garbiy", yildan: 552, yilgacha: 576, joy: "Yettisuv", tashqi: { yildan: MANBA, yilgacha: MANBA } }],
      ish: ["Turklarning g‘arbga yurishlariga boshchilik qilgan, «Yabg‘u xoqon» unvonini olgan", "555-yilgacha Sirdaryo va Orol bo‘ylarini egallagan", "Eron shohi Xusrav I Anushervon unga kuyov bo‘lib, ittifoq mustahkamlangan", "563–567-yillarda Eftallar davlatini tor-mor qilgan"],
      b: [{ sinf: 7, bet: 14 }],
      tashqi: { ota: MANBA, vaf: MANBA },
      izoh: "Bumin bilan aka-ukaligi darslikda aytilmagan.",
    },
    {
      id: "qorachorin", ism: "Qoracho‘rin", laqab: "Tardu", ota: "istami",
      taxt: [{ t: "garbiy", yildan: 576, yilgacha: 603, joy: "Yettisuv", tashqi: { yildan: MANBA, yilgacha: MANBA } }],
      ish: ["585–586-yillardagi Abruy qo‘zg‘olonini bostirish uchun o‘g‘li boshliq qo‘shin yuborgan"],
      b: [{ sinf: 7, bet: 18 }],
      tashqi: { ota: MANBA },
    },
    {
      id: "elarslon", ism: "Sheri Kishvar", laqab: "El Arslon", ota: "qorachorin",
      ish: ["Buxorodagi Abruy qo‘zg‘olonini bostirgan; Abruy o‘ldirilgan"],
      b: [{ sinf: 7, bet: 18 }],
    },
    {
      id: "tongyabgu", ism: "To‘ng yabg‘u",
      taxt: [{ t: "garbiy", yildan: 618, yilgacha: 630, joy: "Suyob" }],
      ish: ["G‘arbiy turk xoqonligining eng qudratli davri – chegaralar Sind daryosigacha yetgan", "Mahalliy hukmdorlarga «yabg‘u» unvonini berib, ular huzuriga noib – tudunlar yuborgan (islohot)"],
      b: [{ sinf: 7, bet: 17 }],
      izoh: "Nasabi darslikda berilmagan, shuning uchun alohida ko‘rsatilgan.",
    },
  ],
});
}
