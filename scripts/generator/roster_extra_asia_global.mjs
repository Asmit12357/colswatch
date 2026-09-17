// roster_extra_asia_global.mjs - Expands Asian, Middle East, Latin American, and African universities to reach 100 total
import { createCollege } from './helper.mjs';

export function GENERATE_EXTRA_ASIA_GLOBAL() {
  const list = [
    // Singapore & Hong Kong
    ["sutd-singapore", "Singapore University of Technology and Design", "SUTD", "Singapore", "East Region", "Singapore", "suburban", "public", 2200, 9500, 25000, 26, 1370, 1520, 3.85, "engineering", "engineering", "MIT Established Design-Centric Curriculum"],
    ["sit-singapore", "Singapore Institute of Technology", "SIT", "Singapore", "Punggol", "Singapore", "urban", "public", 9000, 8000, 22000, 34, 1260, 1430, 3.7, "engineering", "engineering", "University of Applied Learning & Co-Op"],
    ["hkbu", "Hong Kong Baptist University", "HKBU", "Hong Kong", "Kowloon", "Hong Kong", "urban", "public", 8000, 5400, 20500, 32, 1270, 1430, 3.7, "arts", "arts", "Academy of Film (Only Film School in HK)"],
    ["lingnan-hk", "Lingnan University", "Lingnan", "Hong Kong", "Tuen Mun", "Hong Kong", "suburban", "public", 3500, 5400, 20000, 35, 1260, 1420, 3.65, "humanities", "humanities", "Hong Kong's Only Public Liberal Arts University"],

    // Japan & Korea
    ["nagoya-u", "Nagoya University", "Meidai", "Nagoya", "Chubu", "Japan", "urban", "public", 10000, 4200, 4200, 22, 1370, 1510, 3.85, "natural-sciences", "natural-sciences", "Produced 6 Nobel Laureates in Physics & Chemistry"],
    ["kyushu-u", "Kyushu University", "Kyudai", "Fukuoka", "Kyushu", "Japan", "suburban", "public", 11500, 4200, 4200, 24, 1350, 1490, 3.8, "engineering", "engineering", "Hydrogen Energy & Ito Sustainable Campus"],
    ["hokkaido-u", "Hokkaido University", "Hokudai", "Sapporo", "Hokkaido", "Japan", "urban", "public", 11000, 4200, 4200, 24, 1360, 1500, 3.8, "natural-sciences", "natural-sciences", "Environmental Science, Agriculture & Vet Med"],
    ["sophia-u", "Sophia University", "Sophia", "Tokyo", "Kanto", "Japan", "urban", "private", 12500, 8500, 12500, 24, 1300, 1460, 3.75, "social-sciences", "social-sciences", "Faculty of Liberal Arts (FLA) All-English Degree"],
    ["icu-tokyo", "International Christian University", "ICU", "Mitaka", "Tokyo", "Japan", "suburban", "private", 3000, 9500, 13500, 25, 1310, 1470, 3.8, "humanities", "humanities", "Japan's Leading Bilingual Liberal Arts College"],
    ["apu-japan", "Ritsumeikan Asia Pacific University", "APU", "Beppu", "Oita", "Japan", "suburban", "private", 5800, 9000, 12000, 32, 1240, 1410, 3.65, "business", "business", "50% International Students from 100+ Countries"],
    ["doshisha-u", "Doshisha University", "Doshisha", "Kyoto", "Kansai", "Japan", "urban", "private", 27000, 8500, 12500, 26, 1290, 1450, 3.7, "humanities", "humanities", "Institute for the Liberal Arts (ILA English Track)"],
    ["tsukuba-u", "University of Tsukuba", "Tsukuba", "Tsukuba", "Ibaraki", "Japan", "college-town", "public", 10000, 4200, 4200, 25, 1330, 1480, 3.75, "natural-sciences", "natural-sciences", "Tsukuba Science City & 3 Nobel Laureates"],
    ["hanyang-u", "Hanyang University", "Hanyang", "Seoul", "Seongdong", "South Korea", "urban", "private", 16000, 7500, 9500, 24, 1340, 1490, 3.8, "engineering", "engineering", "The 'Engine of Korea' & Top Startup Incubator"],
    ["kyung-hee", "Kyung Hee University", "Kyung Hee", "Seoul", "Dongdaemun", "South Korea", "urban", "private", 18000, 7000, 9000, 25, 1330, 1480, 3.75, "pre-med", "pre-med", "College of Korean Medicine & Peace Studies"],
    ["ewha-womans", "Ewha Womans University", "Ewha", "Seoul", "Seodaemun", "South Korea", "urban", "private", 15000, 7500, 9500, 22, 1350, 1500, 3.8, "social-sciences", "social-sciences", "World's Largest Female Educational Institute"],
    ["unist-korea", "UNIST (Ulsan National Institute of Science and Technology)", "UNIST", "Ulsan", "Gyeongsang", "South Korea", "suburban", "public", 3200, 3500, 3500, 16, 1410, 1540, 3.9, "engineering", "engineering", "Battery Tech, Graphene & 100% English Classes"],
    ["postech", "Pohang University of Science and Technology", "POSTECH", "Pohang", "Gyeongsang", "South Korea", "suburban", "private", 1400, 4500, 4500, 12, 1450, 1570, 3.95, "engineering", "engineering", "POSCO Founded Elite Caltech of South Korea"],

    // Taiwan & India
    ["nycu-taiwan", "National Yang Ming Chiao Tung University", "NYCU", "Hsinchu", "Hsinchu", "Taiwan", "suburban", "public", 14000, 2400, 4200, 16, 1380, 1530, 3.9, "engineering", "engineering", "Bio-ICT, Semiconductor Electronics & Medicine"],
    ["ncku-taiwan", "National Cheng Kung University", "NCKU", "Tainan", "Tainan", "Taiwan", "urban", "public", 12000, 2400, 4200, 18, 1360, 1510, 3.85, "engineering", "engineering", "Southern Taiwan Science Park Tech Engine"],
    ["taiwan-tech", "National Taiwan University of Science and Technology", "Taiwan Tech", "Taipei", "Taipei", "Taiwan", "urban", "public", 6500, 2300, 4000, 22, 1320, 1470, 3.75, "engineering", "engineering", "#1 Applied Technical University in Taiwan"],
    ["flame-india", "FLAME University", "FLAME", "Pune", "Maharashtra", "India", "suburban", "private", 2000, 9500, 9500, 28, 1280, 1440, 3.7, "business", "business", "Liberal Education & Financial Markets Lab"],
    ["bennett-india", "Bennett University", "Bennett", "Greater Noida", "Uttar Pradesh", "India", "suburban", "private", 3500, 8500, 8500, 34, 1240, 1410, 3.65, "cs", "cs", "Times Group Backed & AI/Media Programs"],
    ["snu-delhi", "Shiv Nadar University", "SNU India", "Greater Noida", "Uttar Pradesh", "India", "suburban", "private", 2800, 9500, 9500, 25, 1310, 1470, 3.75, "engineering", "engineering", "HCL Philanthropy Funded Research University"],
    ["jindal-global", "O.P. Jindal Global University", "JGU", "Sonipat", "Haryana", "India", "suburban", "private", 6500, 11000, 11000, 26, 1300, 1460, 3.75, "social-sciences", "social-sciences", "Jindal Global Law School (Ranked #1 in India)"],
    ["ahmedabad-u", "Ahmedabad University", "Ahmedabad U", "Ahmedabad", "Gujarat", "India", "urban", "private", 3200, 8500, 8500, 30, 1260, 1430, 3.7, "social-sciences", "social-sciences", "Interdisciplinary Pedagogy & Amrut Mody Business"],
    ["mahindra-u", "Mahindra University", "Mahindra", "Hyderabad", "Telangana", "India", "suburban", "private", 2500, 9000, 9000, 32, 1270, 1440, 3.7, "engineering", "engineering", "École Centrale Paris Collaboration in Tech"],
    ["sp-jain", "SP Jain School of Global Management", "SP Jain", "Mumbai", "Maharashtra", "India", "urban", "private", 1500, 24000, 24000, 25, 1300, 1460, 3.75, "business", "business", "Tri-City BBA (Singapore, Dubai, Sydney)"],
    ["manipal-u", "Manipal Academy of Higher Education", "MAHE", "Manipal", "Karnataka", "India", "college-town", "private", 18000, 8500, 16000, 28, 1250, 1430, 3.65, "pre-med", "pre-med", "Kasturba Medical College & International Campus"],
    ["bits-pilani", "BITS Pilani", "BITS", "Pilani", "Rajasthan", "India", "college-town", "private", 11000, 6500, 14000, 12, 1390, 1540, 3.9, "engineering", "engineering", "Practice School Industry Internship Model"],

    // Middle East & Africa
    ["cmu-qatar", "Carnegie Mellon University in Qatar", "CMU Qatar", "Doha", "Education City", "Qatar", "urban", "private", 500, 60000, 60000, 14, 1410, 1540, 3.9, "cs", "cs", "Qatar Foundation Funded Full Degree Campus of CMU"],
    ["georgetown-qatar", "Georgetown University in Qatar", "GU-Q", "Doha", "Education City", "Qatar", "urban", "private", 450, 62000, 62000, 15, 1380, 1520, 3.9, "social-sciences", "social-sciences", "Walsh School of Foreign Service in the Middle East"],
    ["tamu-qatar", "Texas A&M University at Qatar", "TAMUQ", "Doha", "Education City", "Qatar", "urban", "private", 600, 35000, 35000, 18, 1350, 1500, 3.85, "engineering", "engineering", "Chemical & Petroleum Engineering in Doha"],
    ["northwestern-qatar", "Northwestern University in Qatar", "NU-Q", "Doha", "Education City", "Qatar", "urban", "private", 450, 62000, 62000, 16, 1370, 1510, 3.85, "arts", "arts", "Medill Journalism & Media Production in the Gulf"],
    ["king-saud-u", "King Saud University", "KSU", "Riyadh", "Riyadh", "Saudi Arabia", "urban", "public", 35000, 1000, 2500, 15, 1360, 1510, 3.85, "pre-med", "pre-med", "Saudi Arabia's Oldest Modern University & Medicine"],
    ["tel-aviv-u", "Tel Aviv University", "TAU", "Tel Aviv", "Tel Aviv", "Israel", "urban", "public", 18000, 4500, 12500, 18, 1380, 1530, 3.9, "cs", "cs", "Silicon Wadi Unicorn Founder Feeder School"],
    ["ben-gurion-u", "Ben-Gurion University of the Negev", "BGU", "Beersheba", "Southern District", "Israel", "urban", "public", 14000, 4200, 11500, 24, 1330, 1490, 3.8, "natural-sciences", "natural-sciences", "Desert Research, Cyber Security & Water Tech"],
    ["wits-south-africa", "University of the Witwatersrand", "Wits", "Johannesburg", "Gauteng", "South Africa", "urban", "public", 28000, 3500, 11000, 26, 1270, 1450, 3.75, "natural-sciences", "natural-sciences", "Palaeoanthropology (Cradle of Humankind) & Mining"],
    ["stellenbosch-u", "Stellenbosch University", "Stellenbosch", "Stellenbosch", "Western Cape", "South Africa", "college-town", "public", 22000, 3200, 10500, 28, 1280, 1460, 3.75, "natural-sciences", "natural-sciences", "Viticulture, Oenology & Cape Wine Region"],
    ["alu-rwanda", "African Leadership University", "ALU", "Kigali", "Kigali", "Rwanda", "urban", "private", 1100, 5000, 5000, 15, 1220, 1410, 3.7, "social-sciences", "social-sciences", "Pioneering African Tech & Entrepreneurial Hub"],

    // Latin America
    ["itam-mexico", "Instituto Tecnológico Autónomo de México", "ITAM", "Mexico City", "CDMX", "Mexico", "urban", "private", 5000, 11000, 11000, 28, 1290, 1460, 3.8, "business", "business", "Mexico's Top Feeder to Central Bank & Finance"],
    ["javeriana-colombia", "Pontificia Universidad Javeriana", "Javeriana", "Bogotá", "Bogotá D.C.", "Colombia", "urban", "private", 20000, 7000, 7000, 32, 1240, 1420, 3.7, "pre-med", "pre-med", "Hospital Universitario San Ignacio & Architecture"],
    ["u-chile", "Universidad de Chile", "U de Chile", "Santiago", "Santiago", "Chile", "urban", "public", 32000, 5500, 5500, 16, 1340, 1500, 3.85, "social-sciences", "social-sciences", "Oldest University in Chile & 20 State Presidents"],
    ["unicamp-brazil", "Universidade Estadual de Campinas", "Unicamp", "Campinas", "São Paulo", "Brazil", "urban", "public", 19000, 0, 0, 14, 1370, 1530, 3.9, "engineering", "engineering", "Responsible for 15% of Brazilian Patent Filings"],
    ["uba-argentina", "Universidad de Buenos Aires", "UBA", "Buenos Aires", "Buenos Aires", "Argentina", "urban", "public", 180000, 0, 0, 12, 1330, 1500, 3.85, "social-sciences", "social-sciences", "Produced 5 Nobel Laureates & Free Public Tuition"],
    ["utdt-argentina", "Universidad Torcuato Di Tella", "Di Tella", "Buenos Aires", "Buenos Aires", "Argentina", "urban", "private", 3200, 9500, 9500, 25, 1310, 1480, 3.8, "business", "business", "Argentina's Premier Modern Business & Econ Faculty"],
    ["pucp-peru", "Pontificia Universidad Católica del Perú", "PUCP", "Lima", "Lima", "Peru", "urban", "private", 22000, 6500, 6500, 24, 1260, 1440, 3.75, "engineering", "engineering", "Ranked #1 University in Peru (San Miguel Campus)"]
,
    ["keio-u","Keio University","Keio","Tokyo","Kanto","Japan","urban","private",28000,9500,13500,18,1380,1530,3.9,"business","business","Oldest Private University in Japan (Fukuzawa Yukichi 1858)"],
    ["waseda-u","Waseda University","Waseda","Tokyo","Kanto","Japan","urban","private",38000,9500,13500,16,1390,1540,3.9,"social-sciences","social-sciences","School of International Liberal Studies (SILS) & 7 Prime Ministers"],
    ["osaka-u","Osaka University","Handai","Suita","Osaka","Japan","suburban","public",15000,4200,4200,16,1400,1540,3.9,"engineering","engineering","Immunology Frontier Research Center (IFReC) & Robotics"],
    ["tohoku-u","Tohoku University","Tohodai","Sendai","Miyagi","Japan","urban","public",11000,4200,4200,18,1380,1530,3.9,"natural-sciences","natural-sciences","#1 Ranked University in Japan (Times Higher Education Japan)"],
    ["kobe-u","Kobe University","Shindai","Kobe","Hyogo","Japan","urban","public",11500,4200,4200,20,1360,1510,3.85,"business","business","Historic Rokko Hillside Campus & Preeminent Economics Faculty"],
    ["yonsei-uic","Yonsei University (Underwood International College)","Yonsei UIC","Seoul","Sinchon","South Korea","urban","private",2500,9500,12000,14,1420,1550,3.95,"social-sciences","social-sciences","Korea's Premier All-English Liberal Arts College (Sinchon & Songdo)"],
    ["korea-u","Korea University","KU (Korea)","Seoul","Seongbuk","South Korea","urban","private",20000,8500,10500,15,1410,1540,3.9,"business","business","SKY University Triad & Top AACSB/EQUIS Accredited Business School"],
    ["skku-korea","Sungkyunkwan University","SKKU","Seoul","Jongno","South Korea","urban","private",19000,8500,11000,16,1400,1530,3.9,"engineering","engineering","Founded 1398 (Oldest in East Asia) & Samsung Tech Partnership"],
    ["cityu-hk","City University of Hong Kong","CityU","Hong Kong","Kowloon","Hong Kong","urban","public",12000,5400,22000,24,1330,1490,3.8,"engineering","engineering","Jockey Club College of Veterinary Medicine and Life Sciences"],
    ["polyu-hk","The Hong Kong Polytechnic University","PolyU","Hong Kong","Kowloon","Hong Kong","urban","public",15000,5400,22000,22,1350,1500,3.8,"business","business","School of Hotel and Tourism Management (#1 in the World)"],
    ["ntu-taiwan","National Taiwan University","NTU","Taipei","Daan","Taiwan","urban","public",17000,2500,4500,12,1430,1560,3.95,"engineering","engineering","#1 Flagship University in Taiwan & Royal Palm Boulevard"],
    ["nthu-taiwan","National Tsing Hua University","NTHU","Hsinchu","Hsinchu","Taiwan","suburban","public",11000,2400,4200,15,1400,1540,3.9,"natural-sciences","natural-sciences","Nuclear Science Research Reactor & Hsinchu Science Park Synergy"],
    ["krea-u","Krea University","Krea","Sri City","Andhra Pradesh","India","suburban","private",1200,10000,10000,22,1310,1470,3.75,"social-sciences","social-sciences","Interwoven Learning Model & IFMR Graduate School of Business"],
    ["aub-lebanon","American University of Beirut","AUB","Beirut","Hamra","Lebanon","coastal","private",7500,15000,15000,35,1250,1430,3.7,"pre-med","pre-med","Chartered in New York 1863 & Preeminent Medical Center in the Levant"],
    ["auc-egypt","The American University in Cairo","AUC","New Cairo","Cairo","Egypt","suburban","private",6000,16000,16000,32,1260,1440,3.7,"social-sciences","social-sciences","US-Accredited Liberal Arts Campus in New Cairo & Middle East Studies"],
    ["aus-uae","American University of Sharjah","AUS","Sharjah","University City","United Arab Emirates","suburban","private",4800,26000,26000,30,1270,1440,3.7,"engineering","engineering","College of Engineering & Islamic Heritage Campus Architecture"],
    ["khalifa-u","Khalifa University","KU (UAE)","Abu Dhabi","Abu Dhabi","United Arab Emirates","urban","public",4000,18000,18000,18,1370,1520,3.85,"engineering","engineering","#1 University in the UAE & Clean Energy / Aerospace Hub"],
    ["kfupm-saudi","King Fahd University of Petroleum and Minerals","KFUPM","Dhahran","Eastern Province","Saudi Arabia","urban","public",8000,0,0,10,1450,1570,3.95,"engineering","engineering","#1 Ranked University in the Arab World (QS) & Saudi Aramco Hub"],
    ["unam-mexico","Universidad Nacional Autónoma de México","UNAM","Mexico City","CDMX","Mexico","urban","public",210000,50,500,10,1380,1530,3.9,"arts","arts","UNESCO World Heritage Ciudad Universitaria & Muralist Heritage"],
    ["ashesi-ghana","Ashesi University","Ashesi","Berekuso","Eastern Region","Ghana","suburban","private",1400,5500,5500,14,1270,1440,3.75,"cs","cs","Pioneering African Honor Code & Computer Science Leadership"]
,
    ["thapar-u","Thapar Institute of Engineering and Technology","Thapar","Patiala","Punjab","India","college-town","private",9500,7500,7500,24,1310,1470,3.75,"engineering","engineering","Trinity College Dublin Academic Partnership & High Placement Rate"],
    ["srm-ist","SRM Institute of Science and Technology","SRM","Chennai","Tamil Nadu","India","suburban","private",45000,6500,6500,28,1260,1430,3.65,"engineering","engineering","SRM SAT Nano-Satellite Program & Kattankulathur High-Tech Campus"],
    ["vit-vellore","Vellore Institute of Technology","VIT","Vellore","Tamil Nadu","India","college-town","private",38000,6800,6800,22,1320,1480,3.8,"cs","cs","#1 Private Engineering Institution in India (NIRF) & Technology Tower"],
    ["manipal-jaipur","Manipal University Jaipur","MUJ","Jaipur","Rajasthan","India","suburban","private",12000,6500,6500,30,1250,1420,3.65,"arts","arts","School of Planning & Architecture and TAPMI School of Business"],
    ["plaksha-u","Plaksha University","Plaksha","Mohali","Punjab","India","suburban","private",800,11000,11000,18,1360,1510,3.85,"cs","cs","Reimagined Technology University Backed by 60+ Global Tech Founders"],
    ["ashoka-u","Ashoka University","Ashoka","Sonipat","Haryana","India","suburban","private",2800,12000,12000,15,1380,1520,3.9,"social-sciences","social-sciences","Pioneering Liberal Arts and Sciences with Trivedi Centre for Political Data"],
    ["sorbonne-abu-dhabi","Sorbonne University Abu Dhabi","Sorbonne Abu Dhabi","Abu Dhabi","Al Reem Island","United Arab Emirates","urban","private",2000,18000,18000,25,1300,1470,3.75,"humanities","humanities","French Degree in the Gulf with Iconic Central Dome Campus"],
    ["qatar-u","Qatar University","QU","Doha","Al Tarfa","Qatar","urban","public",23000,8500,8500,22,1330,1480,3.8,"pre-med","pre-med","College of Medicine & Health Sciences in Doha"],
    ["tec-monterrey","Tecnológico de Monterrey","Tec de Monterrey","Monterrey","Nuevo León","Mexico","urban","private",55000,14000,14000,20,1350,1500,3.85,"engineering","engineering","Tec21 Challenge-Based Learning Model & Top Latin American University"],
    ["puc-chile","Pontificia Universidad Católica de Chile","UC Chile","Santiago","Santiago","Chile","urban","private",28000,7500,7500,12,1410,1550,3.95,"engineering","engineering","#1 Ranked University in Latin America (QS Latin America)"],
    ["fgv-brazil","Fundação Getulio Vargas","FGV","São Paulo","São Paulo","Brazil","urban","private",8500,12500,12500,14,1390,1530,3.9,"business","business","São Paulo School of Business Administration (EAESP) & Top Think Tank"],
    ["cuhk-hk","The Chinese University of Hong Kong","CUHK","Hong Kong","Shatin","Hong Kong","suburban","public",18000,5400,22000,15,1410,1550,3.95,"pre-med","pre-med","Collegiate System & Prince of Wales Hospital Biomedical Research"]
  ];

  return list.map(item => {
    const [id, name, shortName, city, state, country, setting, type, undergradEnrollment, inState, outOfState, acceptanceRate, sat25, sat75, avgGpa, cat, strength, majorName] = item;
    return createCollege({
      id,
      name,
      shortName,
      city,
      state,
      country,
      setting,
      type,
      undergradEnrollment,
      inState,
      outOfState,
      avgNetPrice: Math.round(inState * 0.8),
      acceptanceRate,
      sat25,
      sat75,
      avgGpa,
      popularMajors: [
        { name: majorName, category: cat, rankTier: "top-10" },
        { name: "Global Management & Business", category: "business", rankTier: "strong" },
        { name: "Computer Science & Information", category: "cs", rankTier: "strong" },
        { name: "Applied Sciences & Health", category: "natural-sciences", rankTier: "strong" }
      ],
      strengths: [strength || "career", "research"],
      highlights: [
        `Global standing and world-class faculty research in ${majorName}`,
        `Direct undergraduate international admissions pathway evaluating SAT scores`,
        `Thriving academic and cultural hub located in ${city}, ${country}`
      ],
      description: `${name} is an internationally acclaimed institution situated in ${city}, ${country}, renowned for academic excellence, innovation, and career leadership.`,
      website: `https://${id.replace(/-[a-z]{2}$/, '')}.edu`,
      founded: 1920
    });
  });
}
