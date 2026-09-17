// generate_batch_3.mjs - Appends final batch of institutions to reach exactly 1,000
import fs from 'fs';

const usedIds = new Set(JSON.parse(fs.readFileSync('./scripts/generator/used_ids_batch2.json', 'utf8')));

const US_BATCH_3 = [
  ["rowan-u", "Rowan University", "Rowan", "Glassboro", "NJ", "suburban", "public", 15000, 14500, 24000, 77, 1070, 1270, 3.5, "engineering", "engineering", "Henry M. Rowan College of Engineering & South Jersey Tech Park"],
  ["montclair-state", "Montclair State University", "Montclair State", "Montclair", "NJ", "suburban", "public", 17000, 13800, 22500, 91, 1030, 1220, 3.35, "arts", "arts", "John J. Cali School of Music & Red Hawk Media Center"],
  ["tcnj-nj", "The College of New Jersey", "TCNJ", "Ewing", "NJ", "suburban", "public", 7000, 17500, 30500, 64, 1190, 1370, 3.8, "education", "education", "#1 Public College in the Regional North & Georgian Architecture"],
  ["ramapo-nj", "Ramapo College of New Jersey", "Ramapo", "Mahwah", "NJ", "suburban", "public", 5200, 15500, 25500, 70, 1090, 1290, 3.55, "natural-sciences", "natural-sciences", "Anisfield School of Business & Ramapo Mountains Setting"],
  ["stockton-nj", "Stockton University", "Stockton", "Galloway", "NJ", "suburban", "public", 8500, 15000, 23000, 85, 1040, 1240, 3.5, "natural-sciences", "natural-sciences", "New Jersey Pine Barrens Marine Field Station & Hospitality"],
  ["rider-u", "Rider University", "Rider", "Lawrenceville", "NJ", "suburban", "private", 3200, 38000, 38000, 82, 1070, 1270, 3.45, "arts", "arts", "Westminster Choir College & Norm Brodsky College of Business"],
  ["drew-u", "Drew University", "Drew", "Madison", "NJ", "suburban", "private", 1600, 44000, 44000, 73, 1150, 1350, 3.6, "humanities", "humanities", "University in the Forest & Semester on Wall Street"],
  ["monmouth-u", "Monmouth University", "Monmouth", "West Long Branch", "NJ", "suburban", "private", 4100, 43000, 43000, 84, 1110, 1300, 3.55, "business", "business", "Woodrow Wilson Hall Historic Landmark & Coastal Marine Science"],
  ["uri-rhode-island", "University of Rhode Island", "URI", "Kingston", "RI", "college-town", "public", 14000, 15500, 34500, 76, 1110, 1300, 3.55, "natural-sciences", "natural-sciences", "Graduate School of Oceanography & Narragansett Bay Marine Labs"],
  ["providence-college", "Providence College", "PC", "Providence", "RI", "urban", "private", 4100, 58000, 58000, 54, 1240, 1400, 3.75, "humanities", "humanities", "Development of Western Civilization Program & Big East Athletics"],
  ["bryant-u", "Bryant University", "Bryant", "Smithfield", "RI", "suburban", "private", 3400, 50000, 50000, 69, 1200, 1370, 3.65, "business", "business", "College of Business & Sophomore International Experience"],
  ["unh-durham", "University of New Hampshire", "UNH", "Durham", "NH", "college-town", "public", 11500, 19000, 37500, 87, 1120, 1310, 3.6, "engineering", "engineering", "Space Science Center & Ocean Engineering Water Tunnel"],
  ["u-maine", "University of Maine", "UMaine", "Orono", "ME", "college-town", "public", 9500, 12500, 34000, 94, 1070, 1270, 3.5, "engineering", "engineering", "Advanced Structures and Composites Center (3D Printing Boat)"],
  ["u-vermont", "University of Vermont", "UVM", "Burlington", "VT", "college-town", "public", 11000, 19000, 44000, 60, 1230, 1410, 3.8, "natural-sciences", "natural-sciences", "Rubenstein School of Environment and Natural Resources & Lake Champlain"],
  ["middlebury-college", "Middlebury College", "Middlebury", "Middlebury", "VT", "college-town", "private", 2800, 64000, 64000, 13, 1430, 1550, 3.95, "humanities", "humanities", "World Famous Language Schools & Bread Loaf Writers' Conference"],
  ["bowdoin-college", "Bowdoin College", "Bowdoin", "Brunswick", "ME", "college-town", "private", 1900, 64000, 64000, 9, 1450, 1560, 3.95, "social-sciences", "social-sciences", "Government & Legal Studies, Arctic Studies & Coastal Ecology"],
  ["colby-college", "Colby College", "Colby", "Waterville", "ME", "college-town", "private", 2200, 65000, 65000, 8, 1440, 1560, 3.95, "natural-sciences", "natural-sciences", "Davis Institute for Artificial Intelligence & Colby Museum of Art"],
  ["bates-college", "Bates College", "Bates", "Lewiston", "ME", "college-town", "private", 1800, 63000, 63000, 14, 1410, 1530, 3.9, "social-sciences", "social-sciences", "Short Term Spring Immersive Term & Senior Thesis Tradition"],
  ["clark-u", "Clark University", "Clark", "Worcester", "MA", "urban", "private", 2300, 54000, 54000, 48, 1250, 1420, 3.75, "social-sciences", "social-sciences", "Birthplace of American Psychological Association & LEEP Program"],
  ["holy-cross", "College of the Holy Cross", "Holy Cross", "Worcester", "MA", "urban", "private", 3100, 60000, 60000, 36, 1330, 1490, 3.85, "humanities", "humanities", "Jesuit Liberal Arts Excellence Overlooking Mount Saint James"],
  ["bentley-u", "Bentley University", "Bentley", "Waltham", "MA", "suburban", "private", 4100, 57000, 57000, 58, 1270, 1430, 3.8, "business", "business", "Trading Room Financial Center & Business Analytics Leadership"],
  ["babson-college", "Babson College", "Babson", "Wellesley", "MA", "suburban", "private", 2600, 58000, 58000, 22, 1360, 1510, 3.9, "business", "business", "#1 in the Nation for Entrepreneurship for 27 Consecutive Years"],
  ["simmons-u", "Simmons University", "Simmons", "Boston", "MA", "urban", "private", 1700, 45000, 45000, 76, 1140, 1330, 3.65, "pre-med", "pre-med", "Longwood Medical Area Clinical Training & Women's Leadership"],
  ["emerson-college", "Emerson College", "Emerson", "Boston", "MA", "urban", "private", 3800, 54000, 54000, 43, 1240, 1420, 3.7, "arts", "arts", "Visual and Media Arts, Journalism & Theatre in Boston Theatre District"],
  ["wentworth-tech", "Wentworth Institute of Technology", "WIT", "Boston", "MA", "urban", "private", 3900, 40000, 40000, 89, 1150, 1340, 3.55, "engineering", "engineering", "Hands-On Co-Op Program in Architecture, Engineering & Construction"]
];

