import { Chapter } from '../types/sst';

export const ECONOMICS_CHAPTERS: Chapter[] = [
  {
    id: 'eco-1',
    bookId: 'economics',
    chapterNumber: 1,
    title: 'Development',
    ncertUnit: 'Understanding Economic Development',
    summary:
      'Explores diverse and conflicting developmental goals, income vs non-material criteria, Per Capita Income (World Bank classification), UNDP Human Development Index (HDI), and sustainable development.',
    keyTopics: [
      'Conflicting Developmental Goals',
      'Income & Non-Material Aspirations',
      'Per Capita Income (World Bank Report)',
      'HDI Components: Literacy, IMR, Life Expectancy',
      'Sustainability of Development & Groundwater',
    ],
    mcqs: [
      {
        id: 'eco-1-mcq-1',
        question: 'Which criterion is used by the World Bank in its World Development Reports to classify countries?',
        options: [
          'Human Development Index',
          'Per Capita Income (Average Income)',
          'Gross Domestic Product only',
          'Literacy Rate',
        ],
        correctIndex: 1,
        explanation:
          'The World Bank compares countries primarily using Per Capita Income (total income of a country divided by its total population).',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
      },
      {
        id: 'eco-1-mcq-2',
        question: 'Which organisation publishes the Human Development Report comparing countries on health, education, and per capita income?',
        options: ['World Bank', 'IMF', 'UNDP', 'WTO'],
        correctIndex: 2,
        explanation:
          'The United Nations Development Programme (UNDP) publishes the Human Development Report using educational levels, health status, and per capita income.',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/2/1',
      },
      {
        id: 'eco-1-mcq-3',
        question: 'What does Infant Mortality Rate (IMR) indicate?',
        options: [
          'Children aged 14–15 attending school',
          'Number of children dying before age one per 1,000 live births in that year',
          'Percentage of literate population above age 7',
          'Average life expectancy at birth',
        ],
        correctIndex: 1,
        explanation:
          'IMR measures the number of children that die before the age of one year as a proportion of 1,000 live children born in that particular year.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'eco-1-sa-1',
        marks: 3,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/2/1',
        topicTag: 'Developmental Goals',
        question: '"What may be development for one may not be development for the other." Explain with two examples.',
        answerPoints: [
          'Different persons have different and sometimes conflicting notions of development.',
          'Example 1: Industrialists may want more dams for electricity, whereas displaced tribal farmers lose their land and livelihood.',
          'Example 2: A girl expects as much freedom and opportunity as her brother, who may dislike sharing household chores.',
        ],
      },
      {
        id: 'eco-1-sa-2',
        marks: 3,
        year: 2023,
        setCode: 'CBSE 2023 Set 32/4/1',
        topicTag: 'Public Facilities',
        question: 'Why can money in your pocket not buy all the goods and services you need to live well? Explain.',
        answerPoints: [
          'Income alone cannot buy a pollution-free environment or unadulterated medicines unless you move to a clean community.',
          'Money cannot protect an individual from infectious diseases unless the entire community takes preventive measures.',
          'Collective public facilities like government schools, healthcare centres, and PDS rations are far cheaper and more effective when provided collectively.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'eco-1-la-1',
        marks: 5,
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
        topicTag: 'Sustainability of Development',
        question: 'Why is the issue of sustainability important for development? Explain with examples of groundwater and crude oil.',
        answerPoints: [
          'Sustainable development ensures present economic progress does not compromise the ability of future generations to meet their needs.',
          'Renewable resources like groundwater are being overused in agriculturally prosperous regions (Punjab, Western UP) faster than nature replenishes them.',
          'Nearly one-third of India’s districts are overusing groundwater reserves, threatening future food and water security.',
          'Non-renewable resources like crude oil have fixed stocks that will get exhausted after decades of rapid extraction.',
          'Since environmental degradation does not respect national boundaries, adopting cleaner energy and conservation is essential for long-term survival.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'eco-1-case-1',
        title: 'Comparing Indian States Beyond Per Capita Income',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/2/1',
        passage:
          'When comparing states like Haryana, Kerala, and Bihar, Haryana shows a higher per capita income than Kerala. Yet Kerala records a significantly lower Infant Mortality Rate, higher literacy rate, and better Net Attendance Ratio at the secondary stage. This demonstrates that public investment in basic healthcare and schooling plays a decisive role in human well-being.',
        subQuestions: [
          {
            label: '(a)',
            question: 'Which state among Haryana, Kerala, and Bihar performs best on Infant Mortality Rate and Literacy?',
            marks: 1,
            answer: 'Kerala.',
          },
          {
            label: '(b)',
            question: 'What is "Net Attendance Ratio"?',
            marks: 1,
            answer: 'Total number of children of age group 14 and 15 years attending school as a percentage of total children in the same age group.',
          },
          {
            label: '(c)',
            question: 'Why is Per Capita Income alone considered an inadequate measure of development?',
            marks: 2,
            answer:
              'It hides income disparities (distribution) and ignores non-material essentials like healthcare, education, security, and environmental quality.',
          },
        ],
      },
    ],
  },
  {
    id: 'eco-2',
    bookId: 'economics',
    chapterNumber: 2,
    title: 'Sectors of the Indian Economy',
    ncertUnit: 'Understanding Economic Development',
    summary:
      'Classifies economic activities into Primary, Secondary, and Tertiary sectors; distinguishes Organised vs Unorganised and Public vs Private sectors; and explains disguised unemployment and MGNREGA 2005.',
    keyTopics: [
      'Primary, Secondary & Tertiary Sectors',
      'GDP Calculation & Final Goods',
      'Disguised Unemployment in Agriculture',
      'MGNREGA 2005 (100 Days Guarantee)',
      'Organised vs Unorganised & Public vs Private Sectors',
    ],
    mcqs: [
      {
        id: 'eco-2-mcq-1',
        question: 'Which sector has emerged as the largest producing sector in India in terms of GDP share?',
        options: ['Primary Sector', 'Secondary Sector', 'Tertiary (Service) Sector', 'Quaternary Sector'],
        correctIndex: 2,
        explanation:
          'Over the past four decades, the Tertiary (Service) sector has grown rapidly to become the largest contributor to India’s GDP.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
      },
      {
        id: 'eco-2-mcq-2',
        question: 'Under MGNREGA 2005, how many days of guaranteed wage employment in a year are promised to rural households?',
        options: ['50 days', '100 days', '150 days', '200 days'],
        correctIndex: 1,
        explanation:
          'The Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA) 2005 guarantees 100 days of wage employment per year in rural areas, or unemployment allowance if work is not provided.',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/1/1',
      },
      {
        id: 'eco-2-mcq-3',
        question: 'When more people are engaged in a farm than actually required, so removing a few does not reduce total output, it is called:',
        options: [
          'Seasonal unemployment',
          'Disguised unemployment (Underemployment)',
          'Cyclical unemployment',
          'Structural unemployment',
        ],
        correctIndex: 1,
        explanation:
          'Disguised unemployment (underemployment) occurs when workers appear employed but work below their full potential, common in Indian agriculture.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'eco-2-sa-1',
        marks: 3,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/3/1',
        topicTag: 'Organised vs Unorganised',
        question: 'Distinguish between the Organised and Unorganised sectors of employment in three points.',
        answerPoints: [
          'Registration: Organised sector enterprises are registered by the government and follow labour laws; unorganised units operate largely outside government control.',
          'Job Security: Organised workers enjoy job security, fixed working hours, and overtime pay; unorganised jobs are low-paid and irregular.',
          'Benefits: Organised workers receive paid leave, provident fund, gratuity, and medical benefits, which are absent in the unorganised sector.',
        ],
      },
      {
        id: 'eco-2-sa-2',
        marks: 3,
        year: 2025,
        setCode: 'CBSE 2025 Set 32/2/1',
        topicTag: 'Why Final Goods Only?',
        question: 'Why are only "final goods and services" counted while calculating Gross Domestic Product (GDP)?',
        answerPoints: [
          'Final goods reach the ultimate consumer and already include the value of all intermediate goods used in producing them.',
          'Counting intermediate goods (like wheat and flour) separately alongside final goods (biscuits) would result in double-counting.',
          'Hence, GDP counts only final goods and services produced within a country during a particular year.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'eco-2-la-1',
        marks: 5,
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
        topicTag: 'Rising Tertiary Sector',
        question: 'Explain five reasons for the rising importance of the Tertiary (Service) sector in India.',
        answerPoints: [
          'Basic services: Hospitals, educational institutions, post/telegraph, police, courts, banks, and transport are essential services managed largely by the government.',
          'Support to primary and secondary sectors: Growth in agriculture and industry creates huge demand for transport, trade, and storage.',
          'Rising income levels: As incomes grow, people demand services like eating out, tourism, shopping, private hospitals, and professional training.',
          'New information & communication services: IT-based services, telecom, and software exports have expanded rapidly over the past two decades.',
          'Employment generation: Diverse formal and informal services absorb workers across both rural towns and metropolitan cities.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'eco-2-case-1',
        title: 'Creating Rural Employment Beyond Farming',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/2/1',
        passage:
          'Even though agriculture employs over half of India’s workforce, it contributes a much smaller share to GDP due to widespread underemployment. Building minor irrigation canals, rural roads, cold storage facilities, and agro-processing units such as dal mills can absorb surplus rural labour while boosting farm earnings.',
        subQuestions: [
          {
            label: '(a)',
            question: 'Which sector continues to be the largest employer in India?',
            marks: 1,
            answer: 'The Primary (Agriculture) sector.',
          },
          {
            label: '(b)',
            question: 'How does building a cold storage facility help small farmers?',
            marks: 1,
            answer: 'Farmers can store perishable crops like potatoes or onions and sell them when market prices are favourable.',
          },
          {
            label: '(c)',
            question: 'Suggest two non-farm rural activities that can generate sustainable employment.',
            marks: 2,
            answer:
              'Setting up honey collection centres near forest areas and establishing rural agro-processing industries (dal mills, vegetable processing).',
          },
        ],
      },
    ],
  },
  {
    id: 'eco-3',
    bookId: 'economics',
    chapterNumber: 3,
    title: 'Money and Credit',
    ncertUnit: 'Understanding Economic Development',
    summary:
      'Explains double coincidence of wants, modern forms of money (currency & demand deposits), bank credit intermediation, collateral and terms of credit, formal vs informal loans, and Self-Help Groups (SHGs).',
    keyTopics: [
      'Double Coincidence of Wants & Money',
      'Demand Deposits & Cheques',
      'RBI Supervisory Role',
      'Terms of Credit & Debt Trap',
      'Self-Help Groups (SHGs) for the Poor',
    ],
    mcqs: [
      {
        id: 'eco-3-mcq-1',
        question: 'In India, which institution issues currency notes on behalf of the Central Government and supervises formal credit?',
        options: [
          'State Bank of India',
          'Reserve Bank of India (RBI)',
          'Ministry of Finance',
          'NABARD',
        ],
        correctIndex: 1,
        explanation:
          'The Reserve Bank of India (RBI) issues currency notes and monitors banks to ensure cash balances and fair lending to small farmers and small borrowers.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
      },
      {
        id: 'eco-3-mcq-2',
        question: 'Which of the following is an example of an informal source of credit?',
        options: ['Commercial Bank', 'Cooperative Society', 'Moneylender', 'Regional Rural Bank'],
        correctIndex: 2,
        explanation:
          'Moneylenders, traders, employers, relatives, and friends constitute informal credit sources unregulated by the RBI.',
        year: 2022,
        setCode: 'CBSE 2022 Term-II',
      },
      {
        id: 'eco-3-mcq-3',
        question: 'An asset that the borrower owns (like land, building, or deposits) and uses as a guarantee to a lender until the loan is repaid is called:',
        options: ['Interest', 'Collateral', 'Demand Deposit', 'Credit Limit'],
        correctIndex: 1,
        explanation:
          'Collateral is an asset pledged as security against a loan; if the borrower fails to repay, the lender has the right to sell the asset.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'eco-3-sa-1',
        marks: 3,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/2/1',
        topicTag: 'RBI Supervision',
        question: 'How does the Reserve Bank of India supervise the functioning of formal sector banks? Explain three ways.',
        answerPoints: [
          'The RBI monitors banks to verify that they actually maintain the required minimum cash balance out of total deposits.',
          'It ensures banks do not lend solely to profit-making businesses and traders, but also to small cultivators, small-scale industries, and small borrowers.',
          'Banks must periodically submit information to the RBI on how much they are lending, to whom, and at what interest rates.',
        ],
      },
      {
        id: 'eco-3-sa-2',
        marks: 3,
        year: 2022,
        setCode: 'CBSE 2022 Term-II',
        topicTag: 'Two Credit Situations',
        question: 'Explain with an example how credit can push a borrower into a "debt trap".',
        answerPoints: [
          'When a farmer takes a crop loan at high interest and the crop fails due to pests or drought, repayment becomes impossible.',
          'To repay the old debt, the farmer has to borrow fresh loans or sell a part of agricultural land.',
          'Instead of improving income, credit leaves the borrower worse off than before — a situation called a debt trap.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'eco-3-la-1',
        marks: 5,
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
        topicTag: 'Self-Help Groups (SHGs)',
        question: 'Explain the concept and working of Self-Help Groups (SHGs). How do they help rural poor women overcome the absence of collateral?',
        answerPoints: [
          'A typical SHG comprises 15–20 members, usually rural women from one neighbourhood, who meet and save regularly (₹25–₹100 or more).',
          'Members can take small loans from the group’s pooled savings at reasonable interest rates much lower than moneylenders charge.',
          'After one or two years of regular saving, the group becomes eligible to avail a loan from a bank in the group’s name without individual collateral.',
          'The group collectively decides loan purposes, amounts, interest, and repayment schedules, ensuring peer accountability and high repayment rates.',
          'Beyond financial self-reliance, SHG meetings provide women a platform to discuss health, nutrition, and domestic issues.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'eco-3-case-1',
        title: 'Formal vs Informal Credit Access in Rural India',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/3/1',
        passage:
          'Rich urban households obtain the vast majority of their loans from formal banks at affordable interest rates. In contrast, poor rural households often depend heavily on informal moneylenders because banks are not present everywhere in rural areas and demand collateral and documentation that poor families lack. Expanding cheap, accessible formal credit is therefore vital for national development.',
        subQuestions: [
          {
            label: '(a)',
            question: 'Give one reason why poor households struggle to borrow from commercial banks.',
            marks: 1,
            answer: 'Lack of collateral (assets to pledge) and formal documentation.',
          },
          {
            label: '(b)',
            question: 'Why are high interest rates from informal lenders harmful to borrowers?',
            marks: 1,
            answer: 'A large portion of the borrower’s earnings goes toward interest repayment, leaving very little income for themselves.',
          },
          {
            label: '(c)',
            question: 'How does expanding formal sector credit benefit the country’s economy?',
            marks: 2,
            answer:
              'Affordable credit enables farmers and small entrepreneurs to grow crops, set up small businesses, and raise household incomes without falling into debt traps.',
          },
        ],
      },
    ],
  },
  {
    id: 'eco-4',
    bookId: 'economics',
    chapterNumber: 4,
    title: 'Globalisation and the Indian Economy',
    ncertUnit: 'Understanding Economic Development',
    summary:
      'Focuses on how Multinational Corporations (MNCs) integrate production across countries, factors enabling globalisation (technology & liberalisation), WTO’s role, and the varied impact of globalisation in India.',
    keyTopics: [
      'Multinational Corporations (MNCs) & Foreign Investment',
      'Interlinking Production Across Countries',
      'Technology & Liberalisation (1991 Reforms)',
      'World Trade Organisation (WTO)',
      'Impact on Consumers, Producers & Workers',
    ],
    mcqs: [
      {
        id: 'eco-4-mcq-1',
        question: 'Removing barriers or restrictions set by the government on foreign trade and foreign investment is known as:',
        options: ['Privatisation', 'Liberalisation', 'Nationalisation', 'Protectionism'],
        correctIndex: 1,
        explanation:
          'Liberalisation refers to removing government-imposed trade barriers (such as import taxes and quotas), initiated broadly in India in 1991.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
      },
      {
        id: 'eco-4-mcq-2',
        question: 'Which international organisation aims to liberalise international trade and set rules for member nations?',
        options: ['IMF', 'World Bank', 'World Trade Organisation (WTO)', 'UNESCO'],
        correctIndex: 2,
        explanation:
          'The World Trade Organisation (WTO) establishes rules for international trade and monitors adherence among member countries.',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/1/1',
      },
      {
        id: 'eco-4-mcq-3',
        question: 'Investment made by Multinational Corporations (MNCs) to buy assets such as land, buildings, and machines in another country is called:',
        options: ['Domestic Credit', 'Foreign Investment', 'Trade Barrier', 'Capital Subsidy'],
        correctIndex: 1,
        explanation:
          'Money spent by MNCs to acquire productive assets abroad with the hope of earning profits is termed Foreign Investment.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'eco-4-sa-1',
        marks: 3,
        year: 2022,
        setCode: 'CBSE 2022 Term-II',
        topicTag: 'Technology & Globalisation',
        question: 'Explain how rapid improvements in technology have stimulated the globalisation process.',
        answerPoints: [
          'Transport technology (containers, faster ships, cheaper air freight) has enabled much faster delivery of goods across long distances at lower costs.',
          'Information and communication technology (telecommunications, internet, e-mail, satellite links) lets businesses coordinate global production instantly.',
          'Digital services like customer support, design, and accounting can be executed in India for clients worldwide.',
        ],
      },
      {
        id: 'eco-4-sa-2',
        marks: 3,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/2/1',
        topicTag: 'Trade Barriers',
        question: 'Why did the Indian government put barriers to foreign trade and foreign investment after Independence, and why were they removed in 1991?',
        answerPoints: [
          'After Independence, barriers were used to protect nascent Indian industries from foreign competition, allowing imports only of essential machinery and fertilisers.',
          'Around 1991, policymakers felt Indian producers were ready to compete globally and that competition would improve quality and performance.',
          'Hence, trade barriers were largely removed under economic liberalisation.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'eco-4-la-1',
        marks: 5,
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
        topicTag: 'Impact of Globalisation',
        question: '"The impact of globalisation has not been uniform across India." Analyse the positive and negative impacts on consumers, producers, and workers.',
        answerPoints: [
          'Well-off urban consumers enjoy greater choice, improved quality, and lower prices across electronics, automobiles, and apparel.',
          'Top Indian companies (Tata Motors, Infosys, Ranbaxy, Asian Paints) invested in new technology, collaborated with MNCs, and emerged as multinationals themselves.',
          'IT and service firms gained huge export opportunities in data entry, engineering, and software.',
          'Small manufacturers (toys, batteries, dairy, vegetable oil) were hit hard by cheap imports, leading to unit closures.',
          'Workers increasingly face flexible, temporary employment without job security or benefits as exporters cut costs to compete globally.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'eco-4-case-1',
        title: 'How MNCs Interlink Production Across Borders',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/2/1',
        passage:
          'Multinational Corporations rarely manufacture an entire product in a single location. Instead, they spread production across countries offering cheap skilled labour, proximity to markets, and supportive government policies. An MNC may design components in one country, manufacture parts in China, assemble them in Eastern Europe, and run customer support centres in India, either by setting up joint ventures or buying local firms.',
        subQuestions: [
          {
            label: '(a)',
            question: 'State the primary objective of an MNC when spreading production across different countries.',
            marks: 1,
            answer: 'To minimise production costs and earn greater profits.',
          },
          {
            label: '(b)',
            question: 'Give one advantage an MNC gains by partnering with an existing local company.',
            marks: 1,
            answer: 'Access to established distribution networks, local market knowledge, and instant manufacturing capacity.',
          },
          {
            label: '(c)',
            question: 'What are Special Economic Zones (SEZs) and why do governments set them up?',
            marks: 2,
            answer:
              'SEZs are industrial zones with world-class facilities (electricity, water, roads, transport) and tax exemptions for initial years to attract foreign investment.',
          },
        ],
      },
    ],
  },
  {
    id: 'eco-5',
    bookId: 'economics',
    chapterNumber: 5,
    title: 'Consumer Rights',
    ncertUnit: 'Understanding Economic Development',
    summary:
      'Focuses on consumer exploitation in the marketplace, the consumer movement in India, COPRA 1986 (Consumer Protection Act), the six consumer rights, quality marks (ISI, Agmark, Hallmark), and three-tier redressal forums.',
    keyTopics: [
      'Forms of Consumer Exploitation',
      'COPRA (1986) & Three-Tier Redressal System',
      'Right to Safety, Information, Choice & Redressal',
      'Quality Certification Marks: ISI, Agmark, Hallmark',
      'National Consumer Day (24 December)',
    ],
    mcqs: [
      {
        id: 'eco-5-mcq-1',
        question: 'On which date is National Consumer Day observed in India to commemorate the enactment of COPRA 1986?',
        options: ['15 March', '24 December', '2 October', '26 November'],
        correctIndex: 1,
        explanation:
          'India observes 24 December as National Consumer Day because the Consumer Protection Act (COPRA) was enacted on this day in 1986.',
        year: 2024,
        setCode: 'CBSE 2024 Project/Board Ref',
      },
      {
        id: 'eco-5-mcq-2',
        question: 'Which certification logo assures quality and purity specifically on gold and silver jewellery in India?',
        options: ['ISI Mark', 'Agmark', 'Hallmark', 'FPO Mark'],
        correctIndex: 2,
        explanation:
          'Hallmark certifies the purity of gold and silver jewellery; Agmark is for agricultural products and ISI is for industrial/electrical goods.',
        year: 2023,
        setCode: 'CBSE 2023 Sample Ref',
      },
      {
        id: 'eco-5-mcq-3',
        question: 'Right to Information (RTI) Act was enacted in India in which year to empower citizens regarding government functioning?',
        options: ['1995', '2000', '2005', '2010'],
        correctIndex: 2,
        explanation:
          'The Right to Information Act was passed in October 2005, ensuring citizens access to information about the functioning of government departments.',
        year: 2025,
        setCode: 'CBSE 2025 Board Ref',
      },
    ],
    shortAnswers: [
      {
        id: 'eco-5-sa-1',
        marks: 3,
        year: 2023,
        setCode: 'CBSE 2023 Project/Eval',
        topicTag: 'Consumer Exploitation',
        question: 'Explain three ways in which consumers are commonly exploited in the marketplace.',
        answerPoints: [
          'Under-weighing or under-measuring goods by dishonest traders.',
          'Charging prices higher than the Maximum Retail Price (MRP) or creating artificial scarcity/black marketing.',
          'Selling adulterated, expired, or defective products and making false claims through misleading advertisements.',
        ],
      },
      {
        id: 'eco-5-sa-2',
        marks: 3,
        year: 2025,
        setCode: 'CBSE 2025 Board Ref',
        topicTag: 'Right to Information on Goods',
        question: 'What details must appear on the packaging of goods under a consumer’s Right to be Informed?',
        answerPoints: [
          'Ingredients used, batch number, and Maximum Retail Price (MRP).',
          'Date of manufacture, expiry date, and net weight/quantity.',
          'Name and address of the manufacturer along with directions for safe use (especially for medicines and appliances).',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'eco-5-la-1',
        marks: 5,
        year: 2026,
        setCode: 'CBSE 2026 Board Ref',
        topicTag: 'Three-Tier Consumer Forums',
        question: 'Explain the three-tier quasi-judicial machinery established under COPRA for the redressal of consumer disputes.',
        answerPoints: [
          'COPRA established a three-tier quasi-judicial system at the District, State, and National levels to provide quick, inexpensive consumer justice.',
          'District Consumer Disputes Redressal Commission: Handles claims where the value of goods/services and compensation does not exceed the district pecuniary threshold (historically up to ₹20 lakh under 1986 Act; updated to ₹1 crore under CPA 2019).',
          'State Consumer Disputes Redressal Commission: Handles higher-value claims and hears appeals against District Commission orders.',
          'National Consumer Disputes Redressal Commission (NCDRC): Apex body in New Delhi dealing with high-value national disputes and appeals from State Commissions.',
          'If a consumer is dissatisfied with a lower forum’s verdict, they retain the Right to Seek Redressal by appealing to the next higher court.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'eco-5-case-1',
        title: 'Standardisation Marks and Consumer Awareness',
        year: 2024,
        setCode: 'CBSE 2024 Project Ref',
        passage:
          'When purchasing electrical appliances, LPG cylinders, food colours, or packaged edible oil, aware buyers look for standardisation logos issued by authorised bodies such as the Bureau of Indian Standards (BIS) and Agmark. Although quality certification is voluntary for many items, it is legally compulsory for products affecting public health and safety such as LPG cylinders, packaged drinking water, and cement.',
        subQuestions: [
          {
            label: '(a)',
            question: 'Name two products for which ISI quality certification is compulsory.',
            marks: 1,
            answer: 'LPG cylinders and packaged drinking water (or food colours, cement).',
          },
          {
            label: '(b)',
            question: 'Which standardisation mark is meant for agricultural and food commodities?',
            marks: 1,
            answer: 'Agmark.',
          },
          {
            label: '(c)',
            question: 'State two duties of a responsible consumer while shopping.',
            marks: 2,
            answer:
              'Always verify the MRP, manufacturing/expiry dates, and quality marks, and insist on a proper cash memo (bill) to claim redressal if needed.',
          },
        ],
      },
    ],
  },
];
