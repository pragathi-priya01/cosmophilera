// Complete 35-Country Dataset for Cosmophilera
// Every country contains complete, unified data for all 9 sections and high-definition representative Unsplash images.

export const countriesData = [
  // --- ASIA (10) ---
  {
    id: "japan",
    name: "Japan",
    code: "JP",
    capital: "Tokyo",
    region: "Asia",
    description: "Where timeless ancient traditions harmoniously meet futuristic innovation.",
    tags: ["History", "Food", "Work", "Study", "Technology", "Safest"],
    searchKeywords: ["japan", "tokyo", "anime", "sushi", "mount fuji", "ramen", "samurai", "kyoto"],
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=800",
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?q=80&w=800",
      "https://images.unsplash.com/photo-1492571350019-22de08371fd3?q=80&w=800"
    ],
    quickFacts: {
      capital: "Tokyo",
      population: "~124 million",
      language: "Japanese",
      currency: "Japanese Yen (¥)",
      climate: "Temperate with 4 distinct seasons",
      costOfLiving: "High in Tokyo, Moderate in rural prefectures",
      safetyRating: "9.8 / 10 (Extremely Safe)",
      visaOverview: "90-day visa-free for 68+ countries; MEXT student & Specified Skilled Worker visas."
    },
    culture: {
      history: "A land shaped by samurai ethics, Shinto animism, Buddhist philosophy, and rapid Post-Meiji modernization into a global technology powerhouse.",
      values: ["Harmonious relations (Wa)", "Deep politeness (Reigi)", "Mastery in craft (Shokunin)", "Public face vs true feelings (Honne & Tatemae)"],
      lifestyle: "Quiet mindfulness, meticulous cleanliness, transit efficiency, and appreciation for seasonal changes.",
      socialMindset: "Priority on group consensus, avoiding public loudness, and leaving spaces cleaner than you found them."
    },
    traditions: ["Omotenashi: Selfless hospitality", "Sado: Mindful tea ceremony", "Hanami: Spring cherry blossom viewing picnics", "Hatsumode: First temple visit of the New Year"],
    etiquette: {
      greetings: "Bowing (ojigi) is standard. Casual nod for peers, 30° bow for business, 45° bow for deep respect.",
      communicationStyle: "High-context and indirect. Avoid blunt 'No'; instead use 'It is difficult' or subtle body language.",
      diningManners: "Never stick chopsticks vertically into rice. Slurp noodles loudly to show enjoyment.",
      workplaceBehavior: "Punctuality is absolute (arrive 10 mins early). Present business cards (Meishi) with both hands.",
      publicBehavior: "Never talk loudly on trains. Take shoes off in genkan (entrances). Tipping is strictly not accepted."
    },
    cultureRules: {
      dos: ["Remove shoes when stepping onto raised floors or tatami mats", "Use two hands when receiving gifts or cards", "Slurp your noodles to aerate flavors"],
      donts: ["Do not tip anywhere", "Do not eat or drink while walking on the street", "Do not point with your fingers or chopsticks"]
    },
    food: {
      traditionalDishes: [
        { name: "Edomae Sushi", description: "Vinegared rice paired with super-fresh raw seafood.", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=400" },
        { name: "Tonkotsu Ramen", description: "Rich, creamy pork bone broth served with springy noodles.", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=400" }
      ],
      eatingHabits: "Small, seasonally curated plates eaten with chopsticks. Meals begin with 'Itadakimasu'.",
      foodEtiquette: "Hold rice bowl close to mouth when eating. Never leave rice grains behind."
    },
    festivals: [
      { name: "Gion Matsuri", origin: "Kyoto", meaning: "Purification from epidemic spirits", celebrationStyle: "Massive wooden float processions (Yamaboko) through historic streets." },
      { name: "Nebuta Matsuri", origin: "Aomori", meaning: "Summoning brave warrior spirits", celebrationStyle: "Illuminated paper lantern floats with Haneto dancers." }
    ],
    travelGuide: {
      topAttractions: ["Mount Fuji & Five Lakes", "Kyoto Fushimi Inari Shrine", "Tokyo Shibuya Crossing", "Hiroshima Peace Memorial", "Nara Deer Park"],
      hiddenGems: ["Takaragawa Onsen in Gunma", "Takayama Historic Old Town", "Yakushima Primeval Forest"],
      safetyTips: ["Earthquake preparedness apps recommended", "Crime is extremely low day and night"]
    },
    studyAbroad: {
      topUniversities: ["University of Tokyo", "Kyoto University", "Waseda University", "Tokyo Institute of Technology"],
      studentLife: "Rich university clubs, part-time job opportunities (Arubaito), and affordable student cafeterias."
    },
    workingAbroad: {
      workCulture: "Dedicated team harmony, high attention to quality, and evening nomikai (networking drinks).",
      keyIndustries: ["Automotive & Robotics", "Video Games & Anime", "Precision Engineering", "AI & Biotech"],
      averageSalaryNote: "Average tech salary ranges from ¥5M to ¥11M annually ($35,000 - $75,000 USD)."
    },
    language: {
      context: "Japanese uses honorific levels (Keigo) based on social hierarchy and politeness.",
      phrases: [
        { phrase: "Konnichiwa", translation: "Hello / Good day", pronunciation: "Kohn-nee-chee-wah", whenToUse: "Daytime greeting" },
        { phrase: "Arigatou Gozaimasu", translation: "Thank you very much", pronunciation: "Ah-ree-gah-toh Goh-zah-ee-mahs", whenToUse: "Polite gratitude" },
        { phrase: "Sumimasen", translation: "Excuse me / Sorry", pronunciation: "Soo-mee-mah-sen", whenToUse: "Getting attention or apologizing" }
      ]
    },
    interestingFacts: [
      "Japan has over 5.5 million vending machines offering hot coffee, soups, and ice cream.",
      "Trains in Japan are among the most punctual in the world, with average delays under 60 seconds."
    ]
  },
  {
    id: "india",
    name: "India",
    code: "IN",
    capital: "New Delhi",
    region: "Asia",
    description: "A vibrant land of kaleidoscopic cultures, ancient philosophies, and culinary majesty.",
    tags: ["History", "Food", "Culture", "Budget Friendly", "Festivals"],
    searchKeywords: ["india", "taj mahal", "curry", "delhi", "mumbai", "bollywood", "yoga", "jaipur"],
    image: "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?q=80&w=800",
      "https://images.unsplash.com/photo-1564507592333-c60657eea523?q=80&w=800",
      "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800"
    ],
    quickFacts: {
      capital: "New Delhi",
      population: "~1.43 billion",
      language: "Hindi & English (plus 21 official regional languages)",
      currency: "Indian Rupee (₹)",
      climate: "Tropical monsoon to alpine in the Himalayas",
      costOfLiving: "Very affordable for international travelers and expats",
      safetyRating: "8.0 / 10 (Standard travel vigilance advised)",
      visaOverview: "Easy e-Tourist Visas available online for 160+ nationalities."
    },
    culture: {
      history: "Home of the Indus Valley Civilization, birth land of Hinduism, Buddhism, Jainism, and Sikhism, with majestic dynasties like the Guptas and Mughals.",
      values: ["Atithi Devo Bhava (Guest is God)", "Family cohesion & respect for elders", "Spiritual seeker mindset", "Jugaad (Creative problem solving)"],
      lifestyle: "Vibrant community celebrations, bustling bazaars, morning tea rituals, and deep family connections.",
      socialMindset: "Warm hospitality, expressive hand gestures, joint-family dynamics, and festival spirit."
    },
    traditions: ["Namaste Greeting: Pressing palms together at chest level", "Chai Culture: Socializing over hot spiced milk tea", "Rangoli Art: Floor decoration welcoming blessings"],
    etiquette: {
      greetings: "Namaste with palms joined and a slight bow. Handshakes common in corporate settings.",
      communicationStyle: "Expressive and warm. Direct 'No' is often mitigated politely with 'We will try'.",
      diningManners: "Eat with the right hand (left hand considered unclean for eating). Wash hands before/after meal.",
      workplaceBehavior: "Relationships and personal rapport precede contract negotiations.",
      publicBehavior: "Dress modestly when visiting holy shrines. Remove footwear at entrances."
    },
    cultureRules: {
      dos: ["Always use your right hand for eating or giving items", "Dress modestly when entering religious sites", "Accept offered tea or water gracefully"],
      donts: ["Do not point soles of your feet at people or holy symbols", "Do not touch food with your left hand", "Do not enter homes with street shoes on"]
    },
    food: {
      traditionalDishes: [
        { name: "Hyderabadi Biryani", description: "Fragrant basmati rice layered with spiced marinated meat and saffron.", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=400" },
        { name: "Masala Dosa", description: "Crispy fermented rice crepe stuffed with spiced potato mash served with chutneys.", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=400" }
      ],
      eatingHabits: "Communal meals served on thalis or banana leaves, rich with fresh herbs, ghee, and roasted spices.",
      foodEtiquette: "Mix rice and curry with fingertips of right hand. Share food generously."
    },
    festivals: [
      { name: "Diwali", origin: "Pan-India", meaning: "Festival of lights celebrating victory of light over darkness", celebrationStyle: "Illuminated oil lamps (diyas), fireworks, sweets, and family gatherings." },
      { name: "Holi", origin: "Pan-India", meaning: "Festival of colors welcoming Spring", celebrationStyle: "Playing with vibrant dry colors (gulal), water cannons, and festive music." }
    ],
    travelGuide: {
      topAttractions: ["Taj Mahal in Agra", "Pink City Palaces of Jaipur", "Backwaters of Kerala", "Varanasi Ganges Ghats", "Golden Temple in Amritsar"],
      hiddenGems: ["Living Root Bridges of Meghalaya", "Spiti Valley Cold Desert", "Hampi Ruins"],
      safetyTips: ["Drink bottled or purified water", "Use registered rideshare apps in cities"]
    },
    studyAbroad: {
      topUniversities: ["Indian Institutes of Technology (IITs)", "Indian Institutes of Management (IIMs)", "Delhi University", "IISc Bangalore"],
      studentLife: "Vibrant campus fests, affordable street food, diverse peer networks, and rich academic research."
    },
    workingAbroad: {
      workCulture: "High tech orientation, adaptive problem solving, and energetic team collaborations.",
      keyIndustries: ["IT & Software Services", "Pharmaceuticals", "Fintech & Startups", "Engineering"],
      averageSalaryNote: "Competitive tech salaries ranging ₹12L to ₹45L INR ($15,000 - $55,000 USD)."
    },
    language: {
      context: "Hindi is widely understood in North India, while South India uses Dravidian languages like Tamil, Telugu, and Kannada.",
      phrases: [
        { phrase: "Namaste", translation: "Hello / I bow to you", pronunciation: "Nah-mah-stay", whenToUse: "Universal respectful greeting" },
        { phrase: "Dhanyavaad", translation: "Thank you", pronunciation: "Dhun-yuh-vaad", whenToUse: "Expressing formal thanks" },
        { phrase: "Kaise ho?", translation: "How are you?", pronunciation: "Ky-say hoh", whenToUse: "Casual inquiry" }
      ]
    },
    interestingFacts: [
      "India is the birthplace of Chess, Yoga, Ayurveda, and the mathematical concept of Zero.",
      "The Kumbh Mela gathering in India is so large it can be seen from space satellites."
    ]
  },
  {
    id: "south-korea",
    name: "South Korea",
    code: "KR",
    capital: "Seoul",
    region: "Asia",
    description: "The electric pulsing epicenter of K-culture, smart technology, and royal Hanok history.",
    tags: ["Technology", "Food", "Culture", "Study", "Safest"],
    searchKeywords: ["south korea", "korea", "seoul", "k-pop", "bts", "kimchi", "k-drama", "korean bbq"],
    image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?q=80&w=800",
      "https://images.unsplash.com/photo-1517154421773-0529f29ea451?q=80&w=800",
      "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?q=80&w=800"
    ],
    quickFacts: {
      capital: "Seoul",
      population: "~51.7 million",
      language: "Korean",
      currency: "South Korean Won (₩)",
      climate: "4 distinct seasons (snowy winter, cherry blossom spring)",
      costOfLiving: "High in Seoul, moderate in Busan and Daegu",
      safetyRating: "9.7 / 10 (World-class safety)",
      visaOverview: "K-ETA automated electronic authorization for 110+ countries."
    },
    culture: {
      history: "A heritage spanning ancient Joseon dynasties to the miraculous Han River economic rise and global Hallyu cultural wave.",
      values: ["Jeong (Deep emotional connection)", "Nunchi (Social awareness gauge)", "Respect for elders & seniority", "Pali-Pali (Fast-paced efficiency)"],
      lifestyle: "24/7 convenience culture, trendy café hopping, skincare aesthetics, and late-night street food.",
      socialMindset: "High group etiquette, trend awareness, age-based honorifics, and meticulous cleanliness."
    },
    traditions: ["Chuseok: Autumn harvest thanksgiving", "Seollal: Lunar New Year bow rituals", "Hanbok Wearing: Wearing traditional robes at palaces"],
    etiquette: {
      greetings: "Bowing with hands together in front or at sides. Two hands used when pouring drinks for elders.",
      communicationStyle: "Polite and high-context. Respect age hierarchy in speech levels.",
      diningManners: "Wait for the oldest person at table to pick up spoon first. Never leave chopsticks sticking in rice.",
      workplaceBehavior: "Strong commitment, punctuality, and post-work team dinners (Hoesik).",
      publicBehavior: "Keep voice quiet on subway trains. Don't take reserved seats for elderly."
    },
    cultureRules: {
      dos: ["Use two hands when handing or receiving money/cards", "Turn head away slightly when drinking with an elder", "Separate recycling strictly"],
      donts: ["Do not write names in red ink (symbolizes death)", "Do not pour your own drink in group dinners", "Do not sit in elder seats on subway"]
    },
    food: {
      traditionalDishes: [
        { name: "Korean BBQ (Samgyeopsal)", description: "Grilled pork belly wrapped in sesame leaves with ssamjang and garlic.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400" },
        { name: "Bibimbap", description: "Warm rice topped with seasoned vegetables, beef, fried egg, and gochujang sauce.", image: "https://images.unsplash.com/photo-1553163147-622ab57be1c7?q=80&w=400" }
      ],
      eatingHabits: "Communal banchan side dishes with rice, soup, and long metal chopsticks.",
      foodEtiquette: "Hold glass with both hands when an elder pours drink for you."
    },
    festivals: [
      { name: "Boryeong Mud Festival", origin: "Boryeong", meaning: "Mineral mud wellness and summer celebration", celebrationStyle: "Massive mud slides, wrestling, and beach music concerts." }
    ],
    travelGuide: {
      topAttractions: ["Gyeongbokgung Palace", "N Seoul Tower", "Jeju Island Basalt Columns", "Busan Gamcheon Culture Village", "Bukchon Hanok Village"],
      hiddenGems: ["Suncheon Bay Wetland Reserve", "Jeonju Hanok Village", "Seoraksan National Park"],
      safetyTips: ["Extremely safe day and night", "Public transport T-money card works nationwide"]
    },
    studyAbroad: {
      topUniversities: ["Seoul National University (SNU)", "KAIST", "Yonsei University", "Korea University (SKY)"],
      studentLife: "Intense study sessions in 24-hour study cafés, lively university festivals, and tech labs."
    },
    workingAbroad: {
      workCulture: "Fast-paced execution, dedication to team milestones, and active after-work socialization.",
      keyIndustries: ["Semiconductors & Electronics", "K-Beauty & Fashion", "Automotive & Shipbuilding", "K-Pop Entertainment"],
      averageSalaryNote: "Average tech salary ranges from ₩45M to ₩95M ($35,000 - $70,000 USD)."
    },
    language: {
      context: "Hangul alphabet was created scientifically by King Sejong in 1443.",
      phrases: [
        { phrase: "Annyeonghaseyo", translation: "Hello", pronunciation: "Ahn-nyong-hah-seh-yoh", whenToUse: "Standard polite greeting" },
        { phrase: "Gamsahamnida", translation: "Thank you", pronunciation: "Gahm-sah-hahm-nee-dah", whenToUse: "Polite gratitude" },
        { phrase: "Osho-oseyo", translation: "Welcome", pronunciation: "Oh-soh-oh-seh-yoh", whenToUse: "Store greetings" }
      ]
    },
    interestingFacts: [
      "South Korea has the world's fastest average internet speed and universal 5G coverage.",
      "Over 50% of the South Korean population lives in the Seoul Capital Area."
    ]
  },
  {
    id: "china",
    name: "China",
    code: "CN",
    capital: "Beijing",
    region: "Asia",
    description: "An ancient civilization of imperial dynasties, grand monuments, and cutting-edge megacities.",
    tags: ["History", "Food", "Culture", "Technology", "Adventure"],
    searchKeywords: ["china", "beijing", "shanghai", "great wall", "terracotta warriors", "dim sum", "kung fu"],
    image: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?q=80&w=800",
      "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?q=80&w=800",
      "https://images.unsplash.com/photo-1509100194014-d49809396dad?q=80&w=800"
    ],
    quickFacts: {
      capital: "Beijing",
      population: "~1.41 billion",
      language: "Mandarin Chinese",
      currency: "Renminbi / Yuan (¥)",
      climate: "Subarctic in North to tropical in South",
      costOfLiving: "Moderate, higher in Shanghai and Shenzhen",
      safetyRating: "9.2 / 10 (Very safe urban environment)",
      visaOverview: "144-hour transit visa exemption for 54 countries; 15-day visa-free for select nations."
    },
    culture: {
      history: "Five thousand years of continuous recorded history marked by powerful dynasties, the Silk Road, and unprecedented 21st-century urban growth.",
      values: ["Filial piety (Xiao)", "Social harmony (Hexie)", "Saving face (Mianzi)", "Perseverance (Chiku)"],
      lifestyle: "High-speed rail travel, mobile payment integration (WeChat/Alipay), tea culture, and park tai-chi.",
      socialMindset: "Respect for hierarchy, family obligations, and strategic long-term thinking."
    },
    traditions: ["Spring Festival (Lunar New Year)", "Mid-Autumn Festival Mooncakes", "Tea Ceremony Art (Gongfu Cha)"],
    etiquette: {
      greetings: "Nod or light handshake. Address elders or business contacts with formal titles.",
      communicationStyle: "Polite, indirect, and focused on maintaining social harmony (Mianzi).",
      diningManners: "Never stick chopsticks upright in a rice bowl. Host usually toasts first.",
      workplaceBehavior: "High respect for rank and seniority. Business cards given/received with both hands.",
      publicBehavior: "Mobile payments are standard everywhere. Keep public order."
    },
    cultureRules: {
      dos: ["Use both hands to present business cards or gifts", "Try food offered by hosts", "Download mobile payment apps prior to travel"],
      donts: ["Do not stick chopsticks straight down into rice", "Do not cause someone to lose face publicly", "Do not leave clock gifts (associated with funerals)"]
    },
    food: {
      traditionalDishes: [
        { name: "Peking Roast Duck", description: "Crispy skin duck served with thin pancakes, scallions, and sweet bean sauce.", image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?q=80&w=400" },
        { name: "Dim Sum Dumplings", description: "Bite-sized savory dumplings steamed in bamboo baskets.", image: "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?q=80&w=400" }
      ],
      eatingHabits: "Shared round-table dining with lazy susans, pairing dishes with hot tea.",
      foodEtiquette: "Leave a tiny morsel of food on plate to show host provided more than enough."
    },
    festivals: [
      { name: "Chinese New Year", origin: "Pan-China", meaning: "Welcoming Spring and family reunion", celebrationStyle: "Red lanterns, dragon dances, fireworks, and red money envelopes (Hongbao)." }
    ],
    travelGuide: {
      topAttractions: ["Great Wall of China", "Forbidden City in Beijing", "Terracotta Army in Xi'an", "Li River in Guilin", "Shanghai Bund Skyline"],
      hiddenGems: ["Zhangjiajie Avatar Mountains", "Jiuzhaigou National Park", "Pingyao Ancient City"],
      safetyTips: ["Download local navigation and translation apps", "High-speed trains are fast and reliable"]
    },
    studyAbroad: {
      topUniversities: ["Tsinghua University", "Peking University", "Fudan University", "Zhejiang University"],
      studentLife: "State-of-the-art research facilities, government CSC scholarships, and international dorms."
    },
    workingAbroad: {
      workCulture: "Goal-oriented, rapid tech iteration, and strong team execution.",
      keyIndustries: ["AI & E-Commerce", "Electric Vehicles & Solar", "Manufacturing & Supply Chain", "Hardware Tech"],
      averageSalaryNote: "Competitive tech salaries ranging ¥200k to ¥600k RMB ($30,000 - $85,000 USD)."
    },
    language: {
      context: "Mandarin uses tonal pronunciation (4 tones) and logographic Chinese characters.",
      phrases: [
        { phrase: "Ni Hao", translation: "Hello", pronunciation: "Nee-how", whenToUse: "Standard greeting" },
        { phrase: "Xie Xie", translation: "Thank you", pronunciation: "Shyeah-shyeah", whenToUse: "Expressing thanks" },
        { phrase: "Zai Jian", translation: "Goodbye", pronunciation: "Dzy-jyen", whenToUse: "Saying farewell" }
      ]
    },
    interestingFacts: [
      "The Great Wall of China is over 21,000 kilometers long when counting all historical branch sections.",
      "China has built over 40,000 kilometers of high-speed railway—more than the rest of the world combined."
    ]
  },
  {
    id: "thailand",
    name: "Thailand",
    code: "TH",
    capital: "Bangkok",
    region: "Asia",
    description: "The Land of Smiles, famed for ornate Buddhist temples, tropical beaches, and aromatic street food.",
    tags: ["Beaches", "Food", "Culture", "Budget Friendly", "Adventure"],
    searchKeywords: ["thailand", "bangkok", "phuket", "pad thai", "buddhism", "chiang mai", "islands"],
    image: "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=800",
      "https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=800",
      "https://images.unsplash.com/photo-1528181304800-259b08848526?q=80&w=800"
    ],
    quickFacts: {
      capital: "Bangkok",
      population: "~71.8 million",
      language: "Thai",
      currency: "Thai Baht (฿)",
      climate: "Tropical wet and dry with warm temperatures year-round",
      costOfLiving: "Very affordable for expats and tourists",
      safetyRating: "8.5 / 10 (Friendly and welcoming environment)",
      visaOverview: "60-day visa exemption for 93 countries; popular Destination Thailand Visa (DTV) for nomads."
    },
    culture: {
      history: "Siam was the only Southeast Asian nation never colonized by European powers, preserving deep Theravada Buddhist customs.",
      values: ["Mai Pen Rai (Don't worry, be happy)", "Sanuk (Sense of fun in daily tasks)", "Kreng Jai (Consideration for others)", "Wai Respect"],
      lifestyle: "Relaxed pace, evening night markets, floating markets, and respectful community living.",
      socialMindset: "Calm emotional composure, high respect for royalty and monks, and vibrant hospitality."
    },
    traditions: ["The Wai Greeting: Pressing palms together near face with slight bow", "Songkran: New Year water festival cleansing past misfortune"],
    etiquette: {
      greetings: "Perform the Wai greeting. Never touch someone on the head (considered sacred).",
      communicationStyle: "Soft-spoken and gentle. Avoid public display of anger or shouting.",
      diningManners: "Use fork to push food onto spoon; eat with spoon. Chopsticks used primarily for noodle soups.",
      workplaceBehavior: "Polite demeanor, deference to authority, and relationship building.",
      publicBehavior: "Dress modestly in temples (cover shoulders & knees). Stand respectfully during national anthem."
    },
    cultureRules: {
      dos: ["Perform a polite Wai when greeted", "Remove shoes before entering homes and temples", "Dress respectfully at royal sites"],
      donts: ["Never point your feet at monks or Buddha images", "Do not touch anyone's head", "Do not speak disrespectfully about the Monarchy"]
    },
    food: {
      traditionalDishes: [
        { name: "Pad Thai", description: "Stir-fried rice noodles with tofu, shrimp, peanuts, bean sprouts, and tamarind.", image: "https://images.unsplash.com/photo-1559314809-0d155014e29e?q=80&w=400" },
        { name: "Tom Yum Goong", description: "Spicy and sour hot soup with lemongrass, galangal, kaffir lime leaves, and prawns.", image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?q=80&w=400" }
      ],
      eatingHabits: "Shared dishes served with steamed jasmine rice, balancing sweet, sour, salty, and spicy notes.",
      foodEtiquette: "Fork is used only to push food onto spoon."
    },
    festivals: [
      { name: "Songkran", origin: "Pan-Thailand", meaning: "Traditional Thai New Year cleansing", celebrationStyle: "Nationwide water fights, washing Buddha statues, and family reunions." },
      { name: "Loy Krathong", origin: "Sukhothai", meaning: "Paying homage to the Water Goddess", celebrationStyle: "Floating decorated banana leaf baskets (krathongs) down rivers under the full moon." }
    ],
    travelGuide: {
      topAttractions: ["Grand Palace in Bangkok", "Wat Arun Temple", "Phi Phi Islands", "Chiang Mai Old City", "Ayutthaya Historical Park"],
      hiddenGems: ["Erawan Waterfalls in Kanchanaburi", "Pai Mountain Town", "Khao Sok National Park"],
      safetyTips: ["Use metered taxis or Grab app", "Stay hydrated in tropical heat"]
    },
    studyAbroad: {
      topUniversities: ["Chulalongkorn University", "Mahidol University", "Chiang Mai University"],
      studentLife: "Affordable accommodation, tropical lifestyle, and vibrant international exchange programs."
    },
    workingAbroad: {
      workCulture: "Respectful hierarchy, peaceful conflict resolution, and expanding digital nomad hubs.",
      keyIndustries: ["Tourism & Hospitality", "Automotive Assembly", "Digital Nomad Tech", "Agriculture"],
      averageSalaryNote: "Expat salaries range ฿60,000 - ฿150,000 THB monthly ($1,800 - $4,500 USD)."
    },
    language: {
      context: "Thai is a tonal language with 5 distinct tones and a unique script.",
      phrases: [
        { phrase: "Sawatdee Krub/Ka", translation: "Hello", pronunciation: "Sah-wah-dee-kahp/kah", whenToUse: "Universal greeting" },
        { phrase: "Khob Khun Krub/Ka", translation: "Thank you", pronunciation: "Kop-koon-kahp/kah", whenToUse: "Expressing thanks" },
        { phrase: "Mai Pen Rai", translation: "No problem / You're welcome", pronunciation: "My-pen-rye", whenToUse: "Relaxed reassurance" }
      ]
    },
    interestingFacts: [
      "Bangkok's ceremonial name is the longest city name in the world (168 letters).",
      "Thailand is home to the world's smallest mammal: the bumblebee bat."
    ]
  },
  {
    id: "vietnam",
    name: "Vietnam",
    code: "VN",
    capital: "Hanoi",
    region: "Asia",
    description: "A land of breathtaking emerald bay karsts, coffee heritage, and rich historical resilience.",
    tags: ["Nature", "Food", "History", "Budget Friendly", "Culture"],
    searchKeywords: ["vietnam", "hanoi", "ho chi minh", "ha long bay", "pho", "banh mi", "coffee"],
    image: "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=800",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800",
      "https://images.unsplash.com/photo-1557750255-c76072a7aad1?q=80&w=800"
    ],
    quickFacts: {
      capital: "Hanoi",
      population: "~100 million",
      language: "Vietnamese",
      currency: "Vietnamese Dong (₫)",
      climate: "Tropical in South, monsoonal with cool winters in North",
      costOfLiving: "Extremely affordable for travelers, expats, and students",
      safetyRating: "9.0 / 10 (Safe and peaceful for travelers)",
      visaOverview: "90-day multi-entry E-Visa available online for all nationalities."
    },
    culture: {
      history: "A resilient heritage shaped by ancient Dong Son bronze culture, centuries of dynastic rule, French colonial architectural touches, and victory in modern independence conflicts.",
      values: ["Family veneration", "Ancestor worship", "Hard work & adaptability", "Community solidarity"],
      lifestyle: "Sidewalk coffee sipping on tiny stools, morning motorbikes, fresh market shopping, and lantern evenings.",
      socialMindset: "Warm curiosity, high adaptability, entrepreneurial drive, and deep respect for elders."
    },
    traditions: ["Tet Nguyen Dan: Lunar New Year family gathering", "Egg Coffee Culture in Hanoi", "Water Puppetry Theater"],
    etiquette: {
      greetings: "Polite handshake with both hands or a gentle head bow. Pass items with two hands.",
      communicationStyle: "Polite, modest, and indirect. Public displays of frustration are discouraged.",
      diningManners: "Hold rice bowl close to mouth with non-dominant hand while using chopsticks.",
      workplaceBehavior: "Building personal rapport precedes business. Punctuality is appreciated.",
      publicBehavior: "Dress modestly when entering pagodas. Remove shoes at home entrances."
    },
    cultureRules: {
      dos: ["Pass and receive objects with both hands", "Remove shoes when entering homes or temples", "Try local iced coffee (Ca Phe Sua Da)"],
      donts: ["Do not leave chopsticks standing vertically in rice bowl", "Do not touch someone on their head or shoulder", "Do not point fingers directly at elders"]
    },
    food: {
      traditionalDishes: [
        { name: "Beef Pho", description: "Fragrant rice noodle soup simmered for hours with star anise, cinnamon, and tender beef.", image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?q=80&w=400" },
        { name: "Banh Mi", description: "Crispy French baguette stuffed with pork pate, pickled daikon, cucumber, cilantro, and chili.", image: "https://images.unsplash.com/photo-1626804475297-41608e074eb1?q=80&w=400" }
      ],
      eatingHabits: "Abundant fresh herbs, fish sauce (Nuoc Mam), and light aromatic broths eaten on low street side stalls.",
      foodEtiquette: "Slurp broth gracefully and finish rice bowl contents."
    },
    festivals: [
      { name: "Tet Festival", origin: "Pan-Vietnam", meaning: "Lunar New Year renewal and ancestral honor", celebrationStyle: "Peach blossom decorations, lucky envelopes, and traditional sticky rice cake (Banh Chung)." }
    ],
    travelGuide: {
      topAttractions: ["Ha Long Bay Emerald Waters", "Hoi An Ancient Lantern Town", "Imperial City of Hue", "Cu Chi Tunnels", "Sapa Rice Terraces"],
      hiddenGems: ["Phong Nha Caves", "Ninh Binh Karst River Cruise", "Ha Giang Loop"],
      safetyTips: ["Crossing streets requires steady, predictable walking pace", "Keep phones secure near busy traffic"]
    },
    studyAbroad: {
      topUniversities: ["Vietnam National University Hanoi", "RMIT University Vietnam", "Ton Duc Thang University"],
      studentLife: "Ultra-affordable living costs, tropical climate, and vibrant student coffee house scenes."
    },
    workingAbroad: {
      workCulture: "Rapid economic expansion, high demand for English educators and tech developers.",
      keyIndustries: ["Electronics Manufacturing", "Software Development", "Textiles", "Coffee & Agriculture"],
      averageSalaryNote: "Average expat salary ranges $1,500 - $4,000 USD monthly."
    },
    language: {
      context: "Vietnamese is a tonal language (6 tones) written using the Latin-based Quoc Ngu alphabet.",
      phrases: [
        { phrase: "Xin Chao", translation: "Hello", pronunciation: "Sin chow", whenToUse: "Polite greeting" },
        { phrase: "Cam On", translation: "Thank you", pronunciation: "Kahm uhn", whenToUse: "Expressing thanks" },
        { phrase: "Ngon Qua", translation: "Delicious!", pronunciation: "Ngon kwah", whenToUse: "Praising food" }
      ]
    },
    interestingFacts: [
      "Vietnam is the world's second-largest producer of coffee, famous for Robusta beans and egg coffee.",
      "Ha Long Bay features over 1,600 towering limestone islands and islets covered in jungle vegetation."
    ]
  },
  {
    id: "indonesia",
    name: "Indonesia",
    code: "ID",
    capital: "Jakarta",
    region: "Asia",
    description: "An archipelago of 17,000 islands, volcanic peaks, ancient temples, and immense biodiversity.",
    tags: ["Nature", "Beaches", "Culture", "Budget Friendly", "Adventure"],
    searchKeywords: ["indonesia", "bali", "jakarta", "komodo", "borobudur", "nasi goreng", "volcano"],
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=800",
      "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?q=80&w=800",
      "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?q=80&w=800"
    ],
    quickFacts: {
      capital: "Jakarta (moving to Nusantara)",
      population: "~278 million",
      language: "Bahasa Indonesia",
      currency: "Indonesian Rupiah (Rp)",
      climate: "Tropical hot and humid year-round",
      costOfLiving: "Very affordable outside luxury resorts",
      safetyRating: "8.8 / 10 (Warm and friendly hospitality)",
      visaOverview: "30-day Visa on Arrival (VoA) available for 90+ nationalities."
    },
    culture: {
      history: "A diverse island country shaped by maritime trade routes, Hindu-Buddhist empires (Majapahit), Islamic sultanates, and Dutch colonial era.",
      values: ["Gotong Royong (Mutual assistance)", "Bhinneka Tunggal Ika (Unity in Diversity)", "Politeness & Smiles", "Family warmth"],
      lifestyle: "Island living, surf culture, community gatherings, and spicy culinary heritage.",
      socialMindset: "High tolerance, social harmony, easygoing warmth, and deep community bonding."
    },
    traditions: ["Batik Textile Crafting", "Gamelan Musical Ensembles", "Wayang Kulit Shadow Puppetry"],
    etiquette: {
      greetings: "Gentle handshake with right hand, followed by touching right hand over heart.",
      communicationStyle: "Indirect and soft-spoken. Open anger or confrontation is avoided.",
      diningManners: "Eat with right hand or spoon and fork. Do not use left hand for food.",
      workplaceBehavior: "Patience and relationship building are essential.",
      publicBehavior: "Dress modestly in public places outside beach areas."
    },
    cultureRules: {
      dos: ["Use your right hand to give or receive items", "Say 'Selamat Pagi' (Good morning) to hosts", "Dress modestly when visiting villages and temples"],
      donts: ["Do not use your left hand to eat or touch people", "Do not step on Canang Sari offerings in Bali", "Do not put hands on hips while talking (seen as anger)"]
    },
    food: {
      traditionalDishes: [
        { name: "Nasi Goreng", description: "Indonesian fried rice cooked with sweet soy sauce (Kecap Manis), fried egg, and chicken.", image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?q=80&w=400" },
        { name: "Beef Rendang", description: "Slow-braised tender beef stewed in coconut milk and rich spices.", image: "https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?q=80&w=400" }
      ],
      eatingHabits: "Flavors are bold, spicy (Sambal chili paste), and served alongside steamed rice.",
      foodEtiquette: "Always use right hand when eating without cutlery."
    },
    festivals: [
      { name: "Nyepi (Day of Silence)", origin: "Bali", meaning: "Balinese Saka New Year purification", celebrationStyle: "24 hours of total silence, no lights, no travel, and quiet meditation across Bali." }
    ],
    travelGuide: {
      topAttractions: ["Borobudur Buddhist Temple", "Komodo Dragon Island", "Bali Rice Terraces in Ubud", "Mount Bromo Volcano", "Raja Ampat Coral Reefs"],
      hiddenGems: ["Togian Islands", "Mount Rinjani Trek", "Toraja Highlands in Sulawesi"],
      safetyTips: ["Drink bottled water", "Wear helmet when riding scooters"]
    },
    studyAbroad: {
      topUniversities: ["Universitas Indonesia (UI)", "Gadjah Mada University (UGM)", "Bandung Institute of Technology (ITB)"],
      studentLife: "Lively tropical campus life, affordable student dining (Warungs), and rich cultural diversity."
    },
    workingAbroad: {
      workCulture: "Consensus-building (Musyawarah), warm office atmosphere, and expanding tech digital hubs.",
      keyIndustries: ["E-Commerce & Fintech", "Mining & Minerals", "Tourism & Wellness", "Agriculture"],
      averageSalaryNote: "Average expat salary ranges $2,000 - $5,000 USD monthly."
    },
    language: {
      context: "Bahasa Indonesia is a unifying national language written in Latin script.",
      phrases: [
        { phrase: "Selamat Pagi", translation: "Good morning", pronunciation: "Seh-lah-mat Pah-gee", whenToUse: "Morning greeting" },
        { phrase: "Terima Kasih", translation: "Thank you", pronunciation: "Teh-ree-mah Kah-seeh", whenToUse: "Expressing thanks" },
        { phrase: "Sama-sama", translation: "You're welcome", pronunciation: "Sah-mah sah-mah", whenToUse: "Responding to thanks" }
      ]
    },
    interestingFacts: [
      "Indonesia is home to the Komodo Dragon, the largest living lizard species on Earth.",
      "Borobudur in Central Java is the world's largest Buddhist temple built in the 9th century."
    ]
  },
  {
    id: "singapore",
    name: "Singapore",
    code: "SG",
    capital: "Singapore",
    region: "Asia",
    description: "A garden city-state where green futuristic marvels meet multicultural culinary heritage.",
    tags: ["Technology", "Food", "Safest", "Luxury", "Work"],
    searchKeywords: ["singapore", "marina bay sands", "gardens by the bay", "chilli crab", "hawker center"],
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?q=80&w=800",
      "https://images.unsplash.com/photo-1508964942454-1a56651d54ac?q=80&w=800",
      "https://images.unsplash.com/photo-1565967511849-76a459747049?q=80&w=800"
    ],
    quickFacts: {
      capital: "Singapore",
      population: "~5.9 million",
      language: "English, Malay, Mandarin, Tamil",
      currency: "Singapore Dollar (S$)",
      climate: "Tropical rainforest climate with uniform temperatures",
      costOfLiving: "High for housing and automobiles, affordable for hawker food",
      safetyRating: "9.9 / 10 (One of the safest countries globally)",
      visaOverview: "90-day visa-free for most Western/Asian passports; EP and Employment Passes for tech professionals."
    },
    culture: {
      history: "A former British trading post turned global financial, shipping, and technology metropolis under visionaries like Lee Kuan Yew.",
      values: ["Meritocracy", "Multicultural harmony (Kiasu spirit)", "Cleanliness & Law order", "Efficiency"],
      lifestyle: "Chopstick dining at UNESCO Hawker Centers, lush urban gardens, and world-class public transport.",
      socialMindset: "High civic responsibility, pride in safety, and passion for good food."
    },
    traditions: ["Hawker Center Dining Culture", "Lunar New Year Lo Hei Toss", "National Day Parade"],
    etiquette: {
      greetings: "Handshake is universal. Address people professionally.",
      communicationStyle: "Direct, efficient, with casual use of 'Singlish' expressions among locals.",
      diningManners: "Tissue packets or umbrella placed on hawker tables reserves ('choppe') the seat.",
      workplaceBehavior: "Punctual, organized, and performance-focused.",
      publicBehavior: "Strictly adhere to laws (no chewing gum, no littering, no smoking in prohibited zones)."
    },
    cultureRules: {
      dos: ["Reserve hawker seats with a tissue packet ('Choppe')", "Return food trays after dining at hawker stalls", "Stand on the left side of escalators"],
      donts: ["Do not chew gum or import gum into the country", "Do not litter or smoke outside designated yellow boxes", "Do not jaywalk across busy roads"]
    },
    food: {
      traditionalDishes: [
        { name: "Hainanese Chicken Rice", description: "Poached tender chicken served over fragrant rice cooked in chicken broth and ginger.", image: "https://images.unsplash.com/photo-1569058242253-92a9c755a0ec?q=80&w=400" },
        { name: "Chilli Crab", description: "Mud crab stir-fried in a sweet, savory, and spicy tomato-chilli gravy served with fried mantou buns.", image: "https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=400" }
      ],
      eatingHabits: "Eating out at open-air hawker centers is a daily lifestyle for all social classes.",
      foodEtiquette: "Return dining trays to tray return racks after finishing meals."
    },
    festivals: [
      { name: "Singapore National Day", origin: "National", meaning: "Independence celebration on August 9th", celebrationStyle: "Grand military parade, flypasts, and spectacular fireworks over Marina Bay." }
    ],
    travelGuide: {
      topAttractions: ["Marina Bay Sands SkyPark", "Gardens by the Bay & Supertrees", "Singapore Botanic Gardens", "Jewel Changi Airport Waterfall", "Sentosa Island"],
      hiddenGems: ["Pulau Ubin Island", "Tiong Bahru Art Deco Neighborhood", "Haw Par Villa"],
      safetyTips: ["Extremely safe day and night", "MRT subway network reaches entire island"]
    },
    studyAbroad: {
      topUniversities: ["National University of Singapore (NUS)", "Nanyang Technological University (NTU)", "Singapore Management University (SMU)"],
      studentLife: "World top-ranked universities, English medium instruction, and regional Asian hub connections."
    },
    workingAbroad: {
      workCulture: "Fast-paced, international corporate environment, and strong innovation focus.",
      keyIndustries: ["Global Finance & Banking", "Fintech & AI", "Biotech & Logistics", "Semiconductor R&D"],
      averageSalaryNote: "Average tech salary ranges S$70,000 - S$160,000 annually ($52,000 - $120,000 USD)."
    },
    language: {
      context: "English is the main language of administration and business.",
      phrases: [
        { phrase: "Hello / Hi", translation: "Hello", pronunciation: "Heh-loh", whenToUse: "Standard greeting" },
        { phrase: "Thank you", translation: "Thank you", pronunciation: "Thangk yoo", whenToUse: "Expressing thanks" },
        { phrase: "Shiok!", translation: "Fantastic / Delicious!", pronunciation: "Shee-ok", whenToUse: "Praising great food or experience" }
      ]
    },
    interestingFacts: [
      "Singapore's Jewel Changi Airport features the world's tallest indoor waterfall (40 meters high).",
      "Singapore is one of only three surviving sovereign city-states in the world."
    ]
  },
  {
    id: "malaysia",
    name: "Malaysia",
    code: "MY",
    capital: "Kuala Lumpur",
    region: "Asia",
    description: "A multicultural melting pot of Malay, Chinese, and Indian traditions surrounded by ancient rainforests.",
    tags: ["Food", "Culture", "Nature", "Budget Friendly", "Work"],
    searchKeywords: ["malaysia", "kuala lumpur", "petronas towers", "nasi lemak", "batu caves", "penang"],
    image: "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1596422846543-75c6fc197f07?q=80&w=800",
      "https://images.unsplash.com/photo-1541447271487-09612b3f49f7?q=80&w=800",
      "https://images.unsplash.com/photo-1508009603885-50cf7c579365?q=80&w=800"
    ],
    quickFacts: {
      capital: "Kuala Lumpur",
      population: "~34 million",
      language: "Bahasa Malaysia & English",
      currency: "Malaysian Ringgit (RM)",
      climate: "Tropical equator climate with warm sunshine and monsoonal rains",
      costOfLiving: "Very affordable for housing, food, and transport",
      safetyRating: "8.9 / 10 (Peaceful and welcoming environment)",
      visaOverview: "90-day visa-free for 160+ countries; MM2H long-term residency programs."
    },
    culture: {
      history: "A strategic maritime crossroads for Melaka Sultanate traders, British colonial influences, and a modern harmonious multi-ethnic federal monarchy.",
      values: ["Muhibbah (Harmonious living together)", "Hospitality", "Respect for diversity", "Family ties"],
      lifestyle: "Late night Mamak stall chats over Teh Tarik, beach getaways, and vibrant festive celebrations.",
      socialMindset: "Friendly openness, deep respect for religious holidays, and passion for food heritage."
    },
    traditions: ["Open House Festivities during Eid/CNW/Deepavali", "Teh Tarik Pulling Technique", "Batik Dyeing"],
    etiquette: {
      greetings: "Gentle handshake (Salam) with right hand, followed by placing hand over chest.",
      communicationStyle: "Polite, humble, and indirect.",
      diningManners: "Eat with right hand or fork and spoon.",
      workplaceBehavior: "Respectful hierarchy and multicultural consideration.",
      publicBehavior: "Dress modestly when visiting mosques and rural villages."
    },
    cultureRules: {
      dos: ["Use your right hand to give or receive items", "Take shoes off before entering home or mosque", "Accept hospitality graciously"],
      donts: ["Do not point with your index finger (use thumb with folded fist)", "Do not touch someone on their head", "Do not wear shoes inside residential homes"]
    },
    food: {
      traditionalDishes: [
        { name: "Nasi Lemak", description: "Fragrant rice cooked in coconut milk and pandan leaf, served with sambal, anchovies, peanuts, and boiled egg.", image: "https://images.unsplash.com/photo-1626074353765-517a681e40be?q=80&w=400" },
        { name: "Penang Laksa", description: "Tangy, spicy fish-based noodle soup with tamarind, lemongrass, and fresh mint.", image: "https://images.unsplash.com/photo-1617093727343-374698b1b08d?q=80&w=400" }
      ],
      eatingHabits: "Dining out at 24-hour Mamak eateries is a favorite national pastime.",
      foodEtiquette: "Always use right hand when eating rice directly with fingers."
    },
    festivals: [
      { name: "Hari Raya Aidilfitri", origin: "Pan-Malaysia", meaning: "Islamic New Year celebration after Ramadan", celebrationStyle: "Open House gatherings, traditional delicacies (Rendang & Ketupat), and family forgiveness." }
    ],
    travelGuide: {
      topAttractions: ["Petronas Twin Towers", "Batu Caves Rainbow Stairs", "Mount Kinabalu in Sabah", "George Town Penang Heritage Street Art", "Langkawi Beaches"],
      hiddenGems: ["Mulu National Park Caves", "Cameron Highlands Tea Estates", "Perhentian Islands"],
      safetyTips: ["Grab app is convenient for city rides", "Tap Water is generally boiled before drinking"]
    },
    studyAbroad: {
      topUniversities: ["Universiti Malaya (UM)", "Universiti Sains Malaysia (USM)", "Universiti Kebangsaan Malaysia (UKM)"],
      studentLife: "Affordable tuition, English-taught degree courses, and high quality of living."
    },
    workingAbroad: {
      workCulture: "Multilingual collaborative teams, expanding regional tech hubs, and strong work-life balance.",
      keyIndustries: ["Semiconductor Packaging", "Islamic Finance", "Oil & Gas", "Tourism & E-Commerce"],
      averageSalaryNote: "Average expat salary ranges RM 6,000 - RM 15,000 monthly ($1,400 - $3,500 USD)."
    },
    language: {
      context: "Bahasa Malaysia is official, while English is widely spoken in business.",
      phrases: [
        { phrase: "Selamat Datang", translation: "Welcome", pronunciation: "Seh-lah-mat Dah-tahng", whenToUse: "Welcoming guests" },
        { phrase: "Terima Kasih", translation: "Thank you", pronunciation: "Teh-ree-mah Kah-seeh", whenToUse: "Expressing thanks" },
        { phrase: "Sama-sama", translation: "You're welcome", pronunciation: "Sah-mah sah-mah", whenToUse: "Responding to thanks" }
      ]
    },
    interestingFacts: [
      "Kuala Lumpur's Petronas Twin Towers were the tallest buildings in the world from 1998 to 2004.",
      "Taman Negara in Malaysia is one of the oldest tropical rainforests on Earth (130 million years old)."
    ]
  },
  {
    id: "philippines",
    name: "Philippines",
    code: "PH",
    capital: "Manila",
    region: "Asia",
    description: "An archipelago of 7,600 islands renowned for turquoise lagoons, karaoke warmth, and festive hospitality.",
    tags: ["Beaches", "Culture", "Food", "Budget Friendly", "Adventure"],
    searchKeywords: ["philippines", "manila", "boracay", "palawan", "el nido", "adobo", "jeepney"],
    image: "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=800",
      "https://images.unsplash.com/photo-1540202404-a2f29016b523?q=80&w=800",
      "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=800"
    ],
    quickFacts: {
      capital: "Manila",
      population: "~117 million",
      language: "Filipino (Tagalog) & English",
      currency: "Philippine Peso (₱)",
      climate: "Tropical maritime climate with warm weather year-round",
      costOfLiving: "Very affordable for housing, food, and island travel",
      safetyRating: "8.6 / 10 (High warmth and helpfulness toward travelers)",
      visaOverview: "30-day visa-free for 150+ countries; extended tourist stay options available easily."
    },
    culture: {
      history: "A unique blend of indigenous Austronesian heritage, 300+ years of Spanish colonial era, and American cultural influences.",
      values: ["Bayanihan (Communal unity & spirit)", "Pakikisama (Getting along with others)", "Utang na Loob (Gratitude debt)", "Family orientation"],
      lifestyle: "Island hopping, karaoke music gatherings, community fiestas, and family Sunday feasts.",
      socialMindset: "Warm smiles, resilient optimism, deep musical affinity, and genuine hospitality."
    },
    traditions: ["Mano Po: Respectful greeting touching elder's hand to forehead", "Bayanihan House Moving Ritual", "Longest Christmas Season"],
    etiquette: {
      greetings: "Perform 'Mano Po' for elders or press hand gently. Friendly handshake for peers.",
      communicationStyle: "Soft-spoken, polite, using 'Po' and 'Opo' when speaking to elders.",
      diningManners: "Spoon and fork are standard cutlery (spoon in right hand, fork in left).",
      workplaceBehavior: "Respectful hierarchy, relationship building, and team harmony.",
      publicBehavior: "Always show respect to elders and community leaders."
    },
    cultureRules: {
      dos: ["Use 'Po' and 'Opo' when speaking to older adults", "Accept offered food gracefully during home visits", "Join in karaoke when invited!"],
      donts: ["Do not refuse food when visiting someone's home", "Do not show disrespect to elder family members", "Do not be overly blunt or aggressive in public conversations"]
    },
    food: {
      traditionalDishes: [
        { name: "Chicken Adobo", description: "Tender chicken stewed in soy sauce, vinegar, garlic, bay leaves, and black peppercorns.", image: "https://images.unsplash.com/photo-1541696432-82c6da8ce7bf?q=80&w=400" },
        { name: "Sinigang", description: "Savory and sour soup broth flavored with tamarind, vegetables, and pork or prawns.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400" }
      ],
      eatingHabits: "Rice is served with every single meal. Boodle Fight feasts feature banana leaf dining with hands.",
      foodEtiquette: "Spoon in right hand cuts and scoops food; fork in left hand guides food."
    },
    festivals: [
      { name: "Sinulog Festival", origin: "Cebu City", meaning: "Honoring the Santo Niño (Child Jesus)", celebrationStyle: "Vibrant street dancing, colorful costumes, drum beats, and parade processions." }
    ],
    travelGuide: {
      topAttractions: ["El Nido Palawan Lagoons", "Chocolate Hills of Bohol", "Boracay White Beach", "Banaue Rice Terraces", "Mayon Volcano"],
      hiddenGems: ["Siargao Island Surf Breaks", "Coron Wreck Diving", "Batanes Landscapes"],
      safetyTips: ["English is spoken nationwide making navigation easy", "Use Grab app in major cities"]
    },
    studyAbroad: {
      topUniversities: ["University of the Philippines (UP)", "Ateneo de Manila University", "De La Salle University"],
      studentLife: "English-taught degree programs, low cost of living, and warm tropical lifestyle."
    },
    workingAbroad: {
      workCulture: "Highly communicative, English fluent workforce, and strong service-oriented team ethics.",
      keyIndustries: ["Business Process Outsourcing (BPO)", "Information Technology", "Healthcare & Nursing", "Tourism"],
      averageSalaryNote: "Average expat salary ranges $1,200 - $3,500 USD monthly."
    },
    language: {
      context: "English is an official language spoken fluently alongside Tagalog.",
      phrases: [
        { phrase: "Kamusta", translation: "Hello / How are you?", pronunciation: "Kah-moos-tah", whenToUse: "Friendly greeting" },
        { phrase: "Salamat", translation: "Thank you", pronunciation: "Sah-lah-mat", whenToUse: "Expressing thanks" },
        { phrase: "Walang Anuman", translation: "You're welcome", pronunciation: "Wah-lahng Ah-noo-man", whenToUse: "Responding to thanks" }
      ]
    },
    interestingFacts: [
      "The Philippines is known as the 'Social Media Capital of the World' with some of the highest internet usage hours globally.",
      "The Puerto Princesa Subterranean River in Palawan is a UNESCO site and one of the longest underground rivers on Earth."
    ]
  },

  // --- EUROPE (9) ---
  {
    id: "france",
    name: "France",
    code: "FR",
    capital: "Paris",
    region: "Europe",
    description: "The global realm of art, haute couture, culinary perfection, and romantic history.",
    tags: ["Culture", "Food", "History", "Luxury", "Study"],
    searchKeywords: ["france", "paris", "eiffel tower", "louvre", "croissant", "wine", "riviera"],
    image: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?q=80&w=800",
      "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=800",
      "https://images.unsplash.com/photo-1509299349698-ab22323ae696?q=80&w=800"
    ],
    quickFacts: {
      capital: "Paris",
      population: "~68 million",
      language: "French",
      currency: "Euro (€)",
      climate: "Temperate with cool winters and warm summers",
      costOfLiving: "High in Paris, moderate in southern and rural regions",
      safetyRating: "8.9 / 10 (Safe travel destination with urban vigilance)",
      visaOverview: "Schengen Visa 90-day access; Campus France student visas & Talent Passports."
    },
    culture: {
      history: "A legacy of Enlightenment philosophy, the French Revolution of 1789, imperial eras under Napoleon, and pioneering contributions to art, literature, and gastronomy.",
      values: ["Liberté, Égalité, Fraternité", "Laïcité (Secularism)", "Art de vivre (Art of living)", "Intellectual debate"],
      lifestyle: "Leisurely café terraces, afternoon bakery visits for fresh baguettes, museum weekends, and 35-hour work week balance.",
      socialMindset: "High regard for politeness, pride in national language, and passion for intellectual discussion."
    },
    traditions: ["Apéro: Pre-dinner drinks and conversation", "La Fête de la Musique", "Galette des Rois in January"],
    etiquette: {
      greetings: "La Bise (cheek kisses, 2 to 4 depending on region) for friends; polite handshake for business.",
      communicationStyle: "Direct, intellectual, and formal. Always say 'Bonjour' when entering a shop.",
      diningManners: "Keep hands visible on table (wrists on table, elbows off). Rest bread directly on tablecloth.",
      workplaceBehavior: "Formal attire, clear boundaries between work and personal life.",
      publicBehavior: "Speak quietly on public transport. Always greet service personnel politely."
    },
    cultureRules: {
      dos: ["Always say 'Bonjour' before asking a clerk a question", "Use 'Vous' (formal you) with strangers", "Enjoy long leisurely meals"],
      donts: ["Do not ask for a doggy bag in fine dining restaurants", "Do not cut bread with a knife; tear it with your hands", "Do not speak loudly on metro trains"]
    },
    food: {
      traditionalDishes: [
        { name: "Coq au Vin", description: "Chicken slow-cooked in red burgundy wine, lardons, mushrooms, and garlic.", image: "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=400" },
        { name: "Fresh Butter Croissant", description: "Flaky, golden layered crescent pastry baked fresh daily.", image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=400" }
      ],
      eatingHabits: "Meals are structured events with wine pairing, cheese courses (Fromage), and dessert.",
      foodEtiquette: "Wait for the host to say 'Bon Appétit' before eating."
    },
    festivals: [
      { name: "Bastille Day", origin: "National", meaning: "French National Day celebrating liberty on July 14th", celebrationStyle: "Military parade along Champs-Élysées, fireworks at Eiffel Tower, and firemen's balls." }
    ],
    travelGuide: {
      topAttractions: ["Eiffel Tower", "Louvre Museum", "Palace of Versailles", "Mont Saint-Michel", "French Riviera Beaches"],
      hiddenGems: ["Dordogne Valley Castles", "Alsace Wine Route", "Gorges du Verdon Canyon"],
      safetyTips: ["Beware of pickpockets around crowded Paris tourist landmarks", "Metro tickets can be loaded on smartphone apps"]
    },
    studyAbroad: {
      topUniversities: ["Sorbonne University", "PSL University Paris", "École Polytechnique", "HEC Paris"],
      studentLife: "Subsidized university cafeterias (Resto U), museum entry discounts, and vibrant cafe culture."
    },
    workingAbroad: {
      workCulture: "Strict 35-hour work week, 5 weeks paid annual leave, and protected work-life balance.",
      keyIndustries: ["Luxury & Fashion", "Aerospace (Airbus)", "Pharmaceuticals & Cosmetics", "Wine & Tourism"],
      averageSalaryNote: "Average tech salary ranges €45,000 - €85,000 annually ($48,000 - $92,000 USD)."
    },
    language: {
      context: "French is the sole official language; basic French greetings are essential for positive interactions.",
      phrases: [
        { phrase: "Bonjour", translation: "Hello / Good day", pronunciation: "Bohn-zhoor", whenToUse: "Essential daytime greeting" },
        { phrase: "Merci Beaucoup", translation: "Thank you very much", pronunciation: "Mehr-see Boh-koo", whenToUse: "Expressing gratitude" },
        { phrase: "S'il vous plaît", translation: "Please", pronunciation: "Seel voo pleh", whenToUse: "Polite request" }
      ]
    },
    interestingFacts: [
      "The Louvre in Paris is the world's largest art museum, containing over 380,000 objects.",
      "France is the most visited country in the world, receiving over 90 million international tourists annually."
    ]
  },
  {
    id: "germany",
    name: "Germany",
    code: "DE",
    capital: "Berlin",
    region: "Europe",
    description: "The engine of European engineering, fairy-tale castles, order, and deep cultural philosophy.",
    tags: ["Work", "Study", "History", "Technology", "Safest"],
    searchKeywords: ["germany", "berlin", "munich", "oktoberfest", "neuschwanstein castle", "bmw", "bratwurst"],
    image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=800",
      "https://images.unsplash.com/photo-1560969184-10fe8719e047?q=80&w=800",
      "https://images.unsplash.com/photo-1599946347371-68eb71b16afc?q=80&w=800"
    ],
    quickFacts: {
      capital: "Berlin",
      population: "~84.4 million",
      language: "German",
      currency: "Euro (€)",
      climate: "Temperate continental climate with warm summers and cold winters",
      costOfLiving: "Moderate, reasonable compared to UK or US tech hubs",
      safetyRating: "9.4 / 10 (High safety and rule of law)",
      visaOverview: "EU Blue Card for skilled workers; Opportunity Card (Chancenkarte) for job seekers."
    },
    culture: {
      history: "A heritage of Holy Roman Empire principalities, legendary thinkers (Goethe, Kant), precision industrial revolution, and postwar democratic reunification into Europe's economic pillar.",
      values: ["Punctuality (Pünktlichkeit)", "Order & Rules (Ordnung)", "Directness (Direktheit)", "Sustainability (Umweltschutz)"],
      lifestyle: "Sunday quiet days (Ruhetag), cycling infrastructure, forest hikes (Waldeinsamkeit), and cozy beer gardens.",
      socialMindset: "High efficiency, environmental consciousness, clear boundaries, and honest communication."
    },
    traditions: ["Oktoberfest in Munich", "Weihnachtsmärkte (Christmas Markets)", "Kaffee und Kuchen (Coffee and Cake)"],
    etiquette: {
      greetings: "Firm handshake with direct eye contact. Use formal 'Sie' and titles (Herr/Frau Doctor).",
      communicationStyle: "Direct, precise, and practical. Small talk is brief; factual honesty is valued.",
      diningManners: "Keep hands visible on table. Say 'Prost!' while making eye contact when clinking glasses.",
      workplaceBehavior: "Absolute punctuality. Meetings start on time with structured agendas.",
      publicBehavior: "Strictly respect recycling rules. Do not jaywalk when red pedestrian light is on."
    },
    cultureRules: {
      dos: ["Be exactly on time for appointments", "Separate your trash into proper recycling bins", "Make eye contact when saying 'Prost!'"],
      donts: ["Do not jaywalk across streets (even with no cars coming)", "Do not call people by first name without permission", "Do not make noise on Sundays (Ruhetag)"]
    },
    food: {
      traditionalDishes: [
        { name: "Authentic Bratwurst", description: "Grilled seasoned pork sausage served with mustard and sauerkraut in a crusty roll.", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?q=80&w=400" },
        { name: "Bavarian Soft Pretzel (Brezel)", description: "Freshly baked twisted bread with coarse salt crust.", image: "https://images.unsplash.com/photo-1588315029754-2dd089d39a1a?q=80&w=400" }
      ],
      eatingHabits: "Hearty bread lunches (Abendbrot) and communal beer garden meals.",
      foodEtiquette: "Say 'Guten Appetit' before eating."
    },
    festivals: [
      { name: "Oktoberfest", origin: "Munich", meaning: "Bavarian cultural festival celebrating beer and heritage", celebrationStyle: "Beer tents, brass bands, traditional Dirndl and Lederhosen attire." }
    ],
    travelGuide: {
      topAttractions: ["Neuschwanstein Castle", "Brandenburg Gate in Berlin", "Cologne Cathedral", "Black Forest National Park", "Museum Island"],
      hiddenGems: ["Rothenburg ob der Tauber", "Saxon Switzerland Bastei Bridge", "Eltz Castle"],
      safetyTips: ["Public transit (U-Bahn / S-Bahn) is fast and reliable", "Carry cash as some traditional bakeries do not take cards"]
    },
    studyAbroad: {
      topUniversities: ["Technical University of Munich (TUM)", "LMU Munich", "Heidelberg University", "Humboldt University Berlin"],
      studentLife: "Tuition-free public universities for international students, semester transportation passes, and tech research labs."
    },
    workingAbroad: {
      workCulture: "High productivity during work hours, clear separation of work and private life, and EU Blue Card pathways.",
      keyIndustries: ["Automotive (BMW, Mercedes, Audi)", "Industrial Engineering (Siemens)", "SAP & Software", "Chemicals & Biotech"],
      averageSalaryNote: "Average tech salary ranges €55,000 - €95,000 annually ($60,000 - $103,000 USD)."
    },
    language: {
      context: "German is official; formal 'Sie' is used for elders and strangers.",
      phrases: [
        { phrase: "Guten Tag", translation: "Good day / Hello", pronunciation: "Goo-ten tahk", whenToUse: "Standard daytime greeting" },
        { phrase: "Vielen Dank", translation: "Thank you very much", pronunciation: "Fee-len dahnk", whenToUse: "Expressing thanks" },
        { phrase: "Auf Wiedersehen", translation: "Goodbye", pronunciation: "Owf vee-der-zay-en", whenToUse: "Formal farewell" }
      ]
    },
    interestingFacts: [
      "Public university tuition is free in Germany for both domestic and international students.",
      "Germany's Autobahn highway network has no general speed limit on over 65% of its total length."
    ]
  },
  {
    id: "italy",
    name: "Italy",
    code: "IT",
    capital: "Rome",
    region: "Europe",
    description: "The birthplace of the Renaissance, Roman history, passionate art, and legendary gastronomy.",
    tags: ["Food", "History", "Culture", "Luxury", "Tourism"],
    searchKeywords: ["italy", "rome", "colosseum", "venice", "florence", "pizza", "pasta", "amalfi coast"],
    image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=800",
      "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=800",
      "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?q=80&w=800"
    ],
    quickFacts: {
      capital: "Rome",
      population: "~58.9 million",
      language: "Italian",
      currency: "Euro (€)",
      climate: "Mediterranean climate with warm summers and mild winters",
      costOfLiving: "Moderate in Rome and Milan, affordable in southern regions",
      safetyRating: "9.1 / 10 (Safe travel environment with standard urban awareness)",
      visaOverview: "Schengen Visa 90-day access; Elective Residency & Digital Nomad Visa options."
    },
    culture: {
      history: "Unrivaled heritage of Roman Empire law and engineering, Italian Renaissance art masterworks (Da Vinci, Michelangelo), and regional unification in 1861.",
      values: ["Famiglia (Family loyalty)", "La Dolce Vita (The sweet life)", "Bella Figura (Making a good aesthetic impression)", "Regional culinary pride"],
      lifestyle: "Evening strolls (Passeggiata), espresso bars, long family Sunday lunches, and appreciation for fashion.",
      socialMindset: "Expressive gestures, passion for art and food, warm social bonds, and pride in heritage."
    },
    traditions: ["La Passeggiata: Slow evening social stroll", "Ferragosto Summer Holiday", "Carnival of Venice"],
    etiquette: {
      greetings: "Firm handshake with eye contact. Friends exchange kisses on both cheeks starting left.",
      communicationStyle: "Passionate, expressive, and animated with hand gestures.",
      diningManners: "Never order cappuccino after 11 AM (strictly breakfast). Rest wrists on table, elbows off.",
      workplaceBehavior: "Elegant attire, relationship building, and face-to-face meetings.",
      publicBehavior: "Dress respectfully when entering churches (cover shoulders and knees)."
    },
    cultureRules: {
      dos: ["Dress elegantly and neatly (Bella Figura)", "Drink espresso standing at the bar (Banco) for authentic style", "Cover shoulders when entering churches"],
      donts: ["Do not order cappuccino after 11:00 AM or with dinner", "Do not add parmesan (Parmigiano) cheese to seafood pasta", "Do not cut spaghetti noodles with a knife"]
    },
    food: {
      traditionalDishes: [
        { name: "Neapolitan Pizza", description: "Thin-crust wood-fired pizza with San Marzano tomatoes, fresh mozzarella, and basil.", image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=400" },
        { name: "Pasta Carbonara", description: "Roman pasta made with eggs, Pecorino Romano cheese, cured guanciale pork, and black pepper.", image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?q=80&w=400" }
      ],
      eatingHabits: "Multi-course meals: Antipasto, Primo (pasta/rice), Secondo (meat/fish), followed by espresso.",
      foodEtiquette: "Tipping is not mandatory as coperto cover charge is included."
    },
    festivals: [
      { name: "Carnevale di Venezia", origin: "Venice", meaning: "Pre-Lenten masked carnival celebration", celebrationStyle: "Elaborate Venetian masks, historic costumes, and grand canal boat parades." }
    ],
    travelGuide: {
      topAttractions: ["Roman Colosseum", "Canals of Venice", "Florence Duomo Cathedral", "Amalfi Coast Villages", "Leaning Tower of Pisa"],
      hiddenGems: ["Matera Cave Dwellings", "Dolomites Val Gardena", "Puglia Trulli Houses"],
      safetyTips: ["Keep bags closed in crowded train stations", "Validate train tickets before boarding"]
    },
    studyAbroad: {
      topUniversities: ["University of Bologna (Oldest in Europe)", "Politecnico di Milano", "Sapienza University of Rome"],
      studentLife: "Rich artistic heritage, affordable student dining, and historic university towns."
    },
    workingAbroad: {
      workCulture: "Emphasis on personal rapport, fashion & design excellence, and Mediterranean work-life pace.",
      keyIndustries: ["Fashion & Luxury Brands", "Automotive (Ferrari, Lambo)", "Industrial Machinery", "Wine & Agri-food"],
      averageSalaryNote: "Average tech salary ranges €35,000 - €70,000 annually ($38,000 - $76,000 USD)."
    },
    language: {
      context: "Italian language is rhythmic and musical; formal 'Lei' is used for elders.",
      phrases: [
        { phrase: "Buongiorno", translation: "Good morning / Hello", pronunciation: "Bwon-jor-no", whenToUse: "Polite daytime greeting" },
        { phrase: "Grazie Mille", translation: "Thank you very much", pronunciation: "Grah-tsee-eh mee-leh", whenToUse: "Expressing gratitude" },
        { phrase: "Prego", translation: "You're welcome / Please", pronunciation: "Preh-go", whenToUse: "Multi-purpose polite response" }
      ]
    },
    interestingFacts: [
      "Italy has more UNESCO World Heritage Sites (59) than any other country in the world.",
      "The University of Bologna in Italy, founded in 1088, is the world's oldest operating university."
    ]
  },
  {
    id: "spain",
    name: "Spain",
    code: "ES",
    capital: "Madrid",
    region: "Europe",
    description: "A passionate land of sun-drenched coastlines, flamenco soul, tapas culture, and architectural majesty.",
    tags: ["Culture", "Food", "Beaches", "History", "Festivals"],
    searchKeywords: ["spain", "madrid", "barcelona", "sagrada familia", "tapas", "paella", "flamenco"],
    image: "https://images.unsplash.com/photo-1543783207-ec64e4d95325?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1543783207-ec64e4d95325?q=80&w=800",
      "https://images.unsplash.com/photo-1511527656417-264608b5b35c?q=80&w=800",
      "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=800"
    ],
    quickFacts: {
      capital: "Madrid",
      population: "~48.5 million",
      language: "Spanish (Castilian)",
      currency: "Euro (€)",
      climate: "Mediterranean with hot summers and mild sunny winters",
      costOfLiving: "Moderate, very affordable compared to Northern Europe",
      safetyRating: "9.2 / 10 (Welcoming and safe environment)",
      visaOverview: "Schengen Visa access; Spain Digital Nomad Visa & Non-Lucrative Residency options."
    },
    culture: {
      history: "A rich tapestry of Roman Hispania, Moorish Al-Andalus architectural era (Alhambra), global maritime empire, and modern vibrant democracy.",
      values: ["Sobremesa (Social lingering after meals)", "Family & Friendships", "Joy of life (Alegría)", "Regional pride"],
      lifestyle: "Late-night dining (dinner at 9-10 PM), afternoon siesta breaks, tapas crawling (Tapeo), and outdoor plaza living.",
      socialMindset: "Warmly sociable, expressive, relaxed about rigid time limits, and passionate about community."
    },
    traditions: ["Tapeo: Hopping between bars for drinks and small tapas dishes", "Flamenco Music & Dance", "La Sobremesa"],
    etiquette: {
      greetings: "Two cheek kisses (starting right) for women and friends; warm handshake for men.",
      communicationStyle: "Warm, animated, and friendly.",
      diningManners: "Keep hands visible on table. Dinner is eaten very late (9:00 PM - 11:00 PM).",
      workplaceBehavior: "Building personal rapport is crucial. Meetings involve initial social chat.",
      publicBehavior: "Respect regional linguistic pride (Catalan, Basque, Galician)."
    },
    cultureRules: {
      dos: ["Embrace late dining schedules (lunch at 2 PM, dinner at 9:30 PM)", "Join in the 'Sobremesa' social chat after meals", "Try regional tapas specialities"],
      donts: ["Do not expect restaurants to serve dinner before 8:30 PM", "Do not rush social conversations after meals", "Do not confuse regional languages with Castilian Spanish"]
    },
    food: {
      traditionalDishes: [
        { name: "Seafood Paella", description: "Saffron rice cooked in a shallow pan with prawns, mussels, squid, and green beans.", image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=400" },
        { name: "Tapas Selection", description: "Small savory appetizer plates like Patatas Bravas and Jamón Ibérico.", image: "https://images.unsplash.com/photo-1515443961218-a51367888e4b?q=80&w=400" }
      ],
      eatingHabits: "Late-night social meals shared with wine or sangria.",
      foodEtiquette: "Tipping small change is customary, but not obligatory."
    },
    festivals: [
      { name: "La Tomatina", origin: "Buñol", meaning: "World-famous tomato food fight festival", celebrationStyle: "Tens of thousands of participants throwing ripe tomatoes in street celebration." },
      { name: "Feria de Abril", origin: "Seville", meaning: "Andalusian spring celebration", celebrationStyle: "Flamenco dresses, horse parades, sherry wine, and casetas dance tents." }
    ],
    travelGuide: {
      topAttractions: ["La Sagrada Familia in Barcelona", "Alhambra Palace in Granada", "Plaza Mayor in Madrid", "Park Güell", "Seville Cathedral & Giralda"],
      hiddenGems: ["Ronda Cliff Village", "Caminito del Rey Trail", "Cabo de Gata National Park"],
      safetyTips: ["Watch personal belongings on Barcelona's La Rambla", "High-speed AVE trains make city travel fast"]
    },
    studyAbroad: {
      topUniversities: ["University of Barcelona", "Autonomous University of Madrid", "IE University", "ESADE Business School"],
      studentLife: "Dynamic night lifestyle, affordable tapas, and rich historical student cities."
    },
    workingAbroad: {
      workCulture: "Emphasis on social connections, work-life balance, and expanding digital nomad hubs.",
      keyIndustries: ["Tourism & Hospitality", "Renewable Energy", "Automotive & Agriculture", "Software Tech"],
      averageSalaryNote: "Average tech salary ranges €35,000 - €65,000 annually ($38,000 - $70,000 USD)."
    },
    language: {
      context: "Spanish is official; regional co-official languages include Catalan, Basque, and Galician.",
      phrases: [
        { phrase: "Hola", translation: "Hello", pronunciation: "Oh-lah", whenToUse: "Universal greeting" },
        { phrase: "Muchas Gracias", translation: "Thank you very much", pronunciation: "Moo-chas Grah-see-as", whenToUse: "Expressing thanks" },
        { phrase: "De Nada", translation: "You're welcome", pronunciation: "Deh Nah-dah", whenToUse: "Responding to thanks" }
      ]
    },
    interestingFacts: [
      "La Sagrada Familia basilica in Barcelona has been under continuous construction since 1882.",
      "Spain produces over 40% of the world's total olive oil output."
    ]
  },
  {
    id: "united-kingdom",
    name: "United Kingdom",
    code: "GB",
    capital: "London",
    region: "Europe",
    description: "A storied realm of royal palaces, global financial power, literary heritage, and pub culture.",
    tags: ["History", "Work", "Study", "Culture", "Technology"],
    searchKeywords: ["uk", "united kingdom", "london", "big ben", "oxford", "cambridge", "royals", "pub"],
    image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=800",
      "https://images.unsplash.com/photo-1486299267070-83823f5448dd?q=80&w=800",
      "https://images.unsplash.com/photo-1526129318478-62ed807ebdf9?q=80&w=800"
    ],
    quickFacts: {
      capital: "London",
      population: "~67.7 million",
      language: "English",
      currency: "British Pound Sterling (£)",
      climate: "Temperate maritime climate with frequent rain and mild seasons",
      costOfLiving: "High in London, moderate in northern England and Scotland",
      safetyRating: "9.0 / 10 (Safe travel and study environment)",
      visaOverview: "Graduate Route 2-year post-study work visa; Skilled Worker Visa for international professionals."
    },
    culture: {
      history: "A legacy spanning Roman Britannia, Tudor monarchies, the Industrial Revolution, global British Empire, and modern multicultural innovation.",
      values: ["Politeness & Queuing", "Self-deprecating humor", "Fair play", "Individual liberty"],
      lifestyle: "Afternoon tea, cozy neighborhood pubs, premier league football weekends, and West End theater.",
      socialMindset: "Reserved politeness, understated wit, orderliness in public, and respect for diversity."
    },
    traditions: ["Afternoon High Tea", "Pub Quiz Nights", "Bonfire Night (Guy Fawkes)"],
    etiquette: {
      greetings: "Polite handshake with eye contact. Casual 'Hello' or 'Alright?'.",
      communicationStyle: "Polite, indirect, using understatement and self-deprecating humor.",
      diningManners: "Fork in left hand, knife in right. Tipping 10-12.5% in restaurants.",
      workplaceBehavior: "Professionalism, punctuality, and understated team collaboration.",
      publicBehavior: "Strictly queue in line. Stand on the right on Tube escalators."
    },
    cultureRules: {
      dos: ["Always join the back of a queue politely", "Say 'Sorry' or 'Please' frequently", "Stand on the right side of escalators on the London Underground"],
      donts: ["Do not jump ahead in a queue ('cut the line')", "Do not speak loudly on public transport", "Do not forget to say please and thank you to service staff"]
    },
    food: {
      traditionalDishes: [
        { name: "Classic Fish & Chips", description: "Battered white fish fried crisp served with thick chips, mushy peas, and tartar sauce.", image: "https://images.unsplash.com/photo-1579217035180-f3239657bc53?q=80&w=400" },
        { name: "Traditional Sunday Roast", description: "Roast beef with Yorkshire pudding, roast potatoes, vegetables, and rich gravy.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400" }
      ],
      eatingHabits: "Hearty breakfasts (Full English), pub meals, and diverse global cuisines.",
      foodEtiquette: "Tipping 10-12.5% is common in sit-down restaurants."
    },
    festivals: [
      { name: "Notting Hill Carnival", origin: "London", meaning: "Caribbean cultural celebration", celebrationStyle: "Vibrant costume parade, reggae sound systems, and street food stalls." }
    ],
    travelGuide: {
      topAttractions: ["Big Ben & Parliament", "Stonehenge Monument", "Edinburgh Castle", "Roman Baths in Bath", "Tower of London"],
      hiddenGems: ["Cotswolds Historic Villages", "Isle of Skye in Scotland", "Giant's Causeway in Northern Ireland"],
      safetyTips: ["Oyster card or contactless payment works across all London transport", "Keep umbrella handy"]
    },
    studyAbroad: {
      topUniversities: ["University of Oxford", "University of Cambridge", "Imperial College London", "UCL"],
      studentLife: "World top-ranked academic institutions, 2-year post-study Graduate work visa, and rich campus societies."
    },
    workingAbroad: {
      workCulture: "Professional corporate environment, global financial center, and international mobility.",
      keyIndustries: ["Financial Services & Banking", "Fintech & AI", "Creative Arts & Media", "Pharmaceuticals"],
      averageSalaryNote: "Average tech salary ranges £45,000 - £95,000 annually ($57,000 - $120,000 USD)."
    },
    language: {
      context: "British English is official; local regional accents vary widely (Cockney, Scottish, Geordie).",
      phrases: [
        { phrase: "Cheers", translation: "Thank you / Toast", pronunciation: "Cheerz", whenToUse: "Casual thanks or drink toast" },
        { phrase: "Sorry", translation: "Apologies / Excuse me", pronunciation: "Sor-ree", whenToUse: "Universal polite phrase" },
        { phrase: "Lovely", translation: "Great / Pleasant", pronunciation: "Luv-lee", whenToUse: "Expressing approval" }
      ]
    },
    interestingFacts: [
      "The British Library in London holds over 170 million items, including the Magna Carta and Leonardo da Vinci's notebook.",
      "BBC is the world's oldest national broadcasting organization, founded in 1922."
    ]
  },
  {
    id: "netherlands",
    name: "Netherlands",
    code: "NL",
    capital: "Amsterdam",
    region: "Europe",
    description: "The land of historic canals, iconic windmills, tulip blooms, and progressive innovation.",
    tags: ["Technology", "Work", "Study", "Culture", "Safest"],
    searchKeywords: ["netherlands", "holland", "amsterdam", "canals", "windmills", "tulips", "bicycles"],
    image: "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?q=80&w=800",
      "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?q=80&w=800",
      "https://images.unsplash.com/photo-1468436139062-f60a71c5c892?q=80&w=800"
    ],
    quickFacts: {
      capital: "Amsterdam (Seat of Gov: The Hague)",
      population: "~17.9 million",
      language: "Dutch & English (widely fluent)",
      currency: "Euro (€)",
      climate: "Temperate maritime climate with cool summers and mild winters",
      costOfLiving: "High in Amsterdam, moderate in Randstad cities",
      safetyRating: "9.6 / 10 (Extremely safe and organized)",
      visaOverview: "Highly Skilled Migrant Visa (Kennismigrant); 30% tax ruling incentive for tech talents."
    },
    culture: {
      history: "Dutch Golden Age of 17th-century global trade, maritime exploration, famous painters (Rembrandt, Vermeer, Van Gogh), and pioneering land reclamation engineering (Polders).",
      values: ["Directness & Honesty", "Gezelligheid (Cozy togetherness)", "Equality & Tolerance", "Pragmatism"],
      lifestyle: "Universal cycling culture (more bikes than people), canal house living, and high work-life balance.",
      socialMindset: "Openly direct feedback, flat hierarchy, environmental sustainability, and progressive social views."
    },
    traditions: ["King's Day (Koningsdag) Orange Street Party", "Sinterklaas Celebration", "Cycling everywhere in all weather"],
    etiquette: {
      greetings: "Three alternating cheek kisses (right-left-right) for friends; firm handshake for business.",
      communicationStyle: "Very direct, clear, and straightforward. Honesty is valued over sugarcoated politeness.",
      diningManners: "Keep hands visible on table. Splitting the bill evenly ('Going Dutch') is standard.",
      workplaceBehavior: "Flat hierarchy; open debate and consensus (Polder Model) encouraged regardless of rank.",
      publicBehavior: "Never walk in designated red bicycle lanes!"
    },
    cultureRules: {
      dos: ["Rent a bicycle and obey cycling traffic rules", "Be direct and upfront in your communication", "Split the bill evenly when dining out"],
      donts: ["Do not walk in dedicated red bike paths (fietspad)", "Do not mistake directness for rudeness", "Do not bring up personal wealth or show off excessively"]
    },
    food: {
      traditionalDishes: [
        { name: "Warm Stroopwafel", description: "Two thin baked waffle layers filled with warm gooey caramel syrup.", image: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?q=80&w=400" },
        { name: "Crispy Bitterballen", description: "Deep-fried savory beef ragout balls served with tangy mustard.", image: "https://images.unsplash.com/photo-1561758033-d89a9ad46330?q=80&w=400" }
      ],
      eatingHabits: "Simple lunches (sandwiches/cheese) and cozy family dinners (Gezellig).",
      foodEtiquette: "Going Dutch: Splitting the bill down to the cent is expected."
    },
    festivals: [
      { name: "King's Day (Koningsdag)", origin: "National", meaning: "Celebrating the Monarch's Birthday on April 27th", celebrationStyle: "Nationwide orange street party, canal boat parades, and open city flea markets." }
    ],
    travelGuide: {
      topAttractions: ["Amsterdam Canals", "Rijksmuseum", "Keukenhof Tulip Gardens", "Zaanse Schans Windmills", "Van Gogh Museum"],
      hiddenGems: ["Giethoorn Car-Free Village", "Utrecht Canals", "Hoge Veluwe National Park"],
      safetyTips: ["Watch for tram tracks when riding bicycles", "Contactless card payment is standard everywhere"]
    },
    studyAbroad: {
      topUniversities: ["University of Amsterdam (UvA)", "TU Delft", "Utrecht University", "Leiden University"],
      studentLife: "Over 2,100 English-taught degree programs, high quality of life, and international mindset."
    },
    workingAbroad: {
      workCulture: "Flat organizational structure, 30% tax ruling for qualifying foreign experts, and 36-40 hour work week.",
      keyIndustries: ["ASML Semiconductor Tech", "Fintech & Payments (Adyen)", "Water Engineering", "Logistics & Trade"],
      averageSalaryNote: "Average tech salary ranges €50,000 - €95,000 annually ($55,000 - $103,000 USD)."
    },
    language: {
      context: "Dutch is official; over 90% of the population speaks English fluently.",
      phrases: [
        { phrase: "Hallo", translation: "Hello", pronunciation: "Hah-loh", whenToUse: "Standard greeting" },
        { phrase: "Dank je wel", translation: "Thank you very much", pronunciation: "Dahnk yuh vel", whenToUse: "Expressing thanks" },
        { phrase: "Alsjeblieft", translation: "Please / Here you go", pronunciation: "Ahl-syuh-bleeft", whenToUse: "Polite request" }
      ]
    },
    interestingFacts: [
      "Over 26% of the Netherlands lies below sea level, protected by world-famous dikes and storm barriers.",
      "There are more bicycles (23 million) in the Netherlands than human residents (18 million)."
    ]
  },
  {
    id: "switzerland",
    name: "Switzerland",
    code: "CH",
    capital: "Bern",
    region: "Europe",
    description: "The Alpine pinnacle of snow-capped peaks, precision watchmaking, financial security, and scenic railways.",
    tags: ["Nature", "Safest", "Luxury", "Work", "Study"],
    searchKeywords: ["switzerland", "bern", "zurich", "geneva", "matterhorn", "alps", "chocolate", "fondue"],
    image: "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1530122037265-a5f1f91d3b99?q=80&w=800",
      "https://images.unsplash.com/photo-1527668752968-14dc70a27c95?q=80&w=800",
      "https://images.unsplash.com/photo-1502784444187-359ac186c5bb?q=80&w=800"
    ],
    quickFacts: {
      capital: "Bern",
      population: "~8.9 million",
      language: "German, French, Italian, Romansh",
      currency: "Swiss Franc (CHF)",
      climate: "Alpine continental climate with snow sports in winter and pleasant mountain summers",
      costOfLiving: "Very high, balanced by world-leading salary levels",
      safetyRating: "9.9 / 10 (Extremely safe and stable)",
      visaOverview: "Schengen access; Swiss Work Permits for highly specialized professionals."
    },
    culture: {
      history: "A neutral federal republic established in 1291, famous for direct democracy referendums, international diplomacy (Red Cross, UN), and unmatched craftsmanship.",
      values: ["Precision & Quality", "Neutrality & Peace", "Punctuality", "Environmental pristine care"],
      lifestyle: "Alpine skiing, mountain hiking, immaculate train journeys, and gourmet chocolate tasting.",
      socialMindset: "Respect for privacy, high civic duty, quiet public decorum, and premium quality standards."
    },
    traditions: ["Swiss Cheese Fondue Evenings", "Alpabfahrt Cattle Parades", "Fasnacht Carnival in Basel"],
    etiquette: {
      greetings: "Firm handshake with eye contact. Three cheek kisses among close friends.",
      communicationStyle: "Polite, reserved, and diplomatic.",
      diningManners: "Keep hands visible on table. Do not leave food on plate.",
      workplaceBehavior: "Punctuality to the minute. High quality standards and preparation.",
      publicBehavior: "Keep quiet on public transport. Respect Sunday rest hours."
    },
    cultureRules: {
      dos: ["Be strictly punctual for train departures and meetings", "Keep public spaces clean and quiet", "Try authentic Swiss fondue in the mountains"],
      donts: ["Do not make noise late at night or on Sundays", "Do not litter anywhere", "Do not assume all Swiss people speak the same language"]
    },
    food: {
      traditionalDishes: [
        { name: "Swiss Cheese Fondue", description: "Melted Gruyère and Emmental cheese with white wine, garlic, and kirsch for dipping bread crusts.", image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=400" },
        { name: "Crispy Rösti", description: "Golden pan-fried grated potato cake topped with fried egg or bacon.", image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?q=80&w=400" }
      ],
      eatingHabits: "Quality organic ingredients, artisan cheeses, and fine chocolate.",
      foodEtiquette: "Toast with 'En Guete' before dining."
    },
    festivals: [
      { name: "Fasnacht Basel", origin: "Basel", meaning: "Switzerland's largest carnival", celebrationStyle: "Starts at 4:00 AM in total darkness (Morgestraich) with illuminated lanterns and fife bands." }
    ],
    travelGuide: {
      topAttractions: ["The Matterhorn Peak", "Lake Geneva & Chillon Castle", "Jungfraujoch Top of Europe", "Lucerne Chapel Bridge", "Rhine Falls"],
      hiddenGems: ["Lauterbrunnen 72 Waterfalls Valley", "Appenzell Village", "Zermatt Car-Free Village"],
      safetyTips: ["Swiss Travel Pass gives unlimited train, bus, and boat access", "Tap water from public fountains is pure drinking water"]
    },
    studyAbroad: {
      topUniversities: ["ETH Zurich (Top STEM University)", "EPFL Lausanne", "University of Zurich", "University of Geneva"],
      studentLife: "World-leading scientific research labs, alpine outdoor sports, and high living standards."
    },
    workingAbroad: {
      workCulture: "Top global compensation, high precision standards, and world-class quality of life.",
      keyIndustries: ["Banking & Wealth Management", "Pharmaceuticals (Novartis, Roche)", "Precision Watchmaking", "AI & Biotech"],
      averageSalaryNote: "Average tech salary ranges CHF 100,000 - CHF 170,000 annually ($112,000 - $190,000 USD)."
    },
    language: {
      context: "Switzerland has 4 official languages depending on the canton (region).",
      phrases: [
        { phrase: "Grüezi", translation: "Hello (Swiss German)", pronunciation: "Groo-et-see", whenToUse: "Polite greeting in German cantons" },
        { phrase: "Merci Vielmal", translation: "Thank you very much", pronunciation: "Mehr-see Feel-mahl", whenToUse: "Expressing thanks" },
        { phrase: "Uf Wiederluage", translation: "Goodbye", pronunciation: "Oof Vee-der-loo-ah-geh", whenToUse: "Swiss German farewell" }
      ]
    },
    interestingFacts: [
      "Switzerland has over 7,000 lakes and some of the purest drinking water in the world.",
      "ETH Zurich has produced 22 Nobel Laureates, including Albert Einstein."
    ]
  },
  {
    id: "greece",
    name: "Greece",
    code: "GR",
    capital: "Athens",
    region: "Europe",
    description: "The cradle of Western civilization, ancient mythology, white-washed island villages, and Mediterranean warmth.",
    tags: ["History", "Culture", "Beaches", "Food", "Tourism"],
    searchKeywords: ["greece", "athens", "acropolis", "santorini", "mykonos", "greek salad", "parthenon"],
    image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1533105079780-92b9be482077?q=80&w=800",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800",
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800"
    ],
    quickFacts: {
      capital: "Athens",
      population: "~10.4 million",
      language: "Greek",
      currency: "Euro (€)",
      climate: "Sunny Mediterranean climate with warm summers and mild winters",
      costOfLiving: "Affordable compared to Western Europe",
      safetyRating: "9.1 / 10 (Very safe for tourists and island travelers)",
      visaOverview: "Schengen Visa access; Greece Golden Visa & Digital Nomad Visa options."
    },
    culture: {
      history: "The birthplace of democracy, Western philosophy (Socrates, Plato), Olympic Games, drama, and classical architecture.",
      values: ["Philoxenia (Love of strangers & hospitality)", "Family closeness", "KeFi (Joy and spirit of life)", "Heritage pride"],
      lifestyle: "Slow island living, seaside tavern lunches, evening square gatherings, and Mediterranean diet.",
      socialMindset: "Warmly expressive, hospitable, relaxed about time, and deeply connected to family and sea."
    },
    traditions: ["Philoxenia Hospitality", "Greek Orthodox Easter Celebrations", "Plate Smashing at Celebrations (historically)"],
    etiquette: {
      greetings: "Warm handshake or cheek kisses for friends.",
      communicationStyle: "Open, animated, and expressive.",
      diningManners: "Meals are long social events. Bread is dipped in olive oil.",
      workplaceBehavior: "Personal connection precedes formal contracts.",
      publicBehavior: "Dress respectfully when visiting Orthodox monasteries."
    },
    cultureRules: {
      dos: ["Embrace Philoxenia hospitality warmly", "Cover shoulders when visiting monasteries", "Enjoy long leisurely dinners at tavernas"],
      donts: ["Do not flush toilet paper in certain island plumbing (use bins provided)", "Do not make the 'Muntza' gesture (open palm extended forward)", "Do not rush meals"]
    },
    food: {
      traditionalDishes: [
        { name: "Greek Moussaka", description: "Baked casserole layered with sauteed eggplant, minced spiced lamb, tomatoes, and béchamel sauce.", image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=400" },
        { name: "Authentic Souvlaki", description: "Grilled marinated pork or chicken skewers served with pita, tzatziki sauce, and onions.", image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=400" }
      ],
      eatingHabits: "Fresh olive oil, feta cheese, oregano, fresh seafood, and Greek wine.",
      foodEtiquette: "Toast drinks saying 'Yamas!' while making eye contact."
    },
    festivals: [
      { name: "Greek Orthodox Easter", origin: "Pan-Greece", meaning: "Most important religious celebration", celebrationStyle: "Midnight candle lighting, fireworks, and spit-roasted lamb feasts with family." }
    ],
    travelGuide: {
      topAttractions: ["Acropolis & Parthenon in Athens", "Santorini Sunset Caldera", "Meteora Hanging Monasteries", "Navagio Beach in Zakynthos", "Delphi Oracle Ruins"],
      hiddenGems: ["Milos Island Sea Caves", "Naxos Island", "Peloponnese Monemvasia Fortress"],
      safetyTips: ["Ferry connections between islands run frequently in summer", "Use sunscreen in intense Mediterranean sun"]
    },
    studyAbroad: {
      topUniversities: ["National and Kapodistrian University of Athens", "National Technical University of Athens", "Aristotle University of Thessaloniki"],
      studentLife: "Mediterranean climate, historic antiquities, and affordable student living."
    },
    workingAbroad: {
      workCulture: "Expanding tech digital nomad hub in Athens and Crete, high quality of living.",
      keyIndustries: ["Maritime Shipping", "Tourism & Hospitality", "Renewable Energy", "Agriculture"],
      averageSalaryNote: "Average expat salary ranges €1,500 - €3,500 monthly."
    },
    language: {
      context: "Greek has a history of 3,400 years and uses the Greek alphabet.",
      phrases: [
        { phrase: "Yassas", translation: "Hello / Goodbye", pronunciation: "Yah-sahss", whenToUse: "Polite greeting" },
        { phrase: "Efcharisto", translation: "Thank you", pronunciation: "Ef-khah-rees-toh", whenToUse: "Expressing thanks" },
        { phrase: "Yamas!", translation: "Cheers! / To our health", pronunciation: "Yah-mas", whenToUse: "Drink toast" }
      ]
    },
    interestingFacts: [
      "Greece has over 6,000 islands and islets scattered throughout the Aegean and Ionian Seas.",
      "Athens is one of the oldest cities in the world, with recorded history spanning over 3,400 years."
    ]
  },
  {
    id: "portugal",
    name: "Portugal",
    code: "PT",
    capital: "Lisbon",
    region: "Europe",
    description: "An Atlantic haven of maritime history, golden beaches, Fado music, and warm hospitality.",
    tags: ["Culture", "Beaches", "Food", "Budget Friendly", "Tourism"],
    searchKeywords: ["portugal", "lisbon", "porto", "pastel de nata", "fado", "algarve", "surf"],
    image: "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1555881400-74d7acaacd8b?q=80&w=800",
      "https://images.unsplash.com/photo-1509142003856-0750567e9b01?q=80&w=800",
      "https://images.unsplash.com/photo-1513735706070-9804807dfa7d?q=80&w=800"
    ],
    quickFacts: {
      capital: "Lisbon",
      population: "~10.5 million",
      language: "Portuguese",
      currency: "Euro (€)",
      climate: "Mild Atlantic Mediterranean climate with abundant sunshine",
      costOfLiving: "One of the most affordable in Western Europe",
      safetyRating: "9.7 / 10 (Consistently ranked among safest countries worldwide)",
      visaOverview: "Schengen access; Portugal D7 Passive Income Visa & Digital Nomad Visa."
    },
    culture: {
      history: "15th-century Age of Discovery pioneers (Vasco da Gama, Magellan), historic maritime trade empire, azulejo tile art, and peaceful 1974 Carnation Revolution.",
      values: ["Saudade (Poetic nostalgia & longing)", "Hospitality", "Simplicity & Modesty", "Family closeness"],
      lifestyle: "Surfing Atlantic waves, café pastelaria breaks, sunset viewpoints (Miradouros), and seafood dining.",
      socialMindset: "Gentle, welcoming, modest, and helpful toward foreign visitors."
    },
    traditions: ["Fado Melancholic Music Performances", "Azulejo Blue Ceramic Tile Art", "Santos Populares Street Festivals"],
    etiquette: {
      greetings: "Warm handshake or two cheek kisses (right first) for women and close acquaintances.",
      communicationStyle: "Polite, modest, and friendly.",
      diningManners: "Keep hands visible on table. Do not ask for salt/pepper if not on table (implies chef under-seasoned).",
      workplaceBehavior: "Polite, formal initial approach, shifting to warm personal connection.",
      publicBehavior: "Speak in moderate tones; respect local neighborhood peace."
    },
    cultureRules: {
      dos: ["Try fresh Pastéis de Nata with cinnamon", "Listen quietly when Fado music is being performed", "Greet shopkeepers with 'Bom dia'"],
      donts: ["Do not ask for salt or pepper if not provided (might offend chef)", "Do not confuse Portuguese with Spanish", "Do not rush dining experiences"]
    },
    food: {
      traditionalDishes: [
        { name: "Pastel de Nata", description: "Crispy puff pastry tart filled with rich egg custard and dusted with cinnamon.", image: "https://images.unsplash.com/photo-1584847642060-a46e239156a5?q=80&w=400" },
        { name: "Bacalhau à Brás", description: "Shredded salted codfish sauteed with finely sliced potatoes, eggs, onions, and black olives.", image: "https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?q=80&w=400" }
      ],
      eatingHabits: "Fresh seafood, grilled sardines, port wine, and sweet pastries.",
      foodEtiquette: "Tipping 5-10% is appreciated for good service."
    },
    festivals: [
      { name: "Festa de Santo António", origin: "Lisbon", meaning: "Celebrating Lisbon's patron saint in June", celebrationStyle: "Street parties, sardine grilling, colorful decorations, and weddings." }
    ],
    travelGuide: {
      topAttractions: ["Belem Tower in Lisbon", "Pena Palace in Sintra", "Douro Valley Vineyards", "Algarve Sea Caves", "Ribeira Waterfront in Porto"],
      hiddenGems: ["Azores Volcanic Islands", "Madeira Botanical Gardens", "Monsanto Stone Village"],
      safetyTips: ["Very safe country day and night", "Tram 28 in Lisbon can get crowded"]
    },
    studyAbroad: {
      topUniversities: ["University of Lisbon", "University of Porto", "University of Coimbra (Founded 1290)"],
      studentLife: "Historic university traditions, affordable housing, and vibrant coastal surfing culture."
    },
    workingAbroad: {
      workCulture: "Growing European tech hub (host of Web Summit), welcoming expat ecosystem, and high safety.",
      keyIndustries: ["Technology & Digital Services", "Tourism & Hospitality", "Renewable Energy", "Textiles & Footwear"],
      averageSalaryNote: "Average tech salary ranges €25,000 - €55,000 annually ($27,000 - $60,000 USD)."
    },
    language: {
      context: "Portuguese is official; English is widely spoken in cities and tourist areas.",
      phrases: [
        { phrase: "Bom Dia", translation: "Good morning", pronunciation: "Bohng Dee-ah", whenToUse: "Morning greeting" },
        { phrase: "Obrigado/a", translation: "Thank you", pronunciation: "Oh-bree-gah-doh/dah", whenToUse: "Men say Obrigado, women say Obrigada" },
        { phrase: "Por Favor", translation: "Please", pronunciation: "Poor Fah-voor", whenToUse: "Polite request" }
      ]
    },
    interestingFacts: [
      "The Livraria Lello bookstore in Porto is considered one of the most beautiful bookstores in the world.",
      "Portugal produces over 50% of the world's commercial cork supply."
    ]
  },

  // --- NORTH AMERICA (3) ---
  {
    id: "usa",
    name: "United States",
    code: "US",
    capital: "Washington, D.C.",
    region: "North America",
    description: "A land of vast economic power, iconic Hollywood culture, national parks, and innovation hubs.",
    tags: ["Technology", "Work", "Study", "Luxury", "Culture"],
    searchKeywords: ["usa", "united states", "america", "new york", "los angeles", "silicon valley", "grand canyon"],
    image: "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1485738422979-f5c462d49f74?q=80&w=800",
      "https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?q=80&w=800",
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800"
    ],
    quickFacts: {
      capital: "Washington, D.C.",
      population: "~335 million",
      language: "English",
      currency: "US Dollar ($)",
      climate: "Diverse from arctic in Alaska to tropical in Florida/Hawaii",
      costOfLiving: "High in NYC, SF, and LA; moderate in Midwest and South",
      safetyRating: "8.5 / 10 (Standard urban awareness advised)",
      visaOverview: "ESTA Visa Waiver for 41 countries; F-1 student visas & H-1B / O-1 work visas."
    },
    culture: {
      history: "Founded in 1776 on ideals of liberty and democracy, expanding through industrial boom, technology innovation, and global cultural influence.",
      values: ["Individualism", "Can-do attitude & Entrepreneurship", "Diversity & Melting pot", "Freedom of expression"],
      lifestyle: "Fast-paced work culture, road trips, national park adventures, sports events (NFL/NBA), and entertainment.",
      socialMindset: "Friendly small talk, directness, optimism, and celebration of personal achievement."
    },
    traditions: ["Thanksgiving Turkey Dinner", "Fourth of July Fireworks", "Super Bowl Sunday"],
    etiquette: {
      greetings: "Firm handshake with eye contact and a warm smile. Casual 'Hi, how are you?'.",
      communicationStyle: "Direct, informal, positive, and enthusiastic.",
      diningManners: "Tipping 15-20% is expected in sit-down restaurants.",
      workplaceBehavior: "First names used at all levels. Punctuality and results-oriented.",
      publicBehavior: "Respect personal space and queue lines."
    },
    cultureRules: {
      dos: ["Tip 15-20% at sit-down restaurants and for personal services", "Be punctual for business and casual events", "Make friendly eye contact and smile"],
      donts: ["Do not skip tipping service workers", "Do not cut lines in public places", "Do not smoke in non-designated areas"]
    },
    food: {
      traditionalDishes: [
        { name: "Classic Cheeseburger", description: "Grilled beef patty with melted cheddar cheese, lettuce, tomato, and pickles in a sesame bun.", image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400" },
        { name: "American Apple Pie", description: "Flaky pie crust stuffed with spiced cinnamon sliced apples served with vanilla ice cream.", image: "https://images.unsplash.com/photo-1568571780765-9276ac8b75a2?q=80&w=400" }
      ],
      eatingHabits: "Diverse culinary landscape with big portions, brunch culture, and global fusion food.",
      foodEtiquette: "Tipping 18-20% is standard for restaurant table service."
    },
    festivals: [
      { name: "Thanksgiving", origin: "National", meaning: "Giving thanks for harvest and blessings", celebrationStyle: "Family turkey feast, Macy's parade, and football games." }
    ],
    travelGuide: {
      topAttractions: ["Statue of Liberty in NYC", "Grand Canyon National Park", "Yellowstone National Park", "Golden Gate Bridge", "Washington Monument"],
      hiddenGems: ["Zion National Park Narrows", "Sedona Red Rocks", "Savannah Historic District"],
      safetyTips: ["Emergency number is 911", "Car rentals are ideal for exploring national parks"]
    },
    studyAbroad: {
      topUniversities: ["Harvard University", "MIT", "Stanford University", "UC Berkeley", "Columbia University"],
      studentLife: "World top-ranked Ivy League and state universities, campus sports, and OPT work authorization."
    },
    workingAbroad: {
      workCulture: "High tech compensation, innovation mindset, and performance-based career growth.",
      keyIndustries: ["Silicon Valley Tech (Big Tech & AI)", "Wall Street Finance", "Entertainment & Media", "Biotech"],
      averageSalaryNote: "Average tech salary ranges $85,000 - $180,000+ USD annually."
    },
    language: {
      context: "American English is official in practice.",
      phrases: [
        { phrase: "Hello / Hi", translation: "Hello", pronunciation: "Heh-loh", whenToUse: "Standard greeting" },
        { phrase: "Thank you", translation: "Thank you", pronunciation: "Thangk yoo", whenToUse: "Expressing thanks" },
        { phrase: "Have a great day!", translation: "Good wishes", pronunciation: "Hav ah grayt day", whenToUse: "Polite sign-off" }
      ]
    },
    interestingFacts: [
      "The Grand Canyon is over 1.8 kilometers deep and spans 446 kilometers long.",
      "The US has the world's largest economy and highest number of global top-tier universities."
    ]
  },
  {
    id: "canada",
    name: "Canada",
    code: "CA",
    capital: "Ottawa",
    region: "North America",
    description: "The vast northern realm of turquoise glacial lakes, polite hospitality, maple heritage, and multicultural cities.",
    tags: ["Nature", "Safest", "Study", "Work", "Adventure"],
    searchKeywords: ["canada", "toronto", "vancouver", "banff", "niagara falls", "poutine", "maple syrup"],
    image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?q=80&w=800",
      "https://images.unsplash.com/photo-1517935703635-27c577823730?q=80&w=800",
      "https://images.unsplash.com/photo-1508672019048-805479767373?q=80&w=800"
    ],
    quickFacts: {
      capital: "Ottawa",
      population: "~40 million",
      language: "English & French",
      currency: "Canadian Dollar (C$)",
      climate: "Cold snowy winters, warm pleasant summers",
      costOfLiving: "High in Toronto and Vancouver, moderate in Montreal and Prairies",
      safetyRating: "9.7 / 10 (World-renowned safety and social stability)",
      visaOverview: "Express Entry PR immigration system; PGWP post-graduation work permits."
    },
    culture: {
      history: "Indigenous First Nations, French (Quebec) and British settlement, forming a peaceful, tolerant, bi-lingual constitutional democracy.",
      values: ["Politeness & Inclusivity", "Multicultural Mosaic", "Respect for Nature", "Peace & Fairness"],
      lifestyle: "Ice hockey, winter sports, canoe trips in wilderness lakes, and multicultural urban living.",
      socialMindset: "Exceptionally polite, environmentally conscious, welcoming to immigrants, and respectful."
    },
    traditions: ["Maple Syrup Harvesting (Sugar Shacks)", "Hockey Night in Canada", "Canada Day Fireworks"],
    etiquette: {
      greetings: "Friendly handshake with direct eye contact. Casual 'Hi, how's it going?'.",
      communicationStyle: "Polite, considerate, and indirect when giving criticism.",
      diningManners: "Tipping 15-20% is expected in sit-down restaurants.",
      workplaceBehavior: "Punctual, inclusive, and collaborative.",
      publicBehavior: "Hold doors for people behind you and queue politely."
    },
    cultureRules: {
      dos: ["Say 'Sorry' or 'Thank you' frequently", "Tip 15-20% at restaurants", "Hold doors open for people behind you"],
      donts: ["Do not confuse Canadian culture with American culture", "Do not litter in pristine national parks", "Do not skip queuing"]
    },
    food: {
      traditionalDishes: [
        { name: "Authentic Poutine", description: "Crispy french fries topped with fresh squeaky cheese curds and hot savory brown gravy.", image: "https://images.unsplash.com/photo-1586805608485-aaa3365b315b?q=80&w=400" },
        { name: "Maple Syrup Pancakes", description: "Fluffy warm pancakes drenched in 100% pure Canadian maple syrup.", image: "https://images.unsplash.com/photo-1528207776546-365bb710ee93?q=80&w=400" }
      ],
      eatingHabits: "Diverse international dining with iconic maple desserts and fresh seafood in coastal provinces.",
      foodEtiquette: "Tipping 15-20% is standard."
    },
    festivals: [
      { name: "Canada Day", origin: "National", meaning: "Celebrating Canadian confederation on July 1st", celebrationStyle: "Red and white attire, outdoor concerts, parades, and fireworks." }
    ],
    travelGuide: {
      topAttractions: ["Banff National Park & Lake Louise", "Niagara Falls", "CN Tower in Toronto", "Old Quebec City", "Whistler Blackcomb Ski Resort"],
      hiddenGems: ["Gros Morne National Park", "Capilano Suspension Bridge", "Prince Edward Island Beaches"],
      safetyTips: ["Carry bear spray when hiking in mountain backcountry", "Dress in warm layers during winter"]
    },
    studyAbroad: {
      topUniversities: ["University of Toronto", "UBC (University of British Columbia)", "McGill University", "University of Waterloo"],
      studentLife: "Post-Graduation Work Permit (PGWP) eligibility and top-tier global research institutes."
    },
    workingAbroad: {
      workCulture: "Inclusive workplace policies, Express Entry Permanent Residency pathways, and tech innovation hubs.",
      keyIndustries: ["Artificial Intelligence & Software", "Mining & Clean Energy", "Finance & Insurance", "Biotech"],
      averageSalaryNote: "Average tech salary ranges C$75,000 - C$140,000 annually ($55,000 - $103,000 USD)."
    },
    language: {
      context: "English and French are co-official languages.",
      phrases: [
        { phrase: "Hello", translation: "Hello", pronunciation: "Heh-loh", whenToUse: "Standard greeting" },
        { phrase: "Thank you", translation: "Thank you", pronunciation: "Thangk yoo", whenToUse: "Expressing thanks" },
        { phrase: "Eh?", translation: "Right? / Don't you agree?", pronunciation: "Ay", whenToUse: "Casual Canadian conversational tag" }
      ]
    },
    interestingFacts: [
      "Canada contains over 60% of all natural lakes in the entire world.",
      "Canada produces over 70% of the world's total supply of pure maple syrup."
    ]
  },
  {
    id: "mexico",
    name: "Mexico",
    code: "MX",
    capital: "Mexico City",
    region: "North America",
    description: "A vibrant realm of ancient Mayan & Aztec pyramids, vibrant art, sun-drenched beaches, and UNESCO gastronomy.",
    tags: ["Culture", "Food", "History", "Beaches", "Budget Friendly"],
    searchKeywords: ["mexico", "mexico city", "chichen itza", "tacos", "cancun", "day of the dead", "tulum"],
    image: "https://images.unsplash.com/photo-1512813195386-6cf811ad3542?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1512813195386-6cf811ad3542?q=80&w=800",
      "https://images.unsplash.com/photo-1518638150340-f706e86654de?q=80&w=800",
      "https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?q=80&w=800"
    ],
    quickFacts: {
      capital: "Mexico City",
      population: "~129 million",
      language: "Spanish",
      currency: "Mexican Peso ($)",
      climate: "Tropical along coasts to temperate in high central plateaus",
      costOfLiving: "Very affordable for expats, travelers, and digital nomads",
      safetyRating: "8.2 / 10 (Popular tourist destinations like Mexico City and Yucatan are safe)",
      visaOverview: "180-day tourist visa-free for US/EU/UK passport holders; Temporary Resident Visa."
    },
    culture: {
      history: "Ancient Mesoamerican civilizations (Maya, Aztec, Zapotec), Spanish colonial era, 1910 Mexican Revolution, and rich modern artistic legacy (Frida Kahlo, Diego Rivera).",
      values: ["Mi Casa Es Su Casa (Warm hospitality)", "Family devotion", "Fiesta spirit", "Cultural pride"],
      lifestyle: "Street taco stands, colorful colonial plazas, mariachi music serenades, and beach relaxation.",
      socialMindset: "Warmly expressive, generous hosts, polite social manners, and vibrant celebration of life."
    },
    traditions: ["Día de los Muertos (Day of the Dead)", "Mariachi Music Serenades", "Lucha Libre Masked Wrestling"],
    etiquette: {
      greetings: "Warm handshake or light cheek kiss for acquaintances.",
      communicationStyle: "Polite, warm, and indirect.",
      diningManners: "Keep hands visible on table. Say 'Buen Provecho' to fellow diners.",
      workplaceBehavior: "Personal rapport comes before business transactions.",
      publicBehavior: "Polite social greetings ('Buenos días') when entering shops or elevators."
    },
    cultureRules: {
      dos: ["Say 'Buen Provecho' when seeing people eating", "Tip 10-15% at restaurants and taco stands", "Embrace the rich flavors of authentic Mexican street food"],
      donts: ["Do not drink unboiled tap water (stick to bottled or filtered water)", "Do not be overly blunt or aggressive in business", "Do not confuse authentic Mexican cuisine with Tex-Mex"]
    },
    food: {
      traditionalDishes: [
        { name: "Authentic Street Tacos", description: "Fresh corn tortillas loaded with slow-cooked al pastor pork, cilantro, onion, and fresh salsa.", image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?q=80&w=400" },
        { name: "Fresh Guacamole & Totopos", description: "Mashed ripe avocados mixed with lime, cilantro, jalapeno, and crispy corn tortilla chips.", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?q=80&w=400" }
      ],
      eatingHabits: "Abundant fresh salsas, handmade corn tortillas, limes, and regional slow-cooked moles.",
      foodEtiquette: "Say 'Buen Provecho' before or after dining."
    },
    festivals: [
      { name: "Día de los Muertos", origin: "Pan-Mexico", meaning: "Honoring departed ancestors on Nov 1-2", celebrationStyle: "Marigold flower altars (ofrendas), sugar skulls, painted face parade, and family cemetery vigils." }
    ],
    travelGuide: {
      topAttractions: ["Chichen Itza Mayan Pyramid", "Tulum Ruins over Caribbean Sea", "Teotihuacan Pyramids of Sun & Moon", "Oaxaca Historic Center", "Cancun & Riviera Maya Beaches"],
      hiddenGems: ["Hierve el Agua Rock Formations", "San Cristóbal de las Casas", "Cenotes of Yucatan"],
      safetyTips: ["Use authorized taxi stands (sitios) or Uber", "Drink bottled water"]
    },
    studyAbroad: {
      topUniversities: ["UNAM (National Autonomous University of Mexico)", "Tecnológico de Monterrey (ITESM)", "Universidad Iberoamericana"],
      studentLife: "Vibrant art museums, affordable living, and rich Spanish language immersion."
    },
    workingAbroad: {
      workCulture: "Expanding tech startup scene in Mexico City and Guadalajara, strong expat nomad hub.",
      keyIndustries: ["Automotive & Manufacturing", "Software Tech & Nearshoring", "Tourism & Hospitality", "Agriculture"],
      averageSalaryNote: "Average expat salary ranges $1,800 - $4,500 USD monthly."
    },
    language: {
      context: "Spanish is official; 68 indigenous languages are recognized.",
      phrases: [
        { phrase: "Buenos Días", translation: "Good morning", pronunciation: "Bway-nos Dee-as", whenToUse: "Morning greeting" },
        { phrase: "Muchas Gracias", translation: "Thank you very much", pronunciation: "Moo-chas Grah-see-as", whenToUse: "Expressing thanks" },
        { phrase: "Con Permiso", translation: "Excuse me", pronunciation: "Kohn Pehr-mee-soh", whenToUse: "Passing through crowd" }
      ]
    },
    interestingFacts: [
      "Mexico City is built on the ruins of the ancient Aztec island capital Tenochtitlan.",
      "Traditional Mexican Cuisine was awarded UNESCO Intangible Cultural Heritage status."
    ]
  },

  // --- SOUTH AMERICA (4) ---
  {
    id: "brazil",
    name: "Brazil",
    code: "BR",
    capital: "Brasília",
    region: "South America",
    description: "The energetic heart of South America, famous for Samba rhythms, Rio harbor views, and Amazon rainforests.",
    tags: ["Culture", "Beaches", "Nature", "Food", "Festivals"],
    searchKeywords: ["brazil", "rio de janeiro", "christ the redeemer", "amazon", "carnaval", "feijoada", "samba"],
    image: "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1483729558449-99ef09a8c325?q=80&w=800",
      "https://images.unsplash.com/photo-1516306580123-e6e52b1b7b5f?q=80&w=800",
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800"
    ],
    quickFacts: {
      capital: "Brasília",
      population: "~216 million",
      language: "Portuguese",
      currency: "Brazilian Real (R$)",
      climate: "Mostly tropical with temperate southern areas",
      costOfLiving: "Moderate, affordable for international travelers",
      safetyRating: "8.2 / 10 (Standard urban safety vigilance advised)",
      visaOverview: "e-Visa for US, Canada, Australia; 90-day visa-free for EU/UK citizens."
    },
    culture: {
      history: "A rich fusion of indigenous tribes, Portuguese colonial settlement, African heritage, and European/Japanese immigration wave.",
      values: ["Alegria (Joy of living)", "Simpatia (Warm friendliness)", "Family & Friend closeness", "Jeitinho (Creative adaptability)"],
      lifestyle: "Beach culture (Copacabana), weekend barbecues (Churrasco), football matches, and vibrant street music.",
      socialMindset: "Highly warm, physically affectionate, expressive, and passionate."
    },
    traditions: ["Carnaval de Rio", "Capoeira Martial Art Dance", "Festa Junina"],
    etiquette: {
      greetings: "Warm handshake; two air kisses on cheek for women and close acquaintances.",
      communicationStyle: "Warm, animated, close personal physical space.",
      diningManners: "Use a napkin or fork to handle food (even burgers/pizza). Keep hands on table.",
      workplaceBehavior: "Relationships and face-to-face social chat precede business decisions.",
      publicBehavior: "Friendly and informal demeanor."
    },
    cultureRules: {
      dos: ["Hold finger foods with a napkin", "Accept offered cafezinho coffee", "Expect warm physical proximity"],
      donts: ["Never make the 'OK' hand gesture (vulgar insult in Brazil)", "Do not rush business meetings", "Do not wear flashy jewelry in crowded streets"]
    },
    food: {
      traditionalDishes: [
        { name: "Feijoada", description: "Black bean stew slow-cooked with cuts of pork, served with rice, farofa, and collard greens.", image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=400" },
        { name: "Pão de Queijo", description: "Cheesy bread rolls made with tapioca flour, crispy on outside and chewy inside.", image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?q=80&w=400" }
      ],
      eatingHabits: "Hearty lunch meals with rice, beans, meat, and fresh tropical fruit juices.",
      foodEtiquette: "10% service fee is usually included in restaurant bill."
    },
    festivals: [
      { name: "Rio Carnaval", origin: "Rio de Janeiro", meaning: "Pre-Lenten samba parade celebration", celebrationStyle: "Enormous samba school parades, extravagant costumes, and massive street block parties (blocos)." }
    ],
    travelGuide: {
      topAttractions: ["Christ the Redeemer in Rio", "Iguazu Falls", "Copacabana Beach", "Amazon Rainforest Cruises", "Pelourinho Historic Salvador"],
      hiddenGems: ["Lençóis Maranhenses Sand Dunes", "Fernando de Noronha Archipelago", "Chapada Diamantina National Park"],
      safetyTips: ["Use Uber or authorized taxis at night", "Keep valuable items out of sight in crowds"]
    },
    studyAbroad: {
      topUniversities: ["University of São Paulo (USP)", "UNICAMP", "UFRJ Rio de Janeiro"],
      studentLife: "Vibrant university atmosphere, rich tropical nature, and Portuguese language immersion."
    },
    workingAbroad: {
      workCulture: "Relationship-focused, collaborative, and rapidly growing fintech/startup sector.",
      keyIndustries: ["Fintech & Banking (NuBank)", "Agriculture & Soy", "Aeronautics (Embraer)", "Mining"],
      averageSalaryNote: "Average expat salary ranges $2,000 - $5,000 USD monthly."
    },
    language: {
      context: "Brazilian Portuguese is the official language.",
      phrases: [
        { phrase: "Tudo Bem?", translation: "How are you? / All good?", pronunciation: "Too-doh behng", whenToUse: "Universal greeting" },
        { phrase: "Obrigado/a", translation: "Thank you", pronunciation: "Oh-bree-gah-doh/dah", whenToUse: "Expressing thanks" },
        { phrase: "Por Favor", translation: "Please", pronunciation: "Poor Fah-voor", whenToUse: "Polite request" }
      ]
    },
    interestingFacts: [
      "The Amazon Rainforest in Brazil is the world's largest tropical rainforest and produces 20% of Earth's oxygen.",
      "Brazil is the only country in the Americas that speaks Portuguese."
    ]
  },
  {
    id: "argentina",
    name: "Argentina",
    code: "AR",
    capital: "Buenos Aires",
    region: "South America",
    description: "The land of passionate Tango, Patagonia glaciers, world-class wines, and steakhouse traditions.",
    tags: ["Culture", "Food", "Nature", "Budget Friendly", "Adventure"],
    searchKeywords: ["argentina", "buenos aires", "tango", "patagonia", "steak", "asado", "malbec"],
    image: "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1589909202802-8f4aadce1849?q=80&w=800",
      "https://images.unsplash.com/photo-1518638150340-f706e86654de?q=80&w=800",
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800"
    ],
    quickFacts: {
      capital: "Buenos Aires",
      population: "~46.7 million",
      language: "Spanish (Rioplatense dialect)",
      currency: "Argentine Peso ($)",
      climate: "Subtropical in North to subpolar in southern Patagonia",
      costOfLiving: "Very affordable for international travelers and expats",
      safetyRating: "8.6 / 10 (Welcoming and vibrant culture)",
      visaOverview: "90-day visa-free for 80+ countries; Digital Nomad Visa options."
    },
    culture: {
      history: "Spanish colonial settlement, massive 19th-century Italian immigration wave shaping culture & dialect, and rich Gaucho cowboy traditions.",
      values: ["Friendship (Amistad)", "Tango passion", "Family gatherings", "Intellectual debate"],
      lifestyle: "Late night dinners (starts 10 PM), mate tea drinking with stainless steel straw (bombilla), football fervor, and cafe culture.",
      socialMindset: "Warmly expressive, intellectual, conversational, and highly sociable."
    },
    traditions: ["Drinking Yerba Mate Communally", "Asado Sunday Barbecue", "Tango Dancing in San Telmo"],
    etiquette: {
      greetings: "A cheek kiss is standard even between male friends.",
      communicationStyle: "Expressive, animated, direct, and conversational.",
      diningManners: "Keep hands visible on table. Dinner is eaten very late (9:30 PM - 11:30 PM).",
      workplaceBehavior: "Personal connection precedes formal agreements.",
      publicBehavior: "Passionate discussions on football, wine, and culture are normal."
    },
    cultureRules: {
      dos: ["Accept offered Yerba Mate tea and drink through the straw without stirring", "Enjoy late-night dinners starting after 9:30 PM", "Try authentic Malbec wine in Mendoza"],
      donts: ["Do not stir the bombilla straw when drinking Yerba Mate", "Do not rush dinner conversations", "Do not decline an invitation to an Asado barbecue"]
    },
    food: {
      traditionalDishes: [
        { name: "Asado Barbecue", description: "Slow-grilled tender cuts of beef, bife de chorizo, and sausages cooked over wood embers.", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=400" },
        { name: "Beef Empanadas", description: "Baked pastry pockets filled with minced spiced beef, onions, olives, and hard-boiled egg.", image: "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=400" }
      ],
      eatingHabits: "High beef consumption, alfajores caramel cookies, and late night social dinners.",
      foodEtiquette: "Tipping 10% is customary in restaurants."
    },
    festivals: [
      { name: "Buenos Aires Tango Festival", origin: "Buenos Aires", meaning: "World celebration of Tango dance and music", celebrationStyle: "Milongas dance halls, street tango performances, and international competitions." }
    ],
    travelGuide: {
      topAttractions: ["Perito Moreno Glacier", "Iguazu Falls", "La Boca District in Buenos Aires", "Bariloche Lake District", "Mendoza Wine Valleys"],
      hiddenGems: ["Quebrada de Humahuaca Canyon", "Esteros del Iberá Wetlands", "Ushuaia End of the World"],
      safetyTips: ["Use registered taxis or rideshare apps", "Enjoy late night city atmosphere safely"]
    },
    studyAbroad: {
      topUniversities: ["University of Buenos Aires (UBA - Free public university)", "Universidad Torcuato Di Tella", "Austral University"],
      studentLife: "Lively university culture, free public university tuition at UBA, and European-style architecture."
    },
    workingAbroad: {
      workCulture: "Strong tech developer talent pool, growing digital nomad community, and work-life balance.",
      keyIndustries: ["Software & IT Services", "Agriculture & Wine", "Biotech", "Tourism"],
      averageSalaryNote: "Average expat salary ranges $1,500 - $4,000 USD monthly."
    },
    language: {
      context: "Rioplatense Spanish uses 'vos' instead of 'tú' and distinct Italian-influenced cadence.",
      phrases: [
        { phrase: "Hola, ¿cómo va?", translation: "Hello, how's it going?", pronunciation: "Oh-lah koh-mo vah", whenToUse: "Casual greeting" },
        { phrase: "Muchas Gracias", translation: "Thank you very much", pronunciation: "Moo-chas Grah-see-as", whenToUse: "Expressing thanks" },
        { phrase: "Chao", translation: "Goodbye", pronunciation: "Chow", whenToUse: "Casual farewell" }
      ]
    },
    interestingFacts: [
      "Perito Moreno Glacier in Patagonia is one of the few glaciers in the world that is still growing rather than shrinking.",
      "Buenos Aires has more bookstores per capita than any other city in the world."
    ]
  },
  {
    id: "peru",
    name: "Peru",
    code: "PE",
    capital: "Lima",
    region: "South America",
    description: "The land of the Inca Empire, iconic Machu Picchu, Amazonian rainforests, and world-renowned gastronomy.",
    tags: ["History", "Food", "Nature", "Adventure", "Budget Friendly"],
    searchKeywords: ["peru", "lima", "cusco", "machu picchu", "ceviche", "incas", "sacred valley"],
    image: "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1526392060635-9d6019884377?q=80&w=800",
      "https://images.unsplash.com/photo-1589802829985-817e51171b92?q=80&w=800",
      "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?q=80&w=800"
    ],
    quickFacts: {
      capital: "Lima",
      population: "~34.3 million",
      language: "Spanish, Quechua, Aymara",
      currency: "Peruvian Sol (S/)",
      climate: "Desert coastal strip, high Andean mountains, tropical Amazon basin",
      costOfLiving: "Very affordable for housing, fresh food, and travel",
      safetyRating: "8.5 / 10 (Warm hospitality; standard tourist vigilance advised)",
      visaOverview: "90-day visa-free for 100+ countries."
    },
    culture: {
      history: "Home to ancient Caral-Supe civilization, the majestic Inca Empire centered in Cusco, Spanish colonial era, and modern culinary revolution.",
      values: ["Pachamama (Reverence for Mother Earth)", "Community cooperation (Ayni)", "Heritage pride", "Culinary excellence"],
      lifestyle: "Fresh seafood lunches, vibrant textile markets, high-altitude mountain trekking, and family weekend meals.",
      socialMindset: "Humble, polite, deeply proud of ancient Incan roots, and hospitable."
    },
    traditions: ["Inti Raymi Sun Festival in Cusco", "Pachamama Earth Offerings", "Traditional Andean Weaving"],
    etiquette: {
      greetings: "Warm handshake or cheek kiss for acquaintances.",
      communicationStyle: "Polite, modest, and gentle.",
      diningManners: "Keep hands visible on table. Say 'Buen Provecho'.",
      workplaceBehavior: "Personal rapport comes before business deals.",
      publicBehavior: "Respect sacred Incan ruins and traditional communities."
    },
    cultureRules: {
      dos: ["Say 'Buen Provecho' to fellow diners", "Take time to acclimatize to high altitude in Cusco", "Try authentic fresh Ceviche"],
      donts: ["Do not climb on or touch sacred Incan stone walls", "Do not rush while adjusting to high elevation", "Do not photograph indigenous people without asking permission"]
    },
    food: {
      traditionalDishes: [
        { name: "Fresh Peruvian Ceviche", description: "Fresh raw ocean fish cured in key lime juice, spiced with rocoto chili, red onion, sweet potato, and giant corn (Choclo).", image: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?q=80&w=400" },
        { name: "Lomo Saltado", description: "Stir-fried beef strips with onions, tomatoes, ají amarillo chili, soy sauce, french fries, and rice.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400" }
      ],
      eatingHabits: "Lima is recognized as the culinary capital of South America with top-ranked global restaurants.",
      foodEtiquette: "Tipping 10% is standard in restaurants."
    },
    festivals: [
      { name: "Inti Raymi", origin: "Cusco", meaning: "Ancient Incan Festival of the Sun on June 24th", celebrationStyle: "Spectacular Incan theatrical rituals, colorful traditional costumes, and music at Sacsayhuamán." }
    ],
    travelGuide: {
      topAttractions: ["Machu Picchu Incan Citadel", "Sacred Valley of the Incas", "Lake Titicaca Uros Islands", "Colca Canyon", "Rainbow Mountain (Vinicunca)"],
      hiddenGems: ["Huacachina Desert Oasis", "Choquequirao Ruins", "Kuelap Fortress"],
      safetyTips: ["Drink Coca tea or rest to prevent altitude sickness in Cusco", "Use official taxis"]
    },
    studyAbroad: {
      topUniversities: ["Pontifical Catholic University of Peru (PUCP)", "Universidad Peruana Cayetano Heredia", "UNMSM"],
      studentLife: "World-class gastronomic scene, rich archaeological sites, and affordable student living."
    },
    workingAbroad: {
      workCulture: "Respectful, collaborative, with growing opportunities in mining, gastronomy, and eco-tourism.",
      keyIndustries: ["Mining & Metallurgy", "Gastronomy & Culinary Arts", "Agriculture & Superfoods", "Eco-Tourism"],
      averageSalaryNote: "Average expat salary ranges $1,200 - $3,500 USD monthly."
    },
    language: {
      context: "Spanish is official; Quechua is widely spoken in the Andes.",
      phrases: [
        { phrase: "Buenos Días", translation: "Good morning", pronunciation: "Bway-nos Dee-as", whenToUse: "Morning greeting" },
        { phrase: "Muchas Gracias", translation: "Thank you very much", pronunciation: "Moo-chas Grah-see-as", whenToUse: "Expressing thanks" },
        { phrase: "Allianllachu", translation: "How are you? (Quechua)", pronunciation: "Ah-lee-ahn-yah-choo", whenToUse: "Traditional Quechua greeting" }
      ]
    },
    interestingFacts: [
      "Peru is home to over 3,000 native varieties of potatoes in different colors and shapes.",
      "Machu Picchu was built at 2,430 meters altitude without the use of mortar or draft animals."
    ]
  },
  {
    id: "colombia",
    name: "Colombia",
    code: "CO",
    capital: "Bogotá",
    region: "South America",
    description: "A country of coffee-covered hills, Caribbean colonial towns, warm hospitality, and biodiversity.",
    tags: ["Nature", "Culture", "Food", "Budget Friendly", "Adventure"],
    searchKeywords: ["colombia", "bogota", "medellin", "cartagena", "coffee", "tayrona", "salsa"],
    image: "https://images.unsplash.com/photo-1583531352515-8884af319dc1?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1583531352515-8884af319dc1?q=80&w=800",
      "https://images.unsplash.com/photo-1518638150340-f706e86654de?q=80&w=800",
      "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800"
    ],
    quickFacts: {
      capital: "Bogotá",
      population: "~52 million",
      language: "Spanish",
      currency: "Colombian Peso ($)",
      climate: "Tropical along coasts, cool alpine in high Andean cities like Bogotá",
      costOfLiving: "Extremely affordable for expats, remote workers, and tourists",
      safetyRating: "8.4 / 10 (Remarkable urban transformation; standard city vigilance advised)",
      visaOverview: "90-day visa-free for 100+ countries; Colombia Digital Nomad Visa available."
    },
    culture: {
      history: "Ancient indigenous goldsmith heritage (Tayrona, Muisca), Spanish colonial walled ports, and inspiring modern urban innovation (Medellín transformation).",
      values: ["Warmth & Kindness", "Resilience & Optimism", "Family cohesion", "Hospitality"],
      lifestyle: "Fresh morning coffee (Café Colombiano), salsa dancing, weekend country finca getaways, and fruit markets.",
      socialMindset: "Polite speech ('Con mucho gusto'), joyful optimism, high social warmth, and helpfulness."
    },
    traditions: ["Coffee Finca Harvesting", "Cali Salsa Dancing Culture", "Feria de las Flores Flower Festival"],
    etiquette: {
      greetings: "Warm handshake or cheek kiss. Always say 'Buenos días' or 'Buenas tardes'.",
      communicationStyle: "Exceptionally polite, soft-spoken, and respectful.",
      diningManners: "Keep hands visible on table. Say 'Buen Provecho'.",
      workplaceBehavior: "Politeness and personal rapport are critical.",
      publicBehavior: "Avoid discussing past conflict history; focus on modern innovation."
    },
    cultureRules: {
      dos: ["Always respond with 'Con mucho gusto' (With pleasure)", "Say 'Buen Provecho' to diners", "Try fresh exotic tropical fruits at local markets"],
      donts: ["Do not leave smartphones unattended on street tables ('No dar papaya')", "Do not make insensitive jokes about past cartels", "Do not rush social greetings"]
    },
    food: {
      traditionalDishes: [
        { name: "Bandeja Paisa", description: "Generous platter with grilled steak, chicharrón pork belly, rice, beans, fried egg, avocado, and arepa.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400" },
        { name: "Cheese Arepas", description: "Grilled corn cakes stuffed with melted white cheese and brushed with butter.", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=400" }
      ],
      eatingHabits: "Abundant tropical fruit juices (Lulo, Maracuyá) with every meal.",
      foodEtiquette: "Tipping 10% (propina voluntaria) is customary."
    },
    festivals: [
      { name: "Feria de las Flores", origin: "Medellín", meaning: "Flower Festival celebrating flower growers (Silleteros)", celebrationStyle: "Parade of massive flower arrangements carried on backs, music concerts, and classic car parades." }
    ],
    travelGuide: {
      topAttractions: ["Walled City of Cartagena", "Tayrona National Park Beaches", "Valle de Cocora Giant Palms", "Zipaquirá Salt Cathedral", "Comuna 13 in Medellín"],
      hiddenGems: ["Caño Cristales Liquid Rainbow River", "San Agustín Archaeological Park", "Minca Cloud Forest"],
      safetyTips: ["Use Uber or official taxi apps", "Follow 'No dar papaya' rule (keep valuables safe)"]
    },
    studyAbroad: {
      topUniversities: ["Universidad de los Andes", "National University of Colombia", "Pontificia Universidad Javeriana"],
      studentLife: "Ultra-affordable cost of living, top-ranked Latin American universities, and warm student culture."
    },
    workingAbroad: {
      workCulture: "Growing tech innovation hub in Medellín and Bogotá, thriving digital nomad community.",
      keyIndustries: ["Software Tech & BPO", "Coffee & Agriculture", "Fashion & Textiles", "Eco-Tourism"],
      averageSalaryNote: "Average expat salary ranges $1,200 - $3,500 USD monthly."
    },
    language: {
      context: "Colombian Spanish is renowned for clear pronunciation and polite expressions.",
      phrases: [
        { phrase: "Con Mucho Gusto", translation: "With pleasure / You're welcome", pronunciation: "Kohn moo-choh goos-toh", whenToUse: "Universal polite response" },
        { phrase: "Muchas Gracias", translation: "Thank you very much", pronunciation: "Moo-chas Grah-see-as", whenToUse: "Expressing thanks" },
        { phrase: "¿Qué más?", translation: "What's up? / How are you?", pronunciation: "Keh mahs", whenToUse: "Casual greeting" }
      ]
    },
    interestingFacts: [
      "Colombia is the second most biodiverse country on Earth, home to over 1,900 bird species.",
      "The Wax Palms of Valle de Cocora in Colombia are the tallest palm trees in the world (up to 60 meters)."
    ]
  },

  // --- AFRICA & MIDDLE EAST (6) ---
  {
    id: "egypt",
    name: "Egypt",
    code: "EG",
    capital: "Cairo",
    region: "Africa",
    description: "The gift of the Nile, home to the Pyramids of Giza, ancient Pharaoh tombs, and Red Sea coral reefs.",
    tags: ["History", "Culture", "Tourism", "Budget Friendly", "Adventure"],
    searchKeywords: ["egypt", "cairo", "pyramids", "giza", "nile", "luxor", "sphinx", "pharaoh"],
    image: "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1503177119275-0aa32b3a9368?q=80&w=800",
      "https://images.unsplash.com/photo-1568322445389-f64ac2515020?q=80&w=800",
      "https://images.unsplash.com/photo-1539650116574-8efeb43e2750?q=80&w=800"
    ],
    quickFacts: {
      capital: "Cairo",
      population: "~112 million",
      language: "Arabic",
      currency: "Egyptian Pound (E£)",
      climate: "Hot dry desert climate with mild winter weather",
      costOfLiving: "Extremely affordable for international visitors",
      safetyRating: "8.5 / 10 (Historic tourist hubs and Red Sea resorts are safe)",
      visaOverview: "30-day Visa on Arrival available for 78+ nationalities."
    },
    culture: {
      history: "5,000+ years of Pharaoh civilization (Pyramids, Karnak), Greco-Roman era (Cleopatra, Alexandria), Islamic Golden Age, and modern Arab cultural hub.",
      values: ["Hospitality (Karam)", "Family & Respect for elders", "Faith & Piety", "Humor (Ibn al-Balad)"],
      lifestyle: "Nile river felucca cruises, evening bazaar tea chats, spicy traditional street food, and family gatherings.",
      socialMindset: "Warm, witty humor, deep respect for religious customs, and generous hospitality."
    },
    traditions: ["Khan el-Khalili Souk Bargaining", "Felucca Sailing on the Nile", "Ramadan Lanterns (Fanous)"],
    etiquette: {
      greetings: "Warm handshake with right hand. Place right hand over heart after greeting.",
      communicationStyle: "Warm, expressive, and humorous.",
      diningManners: "Eat with right hand. Leave a small morsel to show you are satisfied.",
      workplaceBehavior: "Relationships and personal trust come first.",
      publicBehavior: "Dress modestly, covering shoulders and knees."
    },
    cultureRules: {
      dos: ["Use your right hand to eat or pass items", "Dress modestly when visiting historic or religious sites", "Bargain politely in traditional bazaars"],
      donts: ["Do not use your left hand for eating or handing items", "Do not take photos of military or government buildings", "Do not eat or drink publicly during Ramadan daylight hours"]
    },
    food: {
      traditionalDishes: [
        { name: "Koshary", description: "National dish of rice, macaroni, lentils, and chickpeas topped with spiced tomato sauce and crispy fried onions.", image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=400" },
        { name: "Ful Medames", description: "Slow-cooked fava beans seasoned with cumin, garlic, lemon juice, and olive oil served with flatbread.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400" }
      ],
      eatingHabits: "Hearty vegetarian-friendly street food, hibiscus tea (Karkadeh), and communal dining.",
      foodEtiquette: "Tipping (Baksheesh) for small services is customary."
    },
    festivals: [
      { name: "Eid al-Fitr", origin: "Pan-Egypt", meaning: "Celebrating the end of Ramadan", celebrationStyle: "Special prayers, new clothes, family visits, and eating Kahk festive cookies." }
    ],
    travelGuide: {
      topAttractions: ["Pyramids of Giza & Sphinx", "Karnak & Luxor Temples", "Abu Simbel Rock Temples", "Valley of the Kings", "Nile River Cruise"],
      hiddenGems: ["Siwa Desert Oasis", "White Desert National Park", "Dahab Red Sea Reefs"],
      safetyTips: ["Use Uber in Cairo for transparent fares", "Drink bottled water"]
    },
    studyAbroad: {
      topUniversities: ["American University in Cairo (AUC)", "Cairo University", "Ain Shams University"],
      studentLife: "Rich archaeological surroundings, Arabic language immersion, and low living costs."
    },
    workingAbroad: {
      workCulture: "Relationship-oriented, expanding tech startup ecosystem in Cairo.",
      keyIndustries: ["Tourism & Heritage", "Suez Canal Logistics", "Oil & Gas", "Software Development"],
      averageSalaryNote: "Average expat salary ranges $1,200 - $3,500 USD monthly."
    },
    language: {
      context: "Egyptian Arabic is widely understood across the Arab world due to cinema.",
      phrases: [
        { phrase: "Salam Alaykum", translation: "Peace be upon you / Hello", pronunciation: "Sah-lahm Ah-lay-koom", whenToUse: "Universal greeting" },
        { phrase: "Shukran", translation: "Thank you", pronunciation: "Shoo-kran", whenToUse: "Expressing thanks" },
        { phrase: "Habibi / Habibti", translation: "My dear / Friend", pronunciation: "Ha-bee-bee", whenToUse: "Warm term of affection" }
      ]
    },
    interestingFacts: [
      "The Great Pyramid of Giza is the only surviving ancient Wonder of the Seven Wonders of the World.",
      "The Nile is the longest river in Africa, flowing north over 6,600 kilometers into the Mediterranean."
    ]
  },
  {
    id: "south-africa",
    name: "South Africa",
    code: "ZA",
    capital: "Pretoria",
    region: "Africa",
    description: "The Rainbow Nation of dramatic coastal landscapes, Big Five wildlife safaris, and vibrant cultural diversity.",
    tags: ["Nature", "Adventure", "Culture", "Food", "Tourism"],
    searchKeywords: ["south africa", "cape town", "table mountain", "kruger safari", "braai", "johannesburg"],
    image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?q=80&w=800",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=800",
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=800"
    ],
    quickFacts: {
      capital: "Pretoria (Executive), Cape Town (Legislative), Bloemfontein (Judicial)",
      population: "~60.4 million",
      language: "11 official languages (English, isiZulu, isiXhosa, Afrikaans, etc.)",
      currency: "South African Rand (R)",
      climate: "Subtropical to Mediterranean with pleasant sunny winters",
      costOfLiving: "Very affordable for international travelers and remote workers",
      safetyRating: "8.0 / 10 (Standard urban safety precautions advised)",
      visaOverview: "90-day visa-free for 75+ countries; Critical Skills Work Visa."
    },
    culture: {
      history: "Indigenous San & Bantu heritage, Dutch and British colonial eras, inspiring anti-Apartheid freedom struggle led by Nelson Mandela.",
      values: ["Ubuntu (I am because we are)", "Unity in Diversity", "Hospitality & Braai culture", "Resilience"],
      lifestyle: "Braai (BBQ) gatherings, coastal surfing, game drive safaris, and vineyard tours.",
      socialMindset: "Warmly friendly, resilient, multi-ethnic, and nature-loving."
    },
    traditions: ["The Braai: Outdoor wood-fire BBQ ritual", "Ubuntu Philosophy of Human Solidarity", "Ladysmith Black Mambazo Choral Music"],
    etiquette: {
      greetings: "Friendly handshake with eye contact and a warm smile.",
      communicationStyle: "Direct, open, and friendly.",
      diningManners: "Braais are relaxed social events; bring your own meat/drinks if invited.",
      workplaceBehavior: "Professional, punctual, and respectful of diversity.",
      publicBehavior: "Be mindful of personal safety in major cities."
    },
    cultureRules: {
      dos: ["Embrace the Ubuntu spirit of togetherness", "Enjoy a traditional Braai outdoor BBQ", "Tip 10-15% at restaurants and for car car guards"],
      donts: ["Do not leave valuables visible inside parked cars", "Do not walk alone in unlit city areas at night", "Do not confuse the 11 official languages"]
    },
    food: {
      traditionalDishes: [
        { name: "South African Braai", description: "Wood-fired outdoor barbecue of boerewors sausage, lamb chops, and steaks.", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=400" },
        { name: "Bobotie", description: "Spiced minced meat baked with an egg-based custard topping served with yellow rice.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400" }
      ],
      eatingHabits: "Meat-loving culture, biltong (cured dried meat snacks), and Stellenbosch wine.",
      foodEtiquette: "Tipping 10-15% is standard."
    },
    festivals: [
      { name: "Cape Town International Jazz Festival", origin: "Cape Town", meaning: "Africa's grandest jazz gathering", celebrationStyle: "World-class live jazz performances, outdoor concerts, and workshops." }
    ],
    travelGuide: {
      topAttractions: ["Table Mountain Cableway", "Kruger National Park Big Five Safari", "Cape of Good Hope", "Garden Route Coastal Drive", "Robben Island Museum"],
      hiddenGems: ["Drakensberg Mountain Amphitheatre", "Boulders Beach Penguin Colony", "Cradle of Humankind"],
      safetyTips: ["Rent a car to explore the Garden Route", "Use Uber in cities"]
    },
    studyAbroad: {
      topUniversities: ["University of Cape Town (UCT)", "Stellenbosch University", "University of the Witwatersrand (Wits)"],
      studentLife: "Top-ranked African universities, stunning nature backdrop, and affordable living."
    },
    workingAbroad: {
      workCulture: "Dynamic corporate environment, expanding renewable energy and tech hubs.",
      keyIndustries: ["Mining & Minerals", "Financial Services", "Tourism & Safari Eco-Lodges", "Renewable Energy"],
      averageSalaryNote: "Average expat salary ranges $2,000 - $5,500 USD monthly."
    },
    language: {
      context: "English is the main language of business and public life.",
      phrases: [
        { phrase: "Howzit!", translation: "Hello / How is it going?", pronunciation: "How-zit", whenToUse: "Casual South African greeting" },
        { phrase: "Lekker", translation: "Great / Awesome / Tasty", pronunciation: "Leh-ker", whenToUse: "Praising food or an experience" },
        { phrase: "Sharp Sharp", translation: "Everything's good / Goodbye", pronunciation: "Sharp sharp", whenToUse: "Friendly agreement" }
      ]
    },
    interestingFacts: [
      "Kruger National Park is one of the largest game reserves in Africa, spanning nearly 20,000 square kilometers.",
      "South Africa is the only country in the world to have hosted the Soccer, Rugby, and Cricket World Cups."
    ]
  },
  {
    id: "kenya",
    name: "Kenya",
    code: "KE",
    capital: "Nairobi",
    region: "Africa",
    description: "The home of the Great Wildebeest Migration, Maasai warrior culture, and East African tech innovation.",
    tags: ["Nature", "Adventure", "Culture", "Budget Friendly", "Tourism"],
    searchKeywords: ["kenya", "nairobi", "maasai mara", "safari", "wildebeest migration", "kilimanjaro view"],
    image: "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1489392191049-fc10c97e64b6?q=80&w=800",
      "https://images.unsplash.com/photo-1516426122078-c23e76319801?q=80&w=800",
      "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?q=80&w=800"
    ],
    quickFacts: {
      capital: "Nairobi",
      population: "~55 million",
      language: "Swahili (Kiswahili) & English",
      currency: "Kenyan Shilling (KSh)",
      climate: "Tropical along coast, temperate inland highland plateaus",
      costOfLiving: "Affordable for international travelers and expats",
      safetyRating: "8.4 / 10 (Warm welcoming culture; use standard city vigilance)",
      visaOverview: "Electronic Travel Authorization (eTA) required online for all travelers."
    },
    culture: {
      history: "Swahili coastal trade heritage (Mombasa), 40+ indigenous ethnic communities (Maasai, Kikuyu, Luo), and modern 'Silicon Savannah' tech hub.",
      values: ["Harambee (Let us pull together)", "Hakuna Matata (No worries)", "Respect for elders", "Community warmth"],
      lifestyle: "Wildlife game drives, afternoon chai, mobile money payments (M-Pesa), and coastal Swahili relaxation.",
      socialMindset: "Warmly hospitable, communal, resilient, and polite."
    },
    traditions: ["Harambee Community Fundraising", "Maasai Jumping Dance (Adumu)", "Swahili Coast Coffee Culture"],
    etiquette: {
      greetings: "Warm handshake with right hand, saying 'Jambo' or 'Habari'.",
      communicationStyle: "Polite, indirect, and respectful.",
      diningManners: "Eat with right hand when eating traditional Ugali.",
      workplaceBehavior: "Professionalism and respect for seniority.",
      publicBehavior: "Plastic single-use shopping bags are strictly banned by law."
    },
    cultureRules: {
      dos: ["Say 'Jambo' or 'Habari' when greeting locals", "Use your right hand for giving and receiving objects", "Respect national park wildlife rules"],
      donts: ["Do not carry or import single-use plastic bags (strictly illegal in Kenya)", "Do not photograph people without permission", "Do not use your left hand to hand money"]
    },
    food: {
      traditionalDishes: [
        { name: "Ugali with Sukuma Wiki", description: "Staple cornmeal porridge served with braised collard greens and grilled meat.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400" },
        { name: "Nyama Choma", description: "Slow-roasted grilled goat or beef served with fresh Kachumbari tomato-onion salad.", image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=400" }
      ],
      eatingHabits: "Fresh tropical fruits, milk tea (Chai), and communal grilled meats.",
      foodEtiquette: "Wash hands before eating Ugali with fingers."
    },
    festivals: [
      { name: "Maasai Mara Great Migration", origin: "Maasai Mara", meaning: "Annual wildlife migration from July to October", celebrationStyle: "Over 1.5 million wildebeest and zebras crossing the Mara River." }
    ],
    travelGuide: {
      topAttractions: ["Maasai Mara National Reserve", "Amboseli National Park (Mt Kilimanjaro views)", "Mount Kenya", "Diani Beach", "Lake Nakuru Flamingo Reserve"],
      hiddenGems: ["Lamu Island Swahili Old Town", "Hell's Gate National Park", "Samburu Reserve"],
      safetyTips: ["M-Pesa mobile payment works everywhere in Kenya", "Use licensed safari guides"]
    },
    studyAbroad: {
      topUniversities: ["University of Nairobi", "Kenyatta University", "Strathmore University"],
      studentLife: "Rich wildlife access, English medium education, and vibrant East African tech hub."
    },
    workingAbroad: {
      workCulture: "Leading East African tech hub ('Silicon Savannah'), strong mobile money and green energy sector.",
      keyIndustries: ["Fintech (M-Pesa)", "Safari Tourism", "Tea & Coffee Export", "Renewable Geothermal Energy"],
      averageSalaryNote: "Average expat salary ranges $1,500 - $4,500 USD monthly."
    },
    language: {
      context: "Swahili and English are official languages.",
      phrases: [
        { phrase: "Jambo / Habari", translation: "Hello / How are you?", pronunciation: "Jahm-boh / Hah-bah-ree", whenToUse: "Universal greeting" },
        { phrase: "Asante Sana", translation: "Thank you very much", pronunciation: "Ah-sahn-teh Sah-nah", whenToUse: "Expressing thanks" },
        { phrase: "Hakuna Matata", translation: "No worries / All is good", pronunciation: "Hah-koo-nah Ma-tah-tah", whenToUse: "Reassuring response" }
      ]
    },
    interestingFacts: [
      "The Great Rift Valley in Kenya was formed over 20 million years ago and can be seen from space.",
      "Kenya pioneered mobile financial technology with M-Pesa, used by over 90% of the adult population."
    ]
  },
  {
    id: "morocco",
    name: "Morocco",
    code: "MA",
    capital: "Rabat",
    region: "Africa",
    description: "A kingdom of sensory souks, Sahara sand dunes, Atlas Mountains, and aromatic tagine spices.",
    tags: ["Culture", "History", "Food", "Tourism", "Adventure"],
    searchKeywords: ["morocco", "marrakech", "chefchaouen", "sahara", "tagine", "casablanca", "medina"],
    image: "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1489749798305-4fea3ae63d43?q=80&w=800",
      "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?q=80&w=800",
      "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800"
    ],
    quickFacts: {
      capital: "Rabat",
      population: "~37.8 million",
      language: "Arabic (Darija) & Amazigh (Berber); French widely spoken",
      currency: "Moroccan Dirham (MAD)",
      climate: "Mediterranean along coast, hot desert in Sahara interior",
      costOfLiving: "Very affordable for housing, food, and transport",
      safetyRating: "9.0 / 10 (Welcoming hospitality and safe travel environment)",
      visaOverview: "90-day visa-free for US, EU, UK, and 70+ countries."
    },
    culture: {
      history: "Indigenous Amazigh (Berber) heritage, Islamic integration since 7th century, Imperial capitals (Fes, Marrakech), and French protectorate influence.",
      values: ["Hospitality", "Islamic piety", "Generational respect", "Artisanship"],
      lifestyle: "Mint tea pouring rituals, medina souk trade, hammam steam baths, and slow family cooking.",
      socialMindset: "Deeply hospitable, respectful of traditions, modest, and community-centered."
    },
    traditions: ["Mint Tea Ceremony", "Souk Bargaining", "Hammam Spa Bathing"],
    etiquette: {
      greetings: "Handshake followed by placing right hand over heart.",
      communicationStyle: "Polite, indirect, and respectful.",
      diningManners: "Eat from communal dish with right hand using bread as a scoop.",
      workplaceBehavior: "Personal trust precedes formal contracts.",
      publicBehavior: "Dress modestly, covering shoulders and knees."
    },
    cultureRules: {
      dos: ["Place right hand over heart after shaking hands", "Use bread to scoop tagine with your right hand", "Politely bargain in traditional souks"],
      donts: ["Do not eat or drink publicly during Ramadan daylight hours", "Do not photograph locals without permission", "Do not use your left hand to handle food"]
    },
    food: {
      traditionalDishes: [
        { name: "Slow-Cooked Lamb Tagine", description: "Savory stew cooked in a conical clay pot with tender lamb, prunes, almonds, and saffron.", image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=400" },
        { name: "Steamed Couscous Royale", description: "Steamed semolina grains served with rich vegetable broth, chickpeas, and chicken or lamb.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400" }
      ],
      eatingHabits: "Fresh mint tea (Moroccan Whiskey), flatbreads, and aromatic spices.",
      foodEtiquette: "Wait for host to say 'Bismillah' before eating."
    },
    festivals: [
      { name: "Gnaoua World Music Festival", origin: "Essaouira", meaning: "Celebrating Afro-Moroccan Gnaoua music and world fusion", celebrationStyle: "Open-air concerts, spiritual trance drumming, and street dance." }
    ],
    travelGuide: {
      topAttractions: ["Chefchaouen Blue Pearl City", "Marrakech Medina & Jemaa el-Fnaa", "Sahara Desert Merzouga Dunes", "Hassan II Mosque Casablanca", "Fes el-Bali Tanneries"],
      hiddenGems: ["Paradise Valley Agadir", "Ouarzazate Kasbahs", "Todra Gorge"],
      safetyTips: ["Negotiate taxi fares or ask for meter before starting ride", "Drink bottled water"]
    },
    studyAbroad: {
      topUniversities: ["Al Akhawayn University", "Mohammed V University Rabat", "UM6P"],
      studentLife: "Arabic and French language immersion, rich architecture, and low living costs."
    },
    workingAbroad: {
      workCulture: "Expanding renewable solar sector, automotive manufacturing, and tourism.",
      keyIndustries: ["Noor Solar Energy", "Phosphates & Agriculture", "Automotive Assembly", "Tourism"],
      averageSalaryNote: "Average expat salary ranges $1,200 - $3,500 USD monthly."
    },
    language: {
      context: "Moroccan Darija (Arabic) and French are widely used.",
      phrases: [
        { phrase: "Salam Alaykum", translation: "Peace be upon you / Hello", pronunciation: "Sah-lahm Ah-lay-koom", whenToUse: "Universal greeting" },
        { phrase: "Shukran", translation: "Thank you", pronunciation: "Shoo-kran", whenToUse: "Expressing thanks" },
        { phrase: "Insha'Allah", translation: "If God wills it", pronunciation: "In-shah-lah", whenToUse: "Hopeful future plans" }
      ]
    },
    interestingFacts: [
      "The University of Karueein in Fes, Morocco, founded in 859 AD, is recognized by UNESCO as the oldest continually operating university in the world.",
      "Chefchaouen's buildings are painted in shades of blue originally introduced by Jewish refugees in the 1930s."
    ]
  },
  {
    id: "uae",
    name: "United Arab Emirates",
    code: "AE",
    capital: "Abu Dhabi",
    region: "Middle East",
    description: "A futuristic desert wonderland of soaring skyscrapers, luxury, Bedouin heritage, and global business.",
    tags: ["Luxury", "Technology", "Work", "Safest", "Tourism"],
    searchKeywords: ["uae", "dubai", "abu dhabi", "burj khalifa", "luxury", "desert safari", "palm jumeirah"],
    image: "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800",
      "https://images.unsplash.com/photo-1518684079-3c830dcef090?q=80&w=800",
      "https://images.unsplash.com/photo-1546412414-e1885259563a?q=80&w=800"
    ],
    quickFacts: {
      capital: "Abu Dhabi",
      population: "~9.5 million",
      language: "Arabic (English is primary business language)",
      currency: "UAE Dirham (AED)",
      climate: "Hot desert climate with sunshine year-round and mild winters",
      costOfLiving: "High in Dubai and Abu Dhabi, tax-free income environment",
      safetyRating: "9.8 / 10 (One of the safest countries in the world)",
      visaOverview: "10-year Golden Visa for investors/tech talents; 90-day tourist visa-free for 70+ countries."
    },
    culture: {
      history: "Bedouin pearl diving and desert trade heritage transformed into a global financial, aviation, and tech oasis following the 1971 federation.",
      values: ["Bedouin Hospitality (Karam)", "Tolerance & Diversity", "Visionary ambition", "Safety & Respect"],
      lifestyle: "Luxury shopping malls, desert safaris, beach clubs, fine dining, and zero personal income tax.",
      socialMindset: "High respect for law and safety, welcoming to all cultures, and ambition."
    },
    traditions: ["Gahwa Arabic Coffee & Dates Greeting", "Falconry & Camel Racing", "Henna Art"],
    etiquette: {
      greetings: "Handshake with right hand. Place hand over heart when greeting opposite gender if unsure.",
      communicationStyle: "Polite, respectful, and diplomatic.",
      diningManners: "Always use right hand for food.",
      workplaceBehavior: "Punctual, global corporate environment.",
      publicBehavior: "Dress modestly in government buildings and traditional areas."
    },
    cultureRules: {
      dos: ["Dress respectfully in government offices and malls", "Accept offered Arabic coffee (Gahwa) and dates", "Respect Islamic prayer calls and traditions"],
      donts: ["Do not take photos of people without explicit permission", "Do not engage in aggressive public arguments", "Do not eat or drink publicly during Ramadan daylight hours"]
    },
    food: {
      traditionalDishes: [
        { name: "Emirati Al Harees", description: "Slow-cooked cracked wheat and tender meat dish seasoned with cardamom and ghee.", image: "https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=400" },
        { name: "Chicken Shawarma", description: "Spiced marinated chicken roasted on a vertical spit, wrapped in flatbread with garlic sauce.", image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=400" }
      ],
      eatingHabits: "Global Michelin-star dining paired with authentic Middle Eastern grills and dates.",
      foodEtiquette: "Always handle cups and plates with right hand."
    },
    festivals: [
      { name: "UAE National Day", origin: "National", meaning: "Celebrating UAE federation on December 2nd", celebrationStyle: "Fireworks across Dubai skyline, airshows, car parades, and traditional dances." }
    ],
    travelGuide: {
      topAttractions: ["Burj Khalifa (Tallest building)", "Sheikh Zayed Grand Mosque Abu Dhabi", "Louvre Abu Dhabi", "Palm Jumeirah", "Dubai Desert Safari"],
      hiddenGems: ["Hatta Mountain Dam", "Al Ain Oasis", "Ras Al Khaimah Jebel Jais Zipline"],
      safetyTips: ["Extremely safe environment day and night", "Taxis and Dubai Metro are modern and clean"]
    },
    studyAbroad: {
      topUniversities: ["NYU Abu Dhabi", "Sorbonne University Abu Dhabi", "American University of Sharjah (AUS)"],
      studentLife: "Global branch campuses, zero personal tax environment, and modern facilities."
    },
    workingAbroad: {
      workCulture: "Tax-free salary structure, 10-year Golden Visa opportunities, and rapid career progression.",
      keyIndustries: ["Global Finance & Fintech", "Aviation (Emirates)", "Real Estate & Construction", "AI & Logistics"],
      averageSalaryNote: "Average tech salary ranges AED 180,000 - AED 420,000 tax-free annually ($50,000 - $115,000 USD)."
    },
    language: {
      context: "Arabic is official; English is the universal language of daily life and business.",
      phrases: [
        { phrase: "Marhaba", translation: "Hello", pronunciation: "Mar-ha-bah", whenToUse: "Friendly greeting" },
        { phrase: "Shukran", translation: "Thank you", pronunciation: "Shoo-kran", whenToUse: "Expressing thanks" },
        { phrase: "Habibi", translation: "My friend / My dear", pronunciation: "Ha-bee-bee", whenToUse: "Warm friendly term" }
      ]
    },
    interestingFacts: [
      "Burj Khalifa in Dubai is the world's tallest building, standing at 828 meters with 163 floors.",
      "The UAE has a dedicated Ministry of Possibilities and a Ministry of State for Artificial Intelligence."
    ]
  },
  {
    id: "saudi-arabia",
    name: "Saudi Arabia",
    code: "SA",
    capital: "Riyadh",
    region: "Middle East",
    description: "The historic birthplace of Islam, featuring ancient Nabataean tombs, Red Sea reefs, and Vision 2030 megaprojects.",
    tags: ["History", "Culture", "Luxury", "Tourism", "Work"],
    searchKeywords: ["saudi arabia", "riyadh", "jeddah", "alula", "hegra", "vision 2030", "red sea"],
    image: "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1586724237569-f3d0c1dee8c6?q=80&w=800",
      "https://images.unsplash.com/photo-1512453979798-5ea266f8880c?q=80&w=800",
      "https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=800"
    ],
    quickFacts: {
      capital: "Riyadh",
      population: "~36.9 million",
      language: "Arabic",
      currency: "Saudi Riyal (SAR)",
      climate: "Hot dry desert climate with pleasant winter evenings",
      costOfLiving: "Moderate, tax-free salary packages for international talent",
      safetyRating: "9.5 / 10 (Very low crime and high public order)",
      visaOverview: "Instant Tourist E-Visa for 66+ countries; Vision 2030 Premium Residency visas."
    },
    culture: {
      history: "Birthplace of Islam, ancient frankincense trade routes, Nabataean kingdom at Hegra, and modern transformation under Vision 2030.",
      values: ["Bedouin Karam (Generous hospitality)", "Islamic faith & values", "Family veneration", "Future innovation"],
      lifestyle: "Evening coffee lounges, desert camping (Kashta), traditional souk shopping, and entertainment seasons.",
      socialMindset: "Warmly generous to guests, respectful of heritage, and excited for future transformation."
    },
    traditions: ["Saudi Coffee (Qahwa) with Cardamom & Dates", "Ardah Sword Dance", "Kashta Desert Camping"],
    etiquette: {
      greetings: "Handshake with right hand. Place hand over heart as sign of respect.",
      communicationStyle: "Polite, indirect, and highly respectful.",
      diningManners: "Use right hand for food and drinks.",
      workplaceBehavior: "Professionalism, respectful tone, and tax-free packages.",
      publicBehavior: "Dress modestly in public places."
    },
    cultureRules: {
      dos: ["Accept offered Qahwa coffee and dates with your right hand", "Dress modestly in public places", "Respect prayer times and religious customs"],
      donts: ["Do not use your left hand for eating or handing items", "Do not photograph government buildings", "Do not import alcohol (strictly illegal in Saudi Arabia)"]
    },
    food: {
      traditionalDishes: [
        { name: "Kabsa", description: "National dish of long-grain basmati rice cooked with roasted chicken or lamb, nuts, raisins, and aromatic spices.", image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=400" },
        { name: "Saleeg", description: "Creamy white rice dish cooked in broth with milk, ghee, and roasted chicken.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400" }
      ],
      eatingHabits: "Communal platters eaten with right hand or spoon, paired with dates and coffee.",
      foodEtiquette: "Shake coffee cup gently side to side when you have had enough Qahwa."
    },
    festivals: [
      { name: "Riyadh Season", origin: "Riyadh", meaning: "World-class winter entertainment festival", celebrationStyle: "International concerts, sports events, theatrical shows, and amusement zones." }
    ],
    travelGuide: {
      topAttractions: ["Al-Ula Hegra Nabataean Tombs", "Edge of the World in Riyadh", "Historic Al-Balad in Jeddah", "Diriyah UNESCO Site", "Red Sea Coral Reefs"],
      hiddenGems: ["Rijal Alma Heritage Village", "Wadi Al-Disah Canyon", "Farasan Islands"],
      safetyTips: ["Uber and Careem rideshare apps are standard", "E-Visa application takes minutes online"]
    },
    studyAbroad: {
      topUniversities: ["KAUST (King Abdullah University of Science & Technology)", "King Fahd University (KFUPM)", "King Saud University"],
      studentLife: "Fully funded research scholarships, state-of-the-art labs, and multicultural academic teams."
    },
    workingAbroad: {
      workCulture: "Tax-free income, major Vision 2030 megaproject investments (NEOM, Red Sea Project).",
      keyIndustries: ["Energy & Petrochemicals", "Infrastructure & NEOM Tech", "Tourism & Entertainment", "Fintech"],
      averageSalaryNote: "Average tech salary ranges SAR 20,000 - SAR 50,000 tax-free monthly ($5,300 - $13,300 USD)."
    },
    language: {
      context: "Arabic is official; English is universal in business and tech.",
      phrases: [
        { phrase: "Salam Alaykum", translation: "Peace be upon you", pronunciation: "Sah-lahm Ah-lay-koom", whenToUse: "Universal greeting" },
        { phrase: "Shukran", translation: "Thank you", pronunciation: "Shoo-kran", whenToUse: "Expressing thanks" },
        { phrase: "Ahlan wa Sahlan", translation: "Welcome", pronunciation: "Ah-lahn wah Sah-lahn", whenToUse: "Welcoming guests" }
      ]
    },
    interestingFacts: [
      "Hegra in Al-Ula was the southern capital of the ancient Nabataean Kingdom, featuring over 100 preserved monumental rock-cut tombs.",
      "Saudi Arabia's Vision 2030 includes NEOM, a $500 billion futuristic mega-region powered by 100% renewable energy."
    ]
  },

  // --- OCEANIA (2) ---
  {
    id: "australia",
    name: "Australia",
    code: "AU",
    capital: "Canberra",
    region: "Oceania",
    description: "The island continent of coastal surf beaches, Outback wilderness, Great Barrier Reef, and relaxed outdoor living.",
    tags: ["Nature", "Beaches", "Work", "Study", "Adventure"],
    searchKeywords: ["australia", "sydney", "melbourne", "great barrier reef", "uluru", "kangaroo", "surf"],
    image: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=800",
      "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=800",
      "https://images.unsplash.com/photo-1528728329032-2972f65dfb3f?q=80&w=800"
    ],
    quickFacts: {
      capital: "Canberra",
      population: "~26.6 million",
      language: "English",
      currency: "Australian Dollar (A$)",
      climate: "Temperate in South, tropical in North, arid Outback interior",
      costOfLiving: "High in Sydney and Melbourne, balanced by high wages",
      safetyRating: "9.6 / 10 (Extremely safe with high quality of life)",
      visaOverview: "Working Holiday Visa (subclass 417/462); Post-study work visas for graduates."
    },
    culture: {
      history: "65,000+ years of First Nations Aboriginal heritage, British settlement from 1788, and vibrant post-WWII multicultural immigration wave.",
      values: ["Mateship (Loyalty to friends)", "Fair Go (Equal opportunity for all)", "Relaxed attitude (No worries)", "Love for Nature"],
      lifestyle: "Beach surfing, specialty flat white coffee culture, outdoor barbecues (Barbie), and footy sports weekends.",
      socialMindset: "Down-to-earth, unpretentious, friendly, and nature-loving."
    },
    traditions: ["Aboriginal Dreamtime Storytelling", "Sunday Barbie (Barbecue)", "ANZAC Day Dawn Service"],
    etiquette: {
      greetings: "Friendly handshake with a smile. Casual 'G'day, how's it going?'.",
      communicationStyle: "Direct, informal, humorous, and straightforward.",
      diningManners: "Tipping 10% is optional in casual dining, expected for great service in fine dining.",
      workplaceBehavior: "Flat hierarchy, unpretentious demeanor, and strong work-life balance.",
      publicBehavior: "Swim between the red and yellow flags on surf beaches."
    },
    cultureRules: {
      dos: ["Always swim between the red and yellow flags on beaches", "Say 'G'day' or 'Cheers' casually", "Respect Aboriginal sacred sites like Uluru"],
      donts: ["Do not climb Uluru (sacred Aboriginal site)", "Do not swim outside designated beach flags", "Do not boast or show off excessively ('Tall poppy syndrome')"]
    },
    food: {
      traditionalDishes: [
        { name: "Australian Meat Pie", description: "Flaky pastry pie packed with minced beef, rich gravy, and tomato sauce.", image: "https://images.unsplash.com/photo-1586805608485-aaa3365b315b?q=80&w=400" },
        { name: "Lamington Cake", description: "Sponge cake squares coated in chocolate sauce and rolled in desiccated coconut.", image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?q=80&w=400" }
      ],
      eatingHabits: "World-class specialty coffee (Flat White), fresh seafood, and outdoor barbecues.",
      foodEtiquette: "Tipping is appreciated but not mandatory."
    },
    festivals: [
      { name: "Sydney New Year's Eve", origin: "Sydney", meaning: "World-famous New Year fireworks", celebrationStyle: "Spectacular fireworks over Sydney Harbour Bridge and Opera House." }
    ],
    travelGuide: {
      topAttractions: ["Sydney Opera House & Harbour Bridge", "Great Barrier Reef", "Uluru (Ayers Rock)", "Great Ocean Road", "Daintree Rainforest"],
      hiddenGems: ["Tasmania Freycinet Peninsula", "Rottnest Island Quokkas", "Kangaroo Island"],
      safetyTips: ["Apply high SPF sunscreen daily", "Always obey beach surf lifesavers"]
    },
    studyAbroad: {
      topUniversities: ["University of Melbourne", "University of Sydney", "ANU Canberra", "UNSW Sydney"],
      studentLife: "Group of Eight top universities, post-study work visa rights, and outdoor lifestyle."
    },
    workingAbroad: {
      workCulture: "High minimum wage, strong work-life balance, and active Working Holiday Visa scheme.",
      keyIndustries: ["Mining & Resources", "Technology & Software (Atlassian)", "Biotech & Healthcare", "Tourism"],
      averageSalaryNote: "Average tech salary ranges A$85,000 - A$160,000 annually ($56,000 - $106,000 USD)."
    },
    language: {
      context: "Australian English is official, famous for colorful slang.",
      phrases: [
        { phrase: "G'day", translation: "Hello / Good day", pronunciation: "Guh-day", whenToUse: "Iconic casual greeting" },
        { phrase: "No worries", translation: "You're welcome / It's okay", pronunciation: "No wuh-rees", whenToUse: "Universal relaxed response" },
        { phrase: "Cheers", translation: "Thanks / Goodbye", pronunciation: "Cheerz", whenToUse: "Expressing thanks or sign-off" }
      ]
    },
    interestingFacts: [
      "The Great Barrier Reef is the largest living structure on Earth, visible from space.",
      "Australia is home to unique native marsupials like Kangaroos, Koalas, Wombats, and the Platypus."
    ]
  },
  {
    id: "new-zealand",
    name: "New Zealand",
    code: "NZ",
    capital: "Wellington",
    region: "Oceania",
    description: "A magical island nation of glacial fjords, geothermal wonders, Maori Kia Ora warmth, and Middle-earth landscapes.",
    tags: ["Nature", "Adventure", "Safest", "Study", "Culture"],
    searchKeywords: ["new zealand", "wellington", "auckland", "hobbiton", "milford sound", "maori", "queenstown"],
    image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800",
      "https://images.unsplash.com/photo-1507699622108-4be3abc691da?q=80&w=800",
      "https://images.unsplash.com/photo-1440847899694-90043f91c7f9?q=80&w=800"
    ],
    quickFacts: {
      capital: "Wellington",
      population: "~5.2 million",
      language: "English & Te Reo Māori",
      currency: "New Zealand Dollar (NZ$)",
      climate: "Temperate maritime with dramatic alpine and coastal beauty",
      costOfLiving: "Moderate to high, high quality of natural living",
      safetyRating: "9.8 / 10 (Consistently ranked top 3 safest nations worldwide)",
      visaOverview: "Working Holiday Visa; Accredited Employer Work Visa (AEWV)."
    },
    culture: {
      history: "Polynesian Māori arrival in 13th century (Aotearoa), Treaty of Waitangi in 1840, and modern progressive island democracy.",
      values: ["Kaitiakitanga (Guardianship of the environment)", "Manaakitanga (Hospitality & kindness)", "Fairness", "Outdoor spirit"],
      lifestyle: "Bungee jumping, hiking Great Walks, rugby (All Blacks), and eco-sustainable living.",
      socialMindset: "Down-to-earth, environmentally protective, friendly, and adventurous."
    },
    traditions: ["The Haka War Dance", "Hāngī Earth-Oven Feast", "Hongi Traditional Nose-Press Greeting"],
    etiquette: {
      greetings: "Friendly handshake or 'Kia Ora' greeting. Hongi (pressing noses) in formal Māori ceremony.",
      communicationStyle: "Modest, friendly, and unpretentious.",
      diningManners: "Relaxed dining; keep hands visible on table.",
      workplaceBehavior: "Flat hierarchy, teamwork, and respect for nature.",
      publicBehavior: "Respect eco-protection biosecurity rules strictly."
    },
    cultureRules: {
      dos: ["Say 'Kia Ora' when greeting locals", "Respect Māori cultural protocols (Tikanga)", "Protect the natural pristine environment"],
      donts: ["Do not bring uncleaned hiking boots or prohibited seeds into the country (strict biosecurity)", "Do not touch sacred Māori artifacts without permission", "Do not litter in nature"]
    },
    food: {
      traditionalDishes: [
        { name: "Māori Hāngī Feast", description: "Meat and root vegetables slow-cooked underground in a steam earth-oven.", image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=400" },
        { name: "Pavlova Dessert", description: "Crispy meringue shell topped with whipped cream and fresh kiwi fruit.", image: "https://images.unsplash.com/photo-1519864600265-abb23847ef2c?q=80&w=400" }
      ],
      eatingHabits: "Fresh lamb, seafood (green-lipped mussels), and artisan wines.",
      foodEtiquette: "Tipping is optional and not customary."
    },
    festivals: [
      { name: "Waitangi Day", origin: "National", meaning: "National Day commemorating the 1840 Treaty of Waitangi", celebrationStyle: "Māori waka canoe ceremonies, cultural performances, and public speeches." }
    ],
    travelGuide: {
      topAttractions: ["Milford Sound Glacial Fjord", "Hobbiton Movie Set in Matamata", "Queenstown Adventure Capital", "Rotorua Geothermal Geysers", "Tongariro Alpine Crossing"],
      hiddenGems: ["Abel Tasman Coastal Track", "Wanaka Lavender Farm", "Waitomo Glowworm Caves"],
      safetyTips: ["Declare all outdoor gear at biosecurity border control", "Check weather before mountain hikes"]
    },
    studyAbroad: {
      topUniversities: ["University of Auckland", "University of Otago", "Victoria University of Wellington"],
      studentLife: "World-class education surrounded by breathtaking Middle-earth filming locations."
    },
    workingAbroad: {
      workCulture: "Friendly work-life balance, high environmental stewardship, and adventure opportunities.",
      keyIndustries: ["Agriculture & Dairy (Fonterra)", "Film & Visual FX (Wētā FX)", "Eco-Tourism", "Software Tech"],
      averageSalaryNote: "Average tech salary ranges NZ$75,000 - NZ$135,000 annually ($46,000 - $83,000 USD)."
    },
    language: {
      context: "English and Te Reo Māori are official languages.",
      phrases: [
        { phrase: "Kia Ora", translation: "Hello / Be well", pronunciation: "Kee-ah Or-ah", whenToUse: "Universal New Zealand greeting" },
        { phrase: "Ka Kite Anō", translation: "See you again", pronunciation: "Kah Kee-teh Ah-noh", whenToUse: "Farewell" },
        { phrase: "Sweet As!", translation: "Awesome! / All good!", pronunciation: "Sweet az", whenToUse: "Casual Kiwiana expression of approval" }
      ]
    },
    interestingFacts: [
      "New Zealand was the first self-governing country in the world to grant all women the right to vote in 1893.",
      "Milford Sound was described by Rudyard Kipling as the 'Eighth Wonder of the World'."
    ]
  },
  {
    id: "sweden",
    name: "Sweden",
    code: "SE",
    capital: "Stockholm",
    region: "Europe",
    description: "The Scandinavian haven of innovative design, pristine archipelagoes, lagom balance, and fika culture.",
    tags: ["Safest", "Technology", "Nature", "Study", "Work"],
    searchKeywords: ["sweden", "stockholm", "fika", "abba", "ikea", "scandinavia", "northern lights"],
    image: "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?q=80&w=800",
      "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800",
      "https://images.unsplash.com/photo-1508189860359-777d945909ef?q=80&w=800"
    ],
    quickFacts: {
      capital: "Stockholm",
      population: "~10.5 million",
      language: "Swedish",
      currency: "Swedish Krona (SEK)",
      climate: "Temperate maritime with snowy winters and sunny midsummer days",
      costOfLiving: "High in Stockholm, moderate in university towns",
      safetyRating: "9.8 / 10 (Extremely safe and stable)",
      visaOverview: "Schengen 90-day access; Swedish Work Permits for skilled tech talent."
    },
    culture: {
      history: "From Viking maritime age to a pioneer of social democracy, environmental leadership, global design (IKEA), and music innovation.",
      values: ["Lagom (Not too little, not too much)", "Fika (Coffee & social breaks)", "Jantelagen (Modesty)", "Gender equality & sustainability"],
      lifestyle: "Fika coffee breaks with cinnamon buns, archipelago sailing, Midsummer Maypole dancing, and northern lights trips.",
      socialMindset: "Reserved politeness, environmental stewardship, flat hierarchy, and work-life balance."
    },
    traditions: ["Fika Coffee Tradition", "Midsummer (Midsommar) Maypole Celebrations", "Saint Lucia Candlelight Procession"],
    etiquette: {
      greetings: "Firm handshake with direct eye contact. Casual 'Hej!'.",
      communicationStyle: "Direct, polite, modest, and practical.",
      diningManners: "Keep hands visible on table. Say 'Skål!' when making a toast.",
      workplaceBehavior: "Flat organization, consensus-driven meetings, and strong work-life balance.",
      publicBehavior: "Respect personal space and queue lines strictly."
    },
    cultureRules: {
      dos: ["Be punctual for all meetings and social gatherings", "Embrace the daily 'Fika' coffee culture", "Remove shoes when entering Swedish homes"],
      donts: ["Do not skip queue lines", "Do not brag or show off wealth excessively", "Do not forget to recycle strictly"]
    },
    food: {
      traditionalDishes: [
        { name: "Swedish Meatballs (Köttbullar)", description: "Savory minced meat balls served with creamy gravy, boiled potatoes, and lingonberry jam.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400" },
        { name: "Kanelbulle (Cinnamon Bun)", description: "Soft cardamom-infused yeast pastry twisted with cinnamon and pearl sugar.", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=400" }
      ],
      eatingHabits: "Quality organic foods, fresh seafood (salmon/herring), and daily fika.",
      foodEtiquette: "Toast with 'Skål!' making eye contact."
    },
    festivals: [
      { name: "Midsommar", origin: "Pan-Sweden", meaning: "Midsummer Solstice celebration", celebrationStyle: "Dancing around flower-adorned maypoles, flower crowns, pickled herring, and snaps songs." }
    ],
    travelGuide: {
      topAttractions: ["Stockholm Gamla Stan (Old Town)", "Vasa Museum", "Abisko Northern Lights Station", "Icehotel in Jukkasjärvi", "Drottningholm Palace"],
      hiddenGems: ["Gotland Island Medieval Visby", "Kosterhavet Marine National Park", "Archipelago Kayaking"],
      safetyTips: ["Sweden is mostly cashless; cards and mobile payments accepted everywhere", "Dress in thermal layers during winter"]
    },
    studyAbroad: {
      topUniversities: ["KTH Royal Institute of Technology", "Lund University", "Uppsala University", "Karolinska Institute"],
      studentLife: "Innovation labs, tuition waivers for EU/EEA, and English-taught master programs."
    },
    workingAbroad: {
      workCulture: "Flat team hierarchy, generous parental leave system, and tech startup hubs.",
      keyIndustries: ["Tech & Music Fintech (Spotify, Klarna)", "Automotive (Volvo)", "Industrial Machinery", "Clean Energy"],
      averageSalaryNote: "Average tech salary ranges 450,000 - 850,000 SEK annually ($43,000 - $82,000 USD)."
    },
    language: {
      context: "Swedish is official; over 90% of Swedes speak fluent English.",
      phrases: [
        { phrase: "Hej", translation: "Hello", pronunciation: "Hay", whenToUse: "Universal greeting" },
        { phrase: "Tack så mycket", translation: "Thank you very much", pronunciation: "Tahk soh mee-keh", whenToUse: "Expressing thanks" },
        { phrase: "Skål!", translation: "Cheers!", pronunciation: "Skoh-l", whenToUse: "Drink toast" }
      ]
    },
    interestingFacts: [
      "Sweden recycles over 99% of its household waste, importing garbage from other countries to power energy plants.",
      "Spotify, Skype, Minecraft, and IKEA were all founded in Sweden."
    ]
  },
  {
    id: "denmark",
    name: "Denmark",
    code: "DK",
    capital: "Copenhagen",
    region: "Europe",
    description: "The Scandinavian realm of colorful harbor towns, bicycle lifestyle, royal palaces, and cozy hygge culture.",
    tags: ["Safest", "Technology", "Culture", "Study", "Work"],
    searchKeywords: ["denmark", "copenhagen", "hygge", "little mermaid", "nyhavn", "bicycles", "tivoli"],
    image: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?q=80&w=800",
      "https://images.unsplash.com/photo-1544085311-11a028465b03?q=80&w=800",
      "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?q=80&w=800"
    ],
    quickFacts: {
      capital: "Copenhagen",
      population: "~5.9 million",
      language: "Danish",
      currency: "Danish Krone (DKK)",
      climate: "Temperate maritime climate with mild summers and cool winters",
      costOfLiving: "High in Copenhagen, moderate in Odense and Aarhus",
      safetyRating: "9.9 / 10 (Consistently ranked among happiest & safest countries)",
      visaOverview: "Schengen 90-day access; Danish Positive List & Fast-track work scheme."
    },
    culture: {
      history: "From Viking maritime seafaring origins to one of the world's oldest continuous monarchies, renowned for modern design, welfare state stability, and sustainability.",
      values: ["Hygge (Cozy warmth & contentment)", "Equality & Trust (Janteloven)", "Work-life balance", "Environmental sustainability"],
      lifestyle: "Daily bicycle commuting, harbor swimming, organic dining, and cozy candlelit cafe breaks.",
      socialMindset: "High mutual trust, egalitarian modesty, quiet public order, and strong civic responsibility."
    },
    traditions: ["Hygge Gatherings", "Fastelavn Spring Carnival", "St. Lucia Processions"],
    etiquette: {
      greetings: "Firm handshake with direct eye contact. Casual 'Hej!'.",
      communicationStyle: "Direct, polite, modest, and pragmatic.",
      diningManners: "Keep hands visible on table. Say 'Velbekomme' after eating.",
      workplaceBehavior: "Flat organization, consensus decision-making, and strict 37-hour work week.",
      publicBehavior: "Never walk in designated cycle tracks."
    },
    cultureRules: {
      dos: ["Use designated bike lanes when cycling", "Embrace the 'Hygge' cozy lifestyle", "Be punctual for social and business meetings"],
      donts: ["Do not walk in dedicated bicycle paths", "Do not show off or brag excessively", "Do not leave trash in public parks"]
    },
    food: {
      traditionalDishes: [
        { name: "Smørrebrød", description: "Open-faced dark rye bread topped with pickled herring, roast beef, or smoked salmon.", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=400" },
        { name: "Danish Pastry (Wienerbrød)", description: "Flaky layered puff pastry filled with custard, almond paste, or jam.", image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=400" }
      ],
      eatingHabits: "Organic, seasonal Nordic ingredients and smørrebrød lunches.",
      foodEtiquette: "Toast with 'Skål!' making eye contact."
    },
    festivals: [
      { name: "Roskilde Festival", origin: "Roskilde", meaning: "Europe's premier music and arts festival", celebrationStyle: "Week-long non-profit music festival with global artists and camping." }
    ],
    travelGuide: {
      topAttractions: ["Nyhavn Harbor Waterfront", "Tivoli Gardens", "The Little Mermaid Statue", "Kronborg Castle (Elsinore)", "Rosenborg Castle"],
      hiddenGems: ["Møns Klint Chalk Cliffs", "Bornholm Island", "Skagen Meeting of Two Seas"],
      safetyTips: ["Copenhagen is one of the world's most bike-friendly cities", "Cards accepted universally"]
    },
    studyAbroad: {
      topUniversities: ["University of Copenhagen", "Technical University of Denmark (DTU)", "Aarhus University", "Copenhagen Business School (CBS)"],
      studentLife: "High quality education, English-taught masters, and vibrant student bicycle culture."
    },
    workingAbroad: {
      workCulture: "Strict 37-hour work week, high trust workplace, flat hierarchy, and 5 weeks annual leave.",
      keyIndustries: ["Renewable Energy (Vestas, Ørsted)", "Pharmaceuticals (Novo Nordisk)", "Container Shipping (Maersk)", "Design & Tech"],
      averageSalaryNote: "Average tech salary ranges DKK 450,000 - DKK 800,000 annually ($65,000 - $115,000 USD)."
    },
    language: {
      context: "Danish is official; over 86% of Danes speak fluent English.",
      phrases: [
        { phrase: "Hej", translation: "Hello", pronunciation: "Hay", whenToUse: "Universal greeting" },
        { phrase: "Tak", translation: "Thank you", pronunciation: "Tahk", whenToUse: "Expressing thanks" },
        { phrase: "Skål!", translation: "Cheers!", pronunciation: "Skoh-l", whenToUse: "Drink toast" }
      ]
    },
    interestingFacts: [
      "Copenhagen has more bicycles than cars, and over 62% of residents commute by bike daily.",
      "Lego was invented in Denmark in 1932 (the name comes from 'Leg Godt' meaning 'Play Well')."
    ]
  },
  {
    id: "turkey",
    name: "Turkey",
    code: "TR",
    capital: "Ankara",
    region: "Europe",
    description: "The historic bridge between East and West, famed for Ottoman palaces, hot air balloons over Cappadocia, and rich tea culture.",
    tags: ["History", "Culture", "Food", "Tourism", "Adventure"],
    searchKeywords: ["turkey", "istanbul", "ankara", "cappadocia", "hagia sophia", "kebab", "baklava", "bazaar"],
    image: "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=800",
    heroImages: [
      "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?q=80&w=800",
      "https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?q=80&w=800",
      "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?q=80&w=800"
    ],
    quickFacts: {
      capital: "Ankara",
      population: "~85.3 million",
      language: "Turkish",
      currency: "Turkish Lira (₺)",
      climate: "Mediterranean along coast, continental dry in Anatolian interior",
      costOfLiving: "Very affordable for international travelers and expats",
      safetyRating: "8.8 / 10 (Safe travel environment; standard tourist vigilance in bazaars)",
      visaOverview: "Easy E-Visa online for 90+ nationalities."
    },
    culture: {
      history: "Crossroads of ancient empires: Hittite, Byzantine (Constantinople), and Ottoman Empire, leading to modern secular republic founded by Mustafa Kemal Atatürk in 1923.",
      values: ["Misafirperverlik (Hospitality)", "Family closeness", "Respect for history & Atatürk", "Community warmth"],
      lifestyle: "Turkish tea (Çay) in tulip glasses, Grand Bazaar shopping, hamam baths, and seaside promenades.",
      socialMindset: "Deeply hospitable, expressive, proud of history, and warm towards guests."
    },
    traditions: ["Turkish Tea & Coffee Serving", "Grand Bazaar Bargaining", "Turkish Hamam Baths", "Whirling Dervishes Ceremonies"],
    etiquette: {
      greetings: "Firm handshake; friends kiss both cheeks. Elders' right hand kissed and touched to forehead.",
      communicationStyle: "Warm, animated, hospitable, and conversational.",
      diningManners: "Host pays for meal in restaurants. Say 'Afiyet olsun' before dining.",
      workplaceBehavior: "Personal rapport and mutual respect precede contracts.",
      publicBehavior: "Remove shoes when entering homes and mosques. Dress modestly at religious sites."
    },
    cultureRules: {
      dos: ["Accept offered Turkish tea (Çay) graciously", "Remove shoes before entering homes and mosques", "Say 'Afiyet Olsun' before eating"],
      donts: ["Do not decline tea offered by hosts", "Do not point soles of feet at people", "Do not speak disrespectfully about Atatürk or national symbols"]
    },
    food: {
      traditionalDishes: [
        { name: "Turkish Doner Kebab", description: "Thinly sliced marinated meat roasted on a vertical spit, served with rice, vegetables, and flatbread.", image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?q=80&w=400" },
        { name: "Pistachio Baklava", description: "Layers of flaky phyllo pastry filled with chopped pistachios and sweetened with fragrant syrup.", image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=400" }
      ],
      eatingHabits: "Meze appetizers, grilled kebabs, fresh breads, and Turkish delight.",
      foodEtiquette: "Tipping 10% is customary in sit-down restaurants."
    },
    festivals: [
      { name: "Istanbul International Arts & Culture Festival", origin: "Istanbul", meaning: "Celebrating film, music, and Ottoman heritage", celebrationStyle: "Concerts, film screenings, and art exhibitions across historic venues." }
    ],
    travelGuide: {
      topAttractions: ["Hagia Sophia & Blue Mosque in Istanbul", "Cappadocia Hot Air Balloons", "Pamukkale Thermal Terraces", "Ephesus Ancient Ruins", "Grand Bazaar Istanbul"],
      hiddenGems: ["Sumela Monastery in Trabzon", "Kaş Turquoise Coast", "Mount Nemrut Statues"],
      safetyTips: ["Use official yellow taxis or Istanbulkart transport card", "Bargain politely in markets"]
    },
    studyAbroad: {
      topUniversities: ["Boğaziçi University", "Middle East Technical University (METU)", "Bilkent University", "Istanbul Technical University"],
      studentLife: "Rich cultural fusion, affordable living costs, and vibrant student cities."
    },
    workingAbroad: {
      workCulture: "Hospitality focus, expanding tech & e-commerce sector, and Eurasian trade hub.",
      keyIndustries: ["Textiles & Apparel", "Automotive & Appliances", "Tourism & Construction", "E-Commerce"],
      averageSalaryNote: "Average expat salary ranges $1,200 - $3,500 USD monthly."
    },
    language: {
      context: "Turkish is official; written using Latin alphabet introduced in 1928.",
      phrases: [
        { phrase: "Merhaba", translation: "Hello", pronunciation: "Mehr-ha-ba", whenToUse: "Standard greeting" },
        { phrase: "Teşekkür Ederim", translation: "Thank you", pronunciation: "Teh-sheh-koor Eh-deh-reem", whenToUse: "Expressing thanks" },
        { phrase: "Afiyet Olsun", translation: "Bon Appetit / Enjoy your meal", pronunciation: "Ah-fee-yet Ol-soon", whenToUse: "Before dining" }
      ]
    },
    interestingFacts: [
      "Istanbul is the only metropolis in the world located on two continents simultaneously (Europe and Asia).",
      "Grand Bazaar in Istanbul is one of the oldest covered markets in the world, with over 4,000 shops."
    ]
  }
];