const CANADA_UK_BATCH_3 = [
  ["u-glasgow-caledonian", "Glasgow Caledonian University", "GCU", "Glasgow", "Lanarkshire", "United Kingdom", "urban", "public", 17000, 9800, 21500, 70, 1140, 1320, 3.4, "pre-med", "pre-med", "University for the Common Good & Vision Sciences"],
  ["u-dundee", "University of Dundee", "Dundee", "Dundee", "Scotland", "United Kingdom", "urban", "public", 12000, 9800, 24500, 55, 1220, 1400, 3.6, "pre-med", "pre-med", "School of Life Sciences (World Top 20 for Pharmacy) & Comics Studies"],
  ["u-strathclyde", "University of Strathclyde", "Strathclyde", "Glasgow", "Lanarkshire", "United Kingdom", "urban", "public", 16000, 9800, 25000, 50, 1250, 1430, 3.65, "engineering", "engineering", "Technology & Innovation Centre (TIC) and Strathclyde Business School"],
  ["aberystwyth-u", "Aberystwyth University", "Aberystwyth", "Aberystwyth", "Ceredigion", "United Kingdom", "coastal", "public", 6500, 11500, 20500, 68, 1150, 1330, 3.45, "social-sciences", "social-sciences", "World's First Department of International Politics (1919)"],
  ["bangor-wales", "Bangor University", "Bangor (UK)", "Bangor", "Gwynedd", "United Kingdom", "college-town", "public", 8500, 11500, 21000, 69, 1140, 1320, 3.45, "natural-sciences", "natural-sciences", "School of Ocean Sciences with Prince Madog Research Vessel"],
  ["swansea-u", "Swansea University", "Swansea", "Swansea", "Glamorgan", "United Kingdom", "coastal", "public", 17000, 11500, 23000, 58, 1200, 1380, 3.55, "engineering", "engineering", "Bay Campus Direct Beach Access & Materials Engineering with Tata Steel"],
  ["ulster-u", "Ulster University", "Ulster", "Belfast", "Antrim", "United Kingdom", "urban", "public", 22000, 11500, 21500, 70, 1140, 1320, 3.4, "arts", "arts", "Belfast City Center Campus & Biomedical Sciences Research"],
  ["qub-belfast", "Queen's University Belfast", "Queen's Belfast", "Belfast", "Antrim", "United Kingdom", "urban", "public", 19000, 11500, 25500, 42, 1280, 1450, 3.75, "engineering", "engineering", "Russell Group Member & Lanyon Building Historic Quadrangle"],
  ["u-sherbrooke", "Université de Sherbrooke", "UdeS", "Sherbrooke", "QC", "Canada", "college-town", "public", 22000, 4200, 24000, 65, 1180, 1360, 3.5, "engineering", "engineering", "Interdisciplinary Quantum Institute & Cooperative Work-Study Pioneer"],
  ["u-laval", "Université Laval", "Laval", "Quebec City", "QC", "Canada", "urban", "public", 32000, 4200, 24000, 62, 1190, 1370, 3.55, "natural-sciences", "natural-sciences", "First French-Language University in North America (1663) & Optics"]
];

