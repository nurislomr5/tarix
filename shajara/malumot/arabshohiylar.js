/* Arabshohiylar (Xiva shayboniylari). Darslik: 8-sinf, 22–23-§ (80–85-betlar); 9-sinf, 17-§ (90–91-betlar). */
{
const BOSW = "C. E. Bosworth, «The New Islamic Dynasties» (1996)";

sulola({
  id: "arabshohiylar",
  nomi: "Arabshohiylar",
  yillar: [1511, 1770],
  davr: "xonliklar",
  tavsif: "Xorazmdagi shayboniylar – Shaybon naslidan bo‘lgan Arabshoh ibn Po‘lod avlodlari. 1511/1512-yilda Xorazm mustaqilligini tiklagan; 1770-yilgacha Xiva xonligini boshqargan. Movarounnahrdagi shayboniylar bilan bir shajaradan, lekin g‘anim xonadon.",
  davlat: ["xiva-xonligi"],
  istisno: [{ ism: "Elbarsxon", yildan: 1728, sabab: "Qozoq xonligidan taklif etilgan chingiziy sulton, arabshohiy emas" }],
  b: [{ sinf: 8, bet: [80, 81, 82, 83, 84, 85] }, { sinf: 9, bet: [90, 91, 95] }],
  test: [{ sinf: 8, mavzu: 22 }, { sinf: 8, mavzu: 23 }, { sinf: 9, mavzu: 17 }],
  taxtlar: [{ id: "xiva", nomi: "Xorazm – Xiva xonligi" }],
  bogliq: [
    { id: "shayboniylar", izoh: "1480-yilda Shayboniyxon Berka Sultonni o‘ldirgan; ikki xonadon g‘anim bo‘lgan" },
    { id: "ashtarxoniylar", izoh: "1688-yilda Subhonqulixon Anushaxonni ag‘darib, Xivani Buxoroga tobe qilgan" },
    { id: "qongirotlar", izoh: "1770-yildan hokimiyat qo‘ng‘irot inoqlariga o‘tgan" },
  ],
  shaxslar: [
    {
      id: "berka", ism: "Berka Sulton", vaf: 1480,
      ish: ["Shaybon avlodidan; Shayboniyxon xonadoni bilan bir shajaradan bo‘lsa-da, unga dushman bo‘lgan", "1480-yilda taxt kurashida Muhammad Shayboniyxon tomonidan o‘ldirilgan"],
      b: [{ sinf: 8, bet: 80 }, { sinf: 9, bet: 90 }],
    },
    {
      id: "elbars", ism: "Elbarsxon", ota: "berka",
      taxt: [{ t: "xiva", yildan: 1511, yilgacha: 1518, joy: "Vazir, keyin Urganch", izoh: "8-sinfda taxtga chiqqan yili 1512", tashqi: { yilgacha: BOSW } }],
      ish: ["Safaviylarga qarshi kurash rahnamolari (qozi Umar qori va boshqalar) uni Xorazm taxtiga taklif qilgan", "Xorazm mustaqilligini tiklagan – Xiva xonligiga asos solingan", "Poytaxtni Vazirdan Urganchga ko‘chirgan; o‘g‘illari nomiga «g‘ozi» laqabini qo‘shtirgan"],
      b: [{ sinf: 8, bet: [80, 81] }, { sinf: 9, bet: 90 }],
    },
    {
      id: "bilbars", ism: "Bilbars", ota: "berka",
      ish: ["Elbarsxonning ukasi; aka-uka qo‘shinida mang‘itlarning bir qismi Xorazmga kelgan"],
      b: [{ sinf: 9, bet: 69 }],
    },
    {
      id: "dinmuhammad", ism: "Dinmuhammad sulton",
      ish: ["Elbarsxonning amakivachchasi", "1538-yilda Buxoro noibi Abdulazizni Xorazmdan quvib chiqargan"],
      b: [{ sinf: 9, bet: 90 }],
      izoh: "Otasining ismi darslikda yo‘q, shuning uchun alohida ko‘rsatilgan.",
    },
    {
      id: "arabmuhammad", ism: "Arab Muhammadxon", vaf: 1623,
      taxt: [{ t: "xiva", yildan: 1602, yilgacha: 1623, joy: "Urganch, keyin Xiva", izoh: "9-sinfda 1603-yildan" }],
      ish: ["Amudaryo o‘zani o‘zgargani sababli poytaxtni Urganchdan Xivaga ko‘chirgan – davlat Xiva xonligi deb atala boshlagan", "Yoyiq kazaklari hujumlarini qaytargan", "1621-yilda o‘g‘illari Habash va Elbars isyon ko‘tarib, uni asir olgan", "Boburiylar bilan elchi almashgan"],
      b: [{ sinf: 8, bet: [82, 83] }, { sinf: 9, bet: [91, 95] }],
      tashqi: { vaf: BOSW },
      izoh: "Elbarsxon bilan qarindoshligi darslikda berilmagan, shuning uchun alohida ko‘rsatilgan.",
    },
    {
      id: "habash", ism: "Habash sulton", ota: "arabmuhammad", vaf: 1623,
      ish: ["Akasi Elbars bilan otasiga qarshi isyon ko‘targan", "1623-yilda Asfandiyorxon taxtni olgach qatl etilgan"],
      b: [{ sinf: 8, bet: 83 }],
    },
    {
      id: "elbars2", ism: "Elbars sulton", ota: "arabmuhammad", vaf: 1623,
      ish: ["Habash bilan otasiga qarshi isyon ko‘targan", "1623-yilda qatl etilgan"],
      b: [{ sinf: 8, bet: 83 }],
    },
    {
      id: "asfandiyor", ism: "Asfandiyorxon", ota: "arabmuhammad", vaf: 1643,
      taxt: [{ t: "xiva", yildan: 1623, yilgacha: 1643, joy: "Xiva" }],
      ish: ["Eron shohi Abbos I yordamida 1623-yilda Xiva taxtini egallagan", "Ukasi Abulg‘oziyni Urganchga hokim qilgan, so‘ng 1630-yilda uni Eronga garov qilib jo‘natgan"],
      b: [{ sinf: 8, bet: 83 }],
    },
    {
      id: "abulgozi", ism: "Abulg‘oziy Bahodirxon", variant: ["Abulg‘ozi Bahodirxon"], ota: "arabmuhammad", tug: 1603, vaf: 1664,
      taxt: [{ t: "xiva", yildan: 1644, yilgacha: 1663, joy: "Xiva", izoh: "9-sinfda 1643-yildan" }],
      ish: ["Eronda 10 yil tutqunlikda bo‘lib, qochib kelgan; 1644-yilda taxtni egallagan", "Aholini to‘rt birlashmaga bo‘lib, har biriga inoq tayinlagan – boshqaruv islohoti", "1655-yilda Buxoro atroflarini talagan; 1662-yilda Buxoro bilan sulh tuzgan", "Tarixchi olim: «Shajarayi turk» asari muallifi", "1663-yilda hokimiyatni o‘g‘li Anushaxonga topshirgan"],
      b: [{ sinf: 8, bet: [23, 83, 84, 104, 106] }, { sinf: 9, bet: [95, 185] }],
    },
    {
      id: "anusha", ism: "Anushaxon", ota: "abulgozi",
      taxt: [{ t: "xiva", yildan: 1663, yilgacha: 1686, joy: "Xiva", tashqi: { yilgacha: BOSW } }],
      ish: ["1657-yilda Buxoro xoni Abdulazizga qarshi jangda otasini o‘limdan qutqargan; otasi unga Hazorasp va Xivada hammom in’om etgan", "Buxoroga yurish qilib, bir muddat Samarqandni egallagan, nomiga xutba o‘qitgan", "Subhonqulixon uyushtirgan fitna natijasida taxtdan ag‘darilgan; 1688-yilda Xiva Buxoroga tobe qilingan"],
      b: [{ sinf: 8, bet: [24, 84] }, { sinf: 9, bet: 116 }],
    },
    {
      id: "shergozi", ism: "Sherg‘ozixon",
      taxt: [{ t: "xiva", yildan: 1715, yilgacha: 1727, joy: "Xiva", izoh: "9-sinfda 1714–1726" }],
      ish: ["Davrida xonlik parokandaligi yaqqol namoyon bo‘lgan", "1714–1717-yillardagi Bekovich-Cherkasskiy yurishini qaytargan", "Orolbo‘yi Xivadan ajralib chiqqan"],
      b: [{ sinf: 8, bet: [84, 85] }, { sinf: 9, bet: 95 }],
      izoh: "Nasabi darslikda berilmagan, shuning uchun alohida ko‘rsatilgan. Undan keyin taxtga qozoq sultonlari o‘tqazilgan («xonlar o‘yini»).",
    },
  ],
});
}
