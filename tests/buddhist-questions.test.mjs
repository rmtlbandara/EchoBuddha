import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import {
  buddhistQuestions,
  getBuddhistQuestionPath,
  getBuddhistQuestionReadTime
} from "../src/data/buddhistQuestions.ts";
import { formatPublicationDate } from "../src/utils/publicationMetadata.ts";
import { MONETIZATION_ROUTE_REGISTRY } from "../src/data/monetization-route-registry.mjs";

const root = process.cwd();
const read = (file) => fs.readFileSync(path.join(root, file), "utf8");
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const questionRoutes = buddhistQuestions.map(getBuddhistQuestionPath);
const releaseDates = ["2026-09-02", "2026-09-02", "2026-09-14", "2026-09-14", "2026-09-20", "2026-09-24", "2026-09-28", "2026-11-01", "2026-11-01", "2026-11-18", "2026-11-18", "2026-11-18"];
const modifiedDates = [...releaseDates];
modifiedDates[1] = "2026-11-11";
modifiedDates[5] = "2026-12-10";

test("controlled Buddhist question collection contains exactly twelve complete, unique records", () => {
  assert.equal(buddhistQuestions.length, 12);
  assert.deepEqual(buddhistQuestions.map((question) => question.number), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]);
  assert.equal(new Set(buddhistQuestions.map((question) => question.slug)).size, 12);
  assert.equal(new Set(buddhistQuestions.map((question) => question.title)).size, 12);
  for (const [index, question] of buddhistQuestions.entries()) {
    assert.ok(question.description.trim());
    assert.ok(question.shortAnswer.length >= 2);
    assert.ok(question.sections.length >= 6);
    assert.ok(question.sources.length >= 2);
    assert.equal(question.publishedDate, releaseDates[index]);
    assert.equal(question.modifiedDate, modifiedDates[index]);
    assert.ok(!Number.isNaN(Date.parse(`${question.publishedDate}T00:00:00Z`)));
    assert.ok(!Number.isNaN(Date.parse(`${question.modifiedDate}T00:00:00Z`)));
    assert.ok(question.modifiedDate >= question.publishedDate);
    assert.match(getBuddhistQuestionReadTime(question), /^\d+ min read$/);
    assert.doesNotMatch(JSON.stringify(question), /placeholder|coming soon|lorem ipsum/i);
  }
  assert.equal(
    buddhistQuestions[2].sources.filter((source) => source.sourceType === "Theravāda canonical hagiography").length,
    2,
    "Q3 Apadāna sources must not be presented as early discourses"
  );
  assert.deepEqual(
    buddhistQuestions[4].sources.map((source) => source.sourceType),
    ["Theravāda narrative/commentary", "Cultural heritage / history", "Museum / art history"],
    "Q5 must preserve the traditional, heritage, and art-history source layers"
  );
  assert.deepEqual(
    buddhistQuestions[5].sources.map((source) => source.sourceType),
    ["Early Buddhist discourse", "Theravāda commentary", "Museum / art history", "Museum / art history"],
    "Q6 must preserve the early-discourse, commentary, and art-history source layers"
  );
  assert.equal(buddhistQuestions[5].title, "Can Buddha Images Represent the Buddha If the Tathāgata Is Called Appaṭimo?");
  assert.equal(buddhistQuestions[5].seoTitle, "What Does Appaṭimo Mean for Buddha Images? | Echo Buddha");
  assert.equal(
    buddhistQuestions[5].description,
    "Does appaṭimo mean Buddha images are invalid? Explore AN 1.174, Theravāda commentary, the limits of exact likeness, and how Buddha images function as representations."
  );
  assert.doesNotMatch(JSON.stringify(buddhistQuestions[5]), /brahmin.*measur|measure.*brahmin/i);
  assert.deepEqual(
    buddhistQuestions[6].sources.map((source) => source.sourceType),
    ["Museum / art history", "Museum / art history", "Historical Buddhist travel record", "Theravāda commentary", "Theravāda commentary", "Academic / historical scholarship"],
    "Q7 must keep archaeology, later tradition, commentary, and chronology visibly separate"
  );
  assert.equal(buddhistQuestions[6].title, "When Did Buddha Statues First Appear? Were Any Made During the Buddha’s Lifetime?");
  assert.equal(buddhistQuestions[6].seoTitle, "When Did Buddha Statues First Appear? | Echo Buddha");
  assert.equal(
    buddhistQuestions[6].description,
    "When did Buddha statues first appear, and were any made during the Buddha’s lifetime? Compare archaeology, Chinese pilgrimage traditions, and Theravāda commentaries."
  );
  assert.match(JSON.stringify(buddhistQuestions[6]), /Traditional Buddhist answer/);
  assert.match(JSON.stringify(buddhistQuestions[6]), /Modern historical answer/);
  assert.doesNotMatch(JSON.stringify(buddhistQuestions[6]), /Dhātuvibhaṅga|Manorathapūraṇī/);
  assert.deepEqual(
    buddhistQuestions[7].sources.map((source) => source.sourceType),
    ["Theravāda canonical scholastic text", "Theravāda canonical scholastic text", "Theravāda commentary", "Theravāda commentary", "Museum / art history"],
    "Q8 must keep canonical scholastic, commentary, and art-history evidence visibly separate"
  );
  assert.equal(buddhistQuestions[7].title, "Did Buddhist Teachers Always Agree About Venerating Buddha Images?");
  assert.equal(buddhistQuestions[7].seoTitle, "Did Buddhists Always Agree on Image Veneration? | Echo Buddha");
  assert.equal(
    buddhistQuestions[7].description,
    "Did Buddhist teachers always agree about Buddha-image veneration? Explore the Kathāvatthu, historical silence, later Theravāda sources, and what the evidence can actually show."
  );
  assert.match(JSON.stringify(buddhistQuestions[7]), /No explicit controversy about Buddha-image veneration was located/);
  assert.doesNotMatch(JSON.stringify(buddhistQuestions[7]), /The Kathāvatthu proves (?:that )?(?:nobody disagreed|universal agreement)/i);
  assert.deepEqual(
    buddhistQuestions[8].sources.map((source) => source.sourceType),
    ["Early Buddhist discourse", "Early Buddhist discourse", "Sri Lankan Buddhist practice", "Theravāda narrative/commentary"],
    "Q9 must keep early-discourse, Sri Lankan practice, and later narrative evidence visibly separate"
  );
  assert.equal(buddhistQuestions[8].title, "Which Brings More Merit: Relics, a Bodhi Tree, or a Buddha Image?");
  assert.equal(buddhistQuestions[8].seoTitle, "Which Cetiya Gives More Merit? | Echo Buddha");
  assert.equal(
    buddhistQuestions[8].description,
    "Which brings more merit: venerating relics, a Bodhi tree, or a Buddha image? Explore Theravāda cetiya traditions, ritual precedence, intention, and kamma."
  );
  assert.match(JSON.stringify(buddhistQuestions[8]), /ceremonial precedence|ritual precedence/i);
  assert.match(JSON.stringify(buddhistQuestions[8]), /Neither AN 6\.37 nor AN 6\.63 is a three-cetiya ranking chart/);
  assert.doesNotMatch(JSON.stringify(buddhistQuestions[8]), /relics?\s*=\s*(?:most|highest)|Bodhi tree\s*=\s*(?:medium|second)|images?\s*=\s*(?:least|lowest)|all three always produce exactly the same merit/i);
  assert.deepEqual(
    buddhistQuestions[9].sources.map((source) => source.sourceType),
    ["Early Buddhist discourse", "Theravāda chronicle", "Theravāda chronicle", "Academic / historical scholarship"],
    "Q10 must keep early discourse, later sacred chronicle, and academic evidence visibly separate"
  );
  assert.equal(buddhistQuestions[9].title, "Do Buddha Relics Perform Miracles—and Can Miracles Prove They Are Genuine?");
  assert.equal(buddhistQuestions[9].seoTitle, "Can Miracles Identify Genuine Buddha Relics? | Echo Buddha");
  const q10Body = [buddhistQuestions[9].takeaway, ...buddhistQuestions[9].shortAnswer, ...buddhistQuestions[9].sections.flatMap((section) => section.paragraphs)].join(" ");
  assert.match(q10Body, /sacred narrative|sacred chronicle/i);
  assert.match(q10Body, /provenance|chain of transmission/i);
  assert.match(q10Body, /does not say that genuine relics must perform miracles|do not give a reliable universal formula/i);
  assert.doesNotMatch(q10Body, /(?:^|[.!?]\s+)(?:A )?genuine relics? (?:must|will) perform miracles|(?:^|[.!?]\s+)miracles? prove(?:s)? (?:a )?relic authenticity|(?:^|[.!?]\s+)relics? are conscious agents|(?:^|[.!?]\s+)all relic miracles? are caused by devas|dhātu means an insentient personless object/i);
  assert.deepEqual(
    buddhistQuestions[10].sources.map((source) => source.sourceType),
    ["Early Buddhist discourse", "Early Buddhist discourse", "Theravāda canonical devotional verse", "Early Buddhist discourse"],
    "Q11 must classify Vv 47 as canonical devotional verse and keep the discourse layers distinct"
  );
  assert.equal(buddhistQuestions[10].title, "Do Offerings to the Buddha After Parinibbāna Still Create Merit?");
  assert.equal(buddhistQuestions[10].seoTitle, "Do Offerings After Parinibbāna Create Merit? | Echo Buddha");
  assert.match(JSON.stringify(buddhistQuestions[10]), /maternal aunt.*foster mother/is);
  assert.match(JSON.stringify(buddhistQuestions[10]), /physical non-use|physical use/i);
  assert.doesNotMatch(JSON.stringify(buddhistQuestions[10]), /Mahāpajāpatī (?:was|is) (?:the )?Buddha[’']s (?:birth|own) mother|recipient never matters|physical use is required for merit|every offering always (?:generates|produces|yields) exactly equal merit|Buddha physically (?:consumes|uses) offerings|solely (?:so|to) .*additional merit/i);
  assert.deepEqual(
    buddhistQuestions[11].sources.map((source) => source.sourceType),
    ["Early Buddhist discourse", "Early Buddhist discourse", "Theravāda scholastic/commentarial treatise"],
    "Q12 must keep early-discourse giving evidence separate from the later scholastic model"
  );
  assert.equal(buddhistQuestions[11].title, "If Intention Is Kamma, Is Intending Alone Enough—or Must We Act?");
  assert.equal(buddhistQuestions[11].seoTitle, "Is Intention Alone Enough for Kamma? | Echo Buddha");
  assert.match(JSON.stringify(buddhistQuestions[11]), /body, speech, (?:or|and) mind/i);
  assert.match(JSON.stringify(buddhistQuestions[11]), /not identical with the completed donation|not automatically the same as giving/i);
  assert.match(JSON.stringify(buddhistQuestions[11]), /later Theravāda scholastic/i);
  assert.doesNotMatch(JSON.stringify(buddhistQuestions[11]), /thinking about giving is always exactly the same as giving|all kamma requires bodily movement|all giving requires money|cetanā\s*=\s*viriya|cetanā is literal physical energy|scientifically verified account of (?:muscle|muscular) physiology|good intention erases harm/i);
  const learnSource = read("src/data/learn.ts");
  const existingFaqSource = learnSource.split("export const questionsAboutBuddhism = [")[1].split("export const resourceGroups")[0];
  assert.equal((existingFaqSource.match(/\n\s{4}question:/g) ?? []).length, 10, "the existing compact FAQ set must remain intact");
});

test("only the twelve explicitly approved public question detail routes are generated", () => {
  const detailRoot = path.join(root, "dist/learn/questions-about-buddhism");
  const generated = fs.readdirSync(detailRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => `/learn/questions-about-buddhism/${entry.name}/`)
    .sort();
  assert.deepEqual(generated, [...questionRoutes].sort());
  assert.deepEqual(questionRoutes, [
    "/learn/questions-about-buddhism/did-buddha-order-buddha-images/",
    "/learn/questions-about-buddhism/respecting-buddha-after-parinibbana/",
    "/learn/questions-about-buddhism/is-buddha-image-only-uddesika-cetiya/",
    "/learn/questions-about-buddhism/why-no-buddha-statue-at-jetavana/",
    "/learn/questions-about-buddhism/why-bodhi-tree-planted-at-jetavana/",
    "/learn/questions-about-buddhism/appatimo-and-buddha-images/",
    "/learn/questions-about-buddhism/when-did-buddha-statues-first-appear/",
    "/learn/questions-about-buddhism/did-buddhists-agree-on-image-veneration/",
    "/learn/questions-about-buddhism/which-cetiya-gives-more-merit/",
    "/learn/questions-about-buddhism/can-miracles-identify-buddha-relics/",
    "/learn/questions-about-buddhism/offerings-after-parinibbana-merit/",
    "/learn/questions-about-buddhism/is-intention-alone-enough-for-kamma/"
  ]);
  assert.equal(generated.some((route) => /(?:question|q)-?13|(?:question|q)-(?:1[3-9]|[2-9]\d)|(?:question|q)-?[2-9]\d+/i.test(route)), false);
  assert.equal(generated.some((route) => /(?:100-questions|question-10|question-11|question-12|relic-miracle-test|best-cetiya|highest-merit-cetiya)/i.test(route)), false);
});

test("question navigation is the exact bounded Q1-to-Q12 chain", () => {
  const navigation = buddhistQuestions.map((question) => ({
    previous: question.previous?.href ?? null,
    next: question.next?.href ?? null
  }));
  assert.deepEqual(navigation, [
    { previous: null, next: questionRoutes[1] },
    { previous: questionRoutes[0], next: questionRoutes[2] },
    { previous: questionRoutes[1], next: questionRoutes[3] },
    { previous: questionRoutes[2], next: questionRoutes[4] },
    { previous: questionRoutes[3], next: questionRoutes[5] },
    { previous: questionRoutes[4], next: questionRoutes[6] },
    { previous: questionRoutes[5], next: questionRoutes[7] },
    { previous: questionRoutes[6], next: questionRoutes[8] },
    { previous: questionRoutes[7], next: questionRoutes[9] },
    { previous: questionRoutes[8], next: questionRoutes[10] },
    { previous: questionRoutes[9], next: questionRoutes[11] },
    { previous: questionRoutes[10], next: null }
  ]);
});

test("all twelve question pages resolve with truthful dates, canonical Article metadata, and exact navigation", () => {
  for (const [index, route] of questionRoutes.entries()) {
    const html = read(`dist${route}index.html`);
    assert.match(html, new RegExp(`<link rel="canonical" href="https://echobuddha.com${escapeRegex(route)}"`));
    assert.doesNotMatch(html, /<meta name="robots" content="[^"]*noindex/i);
    assert.match(html, /"@type":"Article"/);
    assert.match(html, /"@type":"BreadcrumbList"/);
    assert.match(html, new RegExp(`"datePublished":"${releaseDates[index]}"`));
    assert.match(html, new RegExp(`"dateModified":"${modifiedDates[index]}"`));
    assert.match(html, /By <a href="\/authors\/echo-buddha-editorial\/" rel="author"[^>]*>Echo Buddha Editorial<\/a>/);
    assert.match(html, new RegExp(`<time datetime="${releaseDates[index]}"[^>]*>${formatPublicationDate(releaseDates[index])}</time>`));
    assert.match(html, new RegExp(escapeRegex(getBuddhistQuestionReadTime(buddhistQuestions[index]))));
    assert.doesNotMatch(html, /Prepared by/);
    if (modifiedDates[index] !== releaseDates[index]) {
      assert.ok(html.includes(`Updated <time datetime="${modifiedDates[index]}"`));
    }
    else assert.doesNotMatch(html, />Updated <time/);
    assert.doesNotMatch(html, /"@type":"FAQPage"/);
    assert.match(html, /rel="author"[^>]*>Echo Buddha Editorial/);
    assert.match(html, /Sources and Context/);
    assert.match(html, /Selected References/);
    assert.match(html, /target="_blank" rel="noopener noreferrer"/);
    if (index > 0) assert.match(html, new RegExp(escapeRegex(questionRoutes[index - 1])));
    if (index < questionRoutes.length - 1) assert.match(html, new RegExp(escapeRegex(questionRoutes[index + 1])));
    if (index === questionRoutes.length - 1) assert.doesNotMatch(html, /Next question/);
    assert.doesNotMatch(html, /pagead2\.googlesyndication|adsbygoogle|google_ad_client|class="[^"]*ad-slot/i);
  }
  const detailTemplate = read("src/pages/learn/questions-about-buddhism/[slug].astro");
  assert.doesNotMatch(detailTemplate, /publishedDate="2026-09-02"|modifiedDate="2026-09-02"|datePublished: "2026-09-02"|dateModified: "2026-09-02"/);
});

