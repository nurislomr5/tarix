/* Arab xalifaligi. Darslik: 7-sinf, 8–11-§ (27–43-betlar), 21-§ (75-bet), 29-§ (92-bet). */
{
const BOSW = "C. E. Bosworth, «The New Islamic Dynasties» (1996)";

sulola({
  id: "xalifalik",
  nomi: "Arab xalifaligi",
  yillar: [632, 1258],
  davr: "ilk-orta",
  tavsif: "Xalifalikni avval roshidun xalifalar, so‘ng umaviylar (661–750) va abbosiylar (750–1258) sulolalari boshqargan. Bu yerda darslikda tilga olingan xalifalar berilgan; abbosiylar Payg‘ambarning amakisi Abbos avlodlaridir.",
  davlat: ["arab-xalifaligi"],
  b: [{ sinf: 7, bet: [27, 28, 29, 33, 35, 38, 43, 46, 75, 92] }],
  test: [{ sinf: 7, mavzu: 8 }, { sinf: 7, mavzu: 10 }, { sinf: 7, mavzu: 11 }, { sinf: 7, mavzu: 12 }],
  taxtlar: [
    { id: "roshidun", nomi: "Roshidun xalifalar (Madina)" },
    { id: "umaviy", nomi: "Umaviylar (Damashq)" },
    { id: "abbosiy", nomi: "Abbosiylar (Bag‘dod)" },
  ],
  bogliq: [
    { id: "tohiriylar", izoh: "Tohir ibn Husayn Ma’munni taxtga chiqarishda yordam bergani uchun 821-yilda Xuroson noibi bo‘lgan" },
    { id: "somoniylar", izoh: "Ma’mun Somonxudot nabiralarini Movarounnahr viloyatlariga noib qilgan" },
    { id: "xorazmshohlar", izoh: "xalifa Nosir Jaloliddin Manguberdiga qarshi qo‘shin yuborgan" },
  ],
  shaxslar: [
    {
      id: "abubakr", ism: "Abu Bakr",
      taxt: [{ t: "roshidun", yildan: 632, yilgacha: 634, joy: "Madina" }],
      ish: ["Muhammad (s.a.v.) vafotidan keyin uning eng yaqin safdoshi sifatida birinchi xalifa (o‘rinbosar) deb e’lon qilingan"],
      b: [{ sinf: 7, bet: 27 }],
    },
    {
      id: "muoviya", ism: "Muoviya I",
      taxt: [{ t: "umaviy", yildan: 661, yilgacha: 680, joy: "Damashq" }],
      ish: ["Umaviylar sulolasining asoschisi", "673-yilda uning farmoni bilan Ubaydulloh ibn Ziyod Amudaryodan o‘tib, Buxoroga yurish qilgan"],
      b: [{ sinf: 7, bet: 28 }],
    },
    {
      id: "sulaymon", ism: "Sulaymon ibn Abdulmalik",
      taxt: [{ t: "umaviy", yildan: 715, yilgacha: 717, joy: "Damashq", tashqi: { yildan: BOSW, yilgacha: BOSW } }],
      ish: ["Uning davrida Qutayba ibn Muslim o‘z askarlari tomonidan o‘ldirilgan"],
      b: [{ sinf: 7, bet: 29 }],
    },
    {
      id: "umar2", ism: "Umar ibn Abdulaziz",
      taxt: [{ t: "umaviy", yildan: 717, yilgacha: 719, joy: "Damashq" }],
      ish: ["Bo‘ysundirilgan xalqlar bilan kelishish siyosatini yuritgan", "Yangi yerlarni zabt etishni to‘xtatish va moliyaviy islohot o‘tkazish haqida farmon bergan"],
      b: [{ sinf: 7, bet: 33 }],
    },
    {
      id: "marvon2", ism: "Marvon II",
      taxt: [{ t: "umaviy", yildan: 744, yilgacha: 750, joy: "Damashq" }],
      ish: ["Umaviylarning so‘nggi xalifasi", "Abu Muslim qo‘zg‘oloni natijasida Damashq olinib, taxtdan ag‘darilgan"],
      b: [{ sinf: 7, bet: 38 }],
    },
    {
      id: "abbos", ism: "Abbos ibn Abdulmuttalib",
      ish: ["Muhammad (s.a.v.)ning amakisi; abbosiylar sulolasi nomi undan olingan"],
      b: [{ sinf: 7, bet: 38 }],
    },
    {
      id: "abdulloh", ism: "Abdulloh ibn Abbos", ota: "abbos",
      ish: ["Abbosning o‘g‘li"],
      tashqi: { shaxs: BOSW },
      izoh: "Darslikda tilga olinmagan; Muhammad ibn Ali «Abbosning evarasi» deyilgani uchun oraliq avlod sifatida qo‘shildi.",
    },
    {
      id: "aliibnabdulloh", ism: "Ali ibn Abdulloh", ota: "abdulloh",
      ish: ["Muhammad ibn Alining otasi"],
      tashqi: { shaxs: BOSW },
    },
    {
      id: "muhammadali", ism: "Muhammad ibn Ali", ota: "aliibnabdulloh",
      ish: ["Umaviylarni Payg‘ambar avlodini qirishda ayblab, xalifalik uchun kurash boshlagan"],
      b: [{ sinf: 7, bet: 38 }],
      izoh: "Darslikda «Abbosning evarasi» deyilgan.",
    },
    {
      id: "saffoh", ism: "Abul Abbos Saffoh", ota: "muhammadali",
      taxt: [{ t: "abbosiy", yildan: 750, yilgacha: 754 }],
      ish: ["Abbosiylardan birinchi xalifa; Marvon II ag‘darilgach taxtga ko‘tarilgan"],
      b: [{ sinf: 7, bet: 38 }],
      tashqi: { ota: BOSW },
    },
    {
      id: "mansur", ism: "Mansur", ota: "muhammadali",
      taxt: [{ t: "abbosiy", yildan: 754, yilgacha: 775, joy: "Bag‘dod", tashqi: { yildan: BOSW, yilgacha: BOSW } }],
      ish: ["Davrida 755-yilda Abu Muslim xalifa buyrug‘i bilan o‘ldirilgan", "775-yilda Muqanna qo‘zg‘oloniga qarshi Movarounnahrga katta qo‘shin yuborgan"],
      b: [{ sinf: 7, bet: [35, 39] }],
      tashqi: { ota: BOSW },
    },
    {
      id: "mahdiy", ism: "Mahdiy", ota: "mansur",
      taxt: [{ t: "abbosiy", yildan: 775, yilgacha: 785, joy: "Bag‘dod", tashqi: { yildan: BOSW, yilgacha: BOSW } }],
      ish: ["Mansurning o‘g‘li, Horun ar-Rashidning otasi"],
      tashqi: { shaxs: BOSW },
    },
    {
      id: "horun", ism: "Horun ar-Rashid", ota: "mahdiy", vaf: 809,
      taxt: [{ t: "abbosiy", yildan: 786, yilgacha: 809, joy: "Bag‘dod" }],
      ish: ["Vafotidan keyin o‘g‘illari Ma’mun va Amin o‘rtasida 809–813-yillarda taxt uchun kurash boshlangan"],
      b: [{ sinf: 7, bet: 43 }],
      tashqi: { ota: BOSW },
    },
    {
      id: "amin", ism: "Amin", ota: "horun",
      taxt: [{ t: "abbosiy", yildan: 809, yilgacha: 813, joy: "Bag‘dod" }],
      ish: ["Xalifalik markazidagi arablar uni taxtga ko‘targan", "813-yilda Ma’mun tarafdorlari Bag‘dodni olgach, taxtdan ayrilgan"],
      b: [{ sinf: 7, bet: 43 }],
    },
    {
      id: "mamun", ism: "Ma’mun", ota: "horun",
      taxt: [{ t: "abbosiy", yildan: 813, yilgacha: 833, joy: "Bag‘dod" }],
      ish: ["Xuroson noibi; Rofe ibn Lays qo‘zg‘olonini bostirishda Somonxudot nabiralaridan yordam so‘ragan", "Tohir ibn Husayn boshliq xurosonliklar yordamida 813-yilda xalifa bo‘lgan; Tohirni 821-yilda Xuroson noibi qilgan", "Davrida Bag‘doddagi «Bayt ul-hikma»da al-Xorazmiy faoliyat ko‘rsatgan"],
      b: [{ sinf: 7, bet: [37, 43, 92] }],
    },
    {
      id: "mutazid", ism: "Mu’tazid",
      taxt: [{ t: "abbosiy", yildan: 892, yilgacha: 902, joy: "Bag‘dod" }],
      ish: ["Safforiy Amr ibn Laysga Movarounnahr ustidan hukm yuritish farmonini berib, uni Ismoil Somoniyga qarshi gijgijlagan"],
      b: [{ sinf: 7, bet: 46 }],
      izoh: "Horun ar-Rashid avlodi; oraliq avlodlar darslikda yo‘q, shuning uchun alohida ko‘rsatilgan.",
    },
    {
      id: "nosir", ism: "Nosir",
      taxt: [{ t: "abbosiy", yildan: 1180, yilgacha: 1225, joy: "Bag‘dod", tashqi: { yildan: BOSW, yilgacha: BOSW } }],
      ish: ["Jaloliddin Manguberdining kuchayishidan xavfsirab, unga qarshi 20 ming qo‘shin yuborgan; qo‘shin Basra yonida yengilgan"],
      b: [{ sinf: 7, bet: 75 }],
      izoh: "Alohida ko‘rsatilgan.",
    },
  ],
});
}