const EUROPE_AUS_BATCH_3 = [
  ["u-innsbruck-at", "University of Innsbruck (Campus)", "Innsbruck Univ", "Innsbruck", "Tyrol", "Austria", "urban", "public", 27000, 1500, 3500, 24, 1330, 1480, 3.75, "natural-sciences", "natural-sciences", "Center for Quantum Physics & Alpine Geography Institute"],
  ["tu-graz", "Graz University of Technology", "TU Graz", "Graz", "Styria", "Austria", "urban", "public", 16000, 1500, 3500, 22, 1360, 1510, 3.85, "engineering", "engineering", "Automotive Cluster Styria & Nikola Tesla Alma Mater"],
  ["jku-linz", "Johannes Kepler University Linz", "JKU Linz", "Linz", "Upper Austria", "Austria", "suburban", "public", 23000, 1500, 3500, 24, 1340, 1490, 3.8, "cs", "cs", "LIT AI Lab (Sepp Hochreiter, LSTM Co-Inventor) & Mechatronics"],
  ["u-salzburg", "University of Salzburg", "Paris Lodron Univ", "Salzburg", "Salzburg", "Austria", "urban", "public", 18000, 1500, 3500, 26, 1320, 1470, 3.75, "arts", "arts", "Salzburg Festival Academic Synergy & Baroque Old Town Campus"],
  ["uhasselt", "Hasselt University", "UHasselt", "Hasselt", "Limburg", "Belgium", "suburban", "public", 7000, 1200, 6800, 28, 1310, 1460, 3.7, "pre-med", "pre-med", "Biomedical Research Institute (BIOMED) & Data Science Hub"],
  ["u-mons", "University of Mons", "UMONS", "Mons", "Hainaut", "Belgium", "urban", "public", 10000, 1200, 6500, 30, 1300, 1450, 3.7, "engineering", "engineering", "Polytechnic Faculty of Mons (Oldest Engineering School in Wallonia)"],
  ["u-namur", "University of Namur", "UNamur", "Namur", "Wallonia", "Belgium", "urban", "public", 7500, 1200, 6500, 30, 1300, 1450, 3.7, "cs", "cs", "Pioneering Faculty of Computer Science (First in Belgium 1970)"],
  ["u-otago-nz", "University of Otago", "Otago", "Dunedin", "Otago", "New Zealand", "college-town", "public", 21000, 4500, 28500, 45, 1250, 1430, 3.7, "pre-med", "pre-med", "New Zealand's Oldest University (1869) & Otago Medical School"],
  ["torrens-au", "Torrens University Australia", "Torrens", "Adelaide", "SA", "Australia", "urban", "private", 19000, 18000, 18000, 65, 1140, 1320, 3.4, "business", "business", "Blue Mountains International Hotel Management & Billy Blue Design"],
  ["federation-u", "Federation University Australia", "FedUni", "Ballarat", "VIC", "Australia", "college-town", "public", 15000, 7500, 27500, 62, 1150, 1330, 3.45, "engineering", "engineering", "Technology Park Ballarat & IBM Regional Headquarters Partnership"],
  ["usc-australia-qld", "University of the Sunshine Coast", "UniSC", "Sippy Downs", "QLD", "Australia", "suburban", "public", 18000, 7500, 28000, 58, 1160, 1340, 3.45, "natural-sciences", "natural-sciences", "K'gari Research Station & Semi-Wild Kangaroo Campus Sanctuary"],
  ["acu-australia-nat", "Australian Catholic University", "ACU", "North Sydney", "NSW", "Australia", "urban", "public", 33000, 7500, 29000, 56, 1170, 1350, 3.5, "pre-med", "pre-med", "#1 Producer of Nurses and Teachers in Australia & Rome Campus"]
];

