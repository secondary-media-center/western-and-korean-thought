import type {
  CrossTraditionBridge,
  EmbeddedTradition,
  Theorist,
} from '../types/theory';

/**
 * 22 foundational Korean philosophers, literary critics, poets, and theorists
 * spanning 1,400 years from Unified Silla to the present, synchronized across all
 * seven historical eras alongside the Western literary-theoretical canon.
 *
 * Thinker names include their original Hangul (한글) in `nativeName`, while all
 * philosophical exposition, literary theory, concepts, and criticism are in English.
 */
export const KOREAN_THEORISTS: Theorist[] = [
  // =========================================================================
  // ERA 01: ANTIQUITY & CLASSICAL FOUNDATIONS (Three Kingdoms, Unified Silla & Goryeo)
  // =========================================================================
  {
    id: 'wonhyo',
    catalogueNo: 'K01',
    name: 'Wonhyo',
    nativeName: '원효',
    tradition: 'korean',
    lifespan: '617–686',
    sortYear: 617,
    origin: 'Gyeongju, Unified Silla',
    eraId: 'antiquity',
    movement: 'Hwajaeng & One Mind Buddhism',
    threads: ['reality-hyperreality', 'form-sign', 'ethics-value'],
    coreQuestion:
      'How can mutually warring doctrines and dualistic signs be harmonized without collapsing their distinct truths?',
    philosophicalFoundation:
      'Korea’s most celebrated Buddhist philosopher, Wonhyo synthesized Mahayana Madhyamaka emptiness and Yogacara consciousness-only philosophy into the paradigm of Ilshim (One Mind) and Hwajaeng (Harmonization of Disputes). Legend holds that after drinking water from a skull in pitch darkness—finding it sweet at night and nauseating at dawn—he realized that all phenomenal distinctions arise from the activity of mind itself.',
    literaryTheory:
      'Wonhyo pioneered an anti-dogmatic hermeneutics of reading: rather than treating conflicting scriptures or texts as mutually exclusive errors, he demonstrates how each statement opens a partial perspective onto the unconditioned One Mind while simultaneously warning that clinging literally to words mistakes the pointing finger for the moon.',
    pullQuote: {
      text: 'When mind arises, myriad dharmas arise; when mind ceases, cave and skull are not two.',
      source: 'Awakening of Faith Commentary & Silla Biography (7th c.)',
    },
    concepts: [
      {
        term: 'Ilshim (One Mind)',
        gloss:
          'The non-dual ground uniting absolute emptiness (Thusness) and phenomenal arising-and-ceasing without splitting reality into two separate worlds.',
      },
      {
        term: 'Hwajaeng (Harmonization of Disputes)',
        gloss:
          'A dialectical hermeneutic that resolves doctrinal contradictions by showing how opposing positions capture complementary facets of truth.',
      },
      {
        term: 'Muye (Unobstructed Freedom)',
        gloss:
          'Liberated engagement with everyday vernacular life, song, and folk dance beyond monastic elitism.',
      },
    ],
    majorWorks: [
      {
        title: 'Commentary on the Awakening of Faith in the Mahayana',
        year: 'c. 665',
        sortYear: 665,
        significance:
          'Masterwork articulating the two aspects of One Mind—Suchness and phenomenal change—revered across East Asia as the Haedong Commentary.',
      },
      {
        title: 'Treatise on the Harmonization of Disputes in Ten Aspects (Simmun Hwajaeng-non)',
        year: 'c. 670',
        sortYear: 670,
        significance:
          'Foundational treatise of Korean philosophical hermeneutics resolving ten classical Buddhist antinomies through non-dual logic.',
      },
    ],
    influences: [],
  },
  {
    id: 'uisang',
    catalogueNo: 'K02',
    name: 'Uisang',
    nativeName: '의상',
    tradition: 'korean',
    lifespan: '625–702',
    sortYear: 625,
    origin: 'Unified Silla / Buseoksa',
    eraId: 'antiquity',
    movement: 'Korean Hwaeom (Huayan) Philosophy',
    threads: ['reality-hyperreality', 'nature-ecology', 'form-sign'],
    coreQuestion:
      'How can a single poetic form or speck of dust contain and mirror the infinite interpenetration of the entire cosmos?',
    philosophicalFoundation:
      'Founder of Korean Hwaeom Buddhism and companion to Wonhyo, Uisang formulated a relational ontology of total interdependence (Yeongi / Dependent Origination) in which "One is in All, and All is in One" (Iljeukda Dajeukil). Nothing possesses isolated self-substance; every being exists only as a jewel reflecting every other jewel in Indra’s Net.',
    literaryTheory:
      'Uisang’s Beopseongge (Diagram of the Dharmadhatu) is one of world literature’s most astonishing fusions of philosophy and visual-spatial poetics: a 210-character hymn folded into a continuous labyrinthine seal-diagram whose beginning and end join seamlessly, embodying non-linear reading and ecological totality in pure poetic geometry.',
    pullQuote: {
      text: 'In one is all; in many is one. One is indeed all; many are indeed one. In a single mote of dust are contained the ten directions.',
      source: 'Beopseongge (Song of the Dharma-Realm, 668)',
    },
    concepts: [
      {
        term: 'Beopseongge (Seal-Diagram Poetics)',
        gloss:
          'A 210-character recursive poem inscribed along a 54-turn geometric labyrinth uniting visual architecture, cosmology, and meditative reading.',
      },
      {
        term: 'Iljeukda Dajeukil (One-in-All, All-in-One)',
        gloss:
          'Mutual interpenetration without obstruction: every particular phenomenon reflects and sustains the whole universe.',
      },
      {
        term: 'Dharmadhatu Interdependence',
        gloss:
          'Relational ontology dissolving the boundary between center and periphery, human observer and ecological cosmos.',
      },
    ],
    majorWorks: [
      {
        title: 'Diagram of the Dharmadhatu (Hwaeom Ilseung Beopgyedo)',
        year: '668',
        sortYear: 668,
        significance:
          'A landmark visual poem and commentary condensing the vast Avatamsaka Sutra into a single circulating seal of interdependent meaning.',
      },
      {
        title: 'White Lotus Contemplation and Hwaeom Lectures',
        year: 'c. 680',
        sortYear: 680,
        significance:
          'Oral teachings recorded by disciples shaping Korean monastic aesthetics and temple architecture such as Buseoksa.',
      },
    ],
    influences: [
      {
        fromId: 'wonhyo',
        relation: 'extends',
        note: 'Deepens Silla non-dual Buddhism into a rigorous spatial architecture of mutual interpenetration and poetic geometry.',
      },
    ],
  },
  {
    id: 'yigyubo',
    catalogueNo: 'K03',
    name: 'Yi Gyubo',
    nativeName: '이규보',
    tradition: 'korean',
    lifespan: '1168–1241',
    sortYear: 1168,
    origin: 'Goryeo Kingdom',
    eraId: 'antiquity',
    movement: 'Goryeo Poetics & Originality Criticism',
    threads: ['mimesis', 'aesthetics-sublime', 'form-sign'],
    coreQuestion:
      'Does great poetry imitate classical masters, or must it surge from fresh creative meaning and living vital energy?',
    philosophicalFoundation:
      'Living through military coups and Mongol invasions in Goryeo, Yi Gyubo grounded aesthetics in vital cosmic energy (Gi / Qi) and historical self-consciousness. Rather than viewing Korean letters as a derivative echo of Chinese antiquity, he celebrated indigenous myth (King Dongmyeong) and the irreducible singularity of each lived instant.',
    literaryTheory:
      'In his famous treatise on Sinui-ron (Theory of Fresh Meaning), Yi Gyubo launched a landmark revolt against derivative poetic imitation (Yongsa / borrowing archaic allusions). He argued that poetic diction is merely the servant of vital energy (Gi) and original vision (Ui): true art invents fresh images directly from perception rather than recycling dead metaphors.',
    pullQuote: {
      text: 'Poetry takes vital energy as its sovereign; to patch together the stale phrases of the ancients is to dress a living body in borrowed burial robes.',
      source: 'Baegun Soseol (Jottings of White Cloud, early 13th c.)',
    },
    concepts: [
      {
        term: 'Sinui-ron (Theory of Fresh Meaning)',
        gloss:
          'Rejection of mechanical classical allusion in favor of unprecedented poetic vision born from direct encounter with the world.',
      },
      {
        term: 'Gi-ju-ron (Sovereignty of Vital Energy)',
        gloss:
          'Treats rhythmic breath, emotional intensity, and living spirit (Gi) as the animating core of literary form above ornamental technique.',
      },
      {
        term: 'Indigenous Epic Consciousness',
        gloss:
          'Reclaiming Korean foundational myth and vernacular experience as dignified material for epic verse.',
      },
    ],
    majorWorks: [
      {
        title: 'Jottings of White Cloud (Baegun Soseol)',
        year: 'c. 1220',
        sortYear: 1220,
        significance:
          'One of Korea’s earliest sustained treatises of literary criticism, championing originality, vital energy, and formal candor.',
      },
      {
        title: 'Lay of King Dongmyeong (Dongmyeongwang-pyeon)',
        year: '1193',
        sortYear: 1193,
        significance:
          'Monumental narrative poem elevating Goguryeo founding myth into national literary canon.',
      },
    ],
    influences: [
      {
        fromId: 'uisang',
        relation: 'reframes',
        note: 'Shifts classical Korean aesthetics from cosmic Buddhist contemplation toward dynamic literary originality and historical epic.',
      },
    ],
  },

  // =========================================================================
  // ERA 02: EARLY MODERN & ENLIGHTENMENT (Joseon Neo-Confucianism & Silhak)
  // =========================================================================
  {
    id: 'toegye',
    catalogueNo: 'K04',
    name: 'Toegye Yi Hwang',
    nativeName: '퇴계 이황',
    tradition: 'korean',
    lifespan: '1501–1570',
    sortYear: 1501,
    origin: 'Andong, Joseon Korea',
    eraId: 'enlightenment',
    movement: 'Joseon Seongnihak (Li-Centered Neo-Confucianism)',
    threads: ['reality-hyperreality', 'ethics-value', 'psyche-subject'],
    coreQuestion:
      'Does moral truth originate in transcendent rational Principle (Li), and how do emotions reveal the architecture of the human mind?',
    philosophicalFoundation:
      'The towering architect of Korean Neo-Confucianism (Seongnihak), Toegye Yi Hwang conducted the legendary eight-year Four-Seven Debate with Gobong Gi Daeseung. Toegye insisted on a rigorous moral distinction between the Four Beginnings (compassion, shame, deference, moral discernment—which issue directly from pure Principle, Li) and the Seven Emotions (joy, anger, grief, fear, love, hate, desire—which issue from psychophysical energy, Gi).',
    literaryTheory:
      'Toegye formulated an austere, luminous poetics of Gyeong (reverent mindfulness) and moral cultivation: literature is never trivial ornament or escapist indulgence, but a mirror of cosmic pattern (Mun-i-jaedo, writing as vehicle of the Way). His vernacular sijo cycle Dosan Sibigok unites disciplined contemplation with intimate communion with mountains, streams, and living stillness.',
    pullQuote: {
      text: 'Principle (Li) is noble and has no opposite; when mindfulness (Gyeong) gathers the heart, the ten thousand things appear in crystalline clarity.',
      source: 'Ten Diagrams on Sage Learning (Seonghak Sipdo, 1568)',
    },
    concepts: [
      {
        term: 'Ibal-seol (Principle Issues Forth)',
        gloss:
          'Toegye’s bold thesis that moral Principle (Li) is not inert abstract law, but an active normative force generating ethical empathy.',
      },
      {
        term: 'Four-Seven Debate (Sadan Chiljeong-non)',
        gloss:
          'Korea’s landmark philosophical inquiry into the exact relationship between universal moral sentiments and embodied human passions.',
      },
      {
        term: 'Gyeong (Reverent Mindfulness)',
        gloss:
          'Sustained, lucid attentiveness uniting inner stillness and ethical action—the practical bridge between metaphysics and everyday reading.',
      },
    ],
    majorWorks: [
      {
        title: 'Ten Diagrams on Sage Learning (Seonghak Sipdo)',
        year: '1568',
        sortYear: 1568,
        significance:
          'Visual-philosophical masterwork distilling Neo-Confucian cosmology, psychology, and ethics into ten interconnected diagrams for the young king.',
      },
      {
        title: 'Twelve Songs of Dosan (Dosan Sibigok)',
        year: '1565',
        sortYear: 1565,
        significance:
          'Pioneering vernacular Hangul sijo sequence proving Korean lyric poetry can carry profound philosophical serenity.',
      },
    ],
    influences: [
      {
        fromId: 'wonhyo',
        relation: 'ruptures',
        note: 'Replaces Buddhist emptiness with Confucian moral Principle (Li) while inheriting Korea’s deep preoccupation with the structure of mind.',
      },
    ],
  },
  {
    id: 'yulgok',
    catalogueNo: 'K05',
    name: 'Yulgok Yi I',
    nativeName: '율곡 이이',
    tradition: 'korean',
    lifespan: '1536–1584',
    sortYear: 1536,
    origin: 'Gangneung / Paju, Joseon Korea',
    eraId: 'enlightenment',
    movement: 'Gi-Centered Neo-Confucianism & Reform',
    threads: ['reality-hyperreality', 'power-history', 'ethics-value'],
    coreQuestion:
      'Can abstract Principle ever act apart from concrete material energy, or is all thought, feeling, and social reform enacted through Gi?',
    philosophicalFoundation:
      'In his celebrated philosophical correspondence with Seong Hon, Yulgok Yi I countered Toegye’s dual-issuance model with the incisive formula Gi-bal I-seung Il-do ("Only material force Gi issues forth, and Principle Li rides upon it"). Through Itong Giguk ("Principle is universal, while Gi is particularized"), Yulgok grounded Korean metaphysics in concrete historical change and empirical governance.',
    literaryTheory:
      'Yulgok’s emphasis on concrete particularization and sincere lived engagement (Seong / Integrity) shaped a realistic aesthetic of natural clarity and public responsibility—seen in his Gosan Gugokga (Nine Songs of Mount Gosan), which translates the seasonal vitality of nature into an accessible, unforced vernacular poetics.',
    pullQuote: {
      text: 'Principle has no action of its own; it is material energy (Gi) that moves, while Principle rides within it as its intelligible pattern.',
      source: 'Collected Letters on the Four Beginnings and Seven Emotions (1572)',
    },
    concepts: [
      {
        term: 'Gi-bal I-seung (Gi Issues, Li Rides)',
        gloss:
          'Argues that every concrete event—including moral emotions and artistic expression—is initiated by physical-vital energy shaped by pattern.',
      },
      {
        term: 'Itong Giguk (Universal Li, Particular Gi)',
        gloss:
          'Explains unity-in-diversity: one universal coherence manifests through infinitely distinct material forms and historical epochs.',
      },
      {
        term: 'Silsim & Institutional Reform',
        gloss:
          'Translating philosophical sincerity into pragmatic legal, economic, and educational transformation of the commonwealth.',
      },
    ],
    majorWorks: [
      {
        title: 'Essentials of the Studies of the Sages (Seonghak Jipyo)',
        year: '1575',
        sortYear: 1575,
        significance:
          'Comprehensive synthesis of self-cultivation, epistemology, and pragmatic statecraft.',
      },
      {
        title: 'Nine Songs of Mount Gosan (Gosan Gugokga)',
        year: '1577',
        sortYear: 1577,
        significance:
          'Classic vernacular sijo cycle celebrating seasonal immediacy, clarity of perception, and communal study.',
      },
    ],
    influences: [
      {
        fromId: 'toegye',
        relation: 'ruptures',
        note: 'Challenges Toegye’s thesis that Principle (Li) independently initiates emotion, grounding philosophy in concrete material energy (Gi).',
      },
    ],
  },
  {
    id: 'parkjiwon',
    catalogueNo: 'K06',
    name: 'Yeonam Park Jiwon',
    nativeName: '연암 박지원',
    tradition: 'korean',
    lifespan: '1737–1805',
    sortYear: 1737,
    origin: 'Seoul, Joseon Korea',
    eraId: 'enlightenment',
    movement: 'Bukhak (Northern Learning) & Satirical Realism',
    threads: ['mimesis', 'form-sign', 'world-translation', 'reader-play'],
    coreQuestion:
      'How do satire, ironic travel, and vernacular observation shatter dogmatic orthodoxy and reinvent literary style?',
    philosophicalFoundation:
      'A brilliant Northern Learning (Bukhak) thinker who traveled across Qing China in 1780, Park Jiwon dismantled Joseon’s rigid Sinocentric superiority and aristocratic hypocrisy. Guided by Beopgo Changsin ("Learn from antiquity, yet invent the new"), he argued that truth lives in pragmatic utility, cross-border curiosity, and the everyday dignity of merchants, artisans, and outcasts.',
    literaryTheory:
      'Park Jiwon revolutionized Korean narrative prose by defamiliarizing classical conventions through razor-sharp irony, grotesque comedy, and sensory precision. In stories like Hojil (The Tiger’s Rebuke) and Yangbanjeon (Tale of a Yangban), he uses beasts, beggars, and eccentric scholars to unmask how elite moral language camouflages social parasitism.',
    pullQuote: {
      text: 'If you imitate the ancients so faithfully that you resemble them in every stroke, that is not resemblance—it is forgery. Learn the spirit of antiquity, and invent the new.',
      source: 'Preface to Yeolha Ilgi (The Jehol Diary, 1780)',
    },
    concepts: [
      {
        term: 'Beopgo Changsin (Learn Antiquity, Invent the New)',
        gloss:
          'A manifesto of creative modernity: authentic literary style absorbs historical depth only to break into an idiom true to its own moment.',
      },
      {
        term: 'Satirical Defamiliarization',
        gloss:
          'Using animal perspectives (a lecturing tiger) and social outsiders to make aristocratic ideology appear absurd.',
      },
      {
        term: 'Iyoung Husaeng (Practical Benefit & Flourishing Life)',
        gloss:
          'Measuring philosophical and technological ideas by whether they materially enrich the daily lives of ordinary people.',
      },
    ],
    majorWorks: [
      {
        title: 'The Jehol Diary (Yeolha Ilgi)',
        year: '1780',
        sortYear: 1780,
        significance:
          'Encyclopedic travelogue blending philosophy, urban observation, astronomy, and biting literary satire.',
      },
      {
        title: 'Tale of a Yangban (Yangbanjeon) & The Tiger’s Rebuke (Hojil)',
        year: 'c. 1765–1780',
        sortYear: 1765,
        significance:
          'Iconoclastic short fictions exposing aristocratic vanity and moral hypocrisy through subversive comedy.',
      },
    ],
    influences: [
      {
        fromId: 'yigyubo',
        relation: 'extends',
        note: 'Radicalizes Yi Gyubo’s call for fresh originality into full-scale ironic realism and social satire.',
      },
      {
        fromId: 'yulgok',
        relation: 'reframes',
        note: 'Redirects Yulgok’s Gi-centered realism toward cosmopolitan curiosity, commerce, and critique of hereditary privilege.',
      },
    ],
  },
  {
    id: 'dasan',
    catalogueNo: 'K07',
    name: 'Dasan Jeong Yagyong',
    nativeName: '다산 정약용',
    tradition: 'korean',
    lifespan: '1762–1836',
    sortYear: 1762,
    origin: 'Namyangju / Gangjin, Joseon Korea',
    eraId: 'enlightenment',
    movement: 'Silhak (Practical Learning) & Moral Agency',
    threads: ['ethics-value', 'power-history', 'reality-hyperreality'],
    coreQuestion:
      'Is human goodness an inherited metaphysical essence, or an active ethical choice forged through free will and just institutions?',
    philosophicalFoundation:
      'Writing over 500 volumes during eighteen years of political exile in Gangjin, Dasan Jeong Yagyong culminated Korea’s Silhak (Practical Learning) movement. Rejecting abstract Li-Gi scholasticism, Dasan proposed Simgiho-seol (Human Nature as Moral Inclination) and Jaju Jigwon (Autonomous Free Will): virtue is not a static substance inside us, but something we actively construct through concrete ethical decisions.',
    literaryTheory:
      'In his critical essays and compassionate social poetry, Dasan championed a realist, documentary poetics grounded in sympathy for the peasantry ("Grieve the times and lament the people"). Rejecting escapist formalism, he read classical Chinese and Korean texts philologically—restoring historical context, vernacular accuracy, and civic accountability to textual interpretation.',
    pullQuote: {
      text: 'The ruler exists for the sake of the people; when a leader fails to serve them, the people hold the rightful authority to replace him.',
      source: 'Tangnon (On the Legitimacy of Revolution, early 19th c.)',
    },
    concepts: [
      {
        term: 'Simgiho-seol (Nature as Inclination)',
        gloss:
          'Redefines human nature not as passive metaphysical essence, but as a dynamic orientation toward good requiring conscious moral effort.',
      },
      {
        term: 'Tangnon (Bottom-Up Sovereignty)',
        gloss:
          'Remarkable early Korean articulation of popular political legitimacy elected from local communities upward.',
      },
      {
        term: 'Silhak Philology & Documentary Poetics',
        gloss:
          'Empirical, evidence-based textual scholarship paired with austere social poetry testifying to rural poverty and corruption.',
      },
    ],
    majorWorks: [
      {
        title: 'Admonitions on Governing the People (Mokmin Simseo)',
        year: '1818',
        sortYear: 1818,
        significance:
          'Monumental ethical and administrative treatise outlining accountable, incorruptible public governance.',
      },
      {
        title: 'Design for Good Government (Gyeongse Yupyo)',
        year: '1817',
        sortYear: 1817,
        significance:
          'Visionary blueprint for institutional, fiscal, and land reform written in exile.',
      },
    ],
    influences: [
      {
        fromId: 'toegye',
        relation: 'ruptures',
        note: 'Dismantles metaphysical Li-Gi dualism in favor of human free will, empirical philology, and concrete social ethics.',
      },
      {
        fromId: 'parkjiwon',
        relation: 'extends',
        note: 'Expands Northern Learning’s practical reformism into a comprehensive system of democratic ethics and documentary realism.',
      },
    ],
  },

  // =========================================================================
  // ERA 03: MODERNITY, RESISTANCE & AWAKENING (Donghak & Colonial Critique)
  // =========================================================================
  {
    id: 'choejeu',
    catalogueNo: 'K08',
    name: 'Suun Choe Jeu',
    nativeName: '수운 최제우',
    tradition: 'korean',
    lifespan: '1824–1864',
    sortYear: 1824,
    origin: 'Gyeongju, Late Joseon',
    eraId: 'modernity',
    movement: 'Donghak (Eastern Learning) & Indigenous Humanism',
    threads: ['power-history', 'ethics-value', 'nature-ecology', 'reality-hyperreality'],
    coreQuestion:
      'What happens to feudal hierarchy and imperial domination when every human being—peasant, woman, and child—is recognized as bearing Heaven within?',
    philosophicalFoundation:
      'Facing late-Joseon social collapse and Western imperial encroachment, Suun Choe Jeu founded Donghak (Eastern Learning) in 1860. His revolutionary core doctrine—Sicheonju ("Bearing the Divine Lord within") and its later crystallization Innaecheon ("Humanity is Heaven")—rejected both hereditary yangban hierarchy and transcendent Western otherworldliness, locating sacred cosmic vitality (Jigi) immanently inside every living person.',
    literaryTheory:
      'Choe Jeu deliberately composed his Yongdam Yusa (Hymns from Dragon Pool) in vernacular Hangul gasa verse so illiterate peasants, women, and servants could sing and memorize philosophical liberation. His writing transforms lyric song into collective political awakening—directly inspiring the 1894 Donghak Peasant Revolution and modern Korean Minjung aesthetics.',
    pullQuote: {
      text: 'Do not seek Heaven beyond the clouds; each human being bears the sacred cosmos within—serve every person as you would serve Heaven.',
      source: 'Donggyeong Daejeon & Yongdam Yusa (1861–1863)',
    },
    concepts: [
      {
        term: 'Innaecheon / Sicheonju (Humanity Is Heaven)',
        gloss:
          'Radical egalitarian ontology affirming that every person—regardless of gender, birth, or class—embodies ultimate cosmic dignity.',
      },
      {
        term: 'Hucheon Gaebyeok (Great Opening of the Later World)',
        gloss:
          'Revolutionary philosophy of historical renewal heralding the end of oppressive hierarchies and the birth of an egalitarian era.',
      },
      {
        term: 'Vernacular Song as Liberation',
        gloss:
          'Using rhythmic Hangul poetry to democratize philosophy beyond elite Classical Chinese literacy.',
      },
    ],
    majorWorks: [
      {
        title: 'Great Scripture of Eastern Learning (Donggyeong Daejeon)',
        year: '1861',
        sortYear: 1861,
        significance:
          'Foundational philosophical scripture articulating Sicheonju, cosmic vitalism (Jigi), and egalitarian renewal.',
      },
      {
        title: 'Hymns from Dragon Pool (Yongdam Yusa)',
        year: '1863',
        sortYear: 1863,
        significance:
          'Vernacular Hangul poetic songs democratizing radical philosophy among rural farmers and women.',
      },
    ],
    influences: [
      {
        fromId: 'dasan',
        relation: 'extends',
        note: 'Transforms Silhak’s critique of corrupt governance into a grassroots spiritual and egalitarian revolution.',
      },
    ],
  },
  {
    id: 'hannyongun',
    catalogueNo: 'K09',
    name: 'Manhae Han Yongun',
    nativeName: '만해 한용운',
    tradition: 'korean',
    lifespan: '1879–1944',
    sortYear: 1879,
    origin: 'Hongseong / Seoul, Colonial Korea',
    eraId: 'modernity',
    movement: 'Buddhist Modernism & Poetics of Paradox',
    threads: ['psyche-subject', 'aesthetics-sublime', 'race-empire', 'reader-play'],
    coreQuestion:
      'How can poetic paradox transform historical loss, colonial absence, and longing into luminous spiritual and political resistance?',
    philosophicalFoundation:
      'Buddhist reformer, signatory of the 1919 March First Declaration of Independence, and one of modern Korea’s supreme poets, Han Yongun fused Mahayana non-dualism ("form is emptiness, emptiness is form") with modern anti-colonial ethics. In Treatise on the Revitalization of Korean Buddhism, he demanded egalitarian reform, engagement with secular suffering, and fearless intellectual freedom.',
    literaryTheory:
      'In Nim-ui Chimmuk (The Silence of the Beloved, 1926), Han Yongun created an extraordinary polysemous lyric architecture: "Nim" (Beloved) simultaneously signifies a vanished lover, the colonized Korean nation, ultimate Buddha-nature, and every vulnerable ethical other. Through dialectical paradox—"You have departed, yet I have not sent you away"—silence becomes an active, resonant space of fidelity.',
    pullQuote: {
      text: 'Ah, the Beloved has gone, yet I have never sent the Beloved away. Love’s song, unable to conquer its own cadence, winds itself around the silence of the Beloved.',
      source: 'The Silence of the Beloved (Nim-ui Chimmuk, 1926)',
    },
    concepts: [
      {
        term: 'Polysemous Nim (The Beloved)',
        gloss:
          'A deliberately open lyric signifier uniting erotic devotion, national sovereignty, cosmic truth, and ethical solidarity.',
      },
      {
        term: 'Dialectics of Presence-in-Absence',
        gloss:
          'Applying Buddhist non-duality to lyric form so that departure, silence, and colonial loss become engines of unyielding hope.',
      },
      {
        term: 'Engaged Buddhist Modernism',
        gloss:
          'Dismantling cloistered retreat to bring meditative clarity directly into anticolonial resistance and civic renewal.',
      },
    ],
    majorWorks: [
      {
        title: 'The Silence of the Beloved (Nim-ui Chimmuk)',
        year: '1926',
        sortYear: 1926,
        significance:
          'Cornerstone of modern Korean free verse, pioneering paradoxical meditative lyricism under colonial censorship.',
      },
      {
        title: 'Treatise on the Revitalization of Korean Buddhism (Joseon Bulgyo Yusillon)',
        year: '1913',
        sortYear: 1913,
        significance:
          'Landmark manifesto calling for egalitarian, socially engaged, and intellectually modern Korean Buddhism.',
      },
    ],
    influences: [
      {
        fromId: 'wonhyo',
        relation: 'extends',
        note: 'Revives Wonhyo’s non-dual One Mind and unobstructed engagement in the crucible of twentieth-century colonial resistance.',
      },
    ],
  },
  {
    id: 'nahyeseok',
    catalogueNo: 'K10',
    name: 'Na Hyeseok',
    nativeName: '나혜석',
    tradition: 'korean',
    lifespan: '1896–1948',
    sortYear: 1896,
    origin: 'Suwon / Seoul, Colonial Korea',
    eraId: 'modernity',
    movement: 'Pioneer Korean Feminist Criticism & New Woman Aesthetics',
    threads: ['gender-identity', 'body-media', 'power-history'],
    coreQuestion:
      'Why does patriarchal society treat female chastity as moral law while denying women economic autonomy, artistic selfhood, and bodily freedom?',
    philosophicalFoundation:
      'Korea’s first female Western-style oil painter, novelist, and fearless feminist theorist, Na Hyeseok confronted the double oppression of Confucian patriarchy and Japanese colonialism. Rejecting the Meiji-colonial ideal of "wise mother, good wife" (Hyeonmo Yangcheo), she argued that women are sovereign human beings entitled to artistic vocation, erotic honesty, and independent livelihood.',
    literaryTheory:
      'From her landmark 1918 short story Gyeonghui—the first modern Korean feminist bildungsroman—to her explosive 1934 essay A Divorce Confession, Na Hyeseok wielded confessional prose and visual aesthetics to expose how domestic ideology, legal double standards, and public shame police women’s speech and bodies.',
    pullQuote: {
      text: 'Chastity is neither morality nor law—it is merely a matter of taste. Before I am a wife or a mother, I am a human being.',
      source: 'A Divorce Confession (Ihon Gobaekjang, 1934)',
    },
    concepts: [
      {
        term: 'Critique of Ideological Chastity',
        gloss:
          'Exposes the sexual double standard as an instrument of patriarchal control rather than universal ethics.',
      },
      {
        term: 'Sovereign Female Selfhood (Gyeonghui)',
        gloss:
          'Articulates the intellectual and existential awakening of the modern Korean "New Woman" (Sinyeoseong) claiming her own mind and studio.',
      },
      {
        term: 'Confessional Essay as Counter-Public',
        gloss:
          'Transforming personal scandal and divorce into sharp public sociological critique of marital law and gendered hypocrisy.',
      },
    ],
    majorWorks: [
      {
        title: 'Gyeonghui',
        year: '1918',
        sortYear: 1918,
        significance:
          'Foundational modern Korean feminist short story tracing a young woman’s self-discovery beyond arranged domesticity.',
      },
      {
        title: 'A Divorce Confession (Ihon Gobaekjang)',
        year: '1934',
        sortYear: 1934,
        significance:
          'Daring feminist manifesto dismantling patriarchal double standards in marriage, art, and public life.',
      },
    ],
    influences: [
      {
        fromId: 'choejeu',
        relation: 'reframes',
        note: 'Applies radical egalitarian dignity explicitly to women’s bodily autonomy, artistic vocation, and family law.',
      },
    ],
  },

  // =========================================================================
  // ERA 04: LINGUISTIC TURN, MODERNISM & FORMALISM (Colonial Modernism & Historiography)
  // =========================================================================
  {
    id: 'sinchaeho',
    catalogueNo: 'K11',
    name: 'Danjae Sin Chaeho',
    nativeName: '단재 신채호',
    tradition: 'korean',
    lifespan: '1880–1936',
    sortYear: 1880,
    origin: 'Daejeon / Exile in China',
    eraId: 'formalism',
    movement: 'Anti-Colonial Historiography & Anarchist Minjung Thought',
    threads: ['race-empire', 'power-history', 'world-translation'],
    coreQuestion:
      'Who writes a colonized nation’s history, and how does the dialectical struggle between Self (A) and Non-Self (Bi-a) forge collective agency?',
    philosophicalFoundation:
      'Exiled historian, journalist, and revolutionary theorist who died in Lushun Prison, Sin Chaeho shattered both Sinocentric tributary historiography and Japanese colonialist erasure. Opening his Ancient History of Joseon with the thunderous thesis that "History is the record of the struggle between A (Self) and Bi-a (Non-Self)," he later evolved from nationalism toward anarchist Minjung (people’s) revolution.',
    literaryTheory:
      'Sin Chaeho treated historical narrative, biography, and political manifesto as decisive arenas of ideological combat. In his Declaration of the Korean Revolution (1923) and fictional allegories like Dream Heaven (Kkum Haneul), he exposed how servile literary canons (Sadaejuui) colonize consciousness from within—calling instead for a fierce, self-authored cultural memory.',
    pullQuote: {
      text: 'What is history? It is the record of the struggle in human society between the Self (A) and the Non-Self (Bi-a) unfolding across time and space.',
      source: 'Ancient History of Joseon (Joseon Sanggosa, 1931)',
    },
    concepts: [
      {
        term: 'A wa Bi-a (Self vs. Non-Self)',
        gloss:
          'A dynamic, relational dialectic of historical subjectivity through which colonized peoples claim agency against imperial erasure.',
      },
      {
        term: 'Critique of Sadaejuui (Cultural Servility)',
        gloss:
          'Diagnoses internalized subordination in historiography and literature as a structural obstacle to sovereign thought.',
      },
      {
        term: 'Minjung Direct Action',
        gloss:
          'Shifts revolutionary legitimacy from elites and diplomats directly to the ordinary people (Minjung) as makers of history.',
      },
    ],
    majorWorks: [
      {
        title: 'Declaration of the Korean Revolution (Joseon Hyeokmyeong Seoneon)',
        year: '1923',
        sortYear: 1923,
        significance:
          'Landmark anti-colonial political manifesto elevating the Minjung as sovereign agents of liberation.',
      },
      {
        title: 'Ancient History of Joseon (Joseon Sanggosa)',
        year: '1931',
        sortYear: 1931,
        significance:
          'Foundational counter-colonial history reframing narrative identity through the dialectic of Self and Non-Self.',
      },
    ],
    influences: [
      {
        fromId: 'choejeu',
        relation: 'reframes',
        note: 'Translates indigenous grassroots awakening into fierce anti-colonial historiography and revolutionary Minjung theory.',
      },
    ],
  },
  {
    id: 'yisang',
    catalogueNo: 'K12',
    name: 'Yi Sang',
    nativeName: '이상',
    tradition: 'korean',
    lifespan: '1910–1937',
    sortYear: 1910,
    origin: 'Seoul (Gyeongseong), Colonial Korea',
    eraId: 'formalism',
    movement: 'Korean Avant-Garde Modernism & Architectural Poetics',
    threads: ['form-sign', 'psyche-subject', 'body-media', 'reality-hyperreality'],
    coreQuestion:
      'What happens to language, geometry, and the divided self when colonial urban modernity shatters every traditional frame of meaning?',
    philosophicalFoundation:
      'Trained as an architectural engineer in colonial Seoul, Yi Sang (Kim Haegyeong) fused Einsteinian geometry, Dadaist disruption, and existential alienation into the most radical avant-garde corpus in East Asian modernism. Haunted by tuberculosis, colonial surveillance, and split subjectivity, he treated consciousness itself as a labyrinth of mirrors where the observer can never coincide with the observed.',
    literaryTheory:
      'In Ogamdo (Crow’s Eye View, 1934)—whose serial newspaper publication sparked public outrage and forced cancellation—and his masterpiece novella Wings (Nalgae, 1936), Yi Sang strips away spacing, inserts algebraic diagrams, reverses typography, and splits the narrator across glass panes. Language ceases to mirror a stable world and becomes an uncanny architectural machine exposing modern psychic fracture.',
    pullQuote: {
      text: 'Inside the mirror there is also no sound. There is probably no other world quite so quiet. Inside the mirror there is also my ear—two pitiful ears that cannot understand my words.',
      source: 'Mirror (Geoul, 1933)',
    },
    concepts: [
      {
        term: 'Ogamdo (Crow’s Eye View)',
        gloss:
          'Replaces the omniscient "bird’s-eye view" of colonial urban planning with a disoriented, claustrophobic, mathematically fractured vantage.',
      },
      {
        term: 'The Split Mirror-Self',
        gloss:
          'Dramatizes the irreconcilable fissure between the speaking "I" and its mute, left-handed reflection inside modern alienation.',
      },
      {
        term: 'Typographic & Architectural Syntax',
        gloss:
          'Uses zero spacing, numbered lists, geometric formulas, and inverted type to make the material surface of text palpably strange.',
      },
    ],
    majorWorks: [
      {
        title: 'Crow’s Eye View (Ogamdo)',
        year: '1934',
        sortYear: 1934,
        significance:
          'Electrifying 15-poem avant-garde sequence breaking Korean poetic syntax through nightmare repetition and geometric design.',
      },
      {
        title: 'Wings (Nalgae)',
        year: '1936',
        sortYear: 1936,
        significance:
          'Iconic modernist novella dissecting colonial urban alienation, emasculation, and the sudden vertigo of freedom atop Mitsukoshi Department Store.',
      },
    ],
    influences: [
      {
        fromId: 'hannyongun',
        relation: 'ruptures',
        note: 'Shatters lyrical spiritual longing into cool architectural irony, fractured mirrors, and radical typographical experimentation.',
      },
    ],
  },
  {
    id: 'imhwa',
    catalogueNo: 'K13',
    name: 'Im Hwa',
    nativeName: '임화',
    tradition: 'korean',
    lifespan: '1908–1953',
    sortYear: 1908,
    origin: 'Seoul / Colonial & Divided Korea',
    eraId: 'formalism',
    movement: 'Marxist Literary Historiography & Colonial Modernity',
    threads: ['power-history', 'world-translation', 'form-sign'],
    coreQuestion:
      'How does a colonized culture forge an authentic modern literature when its literary forms arrive entangled with foreign empire?',
    philosophicalFoundation:
      'Poet, film actor, chief theorist of KAPF (Korea Artista Proleta Federacio), and Korea’s foremost pioneer of modern literary historiography, Im Hwa analyzed literature through historical materialism and colonial unevenness. He recognized that modern Korean letters did not emerge in a vacuum, but inside the violent collision between dying feudal genres and imported Western/Japanese modernity.',
    literaryTheory:
      'Im Hwa’s famous and fiercely debated Isik Munhak-ron (Theory of Transplanted Literature) examined how modern Korean novels and poetry initially functioned as "transplanted" forms from Europe via Japan—yet he argued that authentic literary history tracks how local soil, vernacular struggle, and class consciousness transform imported structures into living indigenous realism.',
    pullQuote: {
      text: 'The history of new Korean literature is not a simple imitation of foreign books; it is the turbulent dialectic through which transplanted forms collide with lived reality and take root.',
      source: 'Introduction to the History of New Literature (Sinmunhaksa, 1939–1941)',
    },
    concepts: [
      {
        term: 'Isik Munhak-ron (Transplanted Literature)',
        gloss:
          'Provocative historiographical thesis analyzing the asymmetric arrival of modern Western literary genres under colonial mediation.',
      },
      {
        term: 'Proletarian & Social Realism (KAPF)',
        gloss:
          'Frames literary form as an ideological battleground inseparable from labor, colonial capitalism, and collective emancipation.',
      },
      {
        term: 'Dialectical Literary Historiography',
        gloss:
          'Reads changes in poetic meter, narrative voice, and print media as barometers of structural social transformation.',
      },
    ],
    majorWorks: [
      {
        title: 'History of New Korean Literature (Gaeseol Sinmunhaksa)',
        year: '1939–1941',
        sortYear: 1939,
        significance:
          'Foundational systematic historiography of modern Korean literature analyzing colonial modernity and formal transformation.',
      },
      {
        title: 'Logic of Literature (Munhak-ui Nolli)',
        year: '1940',
        sortYear: 1940,
        significance:
          'Major collection of Marxist and modernist critical essays on realism, lyric voice, and literary autonomy.',
      },
    ],
    influences: [
      {
        fromId: 'sinchaeho',
        relation: 'reframes',
        note: 'Shifts anti-colonial historical consciousness from nationalist struggle into materialist literary historiography and class analysis.',
      },
    ],
  },

  // =========================================================================
  // ERA 05: CRITICAL THEORY, EXISTENTIALISM & MINJUNG THOUGHT (Post-War Korea)
  // =========================================================================
  {
    id: 'hamseokheon',
    catalogueNo: 'K14',
    name: 'Ham Seokheon',
    nativeName: '함석헌',
    tradition: 'korean',
    lifespan: '1901–1989',
    sortYear: 1901,
    origin: 'Yongcheon / Seoul, Korea',
    eraId: 'critical-theory',
    movement: 'Ssial (Seed-People) Philosophy & Ethics of Suffering',
    threads: ['ethics-value', 'power-history', 'reality-hyperreality'],
    coreQuestion:
      'Can a small, wounded people torn by empire and division discover a universal ethical meaning inside historical suffering?',
    philosophicalFoundation:
      'Often called "the Gandhi of Korea," Ham Seokheon synthesized Donghak egalitarianism, Laozi/Zhuangzi, Christian Quakerism, and nonviolent resistance against both Japanese colonialism and postwar military dictatorships. His signature concept of Ssial (씨알—the indigenous Korean word for "seed" and "ordinary people") reimagines the seemingly powerless multitude as the living, indestructible cosmic seed of history.',
    literaryTheory:
      'In Queen of Suffering (Tteuseuro Bon Hanguk Yeoksa) and his incandescent periodical Voice of the People (Ssial-ui Sori), Ham developed a prophetic, aphoristic essayistic voice that reads national history itself as a tragic scripture—inverting imperial triumphalism by insisting that true moral authority speaks from the vanquished, the imprisoned, and the unyielding conscience.',
    pullQuote: {
      text: 'The Ssial—the seed-people—are the ones who think for themselves; when the ordinary people awaken and speak, no throne or bayonet can command history.',
      source: 'Voice of the People (Ssial-ui Sori, 1970)',
    },
    concepts: [
      {
        term: 'Ssial (The Seed-People)',
        gloss:
          'Indigenous Korean philosophy of grassroots democratic sovereignty: ordinary citizens as autonomous, thinking bearers of cosmic life.',
      },
      {
        term: 'Hermeneutics of Historical Suffering',
        gloss:
          'Reads Korea’s history of invasion and partition not as shameful defeat, but as a crucible producing nonviolent universal ethics.',
      },
      {
        term: 'Thinking People (Saenggakhaneun Baekseong)',
        gloss:
          'Insists that critical literacy and fearless dissent are the lifeblood of genuine survival under authoritarianism.',
      },
    ],
    majorWorks: [
      {
        title: 'Queen of Suffering: A Spiritual History of Korea (Tteuseuro Bon Hanguk Yeoksa)',
        year: '1962',
        sortYear: 1962,
        significance:
          'Profound philosophical re-reading of Korean history from the perspective of endurance, nonviolence, and moral awakening.',
      },
      {
        title: 'Voice of the People (Ssial-ui Sori) Essays',
        year: '1970–1980',
        sortYear: 1970,
        significance:
          'Courageous journal of philosophical essays sustaining pro-democracy resistance under martial law.',
      },
    ],
    influences: [
      {
        fromId: 'choejeu',
        relation: 'extends',
        note: 'Deepens Donghak’s Innaecheon into a postwar philosophy of nonviolent conscience and grassroots democratic agency.',
      },
    ],
  },
  {
    id: 'parkjonghong',
    catalogueNo: 'K15',
    name: 'Park Jonghong',
    nativeName: '박종홍',
    tradition: 'korean',
    lifespan: '1903–1976',
    sortYear: 1903,
    origin: 'Pyongyang / Seoul, Korea',
    eraId: 'critical-theory',
    movement: 'Dialectic of Negation & East–West Comparative Philosophy',
    threads: ['reality-hyperreality', 'form-sign', 'power-history'],
    coreQuestion:
      'How can Korean philosophy assimilate European phenomenology and dialectics without becoming derivative—and turn negation into creative thought?',
    philosophicalFoundation:
      'The founding architect of modern Korean academic philosophy, Park Jonghong bridged German idealism, Heideggerian phenomenology, and the centuries-old Korean Neo-Confucian and Buddhist traditions. In his masterwork General Logic and Studies in the History of Korean Thought, he developed a "Dialectic of Negation" grounded in lived historical reality (Hyeonsil) rather than detached textbook abstraction.',
    literaryTheory:
      'Park Jonghong articulated a rigorous philosophy of cultural creativity and comparative hermeneutics: authentic criticism neither rejects foreign theory in defensive xenophobia nor mimics it mechanically. Instead, it passes through radical self-negation—testing Western concepts against Korean historical reality until a fresh, grounded idiom emerges.',
    pullQuote: {
      text: 'True creativity is born only when thought courageously negates its own complacency and confronts concrete historical reality face to face.',
      source: 'Reality and Cognition (Hyeonsil-gwa Insik, 1963)',
    },
    concepts: [
      {
        term: 'Bujeong-ui Byeonjeungbeop (Dialectic of Negation)',
        gloss:
          'Active philosophical questioning that breaks dogmatic inertia by confronting inherited assumptions with concrete lived reality.',
      },
      {
        term: 'East–West Philosophical Synthesis',
        gloss:
          'Demonstrates how Toegye, Yulgok, and Wonhyo converse on equal conceptual footing with Kant, Hegel, and Heidegger.',
      },
      {
        term: 'Creative Cognition (Changjojeok Sasaek)',
        gloss:
          'Insists that philosophy and criticism must generate original concepts rooted in one’s own historical predicament.',
      },
    ],
    majorWorks: [
      {
        title: 'Reality and Cognition (Hyeonsil-gwa Insik)',
        year: '1963',
        sortYear: 1963,
        significance:
          'Seminal treatise uniting phenomenology, existentialism, and dialectical negation in postwar Korean thought.',
      },
      {
        title: 'History of Korean Philosophical Thought (Hanguk Sasangsa)',
        year: '1972',
        sortYear: 1972,
        significance:
          'Landmark reconstruction establishing Korean Buddhism, Seongnihak, and Silhak as an autonomous philosophical canon.',
      },
    ],
    influences: [
      {
        fromId: 'toegye',
        relation: 'reframes',
        note: 'Reinterprets Joseon Li-Gi philosophy through twentieth-century phenomenology and dialectical logic.',
      },
      {
        fromId: 'yulgok',
        relation: 'extends',
        note: 'Carries forward Yulgok’s emphasis on concrete historical reality (Hyeonsil) into modern Korean comparative philosophy.',
      },
    ],
  },
  {
    id: 'kimsuyeong',
    catalogueNo: 'K16',
    name: 'Kim Suyeong',
    nativeName: '김수영',
    tradition: 'korean',
    lifespan: '1921–1968',
    sortYear: 1921,
    origin: 'Seoul, South Korea',
    eraId: 'critical-theory',
    movement: 'Engaged Poetics (Chamyeo) & Whole-Body Criticism',
    threads: ['power-history', 'body-media', 'aesthetics-sublime', 'form-sign'],
    coreQuestion:
      'Why does authentic poetic freedom require risking the "whole body" in both formal invention and fearless political truth?',
    philosophicalFoundation:
      'Surviving Korean War POW camps and witnessing the April 19, 1960 democratic revolution and subsequent military coup, Kim Suyeong became modern Korea’s conscience of poetic freedom. Unlike dogmatic ideologues, he turned savage self-irony onto his own petty-bourgeois cowardice, insisting that revolution begins in the unsparing honesty of everyday language.',
    literaryTheory:
      'In landmark critical essays such as "Poetry, Spit!" (Siyeo, Chimeul Baeteora, 1968), Kim Suyeong formulated his famous Onmom (Whole-Body) poetics: authentic poetry cannot split safe formal elegance from political courage. Content and form must leap simultaneously—pushing "with the whole body" against censorship, clichés, and dead poetic conventions.',
    pullQuote: {
      text: 'Poetry pushes forward with the whole body, thrusting the whole body into the unknown—neither mere content nor hollow form, but freedom breathing in every syllable.',
      source: 'Poetry, Spit! (Siyeo, Chimeul Baeteora, 1968)',
    },
    concepts: [
      {
        term: 'Onmom (Whole-Body Poetics)',
        gloss:
          'Rejects the sterile binary between "pure art" and "propaganda": authentic form is itself an existential and political leap of the whole self.',
      },
      {
        term: 'Self-Critique of the Petty-Bourgeoisie',
        gloss:
          'Exposes the daily compromises, small angers, and fears of ordinary citizens under authoritarianism as the true terrain of modern poetry.',
      },
      {
        term: 'Resilience of Grass (Pul)',
        gloss:
          'Poetic emblem of the ordinary people who bend faster than the wind yet rise before the wind even finishes blowing.',
      },
    ],
    majorWorks: [
      {
        title: 'Poetry, Spit! (Siyeo, Chimeul Baeteora) & Collected Essays',
        year: '1968',
        sortYear: 1968,
        significance:
          'Manifesto of Korean engaged modernism uniting formal radicalism, erotic honesty, and anti-censorship freedom.',
      },
      {
        title: 'Grass (Pul) & Variations on Love',
        year: '1968',
        sortYear: 1968,
        significance:
          'Towering postwar poems whose stark rhythmic repetition became the anthem of Korean democratic resilience.',
      },
    ],
    influences: [
      {
        fromId: 'yisang',
        relation: 'reframes',
        note: 'Inherits Yi Sang’s sharp modernist irony and linguistic risk, turning them outward into postwar democratic struggle and self-scrutiny.',
      },
    ],
  },

  // =========================================================================
  // ERA 06: POSTSTRUCTURALISM, DIVISION CRITICISM & HERMENEUTICS
  // =========================================================================
  {
    id: 'kimuchang',
    catalogueNo: 'K17',
    name: 'Kim Uchang',
    nativeName: '김우창',
    tradition: 'korean',
    lifespan: '1937–',
    sortYear: 1937,
    origin: 'Hampyeong / Seoul, South Korea',
    eraId: 'poststructuralism',
    movement: 'Aesthetic Reason (Simmijeok Iseong) & Hermeneutic Criticism',
    threads: ['aesthetics-sublime', 'ethics-value', 'mimesis'],
    coreQuestion:
      'How can "aesthetic reason" mediate between concrete sensory existence and universal moral justice during turbulent modernization?',
    philosophicalFoundation:
      'One of South Korea’s most profound literary critics and humanist philosophers, Kim Uchang bridges Kantian aesthetic judgment, classical Confucian self-cultivation, and modern hermeneutics. Confronting rapid authoritarian industrialization, he diagnoses the spiritual poverty of purely instrumental rationality and proposes Simmijeok Iseong (Aesthetic Reason)—a reflective faculty that grasps universal value inside singular concrete life.',
    literaryTheory:
      'From The Poet in an Age of Poverty (1977) onward, Kim Uchang pioneered a meditative, philosophically exacting close reading that resists both reductive political slogans and detached formalism. Literature matters because it preserves the "concrete universal"—allowing readers to inhabit the fragile balance between individual dignity, natural landscape, and historical community.',
    pullQuote: {
      text: 'Aesthetic reason does not flee history into an ivory tower; it tests every abstract ideal against the living grain of concrete human existence.',
      source: 'Aesthetic Reason (Simmijeok Iseong, 1993)',
    },
    concepts: [
      {
        term: 'Simmijeok Iseong (Aesthetic Reason)',
        gloss:
          'A holistic mode of judgment harmonizing sensory perception, ethical reflection, and social conscience against cold technocratic efficiency.',
      },
      {
        term: 'The Poet in an Age of Poverty',
        gloss:
          'Interrogates how lyric imagination sustains human interiority amid compressed capitalist modernization and political repression.',
      },
      {
        term: 'Concrete Universal in Literature',
        gloss:
          'Reads poetic images as luminous junctions where intimate local experience opens onto shared planetary humanity.',
      },
    ],
    majorWorks: [
      {
        title: 'The Poet in an Age of Poverty (Gungpiphan Sidae-ui Siin)',
        year: '1977',
        sortYear: 1977,
        significance:
          'Landmark volume of Korean literary criticism bridging philosophical humanism with incisive readings of modern Korean poetry.',
      },
      {
        title: 'Aesthetic Reason (Simmijeok Iseong)',
        year: '1993',
        sortYear: 1993,
        significance:
          'Masterwork articulating an East–West aesthetic philosophy linking Kantian judgment, hermeneutics, and Korean moral aesthetics.',
      },
    ],
    influences: [
      {
        fromId: 'toegye',
        relation: 'reframes',
        note: 'Translates Neo-Confucian contemplative mindfulness into modern hermeneutic criticism and aesthetic reason.',
      },
      {
        fromId: 'kimsuyeong',
        relation: 'extends',
        note: 'Continues Kim Suyeong’s search for poetic integrity that refuses both authoritarian censorship and ideological cliché.',
      },
    ],
  },
  {
    id: 'paiknakchung',
    catalogueNo: 'K18',
    name: 'Paik Nak-chung',
    nativeName: '백낙청',
    tradition: 'korean',
    lifespan: '1938–',
    sortYear: 1938,
    origin: 'Daegu / Seoul, South Korea',
    eraId: 'poststructuralism',
    movement: 'Division System Theory (Bundan Cheje) & World Literature',
    threads: ['power-history', 'world-translation', 'race-empire'],
    coreQuestion:
      'How does the Korean "Division System" shape everyday subjectivity, national literature, and the structure of global modernity?',
    philosophicalFoundation:
      'Founder of the immensely influential quarterly Creation and Criticism (Changbi, 1966) and architect of Bundan Cheje-ron (Division System Theory), Paik Nak-chung reframed the 1945/1953 partition of Korea not as a static military stalemate, but as a self-reproducing socio-political system intertwined with the global capitalist world-system. Overcoming division requires a "dual project": simultaneously adapting to and overcoming Western-centered modernity.',
    literaryTheory:
      'Through his seminal essays on Civic Literature (1969) and National Literature (Minjok Munhak, 1974), Paik redefined Korean literary criticism around historical realism, civic awakening, and global interconnectedness—arguing that a deeply rooted "national literature" confronting partition is paradoxically the most authentic path into genuine World Literature.',
    pullQuote: {
      text: 'The Division System is not merely a line of barbed wire on the map; it is a living system that reproduces itself within our politics, our economy, and our innermost language.',
      source: 'The Division System in Crisis (1994 / English ed. 2011)',
    },
    concepts: [
      {
        term: 'Bundan Cheje (The Division System)',
        gloss:
          'Analyzes North–South partition as a structural, self-perpetuating subsystem of the modern world-system shaping culture and consciousness.',
      },
      {
        term: 'Minjok Munhak (National Literature as World Literature)',
        gloss:
          'Rejects chauvinistic nationalism; conceives national literature as an open, democratic realist practice confronting imperial and Cold War division.',
      },
      {
        term: 'Dual Project of Modernity',
        gloss:
          'Navigating the paradox of fulfilling unfinished democratic modernization while simultaneously critiquing Western capitalist modernity’s ecological and social crises.',
      },
    ],
    majorWorks: [
      {
        title: 'National Literature and World Literature (Minjok Munhak-gwa Segye Munhak)',
        year: '1978',
        sortYear: 1978,
        significance:
          'Defining critical manifesto linking Korean realist fiction, democratic struggle, and comparative world literature.',
      },
      {
        title: 'The Division System in Crisis: Essays on Contemporary Korea',
        year: '1994',
        sortYear: 1994,
        significance:
          'Theoretical synthesis framing Korean partition as a crucial lens for understanding contemporary global geopolitics and culture.',
      },
    ],
    influences: [
      {
        fromId: 'imhwa',
        relation: 'reframes',
        note: 'Transforms colonial-era Marxist literary historiography into a nuanced world-systems theory of division and democratic realism.',
      },
      {
        fromId: 'kimsuyeong',
        relation: 'extends',
        note: 'Institutionalizes Kim Suyeong’s engaged civic criticism through Changbi and the National Literature movement.',
      },
    ],
  },
  {
    id: 'kimhyeon',
    catalogueNo: 'K19',
    name: 'Kim Hyeon',
    nativeName: '김현',
    tradition: 'korean',
    lifespan: '1942–1990',
    sortYear: 1942,
    origin: 'Mokpo / Seoul, South Korea',
    eraId: 'poststructuralism',
    movement: 'Phenomenological-Structuralist Criticism & Free Play',
    threads: ['reader-play', 'form-sign', 'psyche-subject', 'aesthetics-sublime'],
    coreQuestion:
      'What can literature do precisely because it refuses to be useful to power, profit, or dogma?',
    philosophicalFoundation:
      'Co-founder of the groundbreaking journal Literature and Intellect (Munhak-gwa Jiseong, 1970) and prolific translator of French philosophy, Kim Hyeon forged a luminous critical sensibility combining Bachelardian phenomenology of imagination, structuralism, and psychoanalytic desire. Against both authoritarian censorship and rigid ideological orthodoxy, he defended the irreducible freedom of imagination and linguistic pleasure.',
    literaryTheory:
      'In his famous aphorism—"Literature is useless; precisely because it is useless, it prevents human beings from being reduced to mere tools"—Kim Hyeon revolutionized Korean literary criticism. He treated the critic not as a courtroom judge issuing ideological verdicts, but as an intimate co-dreamer tracing the unconscious structures, linguistic textures, and utopian desires pulsing beneath the text.',
    pullQuote: {
      text: 'Literature is useless—it does not build factories or enforce laws. Precisely through that refusal of utility, it exposes every system that tries to turn human beings into instruments.',
      source: 'What Can Literature Do? (Munhak-eun Mueoseul Hal Su Inneunga, 1977)',
    },
    concepts: [
      {
        term: 'Liberating Uselessness (Muyongseong)',
        gloss:
          'Literature’s refusal of utilitarian or ideological capture becomes its deepest political power: safeguarding human freedom from instrumentalization.',
      },
      {
        term: 'Imagination & Structural Reading',
        gloss:
          'Combines Gaston Bachelard’s poetic reverie with structuralist sign analysis to illuminate modern Korean fiction and Hangul syntax.',
      },
      {
        term: 'Criticism as Literary Creation',
        gloss:
          'Elevates literary criticism itself into a sensual, self-reflexive dialogue rather than a dry academic checklist.',
      },
    ],
    majorWorks: [
      {
        title: 'Imagination and Humanity (Sangsangnyeok-gwa Ingan)',
        year: '1973',
        sortYear: 1973,
        significance:
          'Pioneering phenomenological-structuralist inquiry into poetic imagery, desire, and human freedom.',
      },
      {
        title: 'Society and Ethics / What Can Literature Do?',
        year: '1977',
        sortYear: 1977,
        significance:
          'Classic critical essays articulating the paradox of literature’s "uselessness" as anti-authoritarian resistance.',
      },
    ],
    influences: [
      {
        fromId: 'yisang',
        relation: 'extends',
        note: 'Celebrates modern linguistic play, psychic fracture, and formal autonomy as vital sanctuaries of critical freedom.',
      },
      {
        fromId: 'paiknakchung',
        relation: 'ruptures',
        note: 'Engages Changbi’s historical realism in South Korea’s iconic 1970s–80s critical debate, championing formal play and individual imagination.',
      },
    ],
  },

  // =========================================================================
  // ERA 07: CONTEMPORARY GLOBAL KOREAN THOUGHT (Feminist Body, Psychopolitics, Vitalism)
  // =========================================================================
  {
    id: 'kimhyesoon',
    catalogueNo: 'K20',
    name: 'Kim Hyesoon',
    nativeName: '김혜순',
    tradition: 'korean',
    lifespan: '1955–',
    sortYear: 1955,
    origin: 'Uljin / Seoul, South Korea',
    eraId: 'contemporary',
    movement: 'Feminist Mudang (Shamanic) Body-Poetics',
    threads: ['gender-identity', 'body-media', 'aesthetics-sublime', 'world-translation'],
    coreQuestion:
      'How can a woman write from inside a body historically silenced by patriarchy—turning rhythm, abjection, and shamanic mourning into a new grammar?',
    philosophicalFoundation:
      'Internationally celebrated poet and feminist literary theorist (winner of the Griffin Poetry Prize and National Book Critics Circle Award), Kim Hyesoon dismantles the serene, disembodied lyric "I" of traditional Korean poetry. Drawing on Korean female shamanism (mudang), rhythmic breath, and bodily vulnerability, she treats the female body not as a passive object of male metaphor, but as a volatile, collective acoustic chamber of historical grief and rebirth.',
    literaryTheory:
      'In her theoretical trilogy including To Write as a Woman: Lover, Patient, Poet, and You (2002) and Phantom Pain Wings (2019), Kim Hyesoon articulates "Woman-I-Do-Poetry" (Yeoseong-Hada): "woman" is not a fixed biological essence, but an insurgent verb that ruptures patriarchal grammar, gives voice to collective disasters (such as the Sewol Ferry tragedy in Autobiography of Death), and lets the dead speak through living syntax.',
    pullQuote: {
      text: 'I do not write poetry as a fixed noun called Woman; I perform "woman" as a rhythmic verb that shatters the stone house of patriarchal syntax.',
      source: 'To Write as a Woman (Yeoseong-i Sseundaneun Geot, 2002)',
    },
    concepts: [
      {
        term: 'Woman-as-Verb (Yeoseong-Hada)',
        gloss:
          'Reframes feminist writing as an ongoing linguistic and bodily insurgency rather than a static identity category.',
      },
      {
        term: 'Mudang (Shamanic) Acoustic Poetics',
        gloss:
          'Channels Korean female shamanic chant so poetry becomes a collective medium carrying the voices of the silenced and the dead.',
      },
      {
        term: 'Abject Corporeal Syntax',
        gloss:
          'Uses visceral, grotesque, and fluid bodily imagery to break clean, disembodied poetic decorum.',
      },
    ],
    majorWorks: [
      {
        title: 'To Write as a Woman: Lover, Patient, Poet, and You',
        year: '2002',
        sortYear: 2002,
        significance:
          'Foundational contemporary treatise of Korean feminist poetics and corporeal language theory.',
      },
      {
        title: 'Autobiography of Death (Jugeum-ui Jaseojeon)',
        year: '2016',
        sortYear: 2016,
        significance:
          'Forty-nine-day poetic cycle of collective mourning fusing Korean Buddhist-shamanic cosmology with avant-garde political witness.',
      },
    ],
    influences: [
      {
        fromId: 'nahyeseok',
        relation: 'extends',
        note: 'Radicalizes Na Hyeseok’s pioneering struggle for female bodily and artistic autonomy into an explosive avant-garde poetics.',
      },
      {
        fromId: 'kimhyeon',
        relation: 'reframes',
        note: 'Pushes Kim Hyeon’s celebration of imaginative play into visceral feminist body-writing and collective mourning.',
      },
    ],
  },
  {
    id: 'byungchulhan',
    catalogueNo: 'K21',
    name: 'Byung-Chul Han',
    nativeName: '한병철',
    tradition: 'korean',
    lifespan: '1959–',
    sortYear: 1959,
    origin: 'Seoul / Berlin',
    eraId: 'contemporary',
    movement: 'Psychopolitics, Burnout Society & East–West Aesthetics',
    threads: ['reality-hyperreality', 'body-media', 'power-history', 'psyche-subject'],
    coreQuestion:
      'Why does our hyper-transparent digital society turn freedom itself into voluntary self-exploitation—and what can East Asian emptiness and ritual teach us?',
    philosophicalFoundation:
      'Born in Seoul and teaching in Germany, Byung-Chul Han is one of the twenty-first century’s most widely read global philosophers. Extending and overturning Michel Foucault’s disciplinary society, Han argues that neoliberalism no longer coerces us with external prohibitions ("You must not")—it seduces us into "achievement-subjects" ("Yes, we can!") who willingly burn ourselves out through data-driven self-optimization and hyper-positivity.',
    literaryTheory:
      'Across The Burnout Society, The Transparency Society, Shanzhai: Deconstruction in Chinese, and The Disappearance of Rituals, Han weaves German phenomenology with East Asian aesthetics of emptiness, shadow, and non-essence. Great art, reading, and eros depend on negativity, mystery, and slow contemplative attention—precisely what algorithmic smoothness and instant digital exposure destroy.',
    pullQuote: {
      text: 'The achievement-subject is both perpetrator and victim at once: believing itself entirely free, it exploits itself passionately until it collapses into burnout.',
      source: 'The Burnout Society (Müdigkeitsgesellschaft / Piro Sahoe, 2010)',
    },
    concepts: [
      {
        term: 'Achievement-Subject & Burnout Society',
        gloss:
          'Diagnoses the shift from Foucault’s obedient disciplinary subject to the neoliberal self-optimizing subject plagued by depression and exhaustion.',
      },
      {
        term: 'Psychopolitics & Digital Transparency',
        gloss:
          'Shows how big data, likes, and total visibility abolish mystery, erotic distance, and genuine critical thought.',
      },
      {
        term: 'East Asian Emptiness vs. Western Essence',
        gloss:
          'Contrasts Western obsession with originals and fixed presence against East Asian aesthetics of void, transformation, and contemplative pause.',
      },
    ],
    majorWorks: [
      {
        title: 'The Burnout Society (Piro Sahoe)',
        year: '2010',
        sortYear: 2010,
        significance:
          'Landmark twenty-first-century diagnosis of neoliberal hyper-positivity, attention collapse, and voluntary self-exploitation.',
      },
      {
        title: 'Psychopolitics: Neoliberalism and New Technologies of Power',
        year: '2014',
        sortYear: 2014,
        significance:
          'Reframes biopolitics for the algorithmic age, analyzing how digital freedom operates as smart voluntary subjugation.',
      },
      {
        title: 'The Disappearance of Rituals & The Crisis of Narration',
        year: '2019–2023',
        sortYear: 2023,
        significance:
          'Contrasts deep narrative resonance and contemplative ritual against fragmented, datafied information feeds.',
      },
    ],
    influences: [
      {
        fromId: 'wonhyo',
        relation: 'reframes',
        note: 'Draws on East Asian Buddhist non-attachment and emptiness to counter Western hyper-positivity and ego-driven burnout.',
      },
      {
        fromId: 'parkjonghong',
        relation: 'extends',
        note: 'Carries East–West philosophical synthesis onto the global stage, confronting German phenomenology with Korean-East Asian aesthetics.',
      },
    ],
  },
  {
    id: 'komisuk',
    catalogueNo: 'K22',
    name: 'Ko Misuk',
    nativeName: '고미숙',
    tradition: 'korean',
    lifespan: '1960–',
    sortYear: 1960,
    origin: 'Jeongseon / Seoul, South Korea',
    eraId: 'contemporary',
    movement: 'Classical Gi Vitalism, Nomadism & Autonomous Commons',
    threads: ['body-media', 'nature-ecology', 'reader-play', 'ethics-value'],
    coreQuestion:
      'How can reading classical Korean texts and bodily medicine (Donguibogam) liberate everyday study from neoliberal competition into joyful communal vitality?',
    philosophicalFoundation:
      'Literary scholar, public philosopher, and co-founder of South Korea’s independent intellectual communes (Suyu+Neomeo and Gami-dang), Ko Misuk fuses Joseon Silhak satire, traditional East Asian medical cosmology (Heo Jun’s Donguibogam), and Deleuzian nomadism. She reimagines the human body not as a biomedical machine owned by capital, but as an open ecological circulation of cosmic vital energy (Gi) woven into community and cosmos.',
    literaryTheory:
      'Through electrifying re-readings of Yeonam Park Jiwon’s Yeolha Ilgi and classical sijo, Ko Misuk pioneers a "vitalist postcritique": reading is neither an anxious exam exercise nor detached academic mastery, but an active practice of bodily transformation, humor, and shared study (Gongbu) that builds new forms of life outside institutional hierarchy.',
    pullQuote: {
      text: 'True study is not hoarding credentials inside a solitary room; it is letting classical texts circulate through the body until our habits, friendships, and ways of living transform.',
      source: 'Reading Yeolha Ilgi as a Nomad of Knowledge (2003)',
    },
    concepts: [
      {
        term: 'Nomadic Reading of the Classics',
        gloss:
          'Liberates Joseon texts like Yeolha Ilgi from dusty museum preservation, reading them as dynamic toolkits for modern ecological and communal life.',
      },
      {
        term: 'Donguibogam Body-Ecology',
        gloss:
          'Interprets traditional Korean medicine as a philosophy of relational vitality linking emotion, breath, season, and social solidarity.',
      },
      {
        term: 'Autonomous Study Commons (Gongbu)',
        gloss:
          'Demonstrates how independent, non-hierarchical reading communes turn literary criticism into living everyday ethics.',
      },
    ],
    majorWorks: [
      {
        title: 'Yeolha Ilgi: A Nomad’s Reading of Joseon Modernity',
        year: '2003',
        sortYear: 2003,
        significance:
          'Vibrant re-reading of Park Jiwon through Deleuzian nomadism, laughter, and anti-dogmatic prose.',
      },
      {
        title: 'Body, Medicine, and Cosmic Vitality (Donguibogam Studies)',
        year: '2009',
        sortYear: 2009,
        significance:
          'Bridges Korean classical medical cosmology with contemporary biopolitics, aging, and ecological health.',
      },
    ],
    influences: [
      {
        fromId: 'parkjiwon',
        relation: 'extends',
        note: 'Resurrects Yeonam Park Jiwon’s nomadic travelogue and satirical vitality for twenty-first-century Korean public philosophy.',
      },
      {
        fromId: 'kimuchang',
        relation: 'reframes',
        note: 'Shifts humanist aesthetic contemplation out of the university into bodily vitality and autonomous community study.',
      },
    ],
  },
];

