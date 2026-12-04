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

function ensurePeriod(text: string): string {
  const t = text.trim();
  if (!t) return '';
  return /[.!?]$/.test(t) ? t : `${t}.`;
}

function lowerLead(text: string): string {
  const t = text.trim();
  if (!t) return '';
  // Preserve acronyms/proper names starting with two uppercase letters
  if (/^[A-Z]{2,}/.test(t)) return t;
  return t.charAt(0).toLowerCase() + t.slice(1);
}

function pickFourOptions(
  correct: string,
  pool: string[],
  seed: string
): { options: [string, string, string, string]; correctIndex: number } {
  const uniqueDistractors = Array.from(
    new Set(pool.filter((item) => item !== correct && item.trim().length > 0))
  );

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

export interface ChapterTargets {
  mcq?: number;
  short?: number;
  long?: number;
  case?: number;
}

export function expandChapterWithFacts(
  base: Chapter,
  facts: ChapterFact[],
  targetConfig: number | ChapterTargets = 44
): Chapter {
  const targetMcq =
    typeof targetConfig === 'number' ? targetConfig : (targetConfig.mcq ?? 44);
  const targetShort =
    typeof targetConfig === 'number' ? 40 : (targetConfig.short ?? 40);
  const targetLong =
    typeof targetConfig === 'number' ? 40 : (targetConfig.long ?? 40);
  const targetCase =
    typeof targetConfig === 'number' ? 40 : (targetConfig.case ?? 40);

  const conceptPool = facts.map((f) => f.concept);
  const keyFactPool = facts.map((f) => f.keyFact);
  const detailPool = facts.map((f) => f.detail);

  // 1. Expand MCQs to targetMcq clean, direct questions
  const mcqs: McqQuestion[] = [...base.mcqs];
  let mcqCounter = 0;

  // Pattern A: Direct identification of term/concept from key fact
  for (let i = 0; i < facts.length && mcqs.length < targetMcq; i++) {
    const f = facts[i];
    const { options, correctIndex } = pickFourOptions(
      f.concept,
      conceptPool,
      `${base.id}-mcq-a-${i}`
    );
    const yr = f.yearTag ?? YEARS[(i + base.chapterNumber) % YEARS.length];
    mcqs.push({
      id: `${base.id}-gen-mcq-${++mcqCounter}`,
      question: `Which term or event matches this description: "${f.keyFact}"?`,
      options,
      correctIndex,
      explanation: `${f.concept}: ${ensurePeriod(f.detail)}`,
      year: i % 2 === 0 ? yr : undefined,
      setCode: i % 2 === 0 ? `CBSE ${yr} Practice Bank` : undefined,
    });
  }

  // Pattern B: Direct statement check for a concept
  for (let i = 0; i < facts.length && mcqs.length < targetMcq; i++) {
    const f = facts[i];
    const { options, correctIndex } = pickFourOptions(
      f.keyFact,
      keyFactPool,
      `${base.id}-mcq-b-${i}`
    );
    mcqs.push({
      id: `${base.id}-gen-mcq-${++mcqCounter}`,
      question: `Which statement is correct about ${f.concept}?`,
      options,
      correctIndex,
      explanation: `${ensurePeriod(f.detail)} ${ensurePeriod(f.significance)}`,
    });
  }

  // Pattern C: Clean Assertion-Reason MCQs
  for (let i = 0; i < facts.length && mcqs.length < targetMcq; i++) {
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
        ? `Assertion (A): ${f.concept} is a key part of ${f.category}. Reason (R): ${ensurePeriod(f.significance)}`
        : `Assertion (A): ${f.concept} is an important topic in ${f.category}. Reason (R): ${nextF.keyFact} is the definition of ${f.concept}.`,
      options: arOptions,
      correctIndex: isMatch ? 0 : 2,
      explanation: isMatch
        ? `Both A and R are true. ${ensurePeriod(f.detail)}`
        : `A is true, but R is false because "${nextF.keyFact}" describes ${nextF.concept}, not ${f.concept}.`,
      year: YEARS[(i + 2) % YEARS.length],
      setCode: `CBSE ${YEARS[(i + 2) % YEARS.length]} Competency`,
    });
  }

  // Pattern D: Direct explanation match
  for (let i = 0; i < facts.length && mcqs.length < targetMcq; i++) {
    const f = facts[i];
    const { options, correctIndex } = pickFourOptions(
      f.detail,
      detailPool,
      `${base.id}-mcq-d-${i}`
    );
    mcqs.push({
      id: `${base.id}-gen-mcq-${++mcqCounter}`,
      question: `Which point correctly explains ${f.concept}?`,
      options,
      correctIndex,
      explanation: `${f.concept}: ${ensurePeriod(f.keyFact)}`,
    });
  }

  // 2. Expand Short Answers (2M / 3M) with simple point-wise answers
  const shortAnswers: SubjectiveQuestion[] = [...base.shortAnswers];
  let saCounter = 0;

  for (let i = 0; i < facts.length && shortAnswers.length < targetShort; i++) {
    const f = facts[i];
    const yr = f.yearTag ?? YEARS[(i + 1) % YEARS.length];
    shortAnswers.push({
      id: `${base.id}-gen-sa-${++saCounter}`,
      marks: i % 3 === 0 ? 2 : 3,
      year: i % 2 === 0 ? yr : undefined,
      setCode: i % 2 === 0 ? `CBSE ${yr} Chapter Bank` : undefined,
      topicTag: f.category,
      question: `What is ${f.concept}? Write its key points and importance.`,
      answerPoints: [
        `Meaning: ${ensurePeriod(f.keyFact)}`,
        `Key Fact: ${ensurePeriod(f.detail)}`,
        `Importance: ${ensurePeriod(f.significance)}`,
      ],
    });
  }

  for (let i = 0; i < facts.length && shortAnswers.length < targetShort; i++) {
    const f1 = facts[i];
    const f2 = facts[(i + 3) % facts.length];
    shortAnswers.push({
      id: `${base.id}-gen-sa-${++saCounter}`,
      marks: 3,
      topicTag: `${f1.category} & ${f2.category}`,
      question: `Write three points showing the difference between ${f1.concept} and ${f2.concept}.`,
      answerPoints: [
        `${f1.concept}: ${ensurePeriod(f1.keyFact)}`,
        `${f2.concept}: ${ensurePeriod(f2.keyFact)}`,
        `Main Difference: ${f1.concept} deals with ${f1.category.toLowerCase()}, while ${f2.concept} relates to ${f2.category.toLowerCase()}.`,
      ],
    });
  }

  for (let i = 0; i < facts.length && shortAnswers.length < targetShort; i++) {
    const f = facts[i];
    shortAnswers.push({
      id: `${base.id}-gen-sa-${++saCounter}`,
      marks: 2,
      topicTag: f.category,
      question: `Write a short note on ${f.concept}.`,
      answerPoints: [
        `Main Idea: ${ensurePeriod(f.keyFact)}`,
        `Impact: ${ensurePeriod(f.significance)}`,
      ],
    });
  }

  // 3. Expand Long Answers (5M) with clear 5-point answers in simple English
  const longAnswers: SubjectiveQuestion[] = [...base.longAnswers];
  let laCounter = 0;

  for (let i = 0; i < facts.length && longAnswers.length < targetLong; i++) {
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
      question: `Explain ${f1.concept} and how it connects with ${f2.concept} and ${f3.concept}.`,
      answerPoints: [
        `Meaning (${f1.concept}): ${ensurePeriod(f1.keyFact)}`,
        `Main Detail: ${ensurePeriod(f1.detail)}`,
        `Effect: ${ensurePeriod(f1.significance)}`,
        `Link with ${f2.concept}: ${ensurePeriod(f2.keyFact)}`,
        `Link with ${f3.concept}: ${ensurePeriod(f3.keyFact)}`,
      ],
    });
  }

  for (let i = 0; i < facts.length && longAnswers.length < targetLong; i++) {
    const f1 = facts[i];
    const f2 = facts[(i + 4) % facts.length];
    const f3 = facts[(i + 7) % facts.length];
    longAnswers.push({
      id: `${base.id}-gen-la-${++laCounter}`,
      marks: 5,
      topicTag: f1.category,
      question: `"${f1.keyFact}." Explain this statement in five simple points.`,
      answerPoints: [
        `Topic Overview: ${f1.concept} is an important part of ${f1.category}.`,
        `Key Fact: ${ensurePeriod(f1.detail)}`,
        `Result: ${ensurePeriod(f1.significance)}`,
        `Supporting Example (${f2.concept}): ${ensurePeriod(f2.keyFact)}`,
        `Additional Point (${f3.concept}): ${ensurePeriod(f3.keyFact)}`,
      ],
    });
  }

  for (let i = 0; i < facts.length && longAnswers.length < targetLong; i++) {
    const f = facts[i];
    const fNext = facts[(i + 5) % facts.length];
    longAnswers.push({
      id: `${base.id}-gen-la-${++laCounter}`,
      marks: 5,
      topicTag: f.category,
      question: `Describe the main features and importance of ${f.concept}.`,
      answerPoints: [
        `Introduction: ${f.concept} comes under ${f.category}.`,
        `Core Point: ${ensurePeriod(f.keyFact)}`,
        `Explanation: ${ensurePeriod(f.detail)}`,
        `Importance: ${ensurePeriod(f.significance)}`,
        `Related Development (${fNext.concept}): ${ensurePeriod(fNext.detail)}`,
      ],
    });
  }

  // 4. Expand Case-Based Questions (4M) with clear passages and crisp answers
  const caseBased: CaseBasedQuestion[] = [...base.caseBased];
  let cbCounter = 0;

  for (let i = 0; i < facts.length && caseBased.length < targetCase; i++) {
    const f1 = facts[i];
    const f2 = facts[(i + 2) % facts.length];
    const yr = YEARS[(i + 1) % YEARS.length];
    caseBased.push({
      id: `${base.id}-gen-cb-${++cbCounter}`,
      title: `Case Study: ${f1.concept} & ${f2.concept}`,
      year: i % 3 === 0 ? yr : undefined,
      setCode: i % 3 === 0 ? `CBSE ${yr} Case Bank` : undefined,
      passage: `${f1.concept} refers to ${lowerLead(ensurePeriod(f1.keyFact))} ${ensurePeriod(f1.detail)} Alongside this, ${f2.concept} explains ${lowerLead(ensurePeriod(f2.keyFact))} Together, both show why ${lowerLead(ensurePeriod(f1.significance))}`,
      subQuestions: [
        {
          label: '(a)',
          question: `What is ${f1.concept} according to the passage?`,
          marks: 1,
          answer: ensurePeriod(f1.keyFact),
        },
        {
          label: '(b)',
          question: `What does ${f2.concept} highlight?`,
          marks: 1,
          answer: ensurePeriod(f2.keyFact),
        },
        {
          label: '(c)',
          question: `Give two points on the importance of ${f1.concept} and ${f2.concept}.`,
          marks: 2,
          answer: `${f1.concept}: ${ensurePeriod(f1.significance)}; ${f2.concept}: ${ensurePeriod(f2.significance)}`,
        },
      ],
    });
  }

  for (let i = 0; i < facts.length && caseBased.length < targetCase; i++) {
    const f1 = facts[i];
    const f2 = facts[(i + 6) % facts.length];
    caseBased.push({
      id: `${base.id}-gen-cb-${++cbCounter}`,
      title: `Source Extract: ${f1.concept}`,
      passage: `Under ${f1.category}, ${ensurePeriod(f1.detail)} Similarly, under ${f2.category}, ${ensurePeriod(f2.detail)} As a result, ${lowerLead(ensurePeriod(f1.significance))} Meanwhile, ${lowerLead(ensurePeriod(f2.significance))}`,
      subQuestions: [
        {
          label: '(a)',
          question: `Which topic group does ${f1.concept} belong to?`,
          marks: 1,
          answer: f1.category,
        },
        {
          label: '(b)',
          question: `Write one main fact about ${f2.concept}.`,
          marks: 1,
          answer: ensurePeriod(f2.keyFact),
        },
        {
          label: '(c)',
          question: `Write two key points from this passage about ${f1.concept} and ${f2.concept}.`,
          marks: 2,
          answer: `${f1.concept}: ${ensurePeriod(f1.keyFact)}; ${f2.concept}: ${ensurePeriod(f2.keyFact)}`,
        },
      ],
    });
  }

  for (let i = 0; i < facts.length && caseBased.length < targetCase; i++) {
    const f1 = facts[i];
    const f2 = facts[(i + 9) % facts.length];
    caseBased.push({
      id: `${base.id}-gen-cb-${++cbCounter}`,
      title: `Reading Source: ${f1.concept}`,
      passage: `${f1.concept} is an important topic in ${base.title}. ${ensurePeriod(f1.detail)} It is closely linked to ${f2.concept}, where ${lowerLead(ensurePeriod(f2.detail))}`,
      subQuestions: [
        {
          label: '(a)',
          question: `Define ${f1.concept} in one simple sentence.`,
          marks: 1,
          answer: ensurePeriod(f1.keyFact),
        },
        {
          label: '(b)',
          question: `Why is ${f1.concept} important?`,
          marks: 1,
          answer: ensurePeriod(f1.significance),
        },
        {
          label: '(c)',
          question: `State two points about ${f2.concept} from the source.`,
          marks: 2,
          answer: `Meaning: ${ensurePeriod(f2.keyFact)}; Importance: ${ensurePeriod(f2.significance)}`,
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