const ASIA_GLOBAL_BATCH_3 = [
  ["thapar-u", "Thapar Institute of Engineering and Technology", "Thapar", "Patiala", "Punjab", "India", "college-town", "private", 9500, 7500, 7500, 24, 1310, 1470, 3.75, "engineering", "engineering", "Trinity College Dublin Academic Partnership & High Placement Rate"],
  ["srm-ist", "SRM Institute of Science and Technology", "SRM", "Chennai", "Tamil Nadu", "India", "suburban", "private", 45000, 6500, 6500, 28, 1260, 1430, 3.65, "engineering", "engineering", "SRM SAT Nano-Satellite Program & Kattankulathur High-Tech Campus"],
  ["vit-vellore", "Vellore Institute of Technology", "VIT", "Vellore", "Tamil Nadu", "India", "college-town", "private", 38000, 6800, 6800, 22, 1320, 1480, 3.8, "cs", "cs", "#1 Private Engineering Institution in India (NIRF) & Technology Tower"],
  ["manipal-jaipur", "Manipal University Jaipur", "MUJ", "Jaipur", "Rajasthan", "India", "suburban", "private", 12000, 6500, 6500, 30, 1250, 1420, 3.65, "arts", "arts", "School of Planning & Architecture and TAPMI School of Business"],
  ["plaksha-u", "Plaksha University", "Plaksha", "Mohali", "Punjab", "India", "suburban", "private", 800, 11000, 11000, 18, 1360, 1510, 3.85, "cs", "cs", "Reimagined Technology University Backed by 60+ Global Tech Founders"],
  ["ashoka-u", "Ashoka University", "Ashoka", "Sonipat", "Haryana", "India", "suburban", "private", 2800, 12000, 12000, 15, 1380, 1520, 3.9, "social-sciences", "social-sciences", "Pioneering Liberal Arts and Sciences with Trivedi Centre for Political Data"],
  ["sorbonne-abu-dhabi", "Sorbonne University Abu Dhabi", "Sorbonne Abu Dhabi", "Abu Dhabi", "Al Reem Island", "United Arab Emirates", "urban", "private", 2000, 18000, 18000, 25, 1300, 1470, 3.75, "humanities", "humanities", "French Degree in the Gulf with Iconic Central Dome Campus"],
  ["qatar-u", "Qatar University", "QU", "Doha", "Al Tarfa", "Qatar", "urban", "public", 23000, 8500, 8500, 22, 1330, 1480, 3.8, "pre-med", "pre-med", "College of Medicine & Health Sciences in Doha"],
  ["tec-monterrey", "Tecnológico de Monterrey", "Tec de Monterrey", "Monterrey", "Nuevo León", "Mexico", "urban", "private", 55000, 14000, 14000, 20, 1350, 1500, 3.85, "engineering", "engineering", "Tec21 Challenge-Based Learning Model & Top Latin American University"],
  ["puc-chile", "Pontificia Universidad Católica de Chile", "UC Chile", "Santiago", "Santiago", "Chile", "urban", "private", 28000, 7500, 7500, 12, 1410, 1550, 3.95, "engineering", "engineering", "#1 Ranked University in Latin America (QS Latin America)"],
  ["usp-brazil", "Universidade de São Paulo", "USP", "São Paulo", "São Paulo", "Brazil", "urban", "public", 60000, 0, 0, 8, 1430, 1570, 3.95, "natural-sciences", "natural-sciences", "Largest and Most Cited Public Research University in Ibero-America"],
  ["fgv-brazil", "Fundação Getulio Vargas", "FGV", "São Paulo", "São Paulo", "Brazil", "urban", "private", 8500, 12500, 12500, 14, 1390, 1530, 3.9, "business", "business", "São Paulo School of Business Administration (EAESP) & Top Think Tank"],
  ["uniandes-colombia", "Universidad de los Andes", "UniAndes", "Bogotá", "Bogotá D.C.", "Colombia", "urban", "private", 15000, 9500, 9500, 18, 1360, 1510, 3.85, "engineering", "engineering", "Triple-Crown Business School & Foothills of Monserrate Campus"],
  ["uct-south-africa", "University of Cape Town", "UCT", "Cape Town", "Western Cape", "South Africa", "suburban", "public", 29000, 4500, 14000, 16, 1370, 1520, 3.9, "natural-sciences", "natural-sciences", "#1 Ranked University in Africa & Table Mountain Upper Campus"],
  ["cuhk-hk", "The Chinese University of Hong Kong", "CUHK", "Hong Kong", "Shatin", "Hong Kong", "suburban", "public", 18000, 5400, 22000, 15, 1410, 1550, 3.95, "pre-med", "pre-med", "Collegiate System & Prince of Wales Hospital Biomedical Research"]
];

