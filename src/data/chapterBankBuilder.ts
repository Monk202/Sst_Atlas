import {
  BoardYear,
  CaseBasedQuestion,
  Chapter,
  McqQuestion,
  SubjectiveQuestion,
} from '../types/sst';

export interface ChapterFact {
  concept: string;
  keyFact: string;
  category: string;
  detail: string;
  significance: string;
  yearTag?: BoardYear;
}

const YEARS: BoardYear[] = [2026, 2025, 2024, 2023, 2022];

function deterministicHash(seed: string): number {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

function pickFourOptions(
  correct: string,
  pool: string[],
  seed: string
): { options: [string, string, string, string]; correctIndex: number } {
  const uniqueDistractors = Array.from(
    new Set(pool.filter((item) => item !== correct && item.trim().length > 0))
  );

  // Pad deterministically if pool is small (never happens with 16+ facts, but safe)
  while (uniqueDistractors.length < 3) {
    uniqueDistractors.push(`None of the above (${uniqueDistractors.length + 1})`);
  }

  const h = deterministicHash(seed);
  const offset = h % uniqueDistractors.length;
  const chosenDistractors: string[] = [];
  for (let i = 0; i < 3; i++) {
    chosenDistractors.push(uniqueDistractors[(offset + i) % uniqueDistractors.length]);
  }

  const correctIndex = h % 4;
  const options: string[] = [];
  let dIdx = 0;
  for (let i = 0; i < 4; i++) {
    if (i === correctIndex) {
      options.push(correct);
    } else {
      options.push(chosenDistractors[dIdx++]);
    }
  }

  return {
    options: options as [string, string, string, string],
    correctIndex,
  };
}

export function expandChapterWithFacts(
  base: Chapter,
  facts: ChapterFact[],
  targetPerType = 44
): Chapter {
  const conceptPool = facts.map((f) => f.concept);
  const keyFactPool = facts.map((f) => f.keyFact);
  const detailPool = facts.map((f) => f.detail);

  // 1. Expand MCQs to 44+ unique questions
  const mcqs: McqQuestion[] = [...base.mcqs];
  let mcqCounter = 0;

  // Pattern A: Concept -> KeyFact identification
  for (let i = 0; i < facts.length && mcqs.length < targetPerType; i++) {
    const f = facts[i];
    const { options, correctIndex } = pickFourOptions(
      f.concept,
      conceptPool,
      `${base.id}-mcq-a-${i}`
    );
    const yr = f.yearTag ?? YEARS[(i + base.chapterNumber) % YEARS.length];
    mcqs.push({
      id: `${base.id}-gen-mcq-${++mcqCounter}`,
      question: `In the context of "${base.title}", which concept or term is directly associated with: "${f.keyFact}"?`,
      options,
      correctIndex,
      explanation: `${f.concept}: ${f.detail} (${f.significance})`,
      year: i % 2 === 0 ? yr : undefined,
      setCode: i % 2 === 0 ? `CBSE ${yr} Practice Bank` : undefined,
    });
  }

  // Pattern B: KeyFact identification from Concept
  for (let i = 0; i < facts.length && mcqs.length < targetPerType; i++) {
    const f = facts[i];
    const { options, correctIndex } = pickFourOptions(
      f.keyFact,
      keyFactPool,
      `${base.id}-mcq-b-${i}`
    );
    mcqs.push({
      id: `${base.id}-gen-mcq-${++mcqCounter}`,
      question: `Which statement accurately describes "${f.concept}" in NCERT Chapter ${base.chapterNumber} (${base.title})?`,
      options,
      correctIndex,
      explanation: `${f.detail} Significance: ${f.significance}`,
    });
  }

  // Pattern C: Significance / Assertion-Reason style MCQs
  for (let i = 0; i < facts.length && mcqs.length < targetPerType; i++) {
    const f = facts[i];
    const nextF = facts[(i + 1) % facts.length];
    const isMatch = i % 3 !== 2;
    const arOptions: [string, string, string, string] = [
      'Both A and R are true and R is the correct explanation of A',
      'Both A and R are true but R is not the correct explanation of A',
      'A is true but R is false',
      'A is false but R is true',
    ];
    mcqs.push({
      id: `${base.id}-gen-mcq-${++mcqCounter}`,
      isAssertionReason: true,
      question: isMatch
        ? `Assertion (A): ${f.concept} played a decisive role in ${base.title}. Reason (R): ${f.significance}`
        : `Assertion (A): ${f.concept} is an important part of ${f.category}. Reason (R): ${nextF.keyFact} solely defines ${f.concept}.`,
      options: arOptions,
      correctIndex: isMatch ? 0 : 2,
      explanation: isMatch
        ? `Both Assertion and Reason are accurate. ${f.detail}`
        : `Assertion (A) is true regarding ${f.concept}, whereas Reason (R) describes "${nextF.concept}" rather than "${f.concept}".`,
      year: YEARS[(i + 2) % YEARS.length],
      setCode: `CBSE ${YEARS[(i + 2) % YEARS.length]} Competency`,
    });
  }

  // Pattern D: Detail -> Category/Concept match if still under target
  for (let i = 0; i < facts.length && mcqs.length < targetPerType; i++) {
    const f = facts[i];
    const { options, correctIndex } = pickFourOptions(
      f.detail,
      detailPool,
      `${base.id}-mcq-d-${i}`
    );
    mcqs.push({
      id: `${base.id}-gen-mcq-${++mcqCounter}`,
      question: `Identify the NCERT explanation corresponding to "${f.concept}" (${f.category}):`,
      options,
      correctIndex,
      explanation: `${f.concept}: ${f.keyFact}. ${f.significance}`,
    });
  }

  // 2. Expand Short Answers (2M / 3M) to 40+ questions
  const shortAnswers: SubjectiveQuestion[] = [...base.shortAnswers];
  let saCounter = 0;

  for (let i = 0; i < facts.length && shortAnswers.length < 40; i++) {
    const f = facts[i];
    const yr = f.yearTag ?? YEARS[(i + 1) % YEARS.length];
    shortAnswers.push({
      id: `${base.id}-gen-sa-${++saCounter}`,
      marks: i % 3 === 0 ? 2 : 3,
      year: i % 2 === 0 ? yr : undefined,
      setCode: i % 2 === 0 ? `CBSE ${yr} Chapter Bank` : undefined,
      topicTag: f.category,
      question: `Explain the meaning and importance of "${f.concept}" in the context of ${base.title}.`,
      answerPoints: [
        `Definition / Core Idea: ${f.keyFact}.`,
        `Key Detail: ${f.detail}`,
        `NCERT Significance: ${f.significance}`,
      ],
    });
  }

  for (let i = 0; i < facts.length && shortAnswers.length < 40; i++) {
    const f1 = facts[i];
    const f2 = facts[(i + 3) % facts.length];
    shortAnswers.push({
      id: `${base.id}-gen-sa-${++saCounter}`,
      marks: 3,
      topicTag: `${f1.category} & ${f2.category}`,
      question: `How is "${f1.concept}" distinct from "${f2.concept}"? State two key points and one significance.`,
      answerPoints: [
        `${f1.concept}: ${f1.keyFact}. ${f1.detail}`,
        `${f2.concept}: ${f2.keyFact}. ${f2.detail}`,
        `Both remain crucial themes in "${base.title}" because ${f1.significance.toLowerCase()}`,
      ],
    });
  }

  for (let i = 0; i < facts.length && shortAnswers.length < 40; i++) {
    const f = facts[i];
    shortAnswers.push({
      id: `${base.id}-gen-sa-${++saCounter}`,
      marks: 2,
      topicTag: f.category,
      question: `Write a short note on "${f.concept}" with reference to ${base.ncertUnit}.`,
      answerPoints: [f.detail, f.significance],
    });
  }

  // 3. Expand Long Answers (5M) to 40+ questions
  const longAnswers: SubjectiveQuestion[] = [...base.longAnswers];
  let laCounter = 0;

  for (let i = 0; i < facts.length && longAnswers.length < 40; i++) {
    const f1 = facts[i];
    const f2 = facts[(i + 1) % facts.length];
    const f3 = facts[(i + 2) % facts.length];
    const yr = YEARS[(i + base.chapterNumber) % YEARS.length];

    longAnswers.push({
      id: `${base.id}-gen-la-${++laCounter}`,
      marks: 5,
      year: i % 3 === 0 ? yr : undefined,
      setCode: i % 3 === 0 ? `CBSE ${yr} Analytical` : undefined,
      topicTag: f1.category,
      question: `Analyse the role of "${f1.concept}" and related developments (${f2.concept}, ${f3.concept}) in shaping "${base.title}".`,
      answerPoints: [
        `Core Concept (${f1.concept}): ${f1.keyFact}.`,
        `Detailed Context: ${f1.detail}`,
        `Impact & Significance: ${f1.significance}`,
        `Related Factor (${f2.concept}): ${f2.detail} — ${f2.significance}`,
        `Broader Connection (${f3.concept}): ${f3.detail}`,
      ],
    });
  }

  for (let i = 0; i < facts.length && longAnswers.length < 40; i++) {
    const f1 = facts[i];
    const f2 = facts[(i + 4) % facts.length];
    const f3 = facts[(i + 7) % facts.length];
    longAnswers.push({
      id: `${base.id}-gen-la-${++laCounter}`,
      marks: 5,
      topicTag: `${f1.category} Review`,
      question: `"${f1.keyFact}" — Evaluate this statement in five points using examples from ${base.title}.`,
      answerPoints: [
        `Background: ${f1.detail}`,
        `Primary Outcome: ${f1.significance}`,
        `Supporting Evidence (${f2.concept}): ${f2.keyFact} — ${f2.detail}`,
        `Comparative Dimension (${f3.concept}): ${f3.keyFact} — ${f3.detail}`,
        `Conclusion: Together, these processes shaped the core NCERT learning outcomes of Chapter ${base.chapterNumber}.`,
      ],
    });
  }

  for (let i = 0; i < facts.length && longAnswers.length < 40; i++) {
    const f = facts[i];
    const fNext = facts[(i + 5) % facts.length];
    longAnswers.push({
      id: `${base.id}-gen-la-${++laCounter}`,
      marks: 5,
      topicTag: f.category,
      question: `Examine the causes, key features, and long-term outcomes of "${f.concept}" in ${base.title}.`,
      answerPoints: [
        `Introduction: ${f.concept} is a central topic in ${base.title} (${f.category}).`,
        `Key Principle: ${f.keyFact}.`,
        `Elaboration: ${f.detail}`,
        `Historical / Contemporary Relevance: ${f.significance}`,
        `Interlinked Theme (${fNext.concept}): ${fNext.detail}`,
      ],
    });
  }

  // 4. Expand Case-Based Questions (4M) to 40 questions
  const caseBased: CaseBasedQuestion[] = [...base.caseBased];
  let cbCounter = 0;

  for (let i = 0; i < facts.length && caseBased.length < 40; i++) {
    const f1 = facts[i];
    const f2 = facts[(i + 2) % facts.length];
    const yr = YEARS[(i + 1) % YEARS.length];
    caseBased.push({
      id: `${base.id}-gen-cb-${++cbCounter}`,
      title: `Source Study: ${f1.concept} & ${f2.concept}`,
      year: i % 3 === 0 ? yr : undefined,
      setCode: i % 3 === 0 ? `CBSE ${yr} Case Bank` : undefined,
      passage: `In studying "${base.title}", ${f1.concept} stands out because ${f1.keyFact.toLowerCase()}. ${f1.detail} Alongside this, ${f2.concept} highlights how ${f2.keyFact.toLowerCase()}. Understanding both developments clarifies why ${f1.significance.toLowerCase()}`,
      subQuestions: [
        {
          label: '(a)',
          question: `What is the central idea behind "${f1.concept}" as stated in the passage?`,
          marks: 1,
          answer: f1.keyFact,
        },
        {
          label: '(b)',
          question: `Identify the related theme mentioned alongside ${f1.concept} and its focus.`,
          marks: 1,
          answer: `${f2.concept}: ${f2.keyFact}.`,
        },
        {
          label: '(c)',
          question: `Explain the significance of ${f1.concept} and ${f2.concept} for NCERT Class 10 SST.`,
          marks: 2,
          answer: `${f1.significance} Additionally, ${f2.significance}`,
        },
      ],
    });
  }

  for (let i = 0; i < facts.length && caseBased.length < 40; i++) {
    const f1 = facts[i];
    const f2 = facts[(i + 6) % facts.length];
    caseBased.push({
      id: `${base.id}-gen-cb-${++cbCounter}`,
      title: `Applied Extract: ${f1.category} — ${f1.concept}`,
      passage: `Students examining "${f1.category}" in ${base.title} observe that ${f1.detail} Furthermore, ${f2.detail} Policy makers and historians note that ${f1.significance} Meanwhile, ${f2.significance}`,
      subQuestions: [
        {
          label: '(a)',
          question: `Which NCERT category does "${f1.concept}" belong to in this extract?`,
          marks: 1,
          answer: f1.category,
        },
        {
          label: '(b)',
          question: `State one factual detail about "${f2.concept}" from the extract.`,
          marks: 1,
          answer: f2.keyFact,
        },
        {
          label: '(c)',
          question: `Summarise how "${f1.concept}" and "${f2.concept}" connect within ${base.title}.`,
          marks: 2,
          answer: `${f1.keyFact}, while ${f2.keyFact.toLowerCase()} Both illustrate key patterns tested in CBSE competency assessments.`,
        },
      ],
    });
  }

  for (let i = 0; i < facts.length && caseBased.length < 40; i++) {
    const f1 = facts[i];
    const f2 = facts[(i + 9) % facts.length];
    caseBased.push({
      id: `${base.id}-gen-cb-${++cbCounter}`,
      title: `Competency Vignette: ${f1.concept}`,
      passage: `Within Class 10 NCERT unit "${base.ncertUnit}", "${f1.concept}" remains a recurring board examination focus. Specifically, ${f1.detail} Experts also connect this with "${f2.concept}", noting that ${f2.detail}`,
      subQuestions: [
        {
          label: '(a)',
          question: `Define "${f1.concept}" in one concise sentence.`,
          marks: 1,
          answer: f1.keyFact,
        },
        {
          label: '(b)',
          question: `Why is "${f1.concept}" considered significant in ${base.title}?`,
          marks: 1,
          answer: f1.significance,
        },
        {
          label: '(c)',
          question: `Explain two key points about "${f2.concept}" described in the vignette.`,
          marks: 2,
          answer: `${f2.keyFact}. ${f2.significance}`,
        },
      ],
    });
  }

  return {
    ...base,
    mcqs,
    shortAnswers,
    longAnswers,
    caseBased,
  };
}
