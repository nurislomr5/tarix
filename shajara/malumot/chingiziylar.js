/* Chingiziylar. Darslik: 7-sinf, 18-§, 23–24-§ (63, 67, 71, 82–85-betlar); 8-sinf, 1-§ (5-bet); 9-sinf (6-bet). */
{
const MANBA = "Rashididdin, «Jome’ ut-tavorix»; C. E. Bosworth, «The New Islamic Dynasties» (1996)";

sulola({
  id: "chingiziylar",
  nomi: "Chingiziylar",
  yillar: [1206, 1260],
  davr: "mogul",
  tavsif: "Chingizxon va uning avlodlari. Bosib olingan yerlar o‘g‘illari o‘rtasida uluslarga bo‘lingan: Jo‘chi ulusi (Oltin O‘rda), Chig‘atoy ulusi va boshqalar. Keyingi o‘zbek sulolalari – shayboniylar, arabshohiylar, ashtarxoniylar – ham Jo‘chi avlodi.",
  davlat: ["mogullar"],
  b: [{ sinf: 7, bet: [63, 67, 71, 82, 83, 84, 85] }, { sinf: 8, bet: 5 }, { sinf: 9, bet: 6 }],
  test: [{ sinf: 7, mavzu: 18 }, { sinf: 7, mavzu: 19 }, { sinf: 7, mavzu: 23 }, { sinf: 7, mavzu: 24 }, { sinf: 8, mavzu: 1 }],
  taxtlar: [
    { id: "ulug", nomi: "Ulug‘ xoqon (Qoraqurum)" },
    { id: "oltin", nomi: "Oltin O‘rda (Jo‘chi ulusi)" },
  ],
  bogliq: [
    { id: "chigatoy-ulusi", izoh: "1224-yilda Chingizxon o‘g‘li Chig‘atoyga ajratgan ulus" },
    { id: "shayboniylar", izoh: "Jo‘chixonning beshinchi o‘g‘li Shaybon avlodlari" },
    { id: "arabshohiylar", izoh: "Xiva xonlari ham Shaybon naslidan" },
    { id: "xorazmshohlar", izoh: "1219–1221-yillarda Chingizxon Xorazmshohlar davlatini bosib olgan" },
  ],
  shaxslar: [
    {
      id: "chingiz", ism: "Chingizxon", laqab: "asl ismi Temuchin", tug: 1155, vaf: 1227,
      taxt: [{ t: "ulug", yildan: 1206, yilgacha: 1227, joy: "Qoraqurum" }],
      ish: ["1206-yilda «Chingiz» laqabi berilib, Mo‘g‘ullar davlatiga asos solingan", "1218-yilda Mahmud Yalavoch boshliq elchilarini Xorazmshohga yuborgan", "1219-yil kuzida Xorazmshohga qarshi yurish boshlagan: O‘tror qamali, 1220-yilda Buxoro va Samarqand", "1221-yilda Sind bo‘yida Jaloliddinni yenggan", "1224-yilda bosib olingan yerlarni o‘g‘illariga uluslarga bo‘lib bergan"],
      b: [{ sinf: 7, bet: [63, 64, 65, 67, 73, 82] }],
    },
    {
      id: "jochi", ism: "Jo‘chixon", ota: "chingiz",
      ish: ["Chingizxonning katta o‘g‘li", "Dashti Qipchoq va Xorazm uning ulushiga tushgan"],
      b: [{ sinf: 8, bet: 5 }, { sinf: 9, bet: 6 }],
    },
    {
      id: "chigatoy", ism: "Chig‘atoy", ota: "chingiz",
      kopruk: [{ sulola: "chigatoy-ulusi", id: "chigatoy" }],
      ish: ["Chingizxonning o‘g‘li; 1224-yilda Movarounnahr va Yettisuv unga ulus qilib berilgan", "O‘rdasi Ili daryosi bo‘yida bo‘lgan"],
      b: [{ sinf: 7, bet: [82, 83] }],
    },
    {
      id: "oqtoy", ism: "O‘qtoy", ota: "chingiz",
      taxt: [{ t: "ulug", yildan: 1229, yilgacha: 1241, joy: "Qoraqurum", tashqi: { yildan: MANBA, yilgacha: MANBA } }],
      ish: ["Ulug‘ xoqon; Mahmud Yalavochni Movarounnahrdan olib, Pekinga hokim qilgan"],
      b: [{ sinf: 7, bet: 84 }],
      tashqi: { ota: MANBA },
    },
    {
      id: "tuluy", ism: "Tuluy", ota: "chingiz",
      ish: ["Chingizxonning kenja o‘g‘li, Munkening otasi"],
      tashqi: { shaxs: MANBA },
      izoh: "Darslikda tilga olinmagan; Munke xoqonni bog‘lab turgani uchun qo‘shildi.",
    },
    {
      id: "munke", ism: "Munke", ota: "tuluy",
      taxt: [{ t: "ulug", yildan: 1251, yilgacha: 1259, joy: "Qoraqurum", tashqi: { yildan: MANBA, yilgacha: MANBA } }],
      ish: ["Ulug‘ xoqon; XIII asr o‘rtalarida Chig‘atoy ulusida soliq va hashar ishlarini tartibga solish haqida farmon chiqargan"],
      b: [{ sinf: 7, bet: 85 }],
      tashqi: { ota: MANBA },
    },
    {
      id: "botu", ism: "Botuxon", ota: "jochi",
      taxt: [{ t: "oltin", yildan: 1240, yilgacha: 1255, joy: "Saroy", tashqi: { yilgacha: MANBA } }],
      ish: ["Chingizxonning nabirasi; 1240-yilda Oltin O‘rda (Jo‘chi ulusi) xonligiga asos solgan", "Davlati Xorazm, Shimoliy Kavkaz, Dashti Qipchoq, Qrim va G‘arbiy Sibirni o‘z ichiga olgan; Rus unga o‘lpon to‘lagan"],
      b: [{ sinf: 8, bet: 5 }],
    },
    {
      id: "shaybon", ism: "Shaybon", ota: "jochi",
      ish: ["Jo‘chixonning beshinchi o‘g‘li; Dashti Qipchoqning sharqiy qismi unga tekkan", "Shayboniylar va Xivadagi arabshohiylar uning avlodlari"],
      b: [{ sinf: 8, bet: [5, 81] }, { sinf: 9, bet: [6, 90] }],
    },
  ],
});
}
