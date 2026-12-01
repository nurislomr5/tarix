/* Rahbarlar (sulola emas). Darslik: 10-sinf (27–28, 96, 122–123, 131, 148–149, 173, 186-betlar); 11-sinf (8, 12–13-betlar). */
{
const MANBA = "«O‘zbekiston Milliy ensiklopediyasi» (2000–2005)";

sulola({
  id: "rahbarlar",
  turi: "rahbarlar",
  nomi: "Rahbarlar: general-gubernatorlikdan mustaqillikkacha",
  yillar: [1867, 2026],
  davr: "mustamlaka",
  tavsif: "Bu sulola emas – Turkiston general-gubernatorligi, xalq respublikalari, O‘zbekiston SSR va mustaqil O‘zbekiston rahbarlari lavozimlar bo‘yicha. Faqat darslikda tilga olingan rahbarlar berilgan, shuning uchun tartib raqami lavozimdagi haqiqiy tartibni emas, shu ro‘yxatdagi o‘rnini bildiradi.",
  davlat: ["turkiston-gg", "bxsr", "xxsr", "ozssr", "ozbekiston"],
  istisno: [{ ism: "N. Korolkov", yildan: 1898, sabab: "Farg‘ona viloyati harbiy gubernatori; general-gubernator ro‘yxatiga kiritilmadi" }],
  b: [{ sinf: 10, bet: [27, 28, 96, 122, 123, 131, 148, 149, 173, 186] }, { sinf: 11, bet: [8, 12, 13] }],
  test: [{ sinf: 10, mavzu: 2 }, { sinf: 10, mavzu: 15 }, { sinf: 10, mavzu: 21 }, { sinf: 10, mavzu: 29 }],
  taxtlar: [
    { id: "gg", nomi: "Turkiston general-gubernatori" },
    { id: "bxsr", nomi: "BXSR hukumati (Xalq Nozirlar Kengashi) raisi" },
    { id: "xxsr", nomi: "XXSR hukumati (Xalq Nozirlar Kengashi) raisi" },
    { id: "hukumat", nomi: "O‘zSSR hukumati (Xalq Komissarlari Soveti) raisi" },
    { id: "prezidium", nomi: "O‘zSSR MIK / Oliy Soveti Prezidiumi raisi" },
    { id: "mk", nomi: "O‘zbekiston Kompartiyasi MK rahbari" },
    { id: "prezident", nomi: "O‘zbekiston Prezidenti" },
  ],
  bogliq: [
    { id: "mangitlar", izoh: "1920-yilda Buxoro amirligi tugatilib, BXSR tuzilgan" },
    { id: "qongirotlar", izoh: "1920-yilda Xiva xonligi tugatilib, XXSR tuzilgan" },
    { id: "minglar", izoh: "1876-yilda Qo‘qon xonligi tugatilib, Turkiston general-gubernatorligiga qo‘shilgan" },
  ],
  shaxslar: [
    {
      id: "kaufman", ism: "K. P. fon Kaufman",
      taxt: [{ t: "gg", yildan: 1867, yilgacha: 1882, joy: "Toshkent", tashqi: { yilgacha: MANBA } }],
      ish: ["Turkiston general-gubernatorligining birinchi general-gubernatori", "1868-yilda Buxoro amirligini yengib, Samarqandni egallagan; amirlik bilan shartnoma tuzgan", "1875-yilda Qo‘qon xoni Nasriddinbek bilan taslim shartnomasini imzolagan"],
      b: [{ sinf: 10, bet: [27, 28, 30] }],
    },
    {
      id: "fxojayev", ism: "Fayzulla Xo‘jayev",
      taxt: [
        { t: "bxsr", yildan: 1920, yilgacha: 1924, joy: "Buxoro" },
        { t: "hukumat", yildan: 1925, yilgacha: 1937, joy: "Samarqand, keyin Toshkent", tashqi: { yilgacha: MANBA } },
      ],
      ish: ["Yosh buxoroliklarning so‘l qanoti rahbari", "1920-yil 6-oktyabrda BXSR va uning boshchiligidagi birinchi hukumat – Xalq Nozirlar Kengashi e’lon qilingan", "O‘zSSR Xalq Komissarlari Soveti raisi; mahalliy kadrlar tayyorlashda jonbozlik ko‘rsatgan", "Poytaxtni bir kechada Samarqanddan Toshkentga ko‘chirgan"],
      b: [{ sinf: 10, bet: [95, 96, 121, 122, 131] }],
    },
    {
      id: "pyusupov", ism: "Polvonniyoz Hoji Yusupov", variant: ["Polvonniyoz Yusupov"],
      taxt: [{ t: "xxsr", yildan: 1920, yilgacha: 1921, joy: "Xiva", tashqi: { yilgacha: MANBA } }],
      ish: ["Yosh xivaliklar rahbarlaridan; 1917-yil aprelda xon uning boshchiligidagi delegatsiyani qabul qilib, manifestni imzolagan", "Xorazm Xalq Sovet Respublikasi Xalq Nozirlar Kengashining birinchi raisi"],
      b: [{ sinf: 10, bet: [72, 99] }],
    },
    {
      id: "oxunboboyev", ism: "Yo‘ldosh Oxunboboyev",
      taxt: [{ t: "prezidium", yildan: 1925, yilgacha: 1943, joy: "Toshkent", tashqi: { yilgacha: MANBA } }],
      ish: ["O‘zSSR MIK raisi, keyin Oliy Soveti Prezidiumi raisi", "Ikkinchi jahon urushi yillarida frontga yuborilgan delegatsiyaga boshchilik qilgan"],
      b: [{ sinf: 10, bet: [138, 148] }],
    },
    {
      id: "ikromov", ism: "Akmal Ikromov",
      taxt: [{ t: "mk", yildan: 1925, yilgacha: 1937, joy: "Samarqand, Toshkent", izoh: "1925-yilda Kompartiya MK mas’ul sekretarlaridan biri", tashqi: { yilgacha: MANBA } }],
      ish: ["1925-yilda Vladimir Ivanov bilan birga O‘zbekiston Kompartiyasi MK mas’ul sekretari etib saylangan", "Davlat apparatini mahalliylashtirish ishida qatnashgan"],
      b: [{ sinf: 10, bet: [123, 131] }],
    },
    {
      id: "uyusupov", ism: "Usmon Yusupov",
      taxt: [{ t: "mk", yildan: 1937, yilgacha: 1950, joy: "Toshkent", tashqi: { yildan: MANBA, yilgacha: MANBA } }],
      ish: ["Ikkinchi jahon urushi yillarida respublikaga rahbarlik qilgan", "«Mamlakat ichkarisidagi marshal» deb atalgan"],
      b: [{ sinf: 10, bet: 149 }],
    },
    {
      id: "rashidov", ism: "Sharof Rashidov", tug: 1917, vaf: 1983,
      taxt: [
        { t: "prezidium", yildan: 1950, yilgacha: 1959, joy: "Toshkent" },
        { t: "mk", yildan: 1959, yilgacha: 1983, joy: "Toshkent" },
      ],
      ish: ["1917-yil 8-noyabrda Jizzaxda tug‘ilgan; atoqli davlat arbobi va mashhur yozuvchi", "1950–1959-yillarda O‘zSSR Oliy Soveti Prezidiumi raisi", "1959-yil 15-martdan umrining oxirigacha O‘zbekiston Kompartiyasi MK birinchi kotibi"],
      b: [{ sinf: 10, bet: [173, 184] }],
    },
    {
      id: "karimov", ism: "Islom Karimov", vaf: 2016,
      taxt: [
        { t: "mk", yildan: 1989, yilgacha: 1991, joy: "Toshkent", tashqi: { yilgacha: MANBA } },
        { t: "prezident", yildan: 1991, yilgacha: 2016, joy: "Toshkent", izoh: "1991-yil 29-dekabrda umumxalq saylovida saylangan; undan oldin, 1990-yil martdan O‘zSSR Prezidenti" },
      ],
      ish: ["1989-yil 23-iyunda O‘zSSR rahbari bo‘lgan", "1990-yil martda O‘zSSR Prezidenti bo‘lgan; shu oyda yangi Konstitutsiya tayyorlash g‘oyasini ilgari surgan", "1991-yil 29-dekabrdagi saylovda 86 % ovoz bilan Prezident etib saylangan", "O‘zbekiston Respublikasining Birinchi Prezidenti; 2016-yil 2-sentabrda vafot etgan"],
      b: [{ sinf: 10, bet: 186 }, { sinf: 11, bet: [8, 12, 13] }],
    },
    {
      id: "mirziyoyev", ism: "Shavkat Mirziyoyev",
      taxt: [{ t: "prezident", yildan: 2016, hozir: true, joy: "Toshkent", izoh: "hozirgi Prezident" }],
      ish: ["Bosh vazir bo‘lgan", "2016-yil 4-dekabrdagi saylovda 88,61 % ovoz bilan Prezident etib saylangan"],
      b: [{ sinf: 11, bet: 13 }],
    },
  ],
});
}
