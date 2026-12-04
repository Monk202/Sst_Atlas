import { Chapter } from '../types/sst';

export const POLSCI_CHAPTERS: Chapter[] = [
  {
    id: 'pol-1',
    bookId: 'polsci',
    chapterNumber: 1,
    title: 'Power Sharing',
    ncertUnit: 'Democratic Politics – II',
    summary:
      'Compares power-sharing models in Belgium and Sri Lanka, explains prudential and moral reasons for power sharing, and outlines the four major forms of power sharing in modern democracies.',
    keyTopics: [
      'Belgium Ethnic Composition & Accommodation',
      'Majoritarianism in Sri Lanka (1956 Act)',
      'Prudential vs Moral Reasons',
      'Horizontal & Vertical Power Sharing',
      'Social Groups & Coalition Governments',
    ],
    mcqs: [
      {
        id: 'pol-1-mcq-1',
        question: 'Which language was recognised as the only official language of Sri Lanka by the Act of 1956?',
        options: ['Tamil', 'Sinhala', 'English', 'Pali'],
        correctIndex: 1,
        explanation:
          'In 1956, Sri Lanka passed an Act recognising Sinhala as the only official language, disregarding Tamil and triggering ethnic alienation.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
      },
      {
        id: 'pol-1-mcq-2',
        question: 'In Belgium, what was the third kind of government elected by people belonging to one language community (Dutch, French, or German)?',
        options: [
          'Provincial Government',
          'Community Government',
          'Municipal Council',
          'Federal Senate',
        ],
        correctIndex: 1,
        explanation:
          'Belgium created a unique "Community Government" elected by speakers of one language community to decide cultural, educational, and language matters.',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/2/1',
      },
      {
        id: 'pol-1-mcq-3',
        question: 'Which of the following is an example of horizontal distribution of power?',
        options: [
          'Central, State, and Local Governments',
          'Legislature, Executive, and Judiciary',
          'Coalition Government of two parties',
          'Reserved constituencies for minorities',
        ],
        correctIndex: 1,
        explanation:
          'Horizontal power sharing divides authority among organs placed at the same level — Legislature, Executive, and Judiciary — creating checks and balances.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'pol-1-sa-1',
        marks: 3,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/2/1',
        topicTag: 'Prudential & Moral Reasons',
        question: 'Distinguish between prudential and moral reasons for power sharing.',
        answerPoints: [
          'Prudential reasons stress that power sharing brings better outcomes by reducing the possibility of conflict between social groups and ensuring political stability.',
          'Moral reasons emphasise that the very act of power sharing is valuable because a democratic rule involves sharing power with those affected by its exercise.',
          'In short, prudential focuses on practical stability while moral reflects the true spirit of democracy.',
        ],
      },
      {
        id: 'pol-1-sa-2',
        marks: 3,
        year: 2023,
        setCode: 'CBSE 2023 Set 32/4/1',
        topicTag: 'Belgian Model',
        question: 'State any three key elements of the Belgian power-sharing model.',
        answerPoints: [
          'The Constitution prescribes an equal number of Dutch- and French-speaking ministers in the central government.',
          'Many powers of the central government were transferred to state governments, which are not subordinate to the Centre.',
          'Brussels has a separate government in which both linguistic communities enjoy equal representation, alongside a Community Government for cultural/educational issues.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'pol-1-la-1',
        marks: 5,
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
        topicTag: 'Forms of Power Sharing',
        question: 'Explain the four main forms of power sharing practised in modern democracies with suitable examples.',
        answerPoints: [
          'Horizontal distribution: Power is shared among different organs of government (Legislature, Executive, Judiciary) ensuring checks and balances.',
          'Vertical (Federal) distribution: Power is shared among governments at different levels — Union, State, and Local Panchayats/Municipalities.',
          'Power sharing among social groups: Religious and linguistic groups share power, e.g., Community Government in Belgium or reserved constituencies in India.',
          'Power sharing among political parties and pressure groups: Coalition governments share ministerial power across allied parties, while interest groups influence policy.',
          'Together, these four forms prevent concentration of power in one person or group and keep democracy accountable.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'pol-1-case-1',
        title: 'Majoritarianism and Alienation in Sri Lanka',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/2/1',
        passage:
          'Following independence in 1948, Sri Lanka’s democratically elected government adopted a series of majoritarian policies to establish Sinhala supremacy. State policies favoured Sinhala applicants for university positions and government jobs, and a new constitution stipulated that the state would protect and foster Buddhism. Gradually, Sri Lankan Tamils felt that none of the major political parties were sensitive to their language and culture.',
        subQuestions: [
          {
            label: '(a)',
            question: 'In which year did Sri Lanka emerge as an independent nation?',
            marks: 1,
            answer: '1948.',
          },
          {
            label: '(b)',
            question: 'Which religion was given special state protection under the Sri Lankan constitution?',
            marks: 1,
            answer: 'Buddhism.',
          },
          {
            label: '(c)',
            question: 'What were the long-term political consequences of majoritarianism in Sri Lanka?',
            marks: 2,
            answer:
              'Relations between the Sinhala and Tamil communities strained deeply, leading to demands for regional autonomy, an independent Tamil Eelam, and a devastating civil war.',
          },
        ],
      },
    ],
  },
  {
    id: 'pol-2',
    bookId: 'polsci',
    chapterNumber: 2,
    title: 'Federalism',
    ncertUnit: 'Democratic Politics – II',
    summary:
      'Defines federalism, contrasts "Coming Together" and "Holding Together" federations, details India’s three legislative lists, linguistic states, language policy, and 1992 Panchayati Raj decentralisation.',
    keyTopics: [
      'Key Features of Federalism',
      'Coming Together vs Holding Together Federations',
      'Union, State, and Concurrent Lists',
      'Linguistic States & Language Policy',
      '1992 Constitutional Amendment & Local Government',
    ],
    mcqs: [
      {
        id: 'pol-2-mcq-1',
        question: 'Which of the following subjects falls under the Concurrent List of the Indian Constitution?',
        options: ['Defence', 'Police', 'Education', 'Banking'],
        correctIndex: 2,
        explanation:
          'Education, forests, trade unions, marriage, adoption, and succession are in the Concurrent List where both Union and State governments can legislate.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
      },
      {
        id: 'pol-2-mcq-2',
        question: 'Which country is an example of a "Coming Together" federation?',
        options: ['India', 'Belgium', 'Spain', 'Switzerland'],
        correctIndex: 3,
        explanation:
          'USA, Switzerland, and Australia are Coming Together federations where independent states unite while retaining equal power.',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/1/1',
      },
      {
        id: 'pol-2-mcq-3',
        question: 'What proportion of seats in Panchayats and Municipalities is constitutionally reserved for women in India?',
        options: ['One-fourth', 'One-third', 'Half', 'One-fifth'],
        correctIndex: 1,
        explanation:
          'Under the 1992 Constitutional Amendment, at least one-third of all positions in local self-governments are reserved for women.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'pol-2-sa-1',
        marks: 3,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/3/1',
        topicTag: 'Union, State & Concurrent Lists',
        question: 'Describe the three-fold distribution of legislative powers between the Union and State Governments in India.',
        answerPoints: [
          'Union List: Includes subjects of national importance like defence, foreign affairs, banking, and currency; only the Union Government makes laws.',
          'State List: Contains subjects of state and local importance like police, trade, agriculture, and irrigation; State Governments legislate.',
          'Concurrent List: Includes subjects of common interest like education, forest, and marriage; both can make laws, with Union law prevailing in case of conflict.',
        ],
      },
      {
        id: 'pol-2-sa-2',
        marks: 3,
        year: 2025,
        setCode: 'CBSE 2025 Set 32/2/1',
        topicTag: 'Language Policy',
        question: 'How has India’s language policy strengthened the spirit of federalism?',
        answerPoints: [
          'India did not declare any national language; Hindi was identified as the official language alongside 22 Scheduled Languages in the Eighth Schedule.',
          'States have their own official languages in which most state government work takes place.',
          'The Centre cautiously agreed to continue English alongside Hindi for official purposes, preventing linguistic conflict.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'pol-2-la-1',
        marks: 5,
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
        topicTag: 'Decentralisation 1992',
        question: 'Explain five major constitutional steps taken in 1992 to make the third tier of democracy in India more powerful and effective.',
        answerPoints: [
          'It became constitutionally mandatory to hold regular elections to local government bodies every five years.',
          'Seats were reserved in elected bodies and executive heads for Scheduled Castes, Scheduled Tribes, and Other Backward Classes.',
          'At least one-third of all positions were reserved for women.',
          'An independent State Election Commission was created in every state to conduct Panchayat and municipal elections.',
          'State governments were required to share some powers and revenue sources with local government bodies.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'pol-2-case-1',
        title: 'Creation of Linguistic States in India',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/3/1',
        passage:
          'The reorganisation of states along linguistic lines was the first major test of democratic politics in independent India. Many national leaders initially feared that creating states based on language would weaken national unity. However, actual experience proved the reverse: forming linguistic states made administration smoother and united the country more deeply.',
        subQuestions: [
          {
            label: '(a)',
            question: 'Why did some national leaders initially hesitate to form linguistic states?',
            marks: 1,
            answer: 'They feared it might foster regionalism and lead to the disintegration of the country.',
          },
          {
            label: '(b)',
            question: 'Name two states created to recognise differences based on culture, ethnicity, or geography rather than language.',
            marks: 1,
            answer: 'Nagaland, Uttarakhand, or Jharkhand.',
          },
          {
            label: '(c)',
            question: 'What positive impact did linguistic reorganisation have on Indian democracy?',
            marks: 2,
            answer:
              'It respected regional aspirations, made governance and administration easier in local languages, and actually strengthened national unity.',
          },
        ],
      },
    ],
  },
  {
    id: 'pol-3',
    bookId: 'polsci',
    chapterNumber: 3,
    title: 'Gender, Religion and Caste',
    ncertUnit: 'Democratic Politics – II',
    summary:
      'Examines gender division and women’s political representation, secularism vs communalism in politics, and the interaction of caste with electoral politics in India.',
    keyTopics: [
      'Sexual Division of Labour & Literacy Gap',
      'Women’s Reservation Act (Nari Shakti Vandan Adhiniyam)',
      'Communalism & Secular State Features',
      'Caste Inequalities & Urbanisation',
      'Caste in Politics vs Politics in Caste',
    ],
    mcqs: [
      {
        id: 'pol-3-mcq-1',
        question: 'Which Act provides that equal wages should be paid for equal work regardless of gender?',
        options: [
          'Minimum Wages Act',
          'Equal Remuneration Act, 1976',
          'Factories Act, 1948',
          'Right to Equality Act',
        ],
        correctIndex: 1,
        explanation:
          'The Equal Remuneration Act of 1976 mandates equal wages for men and women performing equal work.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
      },
      {
        id: 'pol-3-mcq-2',
        question: 'Which of the following proves that India is a secular state?',
        options: [
          'Official status is granted to the majority religion',
          'There is no official religion for the Indian state',
          'Religious communities cannot run educational institutions',
          'Only religious leaders may contest elections',
        ],
        correctIndex: 1,
        explanation:
          'The Indian Constitution provides no official religion, guarantees freedom to profess, practice, and propagate any religion, and bans religious discrimination.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
      },
      {
        id: 'pol-3-mcq-3',
        question: 'The Nari Shakti Vandan Adhiniyam (2023) provides what percentage of reservation for women in Lok Sabha and State Assemblies?',
        options: ['25%', '33%', '40%', '50%'],
        correctIndex: 1,
        explanation:
          'Passed in 2023, the Women’s Reservation Act provides 33% reservation for women in Lok Sabha, State Legislative Assemblies, and the Delhi Assembly.',
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'pol-3-sa-1',
        marks: 3,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/2/1',
        topicTag: 'Secularism in India',
        question: 'Mention any three constitutional provisions that make India a secular state.',
        answerPoints: [
          'There is no official religion for the Indian state, unlike Sri Lanka or Pakistan.',
          'The Constitution provides all individuals and communities freedom to profess, practice, and propagate any religion, or not follow any.',
          'The Constitution prohibits discrimination on grounds of religion and allows the state to intervene in religious matters to ensure equality (e.g., banning untouchability).',
        ],
      },
      {
        id: 'pol-3-sa-2',
        marks: 3,
        year: 2023,
        setCode: 'CBSE 2023 Set 32/1/1',
        topicTag: 'Decline of Caste Hierarchy',
        question: 'Explain three socio-economic factors responsible for breaking down old notions of caste hierarchy in India.',
        answerPoints: [
          'Efforts of social reformers like Jotiba Phule, Gandhiji, B. R. Ambedkar, and Periyar.',
          'Economic development, large-scale urbanisation, and growth of literacy and education.',
          'Occupational mobility and constitutional prohibition of caste-based discrimination and untouchability.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'pol-3-la-1',
        marks: 5,
        year: 2025,
        setCode: 'CBSE 2025 Set 32/3/1',
        topicTag: 'Caste & Elections',
        question: '"Elections in India are not all about caste alone." Support this statement with five arguments.',
        answerPoints: [
          'No parliamentary constituency in India has a clear majority of a single caste, forcing candidates to win the confidence of multiple castes.',
          'No party wins the votes of all voters of a caste or community; "vote banks" are rarely monolithic.',
          'Many political parties put up candidates from the same caste if that caste dominates a constituency, splitting caste votes.',
          'Ruling parties and sitting MPs or MLAs frequently lose elections, showing voters assess governance performance beyond caste.',
          'Voters often have stronger attachment to political parties, economic issues, and leadership performance than to caste identity.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'pol-3-case-1',
        title: 'Women’s Representation and Public Life',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/3/1',
        passage:
          'Despite women constituting nearly half of India’s population, their participation in legislatures has historically remained low compared to Scandinavian nations. Social expectations around the sexual division of labour often confine unpaid household care to women while limiting access to higher education and elected office. Reservation of one-third seats in Panchayats brought over ten lakh elected women representatives into local governance.',
        subQuestions: [
          {
            label: '(a)',
            question: 'What is meant by the "sexual division of labour"?',
            marks: 1,
            answer: 'A system in which all work inside the home is either done by the women of the family or organised by them through domestic helpers.',
          },
          {
            label: '(b)',
            question: 'At which level of Indian governance did women’s reservation first exceed 10 lakh representatives?',
            marks: 1,
            answer: 'Local self-government (Panchayats and Municipalities).',
          },
          {
            label: '(c)',
            question: 'Why do feminist movements advocate higher political representation for women?',
            marks: 2,
            answer:
              'Because unless women control legislative power, issues affecting women’s safety, equal pay, and education do not receive adequate policy attention.',
          },
        ],
      },
    ],
  },
  {
    id: 'pol-4',
    bookId: 'polsci',
    chapterNumber: 4,
    title: 'Political Parties',
    ncertUnit: 'Democratic Politics – II',
    summary:
      'Explains why democracies need political parties, their key functions, party systems (one-party, two-party, multiparty), National vs State parties criteria, challenges, and party reforms.',
    keyTopics: [
      'Functions & Necessity of Political Parties',
      'Multiparty System in India',
      'ECI Criteria for National & State Parties',
      'Four Challenges to Political Parties',
      'Anti-Defection Law & Party Reforms',
    ],
    mcqs: [
      {
        id: 'pol-4-mcq-1',
        question: 'Which constitutional body recognises and allots election symbols to political parties in India?',
        options: ['Supreme Court', 'Parliament', 'Election Commission of India', 'NITI Aayog'],
        correctIndex: 2,
        explanation:
          'Every party in India must register with the Election Commission of India, which accords recognition as National or State parties and allots unique symbols.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
      },
      {
        id: 'pol-4-mcq-2',
        question: 'What is the minimum percentage of total votes a party must secure in Lok Sabha or four state assembly elections (along with 4 Lok Sabha seats) to be recognised as a National Party?',
        options: ['2%', '4%', '6%', '10%'],
        correctIndex: 2,
        explanation:
          'A party securing at least 6% of total valid votes in Lok Sabha elections or Assembly elections in four states and winning at least 4 Lok Sabha seats is recognised as a National Party.',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/2/1',
      },
      {
        id: 'pol-4-mcq-3',
        question: 'Changing party allegiance from the party on which a person got elected to a legislative body to a different party is termed:',
        options: ['Coalition', 'Partisanship', 'Defection', 'Affidavit'],
        correctIndex: 2,
        explanation:
          'Defection occurs when an elected representative switches parties after winning on a party ticket; the Anti-Defection Law prevents MPs/MLAs from doing so without losing their seat.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'pol-4-sa-1',
        marks: 3,
        year: 2022,
        setCode: 'CBSE 2022 Term-II',
        topicTag: 'Multiparty System',
        question: 'Why has India adopted a multiparty system? Explain.',
        answerPoints: [
          'Party systems are not chosen arbitrarily; they evolve over time depending on the nature of society and its social/regional divisions.',
          'India’s vast geographical size and immense linguistic, cultural, and social diversity cannot easily be absorbed by two or even three parties.',
          'A multiparty system allows diverse interests and regional aspirations to enjoy fair political representation.',
        ],
      },
      {
        id: 'pol-4-sa-2',
        marks: 3,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/2/1',
        topicTag: 'Role of Opposition',
        question: 'Explain the role of the opposition party in a democratic system.',
        answerPoints: [
          'Parties that lose elections play the role of opposition by voicing different views and criticising the government for failures or wrong policies.',
          'They mobilise public opinion inside and outside legislatures.',
          'They keep the ruling government accountable and offer an alternative programme to voters.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'pol-4-la-1',
        marks: 5,
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
        topicTag: 'Challenges & Reforms',
        question: 'Describe the four major challenges faced by political parties in India and suggest steps to reform them.',
        answerPoints: [
          'Lack of internal democracy: Concentration of power in one or few top leaders, lack of membership registers, and absence of internal elections.',
          'Dynastic succession: Top positions are often controlled by members of one family, disadvantaging ordinary workers.',
          'Growing role of money and muscle power: Parties nominate wealthy candidates or those who can raise funds, sometimes involving criminal elements.',
          'Lack of meaningful choice to voters: Ideological differences among major parties have narrowed on core economic policies.',
          'Reforms include the Anti-Defection Law, mandatory Supreme Court affidavits disclosing assets and criminal cases, internal elections/income tax returns mandated by the ECI, and citizen pressure.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'pol-4-case-1',
        title: 'Functions of Political Parties in Representative Democracy',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/2/1',
        passage:
          'Modern large-scale democracies cannot function without political parties. Imagine an election where every candidate runs independently: no candidate could promise major national policy changes, and while individual representatives would be accountable to their local constituency, no one would bear collective responsibility for how the entire country is governed.',
        subQuestions: [
          {
            label: '(a)',
            question: 'Why would a government formed solely of independent candidates remain unstable?',
            marks: 1,
            answer: 'Because no single group would hold collective responsibility for national policies or governance.',
          },
          {
            label: '(b)',
            question: 'State one way parties simplify policy choices for citizens.',
            marks: 1,
            answer: 'They group diverse opinions into a few basic policy positions and manifestos.',
          },
          {
            label: '(c)',
            question: 'Mention any two major functions of political parties besides contesting elections.',
            marks: 2,
            answer:
              'Making laws in legislatures and forming/running governments (or shaping public opinion and providing access to welfare schemes).',
          },
        ],
      },
    ],
  },
  {
    id: 'pol-5',
    bookId: 'polsci',
    chapterNumber: 5,
    title: 'Outcomes of Democracy',
    ncertUnit: 'Democratic Politics – II',
    summary:
      'Evaluates democracy across five dimensions: accountable/responsive/legitimate government, economic growth and inequality reduction, accommodation of social diversity, and dignity & freedom of citizens.',
    keyTopics: [
      'Accountable, Responsive & Legitimate Government',
      'Transparency & Right to Information',
      'Economic Growth vs Inequality Reduction',
      'Accommodation of Social Diversity',
      'Dignity and Freedom of Citizens',
    ],
    mcqs: [
      {
        id: 'pol-5-mcq-1',
        question: 'Which feature makes democracy clearly superior to any non-democratic form of government?',
        options: [
          'Fastest economic growth rate',
          'Absence of political conflict',
          'It is a legitimate government of the people’s own choice',
          'Immediate decision-making without debate',
        ],
        correctIndex: 2,
        explanation:
          'Even if democratic decisions take longer, democracy is a legitimate government chosen by the people themselves and remains accountable.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
      },
      {
        id: 'pol-5-mcq-2',
        question: 'What does "transparency" mean in a democratic government?',
        options: [
          'Decisions are kept secret for speed',
          'Citizens have the right and means to examine the process of decision-making',
          'Only courts can see government files',
          'Elections happen without observers',
        ],
        correctIndex: 1,
        explanation:
          'Transparency ensures decisions follow norms and procedures, allowing citizens to examine how decisions were taken.',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/4/1',
      },
      {
        id: 'pol-5-mcq-3',
        question: 'Why do democratic decisions often take more time than decisions in a dictatorship?',
        options: [
          'Democracies lack administrative staff',
          'Democracies follow deliberation, negotiation, and formal procedures',
          'Citizens oppose all laws',
          'Courts stop every law',
        ],
        correctIndex: 1,
        explanation:
          'Democracy is based on deliberation and negotiation, which takes more time but produces decisions more acceptable to people and more effective.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'pol-5-sa-1',
        marks: 3,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/2/1',
        topicTag: 'Dignity & Freedom',
        question: '"Democracy stands much superior to any other form of government in promoting dignity and freedom of the individual." Explain.',
        answerPoints: [
          'Every individual wants respect from fellow beings; democratic passion for respect and freedom forms the moral basis of democracy.',
          'Long struggles by women have established legal and moral recognition that equal treatment is a necessary ingredient of democracy.',
          'In India, democracy has strengthened the claims of disadvantaged and discriminated castes for equal status and equal opportunity.',
        ],
      },
      {
        id: 'pol-5-sa-2',
        marks: 3,
        year: 2022,
        setCode: 'CBSE 2022 Term-II',
        topicTag: 'Social Diversity',
        question: 'Mention two conditions a democracy must fulfil to successfully accommodate social diversity.',
        answerPoints: [
          'Democracy is not simply rule by majority opinion; the majority must always work with the minority so governments represent the general view.',
          'Rule by majority must not become rule by majority community in terms of religion, race, or language; every citizen must have a chance of being in the majority at some point.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'pol-5-la-1',
        marks: 5,
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
        topicTag: 'Accountable, Responsive & Legitimate',
        question: 'How does democracy produce an accountable, responsive, and legitimate government? Explain.',
        answerPoints: [
          'Accountable: Citizens elect rulers through regular, free, and fair elections and have the power to vote out non-performing governments.',
          'Decision-making follows norms and procedures; citizens enjoy transparency to inspect records (e.g., RTI Act in India).',
          'Responsive: Democratic governments are expected to attend to citizens’ needs and demands through public debate and media scrutiny.',
          'Legitimate: A democratic government is the people’s own government, earning overwhelming public support worldwide despite imperfections.',
          'Even where corruption or delays occur, people consistently prefer democracy because it allows self-correction.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'pol-5-case-1',
        title: 'Expectations and Continuous Evaluation of Democracy',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/3/1',
        passage:
          'A distinctive feature of democracy is that its examination never gets over. As democracy passes one test, it produces another test. As people gain some benefits from democracy, they ask for more and want to make democracy even better. The very fact that people complain about governance shows they have developed awareness and the ability to expect accountability from power holders.',
        subQuestions: [
          {
            label: '(a)',
            question: 'Why is the "examination" of democracy considered never-ending?',
            marks: 1,
            answer: 'Because meeting one expectation raises citizen awareness and creates higher expectations for better governance.',
          },
          {
            label: '(b)',
            question: 'What does public complaining about democracy actually signify?',
            marks: 1,
            answer: 'It is testimony to the success of democracy—citizens are aware, critical, and treat themselves as active citizens rather than passive subjects.',
          },
          {
            label: '(c)',
            question: 'Give two practical criteria citizens use to judge democratic performance.',
            marks: 2,
            answer:
              'Free and fair elections with open public debate, and the right to information / transparency in government decisions.',
          },
        ],
      },
    ],
  },
];
