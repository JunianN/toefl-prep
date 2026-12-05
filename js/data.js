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
    { id: "s1", q: "_____ the Industrial Revolution, most goods were produced by hand.",
      options: ["Before", "Because", "Although", "When it was"], answer: 0,
      explain: "Yang mengikuti adalah frasa benda (the Industrial Revolution), jadi butuh preposisi: Before. 'Because' dan 'Although' adalah konjungsi yang butuh klausa (subjek + verb)." },
    { id: "s2", q: "The Amazon rainforest, _____ covers much of northern Brazil, is home to millions of species.",
      options: ["it", "which", "what", "where"], answer: 1,
      explain: "Dibutuhkan relative pronoun untuk benda yang berfungsi sebagai subjek dari 'covers': which. 'Where' menggantikan keterangan tempat, bukan subjek." },
    { id: "s3", q: "Not until the 1960s _____ widely available to the public.",
      options: ["computers were", "were computers", "computers have been", "had computers"], answer: 1,
      explain: "Kalimat yang diawali 'Not until ...' memakai inversi (auxiliary sebelum subjek): were computers." },
    { id: "s4", q: "Bees communicate _____ a series of movements known as the waggle dance.",
      options: ["by means of", "by mean", "mean of", "the means"], answer: 0,
      explain: "Idiom yang benar adalah 'by means of' (dengan cara/melalui)." },
    { id: "s5", q: "The more carefully a student prepares, _____.",
      options: ["the better the results", "better results", "the results are better", "results better"], answer: 0,
      explain: "Pola double comparative: The + comparative ..., the + comparative ... → 'the better the results'." },
    { id: "s6", q: "Jupiter is _____ planet in our solar system.",
      options: ["larger", "the largest", "largest", "the most large"], answer: 1,
      explain: "Membandingkan satu benda dengan seluruh kelompok → superlative dengan 'the': the largest. 'Large' adalah kata pendek, jadi pakai -est, bukan 'most'." },
    { id: "s7", q: "_____ in 1636, Harvard is the oldest institution of higher learning in the United States.",
      options: ["Founded", "It was founded", "Founding", "To found"], answer: 0,
      explain: "Reduced clause pasif (Harvard didirikan) → past participle 'Founded'. 'It was founded' membuat dua klausa tanpa konjungsi." },
    { id: "s8", q: "The professor suggested that each student _____ a topic by Friday.",
      options: ["chooses", "choose", "chose", "will choose"], answer: 1,
      explain: "Setelah 'suggest/recommend/insist that', dipakai subjunctive: verb bentuk dasar tanpa -s → choose." },
    { id: "s9", q: "Copper is valued for _____ to conduct electricity efficiently.",
      options: ["it can", "its ability", "able", "the able"], answer: 1,
      explain: "Setelah preposisi 'for' dibutuhkan frasa benda: its ability (to conduct ...)." },
    { id: "s10", q: "Rarely _____ such a severe drought in this region.",
      options: ["there has been", "has there been", "there been", "been there"], answer: 1,
      explain: "Adverb negatif (Rarely, Seldom, Never) di awal kalimat → inversi: has there been." },
    { id: "s11", q: "Many scientists believe that the dinosaurs _____ by a massive asteroid impact.",
      options: ["wiped out", "were wiped out", "wiping out", "had wiped out"], answer: 1,
      explain: "Dinosaurus adalah penerima aksi (ada 'by ...'), jadi kalimat pasif: were wiped out." },
    { id: "s12", q: "_____ is a common misconception that bats are blind.",
      options: ["That", "There", "It", "What"], answer: 2,
      explain: "Pola 'It is + noun + that-clause'. 'It' adalah subjek antisipatif untuk klausa 'that bats are blind'." },
    { id: "s13", q: "Neither the manager nor the employees _____ aware of the change.",
      options: ["was", "were", "is being", "has been"], answer: 1,
      explain: "Pada 'neither ... nor', verb mengikuti subjek yang paling dekat (the employees, jamak) → were." },
    { id: "s14", q: "The museum's collection includes paintings, sculptures, and _____.",
      options: ["photographs are rare", "rare photographs", "photographing rarely", "it has rare photographs"], answer: 1,
      explain: "Parallel structure: daftar berisi kata benda (paintings, sculptures), jadi item terakhir juga frasa benda: rare photographs." },
    { id: "s15", q: "Had the team started earlier, they _____ the project on time.",
      options: ["would finish", "will finish", "would have finished", "had finished"], answer: 2,
      explain: "'Had the team started' = 'If the team had started' (conditional tipe 3, inversi). Pasangannya: would have + V3." },
    { id: "s16", q: "The Great Barrier Reef is _____ that it can be seen from space.",
      options: ["so large", "such large", "too large", "very large"], answer: 0,
      explain: "Pola 'so + adjective + that ...' (begitu ... sehingga). 'Such' dipakai sebelum frasa benda (such a large reef)." },
    { id: "s17", q: "Only after the experiment was repeated several times _____ confident in the results.",
      options: ["the researchers felt", "did the researchers feel", "the researchers did feel", "felt the researchers"], answer: 1,
      explain: "'Only after ...' di awal kalimat memicu inversi di klausa utama: did the researchers feel." },
    { id: "s18", q: "Alexander Graham Bell, _____ the telephone, was also interested in teaching the deaf.",
      options: ["who invented", "he invented", "invented", "was inventing"], answer: 0,
      explain: "Butuh klausa relatif yang menjelaskan Bell tanpa membuat verb utama baru: who invented. (Appositive 'the inventor of' juga benar, tapi tidak ada di opsi.)" },
    { id: "s19", q: "It is essential that every applicant _____ a valid passport.",
      options: ["has", "have", "had", "having"], answer: 1,
      explain: "Setelah 'It is essential/important/necessary that', dipakai subjunctive: verb bentuk dasar → have." },
    { id: "s20", q: "The population of Tokyo is larger than _____ of any other city in Japan.",
      options: ["it", "that", "those", "this"], answer: 1,
      explain: "Membandingkan populasi dengan populasi (tunggal) → 'that of'. 'Those of' dipakai untuk benda jamak." }
  ],

  /* ───────────── STRUCTURE: Written Expression (Error Identification) ───────────── */
  written: [
    { id: "w1", parts: ["The ", ["A", "children's"], " book ", ["B", "was written"], " by ", ["C", "a author"], " ", ["D", "who lived"], " in Maine."], answer: 2,
      explain: "'author' diawali bunyi vokal, jadi artikelnya 'an author', bukan 'a author'." },
    { id: "w2", parts: ["Each of the ", ["A", "participants"], " ", ["B", "have received"], " ", ["C", "a certificate"], " ", ["D", "after"], " the workshop."], answer: 1,
      explain: "Subjeknya 'Each' (tunggal), jadi verb harus 'has received'." },
    { id: "w3", parts: ["Penguins are ", ["A", "flightless birds"], " ", ["B", "that"], " ", ["C", "lives mainly"], " ", ["D", "in the Southern Hemisphere"], "."], answer: 2,
      explain: "'that' merujuk ke 'birds' (jamak), jadi verb harus 'live', bukan 'lives'." },
    { id: "w4", parts: ["The ", ["A", "discovery"], " of penicillin ", ["B", "was one of"], " the ", ["C", "most important"], " ", ["D", "advance"], " in medicine."], answer: 3,
      explain: "Setelah 'one of the ...' selalu kata benda jamak: advances." },
    { id: "w5", parts: ["Mount Everest, ", ["A", "the highest mountain"], " ", ["B", "in the world"], ", ", ["C", "are located"], " ", ["D", "on the border"], " of Nepal and China."], answer: 2,
      explain: "Subjeknya 'Mount Everest' (tunggal); appositive di antara koma tidak mengubah subjek → 'is located'." },
    { id: "w6", parts: ["She ", ["A", "enjoys"], " reading, ", ["B", "to swim"], ", and ", ["C", "hiking"], " ", ["D", "on weekends"], "."], answer: 1,
      explain: "Parallel structure: reading, swimming, hiking (semua gerund). 'to swim' merusak paralelisme." },
    { id: "w7", parts: ["The scientist ", ["A", "has studied"], " volcanoes ", ["B", "since"], " ", ["C", "more than"], " ", ["D", "twenty years"], "."], answer: 1,
      explain: "Untuk durasi waktu (twenty years) dipakai 'for'. 'Since' dipakai untuk titik waktu (since 2005)." },
    { id: "w8", parts: [["A", "Despite of"], " the heavy rain, the ", ["B", "outdoor"], " concert ", ["C", "continued"], " ", ["D", "as planned"], "."], answer: 0,
      explain: "'Despite' tidak diikuti 'of'. Yang benar: 'Despite the heavy rain' atau 'In spite of the heavy rain'." },
    { id: "w9", parts: ["Water ", ["A", "boils at"], " ", ["B", "a lower temperature"], " ", ["C", "at high altitudes"], " ", ["D", "as"], " at sea level."], answer: 3,
      explain: "Comparative (lower) dipasangkan dengan 'than', bukan 'as'." },
    { id: "w10", parts: ["The ", ["A", "newly elected"], " mayor promised ", ["B", "to reduce"], " taxes, ", ["C", "improving"], " schools, and ", ["D", "repair"], " roads."], answer: 2,
      explain: "Parallel structure setelah 'to': (to) reduce, (to) improve, (to) repair. 'improving' tidak paralel." },
    { id: "w11", parts: ["The ", ["A", "informations"], " in the report ", ["B", "was"], " collected ", ["C", "from"], " ", ["D", "several sources"], "."], answer: 0,
      explain: "'Information' adalah uncountable noun, tidak pernah diberi -s." },
    { id: "w12", parts: ["Neither of the two ", ["A", "proposals"], " ", ["B", "were"], " accepted ", ["C", "by"], " the ", ["D", "committee"], "."], answer: 1,
      explain: "'Neither of ...' diperlakukan tunggal dalam TOEFL → 'was accepted'." },
    { id: "w13", parts: ["Sharks ", ["A", "have been"], " ", ["B", "swimming"], " in the oceans ", ["C", "for"], " ", ["D", "hundreds of millions years"], "."], answer: 3,
      explain: "Yang benar 'hundreds of millions of years'. Setelah 'hundreds of millions' dibutuhkan 'of' sebelum kata bendanya." },
    { id: "w14", parts: ["The ", ["A", "teacher"], " asked the students ", ["B", "to be quiet"], " and ", ["C", "listening"], " ", ["D", "carefully"], "."], answer: 2,
      explain: "Parallel: asked the students to be quiet and (to) listen carefully. 'listening' harus 'listen'." },
    { id: "w15", parts: ["Although ", ["A", "it was"], " raining, ", ["B", "but"], " the children ", ["C", "played"], " ", ["D", "outside"], "."], answer: 1,
      explain: "'Although' dan 'but' tidak dipakai bersamaan dalam satu kalimat. Hapus 'but'." }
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
    }
  ],

  /* ───────────── LISTENING ─────────────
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
