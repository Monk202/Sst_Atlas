import { Chapter } from '../types/sst';

export const HISTORY_CHAPTERS: Chapter[] = [
  {
    id: 'hist-1',
    bookId: 'history',
    chapterNumber: 1,
    title: 'The Rise of Nationalism in Europe',
    ncertUnit: 'Section I: Events and Processes',
    summary:
      'Explores how the idea of the nation-state emerged in 19th-century Europe, from the French Revolution and Napoleonic Code to the unifications of Germany and Italy, and the Balkan crisis.',
    keyTopics: [
      'Frederic Sorrieu’s Utopian Vision (1848)',
      'Napoleonic Code of 1804',
      'Treaty of Vienna (1815) & Conservatism',
      'Unification of Germany & Italy',
      'Balkan Nationalism & First World War',
    ],
    mcqs: [
      {
        id: 'hist-1-mcq-1',
        question: 'Who among the following hosted the Congress at Vienna in 1815?',
        options: [
          'Giuseppe Mazzini',
          'Duke Metternich',
          'Otto von Bismarck',
          'Victor Emmanuel II',
        ],
        correctIndex: 1,
        explanation:
          'Austrian Chancellor Duke Metternich hosted the Congress of Vienna in 1815 to restore conservative monarchies after Napoleon’s defeat.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
      },
      {
        id: 'hist-1-mcq-2',
        question: 'Which of the following was NOT a feature of the Civil Code of 1804 (Napoleonic Code)?',
        options: [
          'Abolition of privileges based on birth',
          'Equality before the law',
          'Universal adult suffrage for women',
          'Security of the right to property',
        ],
        correctIndex: 2,
        explanation:
          'The Napoleonic Code abolished birth privileges, established equality before law, and secured property rights, but did not grant political equality or suffrage to women.',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/2/1',
      },
      {
        id: 'hist-1-mcq-3',
        question: 'Identify the secret society founded by Giuseppe Mazzini in Marseilles:',
        options: ['Carbonari', 'Young Italy', 'Zollverein', 'Jacobin Club'],
        correctIndex: 1,
        explanation:
          'Giuseppe Mazzini founded Young Italy in Marseilles (1831) and Young Europe in Berne (1833) to promote unified republics.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/2',
      },
      {
        id: 'hist-1-mcq-4',
        isAssertionReason: true,
        question:
          'Assertion (A): Culture played an important role in creating the idea of the nation in Europe. Reason (R): Romanticism focused on emotions, intuition, and mystical feelings rather than reason and science.',
        options: [
          'Both A and R are true and R is the correct explanation of A',
          'Both A and R are true but R is not the correct explanation of A',
          'A is true but R is false',
          'A is false but R is true',
        ],
        correctIndex: 0,
        explanation:
          'Romantic artists and poets like Johann Gottfried Herder used folk songs, poetry, and vernacular language to build shared national heritage.',
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'hist-1-sa-1',
        marks: 3,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
        topicTag: 'French Revolution',
        question:
          'Explain any three measures and practices introduced by the French revolutionaries to create a sense of collective identity among the French people.',
        answerPoints: [
          'Ideas of la patrie (the fatherland) and le citoyen (the citizen) emphasized a united community enjoying equal rights under a constitution.',
          'A new French tricolour flag was chosen to replace the former royal standard.',
          'New hymns were composed, oaths taken, and martyrs commemorated in the name of the nation; regional dialects were discouraged in favour of Parisian French.',
        ],
      },
      {
        id: 'hist-1-sa-2',
        marks: 3,
        year: 2023,
        setCode: 'CBSE 2023 Set 32/4/1',
        topicTag: 'Zollverein',
        question:
          'What was Zollverein? How did economic nationalism strengthen wider nationalist sentiments in German regions?',
        answerPoints: [
          'Zollverein was a customs union formed in 1834 at the initiative of Prussia and joined by most German states.',
          'It abolished tariff barriers and reduced the number of currencies from over thirty to two.',
          'The creation of a railway network further stimulated mobility and bound economic interests to national unification.',
        ],
      },
      {
        id: 'hist-1-sa-3',
        marks: 2,
        year: 2022,
        setCode: 'CBSE 2022 Comp.',
        topicTag: 'Treaty of Vienna',
        question: 'State two main objectives of the Treaty of Vienna of 1815.',
        answerPoints: [
          'To undo most changes brought about in Europe during the Napoleonic Wars and restore the Bourbon dynasty in France.',
          'To set up a series of buffer states on the boundaries of France to prevent future French expansion.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'hist-1-la-1',
        marks: 5,
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
        topicTag: 'Unification of Germany',
        question:
          'Explain the process of unification of Germany. Highlight the role played by Otto von Bismarck.',
        answerPoints: [
          'After the failure of the 1848 Frankfurt Parliament liberal initiative, Prussia took leadership of the movement for national unification.',
          'Prussian Chief Minister Otto von Bismarck became the architect of unification, relying on the Prussian army and bureaucracy.',
          'Three wars over seven years — against Austria, Denmark, and France — ended in Prussian victory and completed the process.',
          'In January 1871, the Prussian King William I was proclaimed German Emperor in a ceremony held at the Hall of Mirrors in Versailles.',
          'The new German state placed strong emphasis on modernising currency, banking, legal, and judicial systems across Germany.',
        ],
      },
      {
        id: 'hist-1-la-2',
        marks: 5,
        year: 2026,
        setCode: 'CBSE 2026 Set 32/2/1',
        topicTag: 'Balkan Crisis',
        question:
          'Why did the Balkans become the most serious source of nationalist tension in Europe after 1871?',
        answerPoints: [
          'The Balkans comprised modern-day Romania, Bulgaria, Albania, Greece, Macedonia, Croatia, Bosnia-Herzegovina, Slovenia, Serbia, and Montenegro, whose inhabitants were broadly known as Slavs.',
          'A large part of the Balkans was under the control of the disintegrating Ottoman Empire, and romantic nationalism made the region explosive.',
          'As different Slavic nationalities struggled to define their identity and independence, the Balkan area became a zone of intense conflict.',
          'Balkan states were fiercely jealous of one another and hoped to gain more territory at the expense of their neighbours.',
          'Major European powers (Russia, Germany, England, Austro-Hungary) entered into intense rivalry over trade, colonies, and naval/military might in the Balkans, ultimately leading to the First World War.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'hist-1-case-1',
        title: 'The Revolution of the Liberals (1848)',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/3/1',
        passage:
          'Parallel to the revolts of the poor, unemployed and starving peasants and workers in many European countries in the year 1848, a revolution led by the educated middle classes was under way. In the German regions a large number of political associations whose members were middle-class professionals, businessmen and prosperous artisans came together in the city of Frankfurt and decided to vote for an all-German National Assembly. On 18 May 1848, 831 elected representatives marched to take their places in the Frankfurt parliament convened in the Church of St Paul.',
        subQuestions: [
          {
            label: '(a)',
            question: 'Who led the 1848 revolution parallel to the peasant and worker revolts?',
            marks: 1,
            answer: 'The educated middle classes (professionals, businessmen, and prosperous artisans).',
          },
          {
            label: '(b)',
            question: 'Where was the Frankfurt Parliament convened on 18 May 1848?',
            marks: 1,
            answer: 'In the Church of St Paul in the city of Frankfurt.',
          },
          {
            label: '(c)',
            question: 'Why did the Frankfurt Parliament ultimately fail to unify Germany in 1848?',
            marks: 2,
            answer:
              'King Friedrich Wilhelm IV of Prussia rejected the crown offered on constitutional terms, and the parliament lost support among workers and artisans before troops forced the assembly to disband.',
          },
        ],
      },
    ],
  },
  {
    id: 'hist-2',
    bookId: 'history',
    chapterNumber: 2,
    title: 'Nationalism in India',
    ncertUnit: 'Section I: Events and Processes',
    summary:
      'Examines the Indian freedom struggle from the First World War, Satyagraha, Khilafat & Non-Cooperation Movement to the Civil Disobedience Movement and cultural symbols of collective belonging.',
    keyTopics: [
      'First World War & Rowlatt Satyagraha',
      'Jallianwala Bagh Massacre (1919)',
      'Non-Cooperation Movement (Towns, Countryside, Plantations)',
      'Salt March & Civil Disobedience Movement',
      'Poona Pact (1932) & Collective Belonging',
    ],
    mcqs: [
      {
        id: 'hist-2-mcq-1',
        question: 'In which year did Mahatma Gandhi return to India from South Africa?',
        options: ['1913', '1915', '1917', '1919'],
        correctIndex: 1,
        explanation:
          'Mahatma Gandhi returned to India in January 1915 after successfully fighting racist laws in South Africa using Satyagraha.',
        year: 2022,
        setCode: 'CBSE 2022 Term-II',
      },
      {
        id: 'hist-2-mcq-2',
        question: 'Which incident led Mahatma Gandhi to call off the Non-Cooperation Movement in February 1922?',
        options: [
          'Jallianwala Bagh tragedy',
          'Chauri Chaura violence',
          'Simon Commission arrival',
          'Gandhi-Irwin Pact',
        ],
        correctIndex: 1,
        explanation:
          'In February 1922, a peaceful demonstration in a bazaar at Chauri Chaura (Gorakhpur) turned into a violent clash with the police, prompting Gandhiji to withdraw the movement.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
      },
      {
        id: 'hist-2-mcq-3',
        question: 'Who formed the Swaraj Party within the Congress to argue for a return to council politics?',
        options: [
          'Jawaharlal Nehru and Subhas Chandra Bose',
          'C. R. Das and Motilal Nehru',
          'Vallabhbhai Patel and Rajendra Prasad',
          'Lala Lajpat Rai and Bal Gangadhar Tilak',
        ],
        correctIndex: 1,
        explanation:
          'C. R. Das and Motilal Nehru formed the Swaraj Party in 1923 to contest council elections and oppose British policies from within.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/2/1',
      },
      {
        id: 'hist-2-mcq-4',
        question: 'Who painted the famous image of Bharat Mata portrayed as an ascetic figure in 1905?',
        options: [
          'Raja Ravi Varma',
          'Abanindranath Tagore',
          'Nandalal Bose',
          'Bankim Chandra Chattopadhyay',
        ],
        correctIndex: 1,
        explanation:
          'Abanindranath Tagore painted the iconic image of Bharat Mata as a calm, composed, divine, and spiritual ascetic figure during the Swadeshi movement.',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'hist-2-sa-1',
        marks: 3,
        year: 2022,
        setCode: 'CBSE 2022 Term-II',
        topicTag: 'First World War Impact',
        question: 'How did the First World War create a new economic and political situation in India?',
        answerPoints: [
          'Huge increase in defence expenditure led to higher war loans, increased taxes, customs duties, and introduction of income tax.',
          'Prices doubled between 1913 and 1918, causing extreme hardship for common people, alongside forced recruitment in rural villages.',
          'Acute food shortages in 1918–21 combined with an influenza epidemic caused widespread distress and fuelled nationalist anger.',
        ],
      },
      {
        id: 'hist-2-sa-2',
        marks: 3,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/2/1',
        topicTag: 'Tribal Participation',
        question: 'Describe the role of Alluri Sitaram Raju in the Gudem Hills of Andhra Pradesh.',
        answerPoints: [
          'Alluri Sitaram Raju led the militant guerrilla movement of tribal peasants in the early 1920s against forest closures and forced begar.',
          'He claimed special powers and was inspired by Gandhi’s Non-Cooperation Movement, persuading people to wear khadi and give up drinking.',
          'However, he asserted India could only be liberated by force; he led attacks on police stations before being captured and executed in 1924.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'hist-2-la-1',
        marks: 5,
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
        topicTag: 'Civil Disobedience Movement',
        question:
          'Why did Mahatma Gandhi launch the Salt March? How did different social groups participate in the Civil Disobedience Movement?',
        answerPoints: [
          'Salt was consumed by rich and poor alike; its tax and government monopoly revealed the most oppressive face of British rule, making it a unifying symbol.',
          'Rich peasant communities (Patidars of Gujarat, Jats of Uttar Pradesh) participated enthusiastically to protest high revenue demands during the Depression.',
          'Poorer peasantry wanted unpaid rent to landlords remitted, often joining radical movements led by Socialists and Communists.',
          'Indian business classes (FICCI, Purshottamdas Thakurdas, G. D. Birla) supported the movement initially to end colonial restrictions on trade and industry.',
          'Women participated on a large scale in protest marches, salt manufacturing, and picketing foreign cloth and liquor shops.',
        ],
      },
      {
        id: 'hist-2-la-2',
        marks: 5,
        year: 2023,
        setCode: 'CBSE 2023 Set 32/4/1',
        topicTag: 'Collective Belonging',
        question:
          'How did a variety of cultural processes capture the imagination of Indians and create a sense of collective belonging?',
        answerPoints: [
          'Figure or image of Bharat Mata created by Bankim Chandra Chattopadhyay (Vande Mataram) and Abanindranath Tagore gave the nation a visual identity.',
          'Revival of Indian folklore by Rabindranath Tagore in Bengal and Natesa Sastri in Madras preserved traditional tales as national culture.',
          'Nationalist flags — the Swadeshi tricolour (1921 Swaraj flag designed by Gandhiji with the spinning wheel) — served as symbols of defiance.',
          'Reinterpretation of India’s glorious past in art, architecture, science, mathematics, and trade countered British portrayals of Indians as backward.',
          'United struggles across regions, though with varying aspirations, gradually forged shared nationalist consciousness.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'hist-2-case-1',
        title: 'The Salt March and the Beginning of Civil Disobedience',
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
        passage:
          'On 31 January 1930, Mahatma Gandhi sent a letter to Viceroy Irwin stating eleven demands. The most stirring of all was the demand to abolish the salt tax. Viceroy Irwin was unwilling to negotiate. So Mahatma Gandhi started his famous salt march accompanied by 78 of his trusted volunteers. The march was over 240 miles, from Gandhiji’s ashram in Sabarmati to the Gujarati coastal town of Dandi. On 6 April he reached Dandi, and ceremonially violated the law, manufacturing salt by boiling sea water.',
        subQuestions: [
          {
            label: '(a)',
            question: 'How many volunteers accompanied Mahatma Gandhi on the Salt March from Sabarmati?',
            marks: 1,
            answer: '78 trusted volunteers.',
          },
          {
            label: '(b)',
            question: 'On which date did Gandhiji ceremonially break the salt law at Dandi?',
            marks: 1,
            answer: '6 April 1930.',
          },
          {
            label: '(c)',
            question: 'How was the Civil Disobedience Movement different from the Non-Cooperation Movement?',
            marks: 2,
            answer:
              'People were now asked not only to refuse cooperation with the British (as in 1921–22), but also to actively break colonial laws such as the salt law and forest laws.',
          },
        ],
      },
    ],
  },
  {
    id: 'hist-3',
    bookId: 'history',
    chapterNumber: 3,
    title: 'The Making of a Global World',
    ncertUnit: 'Section II: Livelihoods, Economies and Societies',
    summary:
      'Traces global interconnectedness from ancient Silk Routes and food exchanges to 19th-century colonialism, indentured labour, the Great Depression, and the Bretton Woods institutions.',
    keyTopics: [
      'Silk Routes & Cultural Exchange',
      'Food Travels: Spaghetti and Potato',
      'Conquest, Disease and Trade (Americas)',
      'Indentured Labour Migration',
      'Bretton Woods Twins (IMF & World Bank)',
    ],
    mcqs: [
      {
        id: 'hist-3-mcq-1',
        question: 'Which disease proved to be the deadliest killer for the native inhabitants of America after European arrival?',
        options: ['Cholera', 'Smallpox', 'Malaria', 'Typhoid'],
        correctIndex: 1,
        explanation:
          'Because of long isolation, America’s original inhabitants had no immunity against diseases like smallpox brought by Spanish conquerors.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
      },
      {
        id: 'hist-3-mcq-2',
        question: 'Which two institutions are popularly referred to as the "Bretton Woods twins"?',
        options: [
          'WTO and UNESCO',
          'IMF and the World Bank',
          'UN and NATO',
          'G-77 and NIEO',
        ],
        correctIndex: 1,
        explanation:
          'The International Monetary Fund (IMF) and the International Bank for Reconstruction and Development (World Bank) were established at the 1944 Bretton Woods Conference.',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/3/1',
      },
      {
        id: 'hist-3-mcq-3',
        question: 'Which global trade routes linked Asia with Europe and northern Africa before the 15th century?',
        options: ['Spice Sea Lane', 'Silk Routes', 'Amber Road', 'Trans-Saharan Way'],
        correctIndex: 1,
        explanation:
          'The Silk Routes were vibrant pre-modern trade and cultural links carrying Chinese silk, Indian textiles/spices, and precious metals.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'hist-3-sa-1',
        marks: 2,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
        topicTag: 'Silk Routes',
        question:
          '"The Silk Routes are a good example of vibrant pre-modern trade and cultural links between distant parts of the world." Substantiate with two examples.',
        answerPoints: [
          'Chinese silk cargoes, Indian textiles, and spices travelled westwards while gold and silver flowed from Europe to Asia.',
          'Christian missionaries, Muslim preachers, and Buddhist monks travelled along these routes, spreading faiths and cultural ideas.',
        ],
      },
      {
        id: 'hist-3-sa-2',
        marks: 3,
        year: 2025,
        setCode: 'CBSE 2025 Set 32/3/1',
        topicTag: 'Food & Biological Conquest',
        question:
          'Explain how the global transfer of disease in the pre-modern world helped in the colonisation of the Americas.',
        answerPoints: [
          'European conquest of the Americas was not merely due to superior firepower, but primarily due to germs such as smallpox.',
          'Native Americans had lived in isolation for millions of years and lacked immunity to Old World diseases.',
          'Smallpox spread deep into the continent ahead of European armies, decimating communities and paving the way for conquest.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'hist-3-la-1',
        marks: 5,
        year: 2023,
        setCode: 'CBSE 2023 Set 32/2/1',
        topicTag: 'Great Depression',
        question:
          'Explain the impact of the Great Depression (1929) on the Indian economy and Indian peasants.',
        answerPoints: [
          'India’s exports and imports nearly halved between 1928 and 1934 as international prices crashed.',
          'Wheat prices in India fell by 50%, severely hitting peasants producing for the world market.',
          'Despite falling agricultural prices, the colonial government refused to reduce revenue demands.',
          'Peasants fell deeper into indebtedness, using up savings, mortgaging lands, and selling jewellery/gold.',
          'Urban India fared slightly better as falling prices benefited salaried employees with fixed incomes and industrial investment grew under tariff protection.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'hist-3-case-1',
        title: 'Food Travels: From Americas to Europe and Asia',
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/2',
        passage:
          'Food offers many examples of long-distance cultural exchange. Traders and travellers introduced new crops to the lands they travelled. Many of our common foods such as potatoes, soya, groundnuts, maize, tomatoes, chillies, sweet potatoes, and so on were not known to our ancestors until about five centuries ago. Europe’s poor began to eat better and live longer with the introduction of the humble potato. Ireland’s poorest peasants became so dependent on potatoes that when disease destroyed the potato crop in the mid-1840s, hundreds of thousands died of starvation.',
        subQuestions: [
          {
            label: '(a)',
            question: 'Name any two crops introduced to Asia and Europe from the Americas after Columbus.',
            marks: 1,
            answer: 'Potatoes and tomatoes (or maize, chillies, soya, groundnuts).',
          },
          {
            label: '(b)',
            question: 'Which European country suffered catastrophic famine in the mid-1840s due to potato crop failure?',
            marks: 1,
            answer: 'Ireland.',
          },
          {
            label: '(c)',
            question: 'How did the introduction of the potato transform life in Europe?',
            marks: 2,
            answer:
              'It improved nutrition for Europe’s poor, allowing them to eat better and live longer, though over-dependence left Irish peasants vulnerable to famine.',
          },
        ],
      },
    ],
  },
  {
    id: 'hist-4',
    bookId: 'history',
    chapterNumber: 4,
    title: 'The Age of Industrialisation',
    ncertUnit: 'Section II: Livelihoods, Economies and Societies',
    summary:
      'Examines proto-industrialisation, the rise of factories in Britain, the pace of industrial change, colonial impact on Indian weavers, and early Indian entrepreneurs & advertisements.',
    keyTopics: [
      'Proto-Industrialisation in Europe',
      'Hand Labour vs Steam Power',
      'Gomasthas & Indian Weavers',
      'Manchester Comes to India',
      'Early Indian Industrialists & Advertisements',
    ],
    mcqs: [
      {
        id: 'hist-4-mcq-1',
        question: 'Who were the paid servants appointed by the East India Company to supervise weavers in India?',
        options: ['Jobbers', 'Gomasthas', 'Sepoys', 'Tahsildars'],
        correctIndex: 1,
        explanation:
          'The East India Company appointed paid supervisors called Gomasthas to check cloth quality, collect supplies, and bind weavers through advances.',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/1/1',
      },
      {
        id: 'hist-4-mcq-2',
        question: 'Who set up the first Indian jute mill in Calcutta in 1917?',
        options: ['Dwarkanath Tagore', 'Seth Hukumchand', 'Dinshaw Petit', 'Jamsetjee Nusserwanjee Tata'],
        correctIndex: 1,
        explanation:
          'Seth Hukumchand, a Marwari businessman, set up the first Indian jute mill in Calcutta in 1917.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/2/1',
      },
      {
        id: 'hist-4-mcq-3',
        question: 'In Victorian Britain, why did industrialists often prefer hand labour over expensive machines?',
        options: [
          'Machines were banned by Parliament',
          'Human labour was abundant and cheap, and seasonal industries needed flexible workforces',
          'Steam engines could not run in winter',
          'There were no raw materials for machines',
        ],
        correctIndex: 1,
        explanation:
          'Poor peasants and vagrants moved to cities in large numbers, keeping wages low; seasonal industries and intricate luxury goods also preferred hand labour.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'hist-4-sa-1',
        marks: 3,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/3/1',
        topicTag: 'Proto-Industrialisation',
        question: 'Explain any three features of proto-industrialisation in Europe before factories.',
        answerPoints: [
          'Merchants from towns moved to the countryside, supplying money to peasants and artisans to produce for an international market.',
          'Guilds in towns restricted entry of new merchants, pushing merchants to employ rural families.',
          'Poor peasants welcomed advances as it supplemented shrinking income from tiny plots and utilized family labour.',
        ],
      },
      {
        id: 'hist-4-sa-2',
        marks: 3,
        year: 2023,
        setCode: 'CBSE 2023 Set 32/4/1',
        topicTag: 'Jobbers',
        question: 'Who was a "Jobber"? Explain his role in the Indian factories of the early 20th century.',
        answerPoints: [
          'A jobber was an old and trusted worker employed by industrialists to recruit new workers for mills.',
          'He got people from his village, ensured them jobs, helped them settle in the city, and provided money in times of crisis.',
          'Over time, jobbers became figures of authority and power, often demanding money and gifts for their favours.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'hist-4-la-1',
        marks: 5,
        year: 2025,
        setCode: 'CBSE 2025 Set 32/2/1',
        topicTag: 'Indian Weavers & Manchester',
        question:
          'Explain the problems faced by Indian cotton weavers during the 19th century due to British colonial policies.',
        answerPoints: [
          'Export market collapsed as Manchester imports flooded India; import duties protected British goods while Indian textiles faced heavy duties in Britain.',
          'Local markets shrank because machine-made British cloth was much cheaper than handloom products.',
          'During the American Civil War (1860s), raw cotton supplies from the US were cut off, so Britain turned to India, driving raw cotton prices sky-high.',
          'Indian weavers were starved of affordable raw cotton and forced to buy it at exorbitant prices.',
          'By the end of the 19th century, Indian factories also began producing machine-made yarn and cloth, creating intense competition for handloom weavers.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'hist-4-case-1',
        title: 'Creating Consumers Through Advertisements',
        year: 2022,
        setCode: 'CBSE 2022 Sample/Board',
        passage:
          'One way in which new consumers are created is through advertisements. From the very beginning of the industrial age, advertisements have played a part in expanding the markets for products, and in shaping a new consumer culture. When Manchester industrialists began selling cloth in India, they put labels on the cloth bundles. The label was needed to make the place of manufacture and the name of the company familiar to the buyer. Images of Indian gods and goddesses regularly appeared on these labels.',
        subQuestions: [
          {
            label: '(a)',
            question: 'Why did Manchester industrialists put "MADE IN MANCHESTER" labels on cloth bundles?',
            marks: 1,
            answer: 'To signal quality and make the place of manufacture and company name familiar and trustworthy to Indian buyers.',
          },
          {
            label: '(b)',
            question: 'Why were images of Indian gods and goddesses printed on foreign cloth labels?',
            marks: 1,
            answer: 'To give divine approval to the goods and make foreign products appear familiar to Indian consumers.',
          },
          {
            label: '(c)',
            question: 'How did Indian manufacturers use advertisements to promote nationalist sentiment?',
            marks: 2,
            answer:
              'Indian manufacturers printed calendars and labels carrying patriotic messages stating that if you care for the nation, you should buy products made by Indians (Swadeshi).',
          },
        ],
      },
    ],
  },
  {
    id: 'hist-5',
    bookId: 'history',
    chapterNumber: 5,
    title: 'Print Culture and the Modern World',
    ncertUnit: 'Section III: Everyday Life, Culture and Politics',
    summary:
      'Chronicles the journey of print from East Asia and Gutenberg’s press in Europe to the Protestant Reformation, Reading Mania, and print’s transformative role in colonial India.',
    keyTopics: [
      'Woodblock Printing in China & Japan',
      'Gutenberg’s Printing Press (1448)',
      'Print and the Protestant Reformation',
      'Print in Colonial India (Rammohun Roy, Kesari)',
      'Vernacular Press Act (1878) & Women Writers',
    ],
    mcqs: [
      {
        id: 'hist-5-mcq-1',
        question: 'Which is the oldest Japanese book printed in AD 868?',
        options: ['Ukiyo', 'Diamond Sutra', 'Tripitaka Koreana', 'Jikji'],
        correctIndex: 1,
        explanation:
          'The Buddhist Diamond Sutra, containing six sheets of text and woodcut illustrations, was printed in Japan in AD 868.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
      },
      {
        id: 'hist-5-mcq-2',
        question: 'Who wrote the autobiography "Amar Jiban" in 1876, the first full-length autobiography published in Bengali?',
        options: [
          'Kailashbashini Debi',
          'Rashsundari Debi',
          'Tarabai Shinde',
          'Pandita Ramabai',
        ],
        correctIndex: 1,
        explanation:
          'Rashsundari Debi, a young married girl in an orthodox household in East Bengal, learnt to read in secret and wrote Amar Jiban in 1876.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
      },
      {
        id: 'hist-5-mcq-3',
        question: 'Who published the weekly newspaper "Bengal Gazette" starting in 1780?',
        options: [
          'Gangadhar Bhattacharya',
          'James Augustus Hickey',
          'Raja Rammohun Roy',
          'Bal Gangadhar Tilak',
        ],
        correctIndex: 1,
        explanation:
          'James Augustus Hickey began editing the Bengal Gazette, a weekly English magazine independent of colonial influence, in 1780.',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/2/1',
      },
      {
        id: 'hist-5-mcq-4',
        question: 'The Vernacular Press Act of 1878 was modelled on which country’s press laws?',
        options: ['French Press Laws', 'Irish Press Laws', 'American Press Laws', 'German Press Laws'],
        correctIndex: 1,
        explanation:
          'Passed in 1878, the Vernacular Press Act was modelled on the Irish Press Laws, giving the colonial government extensive rights to censor reports and editorials.',
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'hist-5-sa-1',
        marks: 3,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
        topicTag: 'Religious Reform',
        question:
          '"Print created the possibility of wide circulation of ideas and introduced a new world of debate and discussion." Explain with reference to Martin Luther.',
        answerPoints: [
          'In 1517, Martin Luther wrote Ninety Five Theses criticising practices and rituals of the Roman Catholic Church.',
          'Printed copies were immediately reproduced in vast numbers and read widely across Europe.',
          'This led to a division within the Church and the beginning of the Protestant Reformation; Luther remarked "Printing is the ultimate gift of God and the greatest one."',
        ],
      },
      {
        id: 'hist-5-sa-2',
        marks: 3,
        year: 2025,
        setCode: 'CBSE 2025 Set 32/3/1',
        topicTag: 'Print & Caste Reform',
        question: 'How did print culture help raise issues of caste discrimination in 19th-century India?',
        answerPoints: [
          'Jyotiba Phule wrote "Gulamgiri" (1871) exposing the injustices of the caste system.',
          'In the 20th century, B. R. Ambedkar in Maharashtra and E. V. Ramaswamy Naicker (Periyar) in Madras wrote powerfully on caste, widely read across India.',
          'Local protest movements and sects also published journals and tracts criticising ancient scriptures and envisioning a just future.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'hist-5-la-1',
        marks: 5,
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
        topicTag: 'Print & Women in India',
        question:
          'Analyse the impact of print culture on Indian women during the 19th and early 20th centuries.',
        answerPoints: [
          'Liberal husbands and fathers began educating women at home and sending them to newly set-up women’s schools after the mid-19th century.',
          'Journals carried writings by women and explained why women should be educated, along with syllabi and reading material for home-based schooling.',
          'Conservative families feared literate women would be corrupted by reading romances or widowhood curses, prompting women like Rashsundari Debi to read secretly and write Amar Jiban (1876).',
          'Social reformers like Kailashbashini Debi, Tarabai Shinde, and Pandita Ramabai wrote passionately about the miserable lives of upper-caste Hindu women and widows.',
          'Vernacular printing in Hindi, Urdu, Tamil, Bengali, and Marathi created journals edited by and for women, addressing education, widow remarriage, and national issues.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'hist-5-case-1',
        title: 'Print and Censorship: The Vernacular Press Act (1878)',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/1/1',
        passage:
          'After the revolt of 1857, the attitude to freedom of the press changed. Enraged Englishmen demanded a clamp down on the "native" press. As vernacular newspapers became assertively nationalist, the colonial government began debating measures of stringent control. In 1878, the Vernacular Press Act was passed, modelled on the Irish Press Laws. It provided the government with extensive rights to censor reports and editorials in the vernacular press.',
        subQuestions: [
          {
            label: '(a)',
            question: 'Why did the colonial attitude toward the Indian press change after 1857?',
            marks: 1,
            answer: 'Because vernacular newspapers became assertively nationalist and criticised colonial misrule.',
          },
          {
            label: '(b)',
            question: 'What powers did the Vernacular Press Act of 1878 grant the British government?',
            marks: 1,
            answer: 'Extensive rights to censor reports/editorials, issue warnings, and confiscate printing presses if warnings were ignored.',
          },
          {
            label: '(c)',
            question: 'How did Indian nationalists like Bal Gangadhar Tilak respond to press repression?',
            marks: 2,
            answer:
              'Despite repressive measures, nationalist newspapers grew across India; when Punjab revolutionaries were deported in 1907, Bal Gangadhar Tilak wrote sympathetically in "Kesari", leading to his imprisonment in 1908 and widespread protests.',
          },
        ],
      },
    ],
  },
];
