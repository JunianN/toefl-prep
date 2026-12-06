/*
  Bank soal TOEFL Prep.
  - Semua soal pilihan ganda menyimpan `answer` sebagai indeks (0 = opsi pertama).
  - Urutan opsi diacak saat latihan, jadi penjelasan TIDAK boleh menyebut huruf (A/B/C/D).
  - Soal error identification (written) tidak diacak: huruf mengikuti bagian yang digarisbawahi.
  Tambah soal baru cukup dengan menambah objek di array yang sesuai (id harus unik).
*/
window.TOEFL_DATA = {
  /* ───────────── STRUCTURE: Sentence Completion ───────────── */
  structure: [
    { id: "s1", skill: "conj-prep", q: "_____ the Industrial Revolution, most goods were produced by hand.",
      options: ["Before", "Because", "Although", "When it was"], answer: 0,
      explain: "Yang mengikuti adalah frasa benda (the Industrial Revolution), jadi butuh preposisi: Before. 'Because' dan 'Although' adalah konjungsi yang butuh klausa (subjek + verb)." },
    { id: "s2", skill: "clause", q: "The Amazon rainforest, _____ covers much of northern Brazil, is home to millions of species.",
      options: ["it", "which", "what", "where"], answer: 1,
      explain: "Dibutuhkan relative pronoun untuk benda yang berfungsi sebagai subjek dari 'covers': which. 'Where' menggantikan keterangan tempat, bukan subjek." },
    { id: "s3", skill: "inversion", q: "Not until the 1960s _____ widely available to the public.",
      options: ["computers were", "were computers", "computers have been", "had computers"], answer: 1,
      explain: "Kalimat yang diawali 'Not until ...' memakai inversi (auxiliary sebelum subjek): were computers." },
    { id: "s4", skill: "idiom-pair", q: "Bees communicate _____ a series of movements known as the waggle dance.",
      options: ["by means of", "by mean", "mean of", "the means"], answer: 0,
      explain: "Idiom yang benar adalah 'by means of' (dengan cara/melalui)." },
    { id: "s5", skill: "comparison", q: "The more carefully a student prepares, _____.",
      options: ["the better the results", "better results", "the results are better", "results better"], answer: 0,
      explain: "Pola double comparative: The + comparative ..., the + comparative ... → 'the better the results'." },
    { id: "s6", skill: "comparison", q: "Jupiter is _____ planet in our solar system.",
      options: ["larger", "the largest", "largest", "the most large"], answer: 1,
      explain: "Membandingkan satu benda dengan seluruh kelompok → superlative dengan 'the': the largest. 'Large' adalah kata pendek, jadi pakai -est, bukan 'most'." },
    { id: "s7", skill: "clause", q: "_____ in 1636, Harvard is the oldest institution of higher learning in the United States.",
      options: ["Founded", "It was founded", "Founding", "To found"], answer: 0,
      explain: "Reduced clause pasif (Harvard didirikan) → past participle 'Founded'. 'It was founded' membuat dua klausa tanpa konjungsi." },
    { id: "s8", skill: "verb-form", q: "The professor suggested that each student _____ a topic by Friday.",
      options: ["chooses", "choose", "chose", "will choose"], answer: 1,
      explain: "Setelah 'suggest/recommend/insist that', dipakai subjunctive: verb bentuk dasar tanpa -s → choose." },
    { id: "s9", skill: "word-form", q: "Copper is valued for _____ to conduct electricity efficiently.",
      options: ["it can", "its ability", "able", "the able"], answer: 1,
      explain: "Setelah preposisi 'for' dibutuhkan frasa benda: its ability (to conduct ...)." },
    { id: "s10", skill: "inversion", q: "Rarely _____ such a severe drought in this region.",
      options: ["there has been", "has there been", "there been", "been there"], answer: 1,
      explain: "Adverb negatif (Rarely, Seldom, Never) di awal kalimat → inversi: has there been." },
    { id: "s11", skill: "verb-form", q: "Many scientists believe that the dinosaurs _____ by a massive asteroid impact.",
      options: ["wiped out", "were wiped out", "wiping out", "had wiped out"], answer: 1,
      explain: "Dinosaurus adalah penerima aksi (ada 'by ...'), jadi kalimat pasif: were wiped out." },
    { id: "s12", skill: "sentence", q: "_____ is a common misconception that bats are blind.",
      options: ["That", "There", "It", "What"], answer: 2,
      explain: "Pola 'It is + noun + that-clause'. 'It' adalah subjek antisipatif untuk klausa 'that bats are blind'." },
    { id: "s13", skill: "agreement", q: "Neither the manager nor the employees _____ aware of the change.",
      options: ["was", "were", "is being", "has been"], answer: 1,
      explain: "Pada 'neither ... nor', verb mengikuti subjek yang paling dekat (the employees, jamak) → were." },
    { id: "s14", skill: "parallel", q: "The museum's collection includes paintings, sculptures, and _____.",
      options: ["photographs are rare", "rare photographs", "photographing rarely", "it has rare photographs"], answer: 1,
      explain: "Parallel structure: daftar berisi kata benda (paintings, sculptures), jadi item terakhir juga frasa benda: rare photographs." },
    { id: "s15", skill: "verb-form", q: "Had the team started earlier, they _____ the project on time.",
      options: ["would finish", "will finish", "would have finished", "had finished"], answer: 2,
      explain: "'Had the team started' = 'If the team had started' (conditional tipe 3, inversi). Pasangannya: would have + V3." },
    { id: "s16", skill: "idiom-pair", q: "The Great Barrier Reef is _____ that it can be seen from space.",
      options: ["so large", "such large", "too large", "very large"], answer: 0,
      explain: "Pola 'so + adjective + that ...' (begitu ... sehingga). 'Such' dipakai sebelum frasa benda (such a large reef)." },
    { id: "s17", skill: "inversion", q: "Only after the experiment was repeated several times _____ confident in the results.",
      options: ["the researchers felt", "did the researchers feel", "the researchers did feel", "felt the researchers"], answer: 1,
      explain: "'Only after ...' di awal kalimat memicu inversi di klausa utama: did the researchers feel." },
    { id: "s18", skill: "clause", q: "Alexander Graham Bell, _____ the telephone, was also interested in teaching the deaf.",
      options: ["who invented", "he invented", "invented", "was inventing"], answer: 0,
      explain: "Butuh klausa relatif yang menjelaskan Bell tanpa membuat verb utama baru: who invented. (Appositive 'the inventor of' juga benar, tapi tidak ada di opsi.)" },
    { id: "s19", skill: "verb-form", q: "It is essential that every applicant _____ a valid passport.",
      options: ["has", "have", "had", "having"], answer: 1,
      explain: "Setelah 'It is essential/important/necessary that', dipakai subjunctive: verb bentuk dasar → have." },
    { id: "s20", skill: "comparison", q: "The population of Tokyo is larger than _____ of any other city in Japan.",
      options: ["it", "that", "those", "this"], answer: 1,
      explain: "Membandingkan populasi dengan populasi (tunggal) → 'that of'. 'Those of' dipakai untuk benda jamak." },
    { id: "s21", skill: "comparison", q: "The Pacific Ocean is, on average, _____ than the Atlantic Ocean.",
      options: ["deeper", "more deep", "deepest", "the deeper"], answer: 0,
      explain: "Ada 'than', jadi butuh comparative. 'Deep' kata pendek → deeper, bukan 'more deep'." },
    { id: "s22", skill: "idiom-pair", q: "Scarcely had the meeting begun _____ the fire alarm rang.",
      options: ["when", "than", "then", "that"], answer: 0,
      explain: "Pasangan tetap: 'Scarcely/Hardly ... when'. (Bandingkan: 'No sooner ... than'.) Perhatikan juga inversi 'had the meeting begun'." },
    { id: "s23", skill: "clause", q: "Thomas Edison, _____ more than 1,000 patents, is one of history's best-known inventors.",
      options: ["who held", "he held", "holding that", "held by"], answer: 0,
      explain: "Klausa relatif 'who held ...' menjelaskan Edison tanpa menambah verb utama. 'He held' membuat dua klausa tanpa penghubung." },
    { id: "s24", skill: "sentence", q: "Many people find _____ to concentrate in a noisy room.",
      options: ["it difficult", "difficult", "difficulty", "it difficulty"], answer: 0,
      explain: "Pola 'find + it + adjective + to V': 'it' adalah objek antisipatif untuk 'to concentrate'." },
    { id: "s25", skill: "verb-form", q: "The committee will not make a decision until all the evidence _____.",
      options: ["has been reviewed", "will be reviewed", "reviews", "will review"], answer: 0,
      explain: "Dalam klausa waktu (until, when, after) tentang masa depan, TIDAK memakai 'will'. Bukti adalah penerima aksi → pasif: has been reviewed." },
    { id: "s26", skill: "clause", q: "Platypuses are among the few mammals _____ lay eggs.",
      options: ["that", "they", "what", "whose"], answer: 0,
      explain: "Relative pronoun sebagai subjek dari 'lay', merujuk ke 'mammals' → that (atau which)." },
    { id: "s27", skill: "conj-prep", q: "_____ the heavy traffic, we arrived at the airport on time.",
      options: ["Despite", "Although", "Even", "However"], answer: 0,
      explain: "'the heavy traffic' adalah frasa benda → preposisi 'Despite'. 'Although' butuh klausa (Although the traffic was heavy)." },
    { id: "s28", skill: "comparison", q: "The longer the meat is cooked, _____ it becomes.",
      options: ["the tougher", "tougher", "the more tough", "it is tougher"], answer: 0,
      explain: "Double comparative: The longer ..., the tougher .... 'Tough' kata pendek → tougher." },
    { id: "s29", skill: "sentence", q: "Hardly anyone in the class _____ the answer to the final question.",
      options: ["knew", "didn't know", "not knew", "known"], answer: 0,
      explain: "'Hardly' sudah bermakna negatif. Menambah 'didn't' membuat double negative yang salah." },
    { id: "s30", skill: "clause", q: "The ancient city of Petra is famous for buildings _____ directly into rock cliffs.",
      options: ["carved", "carving", "were carved", "that carved"], answer: 0,
      explain: "Reduced relative clause pasif: buildings (that were) carved. Bangunan diukir, bukan mengukir." },
    { id: "s31", skill: "comparison", q: "Mercury is the planet _____ to the Sun.",
      options: ["closest", "the closest", "closer", "most close"], answer: 0,
      explain: "'the planet closest to the Sun': 'the' sudah ada di depan 'planet', jadi superlative di belakangnya tanpa 'the' lagi." },
    { id: "s32", skill: "agreement", q: "Each of the paintings _____ insured for over a million dollars.",
      options: ["is", "are", "were", "have been"], answer: 0,
      explain: "Subjeknya 'Each' (tunggal), bukan 'paintings' → is." },
    { id: "s33", skill: "inversion", q: "Not only _____ the exam, but she also received the highest score.",
      options: ["did she pass", "she passed", "she did pass", "passed she"], answer: 0,
      explain: "'Not only' di awal kalimat memicu inversi dengan auxiliary: did she pass." },
    { id: "s34", skill: "verb-form", q: "The doctor advised him _____ less sugar.",
      options: ["to eat", "eating", "eat", "that eat"], answer: 0,
      explain: "Pola 'advise + someone + to V' → advised him to eat." },
    { id: "s35", skill: "conj-prep", q: "Owls can hunt at night because of _____.",
      options: ["their excellent hearing and vision", "they hear and see excellently", "hearing excellently", "excellent their hearing"], answer: 0,
      explain: "'because of' adalah preposisi → butuh frasa benda. 'they hear and see ...' adalah klausa (cocok untuk 'because', bukan 'because of')." }
  ],

  /* ───────────── STRUCTURE: Written Expression (Error Identification) ───────────── */
  written: [
    { id: "w1", skill: "word-form", parts: ["The ", ["A", "children's"], " book ", ["B", "was written"], " by ", ["C", "a author"], " ", ["D", "who lived"], " in Maine."], answer: 2,
      explain: "'author' diawali bunyi vokal, jadi artikelnya 'an author', bukan 'a author'." },
    { id: "w2", skill: "agreement", parts: ["Each of the ", ["A", "participants"], " ", ["B", "have received"], " ", ["C", "a certificate"], " ", ["D", "after"], " the workshop."], answer: 1,
      explain: "Subjeknya 'Each' (tunggal), jadi verb harus 'has received'." },
    { id: "w3", skill: "agreement", parts: ["Penguins are ", ["A", "flightless birds"], " ", ["B", "that"], " ", ["C", "lives mainly"], " ", ["D", "in the Southern Hemisphere"], "."], answer: 2,
      explain: "'that' merujuk ke 'birds' (jamak), jadi verb harus 'live', bukan 'lives'." },
    { id: "w4", skill: "word-form", parts: ["The ", ["A", "discovery"], " of penicillin ", ["B", "was one of"], " the ", ["C", "most important"], " ", ["D", "advance"], " in medicine."], answer: 3,
      explain: "Setelah 'one of the ...' selalu kata benda jamak: advances." },
    { id: "w5", skill: "agreement", parts: ["Mount Everest, ", ["A", "the highest mountain"], " ", ["B", "in the world"], ", ", ["C", "are located"], " ", ["D", "on the border"], " of Nepal and China."], answer: 2,
      explain: "Subjeknya 'Mount Everest' (tunggal); appositive di antara koma tidak mengubah subjek → 'is located'." },
    { id: "w6", skill: "parallel", parts: ["She ", ["A", "enjoys"], " reading, ", ["B", "to swim"], ", and ", ["C", "hiking"], " ", ["D", "on weekends"], "."], answer: 1,
      explain: "Parallel structure: reading, swimming, hiking (semua gerund). 'to swim' merusak paralelisme." },
    { id: "w7", skill: "conj-prep", parts: ["The scientist ", ["A", "has studied"], " volcanoes ", ["B", "since"], " ", ["C", "more than"], " ", ["D", "twenty years"], "."], answer: 1,
      explain: "Untuk durasi waktu (twenty years) dipakai 'for'. 'Since' dipakai untuk titik waktu (since 2005)." },
    { id: "w8", skill: "conj-prep", parts: [["A", "Despite of"], " the heavy rain, the ", ["B", "outdoor"], " concert ", ["C", "continued"], " ", ["D", "as planned"], "."], answer: 0,
      explain: "'Despite' tidak diikuti 'of'. Yang benar: 'Despite the heavy rain' atau 'In spite of the heavy rain'." },
    { id: "w9", skill: "comparison", parts: ["Water ", ["A", "boils at"], " ", ["B", "a lower temperature"], " ", ["C", "at high altitudes"], " ", ["D", "as"], " at sea level."], answer: 3,
      explain: "Comparative (lower) dipasangkan dengan 'than', bukan 'as'." },
    { id: "w10", skill: "parallel", parts: ["The ", ["A", "newly elected"], " mayor promised ", ["B", "to reduce"], " taxes, ", ["C", "improving"], " schools, and ", ["D", "repair"], " roads."], answer: 2,
      explain: "Parallel structure setelah 'to': (to) reduce, (to) improve, (to) repair. 'improving' tidak paralel." },
    { id: "w11", skill: "word-form", parts: ["The ", ["A", "informations"], " in the report ", ["B", "was"], " collected ", ["C", "from"], " ", ["D", "several sources"], "."], answer: 0,
      explain: "'Information' adalah uncountable noun, tidak pernah diberi -s." },
    { id: "w12", skill: "agreement", parts: ["Neither of the two ", ["A", "proposals"], " ", ["B", "were"], " accepted ", ["C", "by"], " the ", ["D", "committee"], "."], answer: 1,
      explain: "'Neither of ...' diperlakukan tunggal dalam TOEFL → 'was accepted'." },
    { id: "w13", skill: "word-form", parts: ["Sharks ", ["A", "have been"], " ", ["B", "swimming"], " in the oceans ", ["C", "for"], " ", ["D", "hundreds of millions years"], "."], answer: 3,
      explain: "Yang benar 'hundreds of millions of years'. Setelah 'hundreds of millions' dibutuhkan 'of' sebelum kata bendanya." },
    { id: "w14", skill: "parallel", parts: ["The ", ["A", "teacher"], " asked the students ", ["B", "to be quiet"], " and ", ["C", "listening"], " ", ["D", "carefully"], "."], answer: 2,
      explain: "Parallel: asked the students to be quiet and (to) listen carefully. 'listening' harus 'listen'." },
    { id: "w15", skill: "conj-prep", parts: ["Although ", ["A", "it was"], " raining, ", ["B", "but"], " the children ", ["C", "played"], " ", ["D", "outside"], "."], answer: 1,
      explain: "'Although' dan 'but' tidak dipakai bersamaan dalam satu kalimat. Hapus 'but'." },
    { id: "w16", skill: "agreement", parts: ["The ", ["A", "number"], " of students ", ["B", "who"], " ", ["C", "applies"], " for scholarships ", ["D", "has increased"], " this year."], answer: 2,
      explain: "'who' merujuk ke 'students' (jamak) → apply. Catatan: 'The number of ... has' memang benar (tunggal)." },
    { id: "w17", skill: "verb-form", parts: ["Dolphins ", ["A", "are known"], " ", ["B", "for"], " their intelligence ", ["C", "and"], " their ability to ", ["D", "communicating"], "."], answer: 3,
      explain: "'ability to' diikuti verb bentuk dasar: ability to communicate." },
    { id: "w18", skill: "word-form", parts: [["A", "Most"], " of the ", ["B", "furnitures"], " in the office ", ["C", "was purchased"], " ", ["D", "last year"], "."], answer: 1,
      explain: "'Furniture' adalah uncountable noun, tidak diberi -s. (Karena itu verb tunggal 'was' sudah benar.)" },
    { id: "w19", skill: "word-form", parts: [["A", "Him"], " and his sister ", ["B", "visited"], " their grandparents ", ["C", "during"], " ", ["D", "the summer"], "."], answer: 0,
      explain: "Posisi subjek butuh subject pronoun: He and his sister, bukan 'Him'." },
    { id: "w20", skill: "word-form", parts: ["The professor ", ["A", "explained"], " the theory ", ["B", "clear"], ", ", ["C", "so"], " the students ", ["D", "understood"], " it easily."], answer: 1,
      explain: "Menjelaskan cara (bagaimana menjelaskan) → adverb: clearly." },
    { id: "w21", skill: "comparison", parts: ["Venus is ", ["A", "the hottest"], " planet in the solar system, ", ["B", "even though"], " it is ", ["C", "not"], " the ", ["D", "most closest"], " to the Sun."], answer: 3,
      explain: "Double superlative salah: cukup 'the closest', tanpa 'most'." },
    { id: "w22", skill: "agreement", parts: ["The bridge, ", ["A", "which was built"], " ", ["B", "in 1932"], ", ", ["C", "are still"], " ", ["D", "used"], " by thousands of drivers each day."], answer: 2,
      explain: "Subjeknya 'The bridge' (tunggal); klausa di antara koma tidak mengubahnya → is still used." },
    { id: "w23", skill: "conj-prep", parts: [["A", "Because of"], " the storm was so strong, the flight ", ["B", "was delayed"], " ", ["C", "for"], " ", ["D", "three hours"], "."], answer: 0,
      explain: "Yang mengikuti adalah klausa (the storm was so strong) → butuh konjungsi 'Because', bukan preposisi 'Because of'." },
    { id: "w24", skill: "idiom-pair", parts: ["Neither the students ", ["A", "or"], " the teacher ", ["B", "knew"], " ", ["C", "where"], " the meeting ", ["D", "would be held"], "."], answer: 0,
      explain: "Pasangan tetap: neither ... nor (bukan 'or'). Either ... or." },
    { id: "w25", skill: "verb-form", parts: ["She has ", ["A", "already"], " ", ["B", "wrote"], " three novels, ", ["C", "and"], " she is working ", ["D", "on"], " her fourth."], answer: 1,
      explain: "Present perfect = has + past participle: has written, bukan 'has wrote'." }
  ],

  /* ───────────── READING ───────────── */
  reading: [
    {
      id: "r1",
      title: "The Hidden Networks of Forests",
      topic: "Biologi",
      paras: [
        "For centuries, forests were viewed as collections of individual trees competing for sunlight, water, and nutrients. In recent decades, however, researchers have discovered that many trees are linked beneath the soil by vast networks of fungi. These fungi, known as mycorrhizae, wrap around or even penetrate tree roots, forming a partnership that benefits both organisms.",
        "The relationship is essentially a trade. Fungi cannot produce their own food through photosynthesis, so they receive sugars from the trees. In return, the fine threads of the fungi, called hyphae, extend far into the soil and absorb water and minerals such as phosphorus and nitrogen, which they pass back to the roots. Because hyphae are much thinner than roots, they can reach into tiny spaces that roots cannot.",
        "Perhaps more surprising is the evidence that these networks allow trees to share resources with one another. In experiments using carbon isotopes as tracers, scientists have observed carbon moving from large, sunlit trees to smaller seedlings growing in deep shade. Some researchers have nicknamed this underground system the “wood wide web.”",
        "Not all scientists agree on how significant this sharing is. Critics point out that many studies were conducted in controlled settings and that the amount of carbon transferred in natural forests may be too small to matter. Nevertheless, the discovery has changed how ecologists think about forests, encouraging them to view a forest less as a battlefield and more as a complex community."
      ],
      questions: [
        { id: "r1q1", q: "What is the passage mainly about?",
          options: ["Underground fungal networks that connect trees", "How fungi damage tree roots", "Why trees compete for sunlight", "Methods for planting seedlings in shade"], answer: 0,
          explain: "Seluruh passage membahas jaringan jamur (mycorrhizae) yang menghubungkan pohon: cara kerjanya, berbagi sumber daya, dan perdebatannya." },
        { id: "r1q2", q: "The word “penetrate” in paragraph 1 is closest in meaning to",
          para: 1, word: "penetrate",
          options: ["enter", "avoid", "protect", "replace"], answer: 0,
          explain: "'wrap around or even penetrate tree roots': melilit atau bahkan masuk ke dalam akar. Penetrate = enter / go into." },
        { id: "r1q3", q: "According to paragraph 2, what do fungi receive from trees?",
          para: 2,
          options: ["Sugars", "Water", "Phosphorus", "Nitrogen"], answer: 0,
          explain: "'Fungi cannot produce their own food ... so they receive sugars from the trees.' Air dan mineral justru diberikan jamur KE pohon." },
        { id: "r1q4", q: "Why does the author mention “carbon isotopes” in paragraph 3?",
          para: 3, word: "carbon isotopes",
          options: ["To describe how researchers tracked the movement of resources", "To explain how trees produce sugar", "To show that fungi are harmful to seedlings", "To compare different species of trees"], answer: 0,
          explain: "Isotop karbon dipakai 'as tracers' (penanda) untuk melihat karbon berpindah dari pohon besar ke bibit. Ini soal rhetorical purpose." },
        { id: "r1q5", q: "What can be inferred about the critics mentioned in paragraph 4?",
          para: 4,
          options: ["They question how important resource sharing is in natural forests", "They deny that mycorrhizae exist", "They believe trees do not need fungi", "They conducted all of the original experiments"], answer: 0,
          explain: "Kritikus tidak menolak keberadaan jaringan, tapi meragukan seberapa signifikan karbon yang ditransfer 'in natural forests'." }
      ]
    },
    {
      id: "r2",
      title: "The Origins of Paper Money",
      topic: "Sejarah",
      paras: [
        "Today, most people take paper money for granted, but the idea that a printed piece of paper could have value was once revolutionary. The first widely used paper currency appeared in China more than a thousand years ago.",
        "During the Tang Dynasty (618–907), merchants who traveled long distances faced a practical problem: the copper coins used in trade were heavy and difficult to transport safely. To solve this, merchants began depositing their coins with trusted agents and receiving paper certificates in exchange. These certificates, nicknamed “flying money” because they could easily blow away, could be redeemed for coins in another city.",
        "The next major step occurred in the province of Sichuan during the Song Dynasty. Sichuan used iron coins, which were even heavier than copper ones; a large purchase could require a cartload of them. Private merchants began issuing notes called jiaozi that could be exchanged for coins. However, some issuers printed more notes than they could cover, and disputes followed. In 1023, the government took control of jiaozi production, creating one of the world's first state-issued paper currencies.",
        "Government control brought new risks. When officials faced costly wars, they were tempted to print additional notes, which reduced the value of each note and led to inflation. Later dynasties experienced similar problems. These early experiments thus revealed both the convenience of paper money and the discipline required to manage it, lessons that remain relevant today."
      ],
      questions: [
        { id: "r2q1", q: "What is the main purpose of the passage?",
          options: ["To trace the early development of paper money in China", "To argue that paper money should be abolished", "To compare the value of copper and iron", "To describe trade routes of the Tang Dynasty"], answer: 0,
          explain: "Passage mengikuti kronologi: flying money (Tang) → jiaozi (Song) → pengambilalihan pemerintah → inflasi." },
        { id: "r2q2", q: "According to paragraph 2, why did merchants begin using paper certificates?",
          para: 2,
          options: ["Copper coins were heavy and difficult to transport safely", "The government had banned the use of coins", "Paper was cheaper to produce than coins", "Coins were losing their value quickly"], answer: 0,
          explain: "'the copper coins used in trade were heavy and difficult to transport safely. To solve this ...'" },
        { id: "r2q3", q: "The word “redeemed” in paragraph 2 is closest in meaning to",
          para: 2, word: "redeemed",
          options: ["exchanged", "printed", "hidden", "taxed"], answer: 0,
          explain: "Sertifikat bisa 'redeemed for coins in another city' = ditukarkan kembali menjadi koin." },
        { id: "r2q4", q: "According to paragraph 3, why did the government take control of jiaozi production?",
          para: 3,
          options: ["Some private issuers printed more notes than they could cover", "The government needed money to fund wars", "Iron coins had been banned in Sichuan", "Merchants refused to accept paper notes"], answer: 0,
          explain: "Penerbit swasta mencetak lebih banyak dari yang bisa dijamin, lalu timbul sengketa; pemerintah mengambil alih tahun 1023. Soal perang ada di paragraf 4, sebagai masalah SETELAH pemerintah memegang kendali." },
        { id: "r2q5", q: "All of the following are mentioned as problems in the passage EXCEPT",
          options: ["counterfeiting by foreign traders", "the weight of metal coins", "private issuers printing too many notes", "inflation caused by printing extra notes"], answer: 0,
          explain: "Soal NOT/EXCEPT: cek tiap opsi di teks. Berat koin (par. 2–3), over-issuing (par. 3), dan inflasi (par. 4) disebut. Pemalsuan oleh pedagang asing tidak pernah disebut." }
      ]
    },
    {
      id: "r3",
      title: "Urban Heat Islands",
      topic: "Lingkungan",
      paras: [
        "On a summer afternoon, the center of a large city can be several degrees warmer than the surrounding countryside. This phenomenon, known as the urban heat island effect, has become an increasingly important concern as more of the world's population moves into cities.",
        "Several factors contribute to the effect. Dark surfaces such as asphalt roads and tar roofs absorb a large portion of the sunlight that strikes them and release that heat slowly, often well into the night. Cities also have fewer trees and less open soil than rural areas. In the countryside, plants release water vapor through their leaves, a process that cools the surrounding air much as sweat cools the human body. In addition, tall buildings can trap heat and block winds that would otherwise carry it away, while vehicles and air conditioners release waste heat directly into the streets.",
        "The consequences go beyond discomfort. Higher temperatures increase demand for electricity to run air conditioners, which in turn can raise air pollution from power plants. Heat waves are also more dangerous in cities, particularly for elderly residents and those without access to cooling.",
        "Fortunately, cities can take steps to reduce the effect. “Cool roofs,” coated with reflective materials, can lower roof surface temperatures significantly. Planting trees along streets provides shade and restores some of the natural cooling lost to development. Some cities have even replaced conventional pavement with lighter-colored or porous materials. While no single solution eliminates the problem, a combination of strategies can make urban areas noticeably more comfortable."
      ],
      questions: [
        { id: "r3q1", q: "The word “phenomenon” in paragraph 1 is closest in meaning to",
          para: 1, word: "phenomenon",
          options: ["occurrence", "theory", "solution", "mistake"], answer: 0,
          explain: "Phenomenon = sesuatu yang terjadi dan bisa diamati = occurrence." },
        { id: "r3q2", q: "According to paragraph 2, how do plants help cool the air?",
          para: 2,
          options: ["By releasing water vapor through their leaves", "By reflecting sunlight back into the sky", "By blocking winds", "By absorbing pollution from vehicles"], answer: 0,
          explain: "'plants release water vapor through their leaves, a process that cools the surrounding air'." },
        { id: "r3q3", q: "Why does the author compare plants to sweat on the human body?",
          para: 2, word: "sweat",
          options: ["To illustrate how the release of moisture produces cooling", "To suggest that humans and plants are closely related", "To show that plants need a lot of water", "To argue that cities should build more fountains"], answer: 0,
          explain: "Perbandingan (analogi) dipakai untuk menjelaskan proses: uap air yang dilepas mendinginkan udara, sama seperti keringat mendinginkan tubuh." },
        { id: "r3q4", q: "According to paragraph 3, why can higher urban temperatures increase air pollution?",
          para: 3,
          options: ["They raise electricity demand for air conditioning", "They cause people to drive more often", "They kill trees that filter the air", "They cause roofs to release chemicals"], answer: 0,
          explain: "'Higher temperatures increase demand for electricity to run air conditioners, which in turn can raise air pollution from power plants.'" },
        { id: "r3q5", q: "Which of the following strategies is NOT mentioned in paragraph 4?",
          para: 4,
          options: ["Restricting car use in city centers", "Coating roofs with reflective materials", "Planting trees along streets", "Using lighter-colored or porous pavement"], answer: 0,
          explain: "Paragraf 4 menyebut cool roofs, pohon di jalan, dan perkerasan berwarna terang/berpori. Pembatasan mobil tidak disebut." }
      ]
    },
    {
      id: "r4",
      title: "The Dust Bowl",
      topic: "Sejarah",
      paras: [
        "In the 1930s, a series of severe dust storms swept across the southern Great Plains of the United States, a region that came to be known as the Dust Bowl. The storms were so intense that they sometimes darkened the sky for days and carried soil as far as the Atlantic coast.",
        "The disaster had both natural and human causes. During the 1910s and 1920s, high wheat prices and new machinery such as gasoline-powered tractors encouraged farmers to plow millions of acres of native grassland. The deep roots of these prairie grasses had held the soil in place and retained moisture for thousands of years. When a long drought began in the early 1930s, the exposed topsoil dried out, and strong winds lifted it into enormous clouds of dust.",
        "The effects on residents were severe. Dust filled homes, buried fences, and ruined crops. Many people developed respiratory illnesses. Faced with failing farms and the economic hardship of the Great Depression, hundreds of thousands of people left the region, many of them heading west to California in search of work.",
        "The crisis led to lasting changes in farming practices. In 1935, the federal government created the Soil Conservation Service, which taught farmers techniques such as contour plowing, crop rotation, and planting rows of trees to break the wind. Although droughts have returned to the Plains since then, these methods have helped prevent a disaster on the same scale."
      ],
      questions: [
        { id: "r4q1", q: "What is the passage mainly about?",
          options: ["The causes, effects, and lessons of the Dust Bowl", "The history of wheat farming in the United States", "How gasoline-powered tractors were invented", "Why people moved to California in the 1930s"], answer: 0,
          explain: "Passage membahas penyebab (par. 2), dampak (par. 3), dan perubahan praktik pertanian (par. 4). Opsi lain hanya detail kecil." },
        { id: "r4q2", q: "The word “retained” in paragraph 2 is closest in meaning to",
          para: 2, word: "retained",
          options: ["kept", "released", "measured", "replaced"], answer: 0,
          explain: "Akar rumput 'held the soil in place and retained moisture' = menahan/menyimpan kelembapan. Retain = keep." },
        { id: "r4q3", q: "According to paragraph 2, why did the topsoil blow away?",
          para: 2,
          options: ["The grasses that had held it were removed, and a drought dried it out", "Tractors broke the soil into dust", "Floods washed away the plant roots", "Farmers burned their fields after the harvest"], answer: 0,
          explain: "Rumput asli dibajak (akarnya hilang), lalu kekeringan membuat tanah kering sehingga mudah terbawa angin. Dua sebab: manusia + alam." },
        { id: "r4q4", q: "Why does the author mention the Great Depression in paragraph 3?",
          para: 3, word: "Great Depression",
          options: ["To show that economic hardship added to the reasons people left", "To explain what caused the dust storms", "To compare the Dust Bowl with another disaster", "To argue that the government acted too slowly"], answer: 0,
          explain: "'Faced with failing farms and the economic hardship of the Great Depression' menunjukkan krisis ekonomi memperparah alasan warga pindah." },
        { id: "r4q5", q: "All of the following techniques are mentioned in paragraph 4 EXCEPT",
          para: 4,
          options: ["irrigating fields with groundwater", "contour plowing", "crop rotation", "planting rows of trees"], answer: 0,
          explain: "Paragraf 4 menyebut contour plowing, crop rotation, dan barisan pohon penahan angin. Irigasi air tanah tidak disebut." }
      ]
    },
    {
      id: "r5",
      title: "Coral Bleaching",
      topic: "Biologi Laut",
      paras: [
        "Coral reefs cover less than one percent of the ocean floor, yet they support roughly a quarter of all marine species. Although corals may look like rocks or plants, they are actually colonies of tiny animals called polyps.",
        "Most reef-building corals depend on a close partnership with microscopic algae that live inside their tissues. Through photosynthesis, the algae produce sugars that supply much of the coral's energy. The algae also give corals their vivid colors. In exchange, the coral provides the algae with shelter and with compounds they need for photosynthesis.",
        "This partnership is sensitive to temperature. When ocean water becomes unusually warm for several weeks, the algae's photosynthesis can produce harmful substances, and the coral expels the algae. Without them, the coral's tissue becomes nearly transparent, revealing the white limestone skeleton underneath. This process is known as coral bleaching.",
        "A bleached coral is not dead, but it is under serious stress. If temperatures return to normal fairly quickly, the algae can recolonize the coral and it may recover. If the heat lasts too long, however, the coral may starve or become vulnerable to disease. Scientists are concerned because marine heat waves have become more frequent, giving reefs less time to recover between events."
      ],
      questions: [
        { id: "r5q1", q: "According to paragraph 1, what are corals?",
          para: 1,
          options: ["Colonies of tiny animals", "A type of underwater plant", "Rocks formed by volcanic activity", "Large single-celled organisms"], answer: 0,
          explain: "'they are actually colonies of tiny animals called polyps.' Kata 'Although ... may look like rocks or plants' adalah pengecoh." },
        { id: "r5q2", q: "The word “vivid” in paragraph 2 is closest in meaning to",
          para: 2, word: "vivid",
          options: ["bright", "pale", "unusual", "changing"], answer: 0,
          explain: "Vivid colors = warna cerah/mencolok = bright." },
        { id: "r5q3", q: "According to paragraph 2, what does the coral provide for the algae?",
          para: 2,
          options: ["Shelter and compounds needed for photosynthesis", "Sugars and energy", "Bright colors", "Protection from warm water"], answer: 0,
          explain: "'the coral provides the algae with shelter and with compounds they need for photosynthesis.' Gula justru diberikan alga ke koral." },
        { id: "r5q4", q: "According to paragraph 3, why does a bleached coral look white?",
          para: 3,
          options: ["Its nearly transparent tissue reveals the skeleton underneath", "The algae turn white when the water is warm", "Its skeleton absorbs harmful substances", "Sand covers its surface"], answer: 0,
          explain: "Tanpa alga, jaringan koral hampir transparan sehingga kerangka kapur putih di bawahnya terlihat." },
        { id: "r5q5", q: "What can be inferred from paragraph 4 about bleached corals?",
          para: 4,
          options: ["They can survive if conditions improve quickly enough", "They always die within a few days", "They recover faster when heat waves are frequent", "They no longer need algae once they recover"], answer: 0,
          explain: "'A bleached coral is not dead ... If temperatures return to normal fairly quickly ... it may recover.' Jadi bisa selamat jika kondisi cepat membaik." }
      ]
    },
    {
      id: "r6",
      title: "The Printing Revolution",
      topic: "Sejarah",
      paras: [
        "Few inventions have influenced human history as much as the printing press. Before the mid-1400s, books in Europe were copied by hand, usually by monks or professional scribes. A single book could take months to complete, so books were rare and expensive.",
        "Around 1440, Johannes Gutenberg, a goldsmith from Mainz, Germany, began developing a new printing system. Its key feature was movable metal type: individual letters cast in metal that could be arranged into pages, inked, printed, and then rearranged for new pages. Gutenberg also developed an oil-based ink that stuck to metal type and adapted the screw press, a device already used for pressing grapes and olives.",
        "Gutenberg was not the first to print with movable type. In China, an artisan named Bi Sheng created movable type from baked clay in the eleventh century, and in Korea, a Buddhist text was printed with metal type in 1377. However, these systems did not spread as rapidly, partly because written Chinese uses thousands of characters, while European alphabets need only a few dozen letters.",
        "The impact of Gutenberg's press was dramatic. Within fifty years, printing shops had spread to more than two hundred European cities, and millions of books had been produced. As books became cheaper, literacy increased, and new ideas in science, religion, and politics could circulate faster than ever before."
      ],
      questions: [
        { id: "r6q1", q: "According to paragraph 1, why were books rare before the mid-1400s?",
          para: 1,
          options: ["Each copy had to be made slowly by hand", "Paper had not yet been invented", "Few people were allowed to own books", "Monks refused to copy books"], answer: 0,
          explain: "Buku disalin tangan dan satu buku bisa butuh berbulan-bulan, sehingga langka dan mahal." },
        { id: "r6q2", q: "The word “adapted” in paragraph 2 is closest in meaning to",
          para: 2, word: "adapted",
          options: ["modified", "purchased", "invented", "rejected"], answer: 0,
          explain: "Mesin press ulir sudah ada (untuk anggur dan zaitun); Gutenberg menyesuaikannya. Adapt = modify." },
        { id: "r6q3", q: "Why does the author mention Bi Sheng in paragraph 3?",
          para: 3, word: "Bi Sheng",
          options: ["To show that movable type existed before Gutenberg", "To argue that Chinese printing was superior", "To explain how Gutenberg learned to print", "To describe the first metal type"], answer: 0,
          explain: "Kalimat topik paragraf 3: 'Gutenberg was not the first to print with movable type.' Bi Sheng adalah contoh pendukungnya." },
        { id: "r6q4", q: "According to paragraph 3, why did early Asian movable type spread less rapidly?",
          para: 3,
          options: ["Written Chinese requires thousands of characters", "Clay type broke too easily", "Governments banned printing", "Metal was too expensive in Asia"], answer: 0,
          explain: "'partly because written Chinese uses thousands of characters, while European alphabets need only a few dozen letters.'" },
        { id: "r6q5", q: "Which of the following can be inferred from paragraph 4?",
          para: 4,
          options: ["The printing press helped new ideas reach more people", "Most Europeans could read before 1450", "Printing shops were limited to Germany", "Books became more expensive after 1500"], answer: 0,
          explain: "Buku makin murah → literasi naik → ide 'could circulate faster than ever before'. Opsi lain bertentangan dengan teks." }
      ]
    },
    {
      id: "r7",
      title: "Sleep and Memory",
      topic: "Psikologi",
      paras: [
        "For a long time, sleep was thought of as a passive state in which the brain simply rested. Research over the past several decades has shown that this view is wrong. During sleep, the brain remains highly active, and one of its most important tasks appears to be strengthening memories formed during the day.",
        "This process is called memory consolidation. When we learn something new, the information is first stored in a fragile form, relying heavily on a brain structure called the hippocampus. During deep, slow-wave sleep, the hippocampus appears to replay recent experiences, and this replay helps transfer the information to the cortex, where it can be stored more permanently.",
        "Evidence for this comes from experiments with both animals and humans. In one well-known type of study, rats learned to run through a maze. Recordings of neurons in the hippocampus showed that patterns of activity that occurred while the rats ran the maze were repeated while they slept. In human studies, people who sleep after learning a list of words or a new skill usually perform better on later tests than people who stay awake for the same amount of time.",
        "These findings have practical implications for students. Staying up all night before an exam may provide extra study time, but it also deprives the brain of the sleep it needs to consolidate what has been learned. In many cases, a good night's sleep may be more valuable than a few additional hours of review."
      ],
      questions: [
        { id: "r7q1", q: "What is the main idea of the passage?",
          options: ["Sleep plays an active role in strengthening memories", "Rats are useful for studying the brain", "The hippocampus is the largest part of the brain", "Students should study only in the morning"], answer: 0,
          explain: "Ide utama ada di akhir paragraf 1 dan dikembangkan di seluruh passage: tidur membantu memperkuat ingatan." },
        { id: "r7q2", q: "The word “fragile” in paragraph 2 is closest in meaning to",
          para: 2, word: "fragile",
          options: ["easily damaged", "very detailed", "well organized", "permanent"], answer: 0,
          explain: "Informasi baru disimpan dalam bentuk 'fragile' lalu dipindah ke tempat yang lebih 'permanent'. Kontrasnya menunjukkan fragile = mudah rusak." },
        { id: "r7q3", q: "According to paragraph 2, what happens during slow-wave sleep?",
          para: 2,
          options: ["The hippocampus replays recent experiences", "The cortex deletes old memories", "The brain stops all activity", "New information is first learned"], answer: 0,
          explain: "'During deep, slow-wave sleep, the hippocampus appears to replay recent experiences.'" },
        { id: "r7q4", q: "Why does the author describe the experiment with rats in paragraph 3?",
          para: 3, word: "rats",
          options: ["To provide evidence that the brain replays experiences during sleep", "To show that rats sleep more than humans", "To explain how mazes are designed", "To argue that animal research is unreliable"], answer: 0,
          explain: "Pola aktivitas saat di labirin terulang saat tidur, bukti langsung untuk 'replay' yang dijelaskan di paragraf 2." },
        { id: "r7q5", q: "Which of the following would the author most likely recommend to a student the night before an exam?",
          options: ["Getting a full night of sleep", "Studying all night without a break", "Reviewing new material immediately after waking", "Avoiding sleep to keep memories fresh"], answer: 0,
          explain: "Paragraf 4: 'a good night's sleep may be more valuable than a few additional hours of review.'" }
      ]
    },
    {
      id: "r8",
      title: "The Monarch Migration",
      topic: "Biologi",
      paras: [
        "Every autumn, millions of monarch butterflies in eastern North America begin one of the most remarkable journeys in the insect world. Traveling as far as 4,000 kilometers, they fly from Canada and the northern United States to a small area of mountain forests in central Mexico, where they spend the winter clustered together on fir trees.",
        "What makes this migration especially puzzling is that no individual butterfly makes the round trip. The monarchs that fly south in autumn belong to a special generation that lives for up to eight months, much longer than the few weeks typical of summer generations. In spring, these butterflies begin flying north and lay eggs along the way. It takes several more generations to complete the return journey, so the butterflies that arrive in Mexico the following autumn have never been there before.",
        "How do monarchs find their way to a place they have never been? Researchers have discovered that the butterflies use the position of the sun as a compass. Because the sun moves across the sky during the day, monarchs must also keep track of time. They do this using an internal biological clock, part of which is located in their antennae.",
        "Today, the eastern monarch population faces serious threats. Monarch caterpillars feed only on milkweed plants, which have declined in many areas because of herbicide use and land development. Loss of forest in the wintering grounds and extreme weather also pose risks. Conservation groups now encourage people to plant milkweed in gardens to support the butterflies along their migration route."
      ],
      questions: [
        { id: "r8q1", q: "The word “remarkable” in paragraph 1 is closest in meaning to",
          para: 1, word: "remarkable",
          options: ["extraordinary", "dangerous", "ordinary", "brief"], answer: 0,
          explain: "Perjalanan 4.000 km oleh serangga kecil adalah hal luar biasa. Remarkable = extraordinary." },
        { id: "r8q2", q: "According to paragraph 2, what is unusual about the monarchs that fly south in autumn?",
          para: 2,
          options: ["They live much longer than summer generations", "They are larger than other monarchs", "They complete the round trip twice", "They do not need to eat"], answer: 0,
          explain: "Generasi musim gugur hidup hingga delapan bulan, jauh lebih lama dari generasi musim panas yang hanya beberapa minggu." },
        { id: "r8q3", q: "According to paragraph 3, why must monarchs keep track of time?",
          para: 3,
          options: ["The sun changes position during the day", "They must arrive before the winter begins", "Their antennae stop working at night", "They can fly only in the morning"], answer: 0,
          explain: "Kompas matahari hanya berguna jika tahu jam berapa, karena 'the sun moves across the sky during the day'." },
        { id: "r8q4", q: "What can be inferred from paragraph 2 about the butterflies that reach Mexico each autumn?",
          para: 2,
          options: ["They find the wintering site without having learned the route", "They follow older butterflies that know the way", "They were born in Mexico", "They have made the journey before"], answer: 0,
          explain: "Kupu-kupu yang tiba 'have never been there before' dan tidak ada yang melakukan perjalanan pulang-pergi, jadi navigasinya bawaan, bukan dipelajari." },
        { id: "r8q5", q: "All of the following are mentioned in paragraph 4 as threats to monarchs EXCEPT",
          para: 4,
          options: ["competition from other butterfly species", "the decline of milkweed", "loss of forest in wintering areas", "extreme weather"], answer: 0,
          explain: "Paragraf 4 menyebut berkurangnya milkweed, hilangnya hutan, dan cuaca ekstrem. Persaingan dengan spesies lain tidak disebut." }
      ]
    }
  ],

  /* ───────────── LISTENING PART A: Short Dialogues ─────────────
     Gaya TOEFL ITP Part A: dua kalimat, lalu narator membacakan pertanyaan.
     Banyak menguji idiom dan makna tersirat. */
  listeningA: [
    { id: "a1", script: [
        { s: "M", t: "I can't believe how long this line is. We've been waiting for almost an hour." },
        { s: "W", t: "Tell me about it. I should have bought the tickets online." }],
      q: "What does the woman mean?",
      options: ["She agrees that the wait has been long", "She wants the man to tell her a story", "She already bought the tickets online", "She does not mind waiting"], answer: 0,
      explain: "Idiom 'Tell me about it' = 'iya, betul banget' (menyatakan setuju), bukan meminta diceritakan." },
    { id: "a2", script: [
        { s: "W", t: "Are you going to the basketball game tonight?" },
        { s: "M", t: "I wish I could, but I have a paper due tomorrow morning." }],
      q: "What does the man mean?",
      options: ["He has to work on an assignment", "He will go to the game", "He has already finished his paper", "He does not like basketball"], answer: 0,
      explain: "'I wish I could, but ...' = ingin tapi tidak bisa. Alasannya: ada paper yang harus dikumpulkan besok." },
    { id: "a3", script: [
        { s: "M", t: "Professor Kim's exam was a piece of cake." },
        { s: "W", t: "Really? I thought it was the hardest test I've ever taken." }],
      q: "What does the woman mean?",
      options: ["She found the exam very difficult", "She agrees that the exam was easy", "She did not take the exam", "She would like something to eat"], answer: 0,
      explain: "'A piece of cake' = sangat mudah. Wanita tidak setuju: baginya itu ujian tersulit. Pengecoh 'something to eat' memancing makna harfiah 'cake'." },
    { id: "a4", script: [
        { s: "W", t: "Could you give me a hand with these boxes?" },
        { s: "M", t: "Sure, as soon as I finish this phone call." }],
      q: "What will the man probably do?",
      options: ["Help the woman after his phone call", "Call someone to move the boxes", "Ask the woman to wait until tomorrow", "Give the woman some boxes"], answer: 0,
      explain: "'Give me a hand' = bantu aku. Pria setuju membantu setelah teleponnya selesai." },
    { id: "a5", script: [
        { s: "M", t: "I'm thinking about taking five courses next semester." },
        { s: "W", t: "Are you sure? That's a lot, especially since you're working twenty hours a week." }],
      q: "What does the woman imply?",
      options: ["The man may have too much to do", "The man should work more hours", "Five courses is the minimum required", "She is also taking five courses"], answer: 0,
      explain: "'Are you sure? That's a lot ...' menyiratkan keraguan: lima mata kuliah ditambah kerja 20 jam/minggu mungkin terlalu berat." },
    { id: "a6", script: [
        { s: "W", t: "Have you seen my calculator? I need it for my statistics class." },
        { s: "M", t: "Didn't you lend it to Sarah yesterday?" }],
      q: "What does the man suggest?",
      options: ["Sarah may have the calculator", "The woman should buy a new calculator", "He borrowed the calculator", "The statistics class was canceled"], answer: 0,
      explain: "Pria menjawab dengan pertanyaan yang mengingatkan: kalkulatornya mungkin masih dipinjam Sarah." },
    { id: "a7", script: [
        { s: "M", t: "The cafeteria food has really improved this year." },
        { s: "W", t: "You can say that again." }],
      q: "What does the woman mean?",
      options: ["She agrees with the man", "She wants the man to repeat himself", "She did not hear what the man said", "She thinks the food is worse"], answer: 0,
      explain: "Idiom 'You can say that again' = setuju sekali. Bukan meminta mengulang ucapan." },
    { id: "a8", script: [
        { s: "W", t: "I'm going to the library. Do you need anything?" },
        { s: "M", t: "Actually, could you return this book for me? It's due today." }],
      q: "What does the man ask the woman to do?",
      options: ["Return a book for him", "Buy him a new book", "Help him study at the library", "Check the library's hours"], answer: 0,
      explain: "'could you return this book for me? It's due today.'" },
    { id: "a9", script: [
        { s: "M", t: "Did you understand the chemistry lecture today?" },
        { s: "W", t: "Not really. It went right over my head." }],
      q: "What does the woman mean?",
      options: ["She did not understand the lecture", "She sat in the back of the room", "She thought the lecture was too short", "She missed the lecture"], answer: 0,
      explain: "Idiom 'It went (right) over my head' = terlalu sulit, tidak paham." },
    { id: "a10", script: [
        { s: "W", t: "Why don't we study together for the final?" },
        { s: "M", t: "That's a great idea. How about Thursday after class?" }],
      q: "What will the speakers probably do?",
      options: ["Study together on Thursday", "Take the final exam on Thursday", "Cancel their study plans", "Ask the professor for help"], answer: 0,
      explain: "'Why don't we ...?' = ajakan. Pria setuju dan mengusulkan Kamis setelah kelas." },
    { id: "a11", script: [
        { s: "M", t: "I've called the repair office three times, and nobody has fixed my heater yet." },
        { s: "W", t: "Maybe you should go there in person." }],
      q: "What does the woman suggest the man do?",
      options: ["Visit the repair office", "Call the office again", "Fix the heater himself", "Buy a new heater"], answer: 0,
      explain: "'Maybe you should go there in person' = datang langsung, bukan menelepon lagi." },
    { id: "a12", script: [
        { s: "W", t: "Is Professor Lopez's class still meeting in room one oh five?" },
        { s: "M", t: "No, it's been moved to the science building because of the construction." }],
      q: "What does the man say about the class?",
      options: ["It now meets in a different building", "It has been canceled", "It will start later than usual", "It is taught by a new professor"], answer: 0,
      explain: "'it's been moved to the science building', jadi lokasinya pindah, kelasnya tetap ada." },
    { id: "a13", script: [
        { s: "M", t: "I'm so tired. I was up all night finishing my project." },
        { s: "W", t: "No wonder you look exhausted." }],
      q: "What does the woman mean?",
      options: ["She understands why the man looks tired", "She is surprised the man finished his project", "She also stayed up all night", "She thinks the man looks healthy"], answer: 0,
      explain: "'No wonder ...' = pantas saja. Wanita paham kenapa pria terlihat lelah." },
    { id: "a14", script: [
        { s: "W", t: "Do you want to go hiking this weekend?" },
        { s: "M", t: "I'd love to, as long as it doesn't rain." }],
      q: "What does the man mean?",
      options: ["He will go hiking if the weather is good", "He does not enjoy hiking", "He is busy this weekend", "He wants to go hiking in the rain"], answer: 0,
      explain: "'as long as it doesn't rain' = dengan syarat tidak hujan. Ia mau, tapi bergantung cuaca." },
    { id: "a15", script: [
        { s: "M", t: "Excuse me, is this seat taken?" },
        { s: "W", t: "My friend just stepped out for a minute." }],
      q: "What does the woman imply?",
      options: ["The seat is not available", "The man can sit there", "Her friend has left for the day", "She is about to leave"], answer: 0,
      explain: "Jawaban tidak langsung: temannya cuma keluar sebentar, jadi kursinya sudah ada yang punya." },
    { id: "a16", script: [
        { s: "W", t: "I heard you got an internship at the museum." },
        { s: "M", t: "Yes, and I start next Monday. I can hardly wait!" }],
      q: "How does the man feel about the internship?",
      options: ["Excited", "Nervous", "Disappointed", "Bored"], answer: 0,
      explain: "'I can hardly wait' = tidak sabar, artinya sangat antusias. Kata 'hardly' di sini bukan bermakna negatif." },
    { id: "a17", script: [
        { s: "M", t: "Should I bring anything to the party on Saturday?" },
        { s: "W", t: "Just yourself. We've got plenty of food." }],
      q: "What does the woman mean?",
      options: ["The man does not need to bring anything", "The man should bring some food", "The party has been canceled", "The man should come alone"], answer: 0,
      explain: "'Just yourself' = cukup datang saja; makanan sudah banyak." },
    { id: "a18", script: [
        { s: "W", t: "This printer is out of paper again." },
        { s: "M", t: "There's a whole box of it in the supply closet." }],
      q: "What does the man imply?",
      options: ["The woman can get more paper from the closet", "The printer needs to be repaired", "He will buy more paper", "The supply closet is empty"], answer: 0,
      explain: "Ia tidak menyuruh langsung, tapi menyiratkan: ambil saja kertas di lemari persediaan." },
    { id: "a19", script: [
        { s: "M", t: "Did you finish the reading for today's seminar?" },
        { s: "W", t: "I barely got through the first chapter." }],
      q: "What does the woman mean?",
      options: ["She did not finish the reading", "She finished the reading easily", "She did not know about the reading", "She enjoyed the first chapter most"], answer: 0,
      explain: "'barely got through the first chapter' = bab pertama saja nyaris tidak selesai, jadi bacaannya belum selesai." },
    { id: "a20", script: [
        { s: "W", t: "The bus is late again. We're going to miss the beginning of the movie." },
        { s: "M", t: "Let's just take a taxi." }],
      q: "What does the man suggest?",
      options: ["Taking a taxi", "Waiting for the next bus", "Seeing a later movie", "Walking to the theater"], answer: 0,
      explain: "'Let's just take a taxi' = usulan naik taksi supaya tidak terlambat." }
  ],

  /* ───────────── LISTENING PART B (Conversations) & PART C (Talks) ─────────────
     s: "M" = suara pria, "W" = suara wanita. Dibacakan oleh text-to-speech browser. */
  listening: [
    {
      id: "l1",
      title: "At the Library Desk",
      type: "Conversation",
      intro: "Dengarkan percakapan antara seorang mahasiswi dan petugas perpustakaan.",
      script: [
        { s: "W", t: "Excuse me, I'm looking for the book Introduction to Marine Ecology. The online catalog says it's available, but I couldn't find it on the shelf." },
        { s: "M", t: "Let me check. Ah, that title is on course reserve. Your professor asked us to keep it here at the front desk, so everyone in the class can use it." },
        { s: "W", t: "Oh, I see. Can I check it out?" },
        { s: "M", t: "Reserve books can only be borrowed for two hours, and they have to stay in the library. But you can photocopy up to one chapter on the machines downstairs." },
        { s: "W", t: "Two hours should be enough for today. I just need to read chapter four for tomorrow's quiz." },
        { s: "M", t: "Great. I'll just need your student ID." }
      ],
      questions: [
        { id: "l1q1", q: "Why couldn't the woman find the book?",
          options: ["It was kept at the front desk on course reserve", "Another student had checked it out", "The catalog listed the wrong title", "It was being repaired"], answer: 0,
          explain: "Petugas: 'that title is on course reserve ... keep it here at the front desk'." },
        { id: "l1q2", q: "What is true about reserve books?",
          options: ["They must stay in the library", "They can be borrowed for two days", "They cannot be photocopied", "Only professors can use them"], answer: 0,
          explain: "'can only be borrowed for two hours, and they have to stay in the library.' Fotokopi boleh, maksimal satu bab." },
        { id: "l1q3", q: "Why does the woman need the book?",
          options: ["To prepare for a quiz", "To write a research paper", "To replace a lost copy", "To teach a class"], answer: 0,
          explain: "'I just need to read chapter four for tomorrow's quiz.'" }
      ]
    },
    {
      id: "l2",
      title: "Office Hours",
      type: "Conversation",
      intro: "Dengarkan percakapan antara seorang mahasiswa dan profesornya.",
      script: [
        { s: "M", t: "Professor Lee, do you have a minute? I wanted to talk about the research paper that's due on Friday." },
        { s: "W", t: "Sure, Daniel. What's on your mind?" },
        { s: "M", t: "Well, I've been collecting survey data for my project on study habits, but only about half of the responses have come in. I don't think I'll have enough data to draw any real conclusions by Friday." },
        { s: "W", t: "I see. How many responses are you expecting?" },
        { s: "M", t: "I sent the survey to two hundred students. So far I have about ninety." },
        { s: "W", t: "Here's what I suggest. Instead of asking for an extension right away, write up your methods section and your literature review now, and analyze the data you have so far. Then send me a short progress report by Friday. If the responses are still coming in, I can give you one extra week for the final results." },
        { s: "M", t: "That sounds fair. Thank you. I'll start on the literature review tonight." }
      ],
      questions: [
        { id: "l2q1", q: "Why does the student go to see the professor?",
          options: ["To discuss a problem with his research paper", "To ask about his grade on an exam", "To drop the course", "To volunteer for a research project"], answer: 0,
          explain: "Tujuan percakapan disebut di awal: 'I wanted to talk about the research paper that's due on Friday.'" },
        { id: "l2q2", q: "What is the student's problem?",
          options: ["He has not received enough survey responses", "He lost the data he collected", "His survey questions were unclear", "He chose the wrong topic"], answer: 0,
          explain: "'only about half of the responses have come in ... I don't think I'll have enough data'." },
        { id: "l2q3", q: "What does the professor suggest?",
          options: ["Completing other sections and sending a progress report", "Changing the topic of the paper", "Sending the survey to more students", "Working with a partner"], answer: 0,
          explain: "Profesor menyarankan menulis bagian metode dan tinjauan pustaka, menganalisis data yang ada, lalu mengirim progress report." },
        { id: "l2q4", q: "About how many survey responses has the student received so far?",
          options: ["About ninety", "About fifty", "About one hundred", "Two hundred"], answer: 0,
          explain: "Dikirim ke 200 mahasiswa; 'So far I have about ninety.' Hati-hati dengan angka pengecoh (200)." }
      ]
    },
    {
      id: "l3",
      title: "Why Leaves Change Color",
      type: "Lecture · Biology",
      intro: "Dengarkan bagian dari kuliah biologi.",
      script: [
        { s: "W", t: "Today I want to answer a question many of you have probably wondered about: why do leaves change color in the fall? To understand this, we need to talk about pigments." },
        { s: "W", t: "During spring and summer, leaves are green because they contain large amounts of chlorophyll, the pigment plants use to capture sunlight for photosynthesis. But chlorophyll isn't the only pigment in a leaf. Leaves also contain carotenoids, which are yellow and orange. These are present all summer long. We just can't see them, because there's so much chlorophyll masking them." },
        { s: "W", t: "As autumn approaches, days get shorter and temperatures drop. In response, trees stop producing new chlorophyll, and the chlorophyll that's already there gradually breaks down. As the green fades, the yellow and orange carotenoids finally become visible." },
        { s: "W", t: "Now, what about the brilliant reds and purples you see on maples? Those come from a different group of pigments called anthocyanins. Unlike carotenoids, anthocyanins generally aren't present during the summer. Many trees actually produce them in the fall. Interestingly, sunny days and cool, but not freezing, nights tend to produce the most vivid reds. That's why the color display can vary so much from one year to the next." }
      ],
      questions: [
        { id: "l3q1", q: "What is the lecture mainly about?",
          options: ["Why leaves change color in autumn", "How photosynthesis works", "How to identify maple trees", "The effects of freezing weather on trees"], answer: 0,
          explain: "Dosen menyatakan topiknya di awal: 'why do leaves change color in the fall?'" },
        { id: "l3q2", q: "According to the professor, why are carotenoids not visible in summer?",
          options: ["They are masked by chlorophyll", "They are not produced until fall", "They are destroyed by sunlight", "They are found only in the roots"], answer: 0,
          explain: "'These are present all summer long ... there's so much chlorophyll masking them.'" },
        { id: "l3q3", q: "What does the professor say about anthocyanins?",
          options: ["Many trees produce them in the fall", "They are present all summer long", "They are yellow and orange", "They are the same as chlorophyll"], answer: 0,
          explain: "'anthocyanins generally aren't present during the summer. Many trees actually produce them in the fall.'" },
        { id: "l3q4", q: "According to the professor, what weather produces the most vivid red colors?",
          options: ["Sunny days and cool but not freezing nights", "Cloudy days and warm nights", "Heavy rain throughout the fall", "An early hard frost"], answer: 0,
          explain: "'sunny days and cool, but not freezing, nights tend to produce the most vivid reds.'" }
      ]
    },
    {
      id: "l4",
      title: "The Spacing Effect",
      type: "Lecture · Psychology",
      intro: "Dengarkan bagian dari kuliah psikologi.",
      script: [
        { s: "M", t: "In today's class, we'll look at one of the most reliable findings in the psychology of learning: the spacing effect." },
        { s: "M", t: "In the 1880s, a German psychologist named Hermann Ebbinghaus ran memory experiments on himself. He memorized lists of nonsense syllables and then tested how much he remembered after different periods of time. He found that forgetting happens quickly at first. Much of the material was lost within the first day. After that, forgetting slows down. This pattern is often called the forgetting curve." },
        { s: "M", t: "Ebbinghaus also noticed something else. When he spread his practice sessions out over several days, he remembered the lists much better than when he crammed the same amount of practice into a single session. Since then, hundreds of studies have confirmed this. Students who review material in several short sessions spaced over time usually outperform those who study in one long session, even when the total study time is the same." },
        { s: "M", t: "So what does this mean for you? If you have an exam in two weeks, don't wait until the night before. Review a little every few days. It may feel less productive in the moment, because cramming gives you a feeling of fluency. But that feeling is often misleading." }
      ],
      questions: [
        { id: "l4q1", q: "What is the main topic of the lecture?",
          options: ["The benefits of spacing out study sessions", "The life of Hermann Ebbinghaus", "How to create nonsense syllables", "Why exams should be shorter"], answer: 0,
          explain: "Topik utama: the spacing effect. Ebbinghaus hanya contoh penelitian pendukung." },
        { id: "l4q2", q: "What did Ebbinghaus memorize in his experiments?",
          options: ["Lists of nonsense syllables", "Famous poems", "Mathematical formulas", "Foreign vocabulary words"], answer: 0,
          explain: "'He memorized lists of nonsense syllables.'" },
        { id: "l4q3", q: "What does the forgetting curve show?",
          options: ["Forgetting is rapid at first and then slows down", "Forgetting happens at a steady rate", "Nothing is forgotten in the first week", "Forgetting speeds up over time"], answer: 0,
          explain: "'forgetting happens quickly at first ... After that, forgetting slows down.'" },
        { id: "l4q4", q: "Why does the professor say the feeling from cramming is misleading?",
          options: ["It creates a sense of fluency that does not reflect long-term learning", "Cramming takes more total time than spaced study", "Cramming makes students feel tired", "Spaced study is more enjoyable"], answer: 0,
          explain: "Cramming memberi 'a feeling of fluency' (terasa lancar), padahal hasil jangka panjangnya lebih buruk. Soal ini menguji pemahaman maksud pembicara." }
      ]
    },
    {
      id: "l5",
      title: "At the Housing Office",
      type: "Conversation",
      intro: "Dengarkan percakapan antara seorang mahasiswi dan petugas kantor asrama.",
      script: [
        { s: "W", t: "Hi, I'm living in Maple Hall, and I'd like to ask about changing rooms." },
        { s: "M", t: "Sure. Can I ask what the problem is?" },
        { s: "W", t: "My roommate and I get along fine, but our schedules are completely different. She has early morning classes, so her alarm goes off at five thirty. I work at the campus library until midnight, so I'm not getting much sleep." },
        { s: "M", t: "I understand. Unfortunately, room changes aren't allowed during the first three weeks of the semester. We need that time to finish placing new students. After that, you can fill out a request form online." },
        { s: "W", t: "Is there anything available in a quieter building?" },
        { s: "M", t: "Actually, Cedar Hall has a few single rooms that usually open up in the middle of the semester. They cost a bit more, about two hundred dollars extra per semester, but you'd have the room to yourself." },
        { s: "W", t: "That might be worth it. I'll check back after the third week." }
      ],
      questions: [
        { id: "l5q1", q: "Why does the woman go to the housing office?",
          options: ["To ask about changing rooms", "To complain about her roommate's behavior", "To apply for a job at the library", "To pay her housing fees"], answer: 0,
          explain: "Kalimat pertama: 'I'd like to ask about changing rooms.'" },
        { id: "l5q2", q: "What is the main reason the woman wants to move?",
          options: ["She and her roommate have very different schedules", "She does not get along with her roommate", "Her room is too expensive", "Maple Hall is far from the library"], answer: 0,
          explain: "'My roommate and I get along fine, but our schedules are completely different.' Hati-hati: masalahnya bukan hubungan mereka." },
        { id: "l5q3", q: "Why can't the woman change rooms right away?",
          options: ["Room changes are not allowed during the first three weeks", "There are no empty rooms on campus", "She must get her roommate's permission", "She has not paid the extra fee"], answer: 0,
          explain: "'room changes aren't allowed during the first three weeks of the semester.'" },
        { id: "l5q4", q: "What does the man say about the single rooms in Cedar Hall?",
          options: ["They cost more than a shared room", "They are reserved for graduate students", "They are available immediately", "They are noisier than Maple Hall"], answer: 0,
          explain: "'They cost a bit more, about two hundred dollars extra per semester.' Kamarnya baru tersedia di pertengahan semester, bukan sekarang." }
      ]
    },
    {
      id: "l6",
      title: "A Missed Lab",
      type: "Conversation",
      intro: "Dengarkan percakapan antara seorang mahasiswa dan dosen kimianya.",
      script: [
        { s: "M", t: "Hi, Dr. Patel. I missed the chemistry lab on Tuesday because I had a fever. Is there any way I can make it up?" },
        { s: "W", t: "I'm sorry you were sick. Yes, we allow one make-up lab per semester. Did you get a note from the health center?" },
        { s: "M", t: "I did. I have it right here." },
        { s: "W", t: "Good. The make-up session is on Friday afternoon at two o'clock in room two ten. You'll do the same experiment, measuring the rate of a reaction at different temperatures. Make sure you read the procedure beforehand, because the teaching assistant won't have time to explain everything." },
        { s: "M", t: "Friday at two? I have a history class until two thirty." },
        { s: "W", t: "In that case, you could come to the Thursday evening section instead. It starts at six. Just tell the teaching assistant that I sent you." },
        { s: "M", t: "Thursday works. Thank you so much." }
      ],
      questions: [
        { id: "l6q1", q: "Why did the student miss the lab?",
          options: ["He was sick", "He had a history exam", "He forgot the time", "He was working"], answer: 0,
          explain: "'I missed the chemistry lab on Tuesday because I had a fever.'" },
        { id: "l6q2", q: "What does the professor ask the student for?",
          options: ["A note from the health center", "His lab report", "A list of his classes", "Permission from the teaching assistant"], answer: 0,
          explain: "'Did you get a note from the health center?'" },
        { id: "l6q3", q: "What does the professor tell the student to do before the make-up lab?",
          options: ["Read the procedure", "Meet with the teaching assistant", "Buy new lab equipment", "Repeat Tuesday's experiment at home"], answer: 0,
          explain: "'Make sure you read the procedure beforehand, because the teaching assistant won't have time to explain everything.'" },
        { id: "l6q4", q: "What will the student probably do?",
          options: ["Attend the Thursday evening lab section", "Attend the Friday afternoon session", "Skip his history class", "Drop the chemistry course"], answer: 0,
          explain: "Jadwal Jumat bentrok dengan kelas sejarah; dosen menawarkan Kamis malam dan mahasiswa menjawab 'Thursday works.'" }
      ]
    },
    {
      id: "l7",
      title: "The Red Planet",
      type: "Lecture · Astronomy",
      intro: "Dengarkan bagian dari kuliah astronomi.",
      script: [
        { s: "M", t: "Let's talk about Mars, often called the Red Planet. Why is it red? The short answer is rust. The Martian surface is covered with dust and rocks rich in iron oxide, the same compound that forms when iron rusts here on Earth. Winds spread this fine dust across the planet and even into the atmosphere, which is why the Martian sky can look pinkish or butterscotch in color." },
        { s: "M", t: "Speaking of the atmosphere, it's extremely thin. The air pressure at the surface is less than one percent of Earth's, and the atmosphere is made up mostly of carbon dioxide. Because it's so thin, it can't hold much heat, so temperatures can swing dramatically between day and night." },
        { s: "M", t: "Mars is also smaller than Earth, about half the diameter, and its surface gravity is only about thirty-eight percent of ours. To give you an idea, a jump that lifts you thirty centimeters off the ground here would lift you nearly eighty centimeters on Mars." },
        { s: "M", t: "Now, one of the most exciting questions about Mars is water. Today, liquid water can't last long on the surface. But features such as dried riverbeds, and minerals that only form in water, suggest that billions of years ago Mars was much wetter. That's a big reason scientists search there for signs of ancient life." }
      ],
      questions: [
        { id: "l7q1", q: "According to the professor, why does Mars look red?",
          options: ["Its surface contains a lot of iron oxide", "Its atmosphere reflects red light from the Sun", "It is covered with red ice", "It is very hot"], answer: 0,
          explain: "'The Martian surface is covered with dust and rocks rich in iron oxide', yaitu karat." },
        { id: "l7q2", q: "What does the professor say about the Martian atmosphere?",
          options: ["It is very thin and mostly carbon dioxide", "It is thicker than Earth's", "It keeps temperatures steady", "It contains a lot of oxygen"], answer: 0,
          explain: "Tekanannya kurang dari 1% Bumi dan 'made up mostly of carbon dioxide'. Karena tipis, suhunya justru berubah drastis." },
        { id: "l7q3", q: "Why does the professor mention jumping?",
          options: ["To illustrate how weak the gravity on Mars is", "To describe how astronauts train", "To explain how dust storms begin", "To compare the sizes of Earth and Mars"], answer: 0,
          explain: "Contoh lompatan (30 cm → hampir 80 cm) menggambarkan gravitasi Mars yang hanya sekitar 38% Bumi." },
        { id: "l7q4", q: "Why do scientists look for signs of ancient life on Mars?",
          options: ["There is evidence that Mars was once much wetter", "Liquid water is common on its surface today", "Its atmosphere is similar to Earth's", "Living organisms have already been found there"], answer: 0,
          explain: "Dasar sungai kering dan mineral yang terbentuk di air menunjukkan Mars dulu basah. 'That's a big reason scientists search there for signs of ancient life.'" }
      ]
    },
    {
      id: "l8",
      title: "The Birth of Impressionism",
      type: "Lecture · Art History",
      intro: "Dengarkan bagian dari kuliah sejarah seni.",
      script: [
        { s: "W", t: "Today we begin our unit on Impressionism. The movement actually got its name almost by accident. In 1874, a group of artists who had been rejected by the official art establishment in Paris organized their own exhibition. One of the paintings was Claude Monet's Impression, Sunrise, a hazy view of a harbor at dawn." },
        { s: "W", t: "A critic named Louis Leroy used that title to mock the whole group, calling them Impressionists. He meant it as an insult, but the artists eventually adopted the name themselves." },
        { s: "W", t: "So what made their work so different? Traditional painters usually worked in studios and aimed for smooth, highly detailed finishes. The Impressionists wanted to capture how light and color change from moment to moment. They often painted outdoors, worked quickly, and left their brushstrokes visible." },
        { s: "W", t: "Technology helped, too. In the 1840s, paint sold in small metal tubes was introduced. Before that, artists usually had to grind and mix their own pigments, which made painting outside very inconvenient. With tubes, painters could carry a full range of colors into the countryside." }
      ],
      questions: [
        { id: "l8q1", q: "How did Impressionism get its name?",
          options: ["A critic used the title of a Monet painting to mock the group", "The artists chose it at their first meeting", "It came from the name of a gallery in Paris", "A museum gave the name to the group"], answer: 0,
          explain: "Kritikus Louis Leroy memakai judul 'Impression, Sunrise' untuk mengejek; para seniman kemudian menerima nama itu." },
        { id: "l8q2", q: "What were the Impressionists mainly trying to capture?",
          options: ["The way light and color change from moment to moment", "Detailed portraits of famous people", "Scenes from ancient history", "Perfectly smooth surfaces"], answer: 0,
          explain: "'The Impressionists wanted to capture how light and color change from moment to moment.'" },
        { id: "l8q3", q: "According to the professor, how did traditional painters usually work?",
          options: ["In studios, aiming for smooth, detailed finishes", "Outdoors, using quick brushstrokes", "Only with paint from metal tubes", "In groups, sharing one canvas"], answer: 0,
          explain: "'Traditional painters usually worked in studios and aimed for smooth, highly detailed finishes.'" },
        { id: "l8q4", q: "Why does the professor mention paint tubes?",
          options: ["They made it practical to paint outdoors", "They made paintings last longer", "They were invented by Monet", "They made paint cheaper than canvas"], answer: 0,
          explain: "Sebelum ada tube, melukis di luar 'very inconvenient'; dengan tube pelukis bisa membawa semua warna ke alam terbuka." }
      ]
    },
    {
      id: "l9",
      title: "Opportunity Cost",
      type: "Lecture · Economics",
      intro: "Dengarkan bagian dari kuliah ekonomi.",
      script: [
        { s: "M", t: "Today's concept is one of the most important in economics: opportunity cost. The opportunity cost of a choice is the value of the next best alternative you give up when you make that choice." },
        { s: "M", t: "Let me give you an example. Suppose you have a free Saturday afternoon. You could work a shift at a cafe and earn sixty dollars, or you could go to a concert with friends. If you choose the concert, the ticket price isn't the only cost. You're also giving up the sixty dollars you could have earned. That sixty dollars is part of your opportunity cost." },
        { s: "M", t: "Notice that opportunity cost isn't always about money. If you spend the evening studying for an exam, the opportunity cost might be the sleep you didn't get, or the time you could have spent with friends." },
        { s: "M", t: "So why does this matter? People and businesses often focus only on the money they actually spend, and they forget about the alternatives they give up. Thinking in terms of opportunity cost helps you make better decisions, because it forces you to compare all your options, not just the obvious ones." }
      ],
      questions: [
        { id: "l9q1", q: "How does the professor define opportunity cost?",
          options: ["The value of the next best alternative given up", "The total amount of money spent on a purchase", "The price of a concert ticket", "The profit a business earns"], answer: 0,
          explain: "'the value of the next best alternative you give up when you make that choice.'" },
        { id: "l9q2", q: "In the professor's example, what is part of the opportunity cost of going to the concert?",
          options: ["The sixty dollars that could have been earned at the cafe", "The cost of transportation", "The time spent buying the ticket", "The price of food at the concert"], answer: 0,
          explain: "'You're also giving up the sixty dollars you could have earned. That sixty dollars is part of your opportunity cost.'" },
        { id: "l9q3", q: "What point does the professor make with the example of studying for an exam?",
          options: ["Opportunity cost is not always measured in money", "Studying is always the best choice", "Sleep has no economic value", "Students should work instead of studying"], answer: 0,
          explain: "Kalimat pembuka bagian itu: 'opportunity cost isn't always about money.'" },
        { id: "l9q4", q: "According to the professor, why is the idea of opportunity cost useful?",
          options: ["It makes people compare all of their options", "It helps people spend more money", "It shows that every choice is free", "It explains why prices rise"], answer: 0,
          explain: "'it forces you to compare all your options, not just the obvious ones.'" }
      ]
    },
    {
      id: "l10",
      title: "How Caves Form",
      type: "Lecture · Geology",
      intro: "Dengarkan bagian dari kuliah geologi.",
      script: [
        { s: "W", t: "Most of the world's large caves form in a type of rock called limestone. To understand how, we need to start with rain. As rainwater falls through the air and soaks through the soil, it absorbs carbon dioxide and becomes slightly acidic. It forms a weak acid called carbonic acid." },
        { s: "W", t: "Limestone is made mostly of calcium carbonate, which slowly dissolves in this weak acid. As acidic water seeps through cracks in the rock, it gradually widens them. Over hundreds of thousands of years, small cracks can grow into long passages and huge chambers." },
        { s: "W", t: "Caves also contain some fascinating formations. When water dripping from a cave ceiling loses some of its carbon dioxide, it can no longer hold all of its dissolved minerals, so it leaves behind a tiny amount of calcium carbonate. Drop by drop, these deposits build up. Formations that hang down from the ceiling are called stalactites, and those that rise up from the floor are called stalagmites." },
        { s: "W", t: "These formations grow incredibly slowly, often just a centimeter or so per century. That's why visitors are asked not to touch them. The natural oils from our skin can stop them from growing." }
      ],
      questions: [
        { id: "l10q1", q: "According to the professor, how does rainwater become acidic?",
          options: ["It absorbs carbon dioxide from the air and soil", "It dissolves limestone in the clouds", "It mixes with salt from the ocean", "It is heated underground"], answer: 0,
          explain: "'it absorbs carbon dioxide and becomes slightly acidic', membentuk carbonic acid." },
        { id: "l10q2", q: "Why do large caves often form in limestone?",
          options: ["Limestone slowly dissolves in weak acid", "Limestone is softer than soil", "Limestone contains many empty spaces from the start", "Limestone melts at low temperatures"], answer: 0,
          explain: "Limestone sebagian besar kalsium karbonat 'which slowly dissolves in this weak acid', sehingga retakan makin lebar." },
        { id: "l10q3", q: "What is the difference between stalactites and stalagmites?",
          options: ["Stalactites hang from the ceiling; stalagmites rise from the floor", "Stalactites are made of ice; stalagmites are made of rock", "Stalactites grow faster than stalagmites", "Stalactites form only in limestone caves"], answer: 0,
          explain: "'Formations that hang down from the ceiling are called stalactites, and those that rise up from the floor are called stalagmites.'" },
        { id: "l10q4", q: "Why are visitors asked not to touch cave formations?",
          options: ["Oils from skin can stop their growth", "The formations are sharp and dangerous", "Touching them causes them to break immediately", "They contain harmful chemicals"], answer: 0,
          explain: "'The natural oils from our skin can stop them from growing.' Pertumbuhannya sangat lambat, jadi kerusakan sulit pulih." }
      ]
    }
  ],

  /* ───────────── KOSAKATA AKADEMIK ───────────── */
  vocab: [
    { w: "abundant", pos: "adj", id: "melimpah, berlimpah", syn: "plentiful", ex: "Fresh water is abundant in this region." },
    { w: "accumulate", pos: "v", id: "mengumpulkan, menumpuk", syn: "gather", ex: "Snow accumulated on the roof overnight." },
    { w: "adjacent", pos: "adj", id: "bersebelahan, berdekatan", syn: "neighboring", ex: "The library is adjacent to the science building." },
    { w: "alter", pos: "v", id: "mengubah", syn: "change", ex: "Climate change may alter migration patterns." },
    { w: "ambiguous", pos: "adj", id: "ambigu, bermakna ganda", syn: "unclear", ex: "The instructions were ambiguous, so many students were confused." },
    { w: "anticipate", pos: "v", id: "memperkirakan, mengantisipasi", syn: "expect", ex: "Organizers anticipate a large crowd this year." },
    { w: "apparent", pos: "adj", id: "jelas, tampak", syn: "obvious", ex: "It soon became apparent that the plan would not work." },
    { w: "arbitrary", pos: "adj", id: "sembarang, sewenang-wenang", syn: "random", ex: "The boundary between the two zones is arbitrary." },
    { w: "assess", pos: "v", id: "menilai, mengevaluasi", syn: "evaluate", ex: "Teachers assess students' progress every month." },
    { w: "coherent", pos: "adj", id: "runtut, masuk akal", syn: "logical", ex: "Her essay presented a coherent argument." },
    { w: "comprise", pos: "v", id: "terdiri atas", syn: "consist of", ex: "The committee comprises ten members." },
    { w: "concise", pos: "adj", id: "ringkas, padat", syn: "brief", ex: "Write a concise summary of the article." },
    { w: "conventional", pos: "adj", id: "lazim, konvensional", syn: "traditional", ex: "Electric cars are replacing conventional vehicles." },
    { w: "crucial", pos: "adj", id: "sangat penting, menentukan", syn: "essential", ex: "Water is crucial for all living things." },
    { w: "deteriorate", pos: "v", id: "memburuk", syn: "worsen", ex: "The old bridge has deteriorated over time." },
    { w: "diminish", pos: "v", id: "berkurang, mengecil", syn: "decrease", ex: "The pain diminished after a few hours." },
    { w: "disperse", pos: "v", id: "menyebar, membubarkan", syn: "scatter", ex: "Wind helps disperse the seeds of many plants." },
    { w: "distinct", pos: "adj", id: "berbeda jelas, khas", syn: "separate", ex: "The two species have distinct songs." },
    { w: "emerge", pos: "v", id: "muncul", syn: "appear", ex: "New evidence emerged during the investigation." },
    { w: "enhance", pos: "v", id: "meningkatkan, memperbaiki", syn: "improve", ex: "Good lighting can enhance a photograph." },
    { w: "evident", pos: "adj", id: "jelas, nyata", syn: "clear", ex: "Her talent was evident from an early age." },
    { w: "feasible", pos: "adj", id: "layak, mungkin dilakukan", syn: "possible", ex: "Building a bridge here is not economically feasible." },
    { w: "fluctuate", pos: "v", id: "naik turun, berfluktuasi", syn: "vary", ex: "Prices fluctuate depending on the season." },
    { w: "inevitable", pos: "adj", id: "tak terhindarkan", syn: "unavoidable", ex: "Some mistakes are inevitable when learning a language." },
    { w: "inherent", pos: "adj", id: "melekat, bawaan", syn: "built-in", ex: "Every investment has inherent risks." },
    { w: "integrate", pos: "v", id: "memadukan, mengintegrasikan", syn: "combine", ex: "The course integrates theory and practice." },
    { w: "mitigate", pos: "v", id: "mengurangi (dampak buruk)", syn: "lessen", ex: "Trees can mitigate the effects of urban heat." },
    { w: "notion", pos: "n", id: "gagasan, anggapan", syn: "idea", ex: "The notion that the Earth is flat was abandoned long ago." },
    { w: "obsolete", pos: "adj", id: "usang, tidak dipakai lagi", syn: "outdated", ex: "Typewriters became obsolete with the rise of computers." },
    { w: "prevalent", pos: "adj", id: "lazim, tersebar luas", syn: "widespread", ex: "This disease is prevalent in tropical areas." },
    { w: "profound", pos: "adj", id: "mendalam, besar pengaruhnya", syn: "deep", ex: "The invention had a profound effect on society." },
    { w: "reluctant", pos: "adj", id: "enggan", syn: "unwilling", ex: "He was reluctant to speak in front of the class." },
    { w: "scarce", pos: "adj", id: "langka, sedikit", syn: "rare", ex: "Food was scarce during the long winter." },
    { w: "subsequent", pos: "adj", id: "berikutnya, selanjutnya", syn: "following", ex: "Subsequent studies confirmed the results." },
    { w: "sustain", pos: "v", id: "mempertahankan, menopang", syn: "maintain", ex: "The river sustains many farming communities." },
    { w: "undermine", pos: "v", id: "melemahkan, merusak", syn: "weaken", ex: "Constant criticism can undermine a person's confidence." },
    { w: "vital", pos: "adj", id: "sangat penting, vital", syn: "necessary", ex: "Sleep is vital for good health." },
    { w: "yield", pos: "v/n", id: "menghasilkan; hasil", syn: "produce", ex: "This land yields two harvests a year." },
    { w: "consequence", pos: "n", id: "akibat, konsekuensi", syn: "result", ex: "Pollution has serious consequences for wildlife." },
    { w: "rigid", pos: "adj", id: "kaku", syn: "stiff", ex: "The rules were too rigid to allow any exceptions." }
  ],

  /* ───────────── WRITING ───────────── */
  writing: [
    {
      id: "wr1",
      kind: "Academic Discussion",
      title: "Online Courses at Universities",
      minutes: 10, target: 100,
      professor: "Over the past decade, many universities have moved some of their courses entirely online. Supporters say online learning gives students more flexibility, while critics believe it lowers the quality of education. Should universities offer more courses online? Why or why not?",
      students: [
        { name: "Maya", text: "I think universities should offer more online courses. Many students work part-time, and online classes let them study when it fits their schedule. Recorded lectures can also be watched again before exams." },
        { name: "Kevin", text: "I disagree. In online classes it is harder to ask questions and build relationships with classmates. A lot of real learning happens in discussions, and that is difficult to replace with a screen." }
      ],
      outline: [
        "Kalimat 1: nyatakan posisimu dengan jelas (setuju/tidak, atau posisi tengah).",
        "Tanggapi salah satu mahasiswa: 'Although Kevin makes a good point about ..., I believe ...'.",
        "Berikan alasan BARU yang belum disebut Maya/Kevin (mis. biaya, akses bagi mahasiswa di daerah).",
        "Tambahkan contoh spesifik (pengalaman pribadi atau hipotetis).",
        "Kalimat penutup singkat yang menegaskan posisi."
      ]
    },
    {
      id: "wr2",
      kind: "Academic Discussion",
      title: "Banning Single-Use Plastics",
      minutes: 10, target: 100,
      professor: "Plastic waste is a growing environmental problem. Some governments have banned single-use plastic items such as bags and straws. Others argue that it is better to invest in recycling systems and let people choose. Which approach do you think is more effective, and why?",
      students: [
        { name: "Laila", text: "A ban is more effective. Recycling sounds good, but in reality only a small portion of plastic is actually recycled. If the items are not available, people quickly get used to alternatives." },
        { name: "Tom", text: "I think bans are too extreme. Some people, like those with disabilities, really need plastic straws. Better recycling and education would reduce waste without taking choices away." }
      ],
      outline: [
        "Pilih posisi: larangan, daur ulang, atau kombinasi keduanya.",
        "Akui argumen pihak lain secara singkat (concession).",
        "Berikan satu alasan utama yang kuat dengan penjelasan sebab-akibat.",
        "Contoh konkret: kebijakan kota tertentu atau kebiasaan di sekitarmu.",
        "Tutup dengan rekomendasi singkat."
      ]
    },
    {
      id: "wr3",
      kind: "Essay",
      title: "Studying Alone or in a Group",
      minutes: 30, target: 300,
      professor: "Some people prefer to study alone, while others prefer to study with a group. Which do you prefer? Use specific reasons and examples to support your answer.",
      students: [],
      outline: [
        "Introduction: parafrase pertanyaan + thesis statement (pilihanmu + 2 alasan).",
        "Body 1: alasan pertama + penjelasan + contoh spesifik.",
        "Body 2: alasan kedua + penjelasan + contoh spesifik.",
        "(Opsional) Concession: akui kelebihan pilihan lain, lalu bantah.",
        "Conclusion: ulangi thesis dengan kata berbeda."
      ]
    },
    {
      id: "wr4",
      kind: "Essay",
      title: "Technology and Social Life",
      minutes: 30, target: 300,
      professor: "Do you agree or disagree with the following statement? Modern technology has made people less social than they were in the past. Use specific reasons and examples to support your answer.",
      students: [],
      outline: [
        "Introduction: konteks singkat + posisi (agree/disagree/partly).",
        "Body 1: alasan pertama dengan contoh (mis. media sosial vs. bertemu langsung).",
        "Body 2: alasan kedua dengan contoh (mis. komunitas online, keluarga jarak jauh).",
        "Concession + rebuttal.",
        "Conclusion."
      ]
    }
  ],

  phrases: [
    "In my opinion, ... / From my perspective, ...",
    "Although [nama] makes a valid point about ..., I believe ...",
    "One major reason is that ...",
    "For instance, ... / To illustrate, ...",
    "Moreover, ... / In addition, ...",
    "As a result, ... / Consequently, ...",
    "On the other hand, ...",
    "In conclusion, ... / Overall, ..."
  ]
};
