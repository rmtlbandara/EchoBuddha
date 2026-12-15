import type { HandbookImage, HandbookPage, HandbookSource } from "./handbook.ts";

const discourses = "https://www.dhammatalks.org/suttas";
const discourse = (label: string, path: string, note: string): HandbookSource => ({
  label, href: `${discourses}/${path}.html`, sourceType: "Early Buddhist discourse", note
});

function ethicsImage(slug: string, alt: string): HandbookImage {
  const path = `/images/handbook/refined/${slug}`;
  return { src: `${path}.webp`, avif: `${path}.avif`, width: 1600, height: 900, alt };
}

export function getEthicsChapters(base: string, publishedDate: string): HandbookPage[] {
  const ten = "ten-unwholesome-actions";
  const first = "non-harming-first-precept";
  const results = "kamma-responsibility-and-results";
  const chapter = (slug: string, label: string) => ({ label, href: `${base}/${slug}/` });
  const partDetails = { part: "part-3" as const, publishedDate, modifiedDate: publishedDate };

  const second = "second-precept-not-stealing";
  const third = "third-precept-sexual-misconduct";
  const secondTitle = "The Second Precept: Taking Only What Is Given";
  const thirdTitle = "The Third Precept: Sexual Responsibility and Respect";
  const newEdition = { part: "part-3" as const, publishedDate: "2026-12-15", modifiedDate: "2026-12-15" };
  const fivePrecepts = { label: "The Five Precepts", href: "/learn/buddhism-101/five-precepts-buddhism/" };
  const paliCorpus = "https://raw.githubusercontent.com/VipassanaTech/tipitaka-xml/main/romn/";
  const silaSource: HandbookSource = { label: "The five lay training rules", href: "https://www.accesstoinsight.org/ptf/dhamma/sila/pancasila.html", sourceType: "Traditional Theravāda manual", note: "A modern reference sheet giving the lay formula in Pāli, with an English rendering." };
  const bodhiSource: HandbookSource = { label: "Bhikkhu Bodhi, Going for Refuge & Taking the Precepts", href: "https://accesstoinsight.org/lib/authors/bodhi/wheel282.html", sourceType: "Traditional Theravāda manual", note: "See the sections on the second and third precepts for intention, completion and moral gravity." };
  const resultsSource = discourse("Results (AN 8.40)", "AN/AN8_40", "Connects habitual conduct with rebirth and results within human life.");
  const sivakaSource = discourse("To Sīvaka (SN 36.21)", "SN/SN36_21", "Identifies several causes of painful feeling.");

  return [
    {
      ...partDetails,
      number: 13,
      slug: ten,
      title: "The Ten Unwholesome Actions",
      seoTitle: "The Ten Unwholesome Actions in Buddhism",
      description: "Learn the ten unwholesome courses of action in early Buddhism, their wholesome counterparts, and how they relate to the Five Precepts and Eightfold Path.",
      intro: "The early Buddhist list of ten unwholesome actions goes beyond visible conduct. It includes what we do with the body, what we say, and the kinds of wanting, hostility, and belief we deliberately sustain.",
      takeawayHeading: "The ten in brief",
      takeaway: "Three concern the body: taking life, stealing, and sexual misconduct. Four concern speech: lying, divisive speech, harsh speech, and idle chatter. Three concern the mind: covetousness, ill will, and wrong view.",
      image: ethicsImage(ten, "A woodland footpath branching around a low mossy rise"),
      sections: [
        {
          heading: "What makes an action unwholesome?",
          paragraphs: [
            "<i>Akusala</i> is often translated as unwholesome or unskillful. In the Right View discourse (MN 9), Sāriputta names greed, aversion, and delusion as the roots of unwholesome action, and their opposites as the roots of wholesome action. <i>Kamma</i> means intentional action in this context. <i>Kammapatha</i> means a course of action, and <i>dasa akusala kammapatha</i> is the traditional name for this tenfold teaching.",
            "A colleague receives credit for work you wanted recognised. Disappointment may arise quickly. You can notice it and ask for a fair correction, or start cultivating a wish to see the colleague fail. A deliberate lie about their work would bring that inner direction into speech. These are different points at which training can change what happens next."
          ]
        },
        {
          heading: "Body: three ways conduct affects others",
          paragraphs: ["MN 41 and the discourse to Cunda (AN 10.176 in SuttaCentral) give both sides of the list. The first three wholesome courses are forms of restraint. The account of abstaining from taking life also describes care for living beings."],
          points: [
            "<strong>Taking life.</strong> The wholesome course is refraining from taking life and extending care to living beings.",
            "<strong>Taking what is not given.</strong> The wholesome course is leaving others’ possessions alone unless they have freely offered them.",
            "<strong>Sexual misconduct.</strong> The wholesome course is restraint from misconduct. The discourses formulate it through relationships and obligations familiar to their audiences. A present-day practice must attend to consent, coercion, power, and commitments."
          ]
        },
        {
          heading: "Speech: four ways to keep trust",
          paragraphs: ["Words can create harm even when every individual sentence sounds ordinary. Think about a true story told just to split two friends apart. Its truth does not settle the question of why it was told."],
          points: [
            "<strong>False speech.</strong> Tell the truth, including saying what you actually know and what remains uncertain.",
            "<strong>Divisive speech.</strong> Refrain from carrying stories between people to turn them against one another. Reporting harm to someone able to help serves a different purpose.",
            "<strong>Harsh speech.</strong> Choose words that can be heard without deliberate humiliation. A firm warning can still be caring.",
            "<strong>Idle or frivolous speech.</strong> The texts praise speech with substance, appropriate to its occasion. Friendly conversation has a place, especially when it offers companionship."
          ]
        },
        {
          heading: "Mind: what we choose to reinforce",
          paragraphs: ["The last three courses concern durable directions of thought. Recognising them early can help prevent a private fixation from becoming public conduct."],
          points: [
            "<strong>Covetousness (<i>abhijjhā</i>).</strong> In this list, the mind sets itself on acquiring what belongs to someone else. A wish to learn a skill or find a secure home has a different object. Its wholesome counterpart is freedom from that grasping.",
            "<strong>Ill will (<i>byāpāda</i>).</strong> Here it is a wish that beings suffer or perish. Its wholesome counterpart is goodwill, which can coexist with a refusal to tolerate mistreatment.",
            "<strong>Wrong view (<i>micchādiṭṭhi</i>).</strong> MN 41 illustrates this with denials that generosity and moral conduct bear fruit, among other propositions. Its counterpart affirms the ethical bearing of action and the discourse’s framework of rebirth. Honest doubt, a different religious affiliation, and ordinary disagreement are poor substitutes for this specific textual meaning."
          ]
        },
        {
          heading: "How the ten relate to other Buddhist trainings",
          paragraphs: [
            "The Five Precepts are undertakings for lay conduct. They share the three bodily restraints and the restraint from lying, and add a commitment concerning intoxicants that foster heedlessness. The ten courses distinguish additional kinds of speech and deliberate mental conduct. SN 45.8 places the bodily restraints and the four speech restraints under Right Action and Right Speech within the Noble Eightfold Path. That path also trains attention, concentration, and wisdom.",
            "Try reviewing a single conversation in this way. Notice what you wanted from it, what you actually said, and whether your words helped the other person understand the situation. If there is an error to put right, correct it with the people who heard it. A list becomes a training when it changes the next encounter."
          ]
        }
      ],
      sourceNote: "MN 41 and the Cunda discourse describe the ten courses and their counterparts. MN 9 names the roots, and SN 45.8 gives the path-factor definitions. The workplace and conversation examples are contemporary editorial applications.",
      sources: [
        discourse("Sāleyyaka Sutta (MN 41)", "MN/MN41", "A paired account of unwholesome and wholesome conduct in body, speech, and mind."),
        discourse("To Cunda (AN 10.176 in SuttaCentral, AN 10.165 in this edition)", "AN/AN10_165", "Connects purity in the three channels with conduct, in contrast with ritual purification."),
        discourse("Right View (MN 9)", "MN/MN9", "Distinguishes the courses of action from their roots."),
        discourse("Analysis of the Path (SN 45.8)", "SN/SN45_8", "Defines the path factors, including Right Speech and Right Action.")
      ],
      relatedLinks: [
        { label: "The Five Precepts", href: "/learn/buddhism-101/five-precepts-buddhism/" },
        { label: "Right Speech in Daily Life", href: "/learn/sutta-for-daily-life/right-speech-in-daily-life/" },
        { label: "The Three Poisons", href: "/articles/three-poisons-buddhism-explained/" }
      ],
      relatedTerms: ["Akusala", "Kusala", "Kammapatha", "Abhijjhā", "Byāpāda", "Micchādiṭṭhi"],
      searchTerms: ["ten unwholesome actions", "ten unskillful actions", "ten wholesome actions", "dasa akusala kammapatha", "Buddhist morality", "body speech mind"],
      previous: chapter("households-sangha-accountability", "Households, Saṅgha, and Accountability"),
      next: chapter(first, "Non-Harming and the First Precept")
    },
    {
      ...partDetails,
      number: 14,
      slug: first,
      title: "Non-Harming and the First Precept",
      seoTitle: "The First Buddhist Precept: Non-Harming and Care for Life",
      description: "Explore the First Precept, the traditional Theravāda analysis of taking life, and how to practise care when harm is accidental or foreseeable.",
      intro: "A small creature crosses a footpath just as you take a step. The First Precept helps distinguish an accident from deliberate killing and gives you a reason to pay closer attention the next time.",
      takeawayHeading: "What the First Precept protects",
      takeaway: "The First Precept is a training in abstaining from taking life. Its wider practice includes making reasonable efforts to prevent foreseeable harm and responding with care when harm occurs.",
      image: ethicsImage(first, "A small snail moving along a rain-damp leaf beside a garden stone"),
      sections: [
        {
          heading: "Undertaking to protect life",
          paragraphs: [
            "The Pāli undertaking is <i lang='pi'>Pāṇātipātā veramaṇī sikkhāpadaṃ samādiyāmi</i>. It means taking on the training rule of refraining from taking life. The formula appears first among the ten training rules in Khuddakapāṭha 2 and is also recited as the first of the lay Five Precepts. <i>Pāṇātipāta</i> is the Pāli term for taking life. The training extends to animals and small creatures as well as people.",
            "AN 8.39 describes restraint as a gift that gives other beings freedom from fear and hostility. Outside a formal ceremony, that gift can take a modest form. If ants repeatedly enter a kitchen, for example, sealing food and closing entry points addresses the cause without making destruction the default response. Where there is a health or safety problem, seek qualified help and ask about options that minimise harm."
          ]
        },
        {
          heading: "Five factors in later Theravāda analysis",
          paragraphs: [
            "The commentary on the Khuddakapāṭha’s training rules distinguishes five factors in a completed taking of life: a living being, recognising it as living, the intention to take its life, action expressing that intention, and death resulting from the action. Bhikkhu Bodhi explains the same analysis in his modern exposition of the precepts. The canonical undertaking itself is much shorter.",
            "The framework distinguishes an accidental footstep, an act undertaken to heal, and a choice made to take life. An injury deserves attention and care even when there is no death or no intention to kill. Harm can become evident later, so it matters to listen and reassess when new facts come to light."
          ]
        },
        {
          heading: "Accidents, foreseeable harm, and care",
          paragraphs: [
            "Suppose a gardener discovers that a routine task disturbed animals sheltering nearby. The initial outcome may have been unforeseeable. Once the pattern is known, changing when or where the work happens can protect them. A question about intention helps explain what happened. A question about what is now foreseeable helps decide what to do next.",
            "Negligence is an ordinary ethical and professional concern about care foregone. It is distinct from the commentarial category of a completed intentional act. Good intentions still leave practical responsibilities: address immediate danger, tell affected people what happened when appropriate, and change the conditions that made the harm likely."
          ]
        },
        {
          heading: "When an animal is suffering",
          paragraphs: [
            "The Theravāda interpretation presented here keeps the restraint against deliberately ending life even when the stated aim is relief of suffering. Its analysis associates the act with <i>dosa</i> (aversion) and <i>moha</i> (delusion) within a traditional account of unwholesome roots. People caring for a dying animal may be facing grief, affection, uncertainty, and difficult choices at the same time. They deserve to be heard with care.",
            "An injured or very ill animal needs timely assessment. A veterinarian or appropriate wildlife service can advise on treatment, comfort, and the animal’s likely course. A Buddhist commitment to care can inform that conversation and give you language for your concerns. Decisions about a particular animal require qualified professional assessment."
          ]
        },
        {
          heading: "Care also includes people in distress",
          paragraphs: [
            "Traditional Buddhist and monastic discussions of suicide belong to their own historical and disciplinary settings. A reader facing suicidal distress deserves to be heard and helped. Someone grieving a death by suicide deserves care, with space for questions that may have no simple answer.",
            "If you are experiencing suicidal thoughts, reach out to someone you trust and to a qualified health professional or crisis service where you live. If you are in immediate danger, contact your local emergency services."
          ]
        }
      ],
      sourceNote: "The undertaking is canonical. The five-factor explanation is Theravāda commentary as presented in the commentary to Khuddakapāṭha 2 and in Bhikkhu Bodhi’s exposition. The garden, home, and support examples are contemporary editorial applications.",
      sources: [
        { label: "Ten Training Rules (Khuddakapāṭha 2), Pāli text", href: "https://gretil.sub.uni-goettingen.de/gretil/2_pali/1_tipit/2_sut/5_khudd/khudptpu.htm", sourceType: "Theravāda canonical collection", note: "See Khp 2.1 for the Pāli undertaking used here." },
        { label: "Commentary on the Training Rules (Paramatthajotikā I)", href: "https://epitaka.org/en/book/Pj-i/ekat%C4%81n%C4%81nat%C4%81divinicchaya%E1%B9%83-123", sourceType: "Theravāda commentary / tradition", note: "Elaborates the factors in the First Precept within the commentarial tradition." },
        { label: "Bhikkhu Bodhi, Going for Refuge & Taking the Precepts", href: "https://accesstoinsight.org/lib/authors/bodhi/wheel282.html", sourceType: "Traditional Theravāda manual", note: "Explains the five factors and the wider ethical purpose of the restraint." },
        discourse("Gifts of Safety (AN 8.39)", "AN/AN8_39", "Presents restraint as a gift of freedom from fear and hostility.")
      ],
      relatedLinks: [
        { label: "The Five Precepts", href: "/learn/buddhism-101/five-precepts-buddhism/" },
        { label: "Compassion", href: "/learn/buddhist-dictionary/compassion/" },
        { label: "Loving-Kindness Meditation", href: "/meditation/loving-kindness-meditation/" }
      ],
      relatedTerms: ["Pāṇātipāta", "Sīla", "Karuṇā", "Mettā", "Cetanā"],
      searchTerms: ["first Buddhist precept", "non-harming", "panatipata", "pāṇātipāta", "Buddhist precept taking life", "compassion for animals"],
      previous: chapter(ten, "The Ten Unwholesome Actions"),
      next: chapter(second, secondTitle)
    },
    {
      ...newEdition,
      number: 15,
      slug: second,
      title: secondTitle,
      seoTitle: "The Second Buddhist Precept and Taking What Is Not Given",
      description: "Study the five factors of stealing, the traditional groups of twenty-five cases, and the practice of honesty in trade, borrowing, shared funds, and repair.",
      intro: "Two umbrellas stand by the door after a meeting. You carry one home and only then notice the initials on its handle. The person who owns it is already inconvenienced. What difference does it make that you thought it was yours?",
      takeawayHeading: "The promise behind the rule",
      takeaway: "Adinnādānā veramaṇī sikkhāpadaṃ samādiyāmi means “I undertake the training to refrain from taking what has not been given.” In the umbrella case, the mistake calls for a return. The choice to keep it once you recognise the initials would be a fresh decision.",
      image: ethicsImage(second, "A hanging balance above a collection of metal weights in a museum display"),
      sections: [
        {
          heading: "What has the owner actually given?",
          paragraphs: [
            "The Pāli word <i>adinnādāna</i> joins what is ungiven with the act of taking. The spelling <i>adattādāna</i> appears in the handbook’s source manual. In MN 41 the example is spare. Something of value belongs to someone else, in a village or away from one, and a person takes it with a thief’s intention. An absent owner still has a claim.",
            "Permission has a scope. A neighbour who lends you a bicycle for a week has given you its use for that week. A colleague who leaves a laptop in your care has entrusted it to you for safekeeping. If you find a wallet on an empty seat, the empty seat tells you little about the owner’s wishes. Keeping it safe while arranging its return honours the claim that still exists."
          ]
        },
        {
          heading: "Five questions about an intentional taking",
          paragraphs: [
            "A Theravāda commentary on the training rules asks whether five things came together. Did the item belong to another? Did the person recognise that? Did they intend to take it dishonestly? Did they act on that intention? Did their action accomplish the taking?",
            "These questions explain why two identical movements of a hand can mean different things. When you first picked up the umbrella, you lacked both recognition and dishonest intent. On discovering the mistake, you can call the meeting organiser and arrange an exchange. Someone who sets out to take an umbrella they know belongs to another has already cultivated one of the <a href='/articles/three-poisons-buddhism-explained/'>three unwholesome roots</a>, greed, even if they turn back before taking it. That moment of turning back is worth attending to. It is a place where restraint can be learned."
          ]
        },
        {
          heading: "Why a monastic commentary counts twenty-five cases",
          paragraphs: [
            "The Samantapāsādikā, a commentary on monastic discipline, examines the second rule of defeat for monks in five groups of five. The groups look at the same ethical problem from several angles. A lay reader can learn from the distinctions while leaving monastic judgments to their own setting."
          ],
          points: [
            "<strong>Different kinds of possessions (nānābhaṇḍapañcaka).</strong> The manual considers a wrongful claim, goods in transit, an entrusted deposit, a change of destination, and removal from where goods are kept. Someone can lose control of an item even when they never see a hand reach for it.",
            "<strong>One kind of possession (ekabhaṇḍapañcaka).</strong> The manual revisits those five relationships through animals. A claim to an animal, transport, temporary care, its destination, and its removal all involve responsibilities toward its keeper. The older commentary uses a broader historical category of living beings. Its social assumptions belong to its time.",
            "<strong>Who acts (sāhatthikapañcaka).</strong> The five cases concern personal taking, directing someone else, disposing of goods for later gain, an instruction that subsequently takes effect, and inducing an owner to abandon a claim. The person who benefits may never have held the goods.",
            "<strong>How people participate (pubbapayogapañcaka).</strong> Prior direction, an act that accomplishes the taking as it occurs, a shared undertaking, an agreed time, and an agreed signal distinguish forms of deliberate participation. Simply being present tells us little about a person’s intention.",
            "<strong>How a claim is defeated (theyyāvahārapañcaka).</strong> This group covers stealth or deceit, coercion, a conditional intention, concealment, and interference with an allocation by lot. Fair dealing gives the other person a truthful account and honours the allocation they were promised."
          ]
        },
        {
          heading: "An honest measure at work",
          paragraphs: [
            "Imagine a customer buying a kilogram of rice. The weight displayed on the scale and the weight in the bag should describe the same purchase. An honest seller checks the measure, describes the grade accurately, and corrects a short delivery even if the customer has already left. A buyer who spots a duplicated refund has an opportunity to offer the same care in return.",
            "In MN 117, refraining from taking what is not given is one element of Right Action. Right livelihood brings this training into the way a living is earned. A freelancer can distinguish a deposit from a payment already earned. A manager can correct missing hours on a worker’s payslip and pay a supplier the agreed amount. A volunteer given donations for meals can keep a record and ask the donors before redirecting the money. Declining to sign a misleading invoice may be the point at which the precept costs something.",
            "These are present-day applications. Access to a shared drive gives a person some technical abilities while a licence or agreement sets the permitted use. Check before reusing an image and name the person who did the work. A missing credit deserves correction even where the traditional five factors of theft have not been established."
          ]
        },
        {
          heading: "The weight of a loss",
          paragraphs: [
            "Earlier Theravāda writers consider the value taken, the person affected and the strength of the motives. The manual places special weight on gifts entrusted to the Saṅgha, the monastic community. A gift intended for common use supports many people. Turning it to private use also betrays the person who gave it. These traditional distinctions give no one permission to steal from a person they judge less virtuous.",
            "A modest sum can be someone’s fare home. A pattern of small losses can leave a whole workplace suspicious of one another. Those consequences are visible. AN 8.40 also describes painful rebirth and loss of wealth as possible ripening of habitual stealing within Buddhist teaching. SN 36.21 gives several causes for painful experience. Poverty, homelessness or illness cannot establish that a particular person stole. A court’s judgment answers a legal question under local law."
          ]
        },
        {
          heading: "What can be given back?",
          paragraphs: [
            "Begin with the loss the other person is still carrying. Return the item, replace what was used, correct the ledger, or tell the person responsible for the fund what happened. Where direct contact would cause further harm, seek an appropriate intermediary. Someone whose trust was broken may need time and evidence before entrusting anything again.",
            "MN 61 invites reflection before, during, and after an action. One practice for the coming week is to check a single outstanding loan or payment and follow through on it. <a href='/learn/sutta-for-daily-life/giving-with-care-an-5-148/'>Giving with care</a> grows from the same recognition of another person’s needs. Once the borrowed bicycle is back, you are free to offer the neighbour something that is yours to give."
          ]
        }
      ],
      sourceNote: "MN 41 supplies the lay ethical account. The five factors and twenty-five cases belong to later Theravāda analysis. The workplace and umbrella examples are original applications.",
      sources: [
        silaSource, bodhiSource,
        discourse("The people of Sāla (MN 41)", "MN/MN41", "Describes intentional taking among the three bodily courses of action."),
        { label: "Paramatthajotikā I, commentary on the training rules", href: paliCorpus + "s0501a.att.xml", sourceType: "Theravāda commentary / tradition", note: "The passage beginning Adinnādānassāpi pañceva gives the five factors." },
        { label: "Samantapāsādikā, commentary on the second pārājika", href: paliCorpus + "vin01a.att.xml", sourceType: "Theravāda Vinaya and commentary", note: "Locate Pañca pañcakāni in the Roman-script edition for the five group names and their subdivisions." },
        discourse("Advice to Rāhula (MN 61)", "MN/MN61", "Reflection and correction before, during and after action."),
        discourse("The Great Forty (MN 117)", "MN/MN117", "Places these bodily restraints within Right Action."),
        resultsSource, sivakaSource,
        { label: "Photograph of weighing scales and weights, Pereslavl Museum", href: "https://commons.wikimedia.org/wiki/File:Weighing_scales_and_weights_-_Goritsky_monastery,_Pereslavl_museum.jpg", sourceType: "Image credit", note: "Wikimedia Commons, CC0. Cropped for the handbook." }
      ],
      relatedLinks: [fivePrecepts, { label: "Right Livelihood", href: "/learn/buddhism-101/right-livelihood-buddhism/" }, chapter(results, "Kamma, Responsibility, and Results")],
      relatedTerms: ["Adinnādāna", "Cetanā", "Sīla", "Dāna"],
      searchTerms: ["second precept", "second Buddhist precept", "Buddhist ethics", "taking what is not given", "non-stealing", "adinnadana", "adattadana", "adattādāna", "Buddhist business ethics", "five factors of stealing"],
      previous: chapter(first, "Non-Harming and the First Precept"),
      next: chapter(third, thirdTitle)
    },
    {
      ...newEdition,
      number: 16,
      slug: third,
      title: thirdTitle,
      seoTitle: "The Third Buddhist Precept, Sexual Misconduct and Consent",
      description: "Read the lay Third Precept in its early Buddhist and Theravāda settings, with guidance on consent, fidelity, unequal power, safeguarding, and responsibility.",
      intro: "What promises has each person made, and how free is each person to choose? These questions can have different answers. Two people may want a relationship while one is concealing a commitment. Someone who depends on a partner for housing may appear to agree while fearing the cost of refusal. This chapter discusses coercion and abuse in non-graphic terms.",
      takeawayHeading: "The lay undertaking",
      takeaway: "Kāmesu micchācārā veramaṇī sikkhāpadaṃ samādiyāmi means “I undertake the training to refrain from sexual misconduct.” Lay practice allows intimacy. It calls for honesty about commitments and care for each person’s freedom and safety.",
      image: ethicsImage(third, "Two adjoining stone garden benches beneath a leafy canopy at Airlie Gardens"),
      sections: [
        {
          heading: "Reading an ancient household teaching",
          paragraphs: [
            "In MN 41 the speaker addresses householders. The examples of <i>kāmesu micchācāra</i>, misconduct in sexual relations, are framed from a man’s standpoint. They include women described as under family or community protection, married women and women already pledged to someone. The list tells us something about kinship and vulnerability in the society the discourse addresses. A family’s permission could never supply another person’s consent.",
            "DN 31 places fidelity among reciprocal household responsibilities. A reader today can ask what each person has promised and whether another person has information they need to choose freely. Lying about an existing relationship denies them that opportunity. The concern applies across genders and sexual orientations.",
            "The distinction between forms of training matters here. The ordinary five lay precepts concern misconduct. The eight-precept observance includes celibacy, as do the ten training rules in Khuddakapāṭha 2. Monastic discipline also requires celibacy. MN 117 names refraining from sexual misconduct as part of <a href='/learn/eightfold-path/'>Right Action on the Eightfold Path</a>. SN 45.8, addressed to monks, uses the stricter formulation."
          ]
        },
        {
          heading: "What the four factors were meant to explain",
          paragraphs: [
            "The commentary on MN 9 analyses a completed course of misconduct through four factors. It identifies a partner within the traditionally prohibited circumstances, the intention to engage with that person, a personal effort expressing that intention, and willing participation in the completed act. These distinctions concern the conduct of the person whose intention is being assessed.",
            "The fourth factor is especially easy to mistranslate. Bhikkhu Bodhi explains acceptance as excluding the person who was forced. Reading the word as a test of whether a survivor felt a sensation does serious harm. An involuntary bodily response, freezing, silence or compliance under pressure cannot establish consent. Responsibility for coercion belongs to the person who used it.",
            "The commentary calls the act personal. Someone who orders abuse, enables it or conceals it is still responsible for those choices. A community that hears a report has decisions of its own to make about safety and access to support."
          ]
        },
        {
          heading: "When refusal has a price",
          paragraphs: [
            "Suppose a retreat teacher receives a personal invitation from an adult student. The teacher also decides whether the student keeps a place on the course. An answer given in that setting can carry the fear of losing instruction or community. The teacher can decline the invitation, keep access to teaching independent of personal favour, and make sure the student can raise concerns with someone outside that relationship.",
            "Similar questions arise where a person controls wages, care, housing or financial support. A difference in authority calls for attention to what the more powerful person can do. Threats, retaliation and pressure destroy the freedom to choose. Children need safeguarding from exploitation by adults. A caregiver or religious leader has a duty to protect people who depend on them.",
            "Consent must be freely given for the particular activity and can be withdrawn at any time. Marriage and past agreement grant no continuing entitlement. If a person hesitates, goes quiet or pulls away, stop. They owe no explanation for changing their mind."
          ]
        },
        {
          heading: "Commitments, harm and the gravity of an act",
          paragraphs: [
            "Even when two adults freely agree, secrecy about an existing promise can bring betrayal and lasting distrust. That calls for honesty and accountability. Assault is a different wrong. A person subjected to it has broken no precept by being harmed.",
            "Traditional analyses consider the strength of desire, the means used, and, in their own religious setting, the spiritual standing of the people involved. Force is treated as grave. No judgment about a person’s character makes them less deserving of protection. Abuse of trust, repeated deception and retaliation can widen the harm long after an encounter ends.",
            "AN 8.40 associates habitual misconduct with painful rebirth and, in human life, rivalry and hostility. These are religious teachings about the ripening of intentional conduct. No one can read a history of misconduct from someone’s sex, orientation, gender identity, disability, illness or pregnancy loss. A survivor’s suffering supplies no evidence against them."
          ]
        },
        {
          heading: "Restraint when it matters to someone else",
          paragraphs: [
            "In Buddhist training desire can be noticed before it becomes a demand. Ask what a generous response would allow the other person to do. Sometimes it is as ordinary as accepting a refusal the first time, going on treating someone courteously, and keeping a confidence. Someone who has deceived another can end the deception, accept boundaries and seek help to change a repeated pattern.",
            "For a person who has experienced abuse, immediate needs may include a safe place, medical care or someone trusted who will listen. A local specialist service can explain available options. The choice to disclose, seek support or have further contact belongs to the person affected. The discussion of <a href='/articles/compassion-with-boundaries/'>compassion and boundaries</a> explores how to preserve distance when contact would be harmful. Healing carries no obligation to confront, forgive or reconcile.",
            "The first three lay precepts give bodily restraint a practical shape. In this third undertaking, one expression of that training is making a refusal safe. What will the other person experience from you tomorrow if the answer today is no?"
          ]
        }
      ],
      sourceNote: "The early discourses describe household obligations. The four factors come from later Theravāda commentary. The retreat example and contemporary consent guidance are editorial applications. The NHS reference explains consent and UK support options.",
      sources: [
        silaSource, bodhiSource,
        discourse("The people of Sāla (MN 41)", "MN/MN41", "The early formulation through guardianship, marriage and other commitments."),
        { label: "Papañcasūdanī, commentary on Right View (MN 9)", href: paliCorpus + "s0201a.att.xml", sourceType: "Theravāda commentary / tradition", note: "In the discussion of misconduct, locate agamanīyavatthu and the four sambhārā." },
        { label: "Advice to Sigāla (DN 31), translated by Nārada Thera", href: "https://www.accesstoinsight.org/tipitaka/dn/dn.31.0.nara.html", sourceType: "Early Buddhist discourse", note: "Reciprocal obligations in the household include fidelity." },
        { label: "Ten Training Rules (Khuddakapāṭha 2)", href: "https://www.dhammatalks.org/suttas/KN/Khp/khp2.html", sourceType: "Theravāda canonical collection", note: "The third of these ten rules concerns celibacy." },
        discourse("The Great Forty (MN 117)", "MN/MN117", "Places these bodily restraints within Right Action."),
        resultsSource, sivakaSource,
        { label: "NHS guidance on consent and support after sexual assault", href: "https://www.nhs.uk/live-well/sexual-health/help-after-rape-and-sexual-assault/", sourceType: "Public health guidance", note: "Explains voluntary agreement, withdrawal of consent, and support options within the UK." },
        { label: "Garden Benches at Airlie Gardens Wilmington, by BVBurton", href: "https://commons.wikimedia.org/wiki/File:Garden_Benches_at_Airlie_Gardens_Wilmington.jpg", sourceType: "Image credit", note: "Photograph cropped and resized. The adapted photograph is licensed under Creative Commons Attribution-ShareAlike 4.0 (creativecommons.org/licenses/by-sa/4.0/)." }
      ],
      relatedLinks: [fivePrecepts, chapter(ten, "The Ten Unwholesome Actions"), chapter(results, "Kamma, Responsibility, and Results")],
      relatedTerms: ["Kāmesu micchācāra", "Sīla", "Cetanā", "Kamma"],
      searchTerms: ["third precept", "third Buddhist precept", "Buddhist ethics", "kamesu micchacara", "sexual misconduct", "consent in Buddhism", "Buddhist lay celibacy", "ethical relationships"],
      previous: chapter(second, secondTitle),
      next: chapter(results, "Kamma, Responsibility, and Results")
    },
    {
      ...partDetails,
      number: 17,
      slug: results,
      title: "Kamma, Responsibility, and Results",
      seoTitle: "Kamma, Responsibility, and Results in Early Buddhist Texts",
      description: "Read how Buddhist texts distinguish intentional action, indirect responsibility, and karmic ripening within and across lives, without blaming people who suffer.",
      intro: "A choice can affect people far from the place where it was made. Early Buddhist texts connect intention to action while leaving room for many causes, different times of ripening, and honest uncertainty about particular outcomes.",
      takeawayHeading: "Action and ripening",
      takeaway: "Kamma is intentional action. Vipāka is its ripening or result in Buddhist teaching. The consequences we can observe call for care and repair, and a person’s present circumstances give us no reliable account of their past kamma.",
      image: ethicsImage(results, "Concentric ripples spreading across still water beside a stone pond edge"),
      sections: [
        {
          heading: "What the decision sets in motion",
          paragraphs: [
            "AN 6.63 places <i>cetanā</i>, intention or volition, at the centre of kamma and describes intentional action through body, speech, and mind. The same passage names the Eightfold Path as the practice leading to its cessation. The frame is liberation from suffering, with ethical choices playing a part in that training.",
            "A person who presses someone else to do harm has made an ethically significant choice through speech. Taking responsibility also includes looking at conditions we knowingly create or keep in place. An organiser who learns that a venue poses a serious danger can update the plan or call attention to the concern. Distance from the eventual outcome need not prevent care while there is still time to act.",
            "The source manual sorts direct acts, delegated acts, and hazards into traditional categories. Its case distinctions belong to later ethical and disciplinary analysis. Criminal liability, civil responsibility, and professional duty of care are evaluated under their own standards."
          ]
        },
        {
          heading: "Why some actions are considered especially grave",
          paragraphs: [
            "AN 5.129 includes killing one’s mother, father, or an arahant among five deeds of exceptional gravity. The other two concern deliberately causing a Buddha to bleed with a hostile mind and causing a schism in the Saṅgha. Theravāda tradition calls these <i>ānantariya kamma</i>, deeds understood to bear fruit in the immediately following rebirth. The classification belongs to Buddhist doctrine about action and rebirth.",
            "Later manuals discuss how intention, perception, circumstances, and the resulting harm bear on this analysis, including when people misidentify someone. An early list of grave acts and the later cases that interpret it are different layers of teaching. Ethical gravity describes conduct and its context. Everyone is entitled to protection from harm."
          ]
        },
        {
          heading: "Ripening within a life and across lives",
          paragraphs: [
            "<i>Vipāka</i> is the ripening of kamma. Someone losing trust after being deceived is an observable consequence with its own causes. A claim about when a deed ripens in the wider Buddhist sense goes further. AN 6.63 distinguishes results felt now, later, or subsequently. The photographed manual distinguishes results associated with rebirth from those experienced during the course of a life. Those are related presentations with different emphases.",
            "Within <i>saṃsāra</i>, the Buddhist cycle of rebirth, AN 8.40 describes unhappy destinations including animal rebirth, the realm of <i>petas</i> or afflicted spirits, and <i>niraya</i> or hell. MN 135 associates taking life with a short lifespan when a human rebirth does occur and separately discusses illness in connection with injuring beings. MN 136 complicates any reading that makes one known action a complete explanation: earlier and later deeds can bear fruit at different times, and views adopted at death enter the discourse’s account."
          ]
        },
        {
          heading: "Suffering is a reason to offer care",
          paragraphs: [
            "In SN 36.21 the Buddha rejects the claim that everything a person feels comes from earlier deeds. The discourse gives several causes of painful feeling, including bodily conditions, environmental change, injury inflicted by another, and kamma. AN 4.77 cautions against speculation about the working out of karmic results.",
            "Disability, appearance, illness, poverty, fear, grief, and a short life cannot tell you someone’s moral history. When harm is inflicted, the choices of those who caused it deserve scrutiny. Attend to the person’s needs and to the conditions that can be changed. Support and accessibility are appropriate responses even when nobody can give an account of every cause."
          ]
        },
        {
          heading: "Reflection at the point when it can help",
          paragraphs: [
            "MN 61 asks Rāhula to examine conduct before, during, and after it takes place. Before approving a decision, look for likely harm to yourself or others. While it is being carried out, pay attention to evidence that warrants stopping or changing course. Afterwards, acknowledge what happened, put right what you can, and make recurrence less likely.",
            "You can begin with a decision you share with others. Identify who will live with the outcome, and ask what would let you hear from them early enough to act. Responsibility matures when reflection can still change a choice, or guide repair after it."
          ]
        }
      ],
      sourceNote: "AN 6.63 and MN 61 ground the treatment of intention and reflection. AN 5.129 identifies the grave acts. AN 8.40, MN 135–136, SN 36.21, and AN 4.77 supply the different perspectives on ripening and the limits of inference. The discussion of shared decisions is a modern application.",
      sources: [
        discourse("Penetrative (AN 6.63)", "AN/AN6_63", "Links intention, spheres and timing of results, and the path to cessation."),
        discourse("Advice to Rāhula (MN 61)", "MN/MN61", "Trains reflection on harm before, during, and after action."),
        discourse("Grave Deeds (AN 5.129)", "AN/AN5_129", "An early classification of five grave deeds."),
        discourse("Results (AN 8.40)", "AN/AN8_40", "Describes traditional rebirth destinations and results of habitual conduct."),
        discourse("The Shorter Analysis of Action (MN 135)", "MN/MN135", "Discusses traditional relationships between actions, fortunate or unfortunate destinations, and human rebirth."),
        discourse("The Greater Analysis of Action (MN 136)", "MN/MN136", "Rejects universal conclusions based on partial observation."),
        discourse("To Sīvaka (SN 36.21)", "SN/SN36_21", "Describes multiple causes of painful feeling."),
        discourse("Inconceivable (AN 4.77)", "AN/AN4_77", "Places the detailed working out of results beyond speculation.")
      ],
      relatedLinks: [
        { label: "What Is Karma in Buddhism?", href: "/learn/buddhism-101/what-is-karma-in-buddhism/" },
        { label: "Is Intention Alone Enough for Kamma?", href: "/learn/questions-about-buddhism/is-intention-alone-enough-for-kamma/" },
        { label: "The Noble Eightfold Path", href: "/learn/eightfold-path/" }
      ],
      relatedTerms: ["Cetanā", "Kamma", "Vipāka", "Ānantariya kamma", "Saṃsāra"],
      searchTerms: ["kamma responsibility", "karmic results", "vipaka", "vipāka", "rebirth and action", "AN 6.63", "MN 136", "SN 36.21"],
      previous: chapter(third, thirdTitle)
    }
  ];
}
