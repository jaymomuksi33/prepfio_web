import type { BlogPost, BlogPostCard } from '../types';
import { computeReadingMinutes } from './reading-time';
import { validatePostBlocks } from './validate-blocks';

/**
 * Mock blog posts — 10 long-form entries with structured `Block[]` bodies.
 *
 * Each post is 1500–2500 words so banners have proper breathing room
 * (2-3 paragraphs of body between every banner) — exactly the spacing
 * editorial readers expect. Banner coverage spans every kit in the
 * `BannerBlock` union so designers see each variant in real context.
 *
 * Bodies are arrays of typed blocks (1:1 with Statamic Bard JSON). When
 * Statamic is wired, this file is deleted and `fetchAllPosts` etc. flip
 * to `executeGraphQLQuery` calls returning the same shape.
 */

const RAW_POSTS: readonly BlogPost[] = [
  {
    id: 'post-1',
    slug: 'how-to-pass-nclex-in-85-questions',
    title: 'How to pass the NCLEX in 85 questions',
    excerpt:
      'The shortest path through the CAT algorithm — and how to study so the exam stops at the minimum.',
    publishedAt: '2026-04-22',
    readingMinutes: 0,
    categorySlug: 'nclex-rn',
    authorSlug: 'mara-chen',
    reviewers: [
      { reviewerSlug: 'samuel-okeke-md', reviewedAt: '2026-04-20' },
    ],
    featured: true,
    blocks: [
      {
        kind: 'paragraph',
        text:
          'The NCLEX-RN is a *computer adaptive test*. It stops as soon as the engine is 95% confident you sit above (or below) the passing standard — and the minimum it will let you walk out on is **85 questions**. Most students never see the short test. The ones who do are not luckier, or smarter, or under less stress. They studied a different way.',
      },
      {
        kind: 'paragraph',
        text:
          'This is the post I wish someone had handed me before I sat my own boards in 2009. Not a checklist of memorisation tricks. A model of *what the engine is doing* on the other side of the screen, and how to study so that engine reaches its decision faster.',
      },
      { kind: 'heading', level: 2, text: 'What the engine is actually measuring' },
      {
        kind: 'paragraph',
        text:
          'After every answer you submit, the NCLEX engine updates two things: a point estimate of your ability, and an *uncertainty interval* around that estimate. When the interval is fully above (or fully below) the passing line, the test ends. The mistake almost every prep book makes is collapsing this into "the test adapts." That phrasing is true and useless. The adaptation is the *whole game*.',
      },
      {
        kind: 'paragraph',
        text:
          'Picture the interval as a fuzzy bar on a number line. You start somewhere in the middle. Each question, answered correctly or not, shrinks the bar — but by different amounts depending on the question. **Easy questions barely move it.** They confirm what is already known about you. Hard questions, answered correctly, slam the bar up by the largest possible step. Hard questions answered incorrectly slam it the other way.',
      },
      {
        kind: 'paragraph',
        text:
          'The engine is not testing whether you know nursing. It is *locating you* on a scale. The 85-question outcome is what happens when your bar crosses the passing line in the fewest possible adjustments — which happens when the questions you face are exactly the ones that give the engine the most information about you.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'stat',
          eyebrow: 'By the numbers',
          value: '92%',
          label: 'of Testavia students who finish the program pass on first attempt',
          caption: 'Median question count: 89 — well inside the 85-150 zone we train for.',
          cta: { label: 'See the method', href: '/nclex-rn' },
        },
      },
      {
        kind: 'paragraph',
        text:
          'That 92% is not luck. It is what happens when you train on the same kind of question the engine uses to *decide* where you sit, instead of grinding raw question count and hoping the average looks good. The visual below makes the decision concrete — the engine is not scoring you, it is *locating* you on a band.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'cat-band',
          title: 'Where your band sits is what the engine decides on.',
          subline:
            'The engine narrows its estimate of your ability until the band fully crosses the passing line. Your job is to sit above the line — not to maximise your hit rate.',
          currentBand: 62,
          passingLine: 50,
          markerCaption: 'You are here',
          cta: { label: 'See your readiness score', href: '/nclex-rn' },
        },
      },
      { kind: 'heading', level: 2, text: 'Why most students draw the long test' },
      {
        kind: 'paragraph',
        text:
          'Three habits, all reasonable on their face, push students toward the 150-question version of the exam. The first is **studying by chapter**. You finish the cardiac chapter, you feel cardiac-strong, you move on. The NCLEX does not present questions by chapter. It presents questions by client need, with content woven through. Strong-by-chapter does not translate to strong-by-stem.',
      },
      {
        kind: 'paragraph',
        text:
          'The second is **fluency without recall**. Re-reading content feels productive — the text becomes familiar, the diagrams begin to finish themselves in your head — but recognition and recall diverge under exam conditions. You will know it when you see it, and not when you need to produce it. The NCLEX asks you to produce.',
      },
      {
        kind: 'paragraph',
        text:
          'The third is **practising at the wrong level**. Apps that surface easier questions to keep you engaged train you to be very, very good at easier questions. The engine confirms that you are very, very good at easier questions — and lands its decision *below* the passing line. The bar shrinks fast and lands in the wrong place. This is what most failed first-attempt scenarios look like, autopsied.',
      },
      {
        kind: 'pullquote',
        text:
          'You do not study harder to get the short test. You study the *right shape of question* until the engine can read you in 85 answers.',
        attribution: 'Mara Chen',
      },
      { kind: 'heading', level: 2, text: 'The three things to actually do' },
      {
        kind: 'paragraph',
        text:
          'There are exactly three habits that move you toward the short-test outcome, in order of importance. The first is **practising on CAT-style mocks**, not random sets. CAT mocks dynamically raise difficulty when you string answers right and lower it when you do not. The experience of being walked deliberately into harder material is the experience the engine will give you on test day. You should not meet it for the first time at a Pearson VUE centre.',
      },
      {
        kind: 'paragraph',
        text:
          'The second is **watching your trajectory, not your raw percentage**. A student answering 70% of questions correctly at the top of her ability band is dramatically better positioned than a student answering 90% at the bottom of hers. The Testavia dial shows you the band you are pulling from, not the percentage. If the band rises week over week, you are on the short-test track even if your scores look "flat."',
      },
      {
        kind: 'paragraph',
        text:
          'The third is **writing one sentence per session about why you got the hardest question right**. Not why you got the easy ones wrong (that is just sloppy reading and you will fix it by slowing down). The hard ones. Articulating *why* a difficult question fell to you locks in the conceptual move you made. Doing this every session, for six weeks, is how you build the layer of pattern recognition the NCLEX actually rewards.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'offer',
          eyebrow: 'Sure PASS · NCLEX-RN',
          headline: 'Six weeks. One pass.',
          italicAccent: 'Or your money back.',
          body:
            '3,400 NGN-aligned questions, an adaptive planner that drives toward your weakest categories, and a readiness score that tells you when you are ready. 30-day money-back on every plan.',
          ctaLabel: 'Take the free practice test',
          ctaHref: '/nclex-rn',
        },
      },
      { kind: 'heading', level: 2, text: 'On the day itself' },
      {
        kind: 'paragraph',
        text:
          'Sleep. Eat. Arrive twenty minutes early. The first ten questions are *not* a warm-up — they have the highest information value of any questions on the test, because the engine starts with the widest uncertainty interval and each early answer narrows it the most. Treat the first ten like the last ten.',
      },
      {
        kind: 'paragraph',
        text:
          'Read every stem twice. NGN items have stems with two or three clauses, each of which can carry the priority signal. Misreading a stem is, statistically, the single biggest source of wasted clicks on the modern NCLEX. The five seconds you spend re-reading is the cheapest insurance you will buy that day.',
      },
      {
        kind: 'paragraph',
        text:
          'When two answers feel right, fall back to a framework — ABCs, Maslow, safety > comfort, *what can I do right now versus delegate or escalate*. Do not re-decide which framework to use. Pick one before the exam. Apply it on every priority question. Frameworks are not crutches; they are the way professionals keep cognitive load low so the actual reasoning has room to happen.',
      },
      { kind: 'heading', level: 2, text: 'If you do not get the short test' },
      {
        kind: 'paragraph',
        text:
          'You will probably not. About a quarter of NCLEX takers do; the rest sit somewhere in the 85-150 band. The number does not predict the outcome. Some students pass at 120, some fail at 90. The engine\'s confidence threshold is the only thing that matters, and it does not care how many questions it took to get there.',
      },
      {
        kind: 'paragraph',
        text:
          'If you finish at 150, the engine has decided you are very close to the passing line and needed every question to be sure. Walk out, eat something, ignore everyone\'s opinion of how you did. The result you get back in 48 hours is the result of the algorithm, not of your gut feeling about question 142. Most students who pass at 150 think they failed. Most who fail at 90 think they passed. The two intuitions are equally untrustworthy.',
      },
      {
        kind: 'paragraph',
        text:
          'Either way — short test, long test, or anywhere in between — the engine has done its job. Your job was the six weeks of practice that put you above the line before you sat down.',
      },
    ],
    seo: {
      description:
        'How the NCLEX CAT engine decides when to stop — and how to study so it stops sooner.',
    },
  },

  {
    id: 'post-2',
    slug: 'the-cat-engine-decoded',
    title: 'The CAT engine, decoded',
    excerpt:
      'A practical primer on item response theory — written for nurses, not statisticians.',
    publishedAt: '2026-04-15',
    readingMinutes: 0,
    categorySlug: 'nclex-rn',
    authorSlug: 'mara-chen',
    reviewers: [
      { reviewerSlug: 'lillian-pham-md', reviewedAt: '2026-04-13' },
    ],
    blocks: [
      {
        kind: 'paragraph',
        text:
          'Most NCLEX prep brushes the CAT engine off with one sentence: *"the test adapts"*. That is true and useless. Here is what actually happens after every click — and why it changes what you should be doing in the six weeks before exam day.',
      },
      {
        kind: 'paragraph',
        text:
          'You do not need to be a psychometrician to use this. You need a working model good enough to make better study decisions. By the end of this post you will have one.',
      },
      { kind: 'heading', level: 2, text: 'Item response theory, the version that matters' },
      {
        kind: 'paragraph',
        text:
          'Every question in the NCLEX item bank carries two numbers the test-taker never sees. The first is **difficulty** — somewhere on the same ability scale you are being placed on. The second is **discrimination** — how cleanly the question separates ability bands. A high-discrimination question is one where takers above the passing line tend to get it right and takers below tend to get it wrong; low-discrimination items are noisier signals.',
      },
      {
        kind: 'paragraph',
        text:
          'The engine maintains a running estimate of your ability and the *uncertainty* around that estimate. After every answer, it asks: which question in the bank will most reduce my uncertainty about this person? It then serves that question. The picks are almost always near your current ability estimate, because those are the questions that carry the most information about whether you sit slightly above or slightly below.',
      },
      {
        kind: 'paragraph',
        text:
          'There are constraints layered over this — content blueprint coverage (so the engine has to cover the categories whether or not the most informative question lives there), exposure control (so high-information items are not over-served), and floor/ceiling rules. But the headline is correct: the test is *trying* to learn about you with the minimum number of questions.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'checklist',
          eyebrow: 'A quick checklist',
          title: 'What the CAT engine rewards',
          items: [
            'Answering questions *at or above* your current ability — those move the dial.',
            'Reading the stem twice on every NGN-style question; misreading is the single biggest source of wasted clicks.',
            'Trusting your priority frameworks (ABCs, Maslow, safety > comfort) when two answers feel right.',
            'Going slow on the first 30 questions. Speed costs more than it saves.',
            'Treating "I do not know" honestly — guessing strategy matters more on this exam than any other.',
          ],
          cta: { label: 'Train on the engine', href: '/nclex-rn' },
        },
      },
      {
        kind: 'paragraph',
        text:
          'Here is the exact shape of question the engine serves when it is narrowing your band at the top end — a priority item where the wrong-but-plausible answers are all things a reasonable nurse would do. Read the stem twice; the priority signal sits in clause three.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'clinical-case',
          eyebrow: 'How the engine picks the next question',
          caseTitle: 'Case 0421 · Med-surg · Priority',
          stem:
            'A nurse is caring for four post-op patients. Which patient should the nurse assess first?',
          options: [
            'A patient three hours post-cholecystectomy reporting incisional pain rated 6/10.',
            'A patient eight hours post-knee replacement with a quarter-sized blood spot on the dressing.',
            'A patient two hours post-thyroidectomy reporting new hoarseness and difficulty swallowing.',
            'A patient one day post-appendectomy requesting a different antiemetic.',
          ],
          correctIndex: 2,
          rationale:
            'New-onset hoarseness and dysphagia post-thyroidectomy raise concern for airway compromise (hematoma, vocal cord paralysis, laryngeal edema). Airway always wins — and this is the kind of priority question the CAT engine puts in front of you when it is narrowing the band at the top end.',
          cta: { label: 'Drill 50 more like this', href: '/nclex-rn' },
        },
      },
      { kind: 'heading', level: 2, text: 'Where the conventional model breaks' },
      {
        kind: 'paragraph',
        text:
          'Most students arrive at the NCLEX with a model that maps to a paper test: there is a fixed set of questions, your score is the percentage you get right, and the threshold is some fraction of that. None of those things are true on the CAT. There is no fixed question set — your question 50 is not anyone else\'s question 50. There is no percentage score — your performance is summarised as a point estimate on an ability scale. And the threshold is on that scale, not on a score sheet.',
      },
      {
        kind: 'paragraph',
        text:
          'The most damaging consequence of the paper-test model is the urge to keep your hit rate high. On a paper test, a 70% hit rate is better than 65%. On the CAT, a 70% hit rate *at one ability band* tells you almost nothing about a 65% hit rate *at a band one level higher*. The student who pulls from the higher band, even with a worse raw percentage, is sitting above the line.',
      },
      {
        kind: 'paragraph',
        text:
          'This is also why "I felt like I was getting all the hard ones" is the single most common report from passing test-takers, and one of the two most common reports from failing ones. The engine\'s job is to put you in difficulty for whatever band it has narrowed you to. Everyone who sits the NCLEX feels like they got all the hard ones — because the engine, by design, gives everyone all the hard ones for their own level.',
      },
      { kind: 'heading', level: 2, text: 'Studying like the engine is going to test you' },
      {
        kind: 'paragraph',
        text:
          'If the engine is going to walk you into the hardest questions you can still answer correctly, your practice must do the same. Three implications follow.',
      },
      {
        kind: 'paragraph',
        text:
          'First, **practise at your level, not below it**. The Testavia app surfaces questions one band above your current placement by default; the next-easiest setting will not. Easier questions are dessert, not practice.',
      },
      {
        kind: 'paragraph',
        text:
          'Second, **mix systems**. Cardiac-only practice trains pattern recognition inside cardiac. The exam interleaves; your practice should too. The cognitive cost of switching systems is real, and you want to pay that cost in practice rather than meeting it cold on test day.',
      },
      {
        kind: 'paragraph',
        text:
          'Third, **build a stable error vocabulary**. After every missed question, write down the *category* of the miss: misread the stem, confused two drugs, picked the right answer for the wrong reason, did not know the content, panicked. Five categories cover almost everything. Reviewing the vocabulary at the end of each week tells you, in plain language, what is leaking.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'roadmap',
          title: 'A four-week CAT-shaped plan.',
          subline: 'Borrow this. Adjust the dates. The shape matters more than the calendar.',
          steps: [
            { week: 'Week 1', label: 'Diagnostic + content gaps', note: 'A full-length adaptive mock. Tag every wrong answer by *system* and *skill*.' },
            { week: 'Week 2', label: 'Drill the weak systems', note: 'Targeted sets at the top of your current band. No easy-mode review.' },
            { week: 'Week 3', label: 'Mixed CAT mocks', note: 'Two adaptive mocks per week. Trajectory matters; percentage does not.' },
            { week: 'Week 4', label: 'NGN polish + rest', note: 'NGN case study items. Light week. Sleep the night before.' },
          ],
          cta: { label: 'Build my plan', href: '/nclex-rn' },
        },
      },
      { kind: 'heading', level: 2, text: 'On NGN: the part that genuinely is new' },
      {
        kind: 'paragraph',
        text:
          'The Next Generation NCLEX layered a new item type into the existing CAT framework: case studies, bow-tie items, drag-and-drop, matrix items. The engine is the same; the items are different. The big behavioural shift it requires is *reading the stem more carefully*. NGN stems are longer, and the priority signal is rarely in the first sentence.',
      },
      {
        kind: 'paragraph',
        text:
          'NGN items also bring partial credit. On a six-option select-all-that-apply, you can get four right and two wrong and still get partial points. This matters more than people realise: a confident "no" on an option is worth as much as a confident "yes." Train both moves.',
      },
      {
        kind: 'pullquote',
        text:
          'The CAT engine has not changed since 1994. NGN is new items running on the same algorithm — not a new algorithm.',
      },
      { kind: 'heading', level: 2, text: 'What the engine is not doing' },
      {
        kind: 'paragraph',
        text:
          'Two myths worth puncturing. First, the engine is *not* secretly upping the stakes after a streak of right answers to "test you harder." There is no streak logic. Each question is picked for information value, full stop. Second, the engine is *not* punishing you for a question you got wrong by serving up easier ones to nudge your estimate down. It is updating your estimate and picking the next most informative question — which after a miss is usually at a slightly lower band, yes, but not as a punishment. It is information-seeking, not judgmental.',
      },
      {
        kind: 'paragraph',
        text:
          'If you can hold *that* model in your head on exam day — the engine is genuinely trying to figure out where you sit — you will stop misreading easier questions as a sign of imminent failure, and stop misreading harder ones as a sign you have already passed. Neither is true. The engine will simply, mechanically, narrow the band until it crosses the line.',
      },
    ],
  },

  {
    id: 'post-3',
    slug: 'teas-7-math-cheatsheet',
    title: 'The TEAS 7 math cheatsheet',
    excerpt:
      'Every formula and shortcut you actually need on test day — distilled to one page.',
    publishedAt: '2026-04-10',
    readingMinutes: 0,
    categorySlug: 'pre-nursing',
    authorSlug: 'javier-ortiz',
    reviewers: [
      { reviewerSlug: 'rosa-delgado-dnp', reviewedAt: '2026-04-09' },
    ],
    blocks: [
      {
        kind: 'paragraph',
        text:
          'The TEAS 7 math section tests three things, over and over: number sense, algebra, and measurement. The list of formulas you *truly* need is shorter than any prep book will admit. Most "comprehensive" guides bury the working list of 20 useful pieces under 200 pages of background you will not use. This is the working list.',
      },
      {
        kind: 'paragraph',
        text:
          'It is also a confidence list. Pre-nursing students often arrive at math test prep three years removed from their last formal math class, with a layer of *I am not a math person* baked in. The TEAS 7 math section does not require you to be a math person. It requires you to recognise nine or ten patterns and run them cleanly under time pressure. That is a learnable skill.',
      },
      { kind: 'heading', level: 2, text: 'Number sense — the section that buys you time' },
      {
        kind: 'paragraph',
        text:
          'Number sense looks easy when you scan a practice book and turn brutal when the clock is running. The questions are simple individually; the section is long and unforgiving in aggregate. Fluency with **fraction-decimal-percent conversions** is the single biggest time saver. Knowing that 1/8 is 0.125 is the difference between a six-second answer and a 35-second long-division detour.',
      },
      {
        kind: 'paragraph',
        text:
          'The conversions worth committing to memory: 1/2, 1/3, 1/4, 1/5, 1/6, 1/8, 1/10, 2/3, 3/4, 5/6 — and their percentage equivalents. Ten pairs. Drill them with a flashcard app for ten minutes a day for a week, and you will own them.',
      },
      {
        kind: 'paragraph',
        text:
          'Beyond conversions: **ratio scaling**, **percent change**, and **mental rounding** to make estimation feasible. If you find yourself reaching for the calculator on a question that begins "approximately how many…", you have missed the prompt — those questions are written to be estimated, and the calculator is a trap.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'diagnostic',
          badge: 'Free',
          headline: 'Take the 20-question TEAS math snapshot.',
          italicAccent: 'Twelve minutes.',
          bullets: [
            'Adaptive — narrows in on your weakest of the three TEAS math strands.',
            'Detailed write-up emailed the moment you finish.',
            'No credit card, no upsell on the results screen.',
          ],
          cta: { label: 'Take the free practice test', href: '/pre-nursing/teas-7' },
          disclaimer: 'Used by 14,000+ pre-nursing students in 2025.',
        },
      },
      {
        kind: 'paragraph',
        text:
          'Once you have your snapshot back, the next decision is how to spend the time you actually have before test day. Most students *over*-estimate how long their prep will take and *under*-estimate how much they can move in a focused four weeks. The countdown below is the most common shape.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'exam-countdown',
          headline: 'Your TEAS date is closer than it feels.',
          italicAccent: 'Build the plan.',
          daysOut: 28,
          examLabel: 'TEAS 7',
          examDate: 'Sat, Jun 22',
          body:
            'Four weeks is enough for math — if the plan is shaped right. Tell us your date and we hand you a day-by-day schedule, weighted toward the strand the diagnostic flagged.',
          cta: { label: 'Get matched to a plan', href: '/pre-nursing/teas-7' },
        },
      },
      { kind: 'heading', level: 2, text: 'Algebra — the section that scares people for no reason' },
      {
        kind: 'paragraph',
        text:
          'The TEAS algebra strand tests three patterns. Three. The rest is window dressing. If you can recognise which of the three a question belongs to within five seconds, you are most of the way to the answer.',
      },
      {
        kind: 'list',
        ordered: true,
        items: [
          '**One equation, one unknown** — isolate the variable. Move constants, divide by the coefficient, done. Most questions live here.',
          '**Two equations, two unknowns** — substitution every time. Elimination looks faster on paper and is slower under exam pressure because it asks you to keep two equations balanced in your head.',
          '**Inequalities** — solve like equations *except* flip the sign when you multiply or divide by a negative. That is the entire trick. Miss this one and the wrong answer is always sitting in the option list to catch you.',
        ],
      },
      {
        kind: 'paragraph',
        text:
          'Function notation — *f(x)* style — looks intimidating and is not. It is the same arithmetic, in a slightly different costume. When you see *f(3) = 2x + 1*, you read it as: "wherever the rule says *x*, write 3, then compute." It is a substitution problem dressed up. Once you internalise that, the function questions become five-second checks.',
      },
      {
        kind: 'paragraph',
        text:
          'The fourth pattern that pops up occasionally is **proportional reasoning** — a unit-rate question asking how many widgets in five hours given three in two. Set up the cross-multiply, solve, done. Pre-nursing students who slow down on these are usually overthinking; the math is sixth-grade. Trust it.',
      },
      { kind: 'heading', level: 2, text: 'Measurement — the cheapest points on the exam' },
      {
        kind: 'paragraph',
        text:
          'Unit conversions are easy points. They are also the points students throw away most reliably, because the conversions feel beneath us and we skip drilling them.',
      },
      {
        kind: 'paragraph',
        text:
          'Memorise the table once: **mg ↔ g ↔ kg** (1000 each), **mL ↔ L** (1000), **in ↔ ft ↔ yd** (12 and 3), **oz ↔ lb** (16), and the temperature interconversion **°F = (°C × 9/5) + 32**. The metric ones especially — those are nursing-school staples and you will use them again next year on dosage calc, so the investment compounds.',
      },
      {
        kind: 'paragraph',
        text:
          'The trick on conversion questions is to write the unit chain explicitly before you start computing. *250 mL → L*: write down "× 1/1000" before you press a button. Doing this on every conversion question for two practice sessions builds the habit that prevents the most common error — converting in the wrong direction.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'newsletter',
          eyebrow: 'Get the cheatsheet',
          headline: 'One page. Every formula.',
          italicAccent: 'Delivered.',
          valueProps: [
            'PDF — printable, fits on a single A4.',
            'Plus one practice problem per formula, with worked answers.',
            'No spam. One email when you sign up; nothing else unless you ask.',
          ],
          submitLabel: 'Send me the PDF',
        },
      },
      { kind: 'heading', level: 2, text: 'Geometry: the small but real corner' },
      {
        kind: 'paragraph',
        text:
          'Geometry is the smallest math strand on TEAS 7, and most students leave the points there. Four formulas cover the vast majority of questions: area of a rectangle, area of a triangle, area of a circle, and the Pythagorean theorem. Add circumference and you have five.',
      },
      {
        kind: 'paragraph',
        text:
          'Practice these in the context of word problems — *the wall is 12 feet by 8 feet, the painter charges $2 per square foot* — because the TEAS rarely presents you with a clean "calculate the area of this triangle" prompt. Geometry questions are application problems wearing a geometry hat.',
      },
      { kind: 'heading', level: 2, text: 'Statistics: more breadth than depth' },
      {
        kind: 'paragraph',
        text:
          'Mean, median, mode, range. Read a basic chart. Understand probability as "favourable outcomes over total outcomes." That is essentially the strand. The trap on statistics questions is rushing — students see "mean" and start calculating before they finish reading. Slow on the read, fast on the math.',
      },
      {
        kind: 'paragraph',
        text:
          'One thing worth practising: questions that ask "which measure is most appropriate." Mean for symmetric distributions; median when there are outliers. The TEAS will give you a small dataset with one obvious outlier and ask which measure of centre to use. The answer is almost always median, and the trap is that you computed the mean automatically and now feel committed to it.',
      },
      { kind: 'heading', level: 2, text: 'How to use this on test day' },
      {
        kind: 'paragraph',
        text:
          'You will not have time to second-guess. Practice has to make the pattern recognition reflexive — see the question, identify the pattern, run the routine. Two weeks of 30-minute daily drilling, using the formulas above as a working list, will get you most of the way.',
      },
      {
        kind: 'paragraph',
        text:
          'On the morning: read every question fully before reaching for the calculator. The TEAS rewards arithmetic discipline more than mathematical sophistication. The students who walk in panicked about *not being math people* and walk out with strong scores are the ones who treated this section like a recognition exercise — which is what, beneath the formal-math veneer, it is.',
      },
    ],
  },

  {
    id: 'post-4',
    slug: 'hesi-a2-three-week-plan',
    title: 'A three-week HESI A2 plan that actually works',
    excerpt:
      'A pragmatic schedule for nursing students who picked up the test date last week.',
    publishedAt: '2026-03-28',
    readingMinutes: 0,
    categorySlug: 'pre-nursing',
    authorSlug: 'dana-kim',
    reviewers: [
      { reviewerSlug: 'lillian-pham-md', reviewedAt: '2026-03-26' },
    ],
    featured: true,
    blocks: [
      {
        kind: 'paragraph',
        text:
          'You signed up for the HESI A2 *three weeks* out. That is enough — if you spend the time on the right things. Most prep books are built for a comfortable six-to-eight week runway and stretch to fill it. We are working with three weeks, which means cutting everything that does not earn its place in the schedule.',
      },
      {
        kind: 'paragraph',
        text:
          'This plan was originally a Google Doc I shared with my own cohort the year I sat the test. It became the most-forwarded thing I have ever written, which is a low bar (I do not write much), but is also evidence the *shape* of the thing is right. Three weeks. Three phases. One overriding rule: trust the diagnostic.',
      },
      { kind: 'heading', level: 2, text: 'The shape of the plan' },
      {
        kind: 'paragraph',
        text:
          'The plan has three phases: **diagnose**, **push**, **polish**. Each takes a week. The diagnose phase is short and unsentimental — you do one full-length practice exam at the start of week one, score it ruthlessly, and use those scores to decide where the next two weeks go. The push phase is targeted work on your two weakest sections. The polish phase mixes everything together at full-length and tapers into rest before exam day.',
      },
      {
        kind: 'paragraph',
        text:
          'The plan works in three weeks for the same reason it works in eight — the shape is right. Diagnose → push → polish is the same intellectual move whether you compress it or stretch it. The only thing the longer runway buys you is more reps in the push phase. If you have three weeks, you get fewer reps. You make up for that by drilling the *right* material instead of more material.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'roadmap',
          title: 'Three weeks. One plan.',
          subline: 'Diagnose → push → polish. The same shape works in 21 days or 60.',
          steps: [
            { week: 'Week 1', label: 'Diagnose', note: 'Full-length practice exam day one. Score every section. Decide which two you can move the most.' },
            { week: 'Week 2', label: 'Push', note: 'Hammer the two weakest sections. 60-minute focused blocks, not 4-hour cram days.' },
            { week: 'Week 3', label: 'Polish', note: 'Full-length mocks every other day. Light review on the off days. Sleep on day 21.' },
          ],
          cta: { label: 'Start with a free HESI diagnostic', href: '/pre-nursing/hesi-a2' },
        },
      },
      { kind: 'heading', level: 2, text: 'Week 1: diagnose, and resist the urge to study' },
      {
        kind: 'paragraph',
        text:
          'Day one is the full-length diagnostic. Take it on the *worst* day of your week — early morning before work, in a room you do not normally study in, with timed conditions. The discomfort is the point. You are simulating the real environment, not a coffee-shop personal best.',
      },
      {
        kind: 'paragraph',
        text:
          'Score every section by content area and by *failure mode*. Did you get a question wrong because you did not know the content, or because you ran out of time, or because you misread the stem? Three separate categories with three separate fixes. Most students collapse all wrong answers into "I need to review the chapter" and waste week two on chapter review when the actual problem is they panicked and rushed the last fifteen items.',
      },
      {
        kind: 'paragraph',
        text:
          'The decision at the end of day one: *which two sections will you push?* Not "what should I review?" — that is too vague. Pick the two sections where the gap between your current score and a passable score is smallest and where the underlying skill is most coachable in fourteen days. For most pre-nursing students that means **grammar** and **math** — both are pattern-recognition heavy, both respond well to short, focused drilling.',
      },
      {
        kind: 'paragraph',
        text:
          'Spend days two through seven of week one doing *light* content review on those two sections only. Not deep dives. Skim a study guide chapter, read the worked examples, do twenty practice questions, score, move on. The week-one review is calibration, not learning. You are loading the gun for week two.',
      },
      { kind: 'heading', level: 2, text: 'Week 2: push, in 60-minute blocks' },
      {
        kind: 'paragraph',
        text:
          'Week two is where the work happens. The unit is the *60-minute focused block*, not the four-hour cram session. Two or three blocks a day, each on one of your two chosen sections, each ending with a tagged review of what you got wrong. Stop before the well runs dry; you want to come back the next day still wanting to.',
      },
      {
        kind: 'paragraph',
        text:
          'The trap in week two is breadth. You will be tempted to "just brush up on" the sections you scored well on in the diagnostic. Resist. Your strong sections will not get materially better in fourteen days, and the time spent on them is time not spent narrowing the gap on the weak ones. The HESI A2 is a composite score: improving a weak section from 70% to 85% is mathematically more valuable than improving a strong section from 88% to 92%.',
      },
      {
        kind: 'paragraph',
        text:
          'Track your *trajectory* by section, not your average. A clean upward line on grammar from day eight to day fourteen is the signal. The signal is not the absolute number — it is the slope. If grammar is moving and math is flat, double the math blocks in days twelve through fourteen.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'quote',
          quote:
            'I had 19 days. I almost did not sit it. The three-week plan is the only reason I walked in calm — I knew exactly what I had not finished.',
          name: 'Aisha Rahman',
          credentials: 'Pre-nursing, Houston',
          examScore: 'HESI 92.4',
          cta: { label: 'See the HESI A2 plan', href: '/pre-nursing/hesi-a2' },
        },
      },
      {
        kind: 'paragraph',
        text:
          'Aisha was a first-time sitter. The three-week shape works equally well as a *recovery* framework after a failed first attempt — with one important difference. The diagnostic on day one matters even more, because the test you are recovering from already told you something specific about your gap.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'retaker-support',
          eyebrow: 'Took it once, did not pass?',
          headline: 'A retake is a different exam.',
          italicAccent: 'We have you.',
          body:
            'Most students who pass the HESI A2 on a second sitting did one thing differently: they diagnosed the section that broke them, then trained for that gap specifically. The plan above works for first-timers; the retaker track is built around the diagnosis.',
          steps: [
            'Free 30-minute retaker call with a Testavia educator.',
            'Section-by-section breakdown of what went wrong the first time.',
            'Tailored plan — usually 14-21 days, not the full three weeks.',
          ],
          cta: { label: 'Start the retaker plan', href: '/pre-nursing/hesi-a2' },
        },
      },
      { kind: 'heading', level: 2, text: 'Week 3: polish, then taper' },
      {
        kind: 'paragraph',
        text:
          'Week three is full-length mocks. Two or three full mocks, evenly spaced. The point is *not* to keep cramming content — the point is to rehearse the experience of sitting the exam under time pressure with all sections back-to-back. Stamina is a real factor on the HESI A2; students who scored well on individual sections in practice routinely lose ten points to fatigue across a full sitting.',
      },
      {
        kind: 'paragraph',
        text:
          'Mocks go on day fifteen, day seventeen, day nineteen. The days between are *light review only* — twenty minutes of going over the mock you just did, no new material. Day twenty is a near-rest day: a short refresher on the two weakest sections, a walk, an early dinner. Day twenty-one is your exam.',
      },
      {
        kind: 'paragraph',
        text:
          'Do not study on day twenty-one. Sleep eight hours the night before. Eat. Arrive early. The work you put in across the previous twenty days is the work; nothing learned in the hour before the exam will save a section you did not push. Most students who lose points on test day lose them to anxiety, not to content gaps.',
      },
      { kind: 'heading', level: 2, text: 'What the diagnostic actually tells you' },
      {
        kind: 'paragraph',
        text:
          'Most students underperform in math and grammar — not because they do not know the material, but because they have not seen the question *format*. The diagnostic tells you whether your gap is **content** or **format**. The fixes are very different.',
      },
      {
        kind: 'paragraph',
        text:
          'A content gap looks like: "I do not know what subject-verb agreement means in compound subjects." That is a thirty-minute fix — read the rule, do twenty examples, you own it. A format gap looks like: "I know the rule but I keep falling for the trap option." That is a 200-question fix — you need pattern repetition to recognise the trap.',
      },
      {
        kind: 'paragraph',
        text:
          'The plan only works if you trust this distinction. Students who confuse the two — who spend two weeks "reviewing grammar" when they actually have a format-recognition problem — leave the exam wondering why they did not improve. They reviewed for fourteen days the wrong way for their gap.',
      },
      {
        kind: 'pullquote',
        text:
          'The diagnostic told you where you stand. Trust it. *Trust it even when it is uncomfortable.*',
      },
      { kind: 'heading', level: 2, text: 'After the exam' },
      {
        kind: 'paragraph',
        text:
          'You will probably feel ambivalent about how it went. Almost everyone does. The HESI A2 is intentionally designed so that no section feels easy and no section feels impossible — that is a well-calibrated exam doing its job. The score will tell you the truth in a few days; your gut feeling, charitably, will not.',
      },
      {
        kind: 'paragraph',
        text:
          'Whatever the score, the three-week framework is a thing you can carry forward. The NCLEX is two years away, and it answers to the same shape: diagnose → push → polish. The dates are different. The intellectual move is identical.',
      },
    ],
  },

  {
    id: 'post-5',
    slug: 'nclex-pn-vs-rn-which-questions-differ',
    title: 'NCLEX-PN vs RN: which questions actually differ?',
    excerpt:
      'The scope-of-practice line shifts the question set in surprisingly specific ways.',
    publishedAt: '2026-03-18',
    readingMinutes: 0,
    categorySlug: 'nclex-pn',
    authorSlug: 'mara-chen',
    reviewers: [
      { reviewerSlug: 'samuel-okeke-md', reviewedAt: '2026-03-16' },
    ],
    featured: true,
    blocks: [
      {
        kind: 'paragraph',
        text:
          'The NCLEX-PN is *not* a shorter NCLEX-RN. It tests a different scope of practice, with different priorities — and prep that treats it as RN-lite will hurt you. This is the most common pattern I see when LPN students come to us after a failed first attempt: they used a friend\'s RN prep, the content covered the same systems, and the exam still tripped them on the *role* questions because those are where the scopes diverge.',
      },
      {
        kind: 'paragraph',
        text:
          'Let me draw the lines clearly. About 60% of question stems on either exam would be plausible on the other. The remaining 40% is where the divergence lives — and that 40% disproportionately decides who passes.',
      },
      { kind: 'heading', level: 2, text: 'Where the question banks overlap' },
      {
        kind: 'paragraph',
        text:
          'Safety, infection control, basic pharmacology, and core medical-surgical content are common ground. The pathophysiology of heart failure is the same regardless of which licence you are sitting for. The administration of a beta-blocker, the signs of impending pulmonary edema, the patient teaching for a new diuretic — these are tested on both exams, with similar framing and similar correct answers.',
      },
      {
        kind: 'paragraph',
        text:
          'This common ground is why the "use my friend\'s RN prep" instinct is partially correct. If you were preparing only for the overlap, you would do fine. But you are not — the exam will weight the divergence sections heavily, and you will see those question types you never trained for.',
      },
      { kind: 'heading', level: 2, text: 'Where they diverge — the four scope axes' },
      {
        kind: 'paragraph',
        text:
          'The divergence boils down to four axes: data, planning, teaching, and delegation. On every one, the PN scope is narrower, and the RN scope is broader. The exam questions reflect the scope you are licensed under.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'comparison',
          title: 'PN vs RN — the structural differences',
          us: {
            label: 'NCLEX-PN emphasises',
            items: [
              'Data *collection* (not analysis)',
              'Implementation of established plans of care',
              'Reinforcing teaching done by the RN',
              'Reporting findings up the chain',
              'Working within established protocols',
            ],
          },
          them: {
            label: 'NCLEX-RN emphasises',
            items: [
              'Data *analysis* and synthesis',
              'Initial and revised plan of care development',
              'Independent patient and family teaching',
              'Delegation and supervision',
              'Critical decision-making in ambiguous situations',
            ],
          },
          cta: { label: 'See the side-by-side blueprint', href: '/nclex-pn' },
        },
      },
      { kind: 'heading', level: 2, text: 'Data: collection versus analysis' },
      {
        kind: 'paragraph',
        text:
          'A PN question asks: *"The nurse notes that the patient\'s blood pressure has dropped from 128/82 to 92/58. What should the nurse do first?"* The expected answer is **report to the registered nurse**. An RN question with the same stem expects **assess the patient for additional signs of hypovolemia, then notify the provider**. Same data, different scope, different correct answer.',
      },
      {
        kind: 'paragraph',
        text:
          'PN candidates who studied with RN materials gravitate toward the "assess further" answer because that is what the RN prep modelled. The PN scope expects you to *collect* the data, recognise it is outside the expected range, and *report* it. The clinical decision-making belongs to the RN.',
      },
      {
        kind: 'paragraph',
        text:
          'This is not a question of competence — PN candidates are perfectly capable of further assessment. It is a question of *role*. The exam is licensing you for a defined scope, and the questions are designed to verify you understand and stay within it.',
      },
      { kind: 'heading', level: 2, text: 'Planning: implement, do not author' },
      {
        kind: 'paragraph',
        text:
          'On the PN exam, plan-of-care questions test implementation of plans that already exist. *"The plan of care for a patient with congestive heart failure includes daily weights. What should the nurse do first?"* The correct answer is some flavour of "weigh the patient at the same time each day, on the same scale, wearing the same clothing." The plan exists; you execute it.',
      },
      {
        kind: 'paragraph',
        text:
          'On the RN exam, the corresponding question might ask which interventions the nurse should *include* in the plan, or whether the existing plan needs revision based on the patient\'s response. The RN authors and revises plans; the PN executes them.',
      },
      { kind: 'heading', level: 2, text: 'Teaching: reinforce versus initiate' },
      {
        kind: 'paragraph',
        text:
          'PN questions on teaching are about *reinforcing* what the RN or provider has already taught. *"The patient has been taught to recognise the signs of hypoglycemia. The nurse reinforces this teaching by reviewing which signs?"* You are not designing the curriculum; you are confirming the patient retained it.',
      },
      {
        kind: 'paragraph',
        text:
          'RN questions on the same topic might ask which content to include in *initial* teaching for a newly diagnosed diabetic — a substantially broader scope, and a different answer set.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'offer',
          eyebrow: 'NCLEX-PN · Sure PASS',
          headline: 'A PN course built for the PN scope.',
          italicAccent: 'Not a stripped-down RN.',
          body:
            'Item bank, rationales, and delegation framing all map to the PN role. 30-day money-back on every plan.',
          ctaLabel: 'Take the free practice test',
          ctaHref: '/nclex-pn',
        },
      },
      { kind: 'heading', level: 2, text: 'Delegation: PN as recipient, not director' },
      {
        kind: 'paragraph',
        text:
          'Delegation is the most visible scope difference. On the RN exam, you will see questions asking *who* to delegate *what* to: assistive personnel, LPNs, other RNs. The correct answer requires you to know the five rights of delegation and the appropriate scope of each role.',
      },
      {
        kind: 'paragraph',
        text:
          'On the PN exam, you will see questions where the *PN candidate* is the one being delegated to. The right answer is usually "accept the assignment if it is within your scope, decline if it is not, and clarify with the RN if ambiguous." The PN is verifying that they are not being asked to step outside scope — which is a real-world skill and a real-world exam question.',
      },
      {
        kind: 'paragraph',
        text:
          'PN candidates can absolutely delegate to assistive personnel within their unit-specific protocols; the exam tests that you know which tasks are delegable and which are not. But you will not be tested on supervising an RN, on directing a complex patient assignment across multiple licensed staff, or on the broader nurse-manager scope. That is RN territory.',
      },
      { kind: 'heading', level: 2, text: 'How to prep when materials are RN-flavoured' },
      {
        kind: 'paragraph',
        text:
          'Most NCLEX prep on the open market is RN-flavoured. The PN materials are thinner, often older, and often produced by the same publishers as the RN materials with a "PN edition" label and not much else changed. If you are studying with mixed materials, a practical rule: when a question asks what the nurse should do, mentally append "as a PN" and re-read the answer choices. Eliminate any answer that would only be performed by the RN.',
      },
      {
        kind: 'paragraph',
        text:
          'Better yet, use PN-native materials. The Testavia PN track is built ground-up for the scope you are licensed under — the questions, the rationales, and the delegation framing all map to the PN role. We do not warm over the RN bank with a sticker.',
      },
    ],
  },

  {
    id: 'post-6',
    slug: 'fnp-and-pmhnp-which-board-fits-your-practice',
    title: 'FNP and PMHNP: which board fits your practice?',
    excerpt:
      'Two of the busiest NP certifications — and the practical differences in prep, scope, and day-to-day work.',
    publishedAt: '2026-03-04',
    readingMinutes: 0,
    categorySlug: 'nurse-practitioner',
    authorSlug: 'amara-okafor',
    reviewers: [
      { reviewerSlug: 'rosa-delgado-dnp', reviewedAt: '2026-03-02' },
      { reviewerSlug: 'lillian-pham-md', reviewedAt: '2026-03-04' },
    ],
    blocks: [
      {
        kind: 'paragraph',
        text:
          'You are deciding between FNP and PMHNP. Both are excellent careers; both have brutal board exams. Here is the lens I use with my own students — and with the candidates who come to me after a failed first attempt at the wrong cert. Picking the right board for *your* practice and *your* brain is not a vanity decision. It is the most consequential study decision you will make this year.',
      },
      {
        kind: 'paragraph',
        text:
          'Both certs lead to advanced practice. Both pay well. Both are in shortage. The differences are about *what you will do on a Tuesday afternoon*, which in turn shapes what the board exam tests, which in turn shapes what you should study.',
      },
      { kind: 'heading', level: 2, text: 'Scope, in one sentence each' },
      {
        kind: 'paragraph',
        text:
          'The FNP scope is **primary care across the lifespan**: pediatric well-checks, adult chronic disease management, geriatric polypharmacy, women\'s health, urgent-care presentations. Breadth is the defining feature. You will see a sick four-year-old at 9 AM and a 78-year-old with three concurrent chronic illnesses at 9:30.',
      },
      {
        kind: 'paragraph',
        text:
          'The PMHNP scope is **mental and behavioural health across the lifespan**: diagnostic interviewing, psychopharmacology, psychotherapy, suicide and self-harm assessment, substance use treatment, ADHD evaluation, perinatal mood disorders. Depth is the defining feature. You will spend more time with each patient and you will know the DSM-5 criteria for the conditions in your practice cold.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'video',
          eyebrow: 'Course preview',
          title: 'How we teach psychopharmacology.',
          subject: 'PMHNP board prep',
          duration: '4:12',
          ctaHref: '/nurse-practitioner/pmhnp',
        },
      },
      { kind: 'heading', level: 2, text: 'Board content weighting — the practical view' },
      {
        kind: 'paragraph',
        text:
          'The FNP board is *breadth-heavy*. You will see one question on a rare pediatric rash and the next on an SSRI titration for an adult with major depressive disorder. The exam covers every system, every life stage, every common presentation. Studying for it means painting in broad strokes across a wide canvas.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'drug-card',
          drug: 'Sertraline',
          drugClass: 'SSRI · First-line for MDD and generalised anxiety',
          mechanism:
            'Selectively blocks serotonin reuptake at the presynaptic neuron, increasing serotonin availability in the synaptic cleft.',
          keyTeaching: [
            'Therapeutic effect takes 4-6 weeks; do not stop early.',
            'Take in the morning to minimise insomnia.',
            'Avoid St John’s wort — risk of serotonin syndrome.',
            'Black-box warning for adolescents: increased suicidal ideation in the first month.',
          ],
          watchFor: [
            'Serotonin syndrome — hyperthermia, hyperreflexia, clonus.',
            'Sexual dysfunction (common, often dose-limiting).',
            'Sudden discontinuation — flu-like withdrawal at 1-3 days.',
          ],
          cta: { label: 'See the PMHNP curriculum', href: '/nurse-practitioner/pmhnp' },
        },
      },
      {
        kind: 'paragraph',
        text:
          'The PMHNP board is *depth-heavy*. You will know the DSM-5 criteria for half a dozen conditions cold. You will know the metabolic pathways of the major antidepressants, the contraindications of MAOIs, the typical onset and duration of action for the antipsychotics. The canvas is narrower; the brush strokes are finer.',
      },
      {
        kind: 'paragraph',
        text:
          'For candidates who like to know a little about a lot, FNP suits the temperament. For candidates who like to know a lot about something specific, PMHNP. Neither is more "academic" than the other — they are different cognitive shapes.',
      },
      { kind: 'heading', level: 2, text: 'Day-to-day clinical rhythm' },
      {
        kind: 'paragraph',
        text:
          'An FNP day is high-volume, high-variety. Twenty-five patients in a busy primary care clinic is normal. The encounters are short: ten to fifteen minutes for routine visits, twenty for problem visits, occasionally longer for complex cases. The cognitive load is the *variety* — switching from a sports physical to a diabetic foot exam to a perimenopause counselling visit in the span of an hour.',
      },
      {
        kind: 'paragraph',
        text:
          'A PMHNP day is lower-volume, higher-depth. Eight to twelve patients is a full schedule. The encounters are longer: thirty minutes for med management, fifty to sixty for combined med-and-therapy visits. The cognitive load is the *relational* — staying present and observant across long visits where the most important data point is often a sentence the patient said three minutes ago.',
      },
      {
        kind: 'paragraph',
        text:
          'Both rhythms are demanding. Both produce burnout if not boundaried. The kind of burnout differs — FNP burnout looks like exhaustion-of-pace, PMHNP burnout looks like vicarious-trauma — and it is worth knowing which kind your nervous system handles better.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'cohort-urgency',
          headline: 'Next NP board cohorts',
          subline: 'Live, instructor-led, weekly office hours. Cohorts cap at 40.',
          cohorts: [
            { startDate: 'Jun 03', label: 'FNP — Summer cohort', status: 'open' },
            { startDate: 'Jun 17', label: 'PMHNP — Summer cohort', status: 'filling' },
            { startDate: 'Jul 08', label: 'AGNP — Summer cohort', status: 'few-left' },
            { startDate: 'Aug 12', label: 'FNP — Fall cohort', status: 'open' },
          ],
          cta: { label: 'Hold a seat', href: '/nurse-practitioner/fnp' },
        },
      },
      { kind: 'heading', level: 2, text: 'How to choose, practically' },
      {
        kind: 'paragraph',
        text:
          'If you light up reading about *pharmacology* and *differential diagnosis*, FNP. If you light up reading about *behaviour change* and *therapeutic relationship*, PMHNP. There is no wrong answer. There is a wrong *fit*, and the fit matters more than the credential.',
      },
      {
        kind: 'paragraph',
        text:
          'Two more practical questions. First: where do you want to work? FNP is geographically portable; almost every community needs primary care. PMHNP is even more in shortage, but the practice settings are more variable — outpatient psychiatry, community mental health, telehealth, integrated behavioural health in primary care, inpatient. The settings shape the work substantially.',
      },
      {
        kind: 'paragraph',
        text:
          'Second: which RN experience do you bring? FNP candidates with med-surg, ED, or primary-care RN backgrounds tend to find the transition more natural. PMHNP candidates with psych nursing, inpatient mental health, or substance use treatment RN experience have a head start on the depth content. The transition is doable from any RN background, but the runway is different.',
      },
      { kind: 'heading', level: 2, text: 'Prep strategy — what differs by board' },
      {
        kind: 'paragraph',
        text:
          'FNP prep should look like a *broad sweep with depth in your weakest system*. Most candidates know cardiac well from RN work and feel undertrained in dermatology, pediatrics, or women\'s health. Identify the one or two systems where you are weakest and push there; review the rest at maintenance level.',
      },
      {
        kind: 'paragraph',
        text:
          'PMHNP prep should look like *depth on diagnoses and medications, breadth across the lifespan*. The lifespan part trips people up — pediatric mental health and geriatric mental health are tested heavily and most candidates spent their RN years with adult populations. Build the lifespan layer deliberately.',
      },
      {
        kind: 'paragraph',
        text:
          'Both certs reward *case-based practice*. The exams are case-heavy, the cases are detailed, and the priority signal is rarely in the first sentence of the stem. Read every stem twice. The five seconds spent re-reading is the cheapest investment you will make on exam day.',
      },
      {
        kind: 'pullquote',
        text:
          'The exam writers are practitioners. The questions reflect what we see in clinic — not what was easy to write a clean stem about.',
        attribution: 'Amara Okafor',
      },
      { kind: 'heading', level: 2, text: 'If you are still genuinely torn' },
      {
        kind: 'paragraph',
        text:
          'Shadow a working FNP for a half-day. Shadow a working PMHNP for a half-day. One of the two days will feel like home and the other will feel like good work you would not want to do daily. The body knows before the head does.',
      },
      {
        kind: 'paragraph',
        text:
          'Whichever you pick, do not pick the *other* "just in case" — both boards are substantial commitments, and dual certification is not the move for new NPs. Pick one. Prep deliberately. Sit it. The other path stays open for later if your practice evolves.',
      },
    ],
  },

  {
    id: 'post-7',
    slug: 'the-five-minute-priority-question-framework',
    title: 'The five-minute priority-question framework',
    excerpt:
      'When two answers both look right on a "what is the priority" question, this is what to do.',
    publishedAt: '2026-02-20',
    readingMinutes: 0,
    categorySlug: 'study-method',
    authorSlug: 'dana-kim',
    reviewers: [
      { reviewerSlug: 'samuel-okeke-md', reviewedAt: '2026-02-18' },
    ],
    blocks: [
      {
        kind: 'paragraph',
        text:
          'Priority questions are the NCLEX bread and butter. You will see dozens. The trap is that the wrong-but-plausible answer is *also a reasonable nursing action*. Nothing in the option list looks like an obvious throwaway. Every one of the four is something you might do; the question is which you do *first*.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'priority-framework',
          title: 'The five-tier priority framework',
          subline:
            'Same five questions, asked in this order, every time. Stop at the first one that applies.',
          tiers: [
            { label: 'ABC', note: 'Airway, breathing, circulation — always first.' },
            { label: 'Acute', note: 'New, sudden, or unstable beats chronic.' },
            { label: 'Safety', note: 'Falls, harm to self, allergies, infection.' },
            { label: 'Physical', note: 'Maslow — physical before psychosocial.' },
            { label: 'Now vs delegate', note: 'In-scope action beats reflexive escalation.' },
          ],
          cta: { label: 'Drill priority questions', href: '/nclex-rn' },
        },
      },
      {
        kind: 'paragraph',
        text:
          'The five-minute framework is what to do when two answers feel right and the clock is ticking. It works because it standardises the decision — same five questions, asked in the same order, every time. It removes the agonising-over-which-is-better step that eats clock and burns confidence on the rest of the exam.',
      },
      { kind: 'heading', level: 2, text: 'Where most students get stuck' },
      {
        kind: 'paragraph',
        text:
          'The typical failure mode on priority questions is *re-deciding the framework on every question*. You read the stem, you scan the options, you start weighing one option against another on whatever axis seems relevant — risk, urgency, complexity, importance. That weighing is exhausting, and it is different every time, and over fifty priority questions across a sitting it adds up to a kind of decision fatigue that wrecks accuracy.',
      },
      {
        kind: 'paragraph',
        text:
          'The fix is not to think harder. It is to think *more uniformly*. If you ask the same five questions in the same order, you stop choosing how to choose and start executing. The intellectual energy that was going into "how should I weigh these options" goes back into reading the stem carefully.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'checklist',
          eyebrow: 'The framework',
          title: 'Five questions, asked in this order',
          items: [
            '*Is anything airway, breathing, or circulation?* If yes, that wins.',
            '*Is anything acute?* New, sudden, or unstable beats chronic, every time.',
            '*Is anything safety-critical?* Falls, harm to self, allergies.',
            '*Is anything physical?* Maslow — physical before psychosocial.',
            '*Is anything I can do **right now** vs. delegate or escalate?* Now wins.',
          ],
          cta: { label: 'Drill priority questions', href: '/nclex-rn' },
        },
      },
      { kind: 'heading', level: 2, text: 'How the framework runs on a real question' },
      {
        kind: 'paragraph',
        text:
          'You see four post-op patients. (A) wants pain meds. (B) has a dressing with a quarter-sized blood spot. (C) is anxious and asking when she can see her family. (D) reports new shortness of breath. Apply the framework.',
      },
      {
        kind: 'paragraph',
        text:
          'Question one: is anything airway, breathing, or circulation? Yes — D, new shortness of breath. *Stop there.* D wins. You do not need to weigh whether the dressing spot is a clot or just a leak, or whether the anxious patient deserves attention. The framework gave you the answer in seven seconds, and you can move on.',
      },
      {
        kind: 'paragraph',
        text:
          'Most students, on this question, get stuck choosing between B and D. The dressing spot looks acute; the shortness of breath looks acute. They start weighing which is more dangerous. Five minutes later they have agonised themselves out of confidence and picked B because it "looked obviously bad." The framework would have closed the question before the second guess ever started.',
      },
      { kind: 'heading', level: 2, text: 'When the first question does not apply' },
      {
        kind: 'paragraph',
        text:
          'You will get priority questions where no airway/breathing/circulation issue is in play. The framework still runs — you just drop to question two. Is anything acute? Often yes. The acute issue wins over the chronic one even if the chronic one is more severe overall.',
      },
      {
        kind: 'paragraph',
        text:
          'Example: a patient with stable end-stage COPD complains of mild constipation. A patient with stable post-op recovery reports new chest pain rated 3/10. The chest pain is acute and wins, even though the COPD is the more serious chronic diagnosis. Acute beats chronic. The framework does not require you to compare severity across categories; it requires you to identify which category the question is in.',
      },
      {
        kind: 'paragraph',
        text:
          'Drop to question three when neither one nor two applies. Safety-critical — falls, harm to self, allergies — wins next. A confused elderly patient attempting to climb out of bed beats a stable patient asking about discharge planning. Falls are a safety-critical issue; discharge planning is important but not urgent.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'quote',
          quote:
            'The framework took me from agonising on priority questions to clearing them in 45 seconds. Same content. Different gear.',
          name: 'Kenji Park',
          credentials: 'RN, BSN',
          examScore: 'NCLEX in 78 questions',
          cta: { label: 'Train on priority questions', href: '/nclex-rn' },
        },
      },
      { kind: 'heading', level: 2, text: 'Question four: physical before psychosocial' },
      {
        kind: 'paragraph',
        text:
          'Maslow lives here. When neither of the first three questions resolves the priority, the physical need beats the psychosocial one. A hungry, dehydrated patient beats a frightened, well-hydrated patient. A patient in pain beats a patient who feels unheard. This is not because the psychosocial issue does not matter — it matters very much. It is because the priority question is asking what to address *first*, not what to ignore.',
      },
      {
        kind: 'paragraph',
        text:
          'A nuance worth knowing: when the psychosocial issue *is itself a safety risk*, it jumps the queue. A patient expressing suicidal ideation is not "psychosocial" for priority purposes — they fall under question three, safety-critical. The framework is robust to this because question three runs before question four.',
      },
      { kind: 'heading', level: 2, text: 'Question five: now versus delegate or escalate' },
      {
        kind: 'paragraph',
        text:
          'The last question of the framework is also the most situational. When the priority is clear but you are choosing between *acting now*, *delegating to assistive personnel*, or *escalating to the provider*, the answer is usually *now* — provided "now" is within your scope. The exam rewards prompt, scope-appropriate action over reflexive escalation.',
      },
      {
        kind: 'paragraph',
        text:
          'A common trap: the option list includes "notify the provider" alongside an obvious in-scope nursing action. Most students gravitate toward "notify the provider" because it feels safe. The exam is testing whether you can act independently when action is warranted. If the question is "what should the nurse do first?" and a nursing intervention is available, do the intervention. Notify after, not instead.',
      },
      { kind: 'heading', level: 2, text: 'How to drill the framework' },
      {
        kind: 'paragraph',
        text:
          'Practise the framework on twenty priority questions in a single sitting. Do not score yourself on the answers — score yourself on whether you ran the framework in order and stopped at the first applicable question. The point of the drill is to make the order automatic. Once it is automatic, accuracy comes for free.',
      },
      {
        kind: 'paragraph',
        text:
          'After two or three sessions of twenty, the framework will be reflexive. You will read a priority question and the first thing your brain will ask, before you have even read the options, is *is anything airway, breathing, or circulation?* That is the destination.',
      },
      {
        kind: 'paragraph',
        text:
          'The framework is not a shortcut. It is a forcing function: by asking the same five questions every time, you stop *re-deciding* what matters and start *executing* what you already know. The content of nursing priority is something you already learned in school. The framework is the structure that lets you find it under time pressure.',
      },
    ],
  },

  {
    id: 'post-8',
    slug: 'ccrn-vs-pccn-pick-the-right-cert',
    title: 'CCRN vs PCCN: pick the right certification first',
    excerpt:
      'Which critical-care credential fits your unit, your hours, and your three-year plan.',
    publishedAt: '2026-02-04',
    readingMinutes: 0,
    categorySlug: 'critical-care',
    authorSlug: 'mara-chen',
    reviewers: [
      { reviewerSlug: 'arjun-mehta-md', reviewedAt: '2026-02-02' },
    ],
    blocks: [
      {
        kind: 'paragraph',
        text:
          'You have the eligible hours. Now: CCRN or PCCN? They are not interchangeable, and your unit type usually decides for you — but not always. Picking the wrong one costs you the exam fee, the prep time, and the credential you actually wanted; switching after the fact is doable but bureaucratically annoying.',
      },
      {
        kind: 'paragraph',
        text:
          'This is the framework I walk my own students through. It is unsentimental and decisive. By the end of this post you will know which of the two you are sitting for, and roughly how to prep for it.',
      },
      { kind: 'heading', level: 2, text: 'What each credential signals' },
      {
        kind: 'paragraph',
        text:
          'The **CCRN** (Critical Care Registered Nurse) signals competency in the care of acutely and critically ill patients. The defining patient is unstable, often on multiple drips, often on a ventilator, often within 24-48 hours of a major intervention. The defining unit is an ICU — adult, pediatric, neonatal, cardiac, surgical, medical. CCRN is the credential that says you can run a one-to-one or two-to-one assignment with patients whose physiological reserve is thin.',
      },
      {
        kind: 'paragraph',
        text:
          'The **PCCN** (Progressive Care Certified Nurse) signals competency in the care of patients who are not ICU-sick but are not floor-stable either. The defining patient is on a step-down or progressive care unit — cardiac telemetry with drips, post-ICU transfer, frequent rapid responses. The defining unit is a step-down, a progressive care unit, a high-acuity cardiac telemetry floor, or sometimes a hybrid med-surg overflow with progressive-care responsibilities.',
      },
      {
        kind: 'paragraph',
        text:
          'Both credentials are respected. Both are AACN-issued. PCCN is not "CCRN lite" — it is a separate credential for a separate patient population. Treating PCCN as a stepping stone to CCRN is a common mistake; if your work is genuinely progressive care, PCCN is the *correct* credential, not the second choice.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'comparison',
          title: 'CCRN vs PCCN — at a glance',
          us: {
            label: 'CCRN fits if you work in',
            items: [
              'Adult, pediatric, or neonatal ICU',
              'CVICU, MICU, SICU, NICU, PICU',
              'High-acuity step-down with vasoactive drips',
              'Cardiac surgery recovery',
              'Long-term acute care (LTAC) with vent-dependent patients',
            ],
          },
          them: {
            label: 'PCCN fits if you work in',
            items: [
              'Progressive care / step-down',
              'Telemetry with frequent rapid responses',
              'Mixed med-surg with high-acuity overflow',
              'Cardiac progressive care',
              'Specialty step-downs (neuro, trauma, oncology)',
            ],
          },
          cta: { label: 'Compare the blueprints', href: '/ccrn' },
        },
      },
      { kind: 'heading', level: 2, text: 'The pragmatic test' },
      {
        kind: 'paragraph',
        text:
          'Look at your last 20 shifts. If most patients had at least one of: invasive lines, vasoactives, vent management, post-arrest cooling, ECMO, or continuous renal replacement — you are CCRN territory. If most were drip-eligible but ambulatory, frequent rule-outs, chest-pain workups, or post-ICU transfers awaiting transfer to the floor — you are PCCN territory.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'lab-panel',
          title: 'Critical-care critical values',
          subline: 'The eight labs that change your assignment in a 12-hour shift.',
          rows: [
            { label: 'Potassium', normal: '3.5–5.0 mEq/L', critical: '<2.5 or >6.5' },
            { label: 'Sodium', normal: '135–145 mEq/L', critical: '<120 or >160' },
            { label: 'Glucose', normal: '70–110 mg/dL', critical: '<40 or >400' },
            { label: 'Magnesium', normal: '1.7–2.2 mg/dL', critical: '<1.0' },
            { label: 'Lactate', normal: '0.5–2.2 mmol/L', critical: '>4.0' },
            { label: 'Troponin I', normal: '<0.04 ng/mL', critical: 'any positive' },
            { label: 'pH (arterial)', normal: '7.35–7.45', critical: '<7.20 or >7.55' },
            { label: 'Platelets', normal: '150–400 k/µL', critical: '<20 or >1000' },
          ],
          cta: { label: 'See the CCRN curriculum', href: '/ccrn' },
        },
      },
      {
        kind: 'paragraph',
        text:
          'The boundary is fuzzy and varies hospital to hospital. A high-acuity step-down at one institution looks like an ICU at another. Both AACN credentials are valid in either setting; what matters is which patient population you spend the bulk of your time with, because that is what the exam will test.',
      },
      {
        kind: 'paragraph',
        text:
          'A third option, less common, is to hold both. PCCN candidates who move into ICU later sometimes sit CCRN within a year or two; the prep overlap is real. Holding both is a fine career move for nurses planning to bridge units, but I would not pursue them in parallel — pick the one that matches your current practice, get it, and revisit the second in eighteen months if your unit changes.',
      },
      { kind: 'heading', level: 2, text: 'Content blueprint — what differs on the exam' },
      {
        kind: 'paragraph',
        text:
          'Both exams cover similar systems. The weighting differs. CCRN weights heavily on *advanced hemodynamics* — interpreting pulmonary artery catheter data, troubleshooting drips, recognising shock states by hemodynamic profile. PCCN weights heavily on *recognition and escalation* — identifying the patient whose hemodynamics are deteriorating and getting them to ICU before they decompensate.',
      },
      {
        kind: 'paragraph',
        text:
          'Ventilator management is on both exams, but at different depths. CCRN expects you to troubleshoot vent settings, recognise modes, anticipate complications. PCCN expects you to recognise the patient who needs vent support and assist with intubation. The same difference runs through dialysis, drips, and post-op care.',
      },
      {
        kind: 'paragraph',
        text:
          'Both exams test *professional caring and ethical practice* — palliative care, end-of-life communication, family support. This is the section that catches candidates off guard because it is hard to drill with flashcards; the questions reward clinical judgment built up over time, not memorised facts.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'offer',
          eyebrow: 'Critical-care bundle',
          headline: 'CCRN. PCCN. One curriculum.',
          italicAccent: 'Switch tracks at any time.',
          body:
            'Built for nurses who do not know yet which path their unit will land in. Eligible for free track switch up to 14 days before exam day.',
          ctaLabel: 'See the bundle',
          ctaHref: '/ccrn',
        },
      },
      { kind: 'heading', level: 2, text: 'Prep strategy by credential' },
      {
        kind: 'paragraph',
        text:
          'CCRN prep should look like a *deep dive on hemodynamics* paired with practice questions across every system. The hemodynamics section is the one most candidates underestimate; budget 30-40% of your prep time there. The rest is system-by-system review weighted by the blueprint percentages — cardiovascular gets the most, then pulmonary, then renal/endocrine/GI/neuro.',
      },
      {
        kind: 'paragraph',
        text:
          'PCCN prep should look like a *broad recognition-and-escalation focus* with depth on cardiac and pulmonary. The PCCN exam is more about pattern recognition than about deep physiological mechanism. You are showing that you can spot the deteriorating patient and act early, which is a different cognitive shape from CCRN\'s "manage the unstable patient with what you have."',
      },
      {
        kind: 'paragraph',
        text:
          'Both exams reward *practice questions with rationales*. The AACN-issued review books are the gold standard; supplement with a CAT-style practice bank if you have time. The exams are computer-based, multiple choice, and time-pressured — practise under timed conditions for at least the last two weeks of prep.',
      },
      { kind: 'heading', level: 2, text: 'The non-content factors' },
      {
        kind: 'paragraph',
        text:
          'CCRN exam fee is currently higher than PCCN. Both require continuing education for renewal. Both are renewed every three years. Your employer may or may not reimburse — ask before sitting, because the reimbursement amount and conditions vary widely. Some hospitals require the credential for clinical-ladder progression; others offer differential pay. The financial case for sitting either credential is usually positive even without reimbursement, but the time-to-payback differs.',
      },
      {
        kind: 'paragraph',
        text:
          'A practical note: the AACN online learning resources are useful and not always promoted. If you are a member, you have access to a substantial review-content library at no additional charge. Members also get a small exam fee discount. Becoming a member is usually worth it for the year you are sitting the exam.',
      },
      {
        kind: 'paragraph',
        text:
          'Whichever credential you pick, the next step is the same: sign up, set a date 90 days out, build a prep plan, and execute it. The biggest predictor of pass rates is not innate aptitude or years of experience; it is whether you sat the exam by the date you set when you decided to pursue it. Eighty percent of "I am studying for the CCRN" stories never become "I passed the CCRN" stories because the date kept slipping. Set the date. Sit the exam.',
      },
    ],
  },

  {
    id: 'post-9',
    slug: 'why-passive-review-fails-and-what-replaces-it',
    title: 'Why passive review fails (and what replaces it)',
    excerpt:
      'Re-reading and highlighting feel productive. The science says they are not. Here is what actually moves the dial.',
    publishedAt: '2026-01-22',
    readingMinutes: 0,
    categorySlug: 'study-method',
    authorSlug: 'dana-kim',
    reviewers: [
      { reviewerSlug: 'lillian-pham-md', reviewedAt: '2026-01-20' },
    ],
    blocks: [
      {
        kind: 'paragraph',
        text:
          'You spent four hours re-reading the cardiac chapter. You feel good. You know the material *cold*. You take a practice quiz. You score 62%. What happened? Nothing went wrong with your studying in the way you would normally use that word. You did the thing you set out to do. The thing you set out to do is the wrong thing.',
      },
      {
        kind: 'paragraph',
        text:
          'This post is about the gap between *feeling like you know it* and *being able to retrieve it under pressure*. The gap is real, it is measurable, and the techniques that close it are not the ones most students use by default. The good news is they are simple. The harder news is they feel less productive while you are doing them. That asymmetry is the whole story.',
      },
      { kind: 'heading', level: 2, text: 'The illusion of fluency' },
      {
        kind: 'paragraph',
        text:
          'Re-reading is **fluent**. The text feels familiar, the sentences finish themselves in your head, your eyes glide over the page at the speed of comprehension. Your brain interprets this fluency as a signal that you know the material. The interpretation is wrong. What you have is *recognition* — the ability to identify, when prompted with content, that you have seen it before. The exam asks for *recall* — the ability to produce the right content when prompted with a question.',
      },
      {
        kind: 'paragraph',
        text:
          'Recognition and recall are different cognitive operations, mediated by different processes. You can have strong recognition and weak recall; almost everyone who studies primarily by re-reading does. The two feel identical until the moment they do not — typically the moment you sit in front of the exam and discover that "I know I read this" does not translate to "I can produce the answer."',
      },
      {
        kind: 'paragraph',
        text:
          'Highlighting amplifies the illusion. The act of marking a passage feels like an act of mastering it. It is not. It is an act of *flagging* it — which is useful as a reading aid but does nothing for recall. Most students who highlight extensively are creating a beautifully marked book they cannot reproduce from without looking at.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'stat',
          eyebrow: 'The research',
          value: '50%',
          label: 'gap between recognition and recall on the same material, on average',
          caption: 'Karpicke & Roediger, 2008. Confirmed across a dozen replications since.',
          cta: { label: 'See how we drill recall', href: '/pricing' },
        },
      },
      { kind: 'heading', level: 2, text: 'What works instead — retrieval practice' },
      {
        kind: 'paragraph',
        text:
          'The single most well-evidenced study technique is **retrieval practice**: closing the book, attempting to produce the content from memory, then checking your work against the source. It is uncomfortable. It feels slower and less productive than re-reading. It is dramatically more effective at building durable recall.',
      },
      {
        kind: 'paragraph',
        text:
          'The mechanism is straightforward. Every time you successfully retrieve a piece of information from memory, the trace becomes more durable and more accessible. Every time you re-read it without retrieving, the trace stays roughly where it was. Retrieval is the work that consolidates memory; recognition is the work that confirms familiarity. Only one of those produces the kind of memory the exam tests.',
      },
      {
        kind: 'paragraph',
        text:
          'In practice, retrieval practice looks like this: read a section of a chapter. Close the book. Write down everything you can remember about it. *Then* check what you got right and what you missed. The gaps are the things to study next. This sounds obvious; almost nobody does it because the act of writing from memory feels unproductive in the moment.',
      },
      { kind: 'heading', level: 2, text: 'Spaced review' },
      {
        kind: 'paragraph',
        text:
          'The second well-evidenced technique is **spaced review** — revisiting material at increasing intervals over time. Twenty minutes today, twenty minutes in three days, twenty minutes in a week is dramatically more effective than sixty minutes in one block today. The gap matters more than the duration.',
      },
      {
        kind: 'paragraph',
        text:
          'The intuition behind spacing is the *forgetting curve*. Information you do not revisit decays at a predictable rate. Each time you revisit and retrieve, you reset the decay curve to a slower slope. Schedule your reviews to land just before the forgetting threshold, and you get maximum consolidation per minute of study.',
      },
      {
        kind: 'paragraph',
        text:
          'You do not need a complicated spaced-review software setup to use this. A simple system works: when you finish studying a topic, schedule a 15-minute review for three days later, another for a week later, another for two weeks later. Anki and similar flashcard apps automate this, but the principle works with a calendar and a notebook.',
      },
      { kind: 'heading', level: 2, text: 'Interleaving' },
      {
        kind: 'paragraph',
        text:
          'The third evidence-based technique is **interleaving** — mixing related but distinct topics within a study session rather than blocking one topic for the entire session. Three hours of cardiac followed by three hours of renal followed by three hours of endocrine is *blocked*. Twenty minutes of cardiac, twenty of renal, twenty of endocrine, repeated, is *interleaved*.',
      },
      {
        kind: 'paragraph',
        text:
          'Blocked practice feels more productive in the moment because each topic gets "warmed up" and your performance within a block improves visibly. Interleaved practice feels harder because you are constantly switching contexts. The harder feeling is the point: switching contexts forces you to *identify* which topic a problem belongs to, which is precisely the skill the exam tests.',
      },
      {
        kind: 'paragraph',
        text:
          'On the NCLEX, you do not get a "cardiac section" followed by a "renal section." You get a question stream where the next question could be from any system. Interleaved practice is the practice that mirrors that stream. Blocked practice trains you to be excellent at a topic in isolation, which is a different skill than the one you need.',
      },
      {
        kind: 'pullquote',
        text:
          'Highlighters are nostalgia. Practice questions are the test.',
      },
      { kind: 'heading', level: 2, text: 'How to actually change your study habits' },
      {
        kind: 'paragraph',
        text:
          'Knowing the techniques is the easy part. Adopting them is hard because the discomfort is real and the rewards are delayed. Two practical moves help.',
      },
      {
        kind: 'paragraph',
        text:
          'First, **start small**. Replace ten minutes of re-reading with ten minutes of retrieval practice. Just ten. Once a session. The discomfort is manageable and the visible improvement in your practice-question scores within a week is usually enough to commit to longer blocks.',
      },
      {
        kind: 'paragraph',
        text:
          'Second, **count outputs, not inputs**. Stop tracking "hours studied" and start tracking "questions attempted." Hours of input is a lousy metric — you can re-read for four hours and learn very little. Questions attempted with retrieval is a much better proxy for actual learning. Set a daily question target, hit it, walk away when you have hit it even if you have more time.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'newsletter',
          eyebrow: 'Study-method digest',
          headline: 'One method essay a month.',
          italicAccent: 'No filler.',
          valueProps: [
            'Long-form pieces only — the kind worth keeping a tab open for.',
            'Written by Testavia educators who actually built the curriculum.',
            'Cancel any time. Archive of past issues stays free.',
          ],
          submitLabel: 'Subscribe',
        },
      },
      {
        kind: 'paragraph',
        text:
          'If long-form essays-by-email is not your shape, the curriculum itself is where the method becomes daily practice. The three tiers below differ in *intensity*, not in content — same question bank, same authors, same engine.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'price-tier',
          headline: 'Three ways to prep with Testavia.',
          subline: 'Same curriculum. Different intensity. 30-day money-back on every plan.',
          tiers: [
            {
              name: 'Self-PREP',
              price: '$149',
              tagline: 'You have time and discipline.',
              features: [
                '3,400 NGN-aligned questions',
                'Adaptive planner + readiness score',
                'Spaced-repetition flashcards',
              ],
            },
            {
              name: 'Intense PREP',
              price: '$299',
              tagline: 'You want a structured plan.',
              features: [
                'Everything in Self-PREP',
                'Six-week guided schedule',
                'Twice-weekly office hours',
                'Cohort Slack',
              ],
              highlight: true,
            },
            {
              name: 'Sure PASS',
              price: '$499',
              tagline: 'You want the guarantee.',
              features: [
                'Everything in Intense PREP',
                'Two 1-on-1 instructor sessions',
                'Pass-or-money-back on first attempt',
              ],
            },
          ] as const,
          cta: { label: 'Compare full plans', href: '/pricing' },
        },
      },
      { kind: 'heading', level: 2, text: 'What to keep from your current habits' },
      {
        kind: 'paragraph',
        text:
          'A first read of new material is appropriate — you cannot retrieve what you have never seen. Reading slowly the *first* time, with the goal of building a mental scaffold, is well spent time. The mistake is re-reading the same material a second, third, fourth time hoping the repetition will move it from recognition to recall. After the first pass, switch modes to retrieval.',
      },
      {
        kind: 'paragraph',
        text:
          'Highlighting in moderation can serve as a navigation aid for later retrieval — flagging the passage you want to come back to test yourself on. The trap is treating the act of highlighting as itself a study technique. Highlight, then test yourself on the highlighted passages without looking. The highlight is the bookmark; the testing is the learning.',
      },
      {
        kind: 'paragraph',
        text:
          'And do not overthink the system. The techniques work even when applied imperfectly. The student who switches to retrieval practice and does it poorly will outperform the student who re-reads diligently. The gains do not require expert execution. They require honest execution.',
      },
    ],
  },

  {
    id: 'post-10',
    slug: 'a-day-in-the-life-testavia-cohort-student',
    title: 'A day in the life of a Testavia cohort student',
    excerpt:
      'What a Tuesday looks like in week four of the Intense PREP cohort. Verbatim, from a recent graduate.',
    publishedAt: '2026-01-08',
    readingMinutes: 0,
    categorySlug: 'study-method',
    authorSlug: 'dana-kim',
    reviewers: [
      { reviewerSlug: 'rosa-delgado-dnp', reviewedAt: '2026-01-06' },
    ],
    blocks: [
      {
        kind: 'paragraph',
        text:
          'We asked a recent cohort graduate to write out a Tuesday from week four — start to finish. No prompts, no script. Here is what she sent. We have lightly edited for length and reformatted the time markers; everything else is hers.',
      },
      {
        kind: 'paragraph',
        text:
          'I am running this verbatim because it is one of the most honest portrayals of how the program actually feels that I have seen — and because it pushes back against the polished version of "studying for the NCLEX" that prep marketing tends to default to. Real cohort weeks are not always pretty. The week she describes is week four, the hardest one in the program by design. She passed two weeks later.',
      },
      { kind: 'heading', level: 2, text: '6:50 AM — the calm part' },
      {
        kind: 'paragraph',
        text:
          'Coffee. Twenty NGN-style case study items on my phone before the kids are up. *I do not score them.* I just notice which case types still feel cold. Endocrine cases land easier than they did three weeks ago. Maternal-newborn still makes me feel like I am guessing, even when I get the answer right.',
      },
      {
        kind: 'paragraph',
        text:
          'My instructor told me in week one that the morning twenty was the most important thirty minutes of the day. I did not believe her. I do now. There is something about doing questions before the day has its hooks in you — kids, work, dinner planning — that lets you focus differently. The same questions later in the day feel twice as hard.',
      },
      { kind: 'heading', level: 2, text: '8:15 AM — the work-shift start' },
      {
        kind: 'paragraph',
        text:
          'I am still working full-time. Med-surg, three twelves a week. Tuesdays I am on. I do not study on shift — there is no time, and trying to squeeze study into a shift makes both the studying and the nursing worse — but I keep a small notebook in my pocket. When something I see on the unit lines up with a question type I have been struggling with, I write it down. Two lines, max.',
      },
      {
        kind: 'paragraph',
        text:
          'Today\'s line: *patient with new-onset AFib, on amiodarone drip, family wanted to know about side effects.* That is a teaching question. I have been weak on teaching questions. Tonight I will pull up the amiodarone teaching content and do five or six related items.',
      },
      { kind: 'heading', level: 2, text: '12:30 PM — the lunch block' },
      {
        kind: 'paragraph',
        text:
          'Forty-five minutes of one full adaptive mock. I never finish it at lunch. I write down the question I most regret and come back to it that evening. The trick is *not* to look up the answer at lunch — let the question sit, unresolved, in the back of my head all afternoon. By the time I get back to it at 9 PM, I have usually figured out what I missed without looking. That is the retrieval the instructor keeps telling us about.',
      },
      {
        kind: 'paragraph',
        text:
          'My charge nurse thinks I am crazy. She also took the NCLEX twenty years ago when it was 250 questions on paper and you got your results in the mail two weeks later. She is supportive in her own way, which mostly means leaving me alone at lunch and asking how prep is going on Fridays.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'quote',
          quote:
            'I cried twice in week three. I passed in 76 questions in week six. *Both feelings were real.* The cohort kept me from quitting in between.',
          name: 'Priya Shah',
          credentials: 'RN, BSN, cohort 24-F',
          examScore: 'NCLEX in 76 questions',
          cta: { label: 'See cohort schedule', href: '/nclex-rn' },
        },
      },
      { kind: 'heading', level: 2, text: '6:30 PM — getting home, the hardest hour' },
      {
        kind: 'paragraph',
        text:
          'Honestly the hour after I get off shift is the worst. I am tired, the kids want attention, my partner is making dinner and asking about my day, and somewhere in the back of my head is the mock I did not finish at lunch. I am not studying during this hour. I am parenting and eating and asking about other people\'s days. That is fine. The studying is not negotiable but neither is this hour.',
      },
      {
        kind: 'paragraph',
        text:
          'In week one, I tried to study during this hour. It was a disaster. I was a bad parent, a bad partner, and a bad student all at once. The instructor told me to *block the hour* — no study, no exam talk, just family. I resisted for two weeks. When I finally did it, my evening study sessions got dramatically more productive because I came to them rested instead of resentful.',
      },
      { kind: 'heading', level: 2, text: '8:00 PM — the cohort call' },
      {
        kind: 'paragraph',
        text:
          'Office hours, Tuesday and Thursday. Forty of us on a Zoom. Three instructor walkthroughs of items that tripped the cohort up. Slack chatter the whole time. It is the part I would not have known to ask for, and it is the part that has made the program work for me. I am not the only one struggling with maternal-newborn. I am not the only one who feels behind. The cohort is a corrective for the isolation that wrecks a lot of solo NCLEX preps.',
      },
      {
        kind: 'paragraph',
        text:
          'The instructor walkthroughs are good but the Slack chatter during them is better. When someone in cohort breaks down what they were thinking on a question, even if they got it wrong, I learn more from that than from the rationale in the answer key. The rationale tells me the right answer. The peer breakdown tells me how a person *got* to the wrong answer — which is the more useful data, because I almost certainly got there the same way.',
      },
      { kind: 'heading', level: 2, text: '9:30 PM — the regret question' },
      {
        kind: 'paragraph',
        text:
          'Back to the question from lunch. By now I have usually figured out the trap. Tonight\'s was about identifying which lab value to call the provider about — I picked the wrong abnormal value because I focused on the most dramatic deviation. The right answer was the value most likely to indicate immediate harm. I have made this mistake three times in three weeks. I am putting it on a post-it on the bathroom mirror.',
      },
      {
        kind: 'paragraph',
        text:
          'Then I do six related questions on the same skill — recognising which abnormal value to escalate. By the third one I am answering them correctly without thinking. That is what the post-it is for: I want this skill to be reflexive by the time I sit the actual exam.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'cohort-urgency',
          headline: 'Next cohort starts soon',
          subline: 'Live office hours twice a week. Capped at 40 students.',
          cohorts: [
            { startDate: 'May 27', label: 'NCLEX-RN — Cohort 26-E', status: 'open' },
            { startDate: 'Jun 10', label: 'NCLEX-RN — Cohort 26-F', status: 'filling' },
            { startDate: 'Jun 24', label: 'NCLEX-PN — Cohort 26-A', status: 'few-left' },
            { startDate: 'Jul 15', label: 'NCLEX-RN — Cohort 26-G', status: 'open' },
          ],
          cta: { label: 'Hold your seat', href: '/nclex-rn' },
        },
      },
      {
        kind: 'paragraph',
        text:
          'The cohort dates are real and the seats are finite, which is the part most people balk at when they are deciding whether to commit. Here is the part that exists for exactly that worry — the policy is short, the wording is plain, and there is no rebuttal call.',
      },
      {
        kind: 'banner',
        banner: {
          kind: 'pass-guarantee',
          headline: 'Cancel anytime. 30-day money-back.',
          italicAccent: 'No claims process.',
          body:
            'Try Intense PREP or Sure PASS for 30 days. If the cohort is not working for you, email refunds@testavia.com and you are out — no clawback, no completion gotchas, no rebuttal call.',
          proofPoints: [
            '30-day window',
            'Email-only refund',
            'No clawback after',
          ],
          cta: { label: 'Read the guarantee', href: '/refund' },
        },
      },
      { kind: 'heading', level: 2, text: '10:30 PM — done for the day' },
      {
        kind: 'paragraph',
        text:
          'I stop. I want to push through another set; the instructor says do not. The data says that the marginal hour after 10:30 PM degrades the quality of the next morning\'s twenty NGNs more than it adds in tonight\'s practice. I do not entirely believe the data but I trust the instructor, so I stop.',
      },
      {
        kind: 'paragraph',
        text:
          'In bed by eleven. I do not look at my phone. I have a cohort group text that goes off all evening and I have learned to leave it muted after 10 PM. The cohort will still be there in the morning. Whatever question someone is panicking about at 11:47 PM can wait.',
      },
      { kind: 'heading', level: 2, text: 'What I would tell myself in week one' },
      {
        kind: 'paragraph',
        text:
          'Three things. First, *the curriculum works*. I doubted it in week two and almost dropped to a self-study product because the cohort pace felt slow. The pace is deliberate. The slow weeks are setup for the harder weeks; if you rush through the foundation, week four breaks you.',
      },
      {
        kind: 'paragraph',
        text:
          'Second, *the cohort is the product*. I thought I was paying for the content. The content is good but the content is available cheaper elsewhere. What you cannot buy elsewhere is forty people in roughly the same place as you, on the same schedule, talking honestly about what is not working. That is the asset.',
      },
      {
        kind: 'paragraph',
        text:
          'Third, *the discomfort is the work*. Week three made me cry. Week four made me angry. The questions got harder because I was getting better, and getting better in this kind of high-stakes prep does not feel like getting better — it feels like the test getting meaner. By week six, when I sat for real, the actual NCLEX felt easier than week four had. That is not a coincidence. That is what the program was building.',
      },
      {
        kind: 'paragraph',
        text:
          'I passed in 76 questions on a Friday morning. I cried in the car afterwards, but a different kind of crying than week three.',
      },
    ],
  },
] as const;

/**
 * Compute reading time from blocks at module-init time so we never trust a
 * hand-edited number to be correct. Also runs the editorial validator so
 * stacked banners (and any future rules) throw on import — not at render.
 */
export const MOCK_BLOG_POSTS: readonly BlogPost[] = RAW_POSTS.map((post) => {
  validatePostBlocks(post.blocks, post.slug);
  return {
    ...post,
    readingMinutes: computeReadingMinutes(post.blocks),
  };
});

/**
 * Lightweight projection for listing surfaces. Excludes the `blocks` array
 * so card grids stay payload-cheap.
 */
export const MOCK_BLOG_CARDS: readonly BlogPostCard[] = MOCK_BLOG_POSTS.map(
  (post): BlogPostCard => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    publishedAt: post.publishedAt,
    readingMinutes: post.readingMinutes,
    categorySlug: post.categorySlug,
    authorSlug: post.authorSlug,
    coverImage: post.coverImage,
    featured: post.featured,
  }),
);
