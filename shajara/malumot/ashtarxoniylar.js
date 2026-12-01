/* Ashtarxoniylar (joniylar). Darslik: 8-sinf, 7–8-§, 14-§ (21–27, 50–51-betlar); 9-sinf, 10–11-§ (48–54-betlar). */
{
const BOSW = "C. E. Bosworth, «The New Islamic Dynasties» (1996)";

sulola({
  id: "ashtarxoniylar",
  nomi: "Ashtarxoniylar",
  yillar: [1601, 1756],
  davr: "xonliklar",
  tavsif: "Ashtarxon (Hoji Tarxon) xonligidan Buxoroga kelgan chingiziy xonadon. Ona tomondan shayboniylarga bog‘langan; 1601–1756-yillarda Buxoro xonligini boshqargan.",
  davlat: ["ashtarxoniylar", "balx-mulki"],
  istisno: [{ ism: "Mahmudbiy", yildan: 1706, sabab: "qatag‘on qabilasi boshlig‘i, ashtarxoniy emas" }],
  b: [{ sinf: 8, bet: [21, 22, 23, 24, 25, 26, 27, 50, 51] }, { sinf: 9, bet: [48, 49, 51, 52, 54] }],
  test: [{ sinf: 8, mavzu: 7 }, { sinf: 8, mavzu: 8 }, { sinf: 8, mavzu: 14 }, { sinf: 9, mavzu: 10 }, { sinf: 9, mavzu: 11 }],
  taxtlar: [
    { id: "buxoro", nomi: "Buxoro xonligi" },
    { id: "balx", nomi: "Balx mulki" },
  ],
  bogliq: [
    { id: "shayboniylar", izoh: "Jonibek Sulton shayboniy Iskandarxonning qizi Zuhrabegimga uylangan" },
    { id: "mangitlar", izoh: "mang‘it Muhammad Rahimbiy 1747-yilda Abulfayzxonni o‘ldirtirib, hokimiyatni egallagan" },
    { id: "boburiylar", izoh: "Nodir Muhammad Shoh Jahondan yordam so‘ragan; Imomqulixon Jahongir podshoh bilan elchi almashgan" },
  ],
  shaxslar: [
    {
      id: "yormuhammad", ism: "Yormuhammadxon",
      ish: ["Ashtarxon xonligi xonadonidan; shayboniylarga amakivachcha", "1556-yilda Rossiya Ashtarxonni bosib olgach, Buxoroga kelib boshpana topgan", "Iskandarxon bilan yaqin munosabatda bo‘lgan"],
      b: [{ sinf: 8, bet: 22 }, { sinf: 9, bet: 49 }],
    },
    {
      id: "jonibek", ism: "Jonibek Sulton", laqab: "9-sinfda Joni Muhammad", ota: "yormuhammad", juft: ["zuhra"],
      ish: ["Yormuhammadxonning to‘ng‘ich o‘g‘li", "Iskandarxonning qizi Zuhrabegimga uylangan", "Shayboniylardan voris qolmagach, unga taxt taklif qilingan; o‘g‘li Din Muhammad foydasiga voz kechgan"],
      b: [{ sinf: 8, bet: 22 }, { sinf: 9, bet: 49 }],
    },
    {
      id: "zuhra", ism: "Zuhrabegim", laqab: "9-sinfda Zuhrabonu", ayol: true, juft: ["jonibek"],
      kopruk: [{ sulola: "shayboniylar", id: "zuhra" }],
      ish: ["Shayboniy Iskandarxonning qizi", "Din Muhammad, Boqi Muhammad va Vali Muhammadning onasi"],
      b: [{ sinf: 8, bet: 22 }, { sinf: 9, bet: 49 }],
    },
    {
      id: "dinmuhammad", ism: "Din Muhammad", ota: "jonibek", ona: "zuhra", vaf: 1598,
      ish: ["Otasi taxtdan uning foydasiga voz kechgan", "Xurosonda Shoh Abbos qo‘shini bilan jangda halok bo‘lgan"],
      b: [{ sinf: 8, bet: 22 }, { sinf: 9, bet: 49 }],
      tashqi: { vaf: BOSW },
    },
    {
      id: "boqi", ism: "Boqi Muhammad", ota: "jonibek", ona: "zuhra", vaf: 1605,
      taxt: [{ t: "buxoro", yildan: 1601, yilgacha: 1605, joy: "Buxoro" }],
      ish: ["Samarqand hokimi; 1601-yilda Pirmuhammadxon II ni yengib, Buxoro taxtiga o‘tirgan – ashtarxoniylar sulolasi boshlangan", "1602-yilda safaviylarni yengib, Balxni bo‘ysundirgan; 1603-yilda ularning Balxga hujumini qaytargan", "Xorazm, Balx, Marv va Badaxshonni qayta bo‘ysundirgan"],
      b: [{ sinf: 8, bet: [21, 22] }, { sinf: 9, bet: 49 }],
    },
    {
      id: "vali", ism: "Vali Muhammad", ota: "jonibek", ona: "zuhra",
      taxt: [
        { t: "balx", yildan: 1602, yilgacha: 1605, joy: "Balx", izoh: "akasi uni Balxga hokim qilgan" },
        { t: "buxoro", yildan: 1605, yilgacha: 1611, joy: "Buxoro" },
      ],
      ish: ["Akasi Boqi Muhammad vafotidan keyin taxtga o‘tirgan", "Shoh Abbos bilan murosaga borgani uchun amirlar norozi bo‘lib, 1611-yilda uni ag‘darishgan"],
      b: [{ sinf: 8, bet: [22, 23] }, { sinf: 9, bet: [49, 51] }],
    },
    {
      id: "imomquli", ism: "Imomqulixon", ota: "dinmuhammad",
      taxt: [{ t: "buxoro", yildan: 1611, yilgacha: 1642, joy: "Buxoro" }],
      ish: ["Samarqand hokimi bo‘lgan; 1611-yilda zodagonlar uni taxtga o‘tqazgan", "1613-yilda Toshkentni qozoqlardan ozod qilgan", "Markaziy hokimiyatni nisbatan mustahkamlagan; yirik arbobi – Yalangto‘sh", "Hindiston podshohi Jahongir huzuriga elchilar yuborgan"],
      b: [{ sinf: 8, bet: 23 }, { sinf: 9, bet: [51, 54] }],
      tashqi: { ota: BOSW },
      izoh: "8-sinfda «Boqi Muhammadxonning o‘g‘li» deyilgan; manbalarda u Din Muhammadning o‘g‘li. 9-sinfda otasi ko‘rsatilmagan.",
    },
    {
      id: "nodir", ism: "Nodir Muhammad", variant: ["Nadr Muhammad"], laqab: "9-sinfda Nadr Muhammad", ota: "dinmuhammad", vaf: 1651,
      taxt: [
        { t: "buxoro", yildan: 1642, yilgacha: 1645, joy: "Buxoro" },
        { t: "balx", yildan: 1645, yilgacha: 1651, joy: "Balx" },
      ],
      ish: ["Imomqulixonning ukasi; viloyatlarni o‘g‘il va qarindoshlariga bo‘lib bergani tarqoqlikni kuchaytirgan", "1645-yilda amirlar o‘g‘li Abdulazizni xon deb e’lon qilib, uni Balxga hokim qilishgan", "Taxtni qaytarish uchun Shoh Jahondan yordam so‘ragan, so‘ng hind qo‘shinidan yengilgan", "Makkaga hajga ketayotib yo‘lda vafot etgan"],
      b: [{ sinf: 8, bet: 23 }, { sinf: 9, bet: 51 }],
      tashqi: { ota: BOSW, vaf: BOSW },
    },
    {
      id: "abdulaziz", ism: "Abdulazizxon", ota: "nodir",
      taxt: [{ t: "buxoro", yildan: 1645, yilgacha: 1681, joy: "Buxoro" }],
      ish: ["Qozoqlarga qarshi yurish paytida amirlar uni xon deb e’lon qilgan", "Balxni hind qo‘shinidan ikki yilda qaytarib olgan", "1655-yilda Abulg‘oziyxon Buxoro atrofini talagan", "1681-yilda keksayib, taxtdan voz kechgan"],
      b: [{ sinf: 8, bet: [23, 24] }, { sinf: 9, bet: [51, 52] }],
    },
    {
      id: "subhonquli", ism: "Subhonqulixon", ota: "nodir", vaf: 1702,
      taxt: [
        { t: "balx", yildan: 1651, yilgacha: 1681, joy: "Balx", tashqi: { yilgacha: BOSW } },
        { t: "buxoro", yildan: 1681, yilgacha: 1702, joy: "Buxoro" },
      ],
      ish: ["1651-yilda akasi topshirig‘i bilan Balxni olib, uning hokimi bo‘lgan", "Mahmudbiy otaliq yordamida Anushaxon qo‘shinini Samarqanddan quvgan; 1688-yilda Xivani Buxoroga tobe qilgan", "Tibbiyotga oid asar yozgan"],
      b: [{ sinf: 8, bet: [23, 24, 25, 50] }, { sinf: 9, bet: 52 }],
    },
    {
      id: "ubaydulla2", ism: "Ubaydullaxon II", ota: "subhonquli", vaf: 1711,
      taxt: [{ t: "buxoro", yildan: 1702, yilgacha: 1711, joy: "Buxoro" }],
      ish: ["Siyosiy tarqoqlikni tugatishga uringan so‘nggi ashtarxoniy", "1708-yilda pul islohoti o‘tkazgan – tanga qadri 4 marta tushgan", "1709-yilda Farg‘ona ajralib chiqqan", "1711-yilda fitnachilar tomonidan o‘ldirilgan"],
      b: [{ sinf: 8, bet: [25, 26, 27] }, { sinf: 9, bet: 52 }],
    },
    {
      id: "abulfayz", ism: "Abulfayzxon", ota: "subhonquli", vaf: 1747,
      taxt: [{ t: "buxoro", yildan: 1711, yilgacha: 1747, joy: "Buxoro" }],
      ish: ["Akasiga qarshi fitna ishtirokchisi; uning o‘rniga taxtga o‘tqazilgan", "Amirlar qo‘lida qo‘g‘irchoq bo‘lib qolgan", "1740-yilda Nodirshohga taslim bo‘lib, Eronga qaramlikni tan olgan", "1747-yilda Muhammad Rahimbiy buyrug‘i bilan o‘ldirilgan"],
      b: [{ sinf: 8, bet: [26, 27, 50, 51] }, { sinf: 9, bet: 52 }],
      izoh: "Darslikda Ubaydullaxon II ning ukasi deyilgan.",
    },
    {
      id: "abdulmomin", ism: "Abdulmo‘min", ota: "abulfayz",
      taxt: [{ t: "buxoro", yildan: 1747, yilgacha: 1751, joy: "Buxoro", izoh: "nomigagina xon", tashqi: { yilgacha: BOSW } }],
      ish: ["Muhammad Rahimbiy uni taxtga o‘tqazib, o‘ziga kuyov qilib olgan", "Ko‘p o‘tmay mang‘itlar soxta xonlarni qatl ettirgan"],
      b: [{ sinf: 8, bet: 51 }],
    },
  ],
});
}
