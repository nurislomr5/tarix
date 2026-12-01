/* Temuriylar. Darslik: 7-sinf, 30–38-§ (109–146-betlar); 8-sinf, 2–3-§ (8–13-betlar). */
{
const MUIZZ = "«Muizz ul-ansob» (temuriylar nasabnomasi, XV asr)";
const BOSW = "C. E. Bosworth, «The New Islamic Dynasties» (1996)";
const BOBURNOMA = "Bobur, «Boburnoma»";

sulola({
  id: "temuriylar",
  nomi: "Temuriylar",
  yillar: [1370, 1507],
  davr: "temuriy",
  tavsif: "Amir Temur asos solgan sulola. 1405-yildan keyin saltanat Movarounnahr (Samarqand) va Xuroson (Hirot) qismlariga bo‘linib boshqarilgan.",
  b: [{ sinf: 7, bet: [109, 110, 111, 115, 117, 131, 132, 133, 134, 135, 136, 137, 138, 139, 146] }, { sinf: 8, bet: [8, 9, 10, 11] }],
  test: [{ sinf: 7, mavzu: 31 }, { sinf: 7, mavzu: 35 }, { sinf: 7, mavzu: 36 }, { sinf: 7, mavzu: 37 }, { sinf: 8, mavzu: 2 }, { sinf: 8, mavzu: 3 }],
  taxtlar: [
    { id: "samarqand", nomi: "Movarounnahr (Samarqand)" },
    { id: "hirot", nomi: "Xuroson (Hirot)" },
    { id: "fargona", nomi: "Farg‘ona (Andijon)" },
  ],
  bogliq: [
    { id: "chigatoy-ulusi", izoh: "Temur Chig‘atoy ulusi parchalangan davrda maydonga chiqqan" },
    { id: "shayboniylar", izoh: "1500–1507-yillarda Shayboniyxon temuriylar saltanatiga barham bergan" },
    { id: "boburiylar", izoh: "Bobur Mirzo Hindistonda yangi sulolaga asos solgan" },
  ],
  shaxslar: [
    { id: "barqul", ism: "Amir Barqul", ish: ["Amir Temurning bobosi"], b: [{ sinf: 7, bet: 109 }] },
    {
      id: "taragay", ism: "Amir Tarag‘ay", ota: "barqul", vaf: 1360,
      ish: ["Barlos urug‘ining oqsoqollaridan; ajdodlari Kesh va Nasafda hokimlik qilgan", "O‘g‘liga yoshligidan aslzodalarga yarasha ta’lim bergan"],
      b: [{ sinf: 7, bet: 109 }], tashqi: { vaf: MUIZZ },
    },
    {
      id: "hojibarlos", ism: "Amir Hoji Barlos", ota: "barqul",
      ish: ["Amir Temurning amakisi, Kesh viloyatining hukmdori", "1360–1361-yillarda Tug‘luq Temur bostirib kirganda Xurosonga qochgan"],
      b: [{ sinf: 7, bet: 111 }],
    },
    { id: "takina", ism: "Takina xotun", ayol: true, ish: ["Amir Temurning onasi; Kesh yurtining obro‘li bekalaridan"], b: [{ sinf: 7, bet: 109 }] },
    {
      id: "temur", ism: "Amir Temur", laqab: "Sohibqiron", ota: "taragay", ona: "takina", tug: 1336, vaf: 1405,
      juft: ["uljoy", "saroymulk"],
      taxt: [{ t: "samarqand", yildan: 1370, yilgacha: 1405, joy: "Samarqand" }],
      ish: [
        "1336-yil 9-aprelda Kesh viloyatidagi Xoja Ilg‘or qishlog‘ida tug‘ilgan",
        "1360–1361-yillarda Tug‘luq Temur yorlig‘i bilan Kesh dorug‘asi bo‘lgan",
        "1370-yil aprelida Balxni olib, Amir Husaynni yenggan; shu yili Samarqandda qurultoy chaqirgan",
        "Xorazmga besh marta yurish qilib, 1388-yilda uni bo‘ysundirgan",
        "1395-yilda To‘xtamishni, 1402-yilda Anqara jangida Boyazid Yildirimni yenggan",
        "Saltanatni to‘rt ulusga bo‘lib, o‘g‘il va nabiralariga suyurg‘ol qilib bergan",
        "1405-yil 18-fevralda Xitoyga yurish paytida O‘trorda vafot etgan",
      ],
      b: [{ sinf: 7, bet: [109, 110, 111, 115, 117, 119, 120, 121, 131] }],
    },
    {
      id: "uljoy", ism: "Uljoy Turkon og‘o", ayol: true, kopruk: [{ sulola: "chigatoy-ulusi", id: "uljoy" }],
      ish: ["Chig‘atoy xonlaridan Qazog‘onning nabirasi, Amir Husaynning singlisi", "Temur unga uylangach, Temur bilan Amir Husayn o‘rtasida ittifoq tuzilgan"],
      b: [{ sinf: 7, bet: 110 }],
    },
    {
      id: "saroymulk", ism: "Saroymulkxonim", ayol: true, juft: ["temur"],
      ish: ["Amir Temurning bosh xotini; chingiziy xonadondan", "1404-yilda Samarqandda madrasa qurdirgan"],
      b: [{ sinf: 7, bet: 146 }], tashqi: { juft: MUIZZ },
    },
    {
      id: "jahongir", ism: "Jahongir Mirzo", ota: "temur", tug: 1356, vaf: 1376,
      ish: ["Amir Temurning to‘ng‘ich o‘g‘li; yosh vafot etgan", "Valiahd Pirmuhammadning otasi"],
      tashqi: { shaxs: MUIZZ, tug: MUIZZ, vaf: MUIZZ },
      izoh: "Darslikda tilga olinmagan; Pirmuhammadni bog‘lab turgani uchun qo‘shildi.",
    },
    {
      id: "umarshayx1", ism: "Umarshayx Mirzo", ota: "temur", tug: 1356, vaf: 1394,
      ish: ["Amir Temurning ikkinchi o‘g‘li", "Fors (markazi Sheroz) unga suyurg‘ol qilib berilgan", "Sulton Husayn Boyqaroning bobokaloni"],
      b: [{ sinf: 7, bet: 117 }, { sinf: 8, bet: 9 }], tashqi: { tug: MUIZZ, vaf: MUIZZ },
    },
    {
      id: "mironshoh", ism: "Mironshoh Mirzo", ota: "temur", tug: 1366, vaf: 1408,
      ish: ["Amir Temurning uchinchi o‘g‘li", "G‘arbiy Eron, Ozarbayjon, Iroq va Armaniston (markazi Tabriz) unga suyurg‘ol qilib berilgan", "1408-yil 22-aprelda Qora Yusuf bilan jangda halok bo‘lgan"],
      b: [{ sinf: 7, bet: [117, 132] }, { sinf: 8, bet: 9 }], tashqi: { tug: MUIZZ },
    },
    {
      id: "shohrux", ism: "Shohrux Mirzo", ota: "temur", tug: 1377, vaf: 1447,
      taxt: [{ t: "hirot", yildan: 1409, yilgacha: 1447, joy: "Hirot", izoh: "1409-yildan saltanatning oliy hukmdori; Xuroson unga Temur davrida suyurg‘ol qilib berilgan" }],
      ish: ["Amir Temurning to‘rtinchi (kenja) o‘g‘li", "Taxt uchun kurashda g‘olib chiqqan; 1409-yilda Samarqandga yurib, Ulug‘bekni Movarounnahrga hokim qilgan", "1413-yilda Xorazmni Oltin O‘rdadan qaytarib olgan", "1447-yil 12-martda Ray viloyatida voris belgilamay vafot etgan"],
      b: [{ sinf: 7, bet: [117, 132, 133, 134, 135] }, { sinf: 8, bet: [8, 9] }], tashqi: { tug: MUIZZ },
    },
    {
      id: "pirmuhammad", ism: "Pirmuhammad Mirzo", ota: "jahongir", vaf: 1407,
      ish: ["Amir Temur vafoti oldidan uni taxt vorisi etib tayinlagan", "Afg‘oniston va Shimoliy Hindiston (Kobul, Qandahor) hukmdori", "1407-yil 22-fevralda vaziri Pir Ali Toz boshliq fitnachilar qo‘lida halok bo‘lgan"],
      b: [{ sinf: 7, bet: [117, 131, 132] }], tashqi: { ota: MUIZZ },
      izoh: "Darslikda «Temurning nabirasi» deyilgan.",
    },
    {
      id: "xalil", ism: "Xalil Sulton Mirzo", ota: "mironshoh", tug: 1384, vaf: 1411,
      taxt: [{ t: "samarqand", yildan: 1405, yilgacha: 1409, joy: "Samarqand" }],
      ish: ["1405-yil 18-martda o‘zboshimchalik bilan Samarqandni egallab, o‘zini oliy hukmdor deb e’lon qilgan", "Bobosidan qolgan xazinalar bilan a’yonlarning bir qismini o‘z tarafiga og‘dirgan", "1409-yilda amir Xudoydot qo‘shinidan yengilib, asirga olingan"],
      b: [{ sinf: 7, bet: [131, 132] }], tashqi: { tug: MUIZZ, vaf: MUIZZ },
    },
    {
      id: "ulugbek", ism: "Mirzo Ulug‘bek", ota: "shohrux", tug: 1394, vaf: 1449,
      taxt: [{ t: "samarqand", yildan: 1409, yilgacha: 1449, joy: "Samarqand", izoh: "1409-yildan Movarounnahr hokimi, 1447-yildan oliy hukmdor" }],
      ish: ["1409-yilda 15 yoshida Movarounnahr va Turkistonga hokim etib tayinlangan", "1412-yildan Movarounnahrni to‘liq boshqargan; 1414-yilda Farg‘ona va Koshg‘arni egallagan", "1425-yilda Mo‘g‘ulistonga yurish qilgan", "1417 (Buxoro), 1420 (Samarqand), 1433 (G‘ijduvon) – madrasalar qurdirgan", "Rasadxona qurdirgan, «Ziji jadidi Ko‘ragoniy» asarini yaratgan", "1449-yilda o‘g‘li Abdullatif uyushtirgan qatl natijasida halok bo‘lgan"],
      b: [{ sinf: 7, bet: [133, 134, 135, 136, 146, 149] }, { sinf: 8, bet: 8 }],
    },
    {
      id: "robiya", ism: "Robiya Sultonbegim", ayol: true, ota: "ulugbek",
      kopruk: [{ sulola: "shayboniylar", id: "robiya" }],
      ish: ["Mirzo Ulug‘bekning qizi", "1451-yildan keyin Abu Said Mirzo uni Abulxayrxonga nikohlab bergan – shayboniylarning ona tomondan temuriylarga bog‘lanishi"],
      b: [{ sinf: 8, bet: [6, 14] }, { sinf: 9, bet: 8 }],
    },
    {
      id: "boysungur1", ism: "Boysung‘ur Mirzo", ota: "shohrux", tug: 1397, vaf: 1433,
      ish: ["Ulug‘bekning ukasi", "Hirotdagi kutubxonasida qirqta xattot va naqqoshlar ishlagan"],
      b: [{ sinf: 7, bet: [135, 154] }], tashqi: { tug: MUIZZ, vaf: MUIZZ },
    },
    {
      id: "ibrohimsulton", ism: "Ibrohim Sulton", ota: "shohrux", tug: 1394, vaf: 1435,
      ish: ["Shohruxning o‘g‘li, Mirzo Abdulloning otasi"],
      tashqi: { shaxs: MUIZZ, tug: MUIZZ, vaf: MUIZZ },
      izoh: "Darslikda tilga olinmagan; Mirzo Abdulloni bog‘lab turgani uchun qo‘shildi.",
    },
    {
      id: "abdullatif", ism: "Abdullatif Mirzo", ota: "ulugbek", vaf: 1450,
      taxt: [
        { t: "hirot", yildan: 1448, yilgacha: 1448, joy: "Hirot", izoh: "faqat 15 kun" },
        { t: "samarqand", yildan: 1449, yilgacha: 1450, joy: "Samarqand" },
      ],
      ish: ["Ulug‘bekning katta o‘g‘li", "1447-yilda Alouddavladan yengilib asir tushgan, sulh bilan ozod qilingan", "1449-yilda Damashq qishlog‘i yonidagi jangda otasini yengib, uning o‘ldirilishini uyushtirgan", "Inisi Abdulazizni ham o‘ldirtirgan; xalq uni «padarkush» deb atagan", "Olti yarim oydan keyin fitna natijasida o‘ldirilgan"],
      b: [{ sinf: 7, bet: [135, 136, 137] }],
    },
    {
      id: "abdulaziz", ism: "Abdulaziz Mirzo", ota: "ulugbek", vaf: 1449,
      ish: ["Ulug‘bekning kichik o‘g‘li; Samarqandda vaqtincha noib bo‘lgan", "Akasi Abdullatif tomonidan o‘ldirilgan"],
      b: [{ sinf: 7, bet: [135, 136, 137] }],
    },
    {
      id: "alouddavla", ism: "Alouddavla Mirzo", ota: "boysungur1",
      taxt: [{ t: "hirot", yildan: 1447, yilgacha: 1448, joy: "Hirot" }],
      ish: ["Shohrux vafotidan keyin Hirot taxtini egallagan", "1448-yilda Tarnob yonida Ulug‘bek va Abdullatif qo‘shinidan yengilgan"],
      b: [{ sinf: 7, bet: 135 }],
    },
    {
      id: "abulqosim", ism: "Abulqosim Bobur", ota: "boysungur1", vaf: 1457,
      taxt: [{ t: "hirot", yildan: 1452, yilgacha: 1457, joy: "Hirot", tashqi: { yildan: BOSW } }],
      ish: ["Xuroson hukmdori; uning davrida Xuroson o‘n bir bo‘lakka bo‘linib ketgan", "1454-yilda Samarqandni qamal qilgan; Xoja Ahror raqiblarni yarashtirgan", "Yoshligida Alisher Navoiy uning xizmatida bo‘lgan"],
      b: [{ sinf: 7, bet: [135, 138, 139] }, { sinf: 8, bet: 8 }],
      tashqi: { ota: MUIZZ },
      izoh: "Darslikda «Shohruxning nabirasi» deyilgan. Vafot yili: 7-sinfda 1457, 8-sinfda 1458.",
    },
    {
      id: "sultonmuhammad1", ism: "Sulton Muhammad", ota: "boysungur1", vaf: 1452,
      ish: ["1447-yilda bobosi Shohruxga qarshi isyon ko‘targan"],
      b: [{ sinf: 7, bet: 135 }], tashqi: { ota: MUIZZ, vaf: MUIZZ },
      izoh: "Darslikda «Shohruxning nevarasi» deyilgan.",
    },
    {
      id: "mirzoabdullo", ism: "Mirzo Abdullo", ota: "ibrohimsulton", vaf: 1451,
      taxt: [{ t: "samarqand", yildan: 1450, yilgacha: 1451, joy: "Samarqand" }],
      ish: ["Abdullatif o‘ldirilgach, muxolifatchilar uni Samarqandda hukmdor qilib ko‘targan", "1451-yilda Bulung‘ur bo‘yidagi jangda Abu Said va Abulxayrxondan yengilib, halok bo‘lgan"],
      b: [{ sinf: 7, bet: [137, 138] }], tashqi: { ota: MUIZZ },
      izoh: "Darslikda «Shohruxning nabirasi» deyilgan.",
    },
    {
      id: "sultonmuhammad2", ism: "Sulton Muhammad Mirzo", ota: "mironshoh",
      ish: ["Mironshohning o‘g‘li, Abu Saidning otasi"],
      tashqi: { shaxs: MUIZZ },
      izoh: "Darslikda tilga olinmagan; Abu Saidni bog‘lab turgani uchun qo‘shildi.",
    },
    {
      id: "abusaid", ism: "Sulton Abu Said Mirzo", ota: "sultonmuhammad2", tug: 1424, vaf: 1469,
      taxt: [
        { t: "samarqand", yildan: 1451, yilgacha: 1469, joy: "Samarqand" },
        { t: "hirot", yildan: 1457, yilgacha: 1469, joy: "Hirot", izoh: "8-sinfda 1458-yil" },
      ],
      ish: ["Avval Buxoroda hukmdor qilib ko‘tarilgan", "1451-yilda Abulxayrxon yordamida Samarqandni egallagan", "Abulqosim Bobur vafotidan keyin Hirotni olib, saltanatning ikki qismini qayta birlashtirgan", "1469-yilda turkmanlar (oqqo‘yunlilar) bilan jangda halok bo‘lgan"],
      b: [{ sinf: 7, bet: [137, 138] }, { sinf: 8, bet: [8, 9, 10] }],
      tashqi: { ota: MUIZZ, tug: MUIZZ },
      izoh: "Darslikda «Mironshohning nabirasi» deyilgan.",
    },
    {
      id: "sultonahmad", ism: "Sulton Ahmad Mirzo", ota: "abusaid", vaf: 1494,
      taxt: [{ t: "samarqand", yildan: 1469, yilgacha: 1494, joy: "Samarqand" }],
      ish: ["Abu Saidning o‘g‘li; rasman Movarounnahr hukmdori hisoblangan", "Uning davrida aholi nisbatan tinch yashagan"],
      b: [{ sinf: 7, bet: 138 }, { sinf: 8, bet: [8, 11] }],
    },
    {
      id: "sultonmahmud", ism: "Sulton Mahmud Mirzo", ota: "abusaid", vaf: 1495,
      taxt: [{ t: "samarqand", yildan: 1494, yilgacha: 1495, joy: "Samarqand" }],
      ish: ["Avval Hisor, Xuttalon va Badaxshonda hukmronlik qilgan", "Akasi Sulton Ahmad vafotidan keyin Movarounnahr taxtini egallagan"],
      b: [{ sinf: 7, bet: 138 }, { sinf: 8, bet: 8 }],
    },
    {
      id: "umarshayx2", ism: "Umarshayx Mirzo", ota: "abusaid", tug: 1455, vaf: 1494, juft: ["qutlugnigor"],
      taxt: [{ t: "fargona", yildan: 1469, yilgacha: 1494, joy: "Andijon" }],
      ish: ["Otasi uni avval Kobulga, so‘ng Farg‘onaga hokim qilgan", "Akasi Sulton Ahmad davrida Toshkent va Sayram ham unga berilgan", "1494-yilda baxtsiz hodisa tufayli halok bo‘lgan"],
      b: [{ sinf: 8, bet: [8, 11] }],
    },
    {
      id: "boysungur2", ism: "Boysung‘ur Mirzo", ota: "sultonmahmud", vaf: 1499,
      taxt: [{ t: "samarqand", yildan: 1495, yilgacha: 1497, joy: "Samarqand" }],
      ish: ["Otasidan keyin Movarounnahr taxtini egallagan", "1497-yilda Bobur Mirzo qamalidan keyin Samarqanddan qochgan"],
      b: [{ sinf: 8, bet: [8, 9] }], tashqi: { vaf: MUIZZ },
    },
    {
      id: "sultonali", ism: "Sulton Ali Mirzo", ota: "sultonmahmud", vaf: 1500,
      taxt: [{ t: "samarqand", yildan: 1498, yilgacha: 1500, joy: "Samarqand" }],
      ish: ["Bobur yo‘qligidan foydalanib, 1498-yilda Movarounnahr taxtini egallagan", "1500-yilda Shayboniyxon Samarqandni jangsiz egallab, uni qatl ettirgan"],
      b: [{ sinf: 7, bet: [138, 139] }, { sinf: 8, bet: [9, 11] }],
    },
    {
      id: "qutlugnigor", ism: "Qutlug‘ Nigorxonim", ayol: true,
      ish: ["Bobur Mirzoning onasi; yosh o‘g‘liga davlat ishlarida yordam bergan"],
      b: [{ sinf: 8, bet: 11 }],
    },
    {
      id: "bobur", ism: "Zahiriddin Muhammad Bobur", ota: "umarshayx2", ona: "qutlugnigor", tug: 1483, vaf: 1530,
      kopruk: [{ sulola: "boburiylar", id: "bobur" }],
      taxt: [
        { t: "fargona", yildan: 1494, yilgacha: 1504, joy: "Andijon", tashqi: { yilgacha: BOBURNOMA } },
        { t: "samarqand", yildan: 1497, yilgacha: 1497, joy: "Samarqand" },
        { t: "samarqand", yildan: 1500, yilgacha: 1501, joy: "Samarqand", tashqi: { yildan: BOBURNOMA } },
      ],
      ish: ["1483-yil 14-fevralda Andijonda tug‘ilgan; Sulton Abu Saidning nabirasi", "1494-yilda 12 yoshida Andijon taxtiga o‘tqazilgan", "1497-yilda Samarqandni egallab, Amir Temur taxtining sohibi deb e’lon qilingan", "1501-yilda Shayboniyxondan yengilib, Samarqandni tark etgan", "1504-yilda Kobulda hokimiyat o‘rnatgan"],
      b: [{ sinf: 8, bet: [8, 9, 11, 12, 13] }],
    },
    {
      id: "jahongir2", ism: "Jahongir Mirzo", ota: "umarshayx2",
      ish: ["Boburning ukasi; dushmanlar uni Farg‘ona taxtiga o‘tqazish uchun isyon ko‘targan", "1500-yilgi sulhga ko‘ra Axsi bilan Sirdaryoning shimoliy tarafi unga qolgan"],
      b: [{ sinf: 8, bet: 9 }],
    },
    {
      id: "boyqaro", ism: "Boyqaro Mirzo", ota: "umarshayx1",
      ish: ["Umarshayx Mirzoning o‘g‘li; sulolaning bu tarmog‘i uning nomi bilan «boyqarolar» deb atalgan"],
      tashqi: { shaxs: BOBURNOMA },
    },
    {
      id: "mansur", ism: "G‘iyosiddin Mansur", ota: "boyqaro",
      ish: ["Sulton Husayn Boyqaroning otasi"],
      tashqi: { shaxs: BOBURNOMA },
    },
    {
      id: "husayn", ism: "Sulton Husayn Boyqaro", ota: "mansur", tug: 1438, vaf: 1506,
      taxt: [{ t: "hirot", yildan: 1469, yilgacha: 1506, joy: "Hirot" }],
      ish: ["1469-yil 24-martda Hirotga kirib, Xuroson hukmdori bo‘lgan", "Qariyb 40 yil hukm surgan – temuriylarning so‘nggi yirik hukmdori", "Uning davrida Xuroson xo‘jalik va madaniy hayoti yuksalgan; vaziri Alisher Navoiy", "O‘g‘li Badiuzzamon bilan urushgan"],
      b: [{ sinf: 7, bet: [138, 139, 140] }, { sinf: 8, bet: [9, 10] }],
      tashqi: { ota: BOBURNOMA, tug: BOBURNOMA },
      izoh: "8-sinfda «Umarshayxning nabirasi», 7-sinfda «Umarshayx Mirzo avlodi» deyilgan. Aslida u Umarshayxning evarasi: Umarshayx → Boyqaro → Mansur → Husayn.",
    },
    {
      id: "badiuzzamon", ism: "Badiuzzamon Mirzo", ota: "husayn",
      taxt: [{ t: "hirot", yildan: 1506, yilgacha: 1507, joy: "Hirot", izoh: "Muzaffar Husayn bilan birga (qo‘shhokimiyat)" }],
      ish: ["Oqil, tadbirkor shahzoda; o‘zi ham g‘azallar bitgan", "O‘g‘li Mo‘min Mirzoning qatl etilishi otasi bilan urushga olib kelgan", "1506-yilda otasi vafotidan keyin Muzaffar Husayn bilan birga hukmdor deb e’lon qilingan"],
      b: [{ sinf: 7, bet: 140 }, { sinf: 8, bet: [9, 10] }],
    },
    {
      id: "muzaffar", ism: "Muzaffar Husayn Mirzo", ota: "husayn",
      taxt: [{ t: "hirot", yildan: 1506, yilgacha: 1507, joy: "Hirot", izoh: "Badiuzzamon bilan birga (qo‘shhokimiyat)" }],
      ish: ["Badiuzzamonning o‘gay ukasi; otasi unga nohaq yon bosgan", "1506-yildan Badiuzzamon bilan birga hukmdor deb e’lon qilingan"],
      b: [{ sinf: 7, bet: 140 }, { sinf: 8, bet: [10] }],
    },
    {
      id: "mominmirzo", ism: "Mo‘min Mirzo", ota: "badiuzzamon",
      ish: ["Badiuzzamonning 11 yoshli o‘g‘li; Alisher Navoiy unga katta umid bog‘lagan", "Saroydagi fitna natijasida qatl etilgan"],
      b: [{ sinf: 8, bet: [9, 10] }],
    },
  ],
});
}