test("question takeaways and short answers render trusted inline emphasis instead of escaped HTML", () => {
  const q6Html = read("dist/learn/questions-about-buddhism/appatimo-and-buddha-images/index.html");
  assert.match(q6Html, /In AN 1\.174, <i>appaṭimo<\/i> appears with several terms/);
  assert.doesNotMatch(q6Html, /&lt;i&gt;appaṭimo&lt;\/i&gt;/);

  const q8Html = read("dist/learn/questions-about-buddhism/did-buddhists-agree-on-image-veneration/index.html");
  assert.match(q8Html, /<p[^>]*>The <i>Kathāvatthu<\/i> preserves more than two hundred disputed points/);
  assert.doesNotMatch(q8Html, /&lt;i&gt;Kathāvatthu&lt;\/i&gt;/);
});

test("hub, internal search, and sitemap discover all twelve question pages exactly once", () => {
  const hub = read("dist/learn/questions-about-buddhism/index.html");
  const sitemap = read("dist/sitemap.xml");
  const searchIndex = JSON.parse(read("dist/search-index.json"));
  for (const [index, route] of questionRoutes.entries()) {
    assert.match(hub, new RegExp(escapeRegex(route)));
    assert.equal((sitemap.match(new RegExp(`https://echobuddha.com${escapeRegex(route)}`, "g")) ?? []).length, 1);
    assert.match(sitemap, new RegExp(`<loc>https://echobuddha.com${escapeRegex(route)}</loc><lastmod>${modifiedDates[index]}</lastmod>`));
    assert.equal(searchIndex.filter((item) => item.url === route).length, 1);
  }
  assert.equal((hub.match(/<article class="surface question-card"/g) ?? []).length, 12);
  assert.equal(searchIndex.length, 361);
});

