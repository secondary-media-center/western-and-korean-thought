import type { DeepAnalysis } from '../types/theory';

/**
 * Rich progressive-disclosure scholarship for all 22 Korean thinkers across
 * Unified Silla, Goryeo, Joseon, Colonial Modernity, Post-War Resistance,
 * Division Criticism, and Contemporary Global Thought.
 */
export const KOREAN_DEEP_ANALYSIS: Record<string, DeepAnalysis> = {
  wonhyo: {
    historicalStakes:
      'Seventh-century Unified Silla stood at the crossroads of contending Buddhist schools imported from China and India—Madhyamaka emptiness versus Yogacara consciousness-only, monastic elitism versus lay devotion. Wonhyo refused to pick a sectarian camp, crafting an original Korean philosophical synthesis capable of uniting warring doctrines and healing a war-torn peninsula.',
    philosophicalDepth:
      'At the center of Wonhyo’s system lies Ilshim (One Mind), which holds two inseparable gates: the Gate of Suchness (unconditioned emptiness beyond conceptual grasping) and the Gate of Arising-and-Ceasing (phenomenal flux). Through Hwajaeng (Harmonization of Disputes), Wonhyo shows that philosophical deadlocks emerge when thinkers absolutize one gate and deny the other—a non-dual hermeneutics anticipating modern dialectical and deconstructive reading.',
    literaryMethod:
      'Wonhyo reads texts by both opening and closing conceptual distinctions: every doctrinal sentence is simultaneously "neither true nor false" when frozen into dogma, yet illuminating when read contextually. Leaving the monastery to sing and dance with gourds among villagers (Muye-ga), he modeled an egalitarian poetics accessible beyond elite classical script.',
    readingPractice: [
      'Identify the warring binary positions inside a text and ask what larger shared ground makes both partial perspectives possible.',
      'Watch where characters mistake a linguistic label or mental projection (the skull in the dark) for an independent objective substance.',
      'Ask how the text bridges austere philosophical insight with everyday vernacular compassion and humor.',
    ],
    conceptExpansions: {
      'Ilshim (One Mind)':
        'Not a monolithic metaphysical soul, but the dynamic non-dual horizon within which absolute stillness and everyday sensory transformation interpenetrate.',
      'Hwajaeng (Harmonization of Disputes)':
        'A rigorous method of resolving interpretive conflict without shallow compromise—showing precisely where each side illuminates and where it overreaches.',
      'Muye (Unobstructed Freedom)':
        'Liberation enacted right inside ordinary streets, taverns, and folk songs rather than isolated from human suffering.',
    },
  },
  uisang: {
    historicalStakes:
      'Returning from Tang China to Unified Silla in 671, Uisang faced the challenge of translating the vast, encyclopedic Avatamsaka (Hwaeom) Sutra into a vivid spiritual and architectural vision that could unify Silla culture and monastic education.',
    philosophicalDepth:
      'Uisang’s Hwaeom ontology abolishes the notion of isolated, self-existing entities. Reality is an infinite web of mutual dependent origination (Beopgye Yeongi): every single phenomenon simultaneously conditions and is conditioned by every other phenomenon, so that "in one mote of dust are contained the ten directions."',
    literaryMethod:
      'His Beopseongge (Diagram of the Dharmadhatu) compresses cosmic philosophy into a 210-character poem folded into a labyrinthine geometric seal with no outside edge—the final character returns seamlessly to the first. It is a masterpiece of spatial-visual poetics where form, rhythm, and cosmology become indistinguishable.',
    readingPractice: [
      'Trace how a tiny recurring image or detail mirrors the entire structural architecture of the work.',
      'Read against linear beginning-to-end assumptions: look for circular, recursive, or networked patterns where ending folds back into origin.',
      'Examine how human characters are embedded inside non-human ecological and architectural networks rather than standing apart from them.',
    ],
    conceptExpansions: {
      'Beopseongge (Seal-Diagram Poetics)':
        'An early masterpiece of concrete visual poetry: 30 seven-character lines snaking through 54 bends symbolizing the bodhisattva’s journey back to everyday reality.',
      'Iljeukda Dajeukil (One-in-All, All-in-One)':
        'Destroys the hierarchical split between minor detail and grand totality—nothing in the cosmos or the text is merely peripheral.',
      'Dharmadhatu Interdependence':
        'Anticipates contemporary systems ecology and object-oriented networks by 1,300 years.',
    },
  },
  yigyubo: {
    historicalStakes:
      'Writing during the turbulent late-twelfth and early-thirteenth-century Goryeo dynasty amid military rule and Mongol invasions, Yi Gyubo confronted a scholarly establishment obsessed with slavishly imitating Tang and Song Chinese poetic allusions.',
    philosophicalDepth:
      'Yi Gyubo grounded artistic creation in Gi (vital cosmic energy) and historical particularity. Every era and landscape generates its own unrepeatable vitality; mechanically transplanting ancient Chinese tropes smothers the living breath of Korean experience.',
    literaryMethod:
      'In Baegun Soseol, Yi Gyubo articulated Sinui-ron (Theory of Fresh Meaning), ranking original imaginative conception (Ui) and vital energy (Gi) above learned ornamentation. Even in narrative epic (Lay of King Dongmyeong), he elevated native Korean myth from dismissive folk rumor into sublime historical verse.',
    readingPractice: [
      'Distinguish borrowed stylistic clichés from genuinely fresh perceptual metaphors forged from direct experience.',
      'Listen for the underlying rhythmic breath and kinetic energy (Gi) propelling a poem forward beyond its grammatical paraphrasability.',
      'Ask how a text negotiates between prestigious foreign literary models and authentic local memory.',
    ],
    conceptExpansions: {
      'Sinui-ron (Theory of Fresh Meaning)':
        'Establishes aesthetic originality as a foundational criterion of Korean literary criticism five centuries before European Romanticism.',
      'Gi-ju-ron (Sovereignty of Vital Energy)':
        'Argues that technical polish without vital spirit produces lifeless mimicry, whereas forceful Gi bends form to its own cadence.',
      'Indigenous Epic Consciousness':
        'Demonstrates that local myth and vernacular history carry universal literary dignity.',
    },
  },
  toegye: {
    historicalStakes:
      'Amid sixteenth-century Joseon political purges that devastated reformist scholars, Toegye Yi Hwang withdrew repeatedly to Dosan in Andong to ask how ethical integrity could survive political violence and moral confusion.',
    philosophicalDepth:
      'In his epochal Four-Seven Debate with Gobong Gi Daeseung, Toegye insisted that pure moral impulses (the Four Beginnings of compassion, shame, deference, and moral discernment) issue from transcendent intelligible Principle (Li), whereas the Seven Emotions arise from psychophysical energy (Gi). This secured an unshakeable rational-moral anchor uncorrupted by selfish appetite.',
    literaryMethod:
      'Toegye crafted an aesthetics of Gyeong (reverent mindfulness): poetry and visual diagrams (Seonghak Sipdo) serve as contemplative instruments clarifying the heart. His vernacular Hangul Dosan Sibigok proved that Korean song could express austere moral calm and intimate communion with nature without rhetorical excess.',
    readingPractice: [
      'Distinguish characters’ disinterested ethical intuitions from self-serving emotional impulses and trace the tension between them.',
      'Observe how disciplined formal restraint, silence, and natural landscape cultivate lucidity rather than melodrama.',
      'Read visual structure, symmetry, and pacing as ethical practices guiding the reader’s attention (Gyeong).',
    ],
    conceptExpansions: {
      'Ibal-seol (Principle Issues Forth)':
        'Toegye’s distinctive Korean contribution to East Asian philosophy: treating moral Principle as an active normative radiance, not a dead blueprint.',
      'Four-Seven Debate (Sadan Chiljeong-non)':
        'Sparked three centuries of nuanced Korean debates on human psychology, emotion, and moral agency.',
      'Gyeong (Reverent Mindfulness)':
        'Unifies inner quietude with outward ethical clarity—deeply comparable to Kantian reverence for moral law and phenomenological attentiveness.',
    },
  },
  yulgok: {
    historicalStakes:
      'Serving as both premier philosopher and pragmatic statesman during late-sixteenth-century Joseon, Yulgok Yi I foresaw institutional decay and foreign invasion (the Imjin War), demanding a philosophy capable of gripping material reality and reforming concrete society.',
    philosophicalDepth:
      'Countering Toegye’s dual-issuance theory, Yulgok argued Gi-bal I-seung Il-do: Principle (Li) is formless and cannot act on its own; only concrete psychophysical energy (Gi) initiates movement, while Principle rides within it as intelligible pattern. Through Itong Giguk ("Principle is universal, Gi is particularized"), he reconciled universal truth with historical diversity.',
    literaryMethod:
      'Yulgok rejected contrived literary affectation in favor of Seong (sincerity) and unforced natural clarity. In Gosan Gugokga, each bend of the mountain stream across the four seasons embodies the seamless union of concrete material sensation and reflective insight.',
    readingPractice: [
      'Examine how abstract moral ideals are always mediated, constrained, or enabled by concrete material and bodily forces (Gi).',
      'Track how a universal theme manifests uniquely through specific regional landscapes, seasons, and institutional settings (Itong Giguk).',
      'Ask whether a text’s stylistic clarity serves genuine practical insight or merely displays elite erudition.',
    ],
    conceptExpansions: {
      'Gi-bal I-seung (Gi Issues, Li Rides)':
        'Grounds Korean philosophy in embodied dynamism, paving the way for empirical Northern Learning and Silhak.',
      'Itong Giguk (Universal Li, Particular Gi)':
        'Offers an elegant ontological model for how shared human truths take infinitely varied cultural and literary forms.',
      'Silsim & Institutional Reform':
        'Insists that ethical insight remains hollow unless it transforms public institutions, education, and economic livelihood.',
    },
  },
  parkjiwon: {
    historicalStakes:
      'Eighteenth-century Joseon faced stifling Neo-Confucian orthodoxy, stark class inequality, and intellectual isolation after the fall of Ming China. Accompanying a diplomatic envoy to Qing Beijing and Jehol in 1780, Park Jiwon saw bustling markets, brick architecture, and global curiosity—returning to challenge Korea’s aristocratic stagnation.',
    philosophicalDepth:
      'Guided by Bukhak (Northern Learning) and Iyoung Husaeng ("practical utility enriches human life"), Park Jiwon dismantled hollow metaphysical pride. His philosophical motto Beopgo Changsin ("Learn from antiquity, yet invent the new") asserted that historical fidelity requires continuous creative transformation, not lifeless copying.',
    literaryMethod:
      'Park Jiwon’s satirical fiction (Yangbanjeon, Hojil, Heosaengjeon) and encyclopedic travelogue Yeolha Ilgi shattered classical literary decorum through sharp irony, vernacular speech, grotesque humor, and unexpected non-human narrators—anticipating modern realist fiction and formalist defamiliarization.',
    readingPractice: [
      'Watch how satire turns respectable moral jargon upside down when placed in the mouth of a tiger, beggar, or pragmatic merchant.',
      'Notice concrete sensory details—bricks, carts, silver, street slang—that puncture lofty aristocratic illusions.',
      'Ask where a text breaks traditional stylistic rules specifically to register a changing modern world (Beopgo Changsin).',
    ],
    conceptExpansions: {
      'Beopgo Changsin (Learn Antiquity, Invent the New)':
        'A revolutionary aesthetic principle refusing both rootless novelty and dead traditionalism.',
      'Satirical Defamiliarization':
        'Makes entrenched class privilege look ludicrous by viewing it from outside the dominant ideology.',
      'Iyoung Husaeng (Practical Benefit & Flourishing Life)':
        'Elevates material craft, commerce, and ordinary welfare into dignified subjects of philosophy and narrative.',
    },
  },
  dasan: {
    historicalStakes:
      'Exiled for eighteen years during the 1801 Catholic persecution after serving King Jeongjo’s reform court, Dasan Jeong Yagyong witnessed rural famine, corrupt tax officials, and decaying feudal structures—turning exile into the most prolific scholarly output in Korean history.',
    philosophicalDepth:
      'Dasan dismantled centuries of abstract Li-Gi scholasticism through empirical philology and moral agency. In Simgiho-seol, human nature is not a static metaphysical crystal, but an active inclination toward good realized only through autonomous free choice (Jaju Jigwon). In Tangnon, he articulated a visionary bottom-up theory of democratic sovereignty.',
    literaryMethod:
      'Dasan argued that poetry must "grieve the times and lament the people," forging an austere documentary realism in verses like Ajeol-yang (The Grief of a Cut-Off Penis) that testify unflinchingly to military-tax brutality. As a philologist, he read classical texts empirically, clearing away centuries of dogmatic commentary.',
    readingPractice: [
      'Examine characters as free moral agents forged through concrete choices rather than fixed biological or class essences.',
      'Read literary details as historical evidence of governance, taxation, labor, and institutional justice.',
      'Test inherited interpretations against primary textual evidence and lived social reality.',
    ],
    conceptExpansions: {
      'Simgiho-seol (Nature as Inclination)':
        'Shifts Korean ethics from passive ontological contemplation toward active personal responsibility.',
      'Tangnon (Bottom-Up Sovereignty)':
        'Anticipates modern democratic constitutionalism by deriving state legitimacy from village communities upward.',
      'Silhak Philology & Documentary Poetics':
        'Unites rigorous textual scholarship with unflinching poetic witness to rural injustice.',
    },
  },
  choejeu: {
    historicalStakes:
      'In 1860, as foreign warships encroached on East Asia and peasants groaned under crushing taxes and feudal caste hierarchy, Suun Choe Jeu—an illegitimate son barred from civil exams—forged an indigenous Korean philosophy of liberation before his execution by the Joseon state in 1864.',
    philosophicalDepth:
      'Donghak (Eastern Learning) proclaimed Sicheonju ("each human bears the Divine within") and Innaecheon ("Humanity is Heaven"). Rejecting both feudal status hierarchy and transcendent Western colonialism, Choe Jeu envisioned Hucheon Gaebyeok—a cosmic and social "Great Opening" inaugurating universal equality among nobles, peasants, women, and children.',
    literaryMethod:
      'Choe Jeu deliberately paired his Classical Chinese scripture (Donggyeong Daejeon) with vernacular Hangul gasa hymns (Yongdam Yusa). By putting radical egalitarian ontology into rhythmic folk song, he turned literature into collective consciousness-raising accessible to illiterate farmers and women.',
    readingPractice: [
      'Notice whose voices and languages a text elevates—how does vernacular song or folk rhythm challenge elite literary authority?',
      'Track visions of radical historical renewal (Gaebyeok) where marginalized characters claim cosmic and civic dignity.',
      'Examine how spiritual or ecological metaphors become concrete weapons against caste, gender, and imperial oppression.',
    ],
    conceptExpansions: {
      'Innaecheon / Sicheonju (Humanity Is Heaven)':
        'Foundational Korean philosophy of radical human rights and intrinsic egalitarian dignity.',
      'Hucheon Gaebyeok (Great Opening of the Later World)':
        'A revolutionary philosophy of time asserting that unjust social orders are neither natural nor permanent.',
      'Vernacular Song as Liberation':
        'Bridges philosophical metaphysics and grassroots oral culture.',
    },
  },
  hannyongun: {
    historicalStakes:
      'Writing during Japanese colonial occupation after serving three years in prison for co-authoring the 1919 March First Declaration of Independence, Manhae Han Yongun faced both strict colonial censorship and widespread cultural despair.',
    philosophicalDepth:
      'A brilliant Buddhist reformer, Han Yongun drew on Mahayana non-dualism—where emptiness and form, parting and reunion, silence and speech co-arise—to construct an unbreakable ethics of fidelity. Neither passive resignation nor violent hatred, his Buddhist modernism demanded active civic engagement.',
    literaryMethod:
      'In Nim-ui Chimmuk (The Silence of the Beloved), Han crafted a supple prose-poem cadence animated by paradox and layered address. Because "Nim" (Beloved) simultaneously evokes a lover, colonized Korea, and ultimate truth, the poems slipped past imperial censors while teaching generations of readers to hear resistance inside meditative intimacy.',
    readingPractice: [
      'Read central metaphors polysemously: how can a single intimate lyric address operate simultaneously on erotic, political, and spiritual planes?',
      'Listen to silence, absence, and parting not as passive voids, but as active sites of memory and ethical devotion.',
      'Trace dialectical reversals where apparent defeat or loss generates resilient inner sovereignty.',
    ],
    conceptExpansions: {
      'Polysemous Nim (The Beloved)':
        'Refuses to seal off private longing from public historical grief and metaphysical inquiry.',
      'Dialectics of Presence-in-Absence':
        'Turns Buddhist paradox into an enduring modern lyric engine.',
      'Engaged Buddhist Modernism':
        'Demonstrates that contemplative depth strengthens rather than withdraws from anti-colonial ethics.',
    },
  },
  nahyeseok: {
    historicalStakes:
      'Studying oil painting in Tokyo and traveling through Paris and Europe in the 1920s, Na Hyeseok confronted a colonial Korean public sphere that eagerly adopted Western modernity for men while fiercely policing women with neo-Confucian chastity codes and colonial domesticity.',
    philosophicalDepth:
      'Na Hyeseok asserted that womanhood is first and foremost sovereign human personhood—claiming equal right to intellectual curiosity, artistic creation, economic self-reliance, and sexual honesty. Her radical critique of chastity as ideological double standard shocked 1930s Korea and cost her social ostracism, yet laid the bedrock of Korean feminist thought.',
    literaryMethod:
      'Across her groundbreaking feminist short story Gyeonghui and her scorching public essay A Divorce Confession, Na Hyeseok wielded psychological realism and fearless autobiographical testimony to dismantle sentimental domestic plots and expose the material economics of marriage.',
    readingPractice: [
      'Interrogate double standards governing male and female characters’ desires, ambitions, and social punishments.',
      'Track the material prerequisites of female agency—money, education, studio space, and legal autonomy.',
      'Notice how autobiographical or confessional writing converts private shame into sharp structural critique.',
    ],
    conceptExpansions: {
      'Critique of Ideological Chastity':
        'Unmasks sexual morality codes as asymmetric instruments protecting patriarchal inheritance and control.',
      'Sovereign Female Selfhood (Gyeonghui)':
        'Inaugurates the modern Korean female protagonist who chooses thought and vocation over domestic submission.',
      'Confessional Essay as Counter-Public':
        'Uses public print journalism to challenge legal and familial silencing of women.',
    },
  },
  sinchaeho: {
    historicalStakes:
      'After Japan’s 1910 annexation of Korea, imperial historians systematically rewrote Korean antiquity to portray Korea as perpetually dependent and lacking autonomous history. Living in impoverished exile in China, Danjae Sin Chaeho made historiography itself a front line of liberation.',
    philosophicalDepth:
      'Sin Chaeho framed history as the relentless dialectic of A (Self) and Bi-a (Non-Self): identity is never a sleepy given, but an active historical struggle forged against erasure. Moving beyond elite nationalism, his 1923 Declaration of the Korean Revolution embraced anarchist Minjung (people’s) direct revolution.',
    literaryMethod:
      'Sin Chaeho wielded polemical manifesto, heroic biography, and allegorical fiction (Dream Heaven) to purge internalized cultural servility (Sadaejuui). He taught Korean critics that every historical narrative encodes power—and that reclaiming one’s narrative voice is the precondition of political sovereignty.',
    readingPractice: [
      'Ask whose perspective frames the historical narrative—does it naturalize imperial domination or awaken autonomous subjectivity?',
      'Trace the dialectic of Self (A) and Non-Self (Bi-a) in how communities define solidarity and resistance.',
      'Detect moments of internalized cultural servility (Sadaejuui) where colonized subjects measure their worth solely through an empire’s gaze.',
    ],
    conceptExpansions: {
      'A wa Bi-a (Self vs. Non-Self)':
        'A dynamic, conflictual theory of historical subjectivity forged under anti-colonial urgency.',
      'Critique of Sadaejuui (Cultural Servility)':
        'Pinpoints psychological and literary self-subordination as a deeper chain than military occupation alone.',
      'Minjung Direct Action':
        'Anticipates twentieth-century Korean Minjung historiography and postcolonial subaltern studies.',
    },
  },
  yisang: {
    historicalStakes:
      'Working as an architectural draftsman for the Japanese Government-General in 1930s colonial Seoul (Gyeongseong), Yi Sang inhabited the uncanny friction of hyper-modern department stores, paved boulevards, tuberculosis, and imperial police surveillance.',
    philosophicalDepth:
      'Yi Sang’s philosophy of fractured subjectivity dismantles Cartesian self-certainty: the modern colonial subject is perpetually split across mirrors, geometric grids, and mutually uncomprehending doubles. Time, space, and body behave like non-Euclidean diagrams where progress stalls into claustrophobic loops.',
    literaryMethod:
      'In Ogamdo (Crow’s Eye View) and Wings, Yi Sang weaponizes avant-garde form—erasing word spaces, embedding mathematical equations, reversing printed text, and adopting a cool, ironically detached narrator—to make colonial modernity’s psychological horror unmistakably palpable.',
    readingPractice: [
      'Examine typography, spacing, lists, and spatial geometry as active carriers of meaning rather than neutral page layout.',
      'Track doubles, mirrors, thresholds, and enclosed rooms to diagnose split consciousness and modern alienation.',
      'Listen for deadpan irony where mathematical precision masks existential vertigo and colonial entrapment.',
    ],
    conceptExpansions: {
      'Ogamdo (Crow’s Eye View)':
        'Inverts imperial aerial mastery into an anxious, dizzying modern perspective caught in a dead-end alley.',
      'The Split Mirror-Self':
        'Parallels and predates Jacques Lacan’s Mirror Stage in diagnosing the irreconcilable alienation of ego and image.',
      'Typographic & Architectural Syntax':
        'Treats the poem as a spatial blueprint whose structural cracks expose psychic rupture.',
    },
  },
  imhwa: {
    historicalStakes:
      'Spanning colonial proletarian struggles (KAPF) through the chaotic 1945 liberation and tragic Cold War division, Im Hwa confronted the urgent question of how Korean literary history could be systematically theorized under colonial distortion.',
    philosophicalDepth:
      'Combining Marxist historical materialism with keen formal sensitivity, Im Hwa analyzed Korean modernity as an uneven, contested encounter. His "Transplanted Literature" (Isik Munhak) thesis sparked decades of debate by forcing critics to confront how Western genres entered Korea through Japanese colonial mediation.',
    literaryMethod:
      'Im Hwa pioneered structural literary historiography in Korea, tracking how changes in poetic form, narrative perspective, and print publishing mirror shifting class alignments—while insisting that authentic realism transcends mechanical copying to take root in indigenous struggle.',
    readingPractice: [
      'Trace the uneven global journey of a literary genre: how does an imported form transform when it collides with local history?',
      'Connect shifts in narrative voice, media, and readership directly to underlying economic and colonial structures.',
      'Weigh the tension between formal innovation and collective social realism inside modern texts.',
    ],
    conceptExpansions: {
      'Isik Munhak-ron (Transplanted Literature)':
        'A foundational postcolonial puzzle decades before global postcolonial theory named colonial mimicry and hybridity.',
      'Proletarian & Social Realism (KAPF)':
        'Anchored Korean criticism in materialist class analysis and print-culture history.',
      'Dialectical Literary Historiography':
        'Treats literary history not as a catalog of isolated geniuses, but as a dynamic social structure.',
    },
  },
  hamseokheon: {
    historicalStakes:
      'Living through Japanese colonial rule, Soviet occupation in the North, the Korean War, and decades of military dictatorship in the South, Ham Seokheon refused silence—enduring repeated imprisonments while articulating a spiritual philosophy of democratic endurance.',
    philosophicalDepth:
      'Ham’s concept of Ssial (Seed-People) synthesizes Korean Donghak egalitarianism, Daoist humility, and Quaker nonviolence into a radical philosophy of history. Rather than glorifying empires or elites, he argued that cosmic meaning germinates inside the suffering, thinking conscience of ordinary citizens.',
    literaryMethod:
      'Writing in fiery, aphoristic, rhythmic Korean prose (Queen of Suffering, Voice of the People), Ham elevated the political-philosophical essay into a prophetic literary art—re-reading Korea’s national tragedies as moral wake-up calls summoning fearless self-governance.',
    readingPractice: [
      'Read historical narratives "from below"—how do ordinary people’s endurance and dissent expose the hollowness of official power?',
      'Examine how suffering is transmuted into ethical responsibility rather than passive fatalism or vengeful resentment.',
      'Notice the rhythmic, oral cadence of prophetic essays designed to awaken civic conscience.',
    ],
    conceptExpansions: {
      'Ssial (The Seed-People)':
        'Reclaims an earthy, indigenous Korean word to name autonomous, self-thinking democratic citizenship.',
      'Hermeneutics of Historical Suffering':
        'Finds universal moral dignity in the survival of small nations pressed between empires.',
      'Thinking People (Saenggakhaneun Baekseong)':
        'Links critical reading and independent judgment directly to survival and liberty.',
    },
  },
  parkjonghong: {
    historicalStakes:
      'As postwar South Korea rebuilt universities amidst Cold War ideological polarization and overwhelming Western academic influence, Park Jonghong asked how Korean scholars could practice rigorous modern philosophy without severing ties to their own thousand-year intellectual heritage.',
    philosophicalDepth:
      'Mastering both German phenomenology/dialectics (Hegel, Heidegger, Jaspers) and classical Korean thought (Wonhyo, Toegye, Yulgok, Dasan), Park forged his Dialectic of Negation: genuine thinking begins by negating stale habits and confronting concrete historical reality (Hyeonsil) with creative responsibility.',
    literaryMethod:
      'Park modeled comparative East–West philosophical hermeneutics: reading classical Korean treatises alongside modern European philosophy without subordinating either tradition, demonstrating how rigorous conceptual analysis illuminates national culture and artistic creativity.',
    readingPractice: [
      'Test inherited philosophical concepts against concrete lived reality (Hyeonsil) to see where abstract theory breaks down.',
      'Practice cross-cultural dialogue on equal footing—asking how East Asian and Western categories illuminate each other’s blind spots.',
      'Trace moments of productive negation where questioning old certainties unlocks genuinely original creation.',
    ],
    conceptExpansions: {
      'Bujeong-ui Byeonjeungbeop (Dialectic of Negation)':
        'Turns critical doubt from sterile cynicism into an engine of grounded historical creativity.',
      'East–West Philosophical Synthesis':
        'Established Korean intellectual history as a rigorous modern philosophical discipline.',
      'Creative Cognition (Changjojeok Sasaek)':
        'Insists that interpretation must culminate in original thought responsive to its own historical crisis.',
    },
  },
  kimsuyeong: {
    historicalStakes:
      'Following the euphoria of the 1960 April 19 student revolution and the chilling clampdown of Park Chung-hee’s 1961 military coup, Korean writers split bitterly between "pure aestheticists" and didactic political realists. Kim Suyeong shattered that false divide.',
    philosophicalDepth:
      'Engaging deeply with Jean-Paul Sartre, Martin Heidegger, and everyday Korean urban life, Kim Suyeong argued that freedom is never an abstract slogan—it is a terrifying, exhilarating leap enacted in the raw vulnerability of daily existence and fearless self-interrogation.',
    literaryMethod:
      'In his manifesto "Poetry, Spit!" and late poems like "Grass" (Pul), Kim forged Onmom (Whole-Body) poetics: authentic poetry thrusts form and content forward together with the whole body, turning colloquial speech, household irritation, and rhythmic repetition into an unbreakable politics of liberty.',
    readingPractice: [
      'Refuse to separate formal experimentation from political engagement—ask how a poem’s syntax, rhythm, and risk enact freedom.',
      'Look for unflinching self-irony where the speaker exposes their own cowardice rather than lecturing from moral superiority.',
      'Listen to ordinary everyday objects and colloquial rhythms that quietly outlast authoritarian grandiosity.',
    ],
    conceptExpansions: {
      'Onmom (Whole-Body Poetics)':
        'Resolves the eternal clash between aesthetic autonomy and political commitment by proving true formal risk is inherently emancipatory.',
      'Self-Critique of the Petty-Bourgeoisie':
        'Turns modern Korean poetry into a razor-sharp mirror of middle-class complicity and longing.',
      'Resilience of Grass (Pul)':
        'Demonstrates how minimal, hypnotic poetic rhythm can embody collective democratic endurance.',
    },
  },
  kimuchang: {
    historicalStakes:
      'During South Korea’s compressed, authoritarian industrialization of the 1970s–1990s, technocratic efficiency and ideological polarization threatened to flatten human interiority into mere economic output or partisan dogma.',
    philosophicalDepth:
      'Synthesizing Kant’s Critique of Judgment, modern hermeneutics, and East Asian moral aesthetics, Kim Uchang developed Simmijeok Iseong (Aesthetic Reason): a disciplined reflective intelligence that harmonizes sensory concreteness, moral conscience, and social openness.',
    literaryMethod:
      'In essays collected in The Poet in an Age of Poverty and Aesthetic Reason, Kim practices patient, philosophically resonant close reading—examining how lyric form anchors universal ethical aspirations in the fragile particulars of landscape, memory, and ordinary life.',
    readingPractice: [
      'Examine how a text balances intimate sensory detail with broad ethical and historical horizons (the concrete universal).',
      'Ask where poetic form resists purely instrumental, commercial, or dogmatic ways of valuing human beings.',
      'Track how contemplative attention to nature and language restores ethical balance in an age of haste.',
    ],
    conceptExpansions: {
      'Simmijeok Iseong (Aesthetic Reason)':
        'One of modern Korea’s most influential aesthetic concepts, uniting Kantian judgment with East Asian self-cultivation.',
      'The Poet in an Age of Poverty':
        'Diagnoses the spiritual and linguistic hunger beneath rapid material modernization.',
      'Concrete Universal in Literature':
        'Explains why deeply local Korean poetry speaks powerfully across national and historical borders.',
    },
  },
  paiknakchung: {
    historicalStakes:
      'Founding the quarterly Changbi (Creation and Criticism) in 1966 under military dictatorship, Paik Nak-chung built the premier intellectual forum linking Korean literature, pro-democracy movements, and global anti-imperial thought.',
    philosophicalDepth:
      'Paik’s Division System Theory (Bundan Cheje-ron) reframed the divided Korean peninsula not as a mere relic of the Cold War, but as an active, self-reproducing structural subsystem of the global capitalist world-system—requiring a "dual project" that simultaneously fulfills and transcends Western modernity.',
    literaryMethod:
      'Through his influential essays on Civic Literature and National Literature (Minjok Munhak), Paik championed historical realism that confronts partition, labor, and democratic struggle while opening outward into a genuinely plural World Literature.',
    readingPractice: [
      'Trace how geopolitical partition and global economic systems quietly structure intimate family plots and psychological tensions.',
      'Distinguish closed ethnic chauvinism from open, democratic "national literature" engaging global modernity.',
      'Evaluate realist fiction for its capacity to render historical contradictions visible and actionable.',
    ],
    conceptExpansions: {
      'Bundan Cheje (The Division System)':
        'Influential macro-historical paradigm connecting Korean domestic politics, North–South division, and global capitalism.',
      'Minjok Munhak (National Literature as World Literature)':
        'Argues that confronting one’s concrete historical predicament is the truest entry into world literature.',
      'Dual Project of Modernity':
        'Captures the distinctive non-Western critical task of both securing modern freedoms and overcoming capitalist-ecological crises.',
    },
  },
  kimhyeon: {
    historicalStakes:
      'Co-founding Literature and Intellect (Munhak-gwa Jiseong) in 1970, Kim Hyeon anchored the other half of South Korea’s great literary-critical dialectic—defending artistic imagination, stylistic pleasure, and individual subjectivity against both state repression and overly narrow political prescriptions.',
    philosophicalDepth:
      'Drawing deeply on French phenomenology of imagination (Bachelard), structuralism (Barthes, Lévi-Strauss), and psychoanalysis, Kim Hyeon viewed literature as an irreducible sanctuary of human desire and linguistic freedom.',
    literaryMethod:
      'Guided by his famous thesis on literature’s "liberating uselessness" (Muyongseong), Kim read Korean fiction and poetry with exquisite attention to unconscious imagery, Hangul syntax, and structural play—elevating criticism itself into a creative dialogue.',
    readingPractice: [
      'Ask what a text resists doing: how does its playful, "useless" excess defy commercial or authoritarian instrumentalization?',
      'Trace recurring elemental images (water, fire, rooms, silence) to uncover the unconscious imagination animating the work.',
      'Read criticism itself as an empathetic, inventive encounter rather than a rigid ideological scorecard.',
    ],
    conceptExpansions: {
      'Liberating Uselessness (Muyongseong)':
        'Shows why refusing utility is itself a profound ethical and anti-authoritarian gesture.',
      'Imagination & Structural Reading':
        'Bridged postwar French literary theory directly into the texture of modern Korean literature.',
      'Criticism as Literary Creation':
        'Inspired generations of Korean critics to write with philosophical rigor and sensual elegance.',
    },
  },
  kimhyesoon: {
    historicalStakes:
      'Emerging in 1979 amid South Korea’s authoritarian era and overwhelmingly male poetic canon, Kim Hyesoon forged an insurgent feminist poetics that later spoke globally to collective grief after the 2014 Sewol Ferry disaster and modern gender violence.',
    philosophicalDepth:
      'Kim Hyesoon overturns the disembodied, serene lyric ego of patriarchal aesthetics. Drawing on Korean female shamanic ritual (mudang), Buddhist 49-day mourning cycles, and corporeal feminism, she conceives "woman" not as a biological essence, but as a disruptive linguistic verb ("Woman-I-Do-Poetry").',
    literaryMethod:
      'In To Write as a Woman and Autobiography of Death, Kim deploys visceral bodily metaphors, rhythmic breath-chants, surreal metamorphosis, and grotesque humor—shattering clean poetic boundaries so the silenced, the injured, and the dead can speak through living syntax.',
    readingPractice: [
      'Listen to breath, chant, and bodily rhythm as carriers of collective memory rather than private confession.',
      'Watch how grotesque or abject bodily imagery dismantles sanitized patriarchal ideals of "feminine beauty."',
      'Read "woman" as a formal strategy of grammatical insurgency that opens space for marginalized voices.',
    ],
    conceptExpansions: {
      'Woman-as-Verb (Yeoseong-Hada)':
        'Moves feminist criticism beyond essentialism into dynamic linguistic and rhythmic practice.',
      'Mudang (Shamanic) Acoustic Poetics':
        'Roots avant-garde contemporary poetry in Korea’s deep female ritual tradition of voicing collective grief.',
      'Abject Corporeal Syntax':
        'Transforms bodily vulnerability and mortality into fierce artistic sovereignty.',
    },
  },
  byungchulhan: {
    historicalStakes:
      'Writing from Berlin with deep roots in Seoul, Byung-Chul Han diagnosed the defining psychic crisis of the twenty-first century: why hyper-connected, prosperous digital societies suffer epidemics of burnout, depression, attention collapse, and algorithmic conformity.',
    philosophicalDepth:
      'Pushing past Michel Foucault’s disciplinary society ("You must not") into neoliberal Psychopolitics ("Yes, you can!"), Han reveals how smart power operates through seduction, likes, and total transparency—turning subjects into voluntary self-exploiters. Simultaneously, he brings East Asian emptiness, shadow, and ritual into dialogue with Heidegger, Benjamin, and Baudrillard.',
    literaryMethod:
      'Through razor-sharp, aphoristic philosophical essays (The Burnout Society, The Disappearance of Rituals, The Crisis of Narration), Han contrasts slow, resonant storytelling and contemplative reading against the flat, addictive flood of digital information—showing why narrative needs negativity, pause, and mystery.',
    readingPractice: [
      'Distinguish genuine narrative resonance (which requires slowness, silence, and mystery) from flat, hyper-transparent information feeds.',
      'Diagnose how characters internalize neoliberal achievement pressure, mistaking voluntary self-exhaustion for freedom.',
      'Look for restorative moments of ritual, emptiness, and lingering contemplation that resist algorithmic speed.',
    ],
    conceptExpansions: {
      'Achievement-Subject & Burnout Society':
        'Explains why exhaustion and depression replace earlier disciplinary neuroses in late-modern digital capitalism.',
      'Psychopolitics & Digital Transparency':
        'Extends Foucault and Baudrillard into the era of big data, social media, and predictive surveillance.',
      'East Asian Emptiness vs. Western Essence':
        'Brings Korean and East Asian aesthetic philosophy directly into contemporary global cultural theory.',
    },
  },
  komisuk: {
    historicalStakes:
      'Disillusioned with hyper-competitive neoliberal academia in early-2000s South Korea, Ko Misuk co-founded autonomous reading communes (Suyu+Neomeo, Gami-dang), proving that serious scholarship can flourish outside university hierarchies as a joyful public commons.',
    philosophicalDepth:
      'Weaving together Joseon classical literature (Yeonam Park Jiwon), Heo Jun’s Donguibogam medical cosmology, and Gilles Deleuze’s nomadism, Ko Misuk articulates a vitalist philosophy of Gi (circulating bodily-cosmic energy) that reframes health, aging, emotion, and reading as relational ecological practices.',
    literaryMethod:
      'Ko Misuk’s "nomadic reading" liberates Korean classical texts from reverent museum glass, reading travelogues, sijo, and medical encyclopedias with humor, bodily immediacy, and ethical experimentation—a vibrant Korean counterpart to contemporary postcritique.',
    readingPractice: [
      'Read historical classics not as dead exam monuments, but as living toolkits for transforming daily habits and relationships.',
      'Notice how texts connect bodily circulation, appetite, laughter, and seasons directly to social freedom.',
      'Ask how collective study (Gongbu) turns solitary reading into an autonomous community of care.',
    ],
    conceptExpansions: {
      'Nomadic Reading of the Classics':
        'Reinvents Joseon literature as an electrifying, anti-dogmatic resource for contemporary life.',
      'Donguibogam Body-Ecology':
        'Bridges classical Korean medicine with contemporary environmental and somatic humanities.',
      'Autonomous Study Commons (Gongbu)':
        'Reclaims intellectual life from credentialism and burnout into shared human vitality.',
    },
  },
};
