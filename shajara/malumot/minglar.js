/* Minglar (Qo‘qon xonligi). Darslik: 8-sinf, 32–33-§ (118–125-betlar); 9-sinf, 26-§ (142–147-betlar); 10-sinf (30, 32-betlar). */
{
const BOSW = "C. E. Bosworth, «The New Islamic Dynasties» (1996)";

sulola({
  id: "minglar",
  nomi: "Minglar",
  yillar: [1709, 1876],
  davr: "xonliklar",
  tavsif: "O‘zbeklarning ming urug‘idan chiqqan sulola. 1709-yilda Farg‘ona vodiysida mustaqil davlat tuzgan; 1805-yildan hukmdorlar xon unvonini olgan – Qo‘qon xonligi (1709–1876).",
  davlat: ["qoqon-xonligi"],
  b: [{ sinf: 8, bet: [118, 119, 120, 121, 122, 123, 124, 125] }, { sinf: 9, bet: [142, 143, 145, 146, 147] }, { sinf: 10, bet: [30, 32] }],
  test: [{ sinf: 8, mavzu: 32 }, { sinf: 8, mavzu: 33 }, { sinf: 9, mavzu: 26 }, { sinf: 10, mavzu: 1 }],
  taxtlar: [{ id: "qoqon", nomi: "Qo‘qon xonligi" }],
  bogliq: [
    { id: "ashtarxoniylar", izoh: "Abulfayzxon Shohruxbiyga «otaliq» unvonini bergan; Farg‘ona 1709-yilda Buxorodan ajralgan" },
    { id: "mangitlar", izoh: "1842-yilda Amir Nasrullo Qo‘qonni bosib olgan" },
    { id: "boburiylar", izoh: "Olimxon sulolani Bobur Mirzoga bog‘lovchi «Oltin beshik» rivoyatidan foydalangan" },
  ],
  shaxslar: [
    {
      id: "shohrux", ism: "Shohruxbiy",
      taxt: [{ t: "qoqon", yildan: 1709, yilgacha: 1721, joy: "Tepaqo‘rg‘on", tashqi: { yilgacha: BOSW } }],
      ish: ["1709-yilda ming urug‘i oqsoqollari uni Farg‘ona vodiysida hukmdor qilib ko‘targan", "Abulfayzxon unga «otaliq» unvonini bergan", "Qo‘qon shahrini obod qilishni boshlagan"],
      b: [{ sinf: 8, bet: [118, 119] }, { sinf: 9, bet: 142 }],
    },
    {
      id: "abdurahim", ism: "Abdurahimbiy", laqab: "9-sinfda Abdurahimxon", ota: "shohrux",
      taxt: [{ t: "qoqon", yildan: 1721, yilgacha: 1733, joy: "Qo‘qon", tashqi: { yildan: BOSW } }],
      ish: ["Qo‘qonni obod qilib, xonlik poytaxtiga aylantirgan", "Xo‘jand va O‘ratepani, 1733-yilda Samarqand, Jizzax, Kattaqo‘rg‘onni qo‘shib olgan", "Fitna qurboni bo‘lgan"],
      b: [{ sinf: 8, bet: 119 }, { sinf: 9, bet: 142 }],
    },
    {
      id: "abdulkarim", ism: "Abdulkarimbiy", laqab: "9-sinfda Abdukarimxon", ota: "shohrux", vaf: 1750,
      taxt: [{ t: "qoqon", yildan: 1733, yilgacha: 1750, joy: "Qo‘qon" }],
      ish: ["Akasi o‘ldirilgach, Xo‘jand hokimi sifatida taxtni egallagan", "Qo‘qon atrofini devor bilan o‘ratgan", "1740 va 1745-yillarda jung‘orlar hujumini qaytargan"],
      b: [{ sinf: 8, bet: 119 }, { sinf: 9, bet: 143 }],
    },
    {
      id: "abdurahmon", ism: "Abdurahmonbiy", ota: "abdulkarim",
      ish: ["Abdulkarimbiyning o‘g‘li; Norbo‘tabiy va Hojibekning otasi"],
      tashqi: { shaxs: BOSW },
      izoh: "Darslikda tilga olinmagan; Norbo‘tabiy «Abdulkarimbiyning nabirasi» deyilgan, shu bog‘lanish uchun qo‘shildi.",
    },
    {
      id: "erdona", ism: "Erdonabiy", laqab: "9-sinfda Erdonaxon", ota: "abdurahim",
      taxt: [{ t: "qoqon", yildan: 1751, yilgacha: 1762, joy: "Qo‘qon" }],
      ish: ["Abdulkarimbiy vafotidan keyingi taxt kurashida g‘olib chiqqan", "O‘sh va O‘zganni bo‘ysundirgan; 1758-yilda Xo‘jand va O‘ratepani egallagan", "Xitoy hujumida yengilgan", "9-sinf: minglardan birinchi bo‘lib xon unvonini olgan"],
      b: [{ sinf: 8, bet: 119 }, { sinf: 9, bet: 143 }],
    },
    {
      id: "norbota", ism: "Norbo‘tabiy", laqab: "9-sinfda Norbo‘taxon", ota: "abdurahmon",
      taxt: [{ t: "qoqon", yildan: 1763, yilgacha: 1798, joy: "Qo‘qon" }],
      ish: ["Eng uzoq muddat hukm surgan; davri nisbatan barqaror bo‘lgan", "Chustni bo‘ysundirgan, Namangan hokimi bilan sulh tuzgan", "1776-yilda Qo‘qonning o‘z pulini – fals zarb ettirgan"],
      b: [{ sinf: 8, bet: [119, 120] }, { sinf: 9, bet: 145 }],
      tashqi: { ota: BOSW },
      izoh: "Darslikda «Abdulkarimbiyning nabirasi» deyilgan.",
    },
    {
      id: "hojibek", ism: "Hojibek", ota: "abdurahmon",
      ish: ["Norbo‘tabiyning ukasi, Sheralixonning otasi"],
      b: [{ sinf: 8, bet: 124 }],
      tashqi: { ota: BOSW },
    },
    {
      id: "aminbek", ism: "Muhammad Aminbek", ota: "norbota",
      ish: ["Norbo‘tabiyning katta o‘g‘li; Marg‘ilonga hokim qilingan"],
      b: [{ sinf: 8, bet: 120 }],
    },
    {
      id: "olimxon", ism: "Olimxon", ota: "norbota", vaf: 1810,
      taxt: [{ t: "qoqon", yildan: 1798, yilgacha: 1810, joy: "Qo‘qon", izoh: "10-sinfda (1801–1810)" }],
      ish: ["Norbo‘tabiyning o‘rtancha o‘g‘li, To‘raqo‘rg‘on hokimi bo‘lgan", "1805-yilda xon nomli kumush tanga zarb ettirib, o‘zini xon deb e’lon qilgan – davlat Qo‘qon xonligi deb atala boshlagan", "«Oltin beshik» rivoyati bilan sulolani Boburga bog‘lagan; «Sohibqiron» unvonini qo‘shgan", "Muntazam qo‘shin tuzib, Toshkent, Chimkent, Sayram, Turkistonni olgan – hudud deyarli ikki marta kengaygan", "1810-yilda fitnachilar tomonidan otib o‘ldirilgan"],
      b: [{ sinf: 8, bet: [120, 121, 122] }, { sinf: 9, bet: 145 }, { sinf: 10, bet: 30 }],
    },
    {
      id: "umarxon", ism: "Umarxon", ota: "norbota", juft: ["nodira"], vaf: 1822,
      taxt: [{ t: "qoqon", yildan: 1810, yilgacha: 1822, joy: "Qo‘qon" }],
      ish: ["Fitnachilar uni akasi o‘rniga taxtga o‘tqazgan", "1817-yildan pullarda «Musulmonlar amiri» deb yozdirgan; Amir al-muslimin unvonini olgan", "1812-yilda Turkistonni egallagan; Usmonli sultoni xonlikning mustaqilligini tan olgan"],
      b: [{ sinf: 8, bet: [120, 122, 123] }],
    },
    {
      id: "rustambiy", ism: "Rustambiy", ota: "norbota",
      ish: ["Norbo‘tabiyning kenja o‘g‘li; Xo‘jibiy guruhi uni taxtga ko‘tarmoqchi bo‘lgan"],
      b: [{ sinf: 8, bet: 120 }],
    },
    {
      id: "nodira", ism: "Nodirabegim", ayol: true, juft: ["umarxon"], vaf: 1842,
      ish: ["Umarxonning xotini, Madalixonning onasi", "1842-yilda Amir Nasrullo buyrug‘i bilan qatl etilgan"],
      b: [{ sinf: 8, bet: 123 }, { sinf: 9, bet: 170 }],
    },
    {
      id: "madali", ism: "Muhammad Alixon", laqab: "Madalixon", ota: "umarxon", ona: "nodira", vaf: 1842,
      taxt: [{ t: "qoqon", yildan: 1822, yilgacha: 1841, joy: "Qo‘qon" }],
      ish: ["Umarxonning katta o‘g‘li", "Qorategin, Darvoz, Ko‘lob, O‘ratepani qo‘shib olgan", "Otasining obro‘li a’yonlarini ta’qib qilib, norozilik uyg‘otgan", "1841-yilda ukasi foydasiga taxtdan voz kechgan; 1842-yilda Amir Nasrullo qatl ettirgan"],
      b: [{ sinf: 8, bet: 123 }, { sinf: 9, bet: [145, 170] }],
    },
    {
      id: "sultonmahmud", ism: "Sulton Mahmudxon", ota: "umarxon", vaf: 1842,
      taxt: [{ t: "qoqon", yildan: 1841, yilgacha: 1842, joy: "Qo‘qon" }],
      ish: ["Madalixon uning foydasiga taxtdan voz kechgan", "1842-yilda Amir Nasrullo buyrug‘i bilan qatl etilgan"],
      b: [{ sinf: 8, bet: 123 }],
    },
    {
      id: "sherali", ism: "Sheralixon", ota: "hojibek", vaf: 1845,
      taxt: [{ t: "qoqon", yildan: 1842, yilgacha: 1845, joy: "Qo‘qon" }],
      ish: ["1842-yilgi qo‘zg‘olondan keyin qipchoqlar madadi bilan taxtga o‘tqazilgan; Musulmonqul mingboshi bo‘lgan", "Soliq siyosatiga qarshi qo‘zg‘olonlar ko‘tarilgan; 1845-yilda Murodxon uni o‘ldirtirgan"],
      b: [{ sinf: 8, bet: 124 }, { sinf: 9, bet: 146 }],
    },
    {
      id: "murod", ism: "Murodxon", ota: "olimxon",
      taxt: [{ t: "qoqon", yildan: 1845, yilgacha: 1845, joy: "Qo‘qon", izoh: "qisqa muddat" }],
      ish: ["Samarqandda yashab turgan; Isfara hokimi uni Qo‘qon taxtiga o‘tqazgan", "Musulmonqul uni taxtdan ag‘dargan"],
      b: [{ sinf: 8, bet: 124 }, { sinf: 9, bet: 146 }],
    },
    {
      id: "xudoyor", ism: "Xudoyorxon", ota: "sherali",
      taxt: [
        { t: "qoqon", yildan: 1845, yilgacha: 1858, joy: "Qo‘qon", tashqi: { yilgacha: BOSW } },
        { t: "qoqon", yildan: 1862, yilgacha: 1863, joy: "Qo‘qon", tashqi: { yildan: BOSW, yilgacha: BOSW } },
        { t: "qoqon", yildan: 1866, yilgacha: 1875, joy: "Qo‘qon", izoh: "uchinchi marta taxtda", tashqi: { yildan: BOSW } },
      ],
      ish: ["13 yoshida Namangan hokimi bo‘lgan; qipchoq Musulmonqul qizini unga berib, 1845-yilda uni xon qilgan", "Yoshligida xonlikni amalda qaynotasi Musulmonqul boshqargan", "1852-yil 9-oktabrda qipchoqlar qirg‘inini uyushtirib, Musulmonqulni qatl ettirgan", "Ichki nizolarni bartaraf eta olmay Makkaga hajga ketgan, qaytishda Afg‘onistonda vafot etgan"],
      b: [{ sinf: 8, bet: [124, 125] }, { sinf: 9, bet: [146, 147] }, { sinf: 10, bet: 30 }],
    },
    {
      id: "malla", ism: "Mallaxon", ota: "sherali",
      taxt: [{ t: "qoqon", yildan: 1858, yilgacha: 1862, joy: "Qo‘qon", tashqi: { yildan: BOSW, yilgacha: BOSW } }],
      ish: ["Xudoyorxonning ukasi; Toshkent hokimi bo‘lgan, so‘ng akasini taxtdan ag‘dargan"],
      b: [{ sinf: 9, bet: 147 }],
    },
    {
      id: "sarimsoq", ism: "Sarimsoqbek", ota: "sherali",
      ish: ["Sheralixonning o‘g‘li; qipchoqlar bilan muzokaraga yuborilgan"],
      b: [{ sinf: 9, bet: 146 }],
    },
    {
      id: "nasriddin", ism: "Nasriddinbek", ota: "xudoyor",
      taxt: [{ t: "qoqon", yildan: 1875, yilgacha: 1876, joy: "Qo‘qon" }],
      ish: ["1875-yilda otasi o‘rniga taxtga o‘tqazilgan", "1875-yil 22-sentyabrda Kaufman bilan taslim shartnomasini imzolagan; bundan norozi aholi Po‘latxon boshchiligida qo‘zg‘olon ko‘targan", "1876-yil fevralda xonlik tugatilib, o‘rnida Farg‘ona viloyati tuzilgan"],
      b: [{ sinf: 10, bet: [30, 32] }],
      tashqi: { ota: BOSW },
    },
  ],
});
}