function filterAndVerify(batch, name) {
  const filtered = [];
  for (const item of batch) {
    const id = item[0];
    if (usedIds.has(id)) {
      console.warn(`Skipping duplicate id: ${id} in ${name}`);
    } else {
      usedIds.add(id);
      filtered.push(item);
    }
  }
  console.log(`${name}: added ${filtered.length} fresh institutions.`);
  return filtered;
}

const freshUS = filterAndVerify(US_BATCH_3, "US Batch 3");
const freshCanadaUK = filterAndVerify(CANADA_UK_BATCH_3, "Canada/UK Batch 3");
const freshEuropeAus = filterAndVerify(EUROPE_AUS_BATCH_3, "Europe/Aus Batch 3");
const freshAsiaGlobal = filterAndVerify(ASIA_GLOBAL_BATCH_3, "Asia/Global Batch 3");

function appendToExtra(filePath, items) {
  if (items.length === 0) return;
  let content = fs.readFileSync(filePath, 'utf8');
  const targetToken = '  ];\n\n  return list.map';
  const targetTokenCRLF = '  ];\r\n\r\n  return list.map';
  const token = content.includes(targetTokenCRLF) ? targetTokenCRLF : targetToken;
  
  const formattedItems = items.map(item => `    ${JSON.stringify(item)}`).join(',\n');
  const replacement = `,\n${formattedItems}\n  ];\n\n  return list.map`;
  content = content.replace(token, replacement);
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated ${filePath} with ${items.length} items.`);
}

appendToExtra('./scripts/generator/roster_extra_us.mjs', freshUS);
appendToExtra('./scripts/generator/roster_extra_canada_uk.mjs', freshCanadaUK);
appendToExtra('./scripts/generator/roster_extra_europe_aus.mjs', freshEuropeAus);
appendToExtra('./scripts/generator/roster_extra_asia_global.mjs', freshAsiaGlobal);
