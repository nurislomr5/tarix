/** Darslik mundarijalari (6–11-sinf). 6-sinfdan faqat O‘rta Osiyo tarixi mavzulari olingan. Savollari tayyor mavzular savollar/ papkasida. */

/** "1 Nomi" yoki "1-2 Nomi" satrlaridan bob yasaydi; qoʻshimcha — "-§" yoki "-mavzu" */
const bob = (nomi, satrlar, qoshimcha = "-§") => ({
  nomi,
  mavzular: satrlar
    .trim()
    .split("\n")
    .map((s) => {
      const m = s.trim().match(/^(\d+)(-\d+)?\s+(.+)$/);
      if (!m) throw new Error("notoʻgʻri satr: " + s);
      return { raqam: Number(m[1]), belgi: `${m[1]}${m[2] ?? ""}${qoshimcha}`, nomi: m[3] };
    }),
});

window.SINFLAR = [
  {
    sinf: 6,
    davr: "Eng qadimgi davr – milodiy III asr",
    boblar: [
      bob("Eng qadimgi tuzum", `
        1 Qadimgi tarix – taraqqiyotning boshlanishi
        2 Eng qadimgi odamlarning rivojlanish bosqichlari
        3 Urug‘chilik jamiyati
        4 Eneolit va bronza davri
        5 Temir davriga o‘tishda O‘rta Osiyoning rivojlanishi`),
      bob("O‘rta Osiyodagi ilk davlatlar", `
        19 O‘zbekiston hududidagi ilk davlatlar
        20 Zardushtiylik`),
      bob("Mil. avv. VI – milodiy III asrlarda O‘rta Osiyo", `
        31 O‘rta Osiyoda ahamoniylar hukmronligi
        32 O‘rta Osiyo xalqlarining yunon-makedon istilochilariga qarshi kurashi
        33 Salavkiylar davlati va Yunon-Baqtriya podsholigi
        34 Qadimgi Xorazm, Qang‘ va Davan davlati
        35 Kushon davlati
        36 Buyuk Ipak yo‘li`),
    ],
  },
  {
    sinf: 7,
    davr: "IV – XVI asrlar",
    boblar: [
      bob("O‘rta asrlarda yerga egalik qilish munosabatlari", `
        1 Ijtimoiy-iqtisodiy o‘zgarishlar
        2 Ilk o‘rta asrlarda Xorazm, Xioniylar, Kidariylar davlatlari
        3 Eftallar davlati. Eftallar davrida ijtimoiy-iqtisodiy va madaniy hayot
        4 O‘rta Osiyo xalqlari Turk xoqonligi davrida
        5 G‘arbiy turk xoqonligi
        6 Mahalliy hokimliklarning tashkil topishi
        7 VI–VII asrlarda madaniy hayot`),
      bob("Arab xalifaligi davrida Movarounnahr", `
        8 Movarounnahrda Arab xalifaligining o‘rnatilishi
        9 Movarounnahrda Islom dinining yoyilishi
        10 Xalifalikka qarshi xalq noroziligi
        11 Abbosiylar davrida Xuroson va Movarounnahr`),
      bob("Movarounnahrda mustaqil davlatlar", `
        12 Qarluqlar, o‘g‘uzlar, tohiriylar
        13 Somoniylar
        14 Somoniylar davrida ijtimoiy-iqtisodiy hayot
        15 G‘aznaviylar
        16 Qoraxoniylar
        17 Xorazm davlati va uning yuksalishi
        18 Xorazmshoh va Chingizxon munosabatlari
        19 Muhammad Xorazmshohning mamlakat mudofaasiga oid tadbirlari va uning oqibati
        20 Jaloliddin Manguberdining Xorazm taxtiga o‘tirishi
        21 Jaloliddin Manguberdi – mohir sarkarda
        22 Jaloliddin Manguberdi – Vatan qahramoni
        23 Chig‘atoy ulusining tashkil topishi
        24 Ijtimoiy-iqtisodiy hayot
        25 Etnik jarayonlar va o‘zbek xalqining shakllanishi`),
      bob("Ajdodlarimizning ilmiy merosi", `
        26 Movarounnahr va Xorazmning madaniy hayoti
        27 Adabiyot
        28 Diniy bilimlarning rivojlanishi
        29 Me’morchilik, san’at va musiqa`),
      bob("Amir Temur va temuriylar davri", `
        30 XIV asrning o‘rtalarida Movarounnahrda ijtimoiy-siyosiy vaziyat
        31 Amir Temur – markazlashgan davlat asoschisi
        32 Amir Temur saltanatida davlat boshqaruvi va harbiy tizim
        33 Amir Temurning tashqi siyosati
        34 Amir Temurning jahon tarixida tutgan o‘rni
        35 Temuriylar davridagi siyosiy jarayonlar
        36 Mirzo Ulug‘bekning hukmronligi davrida Movarounnahr
        37 Temuriylar saltanatining inqirozga yuz tutishi
        38 Ijtimoiy-iqtisodiy taraqqiyot va bunyodkorlik`),
      bob("XIV–XV asrlarda fan va madaniyat", `
        39 Ta’lim tizimi
        40 Aniq fanlarning rivojlanishi
        41 Adabiyot
        42 Tasviriy san’at`),
    ],
  },
  {
    sinf: 8,
    davr: "XV asr oxiri – XIX asr o‘rtalari",
    boblar: [
      bob("Movarounnahr va Xurosondagi siyosiy vaziyat", `
        1 Dashti Qipchoqdagi siyosiy vaziyat
        2 Movarounnahr va Xurosondagi siyosiy vaziyat
        3 Zahiriddin Muhammad Bobur va Muhammad Shayboniyxon munosabatlari
        4 Movarounnahr va Xurosonda shayboniylar hukmronligining o‘rnatilishi`),
      bob("Buxoro xonligi va Buxoro amirligi", `
        5 Buxoro xonligining tashkil topishi
        6 Abdullaxon II davrida Buxoro xonligining yuksalishi
        7 Buxoro xonligida ashtarxoniylar sulolasi hukmronligining o‘rnatilishi
        8 Buxoro xonligida markaziy hokimiyatning zaiflashuvi
        9 Buxoro xonligida davlat boshqaruvi
        10 Buxoro xonligida harbiy ish
        11 Buxoro xonligida ijtimoiy-iqtisodiy hayot
        12 Buxoro xonligining tashqi siyosati
        13 Buxoro xonligida madaniy hayot
        14 Buxoro amirligining tashkil topishi
        15 Amirlikda markaziy hokimiyatning mustahkamlanishi
        16 Buxoro amirligida davlat boshqaruvi
        17 Buxoro amirligida harbiy ish
        18 Buxoro amirligida ijtimoiy-iqtisodiy hayot
        19 Amirlik shaharlari. Ichki va tashqi savdo
        20 Buxoro amirligining tashqi siyosati
        21 Buxoro amirligida madaniy hayot`),
      bob("Xiva xonligi", `
        22 Xiva xonligining tashkil topishi
        23 XVII – XVIII asrning birinchi yarmida xonlikdagi siyosiy ahvol
        24 Xiva xonligida qo‘ng‘irotlar sulolasi hukmronligining o‘rnatilishi
        25 Xiva xonligida davlat boshqaruvi
        26 Xiva xonligida ijtimoiy-iqtisodiy hayot. Shaharlar hayoti
        27 Xiva xonligining tashqi siyosati
        28 Xiva xonligida madaniy hayot
        29 Xiva xonligi tarixi bo‘yicha manbalar
        30 XVI – XIX asrning birinchi yarmida qoraqalpoqlar
        31 Qoraqalpoqlarda madaniy va ma’naviy hayot`),
      bob("Qo‘qon xonligi", `
        32 Qo‘qon xonligining tashkil topishi
        33 XVIII asr ikkinchi yarmi – XIX asr birinchi yarmida Qo‘qon xonligida siyosiy ahvol
        34 Qo‘qon xonligida davlat boshqaruvi
        35 Qo‘qon xonligida harbiy ish
        36 Qo‘qon xonligida ijtimoiy-iqtisodiy hayot
        37 Qo‘qon xonligining tashqi siyosati
        38 Qo‘qon xonligida madaniy hayot
        39 Qo‘qon xonligida ta’lim
        40 O‘zbek davlatlarining taraqqiyotda orqada qolish sabablari va oqibatlari`),
    ],
  },
  {
    sinf: 9,
    davr: "XV asr oxiri – XIX asr",
    boblar: [
      bob("XV asr oxiri – XVI asr boshlarida Turon", `
        1-2 Qipchoq dashti va Movarounnahrdagi siyosiy vaziyat
        3 Movarounnahrda Shayboniy hukmronligining o‘rnatilishi
        4 Shayboniylar davrida davlat boshqaruvi
        5 Shayboniylar davrida ijtimoiy-iqtisodiy hayot
        6 Shayboniylar davrida ichki va tashqi savdo
        7 Shayboniylar davrida madaniy hayot
        8 Shayboniylar davri me’morchiligi
        9 Shayboniylarning tashqi siyosati`),
      bob("Ashtarxoniylar va mang‘itlar sulolasi", `
        10 Ashtarxoniylarning hukmronlik davri
        11 Ashtarxoniylar davrida davlat boshqaruvi va tashqi siyosat
        12 Ashtarxoniylar davrida ijtimoiy-iqtisodiy hayot
        13 Ashtarxoniylar davrida me’morchilik va ta’lim
        14 Mang‘itlar boshqaruvi davri
        15 Mang‘itlar davrida ijtimoiy-iqtisodiy hayot
        16 Mang‘itlar davrida ilm-fan va madaniyat`),
      bob("Qo‘ng‘irotlar boshqaruvi", `
        17 Xiva xonligining tashkil topishi
        18 Tashqi siyosat
        19 Qo‘ng‘irotlar davrida ijtimoiy-iqtisodiy hayot
        20 Qo‘ng‘irotlar davrida Xiva me’morchiligi`),
      bob("XVI–XIX asrlarda qoraqalpoqlar", `
        21 XVI – XIX asrning birinchi yarmida qoraqalpoqlar
        22 Qoraqalpoqlarning qo‘shni xalqlar bilan munosabatlari
        23 Qoraqalpoqlarning turmush tarzi
        24 Qoraqalpoqlarning madaniy hayoti
        25 Qoraqalpoqlarning milliy kiyimlari`),
      bob("Minglar hukmronligi davri", `
        26 Minglar hukmronligi davrida siyosat
        27 Qo‘qon xonligida davlat boshqaruvi
        28 Qo‘qon xonligida ijtimoiy-iqtisodiy hayot
        29 Qo‘qon xonligida kiyinish madaniyati
        30 Ichki va tashqi savdo. Soliq tizimi
        31 Qo‘qon xonligida ta’lim va madaniyat
        32 Qo‘qon adabiy muhiti
        33 Qo‘qon xonligining tashqi siyosati
        34 O‘zbek davlatlarining harbiy salohiyati
        35 Turkistonning uch xonlikka bo‘linib ketishi va uning oqibatlari
        36 O‘zbek davlatlari tarixi bo‘yicha manbalar`),
    ],
  },
  {
    sinf: 10,
    davr: "XIX asr o‘rtalari – XX asr oxiri",
    boblar: [
      bob("Rossiya imperiyasi davri", `
        1 Bosqin arafasida Buxoro amirligi, Qo‘qon va Xiva xonliklari
        2 Rossiya imperiyasining O‘rta Osiyoga yurishi va Turkiston general-gubernatorligi
        3 Buxoro amirligi va Xiva xonligining Rossiya imperiyasi vassaliga aylanishi
        4 Turkiston o‘lkasida siyosiy-ma’muriy boshqaruv tizimi
        5 Turkistonda Rossiya imperiyasiga qarshi milliy-ozodlik harakatlari
        6 Birinchi jahon urushining boshlanishi va uning Turkistonga ta’siri
        7 Turkistonda 1916-yilgi qo‘zg‘olonning boshlanishi
        8 XIX asr ikkinchi yarmi – XX asr boshlarida Buxoro amirligi
        9 XIX asr ikkinchi yarmi – XX asr boshlarida Xiva xonligi
        10 XIX asr ikkinchi yarmi – XX asr boshlarida qoraqalpoqlar madaniyati
        11 Turkistonda jadidchilik harakati
        12 Jadidchilik harakati namoyandalari va ularning faoliyati
        13 Turkistonda ilm-fan va madaniyat`, "-mavzu"),
      bob("1917–1924-yillar", `
        14 Turkiston o‘lkasi 1917-yil fevral–oktyabr oralig‘ida
        15 Yosh buxoroliklar faoliyati va Buxoro amirligining tugatilishi
        16 Xiva xonligining tugatilishi
        17 Turkiston muxtoriyati
        18 Turkiston o‘lkasida sovet hokimiyati boshqaruv tizimining o‘rnatilishi
        19 Turkiston ASSR, BXSR va XXSRda sovet hokimiyatiga qarshi qurolli harakatlar
        20 O‘rta Osiyoda hududiy chegaralanish`, "-mavzu"),
      bob("O‘zbekiston SSR", `
        21 O‘zbekiston SSRning tashkil topishi
        22 Sovet hokimiyati islohotlarining mohiyati. Industrlashtirish siyosati
        23 O‘zbekistonda sovet hokimiyati yuritgan madaniy siyosat
        24 Sovet hokimiyatining O‘zbekistondagi qatag‘onlik siyosati
        25 O‘zbekiston Ikkinchi jahon urushi yillarida
        26 O‘zbekistonliklarning frontdagi jasorati va qahramonliklari
        27 O‘zbekiston fani va madaniyati g‘alaba uchun xizmatda
        28 O‘zbekiston xalq xo‘jaligining urushdan keyingi yillardagi rivojlanishi
        29 1980–1990-yillarda O‘zbekiston
        30 Ijtimoiy-siyosiy faollik va mustaqillik sari intilishning kuchayishi`, "-mavzu"),
    ],
  },
  {
    sinf: 11,
    davr: "1991-yildan – mustaqillik davri",
    boblar: [
      bob("Mustaqillik va ijtimoiy-siyosiy islohotlar", `
        1 O‘zbekiston Respublikasi mustaqilligining qo‘lga kiritilishi
        2 O‘zbekiston Respublikasi milliy davlatchiligining shakllanishi va rivojlanishi`, "-mavzu"),
      bob("Fuqarolik jamiyati", `
        3 Fuqarolik jamiyati g‘oyasining rivojlanish tarixi
        4 O‘zbekistonda fuqarolik jamiyati rivojlanishining asosiy bosqichlari`, "-mavzu"),
      bob("Iqtisodiy islohotlar va ijtimoiy siyosat", `
        5 O‘zbek modelining ishlab chiqilishi. Iqtisodiy islohotlarning boshlanishi
        6 Ishlab chiqarish salohiyatining oshirilishi va jahon iqtisodiyotiga integratsiya
        7 Ijtimoiy siyosat va uning amalga oshirilish bosqichlari`, "-mavzu"),
      bob("Etnik va konfessiyalararo munosabatlar", `
        8 O‘zbekistonda millatlararo munosabatlar va bag‘rikenglik
        9 O‘zbekistonda konfessiyalararo munosabatlar`, "-mavzu"),
      bob("Ta’lim, ilm-fan va sport", `
        10 Umumiy va o‘rta maxsus ta’lim tizimi
        11 Oliy ta’lim va undan keyingi ta’limning takomillashtirilishi
        12 O‘zbekistonda ilm-fan
        13 O‘zbekistonda jismoniy tarbiya va sportning rivojlanishi
        14 O‘zbekistonda yoshlar siyosati`, "-mavzu"),
      bob("Ma’naviy va madaniy taraqqiyot", `
        15 Ma’naviy va tarixiy merosning tiklanishi
        16 O‘zbekistonda madaniyat va san’at`, "-mavzu"),
      bob("Tashqi siyosat va hamkorlik", `
        17 Tashqi siyosiy faoliyatning shakllanishi va ustuvor yo‘nalishlari
        18 Markaziy Osiyo mamlakatlari bilan o‘zaro hamkorlik
        19 Rossiya, Xitoy va AQSh bilan o‘zaro munosabatlar
        20 Yaponiya, Hindiston va Koreya Respublikasi bilan aloqalar
        21 BMT doirasidagi faoliyat va tinchlikparvar tashqi siyosat
        22 Mintaqaviy tashkilotlar doirasida ko‘ptomonlama hamkorlik`, "-mavzu"),
    ],
  },
];

