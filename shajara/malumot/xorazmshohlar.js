/* Xorazmshohlar (anushteginiylar). Darslik: 7-sinf, 17–22-§ (60–78-betlar). */
{
const BOSW = "C. E. Bosworth, «The New Islamic Dynasties» (1996)";

sulola({
  id: "xorazmshohlar",
  nomi: "Xorazmshohlar (anushteginiylar)",
  yillar: [1097, 1231],
  davr: "ilk-orta",
  tavsif: "Saljuqiylar noibi Anushtegin avlodlari. Otsiz davridan mustaqil bo‘lib, Takash va Alovuddin Muhammad davrida Sharqning eng katta davlatlaridan biriga aylangan; mo‘g‘ullar bosqini va Jaloliddin Manguberdi vafoti bilan tugagan.",
  davlat: ["xorazmshohlar", "jaloliddin-davlati"],
  b: [{ sinf: 7, bet: [60, 61, 65, 67, 71, 73, 75, 76, 77, 78] }],
  test: [{ sinf: 7, mavzu: 17 }, { sinf: 7, mavzu: 18 }, { sinf: 7, mavzu: 19 }, { sinf: 7, mavzu: 20 }, { sinf: 7, mavzu: 21 }, { sinf: 7, mavzu: 22 }],
  taxtlar: [
    { id: "xorazm", nomi: "Xorazm (Urganch)" },
    { id: "jaloliddin", nomi: "Jaloliddin davlati (Tabriz)" },
  ],
  bogliq: [
    { id: "chingiziylar", izoh: "1219–1221-yillarda Chingizxon Xorazmshohlar davlatini bosib olgan" },
    { id: "gaznaviylar", izoh: "1017-yilda Mahmud G‘aznaviy Xorazmni zabt etgan" },
    { id: "xalifalik", izoh: "xalifa Nosir Jaloliddinga qarshi qo‘shin yuborgan" },
  ],
  shaxslar: [
    {
      id: "anushtegin", ism: "Anushtegin",
      ish: ["Saljuqiylar hukmdori Malikshoh o‘z ma’murlaridan Anushteginni Xorazmga noib qilib tayinlagan – sulola boshi"],
      b: [{ sinf: 7, bet: 61 }],
    },
    {
      id: "qutbiddin", ism: "Qutbiddin Muhammad", ota: "anushtegin",
      taxt: [{ t: "xorazm", yildan: 1097, yilgacha: 1127, joy: "Urganch", izoh: "saljuqiylar noibi sifatida" }],
      ish: ["«Xorazmshoh» unvonini tiklagan, lekin saljuqiylarning sadoqatli noibi bo‘lib qolgan"],
      b: [{ sinf: 7, bet: 61 }],
      tashqi: { ota: BOSW },
      izoh: "Darslikda Anushteginning «vorisi» deyilgan.",
    },
    {
      id: "otsiz", ism: "Otsiz", ota: "qutbiddin", vaf: 1156,
      taxt: [{ t: "xorazm", yildan: 1127, yilgacha: 1156, joy: "Urganch" }],
      ish: ["Xorazm mustaqilligi uning nomi bilan bog‘liq", "Turkman va qipchoqlarni bo‘ysundirib, Sirdaryo etaklari va Mang‘ishloqni egallagan", "Kaspiydan Sirdaryoning o‘rta oqimigacha Xorazmshohlar davlatining poydevorini qurgan"],
      b: [{ sinf: 7, bet: 61 }],
    },
    {
      id: "elarslon", ism: "Elarslon", ota: "otsiz", vaf: 1172,
      taxt: [{ t: "xorazm", yildan: 1156, yilgacha: 1172, joy: "Urganch" }],
      ish: ["Otsiz siyosatini davom ettirgan"],
      b: [{ sinf: 7, bet: 61 }],
      tashqi: { ota: BOSW },
      izoh: "Darslikda Otsizning «vorisi» deyilgan.",
    },
    {
      id: "sultonshoh", ism: "Sultonshoh Mahmud", ota: "elarslon",
      taxt: [{ t: "xorazm", yildan: 1172, yilgacha: 1172, joy: "Urganch" }],
      ish: ["Elarslondan keyin qisqa muddat hukm surgan"],
      b: [{ sinf: 7, bet: 61 }],
      tashqi: { ota: BOSW },
    },
    {
      id: "takash", ism: "Takash", ota: "elarslon", vaf: 1200, juft: ["turkon"],
      taxt: [{ t: "xorazm", yildan: 1172, yilgacha: 1200, joy: "Urganch" }],
      ish: ["Davrida Xorazm davlati juda kengaygan", "1187–1193-yillarda Nishopur, Ray va Marvni zabt etgan", "1194-yilda saljuqiylar sultoni To‘g‘rulni yengib, Eronni bo‘ysundirgan"],
      b: [{ sinf: 7, bet: 61 }],
      tashqi: { ota: BOSW },
      izoh: "Darslikda «Otsizning nabirasi» deyilgan.",
    },
    {
      id: "turkon", ism: "Turkon xotun", laqab: "«turklar onasi»", ayol: true, juft: ["takash"],
      ish: ["Sulton Muhammadning onasi", "Qo‘shinning oliy sarkardalari unga bo‘ysungan; saroydagi nizolar o‘g‘lining hokimiyatini zaiflashtirgan"],
      b: [{ sinf: 7, bet: 65 }],
      tashqi: { juft: BOSW },
    },
    {
      id: "muhammad", ism: "Alovuddin Muhammad", laqab: "Muhammad Xorazmshoh", ota: "takash", ona: "turkon", vaf: 1220,
      taxt: [{ t: "xorazm", yildan: 1200, yilgacha: 1220, joy: "Urganch" }],
      ish: ["1206-yildan Movarounnahrni qoraxitoylardan ozod qilishga kirishgan; 1210-yilda Talos vodiysida ularni yenggan", "1218-yilda O‘trorda Chingizxon karvoni talanib, elchisi o‘ldirilgach, mo‘g‘ullar bilan urush boshlangan", "Qo‘shinni qal’alarga bo‘lib yuborgani mudofaani zaiflashtirgan", "Kaspiydagi Ashura orolida Jaloliddinni taxt vorisi qilib, 1220-yil dekabrda vafot etgan"],
      b: [{ sinf: 7, bet: [61, 63, 65, 67, 71] }],
    },
    {
      id: "jaloliddin", ism: "Jaloliddin Manguberdi", laqab: "Mankburni", ota: "muhammad", tug: 1198, vaf: 1231,
      taxt: [
        { t: "xorazm", yildan: 1220, yilgacha: 1221, joy: "Urganch" },
        { t: "jaloliddin", yildan: 1221, yilgacha: 1231, joy: "Tabriz" },
      ],
      ish: [
        "Xorazmshohlar davlatining so‘nggi hukmdori, mohir sarkarda",
        "Valiyon qal’asi va Parvon dashtidagi janglarda mo‘g‘ullarni yenggan",
        "1221-yil 25-noyabrda Sind daryosi bo‘yidagi jangda Chingizxondan yengilgan",
        "Ozarbayjonni olib, Tabrizni poytaxt qilgan; 1225-yilda Garni yonida gurjilarni yenggan",
        "1227-yilda Isfahon yonida Taynol no‘yonni yenggan",
        "1230-yilda Arzinjon yonida yengilib, 1231-yilda halok bo‘lgan",
      ],
      b: [{ sinf: 7, bet: [67, 71, 73, 75, 76, 77] }],
      izoh: "Burnida xoli (mank) bo‘lgani uchun «Mankburni» deyilgan, keyin «Manguberdi» bo‘lgan.",
    },
    {
      id: "giyosiddin", ism: "G‘iyosiddin Pirshoh", ota: "muhammad",
      ish: ["Jaloliddinning ukasi; Kirmon, Sheroz, Isfahon unga tegishli bo‘lgan", "Akasiga hasad qilib, birinchi bo‘lib xiyonat qilgan; Kirmon hokimi tomonidan qatl etilgan"],
      b: [{ sinf: 7, bet: [75, 76] }],
    },
  ],
});
}
