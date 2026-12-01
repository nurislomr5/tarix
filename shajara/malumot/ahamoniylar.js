/* Ahamoniylar. Darslik: 6-sinf (2017), 14-§ (57–60-betlar), 31-§ (118–122-betlar), 32-§ (124-bet). */
{
const MANBA = "Gerodot, «Tarix»; Behistun bitigi; Encyclopaedia Iranica";

sulola({
  id: "ahamoniylar",
  nomi: "Ahamoniylar",
  yillar: [-558, -330],
  davr: "qadimgi",
  tavsif: "Fors podsholigini boshqargan sulola (poytaxti Suza). Mil. avv. VI asrda O‘rta Osiyoning janubiy viloyatlari – Baqtriya, So‘g‘diyona, Xorazm, Marg‘iyona ham ularga bo‘ysundirilgan; mil. avv. 330-yilda Makedoniyalik Aleksandr saltanatga barham bergan.",
  davlat: ["ahamoniylar"],
  b: [{ sinf: 6, bet: [57, 58, 59, 60, 118, 119, 120, 121, 122, 124] }],
  test: [{ sinf: 6, mavzu: 31 }],
  taxtlar: [{ id: "fors", nomi: "Fors podsholigi" }],
  bogliq: [{ id: "salavkiylar", izoh: "Makedoniyalik Aleksandr ahamoniylarning oxirgi shohi Doro III ni yengib, saltanatini egallagan" }],
  shaxslar: [
    {
      id: "kir2", ism: "Kir II", vaf: -530,
      taxt: [{ t: "fors", yildan: -558, yilgacha: -530, joy: "Suza" }],
      ish: ["Mil. avv. 558-yilda barcha forslarni birlashtirib, Fors podsholigiga asos solgan", "Midiya, Armaniston va Bobilni bosib olgan", "O‘rta Osiyoning janubiy viloyatlarini bo‘ysundirgan; Kurushkat (Kiropol) shahriga asos solgan", "Mil. avv. 530-yilda To‘maris boshchiligidagi massagetlar bilan jangda halok bo‘lgan"],
      b: [{ sinf: 6, bet: [58, 60, 118, 122, 125] }],
    },
    {
      id: "kambiz2", ism: "Kambiz II", ota: "kir2", vaf: -522,
      taxt: [{ t: "fors", yildan: -530, yilgacha: -522, tashqi: { yildan: MANBA, yilgacha: MANBA } }],
      ish: ["Kir II ning istilochilik siyosatini davom ettirgan, Misrni zabt etgan"],
      b: [{ sinf: 6, bet: 58 }],
      tashqi: { ota: MANBA, vaf: MANBA },
      izoh: "Darslikda Kir II ning «vorisi» deyilgan.",
    },
    {
      id: "doro1", ism: "Doro I", vaf: -486,
      taxt: [{ t: "fors", yildan: -522, yilgacha: -486, joy: "Persepol, Suza", tashqi: { yilgacha: MANBA } }],
      ish: ["Mil. avv. 522-yilda taxtga chiqib, saltanatdagi qo‘zg‘olonlarni bostirgan (Marg‘iyonada Frada qo‘zg‘oloni)", "Mil. avv. 519-yilda saklarga yurish qilgan (Shiroq afsonasi)", "Butun mamlakat uchun «darik» oltin tangasini joriy etgan, «Shoh yo‘li»ni qurdirgan", "Saltanatni satrapliklarga bo‘lib, qo‘shinni qayta tuzgan", "Behistun va Naqshi Rustam qoyalarida bitiklar qoldirgan"],
      b: [{ sinf: 6, bet: [58, 59, 60, 119, 120, 122, 124] }],
      tashqi: { vaf: MANBA },
      izoh: "Kir II avlodidan emas – ahamoniylarning boshqa tarmog‘idan; shuning uchun alohida ko‘rsatilgan.",
    },
    {
      id: "kserks", ism: "Kserks", ota: "doro1",
      taxt: [{ t: "fors", yildan: -486, yilgacha: -465, joy: "Persepol", tashqi: { yildan: MANBA, yilgacha: MANBA } }],
      ish: ["Doro I ning vorisi", "Yunonlarga qarshi yurishida sak va baqtriya suvoriylari eng yaxshi qo‘shinlardan bo‘lgan"],
      b: [{ sinf: 6, bet: [59, 121] }],
      tashqi: { ota: MANBA },
      izoh: "Darslikda Doro I ning «vorisi» deyilgan.",
    },
    {
      id: "doro3", ism: "Doro III", vaf: -330,
      taxt: [{ t: "fors", yildan: -336, yilgacha: -330, tashqi: { yildan: MANBA } }],
      ish: ["Ahamoniylar sulolasining oxirgi shohi", "Makedoniyalik Aleksandrdan yengilgan; mil. avv. 330-yilda saltanat qulagan"],
      b: [{ sinf: 6, bet: [59, 124] }],
      izoh: "Kir II va Doro I bilan qarindoshlik zanjiri darslikda yo‘q, shuning uchun alohida ko‘rsatilgan.",
    },
  ],
});
}