test("homepage uses one representative question as a compact gateway in the intended journey position", () => {
  const homepage = read("dist/index.html");
  const returnSection = homepage.indexOf("Pause With One Reflection");
  const deeperSection = homepage.indexOf('<section class="section deeper-questions"');
  const aboutSection = homepage.indexOf("Why Readers Can Trust the Care Behind the Work");

  assert.ok(returnSection >= 0 && deeperSection > returnSection && aboutSection > deeperSection);

  const deeperSectionHtml = homepage.slice(deeperSection, aboutSection);
  assert.equal((deeperSectionHtml.match(/<article class="question-highlight"/g) ?? []).length, 1);
  assert.match(deeperSectionHtml, /Source-aware study/);
  assert.match(deeperSectionHtml, /Questions About Buddhist Tradition/);
  assert.match(deeperSectionHtml, /Explore all Questions About Buddhism/);
  assert.match(deeperSectionHtml, /\/learn\/questions-about-buddhism\//);
  assert.match(deeperSectionHtml, new RegExp(escapeRegex(questionRoutes[1])));
  for (const [index, route] of questionRoutes.entries()) {
    if (index !== 1) assert.doesNotMatch(deeperSectionHtml, new RegExp(escapeRegex(route)));
  }

  const homepageSource = read("src/pages/index.astro");
  assert.match(homepageSource, /\.question-highlight h3 a \{[^}]*text-decoration: none;/s);
  assert.match(homepageSource, /<h3><a href=\{getBuddhistQuestionPath\(featuredQuestion\)\}>\{featuredQuestion\.title\}<\/a><\/h3>/);
});

test("all twelve question routes remain conservative Learn-detail monetization holds", () => {
  for (const route of questionRoutes) {
    assert.deepEqual(MONETIZATION_ROUTE_REGISTRY[route], {
      state: "HOLD_MANUAL_REVIEW",
      family: "LEARN_DETAIL",
      indexable: true,
      reason: "INDEXABLE_SUBSTANTIVE_ROUTE_NOT_EXPLICITLY_APPROVED"
    });
  }
  assert.equal(Object.keys(MONETIZATION_ROUTE_REGISTRY).length, 382);
});
