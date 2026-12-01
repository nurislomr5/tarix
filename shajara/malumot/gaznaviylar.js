/* G‘aznaviylar. Darslik: 7-sinf, 15-§ (53–55-betlar), 16-§ (56-bet), 17-§ (60-bet). */
{
const BOSW = "C. E. Bosworth, «The New Islamic Dynasties» (1996)";

sulola({
  id: "gaznaviylar",
  nomi: "G‘aznaviylar",
  yillar: [962, 1186],
  davr: "ilk-orta",
  tavsif: "Somoniylarning turk hojiblari asos solgan davlat; poytaxti G‘azna. Mahmud G‘aznaviy davrida Sharqning eng qudratli davlatlaridan biri bo‘lgan, 1186-yilda tugatilgan.",
  davlat: ["gaznaviylar"],
  b: [{ sinf: 7, bet: [53, 54, 56, 60] }],
  test: [{ sinf: 7, mavzu: 15 }, { sinf: 7, mavzu: 16 }],
  taxtlar: [{ id: "gazna", nomi: "G‘azna" }],
  bogliq: [
    { id: "somoniylar", izoh: "Alptegin va Sobuqtegin somoniylarning noiblari bo‘lgan" },
    { id: "xorazmshohlar", izoh: "1017-yilda Mahmud G‘aznaviy Xorazmni bosib olgan" },
  ],
  shaxslar: [
    {
      id: "alptegin", ism: "Alptegin",
      taxt: [{ t: "gazna", yildan: 962, yilgacha: 963, joy: "G‘azna", izoh: "noib va lashkar amiri sifatida" }],
      ish: ["962–963-yillarda G‘azna viloyatini noib sifatida boshqargan", "G‘azna va Kobulni mustaqil idora etishga intilib, G‘aznaviylar davlatiga asos solgan"],
      b: [{ sinf: 7, bet: 53 }],
    },
    {
      id: "sobuqtegin", ism: "Sobuqtegin", vaf: 997,
      taxt: [{ t: "gazna", yildan: 977, yilgacha: 997, joy: "G‘azna" }],
      ish: ["Davrida g‘aznaviylarning nufuzi oshib, somoniylar tomonidan tan olingan", "992-yilda Nuh II chaqirig‘i bilan qoraxoniylarga qarshi kelib, Xuroson noibi bo‘lgan", "996-yilda Buxoroni egallab, qoraxoniylar bilan yerni bo‘lishgan"],
      b: [{ sinf: 7, bet: [53, 56] }],
      izoh: "Alptegin bilan qarindoshligi darslikda berilmagan, shuning uchun alohida ko‘rsatilgan.",
      tashqi: { vaf: BOSW },
    },
    {
      id: "mahmud", ism: "Mahmud G‘aznaviy", ota: "sobuqtegin", vaf: 1030,
      taxt: [{ t: "gazna", yildan: 997, yilgacha: 1030, joy: "G‘azna" }],
      ish: ["Davlat hududini kengaytirib, uni Sharqning eng qudratli davlatlaridan biriga aylantirgan", "1006 va 1008-yillarda qoraxoniylar hujumini qaytarib, Xurosonni saqlab qolgan", "1017-yilda Xorazmni zabt etgan", "Saroyida 400 dan ortiq olim, shoir va san’atkor ijod qilgan, jumladan Abu Rayhon Beruniy; o‘zi ham she’r bitgan"],
      b: [{ sinf: 7, bet: [53, 54, 56, 60] }],
    },
    {
      id: "masud", ism: "Mas’ud G‘aznaviy", ota: "mahmud",
      taxt: [{ t: "gazna", yildan: 1030, yilgacha: 1040, joy: "G‘azna" }],
      ish: ["Davrida viloyatlar birin-ketin qo‘ldan chiqib, davlat tanazzulga yuz tutgan", "Davrida g‘aznaviylarning saljuqiylar bilan jiddiy kurashi boshlangan"],
      b: [{ sinf: 7, bet: [53, 56] }],
      tashqi: { ota: BOSW },
    },
  ],
});
}
