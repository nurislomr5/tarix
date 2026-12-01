/* Mang‘itlar (Buxoro amirligi). Darslik: 8-sinf, 14–15-§ (50–56-betlar); 9-sinf, 14-§ (68–69-betlar); 10-sinf (27–28, 94-betlar). */
{
const BOSW = "C. E. Bosworth, «The New Islamic Dynasties» (1996)";

sulola({
  id: "mangitlar",
  nomi: "Mang‘itlar",
  yillar: [1756, 1920],
  davr: "xonliklar",
  tavsif: "O‘zbeklarning mang‘it qabilasidan chiqqan sulola. Chingiziy bo‘lmagani uchun hukmdorlari o‘zini xon emas, amir deb atagan – davlat Buxoro amirligi deb atalgan (1756–1920).",
  davlat: ["buxoro-amirligi"],
  b: [{ sinf: 8, bet: [26, 50, 51, 53, 54, 55, 56] }, { sinf: 9, bet: [68, 69] }, { sinf: 10, bet: [27, 28, 94] }],
  test: [{ sinf: 8, mavzu: 14 }, { sinf: 8, mavzu: 15 }, { sinf: 9, mavzu: 14 }, { sinf: 10, mavzu: 8 }, { sinf: 10, mavzu: 15 }],
  taxtlar: [{ id: "buxoro", nomi: "Buxoro amirligi" }],
  bogliq: [
    { id: "ashtarxoniylar", izoh: "Muhammad Hakimbiy va o‘g‘li Rahimbiy ashtarxoniylar davrida hokimiyatni qo‘lga olgan" },
    { id: "minglar", izoh: "1842-yilda Amir Nasrullo Qo‘qonni bosib olib, Madalixonni qatl ettirgan" },
    { id: "qongirotlar", izoh: "Muhammad Amin inoq Doniyolbiy huzurida panoh topgan; 1806-yilda Xiva–Buxoro urushi" },
  ],
  shaxslar: [
    {
      id: "xudoyorbiy", ism: "Xudoyorbiy",
      ish: ["Muhammad Hakimbiy va Doniyolbiyning otasi"],
      tashqi: { shaxs: BOSW },
      izoh: "Darslikda tilga olinmagan; aka-uka Hakimbiy va Doniyolbiyni bog‘lab turgani uchun qo‘shildi.",
    },
    {
      id: "hakimbiy", ism: "Muhammad Hakimbiy otaliq", ota: "xudoyorbiy", vaf: 1743,
      ish: ["Abulfayzxon davrida barcha shahzodalar otaliqlarining boshlig‘i bo‘lgan", "1740-yilda Nodirshoh bilan muzokara olib borgan, so‘ng qo‘shbegi (bosh vazir) bo‘lib, hokimiyatni amalda qo‘lga olgan"],
      b: [{ sinf: 8, bet: [26, 27, 50, 51] }, { sinf: 9, bet: 68 }],
      tashqi: { ota: BOSW },
    },
    {
      id: "doniyol", ism: "Doniyolbiy otaliq", ota: "xudoyorbiy",
      taxt: [{ t: "buxoro", yildan: 1758, yilgacha: 1785, joy: "Buxoro" }],
      ish: ["Jiyani Muhammad Rahim vafotidan keyin hokimiyatni qo‘lga olgan", "Mang‘it beklariga katta yer-mulk bergan, soliqlarni ko‘paytirgan", "Balx, Hisor, Ko‘lob, O‘ratepa ajralishga intilgan; taxtni o‘g‘li Shohmurodga topshirgan"],
      b: [{ sinf: 8, bet: 53 }, { sinf: 9, bet: [68, 69] }],
      tashqi: { ota: BOSW },
      izoh: "Darslikda Muhammad Rahimning amakisi deyilgan.",
    },
    {
      id: "rahim", ism: "Muhammad Rahimbiy", laqab: "Amir Muhammad Rahim", ota: "hakimbiy", vaf: 1758,
      taxt: [{ t: "buxoro", yildan: 1756, yilgacha: 1758, joy: "Buxoro" }],
      ish: ["1740-yilda Nodirshoh tomoniga o‘tgan, Eronga yuborilgan 10 ming kishilik qo‘shinga qo‘mondon bo‘lgan", "1747-yilda Abulfayzxonni o‘ldirtirib, uning o‘g‘li Abdulmo‘minni taxtga o‘tqazgan va kuyov qilib olgan", "1756-yilda hokimiyatni to‘la egallab, o‘zini amir deb atagan", "Miyonqol, Nurota, Shahrisabz kabi viloyatlarni to‘rt yilda bo‘ysundirgan"],
      b: [{ sinf: 8, bet: [50, 51, 53] }, { sinf: 9, bet: 68 }],
    },
    {
      id: "shohmurod", ism: "Amir Shohmurod", laqab: "«amiri ma’sum»", ota: "doniyol", vaf: 1800,
      taxt: [{ t: "buxoro", yildan: 1785, yilgacha: 1800, joy: "Buxoro" }],
      ish: ["Doniyolbiyning to‘ng‘ich o‘g‘li; darveshona hayot kechirgan, xalq uni «amiri ma’sum» degan", "Buxoro aholisiga tarxon yorlig‘i bergan, soliqlarni kamaytirgan", "Pul islohoti o‘tkazib, sof kumush tanga chiqargan", "Sug‘orish tizimlarini tiklagan"],
      b: [{ sinf: 8, bet: [53, 54] }, { sinf: 9, bet: 69 }],
    },
    {
      id: "haydar", ism: "Amir Haydar", ota: "shohmurod", vaf: 1826,
      taxt: [{ t: "buxoro", yildan: 1800, yilgacha: 1826, joy: "Buxoro" }],
      ish: ["Ayrim viloyatlar mustaqilligini tugatgan", "1806-yilda Xiva hujumini qaytargan", "1804-yilda ukasi Dinnosirbek boshliq Marv qo‘zg‘olonini bostirgan", "1821-yilgi Miyonqol qo‘zg‘olonida yon berishga majbur bo‘lgan"],
      b: [{ sinf: 8, bet: [55, 56, 78] }],
    },
    {
      id: "dinnosir", ism: "Dinnosirbek", ota: "shohmurod",
      ish: ["Amir Haydarning ukasi, Marv hokimi", "1804-yilgi Marv qo‘zg‘olonida uni taxtga o‘tqazmoqchi bo‘lishgan; yengilib, Eronga qochgan"],
      b: [{ sinf: 8, bet: [55, 56] }],
    },
    {
      id: "mirhusayn", ism: "Mir Husayn", ota: "haydar",
      taxt: [{ t: "buxoro", yildan: 1826, yilgacha: 1826, joy: "Buxoro", tashqi: { yildan: BOSW, yilgacha: BOSW } }],
      ish: ["Amir Haydar vafotidan keyin qisqa muddat taxtda o‘tirgan; fitna qurboni bo‘lgan"],
      tashqi: { shaxs: BOSW },
      izoh: "Darslikda faqat «Amir Haydarning ikki o‘g‘li qisqa vaqt taxtga o‘tirib, fitna qurboni bo‘lgan» deyilgan.",
    },
    {
      id: "umar", ism: "Umar", ota: "haydar",
      taxt: [{ t: "buxoro", yildan: 1826, yilgacha: 1827, joy: "Buxoro", tashqi: { yildan: BOSW, yilgacha: BOSW } }],
      ish: ["Amir Haydarning o‘g‘li; qisqa muddat taxtda o‘tirgan"],
      tashqi: { shaxs: BOSW },
    },
    {
      id: "nasrullo", ism: "Amir Nasrullo", variant: ["Amir Nasrulla", "Nasrullaxon"], ota: "haydar", vaf: 1860,
      taxt: [{ t: "buxoro", yildan: 1826, yilgacha: 1860, joy: "Buxoro", izoh: "jonli xarita va boshqa manbalarda 1827-yildan" }],
      ish: ["Amir Haydarning uchinchi o‘g‘li", "Bekliklarni birlashtirishga intilgan; 1856-yilda Shahrisabz va Kitobni bo‘ysundirgan", "Mutlaq hokimiyat va amirga sig‘inish siyosatini yuritgan", "1842-yilda Qo‘qonni bosib olib, Madalixon va Nodirabegimni qatl ettirgan"],
      b: [{ sinf: 8, bet: [56, 123, 124] }, { sinf: 9, bet: 145 }],
    },
    {
      id: "muzaffar", ism: "Amir Muzaffar", ota: "nasrullo", vaf: 1885,
      taxt: [{ t: "buxoro", yildan: 1860, yilgacha: 1885, joy: "Buxoro" }],
      ish: ["Rossiya imperiyasi bosqiniga qarshi urushda yengilgan", "1868-yilgi shartnoma bilan amirlik Rossiya imperiyasiga qaram bo‘lib qolgan"],
      b: [{ sinf: 10, bet: [27, 28] }],
      tashqi: { ota: BOSW },
    },
    {
      id: "abdulahad", ism: "Amir Abdulahad", variant: ["Abdullahad"], ota: "muzaffar", vaf: 1910,
      taxt: [{ t: "buxoro", yildan: 1885, yilgacha: 1910, joy: "Buxoro" }],
      ish: ["O‘g‘li Sayid Olimxonni 1893-yilda Peterburgga o‘qishga yuborgan", "1910-yil 10-dekabrda vafot etgan"],
      b: [{ sinf: 10, bet: 94 }],
      tashqi: { ota: BOSW },
    },
    {
      id: "olimxon", ism: "Sayid Olimxon", variant: ["Said Olimxon", "Amir Olimxon"], ota: "abdulahad",
      taxt: [{ t: "buxoro", yildan: 1910, yilgacha: 1920, joy: "Buxoro" }],
      ish: ["1893-yildan Peterburgda ta’lim olgan", "1917-yilda Rossiyadagi voqealar va yosh buxoroliklar bosimi ostida islohot va’da qilgan", "Buxoro amirligining so‘nggi amiri; amirlik 1920-yilda tugatilgan"],
      b: [{ sinf: 10, bet: [94] }],
    },
  ],
});
}
