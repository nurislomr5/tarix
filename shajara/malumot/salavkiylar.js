/* Makedoniyalik Aleksandr va salavkiylar. Darslik: 6-sinf (2017), 32–33-§ (124–132-betlar). */
{
const MANBA = "Arrian, «Aleksandr yurishlari»; Encyclopaedia Iranica";

sulola({
  id: "salavkiylar",
  nomi: "Aleksandr va salavkiylar",
  yillar: [-336, -64],
  davr: "qadimgi",
  tavsif: "Makedoniyalik Aleksandr O‘rta Osiyoni bosib olgan (mil. avv. 329–327). U vafot etgach, saltanat uch qismga bo‘lingan; O‘rta Osiyo lashkarboshi Salavk asos solgan Salavkiylar davlati (Suriya) tarkibiga kirgan.",
  davlat: ["aleksandr", "salavkiylar"],
  b: [{ sinf: 6, bet: [124, 125, 126, 127, 128, 129, 130, 132] }],
  test: [{ sinf: 6, mavzu: 32 }, { sinf: 6, mavzu: 33 }],
  taxtlar: [
    { id: "makedon", nomi: "Makedoniya podsholigi va Aleksandr saltanati" },
    { id: "salavkiy", nomi: "Salavkiylar davlati (Suriya)" },
  ],
  bogliq: [
    { id: "ahamoniylar", izoh: "Aleksandr ahamoniylarning oxirgi shohi Doro III ni yenggan" },
    { id: "yunon-baqtriya", izoh: "mil. avv. 250-yilda Baqtriya salavkiylardan ajralib chiqqan" },
  ],
  shaxslar: [
    {
      id: "filipp", ism: "Filipp II",
      ish: ["Makedoniya podshosi, Aleksandrning otasi"],
      tashqi: { shaxs: MANBA },
      izoh: "O‘zbekiston tarixi darsligida tilga olinmagan.",
    },
    {
      id: "aleksandr", ism: "Makedoniyalik Aleksandr", ota: "filipp", vaf: -323, juft: ["ravshanak"],
      taxt: [{ t: "makedon", yildan: -336, yilgacha: -323 }],
      ish: ["Mil. avv. 336-yilda Makedoniya podshosi bo‘lgan; ustozi – faylasuf Aristotel", "Mil. avv. 334-yildan Sharqqa yurib, ahamoniylar saltanatini tugatgan", "Mil. avv. 329-yilda Maroqandani egallagan; Spitamen boshchiligidagi qo‘zg‘olonga duch kelgan", "Aleksandriya Esxata (Chekka Aleksandriya) va boshqa shaharlarga asos solgan", "So‘g‘d zodagoni Oksiartning qizi Ravshanakka uylangan", "Mil. avv. 323-yilda vafot etgan; saltanati uch qismga bo‘lingan"],
      b: [{ sinf: 6, bet: [124, 125, 126, 127, 128, 129] }],
      tashqi: { ota: MANBA },
    },
    {
      id: "ravshanak", ism: "Ravshanak", ayol: true, juft: ["aleksandr"],
      ish: ["So‘g‘d zodagoni Oksiartning qizi; Aleksandr unga uylangan"],
      b: [{ sinf: 6, bet: 127 }],
    },
    {
      id: "salavk", ism: "Salavk I", vaf: -281,
      taxt: [{ t: "salavkiy", yildan: -312, yilgacha: -281, joy: "Bobil" }],
      ish: ["Aleksandrning lashkarboshilaridan; Bobil (Suriya davlati) hukmdori bo‘lgan", "O‘rta Osiyoni satrap boshqaradigan alohida viloyatlar – satrapliklarga ajratgan", "O‘g‘li Antioxni Sharqiy viloyatlarga noib qilib tayinlagan"],
      b: [{ sinf: 6, bet: [129, 130, 132] }],
    },
    {
      id: "antiox", ism: "Antiox I", ota: "salavk",
      taxt: [{ t: "salavkiy", yildan: -280, yilgacha: -261 }],
      ish: ["Avval Sharqiy viloyatlarga noib bo‘lgan", "Ulkan davlatni 20 yilga yaqin boshqargan; davrida So‘g‘diyona, Baqtriya va Marg‘iyonada tinch hayot tiklangan"],
      b: [{ sinf: 6, bet: [129, 132] }],
    },
  ],
});
}
