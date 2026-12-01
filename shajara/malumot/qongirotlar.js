/* Qo‘ng‘irotlar (Xiva xonligi). Darslik: 8-sinf, 24-§ (86–90-betlar); 9-sinf, 17–20-§ (91, 113-betlar); 10-sinf (29, 99–101-betlar). */
{
const BOSW = "C. E. Bosworth, «The New Islamic Dynasties» (1996)";

sulola({
  id: "qongirotlar",
  nomi: "Qo‘ng‘irotlar",
  yillar: [1770, 1920],
  davr: "xonliklar",
  tavsif: "O‘zbeklarning qo‘ng‘irot qabilasidan chiqqan sulola. 1770–1804-yillarda inoq unvonida, 1804-yildan xon sifatida Xiva xonligini boshqargan (1920-yilgacha).",
  davlat: ["xiva-xonligi"],
  b: [{ sinf: 8, bet: [86, 87, 88, 89, 90] }, { sinf: 9, bet: [91, 113] }, { sinf: 10, bet: [29, 99, 100, 101] }],
  test: [{ sinf: 8, mavzu: 24 }, { sinf: 9, mavzu: 17 }, { sinf: 10, mavzu: 9 }, { sinf: 10, mavzu: 16 }],
  taxtlar: [{ id: "xiva", nomi: "Xiva xonligi" }],
  bogliq: [
    { id: "arabshohiylar", izoh: "chingiziy bo‘lmagani uchun qo‘ng‘irotlar dastlab taxtda arabshohiy «soxta xon»larni saqlagan" },
    { id: "mangitlar", izoh: "Muhammad Amin inoq Doniyolbiy huzurida panoh topgan; 1806-yilgi Xiva–Buxoro urushi" },
  ],
  shaxslar: [
    {
      id: "aminiinoq", ism: "Muhammad Amin inoq", vaf: 1790,
      taxt: [{ t: "xiva", yildan: 1770, yilgacha: 1790, joy: "Xiva", izoh: "inoq unvonida" }],
      ish: ["1761-yilda inoq bo‘lgan (9-sinf: 1762-yildan otaliq)", "Turkmanlardan yengilib, Buxoroda Doniyolbiy huzuriga ketgan", "1770-yilda qaytib, turkmanlarni Xivadan quvgan – qo‘ng‘irotlar hukmronligi boshlangan", "Mamlakatda nisbiy osoyishtalik o‘rnatgan"],
      b: [{ sinf: 8, bet: [86, 87, 88] }, { sinf: 9, bet: 91 }],
    },
    {
      id: "avaz", ism: "Avaz inoq", ota: "aminiinoq", vaf: 1804,
      taxt: [{ t: "xiva", yildan: 1790, yilgacha: 1804, joy: "Xiva", izoh: "inoq unvonida" }],
      ish: ["Davrida xonlik iqtisodiy jihatdan mustahkamlangan"],
      b: [{ sinf: 8, bet: 88 }],
    },
    {
      id: "eltuzar", ism: "Eltuzarxon", ota: "avaz", vaf: 1806,
      taxt: [{ t: "xiva", yildan: 1804, yilgacha: 1806, joy: "Xiva" }],
      ish: ["1804-yilda o‘zini xon deb e’lon qilgan – qo‘ng‘irotlar sulolasi rasman o‘rnatilgan sana", "1806-yilda Xiva–Buxoro urushida halok bo‘lgan"],
      b: [{ sinf: 8, bet: [55, 88] }],
    },
    {
      id: "rahim1", ism: "Muhammad Rahimxon I", ota: "avaz", vaf: 1825,
      taxt: [{ t: "xiva", yildan: 1806, yilgacha: 1825, joy: "Xiva" }],
      ish: ["Eltuzarxonning ukasi", "Turkman qabilalarini, 1811-yilda qoraqalpoqlarni bo‘ysundirib, xonlikni birlashtirgan", "1809-yilda tilla tangalar zarb ettirgan; zarbxona va bojxona tashkil etgan", "Oliy Kengash va Kichik Kengash ta’sis etgan; ichkilikni taqiqlagan"],
      b: [{ sinf: 8, bet: [88, 89] }],
    },
    {
      id: "olloquli", ism: "Olloqulixon", ota: "rahim1", vaf: 1842,
      taxt: [{ t: "xiva", yildan: 1825, yilgacha: 1842, joy: "Xiva" }],
      ish: ["Muhammad Rahimxon I ning katta o‘g‘li", "Yangi kanallar qazdirgan; Toshhovli saroyi, madrasa, karvonsaroy qurdirgan", "Xiva atrofiga 6250 metrli tashqi devor qurdirgan", "Turkman va qoraqalpoq qo‘zg‘olonlarini bostirgan; Pahlavon Mahmud maqbarasiga dafn etilgan"],
      b: [{ sinf: 8, bet: [89, 90, 124] }, { sinf: 9, bet: 70 }],
    },
    {
      id: "rahimquli", ism: "Rahimqulixon", ota: "olloquli",
      taxt: [{ t: "xiva", yildan: 1842, yilgacha: 1845, joy: "Xiva", tashqi: { yildan: BOSW, yilgacha: BOSW } }],
      ish: ["Olloqulixonning o‘g‘li va vorisi"],
      tashqi: { shaxs: BOSW },
    },
    {
      id: "amin", ism: "Muhammad Aminxon", ota: "rahim1", vaf: 1855,
      taxt: [{ t: "xiva", yildan: 1845, yilgacha: 1855, joy: "Xiva", tashqi: { yildan: BOSW } }],
      ish: ["Kaltaminor va Muhammad Aminxon madrasasini qurdirgan", "Ichan qal‘ada keng ko‘lamli qurilishlar olib borgan", "1855-yilda Saraxs yonidagi jangda halok bo‘lgan"],
      b: [{ sinf: 8, bet: 97 }, { sinf: 9, bet: 113 }],
      tashqi: { ota: BOSW },
      izoh: "1855–1856-yillarda qisqa muddat Abdullaxon va Qutlug‘murodxon hukm surgan (darslikda yo‘q).",
    },
    {
      id: "saidmuhammad", ism: "Said Muhammadxon", ota: "rahim1",
      taxt: [{ t: "xiva", yildan: 1856, yilgacha: 1864, joy: "Xiva", tashqi: { yildan: BOSW, yilgacha: BOSW } }],
      ish: ["1859-yilda qoraqalpoqlar qo‘zg‘olonini bostirgan"],
      b: [{ sinf: 8, bet: 112 }],
      tashqi: { ota: BOSW },
    },
    {
      id: "rahim2", ism: "Muhammad Rahimxon II", ota: "saidmuhammad", vaf: 1910,
      taxt: [{ t: "xiva", yildan: 1864, yilgacha: 1910, joy: "Xiva" }],
      ish: ["1873-yilda Rossiya qo‘shinlari Xivani egallab, xonlik Rossiya vassaliga aylangan"],
      b: [{ sinf: 10, bet: [29, 99] }],
      tashqi: { ota: BOSW },
    },
    {
      id: "asfandiyor", ism: "Asfandiyorxon", ota: "rahim2", vaf: 1918,
      taxt: [{ t: "xiva", yildan: 1910, yilgacha: 1918, joy: "Xiva" }],
      ish: ["Otasi vafot etgach, imperiya hukumati yordamida taxtni egallagan", "1917-yilda Yosh xivaliklar talabi bilan Majlis tuzilgan", "1918-yilda Junaydxon uyushtirgan suiqasdda o‘ldirilgan"],
      b: [{ sinf: 10, bet: [99, 100] }],
    },
    {
      id: "saidabdulla", ism: "Said Abdullaxon", ota: "rahim2",
      taxt: [{ t: "xiva", yildan: 1918, yilgacha: 1920, joy: "Xiva" }],
      ish: ["Asfandiyorxonning akasi; amalda hokimiyat Junaydxon qo‘lida bo‘lgan", "1920-yilda taxtdan voz kechgan – Xiva xonligining so‘nggi xoni; Xorazm Xalq Sovet Respublikasi tuzilgan"],
      b: [{ sinf: 10, bet: [100, 101] }],
    },
  ],
});
}