/**
 * 20 East–West Cross-Tradition Bridges visually weaving the Western Thread (left)
 * and the Korean Thread (right) together across shared eras, contemporary parallels,
 * conceptual resonances, and explicit philosophical dialogues.
 */
export const CROSS_TRADITION_BRIDGES: CrossTraditionBridge[] = [
  // Era 01
  {
    id: 'bridge-plato-wonhyo',
    westernId: 'plato',
    koreanId: 'wonhyo',
    eraId: 'antiquity',
    kind: 'conceptual-resonance',
    label: 'Forms vs. One Mind',
    sharedThreads: ['reality-hyperreality', 'ethics-value'],
    summary:
      'Plato divides reality vertically into eternal Forms and sensory shadows; Wonhyo’s Ilshim (One Mind) and Hwajaeng dissolve ontological dualism, harmonizing rival viewpoints without abandoning ultimate truth.',
  },
  {
    id: 'bridge-aristotle-yigyubo',
    westernId: 'aristotle',
    koreanId: 'yigyubo',
    eraId: 'antiquity',
    kind: 'conceptual-resonance',
    label: 'Mimesis vs. Fresh Spirit',
    sharedThreads: ['mimesis', 'form-sign', 'aesthetics-sublime'],
    summary:
      'Where Aristotle defends poetic mimesis as the discovery of universal causal patterns, Goryeo critic Yi Gyubo revolts against derivative imitation, crowning fresh creative vision (Sinui) and vital energy (Gi) as sovereign.',
  },
  {
    id: 'bridge-longinus-uisang',
    westernId: 'longinus',
    koreanId: 'uisang',
    eraId: 'antiquity',
    kind: 'conceptual-resonance',
    label: 'Sublime & Cosmic Seal',
    sharedThreads: ['form-sign', 'aesthetics-sublime', 'nature-ecology'],
    summary:
      'Longinus locates poetic grandeur in sudden cosmic scale and transport; Uisang folds the infinite cosmos into a single 210-character labyrinthine seal-diagram where one speck of dust contains ten directions.',
  },
  // Era 02
  {
    id: 'bridge-kant-toegye',
    westernId: 'kant',
    koreanId: 'toegye',
    eraId: 'enlightenment',
    kind: 'conceptual-resonance',
    label: 'Moral Law & Principle (Li)',
    sharedThreads: ['reality-hyperreality', 'ethics-value'],
    summary:
      'Both elevate unconditional moral Principle—Kant’s Categorical Imperative and Toegye’s pure Li—above empirical impulse, grounding dignity in reverent inner attention (Achtung / Gyeong).',
  },
  {
    id: 'bridge-hume-yulgok',
    westernId: 'hume',
    koreanId: 'yulgok',
    eraId: 'enlightenment',
    kind: 'conceptual-resonance',
    label: 'Empirical Force & Gi',
    sharedThreads: ['reality-hyperreality', 'ethics-value'],
    summary:
      'Suspicious of disembodied rationalist abstractions, Hume grounds knowledge in lived impressions while Yulgok insists material energy (Gi) initiates every concrete feeling with Principle riding within it.',
  },
  {
    id: 'bridge-goethe-parkjiwon',
    westernId: 'goethe',
    koreanId: 'parkjiwon',
    eraId: 'enlightenment',
    kind: 'contemporary-parallel',
    label: 'Cosmopolitan Renewal',
    sharedThreads: ['world-translation', 'mimesis', 'reader-play'],
    summary:
      'Exact 18th-century contemporaries: as Goethe conceives Weltliteratur in Weimar, Yeonam Park Jiwon pens Yeolha Ilgi in Joseon, breaking provincial dogma through travel, satire, and creative renewal (Beopgo Changsin).',
  },
  {
    id: 'bridge-hegel-dasan',
    westernId: 'hegel',
    koreanId: 'dasan',
    eraId: 'enlightenment',
    kind: 'contemporary-parallel',
    label: 'Historical Agency',
    sharedThreads: ['power-history', 'ethics-value', 'reality-hyperreality'],
    summary:
      'Contemporaries bridging 18th and 19th centuries (1770–1831 & 1762–1836): both move beyond static metaphysics to portray human freedom and ethical community as historically realized practices.',
  },
  // Era 03
  {
    id: 'bridge-marx-choejeu',
    westernId: 'marx',
    koreanId: 'choejeu',
    eraId: 'modernity',
    kind: 'contemporary-parallel',
    label: 'Emancipation & Innaecheon',
    sharedThreads: ['power-history', 'ethics-value'],
    summary:
      'Contemporaries of the mid-1800s: while Marx dissects capitalist alienation in Europe, Suun Choe Jeu proclaims Innaecheon ("Humanity is Heaven") in Joseon, igniting peasant emancipation against feudal caste.',
  },
  {
    id: 'bridge-woolf-nahyeseok',
    westernId: 'woolf',
    koreanId: 'nahyeseok',
    eraId: 'modernity',
    kind: 'contemporary-parallel',
    label: 'Feminist Autonomy',
    sharedThreads: ['gender-identity', 'body-media', 'power-history'],
    summary:
      'Parallel early-20th-century feminist pioneers: Virginia Woolf’s A Room of One’s Own and Na Hyeseok’s Gyeonghui and Divorce Confession both demand economic independence, studio space, and bodily selfhood.',
  },
  {
    id: 'bridge-freud-hannyongun',
    westernId: 'freud',
    koreanId: 'hannyongun',
    eraId: 'modernity',
    kind: 'contemporary-parallel',
    label: 'Desire, Mourning & Nim',
    sharedThreads: ['psyche-subject', 'aesthetics-sublime'],
    summary:
      'Where Freud maps melancholia and unconscious longing inside the split psyche, Han Yongun transforms colonial loss and erotic absence into paradoxical meditative devotion to the vanished Beloved (Nim).',
  },
  // Era 04
  {
    id: 'bridge-shklovsky-yisang',
    westernId: 'shklovsky',
    koreanId: 'yisang',
    eraId: 'formalism',
    kind: 'contemporary-parallel',
    label: 'Radical Defamiliarization',
    sharedThreads: ['form-sign', 'body-media'],
    summary:
      'As Russian Formalism defines ostranenie (making strange), Yi Sang enacts it viscerally in colonial Seoul—splitting mirrors, stripping spacing, and turning geometric syntax into uncanny urban estrangement.',
  },
  {
    id: 'bridge-bakhtin-imhwa',
    westernId: 'bakhtin',
    koreanId: 'imhwa',
    eraId: 'formalism',
    kind: 'contemporary-parallel',
    label: 'Genre & Historical Voice',
    sharedThreads: ['power-history', 'form-sign', 'world-translation'],
    summary:
      'Contemporaries of the 1930s: Bakhtin traces competing social voices inside the novel while Im Hwa maps how "transplanted" Western literary forms collide with colonial Korean class reality.',
  },
  {
    id: 'bridge-fanon-sinchaeho',
    westernId: 'fanon',
    koreanId: 'sinchaeho',
    eraId: 'formalism',
    kind: 'conceptual-resonance',
    label: 'Decolonial Subjectivity',
    sharedThreads: ['race-empire', 'power-history'],
    summary:
      'Both confront how empire colonizes consciousness itself: Sin Chaeho’s dialectic of Self (A) vs. Non-Self (Bi-a) and critique of servility powerfully anticipate Fanon’s decolonial psychology.',
  },
  // Era 05
  {
    id: 'bridge-sartre-kimsuyeong',
    westernId: 'sartre',
    koreanId: 'kimsuyeong',
    eraId: 'critical-theory',
    kind: 'direct-dialogue',
    label: 'Engaged Freedom',
    sharedThreads: ['power-history', 'ethics-value', 'body-media'],
    summary:
      'Kim Suyeong actively wrestled with Sartrean littérature engagée in postwar Seoul—pushing beyond prose commitment to insist that even avant-garde lyric poetry must risk the "whole body" for freedom.',
  },
  {
    id: 'bridge-adorno-parkjonghong',
    westernId: 'adorno',
    koreanId: 'parkjonghong',
    eraId: 'critical-theory',
    kind: 'direct-dialogue',
    label: 'Dialectic of Negation',
    sharedThreads: ['reality-hyperreality', 'power-history'],
    summary:
      'Parallel mid-century thinkers of negation: Adorno’s Negative Dialectics resists totalizing systems in postwar Europe while Park Jonghong’s Dialectic of Negation forges grounded Korean philosophical creativity.',
  },
  {
    id: 'bridge-levinas-hamseokheon',
    westernId: 'levinas',
    koreanId: 'hamseokheon',
    eraId: 'critical-theory',
    kind: 'conceptual-resonance',
    label: 'Ethics of Suffering',
    sharedThreads: ['ethics-value', 'power-history'],
    summary:
      'Both invert triumphalist ontology by centering the vulnerable, suffering human being—Levinas through the ethical Face of the Other, Ham Seokheon through the enduring nonviolent conscience of the Ssial (Seed-People).',
  },
  // Era 06
  {
    id: 'bridge-barthes-kimhyeon',
    westernId: 'barthes',
    koreanId: 'kimhyeon',
    eraId: 'poststructuralism',
    kind: 'direct-dialogue',
    label: 'Textual Pleasure & Play',
    sharedThreads: ['reader-play', 'form-sign', 'aesthetics-sublime'],
    summary:
      'Deeply steeped in French structuralism and Barthes’s Pleasure of the Text, Kim Hyeon defended literature’s "uselessness" and imaginative play as a vital counter-force against authoritarian instrumentalism.',
  },
  {
    id: 'bridge-said-paiknakchung',
    westernId: 'said',
    koreanId: 'paiknakchung',
    eraId: 'poststructuralism',
    kind: 'direct-dialogue',
    label: 'Worldliness & Division',
    sharedThreads: ['world-translation', 'power-history', 'race-empire'],
    summary:
      'Contemporaries of worldly criticism: Edward Said’s contrapuntal reading of empire and Paik Nak-chung’s Division System theory both reveal how local national partition is wired directly into global power.',
  },
  {
    id: 'bridge-nussbaum-kimuchang',
    westernId: 'nussbaum',
    koreanId: 'kimuchang',
    eraId: 'poststructuralism',
    kind: 'conceptual-resonance',
    label: 'Aesthetic & Moral Reason',
    sharedThreads: ['ethics-value', 'aesthetics-sublime', 'mimesis'],
    summary:
      'Both defend literature’s indispensable cognitive and moral role: Nussbaum’s poetic justice and Kim Uchang’s Aesthetic Reason show how concrete literary particularity educates civic judgment.',
  },
  // Era 07
  {
    id: 'bridge-cixous-kimhyesoon',
    westernId: 'cixous',
    koreanId: 'kimhyesoon',
    eraId: 'contemporary',
    kind: 'conceptual-resonance',
    label: 'Body-Writing & Mudang',
    sharedThreads: ['gender-identity', 'body-media', 'aesthetics-sublime'],
    summary:
      'Kim Hyesoon’s visceral shamanic (mudang) body-poetics and "Woman-as-verb" converse brilliantly with Hélène Cixous’s écriture féminine, shattering phallogocentric syntax through corporeal rhythm.',
  },
  {
    id: 'bridge-foucault-byungchulhan',
    westernId: 'foucault',
    koreanId: 'byungchulhan',
    eraId: 'contemporary',
    kind: 'direct-dialogue',
    label: 'Discipline → Psychopolitics',
    sharedThreads: ['power-history', 'psyche-subject', 'body-media'],
    summary:
      'Byung-Chul Han directly extends and critiques Foucault’s disciplinary biopolitics, demonstrating how digital neoliberalism replaces external policing with voluntary psychopolitical self-exploitation.',
  },
  {
    id: 'bridge-baudrillard-byungchulhan',
    westernId: 'baudrillard',
    koreanId: 'byungchulhan',
    eraId: 'contemporary',
    kind: 'direct-dialogue',
    label: 'Simulacra & Transparency',
    sharedThreads: ['reality-hyperreality', 'body-media'],
    summary:
      'Han engages Baudrillard’s critique of hyperreality and obscene visibility, arguing that algorithmic transparency destroys narrative mystery, ritual distance, and East Asian aesthetics of emptiness.',
  },
  {
    id: 'bridge-felski-komisuk',
    westernId: 'felski',
    koreanId: 'komisuk',
    eraId: 'contemporary',
    kind: 'conceptual-resonance',
    label: 'Vitality & Postcritique',
    sharedThreads: ['reader-play', 'nature-ecology', 'ethics-value'],
    summary:
      'Both move beyond purely suspicious academic critique: Felski’s postcritique of aesthetic attachment meets Ko Misuk’s nomadic reading of Joseon classics as bodily vitality (Gi) and communal transformation.',
  },
];

