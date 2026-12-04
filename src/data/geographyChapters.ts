import { Chapter } from '../types/sst';

export const GEOGRAPHY_CHAPTERS: Chapter[] = [
  {
    id: 'geo-1',
    bookId: 'geography',
    chapterNumber: 1,
    title: 'Resources and Development',
    ncertUnit: 'Contemporary India – II',
    summary:
      'Covers resource classification, sustainable development, Agenda 21, land-use patterns in India, soil types (Alluvial, Black, Red, Laterite, Arid, Forest), and soil conservation methods.',
    keyTopics: [
      'Resource Planning in India',
      'Rio Earth Summit (1992) & Agenda 21',
      'Land Degradation & Conservation',
      'Major Soil Types of India',
      'Soil Erosion: Gullies, Sheet Erosion, Contour Ploughing',
    ],
    mcqs: [
      {
        id: 'geo-1-mcq-1',
        question: 'Which soil type is known as Regur soil and is ideal for growing cotton?',
        options: ['Alluvial Soil', 'Black Soil', 'Laterite Soil', 'Red and Yellow Soil'],
        correctIndex: 1,
        explanation:
          'Black soil (Regur soil) retains moisture well, develops deep cracks during hot weather for aeration, and is best suited for cotton cultivation.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
      },
      {
        id: 'geo-1-mcq-2',
        question: 'Where was the first International Earth Summit held in June 1992?',
        options: ['Kyoto', 'Rio de Janeiro', 'Stockholm', 'Johannesburg'],
        correctIndex: 1,
        explanation:
          'More than 100 heads of state met in Rio de Janeiro, Brazil, in 1992 to address environmental protection and socio-economic development.',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/2/1',
      },
      {
        id: 'geo-1-mcq-3',
        question: 'Which soil is formed due to intense leaching caused by heavy tropical rain?',
        options: ['Alluvial Soil', 'Laterite Soil', 'Arid Soil', 'Black Soil'],
        correctIndex: 1,
        explanation:
          'Laterite soil develops in areas with high temperature and heavy rainfall, resulting from intense leaching.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
      },
      {
        id: 'geo-1-mcq-4',
        isAssertionReason: true,
        question:
          'Assertion (A): Resource planning is essential for sustainable existence of all forms of life. Reason (R): Resources are unevenly distributed across different regions of India.',
        options: [
          'Both A and R are true and R is the correct explanation of A',
          'Both A and R are true but R is not the correct explanation of A',
          'A is true but R is false',
          'A is false but R is true',
        ],
        correctIndex: 1,
        explanation:
          'Both statements are true: resource planning supports sustainability, and uneven regional distribution makes balanced planning necessary, though regional disparity is one specific reason rather than the sole explanation for sustainability.',
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'geo-1-sa-1',
        marks: 3,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
        topicTag: 'Resource Planning',
        question: 'Describe the three sequential stages involved in resource planning in India.',
        answerPoints: [
          'Identification and inventory of resources across regions through surveying, mapping, and qualitative/quantitative estimation.',
          'Evolving a planning structure endowed with appropriate technology, skill, and institutional setup to implement resource development plans.',
          'Matching the resource development plans with overall national development plans.',
        ],
      },
      {
        id: 'geo-1-sa-2',
        marks: 3,
        year: 2023,
        setCode: 'CBSE 2023 Set 32/4/1',
        topicTag: 'Soil Conservation',
        question: 'Suggest any three measures to control soil erosion in hilly and arid regions.',
        answerPoints: [
          'Contour ploughing: Ploughing along contour lines slows down water flow down slopes.',
          'Terrace cultivation: Cutting steps on slopes restricts erosion, widely practised in the Western and Central Himalayas.',
          'Shelter belts: Planting rows of trees in arid regions checks wind speed and stabilises sand dunes.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'geo-1-la-1',
        marks: 5,
        year: 2025,
        setCode: 'CBSE 2025 Set 32/2/1',
        topicTag: 'Land Degradation',
        question: 'Explain the major human causes of land degradation in India and suggest measures to solve them.',
        answerPoints: [
          'Mining and quarrying leave deep scars and overburden in states like Jharkhand, Chhattisgarh, Madhya Pradesh, and Odisha.',
          'Overgrazing is a primary driver of land degradation in Gujarat, Rajasthan, Madhya Pradesh, and Maharashtra.',
          'Over-irrigation in Punjab, Haryana, and western Uttar Pradesh causes waterlogging, increasing soil salinity and alkalinity.',
          'Remedial steps include afforestation, proper management of grazing, and planting shelter belts.',
          'Control of mining activities, stabilisation of sand dunes with thorny bushes, and proper discharge/treatment of industrial effluents also curb degradation.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'geo-1-case-1',
        title: 'Alluvial Plains and Agricultural Productivity',
        year: 2026,
        setCode: 'CBSE 2026 Set 32/2/1',
        passage:
          'India’s northern plains owe their dense population and intensive agriculture to vast deposits laid down by the Indus, Ganga, and Brahmaputra river systems. Depending on age, these deposits are categorised into older Bangar with calcareous kankar nodules and newer Khadar composed of finer particles. Rich in potash, phosphoric acid, and lime, these soils support wheat, paddy, sugarcane, and pulses.',
        subQuestions: [
          {
            label: '(a)',
            question: 'Name the three river systems responsible for forming India’s northern alluvial plains.',
            marks: 1,
            answer: 'The Indus, the Ganga, and the Brahmaputra.',
          },
          {
            label: '(b)',
            question: 'Which variety of alluvial soil is more fertile: Bangar or Khadar?',
            marks: 1,
            answer: 'Khadar (new alluvium), as it has finer particles and is renewed frequently by floods.',
          },
          {
            label: '(c)',
            question: 'Mention two key nutrients found in alluvial soil and two crops grown on it.',
            marks: 2,
            answer:
              'Nutrients: Potash, phosphoric acid, and lime. Crops: Sugarcane, paddy, wheat, and pulses.',
          },
        ],
      },
    ],
  },
  {
    id: 'geo-2',
    bookId: 'geography',
    chapterNumber: 2,
    title: 'Forest and Wildlife Resources',
    ncertUnit: 'Contemporary India – II',
    summary:
      'Focuses on biodiversity conservation in India, the Wildlife Protection Act of 1972, Project Tiger, classification of forests, and community-led conservation movements like Chipko and Beej Bachao Andolan.',
    keyTopics: [
      'Indian Wildlife Protection Act (1972)',
      'Project Tiger (1973) & Tiger Reserves',
      'Reserved, Protected, and Unclassed Forests',
      'Chipko Movement & Joint Forest Management (JFM)',
      'Sacred Groves & Community Conservation',
    ],
    mcqs: [
      {
        id: 'geo-2-mcq-1',
        question: 'In which year was Project Tiger launched in India to protect declining tiger populations?',
        options: ['1971', '1972', '1973', '1975'],
        correctIndex: 2,
        explanation:
          'Project Tiger was launched in 1973 after the Wildlife Protection Act of 1972 to safeguard tigers and their habitats.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/2/1',
      },
      {
        id: 'geo-2-mcq-2',
        question: 'Which state passed the first resolution for Joint Forest Management (JFM) in 1988?',
        options: ['Madhya Pradesh', 'Odisha', 'Uttarakhand', 'Rajasthan'],
        correctIndex: 1,
        explanation:
          'Odisha passed the first formal Joint Forest Management resolution in 1988, involving local village institutions in protecting degraded forest land.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
      },
      {
        id: 'geo-2-mcq-3',
        question: 'Which category of forests constitutes more than half of India’s total forest land and is considered most valuable for conservation?',
        options: ['Unclassed Forests', 'Protected Forests', 'Reserved Forests', 'Sacred Groves'],
        correctIndex: 2,
        explanation:
          'Reserved forests cover more than half of total forest land in India and receive the strictest conservation protection.',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'geo-2-sa-1',
        marks: 3,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/3/1',
        topicTag: 'Forest Classification',
        question: 'Distinguish among Reserved, Protected, and Unclassed forests in India.',
        answerPoints: [
          'Reserved Forests: Cover over 50% of total forest land and are strictly protected for timber and wildlife conservation.',
          'Protected Forests: Account for nearly one-third of forest area and are protected from further depletion.',
          'Unclassed Forests: Consist of forests and wastelands belonging to both government and private individuals or communities, mostly in North-East India and Gujarat.',
        ],
      },
      {
        id: 'geo-2-sa-2',
        marks: 2,
        year: 2022,
        setCode: 'CBSE 2022 Term-II',
        topicTag: 'Sacred Groves',
        question: 'What are Sacred Groves? Give two examples of tree species revered by Indian communities.',
        answerPoints: [
          'Sacred groves are patches of virgin forest preserved untouched due to traditional religious beliefs and nature worship.',
          'The Mundas and Santhals worship Mahua and Kadamba trees, while Odisha and Bihar communities worship Tamarind and Mango during weddings.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'geo-2-la-1',
        marks: 5,
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
        topicTag: 'Community Conservation',
        question: 'Explain with examples how local communities have played a vital role in conserving forests and wildlife in India.',
        answerPoints: [
          'In Sariska Tiger Reserve (Rajasthan), villagers fought against mining activities by citing the Wildlife Protection Act.',
          'In Alwar district (Rajasthan), inhabitants of five villages declared 1,200 hectares as Bhairodev Dakav "Sonchuri" with self-made rules banning hunting.',
          'The Chipko Movement in the Himalayas successfully resisted deforestation and demonstrated community afforestation with indigenous species.',
          'Beej Bachao Andolan in Tehri and Navdanya showed that diverse crop production without synthetic chemicals is viable.',
          'Under Joint Forest Management (JFM), local village groups protect degraded forests in return for non-timber forest produce and a share in timber.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'geo-2-case-1',
        title: 'Wildlife Conservation Legislation in India',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/3/1',
        passage:
          'During the 1960s and 1970s, conservationists demanded a national wildlife protection programme. Consequently, India enacted the Wildlife Protection Act in 1972 with a nationwide list of protected species. Hunting was banned, habitats were given legal protection, and trade in wildlife products was restricted. Subsequent amendments in 1980, 1986, and 1991 expanded protection to butterflies, moths, beetles, and native plants.',
        subQuestions: [
          {
            label: '(a)',
            question: 'In which year was the Indian Wildlife Protection Act implemented?',
            marks: 1,
            answer: '1972.',
          },
          {
            label: '(b)',
            question: 'State one major restriction imposed under this Act.',
            marks: 1,
            answer: 'Ban on hunting and restriction on trade in wildlife products.',
          },
          {
            label: '(c)',
            question: 'How did the 1980, 1986, and 1991 amendments broaden biodiversity conservation?',
            marks: 2,
            answer:
              'They added hundreds of butterflies, moths, beetles, and dragonflies (1980/1986), and included six species of plants in 1991.',
          },
        ],
      },
    ],
  },
  {
    id: 'geo-3',
    bookId: 'geography',
    chapterNumber: 3,
    title: 'Water Resources',
    ncertUnit: 'Contemporary India – II',
    summary:
      'Analyses causes of water scarcity, multipurpose river valley projects (pros & cons), traditional water harvesting systems, and rooftop rainwater harvesting in India.',
    keyTopics: [
      'Causes of Water Scarcity',
      'Multipurpose River Projects (Bhakra Nangal, Hirakud)',
      'Narmada Bachao Andolan',
      'Traditional Harvesting: Guls, Kuls, Khadins, Tankas',
      'Bamboo Drip Irrigation & Tamil Nadu Rooftop Mandate',
    ],
    mcqs: [
      {
        id: 'geo-3-mcq-1',
        question: 'Which state became the first in India to make rooftop rainwater harvesting structures compulsory for all houses?',
        options: ['Rajasthan', 'Tamil Nadu', 'Meghalaya', 'Karnataka'],
        correctIndex: 1,
        explanation:
          'Tamil Nadu was the first state in India to mandate rooftop rainwater harvesting for every house across the state, with legal penalties for defaulters.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
      },
      {
        id: 'geo-3-mcq-2',
        question: 'In the Western Himalayas, diversion channels built for agriculture are locally known as:',
        options: ['Khadins', 'Johads', 'Guls or Kuls', 'Tankas'],
        correctIndex: 2,
        explanation:
          'In hill and mountainous regions like the Western Himalayas, people built diversion channels called guls or kuls for irrigation.',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/2/1',
      },
      {
        id: 'geo-3-mcq-3',
        question: 'Sardar Sarovar Dam is constructed across which river?',
        options: ['Mahanadi', 'Sutlej', 'Narmada', 'Krishna'],
        correctIndex: 2,
        explanation:
          'Sardar Sarovar Dam is built over the Narmada River in Gujarat, serving Gujarat, Rajasthan, Maharashtra, and Madhya Pradesh.',
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'geo-3-sa-1',
        marks: 3,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/2/1',
        topicTag: 'Water Scarcity',
        question: 'Explain three qualitative and quantitative factors causing water scarcity in India.',
        answerPoints: [
          'Growing population increases domestic water demand as well as food grain production needs.',
          'Over-exploitation of groundwater for irrigated dry-season agriculture lowers water tables.',
          'Industrialisation and urbanisation increase freshwater consumption and pollute rivers with untreated industrial and domestic waste.',
        ],
      },
      {
        id: 'geo-3-sa-2',
        marks: 3,
        year: 2025,
        setCode: 'CBSE 2025 Set 32/3/1',
        topicTag: 'Traditional Rainwater Harvesting',
        question: 'Describe how rainwater is harvested in the semi-arid regions of Rajasthan using tankas.',
        answerPoints: [
          'Houses in Bikaner, Phalodi, and Barmer had underground tanks called tankas built inside the main house or courtyard.',
          'Connected to sloping roofs via pipes, rain falling on rooftops was directed into the tankas after discarding the first spell to keep it clean.',
          'Stored water ("Palar Pani") remained available until the next monsoon and helped cool adjacent underground rooms during summer.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'geo-3-la-1',
        marks: 5,
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
        topicTag: 'Multipurpose Projects Debate',
        question:
          'Why are multipurpose river valley projects facing growing opposition in recent years? Explain five reasons.',
        answerPoints: [
          'Regulating and damming rivers affects their natural flow, causing poor sediment flow and excessive sedimentation at the reservoir bottom.',
          'Rockier stream beds destroy natural habitats for aquatic life and hinder fish migration for spawning.',
          'Reservoirs submerge existing fertile vegetation and agricultural soil, leading to decomposition over time.',
          'Large-scale displacement of local communities without adequate rehabilitation has sparked movements like Narmada Bachao Andolan.',
          'Availability of assured irrigation has shifted cropping patterns toward water-intensive commercial crops, causing soil salinisation and inter-state river disputes.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'geo-3-case-1',
        title: 'Bamboo Drip Irrigation in Meghalaya',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/2/1',
        passage:
          'In Meghalaya, a 200-year-old method of tapping stream and spring water using bamboo pipes remains widespread. About 18–20 litres of water enters the bamboo pipe system per minute, travels hundreds of metres over steep slopes, and eventually reduces to 20–80 drops per minute right at the roots of betel leaf or black pepper plants.',
        subQuestions: [
          {
            label: '(a)',
            question: 'Which Indian state is famous for the bamboo drip irrigation system?',
            marks: 1,
            answer: 'Meghalaya.',
          },
          {
            label: '(b)',
            question: 'What is the source of water tapped in this irrigation system?',
            marks: 1,
            answer: 'Perennial hill streams and natural springs.',
          },
          {
            label: '(c)',
            question: 'Why is this traditional system considered ecologically sustainable?',
            marks: 2,
            answer:
              'It uses locally biodegradable bamboo, relies solely on gravity without electricity, and delivers precise drops directly to plant roots with minimal water wastage.',
          },
        ],
      },
    ],
  },
  {
    id: 'geo-4',
    bookId: 'geography',
    chapterNumber: 4,
    title: 'Agriculture',
    ncertUnit: 'Contemporary India – II',
    summary:
      'Explores farming systems (Primitive Subsistence, Intensive Subsistence, Commercial), India’s three cropping seasons (Rabi, Kharif, Zaid), major food/non-food crops, and institutional/technological reforms.',
    keyTopics: [
      'Types of Farming & Jhumming',
      'Rabi, Kharif, and Zaid Cropping Seasons',
      'Rice, Wheat, Millets, Sugarcane, Tea & Coffee',
      'Fibre Crops: Cotton and Jute',
      'Bhoodan-Gramdan & Technological Reforms',
    ],
    mcqs: [
      {
        id: 'geo-4-mcq-1',
        question: 'Which of the following is a Rabi crop sown in winter and harvested in summer?',
        options: ['Paddy', 'Maize', 'Wheat', 'Jute'],
        correctIndex: 2,
        explanation:
          'Wheat, barley, peas, gram, and mustard are Rabi crops sown from October to December and harvested from April to June.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
      },
      {
        id: 'geo-4-mcq-2',
        question: 'Which crop is known as the "Golden Fibre" of India?',
        options: ['Cotton', 'Silk', 'Jute', 'Hemp'],
        correctIndex: 2,
        explanation:
          'Jute is called the Golden Fibre due to its golden-brown colour and high cash value in making gunny bags, mats, and ropes.',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/3/1',
      },
      {
        id: 'geo-4-mcq-3',
        question: 'Slash-and-burn agriculture is known as "Milpa" in Mexico and Central America. What is it called in North-Eastern India?',
        options: ['Bewar', 'Jhumming', 'Podu', 'Kuruwa'],
        correctIndex: 1,
        explanation:
          'In Assam, Meghalaya, Mizoram, and Nagaland, slash-and-burn farming is called Jhumming.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'geo-4-sa-1',
        marks: 3,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/2/1',
        topicTag: 'Cropping Seasons',
        question: 'Compare Rabi and Kharif cropping seasons in India with two crop examples each.',
        answerPoints: [
          'Kharif crops are sown with the onset of monsoon (June–July) and harvested in September–October (e.g., paddy, maize, jowar, cotton).',
          'Rabi crops are sown in winter (October–December) and harvested in summer (April–June) (e.g., wheat, mustard, gram, peas).',
          'Western temperate cyclones in winter help Rabi crops, while south-west monsoon rains support Kharif crops.',
        ],
      },
      {
        id: 'geo-4-sa-2',
        marks: 3,
        year: 2023,
        setCode: 'CBSE 2023 Set 32/1/1',
        topicTag: 'Climatic Conditions for Rice',
        question: 'State the geographical conditions required for the growth of rice in India.',
        answerPoints: [
          'Temperature: High temperature above 25°C and high humidity.',
          'Rainfall: Annual rainfall above 100 cm; in areas of lower rainfall like Punjab and Haryana, it relies on canal and tubewell irrigation.',
          'Regions: Plains of north and north-eastern India, coastal areas, and deltaic regions.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'geo-4-la-1',
        marks: 5,
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
        topicTag: 'Agricultural Reforms',
        question: 'Describe the technological and institutional reforms introduced by the Government of India to improve agriculture after independence.',
        answerPoints: [
          'Collectivisation, consolidation of land holdings, cooperation, and abolition of zamindari were prioritised soon after independence.',
          'The Green Revolution (package technology) and White Revolution (Operation Flood) boosted food grain and milk output in the 1960s–70s.',
          'Comprehensive land development programmes in the 1980s and 1990s introduced crop insurance against drought, flood, cyclone, fire, and disease.',
          'Grameen banks, cooperative societies, and banks were established to provide low-interest loans to farmers.',
          'Schemes such as Kisan Credit Card (KCC), Personal Accident Insurance Scheme (PAIS), Minimum Support Price (MSP), and special weather/agriculture bulletins on radio and TV support farmers.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'geo-4-case-1',
        title: 'Plantation Agriculture: Tea Cultivation in India',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/3/1',
        passage:
          'Tea is a classic example of plantation agriculture and a major beverage crop introduced to India by the British. The tea bush grows well in tropical and sub-tropical climates endowed with deep, fertile, well-drained soil rich in humus and organic matter. Warm, moist, frost-free weather throughout the year and frequent evenly distributed showers ensure continuous growth of tender leaves. Because tea plucking requires skill and care, it is a labour-intensive industry.',
        subQuestions: [
          {
            label: '(a)',
            question: 'Name two leading tea-producing states in India.',
            marks: 1,
            answer: 'Assam and West Bengal (hills of Darjeeling and Jalpaiguri) or Tamil Nadu / Kerala.',
          },
          {
            label: '(b)',
            question: 'Why does tea require evenly distributed showers throughout the year?',
            marks: 1,
            answer: 'Frequent showers ensure the continuous growth of tender tea leaves.',
          },
          {
            label: '(c)',
            question: 'State two soil conditions ideal for tea cultivation.',
            marks: 2,
            answer: 'Deep, fertile, and well-drained soil that is rich in humus and organic matter (without waterlogging).',
          },
        ],
      },
    ],
  },
  {
    id: 'geo-5',
    bookId: 'geography',
    chapterNumber: 5,
    title: 'Minerals and Energy Resources',
    ncertUnit: 'Contemporary India – II',
    summary:
      'Explains mineral modes of occurrence, ferrous and non-ferrous minerals (iron ore, manganese, bauxite, copper), coal/petroleum reserves, and the urgent shift toward non-conventional energy.',
    keyTopics: [
      'Modes of Occurrence of Minerals',
      'Ferrous Minerals: Iron Ore Belts & Manganese',
      'Non-Ferrous: Copper, Bauxite, Mica',
      'Conventional Energy: Coal, Petroleum, Natural Gas',
      'Non-Conventional Energy: Solar, Wind, Biogas, Geothermal',
    ],
    mcqs: [
      {
        id: 'geo-5-mcq-1',
        question: 'Which is the finest quality iron ore with up to 70% iron content and excellent magnetic qualities?',
        options: ['Hematite', 'Magnetite', 'Limonite', 'Siderite'],
        correctIndex: 1,
        explanation:
          'Magnetite is the highest-grade iron ore with up to 70% iron and strong magnetic properties prized in the electrical industry.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
      },
      {
        id: 'geo-5-mcq-2',
        question: 'Koderma-Gaya-Hazaribagh belt of Jharkhand is the leading producer of which mineral?',
        options: ['Bauxite', 'Mica', 'Copper', 'Iron Ore'],
        correctIndex: 1,
        explanation:
          'The Koderma–Gaya–Hazaribagh belt of Jharkhand is India’s foremost producer of mica, used widely in electrical and electronic industries.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/2/1',
      },
      {
        id: 'geo-5-mcq-3',
        question: 'Which non-conventional energy source taps natural heat from the Earth’s interior at places like Manikaran (Himachal Pradesh)?',
        options: ['Tidal Energy', 'Geothermal Energy', 'Biogas', 'Nuclear Energy'],
        correctIndex: 1,
        explanation:
          'Geothermal energy harnesses steam from hot underground rocks; experimental plants operate in Parvati Valley near Manikaran (HP) and Puga Valley (Ladakh).',
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'geo-5-sa-1',
        marks: 3,
        year: 2023,
        setCode: 'CBSE 2023 Set 32/2/1',
        topicTag: 'Conservation of Minerals',
        question: 'Why is there a pressing need to conserve mineral resources in India? Suggest two methods.',
        answerPoints: [
          'Minerals take millions of years to form, and the total volume of workable mineral deposits is only 1% of the Earth’s crust.',
          'Rapid extraction increases costs as mining moves to greater depths and lower grades.',
          'Conservation methods: Recycling of metals/scrap and using improved technologies to process low-grade ores economically.',
        ],
      },
      {
        id: 'geo-5-sa-2',
        marks: 3,
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
        topicTag: 'Coal Varieties',
        question: 'Distinguish between Anthracite, Bituminous, and Lignite coal.',
        answerPoints: [
          'Lignite: Low-grade brown coal, soft with high moisture content, notably found at Neyveli (Tamil Nadu).',
          'Bituminous: Buried deep and subjected to high temperatures; the most popular coal for commercial use and metallurgical smelting.',
          'Anthracite: The highest quality hard coal with maximum carbon content and minimal smoke.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'geo-5-la-1',
        marks: 5,
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
        topicTag: 'Non-Conventional Energy',
        question: '"Solar and wind energy have a bright future in India." Justify this statement with five arguments.',
        answerPoints: [
          'India is a tropical country receiving abundant sunlight across most regions throughout the year.',
          'Photovoltaic technology directly converts sunlight into electricity, reducing rural dependence on firewood and dung cakes.',
          'Solar plants help conserve manure for agriculture and curb indoor air pollution.',
          'India has a vast wind energy corridor, notably from Nagarcoil to Madurai in Tamil Nadu, alongside Gujarat, Rajasthan, and Karnataka.',
          'Both solar and wind are renewable, pollution-free, and reduce dependence on imported fossil fuels.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'geo-5-case-1',
        title: 'Hazards of Mining & Occupational Health',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/4/1',
        passage:
          'Miners face constant risks in underground and open-cast extraction. Inhaling fine mineral dust and toxic fumes leaves workers vulnerable to pulmonary diseases. Collapsing mine roofs, flooding, and underground coal fires pose persistent safety hazards. Meanwhile, dumping of mining slurry degrades nearby farmland and contaminates local streams.',
        subQuestions: [
          {
            label: '(a)',
            question: 'Name one common health hazard suffered by miners due to dust inhalation.',
            marks: 1,
            answer: 'Pulmonary / respiratory diseases (such as pneumoconiosis or silicosis).',
          },
          {
            label: '(b)',
            question: 'How does mining slurry affect surrounding water bodies?',
            marks: 1,
            answer: 'Dumping of waste and slurry clogs streams and contaminates freshwater sources.',
          },
          {
            label: '(c)',
            question: 'Suggest two measures to make mining safer and less environmentally damaging.',
            marks: 2,
            answer:
              'Strict enforcement of safety regulations (roof support, ventilation, protective gear) and scientific reclamation/afforestation of mined areas.',
          },
        ],
      },
    ],
  },
  {
    id: 'geo-6',
    bookId: 'geography',
    chapterNumber: 6,
    title: 'Manufacturing Industries',
    ncertUnit: 'Contemporary India – II',
    summary:
      'Assesses the role of manufacturing in economic development, industrial location factors, agro-based and mineral-based industries (cotton, jute, sugar, iron & steel, IT), and pollution control.',
    keyTopics: [
      'Importance of Manufacturing Sector',
      'Agro-Based Industries: Cotton, Jute, Sugar',
      'Mineral-Based: Iron & Steel, Aluminium, Cement',
      'Information Technology & Electronics',
      'Industrial Pollution & NTPC Environmental Measures',
    ],
    mcqs: [
      {
        id: 'geo-6-mcq-1',
        question: 'Which city is widely known as the "Electronic Capital of India"?',
        options: ['Hyderabad', 'Pune', 'Bengaluru', 'Chennai'],
        correctIndex: 2,
        explanation:
          'Bengaluru has emerged as the Electronic Capital of India, alongside major IT centres in Noida, Mumbai, Chennai, Hyderabad, and Pune.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/2/1',
      },
      {
        id: 'geo-6-mcq-2',
        question: 'Which industry is regarded as the basic or key industry because all other heavy, medium, and light industries depend on it for machinery?',
        options: ['Chemical Industry', 'Iron and Steel Industry', 'Automobile Industry', 'Cement Industry'],
        correctIndex: 1,
        explanation:
          'Iron and Steel is the basic industry supplying raw metal and machinery to engineering, construction, defence, and consumer goods industries.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
      },
      {
        id: 'geo-6-mcq-3',
        question: 'Why are sugar mills shifting toward Maharashtra and southern states in recent decades?',
        options: [
          'Lower labour cost only',
          'Higher sucrose content in cane and longer crushing season',
          'Absence of cooperative mills',
          'Proximity to coal mines',
        ],
        correctIndex: 1,
        explanation:
          'Cooler maritime climate in southern and western states provides higher sucrose content in sugarcane, a longer crushing season, and successful cooperatives.',
        year: 2023,
        setCode: 'CBSE 2023 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'geo-6-sa-1',
        marks: 3,
        year: 2022,
        setCode: 'CBSE 2022 Term-II',
        topicTag: 'Agriculture & Industry',
        question: '"Agriculture and industry are not exclusive of each other; they move hand in hand." Justify.',
        answerPoints: [
          'Agro-industries depend on agriculture for raw materials like cotton, sugarcane, jute, and oilseeds.',
          'In turn, manufacturing industries supply irrigation pumps, fertilisers, insecticides, PVC pipes, and tractors to boost farm productivity.',
          'Industrial demand raises farm incomes and commercialises agricultural production.',
        ],
      },
      {
        id: 'geo-6-sa-2',
        marks: 3,
        year: 2025,
        setCode: 'CBSE 2025 Set 32/2/1',
        topicTag: 'Chhotanagpur Iron & Steel',
        question: 'Why is the maximum concentration of iron and steel industries located in the Chhotanagpur Plateau region?',
        answerPoints: [
          'Low cost and high-grade availability of iron ore in nearby mines.',
          'Close proximity to coking coal, limestone, and manganese raw materials.',
          'Availability of cheap labour from surrounding states and vast growth potential in the domestic market.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'geo-6-la-1',
        marks: 5,
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/1',
        topicTag: 'Industrial Pollution Control',
        question: 'Suggest five practical steps to minimise environmental degradation caused by manufacturing industries.',
        answerPoints: [
          'Minimising water use by reusing and recycling water in two or more successive stages.',
          'Harvesting rainwater to meet industrial water requirements and treating hot water/effluents before releasing into rivers.',
          'Treating industrial effluents in three phases: primary (mechanical screening), secondary (biological), and tertiary (chemical/physical recycling).',
          'Fitting smokestacks with electrostatic precipitators, fabric filters, scrubbers, and inertial separators to curb particulate emissions.',
          'Replacing coal with oil or gas in factories, fitting silencers on generators, and developing green belts for ecological balance.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'geo-6-case-1',
        title: 'NTPC’s Proactive Approach to Environmental Protection',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
        passage:
          'NTPC, a major power-providing corporation in India, holds ISO certification for its Environment Management System (EMS 14001). The corporation follows a proactive policy to preserve water, soil, and air around its power plants through optimal equipment utilisation, ash utilisation, green-belt development, and ecological monitoring.',
        subQuestions: [
          {
            label: '(a)',
            question: 'Which ISO certification does NTPC hold for its Environment Management System?',
            marks: 1,
            answer: 'ISO 14001 (EMS).',
          },
          {
            label: '(b)',
            question: 'How does NTPC minimise waste generation at thermal power stations?',
            marks: 1,
            answer: 'By maximising ash utilisation through ash pond management and recycling systems.',
          },
          {
            label: '(c)',
            question: 'Mention two ecological steps taken by NTPC around its power plants.',
            marks: 2,
            answer:
              'Developing green belts to nurture ecological balance and deploying online ecological monitoring databases across all stations.',
          },
        ],
      },
    ],
  },
  {
    id: 'geo-7',
    bookId: 'geography',
    chapterNumber: 7,
    title: 'Lifelines of National Economy',
    ncertUnit: 'Contemporary India – II',
    summary:
      'Examines transport networks (Roadways, Railways, Pipelines, Waterways, Airways), Golden Quadrilateral superhighways, major Indian seaports, communication, and international trade/tourism.',
    keyTopics: [
      'Roadways vs Railways (Golden Quadrilateral)',
      'Pipeline Transport & Inland Waterways',
      'Major Seaports of East & West Coast',
      'Airways & Border Roads Organisation',
      'International Trade & Balance of Trade',
    ],
    mcqs: [
      {
        id: 'geo-7-mcq-1',
        question: 'Which port was the first port developed soon after Independence to ease the volume of trade on Mumbai port?',
        options: ['Marmagao', 'Kandla (Deendayal Port)', 'New Mangalore', 'Kochi'],
        correctIndex: 1,
        explanation:
          'Kandla (Deendayal Port) in Kuchchh, Gujarat, was developed immediately after Independence following the loss of Karachi port.',
        year: 2022,
        setCode: 'CBSE 2022 Term-II',
      },
      {
        id: 'geo-7-mcq-2',
        question: 'Which National Waterway connects Allahabad (Prayagraj) and Haldia along the Ganga river?',
        options: ['National Waterway No. 1', 'National Waterway No. 2', 'National Waterway No. 3', 'National Waterway No. 4'],
        correctIndex: 0,
        explanation:
          'National Waterway No. 1 runs for 1,620 km along the Ganga river between Prayagraj (Allahabad) and Haldia.',
        year: 2024,
        setCode: 'CBSE 2024 Set 32/1/1',
      },
      {
        id: 'geo-7-mcq-3',
        question: 'Which major superhighway project links Delhi, Kolkata, Chennai, and Mumbai with six lanes?',
        options: [
          'North-South Corridor',
          'East-West Corridor',
          'Golden Quadrilateral',
          'Bharatmala Express',
        ],
        correctIndex: 2,
        explanation:
          'The Golden Quadrilateral is a six-lane superhighway network linking India’s four metro cities — Delhi, Kolkata, Chennai, and Mumbai.',
        year: 2025,
        setCode: 'CBSE 2025 Set 32/1/1',
      },
    ],
    shortAnswers: [
      {
        id: 'geo-7-sa-1',
        marks: 3,
        year: 2023,
        setCode: 'CBSE 2023 Set 32/2/1',
        topicTag: 'Importance of Roadways',
        question: 'Why do roadways continue to hold an edge over railways in India? Give three reasons.',
        answerPoints: [
          'Construction cost of roads is much lower than that of railway lines.',
          'Roads can traverse comparatively more dissected and undulating topography and steep mountain slopes.',
          'Road transport is economical for a few persons and small cargo over short distances, and provides door-to-door service.',
        ],
      },
      {
        id: 'geo-7-sa-2',
        marks: 2,
        year: 2022,
        setCode: 'CBSE 2022 Term-II',
        topicTag: 'Pipeline Network',
        question: 'State two advantages of pipeline transport in India.',
        answerPoints: [
          'Initial laying costs are high, but subsequent running costs are minimal.',
          'It rules out trans-shipment losses or delays in transporting crude oil, petroleum products, and natural gas.',
        ],
      },
    ],
    longAnswers: [
      {
        id: 'geo-7-la-1',
        marks: 5,
        year: 2025,
        setCode: 'CBSE 2025 Set 32/3/1',
        topicTag: 'Tourism as a Trade',
        question: '"Tourism in India has grown substantially over the last three decades and serves as an important trade." Explain.',
        answerPoints: [
          'Over 15 million people are directly engaged in India’s tourism industry.',
          'Tourism promotes national integration and provides support to local handicrafts and cultural pursuits.',
          'It fosters international understanding about Indian culture and heritage.',
          'Foreign tourists visit India for heritage, eco, adventure, cultural, medical, and business tourism, earning valuable foreign exchange.',
          'Improved air connectivity, digital booking, and hospitality infrastructure continue to expand regional employment.',
        ],
      },
    ],
    caseBased: [
      {
        id: 'geo-7-case-1',
        title: 'Airways in North-Eastern India',
        year: 2026,
        setCode: 'CBSE 2026 Set 32/1/2',
        passage:
          'Air transport is the fastest, most comfortable, and most prestigious mode of travel. Across India’s north-eastern states, big rivers, dissected relief, dense forests, and frequent floods make road and rail construction exceptionally difficult. Air travel overcomes these geographic barriers smoothly, and special provisions exist to extend affordable connectivity to ordinary citizens in this region.',
        subQuestions: [
          {
            label: '(a)',
            question: 'Why is air transport particularly preferred in North-Eastern India?',
            marks: 1,
            answer: 'Because of big rivers, dissected relief, dense forests, and frequent floods that hinder surface transport.',
          },
          {
            label: '(b)',
            question: 'Which helicopter service supports offshore oil operations and inaccessible Himalayan terrain?',
            marks: 1,
            answer: 'Pawanhans Helicopters Ltd.',
          },
          {
            label: '(c)',
            question: 'Mention two broader advantages of air travel for India’s economy.',
            marks: 2,
            answer:
              'It covers difficult terrain (high mountains, dreary deserts, long oceanic stretches) rapidly and connects international trade and emergency relief hubs.',
          },
        ],
      },
    ],
  },
];
