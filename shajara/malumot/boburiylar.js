/* Boburiylar. Darslik (O‘zbekiston tarixi): 8-sinf, 3-§, 7-§, 12-§ (11–13, 23, 42–43-betlar); 9-sinf (10–11, 44, 54-betlar). */
{
const BOSW = "C. E. Bosworth, «The New Islamic Dynasties» (1996)";

sulola({
  id: "boburiylar",
  nomi: "Boburiylar",
  yillar: [1526, 1857],
  davr: "xonliklar",
  tavsif: "Temuriyzoda Zahiriddin Muhammad Bobur Hindistonda asos solgan sulola (1526–1857). O‘zbekiston tarixi darsliklarida asosan Buxoro xonligi bilan aloqalari orqali tilga olinadi; bu yerda shu hukmdorlar berilgan.",
  davlat: ["boburiylar", "bobur-davlati"],
  b: [{ sinf: 8, bet: [11, 12, 13, 23, 42, 43] }, { sinf: 9, bet: [10, 11, 44, 54] }],
  test: [{ sinf: 8, mavzu: 3 }, { sinf: 8, mavzu: 12 }, { sinf: 9, mavzu: 9 }],
  taxtlar: [
    { id: "kobul", nomi: "Kobul" },
    { id: "hind", nomi: "Hindiston (Dehli, Agra)" },
  ],
  bogliq: [
    { id: "temuriylar", izoh: "Bobur – Umarshayx Mirzoning o‘g‘li, Amir Temur avlodi" },
    { id: "shayboniylar", izoh: "Bobur Shayboniyxondan yengilib Movarounnahrni tark etgan; keyin Buxoro bilan elchilik aloqalari bo‘lgan" },
    { id: "ashtarxoniylar", izoh: "Shoh Jahon Nodir Muhammadga «yordam» bahonasida Balxga qo‘shin yuborgan" },
  ],
  shaxslar: [
    {
      id: "bobur", ism: "Zahiriddin Muhammad Bobur", tug: 1483, vaf: 1530,
      kopruk: [{ sulola: "temuriylar", id: "bobur" }],
      taxt: [
        { t: "kobul", yildan: 1504, yilgacha: 1526, joy: "Kobul", tashqi: { yilgacha: BOSW } },
        { t: "hind", yildan: 1526, yilgacha: 1530, joy: "Agra" },
      ],
      ish: ["1504-yilda Kobulda hokimiyat o‘rnatib, Bolo Hisor qal’asini qarorgoh qilgan", "1512-yilda G‘ijduvon jangida shayboniylardan yana yengilib, Kobulga qaytgan", "1526-yil aprelda Panipat jangida g‘alaba qozonib, Hindistonda boburiylar sulolasiga asos solgan", "Ko‘chkunchixon davrida Buxoro xonligi bilan elchi almashgan", "«Boburnoma» muallifi"],
      b: [{ sinf: 8, bet: [12, 13, 42] }, { sinf: 9, bet: [10, 11, 16] }],
    },
    {
      id: "gulbadan", ism: "Gulbadanbegim", ayol: true, ota: "bobur", tug: 1523, vaf: 1603,
      ish: ["Bobur Mirzoning qizi", "«Humoyunnoma» asari muallifi"],
      b: [{ sinf: 8, bet: 12 }],
    },
    {
      id: "humoyun", ism: "Humoyun", ota: "bobur",
      taxt: [
        { t: "hind", yildan: 1530, yilgacha: 1540, joy: "Agra", tashqi: { yildan: BOSW, yilgacha: BOSW } },
        { t: "hind", yildan: 1555, yilgacha: 1556, joy: "Dehli", tashqi: { yildan: BOSW, yilgacha: BOSW } },
      ],
      ish: ["Boburning o‘g‘li va vorisi; taxtdan ayrilib, 1555-yilda qaytarib olgan", "Singlisi Gulbadanbegim u haqda «Humoyunnoma»ni yozgan"],
      tashqi: { shaxs: BOSW },
      izoh: "O‘zbekiston tarixi darsligida faqat «Humoyunnoma» nomida tilga olingan.",
    },
    {
      id: "akbar", ism: "Akbarshoh", ota: "humoyun",
      taxt: [{ t: "hind", yildan: 1556, yilgacha: 1605, joy: "Agra", tashqi: { yildan: BOSW, yilgacha: BOSW } }],
      ish: ["Diniy bag‘rikenglikni davlat siyosati darajasiga ko‘targan", "Abdullaxon II huzuriga bir necha bor elchi yuborgan; 1586-yilgi maktubida Eronga birgalikda yordam berishni taklif qilgan"],
      b: [{ sinf: 8, bet: [42, 43] }, { sinf: 9, bet: 44 }],
      tashqi: { ota: BOSW },
    },
    {
      id: "jahongir", ism: "Jahongir podshoh", ota: "akbar",
      taxt: [{ t: "hind", yildan: 1605, yilgacha: 1627, joy: "Agra", tashqi: { yildan: BOSW, yilgacha: BOSW } }],
      ish: ["Imomqulixon yuborgan elchilarni ehtirom bilan kutib olgan"],
      b: [{ sinf: 9, bet: 54 }],
    },
    {
      id: "shohjahon", ism: "Shoh Jahon", ota: "jahongir",
      taxt: [{ t: "hind", yildan: 1628, yilgacha: 1658, joy: "Agra", tashqi: { yildan: BOSW, yilgacha: BOSW } }],
      ish: ["Nodir Muhammad undan yordam so‘ragach, Balxni bo‘ysundirish uchun qo‘shin yuborgan (1646–1647)", "Davrida ashtarxoniylar bilan savdo aloqalari davom etgan"],
      b: [{ sinf: 8, bet: [23, 43] }],
      tashqi: { ota: BOSW },
    },
    {
      id: "avrangzeb", ism: "Avrangzeb Olamgir", ota: "shohjahon",
      taxt: [{ t: "hind", yildan: 1658, yilgacha: 1707, joy: "Dehli", tashqi: { yildan: BOSW, yilgacha: BOSW } }],
      ish: ["Davrida ashtarxoniylar bilan savdo-sotiq aloqalari davom etgan"],
      b: [{ sinf: 8, bet: 43 }],
      tashqi: { ota: BOSW },
    },
  ],
});
}