/**
 * Eight major Korean philosophical & critical traditions displayed alongside
 * Western critical traditions in the Schools & Traditions overlay.
 */
export const KOREAN_TRADITIONS: EmbeddedTradition[] = [
  {
    id: 'korean-hwajaeng-hwaeom',
    name: 'Unified Silla Buddhism (Hwajaeng & Hwaeom)',
    suggestedStrand: 'reality-hyperreality',
    majorThinkers: ['원효 Wonhyo', '의상 Uisang'],
    linkedTheoristIds: ['wonhyo', 'uisang'],
    focus:
      'Non-dual One Mind epistemology, harmonization of conflicting doctrines, and recursive cosmic seal-diagram poetics.',
  },
  {
    id: 'korean-goryeo-poetics',
    name: 'Goryeo Originality & Gi Poetics',
    suggestedStrand: 'mimesis',
    majorThinkers: ['이규보 Yi Gyubo'],
    linkedTheoristIds: ['yigyubo'],
    focus:
      'Revolt against slavish classical imitation in favor of fresh creative meaning (Sinui) and vital rhythmic energy (Gi).',
  },
  {
    id: 'korean-seongnihak',
    name: 'Joseon Seongnihak & The Four-Seven Debate',
    suggestedStrand: 'ethics-value',
    majorThinkers: ['퇴계 이황 Toegye Yi Hwang', '율곡 이이 Yulgok Yi I'],
    linkedTheoristIds: ['toegye', 'yulgok'],
    focus:
      'Centuries-long philosophical inquiry into Principle (Li), material force (Gi), moral emotion, and mindful reading (Gyeong).',
  },
  {
    id: 'korean-silhak-bukhak',
    name: 'Silhak (Practical Learning) & Bukhak Satire',
    suggestedStrand: 'world-translation',
    majorThinkers: ['연암 박지원 Park Jiwon', '다산 정약용 Jeong Yagyong'],
    linkedTheoristIds: ['parkjiwon', 'dasan'],
    focus:
      'Empirical philology, ironic travel literature, democratic popular sovereignty, and creative renewal (Beopgo Changsin).',
  },
  {
    id: 'korean-donghak-resistance',
    name: 'Donghak Humanism & Colonial Feminist Resistance',
    suggestedStrand: 'power-history',
    majorThinkers: ['수운 최제우 Choe Jeu', '만해 한용운 Han Yongun', '나혜석 Na Hyeseok'],
    linkedTheoristIds: ['choejeu', 'hannyongun', 'nahyeseok'],
    focus:
      'Innaecheon ("Humanity is Heaven"), vernacular liberation verse, paradoxical lyric resistance, and pioneering Korean feminism.',
  },
  {
    id: 'korean-colonial-modernism',
    name: 'Colonial Modernism, Avant-Garde & Historiography',
    suggestedStrand: 'form-sign',
    majorThinkers: ['단재 신채호 Sin Chaeho', '이상 Yi Sang', '임화 Im Hwa'],
    linkedTheoristIds: ['sinchaeho', 'yisang', 'imhwa'],
    focus:
      'Anti-colonial dialectics of Self/Non-Self, fractured architectural poetics (Ogamdo), and Marxist theories of transplanted modernity.',
  },
  {
    id: 'korean-ssial-division',
    name: 'Ssial Thought, Engaged Poetics & Division Criticism',
    suggestedStrand: 'aesthetics-sublime',
    majorThinkers: [
      '함석헌 Ham Seokheon',
      '박종홍 Park Jonghong',
      '김수영 Kim Suyeong',
      '김우창 Kim Uchang',
      '백낙청 Paik Nak-chung',
      '김현 Kim Hyeon',
    ],
    linkedTheoristIds: [
      'hamseokheon',
      'parkjonghong',
      'kimsuyeong',
      'kimuchang',
      'paiknakchung',
      'kimhyeon',
    ],
    focus:
      'Grassroots seed-people ethics, whole-body poetics, aesthetic reason, Division System theory, and structuralist textual freedom.',
  },
  {
    id: 'korean-contemporary-global',
    name: 'Contemporary Korean Body-Poetics, Psychopolitics & Vitalism',
    suggestedStrand: 'body-media',
    majorThinkers: ['김혜순 Kim Hyesoon', '한병철 Byung-Chul Han', '고미숙 Ko Misuk'],
    linkedTheoristIds: ['kimhyesoon', 'byungchulhan', 'komisuk'],
    focus:
      'Shamanic feminist body-writing, global critiques of digital burnout and psychopolitics, and nomadic readings of Korean classical vitality.',
  },
];
