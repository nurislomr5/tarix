/* Shayboniylar. Darslik: 8-sinf, 1–6-§ (5–21-betlar); 9-sinf, 1–3-§ (6–17-betlar). */
{
const BOSW = "C. E. Bosworth, «The New Islamic Dynasties» (1996)";

sulola({
  id: "shayboniylar",
  nomi: "Shayboniylar",
  yillar: [1428, 1601],
  davr: "xonliklar",
  tavsif: "Jo‘jixonning beshinchi o‘g‘li Shaybon avlodlari. Abulxayrxon O‘zbek ulusiga, nabirasi Muhammad Shayboniyxon Movarounnahrdagi davlatga asos solgan; 1533-yildan poytaxt Buxoro – davlat Buxoro xonligi deb atalgan.",
  davlat: ["shayboniylar", "ozbek-ulusi", "shayboniy-qoshhokimiyat"],
  b: [{ sinf: 8, bet: [5, 6, 7, 14, 17, 18, 19, 20, 21] }, { sinf: 9, bet: [6, 8, 14, 16, 17] }],
  test: [{ sinf: 8, mavzu: 1 }, { sinf: 8, mavzu: 4 }, { sinf: 8, mavzu: 5 }, { sinf: 8, mavzu: 6 }, { sinf: 9, mavzu: 1 }, { sinf: 9, mavzu: 3 }],
  taxtlar: [
    { id: "ozbek", nomi: "O‘zbek ulusi (Dashti Qipchoq)" },
    { id: "oliy", nomi: "Movarounnahr – Buxoro xonligi" },
    { id: "samarqand", nomi: "Samarqand (qo‘shhokimiyat davri)" },
  ],
  bogliq: [
    { id: "temuriylar", izoh: "Abulxayrxon Ulug‘bekning qizi Robiya Sultonbegimga uylangan; Shayboniyxon temuriylar davlatiga barham bergan" },
    { id: "ashtarxoniylar", izoh: "Iskandarxonning qizi Zuhrabegim ashtarxoniy Jonibek Sultonga turmushga chiqqan; 1601-yilda taxt ashtarxoniylarga o‘tgan" },
    { id: "arabshohiylar", izoh: "Xiva xonlari ham Shaybon avlodi, lekin boshqa tarmoq – bir-biriga g‘anim bo‘lgan" },
  ],
  shaxslar: [
    {
      id: "davlatshayx", ism: "Davlatshayx o‘g‘lon", vaf: 1425,
      ish: ["Shaybon ulusining Shaybon naslidan bo‘lgan hukmdori", "Uning vafotidan keyin ulusda taxt uchun kurash avj olgan"],
      b: [{ sinf: 8, bet: 5 }],
    },
    {
      id: "abulxayr", ism: "Abulxayrxon", ota: "davlatshayx", tug: 1412, vaf: 1468, juft: ["robiya"],
      taxt: [{ t: "ozbek", yildan: 1428, yilgacha: 1468, joy: "Tura, 1446-yildan Sig‘noq" }],
      ish: [
        "1428-yilda Turada xon deb e’lon qilinib, «O‘zbek ulusi» davlatiga asos solgan",
        "1431-yilda davlatini Oltin O‘rdadan mustaqil deb e’lon qilgan",
        "1446-yilda Sig‘noq, Oqqo‘rg‘on, O‘zgan kabi shaharlarni olib, poytaxtni Sig‘noqqa ko‘chirgan",
        "1451-yilda Abu Said Mirzoga Samarqand taxtini egallashda yordam bergan",
      ],
      b: [{ sinf: 8, bet: [5, 6] }, { sinf: 9, bet: [6, 8] }],
    },
    {
      id: "robiya", ism: "Robiya Sultonbegim", ayol: true, juft: ["abulxayr"],
      kopruk: [{ sulola: "temuriylar", id: "robiya" }],
      ish: ["Mirzo Ulug‘bekning qizi", "1451-yildan keyin Abu Said Mirzo uni Abulxayrxonga nikohlab bergan", "Ko‘chkunchi va Suyunchxo‘ja sultonlarning onasi"],
      b: [{ sinf: 8, bet: [6, 14] }, { sinf: 9, bet: 8 }],
    },
    {
      id: "shohbudoq", ism: "Shohbudoq Sulton", ota: "abulxayr",
      ish: ["Abulxayrxonning o‘g‘li; Muhammad Shayboniy va Mahmud Sultonning otasi", "Yosh vafot etgan"],
      b: [{ sinf: 8, bet: 6 }, { sinf: 9, bet: 14 }],
    },
    {
      id: "kochkunchi", ism: "Ko‘chkunchixon", ota: "abulxayr", ona: "robiya",
      taxt: [{ t: "oliy", yildan: 1510, yilgacha: 1530, joy: "Samarqand", izoh: "1511–1512-yillarda Bobur Samarqandni egallagani uchun vaqtincha hokimiyatdan mahrum bo‘lgan" }],
      ish: ["1503-yilda Turkistonga hokim etib tayinlangan", "Shayboniyxon halok bo‘lgach, uning o‘rniga taxtga o‘tirgan", "1512-yil 28-apreldagi jangda Bobur va safaviylarni yengib, Samarqandni qaytarib olgan", "Uning davrida Buxoro xonligi Boburiylar davlatini tan olgan"],
      b: [{ sinf: 8, bet: [6, 14, 17, 42] }, { sinf: 9, bet: 17 }],
      izoh: "Shayboniyxonning amakisi.",
    },
    {
      id: "suyunchxoja", ism: "Suyunchxo‘ja Sulton", ota: "abulxayr", ona: "robiya",
      ish: ["1503-yilda Toshkentga hokim etib tayinlangan", "Navro‘z Ahmadxonning otasi"],
      b: [{ sinf: 8, bet: [6, 14, 18] }],
    },
    {
      id: "xojamahmud", ism: "Xo‘ja Mahmud Sulton", ota: "abulxayr",
      ish: ["Abulxayrxonning o‘g‘li, Jonibek Sultonning otasi"],
      b: [{ sinf: 8, bet: 14 }],
    },
    {
      id: "shayboniy", ism: "Muhammad Shayboniyxon", laqab: "taxallusi Shohbaxt", ota: "shohbudoq", tug: 1451, vaf: 1510,
      taxt: [
        { t: "ozbek", yildan: 1480, yilgacha: 1500, joy: "Dashti Qipchoq", izoh: "9-sinf: bobosi davlatini 1480-yilda qayta tiklagan" },
        { t: "oliy", yildan: 1500, yilgacha: 1510, joy: "Samarqand" },
      ],
      ish: [
        "Otasi erta vafot etgach, bobosi Abulxayrxon qaramog‘ida, amir Boyshayx otaligida o‘sgan; Buxoro madrasalarida o‘qigan, shoir",
        "1500-yilda Samarqandni egallab, Shayboniylar davlatiga asos solgan; 1501-yilda Samarqandni uzil-kesil bo‘ysundirgan",
        "1503-yilda Toshkent va Shohruxiyani, 1504-yilda Farg‘onani, 1505-yilda Urganchni egallagan",
        "To‘lg‘ama jang usulini qo‘llagan",
        "1510-yilda Marv yonida Ismoil Safaviy bilan jangda halok bo‘lgan",
      ],
      b: [{ sinf: 8, bet: [6, 7, 11, 14, 16, 17] }, { sinf: 9, bet: [14, 16, 90] }],
    },
    {
      id: "mahmudsulton", ism: "Mahmud Sulton", ota: "shohbudoq",
      ish: ["Shayboniyxonning ukasi; akasi uni Buxoro viloyatiga hokim qilgan", "Ubaydullaxonning otasi"],
      b: [{ sinf: 8, bet: [6, 14, 17] }],
    },
    {
      id: "jonibek", ism: "Jonibek Sulton", ota: "xojamahmud",
      ish: ["Shayboniyxonning harbiy yurishlarida eng faol qatnashgan amakivachchasi", "1504-yilda Axsi va Andijon unga tortiq qilingan", "Abdullaxon II ning bobosi"],
      b: [{ sinf: 8, bet: [14, 19] }],
    },
    {
      id: "abusaid", ism: "Abu Saidxon", ota: "kochkunchi",
      taxt: [{ t: "oliy", yildan: 1530, yilgacha: 1533, joy: "Samarqand" }],
      ish: ["Ko‘chkunchixondan keyin taxtga o‘tirgan; davrida markaziy hokimiyat kuchsiz bo‘lgan"],
      b: [{ sinf: 8, bet: 17 }, { sinf: 9, bet: 17 }],
    },
    {
      id: "ubaydulla", ism: "Ubaydullaxon", ota: "mahmudsulton", vaf: 1540,
      taxt: [{ t: "oliy", yildan: 1533, yilgacha: 1540, joy: "Buxoro", izoh: "9-sinf jadvalida 1533–1539" }],
      ish: [
        "1533-yilda poytaxtni Samarqanddan Buxoroga ko‘chirgan – davlat Buxoro xonligi deb atala boshlagan",
        "Safaviylar hujumlarini qaytarib, Hirotni ikki marta qaytarib olgan",
        "Do‘sti Mir Arab sharafiga 1533–1536-yillarda Buxoroda Mir Arab madrasasini qurdirgan",
        "1537–1538-yillarda Xorazmni bo‘ysundirib, o‘g‘li Abdulazizni noib qilgan",
      ],
      b: [{ sinf: 8, bet: [17, 18, 81] }, { sinf: 9, bet: [17, 90] }],
      tashqi: { vaf: BOSW },
    },
    {
      id: "abdullaxon1", ism: "Abdullaxon I", ota: "kochkunchi",
      taxt: [{ t: "samarqand", yildan: 1540, yilgacha: 1540, joy: "Samarqand", izoh: "qisqa muddat", tashqi: { yildan: BOSW, yilgacha: BOSW } }],
      ish: ["Ubaydullaxondan keyin qisqa muddat hukm surgan; undan so‘ng qo‘shhokimiyat boshlangan"],
      b: [{ sinf: 8, bet: 18 }, { sinf: 9, bet: 17 }],
    },
    {
      id: "abdulaziz", ism: "Abdulazizxon", ota: "ubaydulla",
      taxt: [{ t: "oliy", yildan: 1540, yilgacha: 1550, joy: "Buxoro", tashqi: { yilgacha: BOSW } }],
      ish: ["Otasi davrida Xorazmda noib bo‘lgan, 1538-yilda u yerdan quvilgan", "Qo‘shhokimiyat davrida Buxoroda hukmronlik qilgan"],
      b: [{ sinf: 8, bet: [18, 81, 82] }, { sinf: 9, bet: [17, 90] }],
    },
    {
      id: "abdullatif", ism: "Abdullatifxon", ota: "kochkunchi", vaf: 1548,
      taxt: [{ t: "samarqand", yildan: 1540, yilgacha: 1548, joy: "Samarqand" }],
      ish: ["Qo‘shhokimiyat davrida Samarqandda hukmronlik qilgan", "Amakivachchasi Navro‘z Ahmadxon bilan ittifoq tuzgan"],
      b: [{ sinf: 8, bet: 18 }, { sinf: 9, bet: 17 }],
    },
    {
      id: "navroz", ism: "Navro‘z Ahmadxon", laqab: "Baroqxon", ota: "suyunchxoja", vaf: 1556,
      taxt: [{ t: "samarqand", yildan: 1548, yilgacha: 1556, joy: "Toshkent, keyin Samarqand" }],
      ish: ["Toshkent va Turkiston hukmdori", "1540-yilda Abdullatifxon bilan birga Buxoroni egallagan", "1548-yilda Samarqand taxtini egallab, o‘z nomidan tanga zarb ettirgan", "Abdullaxon bilan bir necha bor urushib, sulh tuzgan"],
      b: [{ sinf: 8, bet: [18, 19] }],
    },
    {
      id: "pirmuhammad1", ism: "Pirmuhammadxon I", variant: ["Pir Muhammadxon I"], ota: "jonibek",
      taxt: [{ t: "oliy", yildan: 1556, yilgacha: 1561, joy: "Buxoro", izoh: "Abdullaxon II uni taxtga o‘tqazgan", tashqi: { yildan: BOSW, yilgacha: BOSW } }],
      ish: ["Balx va Badaxshon hukmdori; jiyani Abdullaxonga Navro‘z Ahmadxonga qarshi yordam bergan", "Abdullaxon II uni rasmiy oliy hukmdor qilib ko‘targan"],
      b: [{ sinf: 8, bet: [18, 20] }],
      izoh: "Darslikda Abdullaxon II ning amakisi deyilgan.",
    },
    {
      id: "iskandar", ism: "Iskandarxon", ota: "jonibek", vaf: 1583,
      taxt: [{ t: "oliy", yildan: 1561, yilgacha: 1583, joy: "Buxoro", izoh: "amalda o‘g‘li Abdullaxon boshqargan", tashqi: { yildan: BOSW } }],
      ish: ["Karmana va Miyonqol hukmdori", "Jo‘ybor shayxi Muhammad Islom bu xonadonga ixlosmand bo‘lgan", "Ashtarxoniy Yormuhammadxon xonadonini Buxoroda izzat bilan kutib olib, qizini ularga turmushga bergan"],
      b: [{ sinf: 8, bet: [18, 19, 20, 22] }, { sinf: 9, bet: 49 }],
    },
    {
      id: "sulaymon", ism: "Sulaymon Sulton", ota: "jonibek",
      ish: ["Jonibek Sultonning o‘g‘li, Pirmuhammadxon II ning otasi"],
      tashqi: { shaxs: BOSW },
      izoh: "Darslikda tilga olinmagan; Pirmuhammadxon II ni bog‘lab turgani uchun qo‘shildi.",
    },
    {
      id: "abdullaxon2", ism: "Abdullaxon II", ota: "iskandar", tug: 1534, vaf: 1598,
      taxt: [{ t: "oliy", yildan: 1583, yilgacha: 1598, joy: "Buxoro", izoh: "amalda 1556-yildan (9-sinf: 1557-yilda Buxoroni olgan), rasman 1583-yildan" }],
      ish: [
        "1556-yilda Jo‘ybor shayxi Muhammad Islom ko‘magida Buxoro taxtini egallab, poytaxt maqomini tiklagan",
        "Avval amakisi Pirmuhammad I ni, so‘ng otasi Iskandarxonni taxtga o‘tqazib, 1583-yilda o‘zi rasman xon bo‘lgan",
        "Samarqand, Toshkent, Farg‘ona, Balx, Badaxshon, Xorazm va Xurosonning sharqini birlashtirgan",
        "Amir Temurdan keyin eng yirik markazlashgan davlatni tuzgan; Rossiyada «Velikaya Buxariya» deyilgan",
        "Akbarshoh bilan yozishmalar olib borgan (1586)",
      ],
      b: [{ sinf: 8, bet: [18, 19, 20, 21, 42, 43] }, { sinf: 9, bet: [17, 44] }],
    },
    {
      id: "zuhra", ism: "Zuhrabegim", laqab: "9-sinfda Zuhrabonu", ayol: true, ota: "iskandar",
      kopruk: [{ sulola: "ashtarxoniylar", id: "zuhra" }],
      ish: ["Iskandarxonning qizi, Abdullaxon II ning singlisi", "Ashtarxoniy Jonibek Sultonga turmushga chiqqan; Din Muhammad, Boqi Muhammad, Vali Muhammadning onasi"],
      b: [{ sinf: 8, bet: 22 }, { sinf: 9, bet: 49 }],
    },
    {
      id: "abdulmomin", ism: "Abdulmo‘minxon", ota: "abdullaxon2", vaf: 1598,
      taxt: [{ t: "oliy", yildan: 1598, yilgacha: 1598, joy: "Buxoro", izoh: "olti oy" }],
      ish: ["Valiahd sifatida Balxni boshqargan; otasi bilan taxt masalasida kelisha olmagan", "1598-yilda taxtga o‘tirib, o‘sha yili fitnachilar tomonidan o‘ldirilgan"],
      b: [{ sinf: 8, bet: [20, 21] }, { sinf: 9, bet: 17 }],
    },
    {
      id: "pirmuhammad2", ism: "Pirmuhammadxon II", variant: ["Pir Muhammadxon II"], ota: "sulaymon", vaf: 1601,
      taxt: [{ t: "oliy", yildan: 1598, yilgacha: 1601, joy: "Buxoro" }],
      ish: ["Balx hokimi; Abdulmo‘min o‘ldirilgach taxtga o‘tqazilgan", "1601-yilda Samarqand hokimi Boqi Muhammad bilan jangda yengilib, o‘ldirilgan – shayboniylarning so‘nggi hukmdori"],
      b: [{ sinf: 8, bet: 21 }, { sinf: 9, bet: [17, 48] }],
      tashqi: { ota: BOSW },
      izoh: "8-sinfda «Abdullaxon II ning amakivachchasi», 9-sinfda «Abdulmo‘minning amakisi» deyilgan.",
    },
  ],
});
}
