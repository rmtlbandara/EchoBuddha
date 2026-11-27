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
      next: chapter(results, "Kamma, Responsibility, and Results")
    },
    {
      ...partDetails,
      number: 15,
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
      previous: chapter(first, "Non-Harming and the First Precept")
    }
  ];
}
