import type { QuestionGroup, QuestionItem } from '../types/exam';

export const TOTAL_EXAM_DURATION_SECONDS = 25 * 60; // 25 menit sesuai dokumen PDF sumber

export const QUESTION_GROUPS: QuestionGroup[] = [
  {
    id: 'teks-1',
    slideIndex: 0,
    label: 'Teks 1',
    questionRangeLabel: 'Soal 1–5',
    stimulusType: 'paragraf',
    stimulusTitle: 'Arsitektur Vernakular Nusantara dan Adaptasi Iklim Tropis',
    instruction:
      'Bacalah tulisan berikut untuk menjawab soal 01 s.d. 05, kemudian jawablah setiap soal dengan tepat.',
    source: 'Disusun ulang untuk latihan HOTS SNBT 2027 (inspirasi arsitektur Nusantara)',
    language: 'id-ID',
    motivationQuote:
      'Jangan takut soal panjang, takutlah kalau yang panjang cuma daftar mantan tapi pemahaman bacaannya pendek!',
    paragraphs: [
      {
        id: 't1-p1',
        sentences: [
          {
            number: 1,
            text: 'Kepiawaian arsitek adat Nusantara dalam merancang hunian tidak hanya bertumpu pada estetika visual, melainkan juga pada ketahanan struktural menghadapi iklim tropis lembap.',
          },
          {
            number: 2,
            text: 'Salah satu wujudnya adalah rumah panggung berbahan kayu ulin dan bambu yang diwariskan melalui tradisi lisan para tukang senior kepada generasi penerus.',
          },
          {
            number: 3,
            text: 'Bangunan yang mengintegrasikan orientasi angin silang dan konstruksi sambungan pasak kayu tanpa paku dari wilayah pesisir tersebut mampu meredam guncangan gempa bumi secara optimal.',
          },
          {
            number: 4,
            text: 'Meskipun demikian, prinsip rekayasa tradisional itu tetap bertahan, terutama pada tata ruang yang diyakini memiliki kesucian religius oleh masyarakat setempat.',
          },
          {
            number: 5,
            text: 'Selain itu, karena dokumentasi teknisnya jarang dibukukan secara sistematis, pengetahuan rancang bangun tersebut umumnya bersifat anonim.',
          },
        ],
      },
      {
        id: 't1-p2',
        sentences: [
          {
            number: 6,
            text: 'Masing-masing kampung adat di Indonesia memiliki ciri khas konstruksi atapnya sendiri-sendiri.',
          },
          {
            number: 7,
            text: 'Fenomena tersebut dikenal sebagai tipologi adaptif, yakni rancangan bangunan yang menyesuaikan karakter lahan, arah angin muson, serta ketersediaan material lokal, misalnya bambu petung di Jawa Barat dan kayu ulin di Kalimantan.',
          },
          {
            number: 8,
            text: 'Pada masa lampau, para perancang vernakular yang tinggal di wilayah pesisir maupun pegunungan, belum menguasai perangkat simulasi termal untuk mengukur efisiensi ventilasi bangunan.',
          },
          {
            number: 9,
            text: 'Kendati demikian, warisan arsitektur tersebut tetap menjadi rujukan penting bagi pengembangan bangunan rendah karbon pada masa depan.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 1,
        groupId: 'teks-1',
        type: 'multiple-choice',
        competency: 'Keefektifan Kalimat',
        language: 'id-ID',
        prompt: 'Kalimat manakah yang merupakan perbaikan paling efektif untuk kalimat (6)?',
        options: [
          {
            key: 'A',
            text: 'Masing-masing kampung adat di Indonesia memiliki ciri khas konstruksi atapnya.',
          },
          {
            key: 'B',
            text: 'Tiap-tiap kampung-kampung adat di Indonesia memiliki ciri khas konstruksi atap tersendiri.',
          },
          {
            key: 'C',
            text: 'Masing-masing kampung adat di Indonesia memiliki ciri khas konstruksi atapnya sendiri-sendiri.',
          },
          {
            key: 'D',
            text: 'Tiap-tiap kampung adat di Indonesia masing-masing memiliki ciri khas konstruksi atapnya sendiri.',
          },
          {
            key: 'E',
            text: 'Setiap kampung adat di Indonesia memiliki ciri khas konstruksi atapnya.',
          },
        ],
        correctAnswer: 'E',
        irt: { a: 1.35, b: 0.45, c: 0.2, level: 'Menengah' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Kalimat (6) berbunyi: "Masing-masing kampung adat di Indonesia memiliki ciri khas konstruksi atapnya sendiri-sendiri."',
            coreProblem:
              'Terdapat dua ketidakefektifan: penggunaan kata "masing-masing" yang langsung diikuti nomina "kampung adat" (dalam kaidah baku, kata "masing-masing" tidak mendahului nomina secara langsung) serta pleonasme ganda dengan frasa "sendiri-sendiri".',
            reasoningSteps: [
              'Ganti penentu distribusi "Masing-masing" sebelum nomina dengan "Setiap" atau "Tiap-tiap".',
              'Pastikan tidak ada pengulangan bentuk jamak pada nomina (hindari "Tiap-tiap kampung-kampung").',
              'Hapus frasa mubazir "sendiri-sendiri" karena makna pembedaan antarwilayah sudah terwakili oleh kata "Setiap" dan klitika "-nya".',
            ],
            correctJustification:
              'Opsi E ("Setiap kampung adat di Indonesia memiliki ciri khas konstruksi atapnya.") paling ringkas, baku menurut Tata Bahasa Baku Bahasa Indonesia (TBBBI), dan bebas dari pleonasme.',
            distractorNotes: [
              'A salah karena masih menempatkan "masing-masing" langsung di depan nomina "kampung adat".',
              'B salah karena jamak ganda ("Tiap-tiap kampung-kampung").',
              'C sama persis dengan kalimat asal yang masih pleonastis.',
              'D salah karena menumpuk tiga penanda distribusi sekaligus ("Tiap-tiap", "masing-masing", dan "sendiri").',
            ],
          },
          gacor: {
            keyCue: 'Waspadai pasangan terlarang "Masing-masing + [Kata Benda]" dan ekor "sendiri-sendiri".',
            eliminationTrick:
              'Coret langsung opsi yang punya "masing-masing kampung", pengulangan kata benda setelah "tiap-tiap", serta "sendiri-sendiri". Tersisa opsi E dalam hitungan 5 detik!',
            fastReadingTip:
              'Ingat rumus cepat SNBT: "Setiap" = boleh ketemu nomina; "Masing-masing" = berdiri sendiri (tanpa nomina langsung di belakangnya).',
            snbtTrapWarning:
              'Banyak siswa merasa opsi D terdengar "enak diucapkan", padahal bahasa lisan sering menumpuk kata penegas yang ilegal dalam bahasa tulis baku.',
          },
        },
      },
      {
        id: 2,
        groupId: 'teks-1',
        type: 'multiple-choice',
        competency: 'Diksi & Ketepatan Kata',
        language: 'id-ID',
        prompt: 'Penggunaan kata atau pasangan kata yang *kurang tepat* terdapat pada ...',
        options: [
          { key: 'A', text: 'kalimat (1).' },
          { key: 'B', text: 'kalimat (2).' },
          { key: 'C', text: 'kalimat (4).' },
          { key: 'D', text: 'kalimat (5).' },
          { key: 'E', text: 'kalimat (7).' },
        ],
        correctAnswer: 'A',
        irt: { a: 1.55, b: 0.95, c: 0.2, level: 'Sulit' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Kalimat (1) memuat konstruksi konjungsi korelatif: "... *tidak hanya* bertumpu pada estetika visual, *melainkan juga* pada ketahanan struktural ..."',
            coreProblem:
              'Pasangan konjungsi korelatif pada kalimat (1) tidak sesuai kaidah kebakuan karena mencampurkan pengingkaran predikat ("tidak") dengan korelat pengingkaran nomina ("melainkan").',
            reasoningSteps: [
              'Identifikasi kata pengingkar pada klausa pertama kalimat (1): "tidak hanya".',
              'Cek pasangannya: "tidak hanya ..." wajib berpasangan dengan "tetapi juga ...", sedangkan "bukan hanya ..." wajib berpasangan dengan "melainkan juga ...".',
              'Verifikasi kalimat (2), (4), (5), dan (7): seluruh pilihan kata, termasuk "adalah", "Meskipun demikian", "Selain itu", "karena", "yakni", dan "misalnya", sudah tepat secara sintaksis dan semantis.',
            ],
            correctJustification:
              'Kalimat (1) harus diperbaiki menjadi "tidak hanya ..., tetapi juga ..." (atau ubah menjadi "bukan hanya ..., melainkan juga ...").',
            distractorNotes: [
              'B (kalimat 2): "Salah satu wujudnya adalah ..." tepat untuk kalimat definisi/identitas.',
              'C (kalimat 4): "Meskipun demikian," tepat sebagai konjungsi antarkalimat pertentangan.',
              'D (kalimat 5): "Selain itu," dan "karena" digunakan secara efektif dan logis.',
              'E (kalimat 7): "yakni" dan "misalnya" tepat untuk memerinci istilah dan contoh.',
            ],
          },
          gacor: {
            keyCue: 'Cek dua pasangan sejati korelatif: TIDAK ↔ TETAPI, BUKAN ↔ MELAINKAN.',
            eliminationTrick:
              'Jangan cuma mencari kata tidak baku atau bahasa gaul! Di level HOTS, kesalahan sering tersembunyi pada pasangan kata sambung yang "selingkuh" seperti "tidak hanya ... melainkan juga".',
            fastReadingTip:
              'Saat melihat kata "tidak hanya" atau "bukan hanya", langsung lompati mata ke setelah koma untuk memastikan pasangannya serasi.',
            snbtTrapWarning:
              'Opsi E sering dipilih siswa karena curiga dengan kata "yakni" dan "misalnya" dalam satu kalimat, padahal keduanya memiliki fungsi berbeda (definisi vs contoh).',
          },
        },
      },
      {
        id: 3,
        groupId: 'teks-1',
        type: 'short-number',
        competency: 'PUEBI/EYD V & Tanda Baca',
        language: 'id-ID',
        prompt:
          'Penggunaan tanda koma yang *salah* terdapat pada kalimat nomor .... (Tuliskan jawaban Anda dengan angka saja!)',
        inputHint: 'Contoh format: 5',
        correctAnswer: '8',
        irt: { a: 1.65, b: 1.25, c: 0.02, level: 'HOTS Tinggi' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Kalimat (8) berbunyi: "Pada masa lampau, para perancang vernakular yang tinggal di wilayah pesisir maupun pegunungan, belum menguasai perangkat simulasi termal untuk mengukur efisiensi ventilasi bangunan."',
            coreProblem:
              'Terdapat tanda koma tunggal di antara subjek yang panjang dan predikat kalimat.',
            reasoningSteps: [
              'Tandai keterangan waktu awal: "Pada masa lampau," → koma pertama ini BENAR sesuai EYD V karena keterangan berada di awal kalimat.',
              'Tentukan subjek kalimat: "para perancang vernakular yang tinggal di wilayah pesisir maupun pegunungan".',
              'Tentukan predikat kalimat: "belum menguasai".',
              'Sesuai kaidah EYD V, tanda koma tidak boleh dipakai untuk memisahkan subjek dan predikat, sepanjang apa pun subjeknya (kecuali terdapat aposisi yang diapit sepasang koma).',
            ],
            correctJustification:
              'Tanda koma setelah kata "pegunungan" pada kalimat (8) melanggar struktur sintaksis subjek–predikat sehingga kalimat 8 adalah jawaban yang benar.',
          },
          gacor: {
            keyCue: 'Scan subjek panjang yang diikuti koma tunggal sebelum kata kerja/negasi ("belum", "tidak", "telah", "merupakan").',
            eliminationTrick:
              'Abaikan koma di belakang konjungsi awal kalimat ("Meskipun demikian,", "Selain itu,", "Pada masa lampau,", "Kendati demikian,") karena hampir selalu benar. Fokuskan radar ke koma yang "menggantung" di tengah kalimat.',
            fastReadingTip:
              'Baca kalimat tanpa koma: jika sebelum koma = SIAPA dan sesudah koma = MELAKUKAN APA, koma tersebut 100% ilegal!',
            snbtTrapWarning:
              'Otak sering menambahkan jeda napas setelah subjek panjang sehingga kita merasa koma di sana wajar. Padahal jeda lisan ≠ tanda koma tulis.',
          },
        },
      },
      {
        id: 4,
        groupId: 'teks-1',
        type: 'multiple-choice',
        competency: 'Kalimat Inti & Struktur',
        language: 'id-ID',
        prompt: 'Manakah yang paling tepat sebagai kalimat inti dari kalimat (3)?',
        options: [
          {
            key: 'A',
            text: 'Bangunan mengintegrasikan orientasi angin silang dan konstruksi sambungan pasak.',
          },
          {
            key: 'B',
            text: 'Bangunan mampu meredam guncangan gempa bumi.',
          },
          {
            key: 'C',
            text: 'Orientasi angin silang dan sambungan pasak kayu meredam gempa.',
          },
          {
            key: 'D',
            text: 'Bangunan dari wilayah pesisir tersebut meredam secara optimal.',
          },
          {
            key: 'E',
            text: 'Bangunan yang mengintegrasikan orientasi angin silang mampu meredam.',
          },
        ],
        correctAnswer: 'B',
        irt: { a: 1.5, b: 0.75, c: 0.2, level: 'Sulit' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Kalimat (3): "Bangunan [yang mengintegrasikan orientasi angin silang dan konstruksi sambungan pasak kayu tanpa paku dari wilayah pesisir tersebut] mampu meredam guncangan gempa bumi [secara optimal]."',
            coreProblem:
              'Menemukan klausa inti (S–P–O) dengan memangkas seluruh perluasan atributif subjek (klausa relatif "yang ...") dan keterangan cara.',
            reasoningSteps: [
              'Kata "yang" membuka perluasan subjek hingga "tersebut", sehingga seluruh bagian dalam kurung siku pertama hanya berfungsi memperjelas kata "Bangunan".',
              'Inti subjek: "Bangunan".',
              'Inti predikat: "mampu meredam" (verba transitif yang membutuhkan objek).',
              'Inti objek: "guncangan gempa bumi".',
              'Bagian "secara optimal" merupakan keterangan cara yang dapat dihilangkan tanpa merusak inti makna.',
            ],
            correctJustification:
              'Kalimat inti yang mempertahankan struktur S–P–O utama secara utuh adalah "Bangunan mampu meredam guncangan gempa bumi." (Opsi B).',
            distractorNotes: [
              'A salah karena mengangkat perluasan anak kalimat ("yang mengintegrasikan ...") sebagai predikat utama.',
              'C salah karena mengubah isi perluasan menjadi subjek baru.',
              'D salah karena menghilangkan objek wajib bagi verba transitif "meredam" dan masih menyisakan keterangan.',
              'E salah karena masih membawa perluasan "yang ..." dan tidak menyertakan objek.',
            ],
          },
          gacor: {
            keyCue: 'Kurung dan coret apa pun yang mulai dari "yang ..." sampai ketemu predikat utama!',
            eliminationTrick:
              'Hapus klausa "yang mengintegrasikan ... tersebut" → langsung terbaca "Bangunan mampu meredam guncangan gempa bumi secara optimal." Buang keterangan "secara optimal" → ketemu B!',
            fastReadingTip:
              'Kalimat inti tidak pernah membawa kata "yang", tidak pernah membawa keterangan cara ("secara ..."), dan wajib punya Objek kalau predikatnya berawalan me- transitif.',
            snbtTrapWarning:
              'Opsi A adalah jebakan nomor satu karena mengambil klausa terpanjang yang terlihat "penting", padahal ia hanyalah atribut penjelas subjek.',
          },
        },
      },
      {
        id: 5,
        groupId: 'teks-1',
        type: 'multiple-choice',
        competency: 'Diksi & Ketepatan Kata',
        language: 'id-ID',
        prompt:
          'Satu kata yang paling tepat menggantikan frasa *yang diyakini memiliki kesucian religius* dalam kalimat (4) adalah ....',
        options: [
          { key: 'A', text: 'arkais' },
          { key: 'B', text: 'profan' },
          { key: 'C', text: 'mistis' },
          { key: 'D', text: 'sakral' },
          { key: 'E', text: 'klenik' },
        ],
        correctAnswer: 'D',
        irt: { a: 1.25, b: 0.3, c: 0.2, level: 'Menengah' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Kalimat (4): "... terutama pada tata ruang *yang diyakini memiliki kesucian religius* oleh masyarakat setempat."',
            coreProblem:
              'Menentukan padanan leksikal tunggal (kondensasi frasa) yang paling akurat secara semantik dan sesuai konteks budaya/keagamaan.',
            reasoningSteps: [
              'Telaah komponen makna frasa: "kesucian" + "religius" (keramat, suci, dihormati dalam tradisi keagamaan).',
              'Uji makna setiap opsi menurut KBBI: sakral = suci/keramat; profan = duniawi (antonim sakral); arkais = kuno/sudah tidak lazim; mistis = bersifat gaib/tidak terjangkau akal; klenik = aktivitas perdukunan tersembunyi.',
              'Substitusikan "sakral" ke dalam kalimat (4): "... tata ruang sakral oleh masyarakat setempat" — padat, baku, dan setia pada makna asal.',
            ],
            correctJustification:
              'Kata "sakral" merupakan padanan paling presisi untuk "yang diyakini memiliki kesucian religius" karena tidak mengandung konotasi negatif ataupun pergeseran ke makna magis.',
            distractorNotes: [
              'A (arkais) bermakna kuno atau usang, tidak menyangkut kesucian.',
              'B (profan) justru berlawanan makna (berarti duniawi/tidak suci).',
              'C (mistis) berfokus pada pengalaman gaib yang melampaui nalar, bukan kesucian religius tata ruang.',
              'E (klenik) berkonotasi pejoratif (praktik perdukunan rahasia).',
            ],
          },
          gacor: {
            keyCue: 'Tangkap kata inti: "kesucian religius" = suci + keramat.',
            eliminationTrick:
              'Coret "profan" (lawan kata), "arkais" (waktu/kuno), dan "klenik" (negatif). Tinggal adu "sakral" vs "mistis" — pilih "sakral" karena konteksnya kesucian, bukan hantu/gaib!',
            fastReadingTip:
              'Biasakan membedakan pasangan makna: sakral (suci) ↔ profan (duniawi); mistis (pengalaman gaib) ↔ rasional.',
            snbtTrapWarning:
              'Banyak siswa tertukar antara "mistis" dan "sakral" karena keduanya sering muncul pada teks tradisi adat.',
          },
        },
      },
    ],
  },
  {
    id: 'teks-2',
    slideIndex: 1,
    label: 'Teks 2',
    questionRangeLabel: 'Soal 6–10',
    stimulusType: 'paragraf-rumpang',
    stimulusTitle: 'Eksodus Talenta Digital dan Peluang *Brain Circulation*',
    instruction:
      'Bacalah tulisan berikut untuk menjawab soal 06 s.d. 10, kemudian jawablah setiap soal dengan tepat.',
    source: 'Disusun ulang untuk latihan HOTS SNBT 2027 (opini ekonomi digital)',
    language: 'id-ID',
    motivationQuote:
      'Otak boleh *loading*, tetapi jangan sampai kehabisan kuota berpikir pas ketemu soal rumpang!',
    paragraphs: [
      {
        id: 't2-p1',
        sentences: [
          {
            number: 1,
            text: 'Belakangan ini wacana eksodus talenta kecerdasan buatan asal Indonesia ke pusat teknologi global semakin ramai diperbincangkan di ruang publik.',
          },
          {
            number: 2,
            text: 'Isu tersebut **menyebar luas** di kalangan mahasiswa sains dan perekayasa perangkat lunak melalui berbagai forum diskusi daring.',
          },
          {
            number: 3,
            text: 'Perdebatan kian menajam ketika sejumlah pengamat **mempertanyakan** daya saing ekosistem riset domestik serta risiko terjadinya *brain drain* jangka panjang.',
          },
          {
            number: 4,
            text: 'Fenomena ini mencerminkan kegelisahan intelektual generasi muda terhadap keterbatasan insentif karier di bidang teknologi mutakhir.',
          },
          {
            number: 5,
            text: 'Sektor industri nasional dinilai belum mampu **mempengaruhi** arah riset global karena terbatasnya kolaborasi antara kampus dan dunia usaha.',
          },
          {
            number: 6,
            text: 'Dalam ranah pendanaan inovasi, misalnya, pemangkasan anggaran riset terapan memicu kekhawatiran bahwa kemandirian teknologi dalam negeri akan semakin tertinggal.',
          },
          {
            number: 7,
            text: 'Kompleksitas persoalan struktural itu pun mendorong sebagian lulusan terbaik memilih merintis karier **di luar negeri**, baik di perusahaan rintisan multinasional maupun lembaga riset ternama.',
          },
        ],
      },
      {
        id: 't2-p2',
        sentences: [
          {
            number: 8,
            text: 'Dinamika tersebut sesungguhnya menyimpan dua potensi berlawanan, [...].',
          },
          {
            number: 9,
            text: 'Apabila para talenta itu kembali ke tanah air sambil membawa jejaring modal serta alih pengetahuan, migrasi mereka justru dapat mengubah *brain drain* menjadi *brain circulation* yang produktif.',
          },
          {
            number: 10,
            text: '[...], apabila migrasi itu berlangsung permanen tanpa transfer pengetahuan, arus keluar tenaga ahli **terampil** dapat menggerus daya saing bangsa karena Indonesia masih menghadapi defisit peneliti unggul.',
          },
          {
            number: 11,
            text: 'Padahal, kondisi inilah yang selama ini memperlebar kesenjangan produktivitas ekonomi antara negara berkembang dan pusat inovasi dunia.',
          },
          {
            number: 12,
            text: 'Di samping itu, kelemahan perlindungan kekayaan intelektual, birokrasi hibah yang kaku, serta minimnya **insentif** pajak membuat ruang tumbuh bagi peneliti lokal belum kunjung optimal.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 6,
        groupId: 'teks-2',
        type: 'multiple-choice',
        competency: 'Kohesi & Koherensi',
        language: 'id-ID',
        prompt: 'Frasa *kondisi inilah* pada kalimat (11) paling tepat merujuk pada ....',
        options: [
          {
            key: 'A',
            text: 'keberhasilan mengubah *brain drain* menjadi *brain circulation*',
          },
          {
            key: 'B',
            text: 'lemahnya perlindungan kekayaan intelektual dan birokrasi hibah',
          },
          {
            key: 'C',
            text: 'kepergian seluruh lulusan terbaik untuk menempuh studi pascasarjana',
          },
          {
            key: 'D',
            text: 'defisit peneliti unggul yang diperparah oleh migrasi permanen tanpa alih pengetahuan',
          },
          {
            key: 'E',
            text: 'keterbatasan kolaborasi antara perguruan tinggi dan perusahaan rintisan global',
          },
        ],
        correctAnswer: 'D',
        irt: { a: 1.45, b: 0.85, c: 0.2, level: 'Sulit' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Kalimat (11): "Padahal, *kondisi inilah* yang selama ini memperlebar kesenjangan produktivitas ekonomi antara negara berkembang dan pusat inovasi dunia."',
            coreProblem:
              'Menentukan rujukan anaforis terdekat yang menjadi sebab logis melebarnya kesenjangan produktivitas ekonomi.',
            reasoningSteps: [
              'Periksa kalimat tepat sebelumnya, yakni kalimat (10): "... apabila migrasi itu berlangsung permanen tanpa transfer pengetahuan, arus keluar tenaga ahli terampil dapat menggerus daya saing bangsa karena Indonesia masih menghadapi defisit peneliti unggul."',
              'Kata penghubung "Padahal," pada kalimat (11) menunjukkan kontradiksi/penegasan atas kondisi negatif yang baru saja disebutkan pada kalimat (10).',
              'Rujukan yang paling utuh dan koheren bukanlah salah satu potongan sempitnya saja, melainkan gabungan krisis defisit peneliti unggul dan migrasi permanen tanpa transfer pengetahuan.',
            ],
            correctJustification:
              'Opsi D merangkum secara presisi inti proposisi negatif pada kalimat (10) yang dirujuk oleh frasa "kondisi inilah".',
            distractorNotes: [
              'A justru merupakan skenario positif pada kalimat (9), tidak mungkin memperlebar kesenjangan.',
              'B disebutkan sesudah kalimat (11) (bersifat kataforis di kalimat 12), bukan rujukan "inilah".',
              'C melakukan overgeneralisasi ("seluruh lulusan") dan menggeser fokus dari migrasi kerja ke studi.',
              'E mengacu secara terpisah pada kalimat (5), bukan anteseden langsung kalimat (11).',
            ],
          },
          gacor: {
            keyCue: 'Kata tunjuk "inilah" = 90% menempel ke kalimat tepat sebelumnya (kalimat 10)!',
            eliminationTrick:
              'Buang yang arahnya positif (A), buang yang ada di kalimat sesudahnya (B), dan buang yang memakai kata ekstrem "seluruh" (C). D langsung menang mutlak!',
            fastReadingTip:
              'Cek tanda logika "Padahal, kondisi inilah..." — karena akibatnya buruk ("memperlebar kesenjangan"), penyebabnya pasti kalimat negatif terdekat.',
            snbtTrapWarning:
              'Jangan melompat terlalu jauh ke paragraf 1 hanya karena melihat istilah yang mirip dengan pernyataan opsi.',
          },
        },
      },
      {
        id: 7,
        groupId: 'teks-2',
        type: 'multiple-choice',
        competency: 'Kohesi & Koherensi',
        language: 'id-ID',
        prompt:
          'Kata penghubung yang paling tepat untuk melengkapi bagian rumpang pada awal kalimat (10) adalah ....',
        options: [
          { key: 'A', text: 'Jadi' },
          { key: 'B', text: 'Selain itu' },
          { key: 'C', text: 'Dengan demikian' },
          { key: 'D', text: 'Sedangkan' },
          { key: 'E', text: 'Akan tetapi' },
        ],
        correctAnswer: 'E',
        irt: { a: 1.4, b: 0.65, c: 0.2, level: 'Menengah' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Kalimat (9) membahas peluang positif (*brain circulation*). Kalimat (10) membahas ancaman sebaliknya (migrasi permanen menggerus daya saing bangsa).',
            coreProblem:
              'Memilih konjungsi antarkalimat yang menyatakan hubungan pertentangan sesuai kaidah posisi awal kalimat.',
            reasoningSteps: [
              'Tentukan hubungan makna: kalimat (9) = dampak produktif; kalimat (10) = dampak destruktif → hubungan PERTENTANGAN.',
              'Eliminasi konjungsi simpulan (Jadi, Dengan demikian) dan konjungsi penambahan (Selain itu).',
              'Bandingkan dua konjungsi pertentangan tersisa: "Sedangkan" adalah konjungsi intrakalimat (tidak baku di awal kalimat), sedangkan "Akan tetapi" adalah konjungsi antarkalimat yang sah di awal kalimat dan diikuti tanda koma.',
            ],
            correctJustification:
              'Opsi E ("Akan tetapi") tepat baik secara semantis (pertentangan) maupun sintaksis (konjungsi antarkalimat).',
            distractorNotes: [
              'A dan C menyatakan simpulan, bertentangan dengan pola "dua potensi berlawanan".',
              'B menyatakan penambahan informasi searah, bukan kontras.',
              'D ("Sedangkan") secara makna kontras, tetapi melanggar kaidah EYD/sintaksis karena bersifat intrakalimat.',
            ],
          },
          gacor: {
            keyCue: 'Cek dua syarat: (1) Arah makna (kontras), (2) Posisi (awal kalimat = antarkalimat).',
            eliminationTrick:
              'Kalimat 9 (+) vs Kalimat 10 (−) → langsung coret A, B, C! Lalu buang "Sedangkan" karena dia haram muncul setelah titik. Jawab E!',
            fastReadingTip:
              'Hafalkan daftar konjungsi intrakalimat terlarang di awal kalimat: sedangkan, tetapi, melainkan, dan, sehingga, lalu.',
            snbtTrapWarning:
              '"Sedangkan" adalah jebakan klasik SNBT: rasanya cocok secara makna, tetapi gugur karena melanggar posisi sintaksis.',
          },
        },
      },
      {
        id: 8,
        groupId: 'teks-2',
        type: 'multiple-choice',
        competency: 'Kohesi & Koherensi',
        language: 'id-ID',
        prompt:
          'Pernyataan yang paling tepat untuk melengkapi bagian rumpang pada akhir kalimat (8) adalah ....',
        options: [
          {
            key: 'A',
            text: 'bergantung pada sudut pandang pengamat ekonomi yang menilainya',
          },
          {
            key: 'B',
            text: 'yakni dapat mengakselerasi kemajuan riset sekaligus melemahkan kapasitas SDM nasional',
          },
          {
            key: 'C',
            text: 'sehingga pemerintah wajib membatasi seluruh mobilitas pelajar ke luar negeri',
          },
          {
            key: 'D',
            text: 'terutama berkaitan dengan perbedaan gaya hidup antara negara maju dan berkembang',
          },
          {
            key: 'E',
            text: 'yang membuktikan bahwa talenta lokal tidak pernah berminat membangun negeri sendiri',
          },
        ],
        correctAnswer: 'B',
        irt: { a: 1.3, b: 0.4, c: 0.2, level: 'Menengah' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Kalimat (8): "Dinamika tersebut sesungguhnya menyimpan dua potensi berlawanan, [...]."',
            coreProblem:
              'Melengkapi kalimat topik paragraf kedua agar secara presisi memayungi rincian kalimat (9) dan (10).',
            reasoningSteps: [
              'Identifikasi kata kunci dalam kalimat (8): "dua potensi berlawanan".',
              'Cek kalimat (9) (potensi positif: alih pengetahuan & kemajuan produktif) dan kalimat (10) (potensi negatif: menggerus daya saing / defisit peneliti unggul).',
              'Pilih klausa yang langsung merinci kedua kutub berlawanan tersebut secara sejajar.',
            ],
            correctJustification:
              'Opsi B secara tepat dan simetris memerinci "dua potensi berlawanan" yang diuraikan pada kalimat (9) dan (10).',
            distractorNotes: [
              'A terlalu kabur dan tidak merinci isi kedua potensi.',
              'C melompat ke simpulan kebijakan ekstrem yang tidak dibahas di kalimat berikutnya.',
              'D menggeser topik ke gaya hidup, bukan produktivitas riset dan SDM.',
              'E memuat generalisasi sepihak yang bertentangan dengan kalimat (9).',
            ],
          },
          gacor: {
            keyCue: 'Frasa "dua potensi berlawanan," → cari rincian yang punya pola "X sekaligus Y" (positif vs negatif)!',
            eliminationTrick:
              'Langsung intip kalimat 9 (+) dan 10 (−). Hanya opsi B yang mengandung pasangan (+) dan (−) sejajar!',
            fastReadingTip:
              'Kalimat rumpang di akhir kalimat topik selalu harus selaras dengan "jembatan" kalimat tepat sesudahnya, bukan opini baru.',
            snbtTrapWarning:
              'Hati-hati pada opsi C dan E yang terlihat "kritis", tetapi menyempitkan atau menyalahkan satu sisi secara ekstrem.',
          },
        },
      },
      {
        id: 9,
        groupId: 'teks-2',
        type: 'multiple-choice',
        competency: 'Kohesi & Koherensi',
        language: 'id-ID',
        prompt: 'Anda perlu menambahkan kalimat berikut dalam teks tersebut.',
        insertedSentence:
          'Ketidakpastian anggaran riset tersebut juga menyulitkan perguruan tinggi mempertahankan laboratorium berstandar internasional.',
        options: [
          { key: 'A', text: 'setelah kalimat (3)' },
          { key: 'B', text: 'setelah kalimat (4)' },
          { key: 'C', text: 'setelah kalimat (5)' },
          { key: 'D', text: 'setelah kalimat (6)' },
          { key: 'E', text: 'setelah kalimat (8)' },
        ],
        correctAnswer: 'D',
        irt: { a: 1.45, b: 0.55, c: 0.2, level: 'Menengah' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Kalimat sisipan mengandung penanda kohesi anaforis spesifik: "Ketidakpastian *anggaran riset tersebut* juga menyulitkan perguruan tinggi ..."',
            coreProblem:
              'Mencocokkan rujukan leksikal kalimat sisipan dengan anteseden langsungnya di dalam alur paragraf.',
            reasoningSteps: [
              'Cari kalimat yang pertama kali memperkenalkan topik "anggaran riset".',
              'Kalimat (3) membahas perdebatan pengamat; kalimat (4) membahas insentif karier; kalimat (5) membahas kolaborasi kampus–industri.',
              'Kalimat (6) secara eksplisit membahas "pemangkasan anggaran riset terapan".',
              'Dengan menempatkan kalimat sisipan tepat setelah kalimat (6), rujukan "anggaran riset tersebut" terhubung mulus sebelum kalimat (7) merangkum "Kompleksitas persoalan struktural itu pun".',
            ],
            correctJustification:
              'Posisi paling kohesif dan koheren adalah setelah kalimat (6) (Opsi D).',
            distractorNotes: [
              'A, B, dan C gagal karena sebelum kalimat (6) belum pernah disebut kata "anggaran riset".',
              'E memecah kepaduan paragraf kedua yang sedang memaparkan dua potensi berlawanan (kalimat 8–10).',
            ],
          },
          gacor: {
            keyCue: 'Lingkari kata tunjuk "tersebut" + kata benda di depannya ("anggaran riset tersebut")!',
            eliminationTrick:
              'Cari di mana frasa "anggaran riset" muncul pertama kali di teks → langsung ketemu kalimat (6)! Letakkan tepat setelahnya.',
            fastReadingTip:
              'Untuk soal penyisipan kalimat, 80% kunci selalu terkunci oleh pronomina/pengulangan kata benda ("tersebut", "hal itu", "kondisi demikian").',
            snbtTrapWarning:
              'Jangan terkecoh oleh kata "perguruan tinggi" lalu buru-buru memilih kalimat (5) yang ada kata "kampus"—cek dulu anteseden utamanya ("anggaran riset")!',
          },
        },
      },
      {
        id: 10,
        groupId: 'teks-2',
        type: 'short-number',
        competency: 'PUEBI/EYD V & Tanda Baca',
        language: 'id-ID',
        prompt:
          'Kata bercetak tebal yang *salah* penulisannya pada teks tersebut terdapat pada kalimat nomor .... (Tuliskan jawaban Anda dengan angka saja!)',
        inputHint: 'Contoh format: 5',
        correctAnswer: '5',
        irt: { a: 1.7, b: 1.35, c: 0.02, level: 'HOTS Tinggi' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Daftar kata bercetak tebal dalam Teks 2: "menyebar luas" (kalimat 2), "mempertanyakan" (kalimat 3), "mempengaruhi" (kalimat 5), "di luar negeri" (kalimat 7), "terampil" (kalimat 10), dan "insentif" (kalimat 12).',
            coreProblem:
              'Menerapkan hukum peluluhan fonem K–T–S–P pada kata dasar yang diberi prefiks meN-.',
            reasoningSteps: [
              '"menyebar luas" (2): kata dasar "sebar" luluh menjadi "menyebar", gabungan tetap terpisah → BENAR.',
              '"mempertanyakan" (3): prefiks majemuk "memper-" bertemu "tanya" → huruf /t/ TIDAK luluh → BENAR.',
              '"mempengaruhi" (5): kata dasar "pengaruh" berawal fonem /p/ yang diikuti vokal /e/ (bukan gugus konsonan) → WAJIB luluh menjadi "memengaruhi" → SALAH.',
              '"di luar negeri" (7): preposisi penunjuk tempat ditulis terpisah → BENAR.',
              '"terampil" (10) dan "insentif" (12): keduanya merupakan bentuk baku KBBI → BENAR.',
            ],
            correctJustification:
              'Penulisan "mempengaruhi" pada kalimat (5) tidak baku karena seharusnya ditulis "memengaruhi".',
          },
          gacor: {
            keyCue: 'Cek aturan emas KPTS + Vokal setelah me-: WAJIB LULUH!',
            eliminationTrick:
              'Uji satu per satu kata bold: sebar → menyebar (✓), memper-tanya-kan (✓), pengaruh → me-mengaruhi (✗ tertulis mempengaruhi!).',
            fastReadingTip:
              'Ingat tiga kata yang paling sering salah tulis di soal SNBT: memengaruhi (bukan mempengaruhi), memesona (bukan mempesona), menyukseskan (bukan mensukseskan).',
            snbtTrapWarning:
              'Jangan terkecoh menganggap "mempertanyakan" salah; awalan "memper-" tidak meluluhkan huruf /t/, /p/, /k/, atau /s/ pada kata dasar.',
          },
        },
      },
    ],
  },
  {
    id: 'teks-3',
    slideIndex: 2,
    label: 'Teks 3',
    questionRangeLabel: 'Soal 11–15',
    stimulusType: 'paragraf',
    stimulusTitle: 'Paparan Cahaya Biru Malam Hari dan Risiko Resistensi Insulin',
    instruction:
      'Bacalah tulisan berikut untuk menjawab soal 11 s.d. 15, kemudian jawablah setiap soal dengan tepat.',
    source: 'Disusun ulang untuk latihan HOTS SNBT 2027 (sains kesehatan populer)',
    language: 'id-ID',
    motivationQuote:
      'Jawaban benar tidak datang dari *scroll* FYP tengah malam, melainkan dari penalaran tajam dan tidur cukup!',
    paragraphs: [
      {
        id: 't3-p1',
        sentences: [
          {
            number: 1,
            text: 'Resistensi insulin dan gangguan metabolisme glukosa sangat mungkin dipicu oleh paparan cahaya biru gawai secara berlebihan pada malam hari.',
          },
          {
            number: 2,
            text: 'Kebiasaan menatap layar sebelum tidur terbukti menekan produksi melatonin sekaligus diakibatkan penurunan kualitas tidur fase dalam.',
          },
          {
            number: 3,
            text: 'Gangguan ritme biologis yang berlarut-larut juga menginisiasi perubahan sekresi hormon lapar yang sebelumnya tidak disadari oleh penderita.',
          },
          {
            number: 4,
            text: 'Hormon grelin yang meningkat secara abnormal mendorong nafsu makan terhadap pangan tinggi gula dan lemak jenuh pada larut malam.',
          },
          {
            number: 5,
            text: 'Apabila pola paparan cahaya buatan ini berlangsung terus-menerus, maka tubuh akan mengalami ketidakseimbangan energi yang memperbesar peluang obesitas sentral.',
          },
          {
            number: 6,
            text: 'Kondisi metabolik ini berisiko memunculkan penyakit kronis, seperti diabetes melitus tipe 2, hipertensi, dislipidemia, dan gangguan kardiovaskular.',
          },
        ],
      },
      {
        id: 't3-p2',
        sentences: [
          {
            number: 7,
            text: 'Studi kohort yang diterbitkan dalam jurnal *Sleep Medicine Reviews* pada Mei 2024 dan melibatkan lebih dari 92.000 partisipan dewasa di 18 negara membuktikan bahwa individu yang terpapar cahaya layar lebih dari dua jam menjelang tidur berisiko 27% lebih tinggi mengalami resistensi insulin dibanding kelompok yang menghindari gawai satu jam sebelum beristirahat.',
          },
          {
            number: 8,
            text: 'Risikonya bahkan melonjak hingga 41% pada kelompok pekerja giliran malam yang kerap makan di luar jendela waktu biologis normal.',
          },
          {
            number: 9,
            text: 'Meskipun penelitian tersebut bersifat observasional, para peneliti menduga bahwa sinyal cahaya berpanjang gelombang pendek mengaburkan persepsi otak terhadap pergantian siang dan malam.',
          },
          {
            number: 10,
            text: 'Kekacauan sinyal ini akhirnya memperburuk peradangan seluler kronis serta melemahkan sensitivitas jaringan otot terhadap hormon insulin.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 11,
        groupId: 'teks-3',
        type: 'multiple-choice',
        competency: 'Keefektifan Kalimat',
        language: 'id-ID',
        prompt: 'Kata yang harus dihilangkan agar kalimat (5) menjadi efektif adalah ....',
        options: [
          { key: 'A', text: 'apabila' },
          { key: 'B', text: 'ini' },
          { key: 'C', text: 'maka' },
          { key: 'D', text: 'akan' },
          { key: 'E', text: 'yang' },
        ],
        correctAnswer: 'C',
        irt: { a: 1.3, b: 0.25, c: 0.2, level: 'Menengah' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Kalimat (5): "*Apabila* pola paparan cahaya buatan ini berlangsung terus-menerus, *maka* tubuh akan mengalami ketidakseimbangan energi ..."',
            coreProblem:
              'Pemakaian dua konjungsi sekaligus ("apabila" pada anak kalimat dan "maka" di awal induk kalimat) menyebabkan kalimat tidak memiliki induk kalimat yang mandiri (ketumpangtindihan konjungsi).',
            reasoningSteps: [
              'Identifikasi struktur kalimat majemuk bertingkat dengan anak kalimat syarat di awal.',
              'Anak kalimat sudah ditandai konjungsi subordinatif "Apabila".',
              'Setelah tanda koma, harus langsung hadir Subjek–Predikat induk kalimat ("tubuh akan mengalami ..."), bukan konjungsi "maka".',
            ],
            correctJustification:
              'Kata "maka" wajib dihilangkan agar kalimat (5) memiliki struktur induk dan anak kalimat yang baku.',
            distractorNotes: [
              'A ("apabila") diperlukan untuk menandai hubungan syarat pada klausa pertama.',
              'B ("ini") berfungsi merujuk kembali ke paparan cahaya yang dijelaskan sebelumnya.',
              'D ("akan") menandai modalitas masa depan yang sah secara makna.',
              'E ("yang") diperlukan untuk membentuk perluasan objek "ketidakseimbangan energi".',
            ],
          },
          gacor: {
            keyCue: 'Duo haram SNBT: "Jika/Apabila/Ketika/Meskipun ..., maka ..."',
            eliminationTrick:
              'Ketemu konjungsi syarat/waktu di awal kalimat lalu muncul "maka" setelah koma? Langsung tebas "maka" tanpa ragu!',
            fastReadingTip:
              'Dalam bahasa tulis baku, hapus "maka" jika anak kalimatnya sudah dibuka oleh "jika", "bila", "apabila", "kalau", atau "karena".',
            snbtTrapWarning:
              'Jangan menghapus "apabila" karena tanpa kata itu, hubungan sebab-akibat/syarat dengan kalimat sebelumnya menjadi rusak.',
          },
        },
      },
      {
        id: 12,
        groupId: 'teks-3',
        type: 'multiple-choice',
        competency: 'Pemahaman & Sintesis Bacaan',
        language: 'id-ID',
        prompt: 'Manakah pernyataan yang isinya *paling tepat dan setara* dengan kalimat (7)?',
        options: [
          {
            key: 'A',
            text: 'Sebanyak 92.000 partisipan di 18 negara terbukti mengalami resistensi insulin akibat menatap layar lebih dari dua jam.',
          },
          {
            key: 'B',
            text: 'Jurnal *Sleep Medicine Reviews* menyimpulkan bahwa menghindari gawai satu jam sebelum tidur dapat menyembuhkan resistensi insulin hingga 27%.',
          },
          {
            key: 'C',
            text: 'Studi pada Mei 2024 menunjukkan bahwa paparan cahaya layar lebih dari dua jam menjelang tidur meningkatkan risiko resistensi insulin sebesar 27% dibanding kelompok pembanding yang menghindari gawai sejam sebelum tidur.',
          },
          {
            key: 'D',
            text: 'Setiap orang dewasa yang terpapar cahaya layar sebelum tidur pasti memiliki risiko 27% lebih tinggi mengalami diabetes tipe 2.',
          },
          {
            key: 'E',
            text: 'Studi kohort terhadap lebih dari 92.000 orang membuktikan bahwa lama tidur kurang dari dua jam memicu peningkatan resistensi insulin.',
          },
        ],
        correctAnswer: 'C',
        irt: { a: 1.6, b: 1.15, c: 0.2, level: 'HOTS Tinggi' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Kalimat (7) memuat beberapa komponen informasi kunci: waktu (Mei 2024), jurnal (*Sleep Medicine Reviews*), subjek (>92.000 partisipan dewasa di 18 negara), perlakuan (>2 jam paparan layar menjelang tidur), efek (risiko 27% lebih tinggi mengalami resistensi insulin), serta pembanding (kelompok yang menghindari gawai 1 jam sebelum beristirahat).',
            coreProblem:
              'Memilih parafrase yang menjaga akurasi kausalitas, angka probabilitas ("risiko"), syarat waktu, dan kelompok pembanding tanpa distorsi.',
            reasoningSteps: [
              'Cocokkan "risiko 27% lebih tinggi" (probabilistik, BUKAN "pasti" atau "terbukti mengalami").',
              'Cocokkan pembandingnya: "menghindari gawai satu jam sebelum tidur".',
              'Cocokkan variabel bebasnya: "paparan cahaya layar lebih dari dua jam menjelang tidur" (BUKAN "lama tidur kurang dari dua jam").',
            ],
            correctJustification:
              'Opsi C mempertahankan seluruh hubungan logis, angka risiko, syarat paparan, dan pembanding secara akurat.',
            distractorNotes: [
              'A memalsukan angka probabilitas menjadi seolah seluruh 92.000 orang pasti sakit.',
              'B mengubah pencegahan/risiko menjadi klaim "menyembuhkan".',
              'D menggunakan kata mutlak "pasti" serta mengganti "resistensi insulin" menjadi "diabetes tipe 2".',
              'E menukar variabel "paparan layar >2 jam" menjadi "lama tidur <2 jam".',
            ],
          },
          gacor: {
            keyCue: 'Waspadai 3 jebakan parafrase: mutlak ("pasti/seluruh"), geser variabel, dan geser angka/istilah!',
            eliminationTrick:
              'Coret A ("terbukti mengalami"), B ("menyembuhkan"), D ("pasti" + "diabetes"), E ("lama tidur < 2 jam"). Hanya C yang utuh dan jujur secara data!',
            fastReadingTip:
              'Dalam soal ekuivalensi kalimat panjang, cek kata kerja modalitas ("berisiko" ≠ "pasti mengalami") sebelum mengecek angka.',
            snbtTrapWarning:
              'Angka yang persis sama ("92.000", "27%") sering dipasang di opsi pengecoh untuk menjebak pembaca yang tidak teliti memeriksa predikatnya.',
          },
        },
      },
      {
        id: 13,
        groupId: 'teks-3',
        type: 'multiple-choice',
        competency: 'Pemahaman & Sintesis Bacaan',
        language: 'id-ID',
        prompt: 'Judul yang paling tepat dan representatif untuk keseluruhan teks tersebut adalah ....',
        options: [
          { key: 'A', text: 'Bahaya Penggunaan Gawai terhadap Kesehatan Masyarakat' },
          { key: 'B', text: 'Dampak Paparan Cahaya Biru Malam Hari terhadap Risiko Resistensi Insulin' },
          { key: 'C', text: 'Peningkatan Hormon Grelin pada Pekerja Giliran Malam' },
          { key: 'D', text: 'Peran Melatonin dalam Mencegah Penyakit Kardiovaskular' },
          { key: 'E', text: 'Hasil Studi *Sleep Medicine Reviews* Mengenai Obesitas Sentral' },
        ],
        correctAnswer: 'B',
        irt: { a: 1.35, b: 0.55, c: 0.2, level: 'Menengah' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Paragraf 1 mengenalkan hubungan paparan cahaya biru gawai malam hari dengan resistensi insulin, melatonin, hormon lapar, dan obesitas. Paragraf 2 memperkuatnya dengan studi kohort tentang paparan cahaya layar menjelang tidur dan lonjakan risiko resistensi insulin.',
            coreProblem:
              'Menentukan judul yang memiliki cakupan pas (tidak terlalu luas/umum dan tidak terlalu sempit pada salah satu rincian saja).',
            reasoningSteps: [
              'Identifikasi topik utama yang hadir di kalimat (1) paragraf 1 sekaligus di kalimat (7) & (10) paragraf 2: paparan cahaya biru malam hari → resistensi insulin.',
              'Singkirkan judul terlalu luas (tidak menyebut mekanisme spesifik seperti cahaya biru atau insulin).',
              'Singkirkan judul terlalu sempit (hanya membahas pekerja giliran malam, melatonin, atau satu detail jurnal).',
            ],
            correctJustification:
              'Opsi B secara tepat merangkum variabel sebab dan akibat utama yang mengikat kedua paragraf.',
            distractorNotes: [
              'A terlalu umum; tidak menjelaskan spesifikasi cahaya biru maupun resistensi insulin.',
              'C hanya memuat detail kecil dari kalimat (4) dan (8).',
              'D menggeser fokus ke penyakit kardiovaskular yang hanya muncul sebagai contoh di kalimat (6).',
              'E mempersempit teks menjadi sekadar laporan satu jurnal tentang obesitas sentral.',
            ],
          },
          gacor: {
            keyCue: 'Rumus judul gacor: Gabungkan kata kunci kalimat pertama (1) + benang merah kalimat terakhir (10)!',
            eliminationTrick:
              'Kalimat (1) punya "cahaya biru malam hari" + "resistensi insulin". Kalimat (10) kembali ke "hormon insulin". Langsung pilih B!',
            fastReadingTip:
              'Judul ideal tidak boleh seperti payung kebesaran (A) dan tidak boleh seperti catatan kaki yang terlalu sempit (C, D, E).',
            snbtTrapWarning:
              'Judul yang memuat istilah ilmiah keren seperti "Hormon Grelin" atau "Kardiovaskular" sering menipu padahal cuma contoh pendukung.',
          },
        },
      },
      {
        id: 14,
        groupId: 'teks-3',
        type: 'multiple-choice',
        competency: 'Diksi & Ketepatan Kata',
        language: 'id-ID',
        prompt:
          'Kata yang paling tepat untuk menggantikan kata *diakibatkan* pada kalimat (2) adalah ....',
        options: [
          { key: 'A', text: 'disebabkan' },
          { key: 'B', text: 'dikarenakan' },
          { key: 'C', text: 'mengakibatkan' },
          { key: 'D', text: 'terjadi' },
          { key: 'E', text: 'mengakibatkan oleh' },
        ],
        correctAnswer: 'C',
        irt: { a: 1.25, b: 0.35, c: 0.2, level: 'Menengah' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Kalimat (2): "Kebiasaan menatap layar sebelum tidur terbukti *menekan* produksi melatonin sekaligus *diakibatkan* penurunan kualitas tidur fase dalam."',
            coreProblem:
              'Ketidaksesuaian diatesis (aktif vs pasif) merusak kesejajaran predikat dan membalik logika sebab-akibat kalimat.',
            reasoningSteps: [
              'Cek predikat pertama: "menekan" (verba aktif transitif, dengan subjek penyebab "Kebiasaan menatap layar").',
              'Konjungsi "sekaligus" menuntut predikat kedua sejajar secara gramatikal (aktif) maupun logis (kebiasaan menatap layar adalah PENYEBAB, bukan akibat).',
              'Ubah pasif "diakibatkan" menjadi verba aktif transitif "mengakibatkan".',
            ],
            correctJustification:
              'Opsi C ("mengakibatkan") memulihkan kesejajaran paralel dan arah kausalitas kalimat (2).',
            distractorNotes: [
              'A ("disebabkan") dan B ("dikarenakan") tetap pasif dan tidak baku tanpa preposisi "oleh", sekaligus membalik hubungan sebab-akibat.',
              'D ("terjadi") adalah verba intransitif sehingga tidak dapat langsung mengikat objek "penurunan kualitas tidur".',
              'E ("mengakibatkan oleh") tidak gramatikal karena verba aktif transitif tidak diikuti preposisi "oleh".',
            ],
          },
          gacor: {
            keyCue: 'Lihat "sekaligus": kiri aktif ("menekan"), kanan WAJIB aktif ("mengakibatkan")!',
            eliminationTrick:
              'Coret semua bentuk pasif (A, B), buang yang salah preposisi (E), buang intransitif (D). Tersisa C!',
            fastReadingTip:
              'Tanya arah panahnya: Menatap layar → penurunan kualitas tidur. Karena panah ke kanan, pakai "mengakibatkan" (me-), bukan "diakibatkan" (di-).',
            snbtTrapWarning:
              'Opsi B ("dikarenakan") sangat sering dipakai dalam bahasa sehari-hari padahal bukan bentuk baku efektif menurut kaidah EYD/KBBI.',
          },
        },
      },
      {
        id: 15,
        groupId: 'teks-3',
        type: 'multiple-choice',
        competency: 'Diksi & Ketepatan Kata',
        language: 'id-ID',
        prompt: 'Kata *menginisiasi* dalam kalimat (3) seharusnya ...',
        options: [
          { key: 'A', text: 'dibiarkan saja (sudah tepat).' },
          { key: 'B', text: 'dihilangkan.' },
          { key: 'C', text: 'diikuti kata bahwa.' },
          { key: 'D', text: 'diganti kata memicu.' },
          { key: 'E', text: 'diganti kata menggagas.' },
        ],
        correctAnswer: 'D',
        irt: { a: 1.55, b: 1.05, c: 0.2, level: 'Sulit' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Kalimat (3): "Gangguan ritme biologis yang berlarut-larut juga *menginisiasi* perubahan sekresi hormon lapar yang sebelumnya tidak disadari oleh penderita."',
            coreProblem:
              'Ketepatan kolokasi dan nuansa makna (konotasi agensi sadar vs proses fisiologis tak sadar).',
            reasoningSteps: [
              'Menurut KBBI, "menginisiasi" bermakna merintis atau melakukan tindakan awal secara sengaja/terencana (umumnya dilakukan oleh subjek manusia atau lembaga terhadap suatu program/proyek).',
              'Subjek kalimat (3) adalah "Gangguan ritme biologis" (bukan agen berkesadaran) dan objeknya adalah respons fisiologis tubuh.',
              'Kata "memicu" (menggerakkan/menyebabkan terjadinya reaksi) jauh lebih tepat secara ilmiah untuk menggambarkan proses biologis maupun hormonal.',
            ],
            correctJustification:
              'Opsi D ("diganti kata memicu") paling sesuai dengan kolokasi ilmiah dan kaidah semantis bahasa Indonesia.',
            distractorNotes: [
              'A salah karena "menginisiasi" terasa janggal secara semantis untuk subjek non-agen ("gangguan").',
              'B menghilangkan predikat kalimat sehingga struktur kalimat menjadi rusak.',
              'C tidak tepat karena objeknya berupa frasa nomina ("perubahan sekresi"), bukan klausa.',
              'E ("menggagas") justru lebih kuat bermakna kesengajaan intelektual manusia (merancang gagasan).',
            ],
          },
          gacor: {
            keyCue: 'Tes logika subjek: Apakah "gangguan" punya otak untuk "menginisiasi" rapat/program?',
            eliminationTrick:
              'Tebak rasa kolokasi sains! Hormon & penyakit selalu "memicu", bukan "menginisiasi" atau "menggagas" (itu kerjaan panitia/manusia). Jawab D!',
            fastReadingTip:
              'Di soal PBM, kata yang terdengar "keren & asing" belum tentu tepat; selalu cocokkan dengan jenis subjeknya (manusia vs proses alam).',
            snbtTrapWarning:
              'Banyak siswa memilih A ("dibiarkan saja") karena kata "menginisiasi" terdengar akademis dan meyakinkan.',
          },
        },
      },
    ],
  },
  {
    id: 'teks-4',
    slideIndex: 3,
    label: 'Teks 4',
    questionRangeLabel: 'Soal 16–18',
    stimulusType: 'paragraf',
    stimulusTitle: 'Pemetaan Genom Kuno dan Evolusi Burung Endemik Wallacea',
    instruction:
      'Bacalah tulisan berikut untuk menjawab soal 16 s.d. 18, kemudian jawablah setiap soal dengan tepat.',
    source: 'Disusun ulang untuk latihan HOTS SNBT 2027 (biologi evolusi & paleontologi)',
    language: 'id-ID',
    motivationQuote:
      'Fosil aja bisa diekstraksi datanya, masa semangat belajarmu buat SNBT 2027 nggak bisa di-upgrade?',
    paragraphs: [
      {
        id: 't4-p1',
        sentences: [
          {
            number: 1,
            text: 'Para ahli biologi evolusioner mengekstraksi DNA kuno dari 48 spesimen fosil burung yang mewakili 12 spesies endemik Wallacea.',
          },
          {
            number: 2,
            text: 'Menelusuri jalur migrasi dan mengidentifikasi tingkat kekerabatan genetik antarspesies.',
          },
          {
            number: 3,
            text: 'Data molekuler tersebut kemudian dimanfaatkan untuk merekonstruksi pohon filogenetik burung kepulauan tersebut.',
          },
          {
            number: 4,
            text: 'Sebanyak 9 spesimen di antaranya diperkirakan hidup sejak kala Pleistosen Akhir ketika permukaan laut masih jauh lebih rendah.',
          },
          {
            number: 5,
            text: 'Pohon filogenetik ini merupakan pemetaan paling komprehensif yang membedakan silsilah burung darat Wallacea dari kerabatnya di kawasan Paparan Sunda dan Sahul.',
          },
          {
            number: 6,
            text: 'Pohon kekerabatan yang diuji menggunakan rentang penanggalan mulai dari 250 ribu tahun lalu hingga masa kini.',
          },
          {
            number: 7,
            text: 'Pemetaan tersebut mengungkap pola penyebaran dan kepunahan lokal akibat perubahan iklim purba yang berulang.',
          },
        ],
      },
    ],
    questions: [
      {
        id: 16,
        groupId: 'teks-4',
        type: 'multiple-choice',
        competency: 'Keefektifan Kalimat',
        language: 'id-ID',
        prompt: 'Kalimat manakah yang paling efektif sebagai penggabungan kalimat (1) dan (2)?',
        options: [
          {
            key: 'A',
            text: 'Para ahli biologi evolusioner mengekstraksi DNA kuno dari 48 spesimen fosil burung dari 12 spesies endemik Wallacea dalam menelusuri jalur migrasi dan mengidentifikasi tingkat kekerabatan genetik antarspesies.',
          },
          {
            key: 'B',
            text: 'Para ahli biologi evolusioner mengekstraksi DNA kuno dari 48 spesimen fosil burung dari 12 spesies endemik Wallacea demi menelusuri jalur migrasi dan mengidentifikasi tingkat kekerabatan genetik antar spesies.',
          },
          {
            key: 'C',
            text: 'Para ahli biologi evolusioner mengekstraksi DNA kuno dari 48 spesimen fosil burung dari 12 spesies endemik Wallacea yang bertujuan menelusuri jalur migrasi dan mengidentifikasi tingkat kekerabatan genetik antarspesies.',
          },
          {
            key: 'D',
            text: 'Para ahli biologi evolusioner mengekstraksi DNA kuno dari 48 spesimen fosil burung yang mewakili 12 spesies endemik Wallacea untuk menelusuri jalur migrasi dan mengidentifikasi tingkat kekerabatan genetik antarspesies.',
          },
          {
            key: 'E',
            text: 'Para ahli biologi evolusioner mengekstraksi DNA kuno dari 48 spesimen fosil burung dari 12 spesies endemik Wallacea agar menelusuri jalur migrasi dan mengidentifikasi tingkat kekerabatan genetik antarspesies.',
          },
        ],
        correctAnswer: 'D',
        irt: { a: 1.4, b: 0.7, c: 0.2, level: 'Sulit' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Kalimat (1) memaparkan tindakan ilmiah utama (mengekstraksi DNA kuno). Kalimat (2) adalah fragmen tujuan dari tindakan tersebut (menelusuri jalur migrasi dan mengidentifikasi kekerabatan genetik).',
            coreProblem:
              'Menghubungkan tindakan utama dan tujuan dengan konjungsi serta ejaan bentuk terikat yang baku.',
            reasoningSteps: [
              'Tentukan hubungan logis antara (1) dan (2): hubungan TUJUAN.',
              'Periksa kaidah konjungsi: "untuk" tepat diikuti langsung oleh verba aktif ("menelusuri"). Konjungsi "agar" dan "supaya" wajib diikuti klausa ber-Subjek.',
              'Periksa penulisan bentuk terikat: "antar-" wajib ditulis serangkai dengan kata berikutnya ("antarspesies", bukan "antar spesies").',
              'Periksa ketepatan informasi: "yang mewakili 12 spesies endemik Wallacea" menjaga kejelasan rujukan tanpa menumpuk dua preposisi "dari" berdekatan.',
            ],
            correctJustification:
              'Opsi D tepat secara logika hubungan tujuan, sintaksis preposisi, dan penulisan serangkai "antarspesies".',
            distractorNotes: [
              'A memakai "dalam" yang menyiratkan keterangan cara/tempat, bukan tujuan eksplisit.',
              'B memakai "demi" yang kurang lazim dalam teks ilmiah (lebih bernuansa sumpah/pengorbanan) dan salah menulis "antar spesies" secara terpisah.',
              'C memakai "yang bertujuan" yang salah rujuk seolah "Wallacea" atau "spesies" yang bertujuan menelusuri.',
              'E memakai "agar" langsung diikuti verba tanpa subjek; secara baku seharusnya "agar mereka dapat menelusuri ...".',
            ],
          },
          gacor: {
            keyCue: 'Cek 2 saringan cepat: kata sambung tujuan ("untuk" + verba) & bentuk terikat ("antarspesies" serangkai)!',
            eliminationTrick:
              'Coret B ("antar spesies" pisah!), coret E ("agar" + verba langsung!), coret C ("Wallacea yang bertujuan" → lucu!), coret A ("dalam" kurang tepat). Menang D!',
            fastReadingTip:
              'Ingat aturan ketat: "untuk" + langsung verba (✓); "agar/supaya" + WAJIB ada subjek sebelum verba!',
            snbtTrapWarning:
              'Opsi E terlihat sangat wajar di telinga sehari-hari, padahal penggunaan "agar" tanpa subjek adalah cacat sintaksis klasik.',
          },
        },
      },
      {
        id: 17,
        groupId: 'teks-4',
        type: 'multiple-choice',
        competency: 'Kalimat Inti & Struktur',
        language: 'id-ID',
        prompt: 'Kalimat (6) perlu disempurnakan dengan cara ...',
        options: [
          { key: 'A', text: 'mengganti kata *mulai dari* menjadi *sejak*.' },
          { key: 'B', text: 'menghilangkan kata *yang*.' },
          { key: 'C', text: 'mengubah *diuji* menjadi *menguji*.' },
          { key: 'D', text: 'menambahkan tanda koma setelah kata *kekerabatan*.' },
          { key: 'E', text: 'menulis *penanggalan* menjadi *penangalan*.' },
        ],
        correctAnswer: 'B',
        irt: { a: 1.5, b: 0.9, c: 0.2, level: 'Sulit' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Kalimat (6): "Pohon kekerabatan *yang* diuji menggunakan rentang penanggalan mulai dari 250 ribu tahun lalu hingga masa kini."',
            coreProblem:
              'Kehadiran konjungsi relatif "yang" sebelum satu-satunya verba ("diuji") membuat seluruh kalimat hanya berupa frasa nomina (subjek panjang tanpa predikat)!',
            reasoningSteps: [
              'Tandai fungsi sintaksis: "Pohon kekerabatan" = Subjek.',
              'Kata "yang diuji menggunakan rentang penanggalan ..." seluruhnya turun derajat menjadi perluasan subjek.',
              'Akibatnya, kalimat (6) berstatus kalimat buntung/tidak lengkap (kehilangan Predikat).',
              'Menghapus kata "yang" langsung mengembalikan "diuji" menjadi Predikat utama kalimat.',
            ],
            correctJustification:
              'Opsi B ("menghilangkan kata yang") mengubah fragmen kalimat (6) menjadi kalimat lengkap berpola S–P–K.',
            distractorNotes: [
              'A tidak memperbaiki ketiadaan predikat kalimat.',
              'C mengubah kalimat menjadi tidak logis (seolah pohon kekerabatan yang melakukan tindakan menguji) dan tetap tidak punya predikat utama karena "yang".',
              'D justru menambah kesalahan baru (koma memisahkan subjek dan perluasannya) tanpa memunculkan predikat.',
              'E merusak ejaan baku (kata dasar "tanggal" → "penanggalan").',
            ],
          },
          gacor: {
            keyCue: 'Tes cepat kalimat buntung: Tutup bagian "yang ... sampai akhir". Masih ada predikat nggak?',
            eliminationTrick:
              'Kalau "yang diuji ..." ditutup, cuma tersisa "Pohon kekerabatan." → Gak ada predikat! Obat paling instan: HAPUS "yang" (B)!',
            fastReadingTip:
              'Setiap ketemu kalimat panjang tanpa koma dan cuma punya 1 kata kerja yang didahului "yang", langsung curigai penyakit "Kalimat Tanpa Predikat".',
            snbtTrapWarning:
              'Jangan tergoda mengutak-atik ejaan atau kata depan di bagian belakang sebelum memastikan struktur dasar S–P sudah beres.',
          },
        },
      },
      {
        id: 18,
        groupId: 'teks-4',
        type: 'multiple-choice',
        competency: 'Pemahaman & Sintesis Bacaan',
        language: 'id-ID',
        prompt:
          'Ilustrasi yang paling tepat untuk melengkapi penjelasan bacaan tersebut adalah ...',
        options: [
          {
            key: 'A',
            text: 'foto close-up salah satu burung endemik Wallacea di habitat hutan tropis',
          },
          {
            key: 'B',
            text: 'bagan pohon filogenetik yang menunjukkan kekerabatan serta rentang waktu evolusi burung endemik Wallacea',
          },
          {
            key: 'C',
            text: 'ilustrasi seniman tentang kondisi hutan hujan pada era Pleistosen Akhir',
          },
          {
            key: 'D',
            text: 'tabel daftar lengkap peralatan laboratorium untuk mengekstraksi DNA kuno',
          },
          {
            key: 'E',
            text: 'peta jalur penerbangan modern melintasi wilayah Indonesia bagian timur',
          },
        ],
        correctAnswer: 'B',
        irt: { a: 1.2, b: 0.25, c: 0.2, level: 'Menengah' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Sebagian besar kalimat dalam Teks 4 (kalimat 3, 5, 6, dan 7) berpusat pada konstruksi pohon filogenetik/pohon kekerabatan yang memetakan perbedaan silsilah burung Wallacea, Sunda, dan Sahul dalam rentang waktu 250 ribu tahun.',
            coreProblem:
              'Memilih representasi visual yang paling fungsional dan langsung memperjelas gagasan ilmiah inti bacaan.',
            reasoningSteps: [
              'Hitung fokus utama teks: 4 dari 7 kalimat membahas pohon filogenetik, silsilah, serta rentang waktu penanggalan evolusi.',
              'Foto satu burung (A) atau gambar hutan purba (C) hanya bersifat dekoratif dan tidak membantu menjelaskan hubungan genetik maupun perbandingan kawasan.',
              'Daftar alat lab (D) dan peta penerbangan modern (E) keluar dari substansi utama teks.',
            ],
            correctJustification:
              'Opsi B ("bagan pohon filogenetik ...") langsung memvisualisasikan inti temuan ilmiah teks secara informatif.',
            distractorNotes: [
              'A hanya memberi gambaran fisik satu spesies tanpa data silsilah.',
              'C terlalu fokus pada latar era Pleistosen yang hanya disinggung sekilas di kalimat (4).',
              'D tidak relevan karena bacaan tidak menjelaskan prosedur teknis laboratorium.',
              'E salah konteks karena bacaan membahas migrasi evolusi burung, bukan penerbangan modern.',
            ],
          },
          gacor: {
            keyCue: 'Ilustrasi terbaik = gambar yang bisa merangkum 70%+ isi bacaan, bukan hiasan cantik!',
            eliminationTrick:
              'Kata "pohon filogenetik / kekerabatan" muncul berulang di kalimat (3), (5), dan (6). Cari opsi yang menyebutnya langsung → B!',
            fastReadingTip:
              'Saat menjawab soal ilustrasi/infografik, utamakan visual berupa bagan, diagram alur, atau peta tematik yang memuat hubungan data inti teks.',
            snbtTrapWarning:
              'Foto yang menarik secara visual (seperti foto burung indah atau ilustrasi zaman purba) sering menjadi pengecoh karena minim nilai penjelasan akademis.',
          },
        },
      },
    ],
  },
  {
    id: 'mandiri-19',
    slideIndex: 4,
    label: 'Soal 19',
    questionRangeLabel: 'Soal 19',
    stimulusType: 'mandiri',
    instruction: 'Pilihlah jawaban A, B, C, D, atau E untuk menjawab soal di bawah ini!',
    language: 'id-ID',
    motivationQuote:
      'Huruf kapital aja punya aturan tegas, masa masa depanmu di PTN impian masih digantung tanpa kepastian?',
    questions: [
      {
        id: 19,
        groupId: 'mandiri-19',
        type: 'multiple-choice',
        competency: 'PUEBI/EYD V & Tanda Baca',
        language: 'id-ID',
        prompt: 'Penulisan huruf kapital yang *tepat* menurut kaidah EYD V terdapat pada kalimat ....',
        options: [
          {
            key: 'A',
            text: 'Universitas Negeri Medan resmi membuka Program Studi Magister Linguistik Terapan pada 14 Agustus 2026 berdasarkan izin dari Kementerian Pendidikan Tinggi, Sains, dan Teknologi.',
          },
          {
            key: 'B',
            text: 'Fakultas Kedokteran Universitas tersebut menjalin kerja sama riset *biomedical engineering* dengan tiga Rumah Sakit di Kota Surabaya.',
          },
          {
            key: 'C',
            text: 'Seminar Nasional literasi digital diselenggarakan di Pulau Sumatra dengan mengundang Gubernur dan beberapa Pakar Komunikasi.',
          },
          {
            key: 'D',
            text: 'Penelitian lapangan itu berlangsung pada Hari Senin, 11 Mei 2026, di wilayah Suku Minangkabau untuk mendokumentasikan naskah kuno.',
          },
          {
            key: 'E',
            text: 'Program beasiswa tersebut ditujukan bagi pelajar berprestasi dari seluruh Kabupaten maupun Provinsi di Indonesia.',
          },
        ],
        correctAnswer: 'A',
        irt: { a: 1.65, b: 1.15, c: 0.2, level: 'HOTS Tinggi' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Soal menguji penguasaan aturan kapitalisasi EYD V: nama instansi resmi, nama program studi resmi, tanggal, jenis lembaga umum tanpa nama, nama hari, nama suku, serta jabatan tanpa nama orang.',
            coreProblem:
              'Menemukan satu kalimat yang 100% bebas dari kelebihan maupun kekurangan huruf kapital.',
            reasoningSteps: [
              'Periksa opsi A: "Universitas Negeri Medan" (nama lembaga resmi), "Program Studi Magister Linguistik Terapan" (nama resmi prodi), "14 Agustus 2026" (nama bulan), dan "Kementerian Pendidikan Tinggi, Sains, dan Teknologi" (nama instansi resmi dengan konjungsi "dan" huruf kecil) — SEMUA TEPAT.',
              'Periksa opsi B: "Universitas tersebut" dan "tiga Rumah Sakit" tidak diikuti nama diri → seharusnya "universitas tersebut" dan "tiga rumah sakit".',
              'Periksa opsi C: "literasi digital" bagian nama resmi acara (kapital), sedangkan "Gubernur" dan "Pakar Komunikasi" tidak diikuti nama diri → seharusnya huruf kecil.',
              'Periksa opsi D: "Hari" dan "Suku" bukan bagian kapital wajib → seharusnya "hari Senin" dan "suku Minangkabau".',
              'Periksa opsi E: "Kabupaten" dan "Provinsi" tidak merujuk nama geografi spesifik → seharusnya "kabupaten" dan "provinsi".',
            ],
            correctJustification:
              'Opsi A menerapkan seluruh kaidah huruf kapital EYD V secara konsisten dan tanpa satu pun pelanggaran.',
            distractorNotes: [
              'B salah kapitalisasi bentuk umum ("Universitas tersebut", "Rumah Sakit").',
              'C salah kapitalisasi jabatan/profesi tanpa nama diri ("Gubernur", "Pakar Komunikasi").',
              'D salah kapitalisasi kata pengantar jenis hari dan suku ("Hari", "Suku").',
              'E salah kapitalisasi satuan wilayah administratif umum ("Kabupaten", "Provinsi").',
            ],
          },
          gacor: {
            keyCue: 'Aturan anti-ketipu EYD V: kata jenis (hari, suku, kota, kabupaten, provinsi, rumah sakit, gubernur) WAJIB kecil kalau sendirian!',
            eliminationTrick:
              'Scan 5 detik: B ada "tiga Rumah Sakit" (✗), C ada "Gubernur" & "Pakar Komunikasi" (✗), D ada "Hari Senin" & "Suku" (✗), E ada "Kabupaten" & "Provinsi" (✗). Sisa A!',
            fastReadingTip:
              'Hafal 3 kata "kecil sejati": hari Senin, suku Minangkabau, bahasa Indonesia (kecuali di awal kalimat atau judul resmi).',
            snbtTrapWarning:
              'Opsi E tampak sangat resmi dan meyakinkan karena sering ditulis kapital di surat-surat birokrasi yang kurang tepat ejaannya.',
          },
        },
      },
    ],
  },
  {
    id: 'mandiri-20',
    slideIndex: 5,
    label: 'Soal 20',
    questionRangeLabel: 'Soal 20',
    stimulusType: 'mandiri',
    instruction: 'Pilihlah jawaban A, B, C, D, atau E untuk menjawab soal di bawah ini!',
    language: 'id-ID',
    motivationQuote:
      'Nomor terakhir, tetap fokus! Ingat, kesalahan satu huruf bisa bikin kalah tipis dari kursi impianmu!',
    questions: [
      {
        id: 20,
        groupId: 'mandiri-20',
        type: 'multiple-choice',
        competency: 'PUEBI/EYD V & Tanda Baca',
        language: 'id-ID',
        prompt: 'Kalimat manakah yang seluruh penulisan katanya *tepat* menurut KBBI dan EYD V?',
        options: [
          {
            key: 'A',
            text: 'Program pasca sarjana itu mewajibkan setiap mahasiswa menyelesaikan publikasi ilmiah di jurnal terakreditasi.',
          },
          {
            key: 'B',
            text: 'Meskipun sempat mengalami ketidakpastian, tim peneliti tetap mengubah metode eksperimen agar hasil pengujian lebih akurat.',
          },
          {
            key: 'C',
            text: 'Ia bertanggungjawab penuh atas keakuratan data yang telah diujicobakan pada dua sekolah mitra.',
          },
          {
            key: 'D',
            text: 'Para peserta lomba menulis apapun tema yang diberikan panitia dengan tetap mematuhi pedoman ejaan yang berlaku.',
          },
          {
            key: 'E',
            text: 'Setelah mengikuti pelatihan antardivisi, seluruh pegawai diminta mensosialisasikan standar operasional baru kepada rekan kerja.',
          },
        ],
        correctAnswer: 'B',
        irt: { a: 1.75, b: 1.4, c: 0.2, level: 'HOTS Tinggi' },
        explanation: {
          formal: {
            stimulusAnalysis:
              'Soal menguji lima aturan inti penulisan kata dalam EYD V: bentuk terikat (*pasca-*, *antar-*), gabungan kata dengan konfiks (*ketidakpastian*, *diujicobakan*) vs prefiks (*bertanggung jawab*), kata dasar (*mengubah*), partikel (*pun*), dan peluluhan K–T–S–P (*menyosialisasikan*).',
            coreProblem:
              'Mengidentifikasi kalimat tunggal yang bebas dari seluruh jebakan spasi dan afiksasi.',
            reasoningSteps: [
              'A salah: bentuk terikat "pasca-" wajib ditulis serangkai dengan kata berikutnya → "pascasarjana".',
              'B benar: "Meskipun" (serangkai), "ketidakpastian" (konfiks ke-...-an mengikat gabungan kata "tidak pasti" menjadi serangkai), dan "mengubah" (berasal dari kata dasar "ubah", bukan "rubah").',
              'C salah: "bertanggungjawab" hanya mendapat awalan "ber-" (bukan konfiks), sehingga wajib ditulis terpisah → "bertanggung jawab". (Catatan: "diujicobakan" sudah benar karena mendapat konfiks di-...-kan).',
              'D salah: partikel "pun" harus ditulis terpisah dari kata yang mendahuluinya → "apa pun" (kecuali 12 kata baku seperti "meskipun", "walaupun", "maupun", "adapun").',
              'E salah: fonem awal /s/ pada kata dasar "sosialisasi" wajib luluh ketika bertemu prefiks meN- → "menyosialisasikan" (meski "antardivisi" sudah benar).',
            ],
            correctJustification:
              'Opsi B menjadi satu-satunya kalimat dengan seluruh ejaan dan afiksasi kata yang tepat sesuai KBBI VI dan EYD V.',
            distractorNotes: [
              'A gagal pada penulisan bentuk terikat "pasca sarjana".',
              'C gagal pada penulisan gabungan kata berawalan tunggal "bertanggungjawab".',
              'D gagal pada partikel "apapun".',
              'E gagal pada peluluhan fonem /s/ di kata "mensosialisasikan".',
            ],
          },
          gacor: {
            keyCue: 'Cek 4 radar ejaan maut: bentuk terikat (serangkai!), KPTS+vokal (luluh!), pun (pisah!), gabung+awalan tunggal (pisah!).',
            eliminationTrick:
              'Satu detik satu salah: A "pasca sarjana" (✗), C "bertanggungjawab" (✗), D "apapun" (✗), E "mensosialisasikan" (✗). Langsung kunci B!',
            fastReadingTip:
              'Bedakan dengan tajam: "tanggung jawab" + ber- = "bertanggung jawab" (pisah), tetapi + me-...-kan = "mempertanggungjawabkan" (serangkai)!',
            snbtTrapWarning:
              'Opsi E sengaja menaruh kata benar "antardivisi" di depan supaya fokusmu lengah sebelum membaca "mensosialisasikan" di belakang.',
          },
        },
      },
    ],
  },
];

export const ALL_QUESTIONS: QuestionItem[] = QUESTION_GROUPS.flatMap((group) => group.questions);
