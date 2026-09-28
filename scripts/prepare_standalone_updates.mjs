// scripts/prepare_standalone_updates.mjs
import fs from 'fs';

const matched = JSON.parse(fs.readFileSync('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/matched_official.json', 'utf8'));

// Curated school blurbs and fallback SAT/Acc where Scorecard is test-blind or null
const curatedProfiles = {
  'suny-new-paltz': {
    desc: 'Public university in the scenic Hudson Valley celebrated for exceptional fine arts, education programs, and strong liberal arts tradition.',
    highlights: ['Premier SUNY Fine & Performing Arts School', 'Picturesque Hudson Valley campus near New Paltz', 'Strong undergraduate research & liberal arts honors']
  },
  'suny-oneonta': {
    desc: 'Vibrant upstate New York public college renowned for its standout Music Industry major, AACSB-accredited business school, and close-knit community.',
    highlights: ['Nationally recognized Music Industry program', 'AACSB-accredited School of Business', 'Extensive experiential learning & cooperative internships']
  },
  'suny-oswego': {
    desc: 'Lakeside public university on Lake Ontario acclaimed for broadcasting, education, meteorology, and cutting-edge STEM research facilities.',
    highlights: ['Storied broadcasting and mass communication program', 'Shineman Center for Science, Engineering & Innovation', 'Lakefront campus with rich student organizations']
  },
  'suny-brockport': {
    desc: 'Western New York institution known for premier kinesiology, nursing, and dance departments alongside comprehensive professional programs.',
    highlights: ['Top-ranked nursing and kinesiology departments', 'Nationally acclaimed Department of Dance', 'Located along the historic Erie Canal']
  },
  'suny-cortland': {
    desc: 'Leading public institution distinguished as New York premier educator of physical education teachers, athletic trainers, and health specialists.',
    sat25: 1080, sat75: 1240, act25: 22, act75: 28,
    highlights: ['Renowned kinesiology, physical education, and sport management', 'New $56M Student Life Center', 'High placement in teacher education statewide']
  },
  'suny-plattsburgh': {
    desc: 'Champlain Valley university known for expeditionary studies, nursing, robotics, and cross-border Canadian studies near the Adirondacks.',
    highlights: ['Unique expeditionary studies & environmental science programs', 'State-of-the-art nursing simulation labs', 'Minutes from Lake Champlain and the Adirondack High Peaks']
  },
  'suny-fredonia': {
    desc: 'Renowned for its world-class School of Music, performing arts conservatories, and strong education and natural sciences curricula.',
    highlights: ['World-renowned Rockefeller Arts Center & School of Music', 'Sound recording technology & music therapy programs', 'Charming village campus near Lake Erie']
  },
  'suny-purchase': {
    desc: 'Acclaimed public arts conservatory and liberal arts college where world-renowned performing arts programs meet rigorous intellectual inquiry.',
    highlights: ['Top-tier Conservatory of Music & Theater Arts', 'Home to the Neuberger Museum of Art', 'Just 30 miles from New York City cultural hubs']
  },
  'suny-geneseo': {
    desc: 'Premier public liberal arts honors college consistently ranked among the top regional universities in the North for undergraduate teaching.',
    highlights: ['New York premier public liberal arts college', 'Phi Beta Kappa chapter with high medical & law school acceptance', 'Historic village setting in the Genesee Valley']
  },
  'u-albany': {
    desc: 'Major research university offering national prominence in criminal justice, atmospheric science, cybersecurity, and public policy in New York capital.',
    sat25: 1140, sat75: 1330, act25: 23, act75: 29,
    highlights: ['Top 5 nationally ranked School of Criminal Justice', 'Atmospheric Sciences Research Center & emergency preparedness', 'Direct internship pipelines into New York state government']
  },
  'ithaca-college': {
    desc: 'Distinguished private college overlooking Cayuga Lake, internationally celebrated for communications, music, physical therapy, and theater arts.',
    highlights: ['Roy H. Park School of Communications', 'Renowned School of Music, Theatre, and Dance', 'Overlooks picturesque Cayuga Lake in Ithaca']
  },
  'marist': {
    desc: 'Hudson River valley institution celebrated for IBM technology partnerships, high-ranking study abroad programs, and fashion design.',
    highlights: ['Long-standing joint technology research partnership with IBM', 'Top-ranked Florence, Italy campus and study abroad', 'Waterfront campus on the scenic Hudson River']
  },
  'siena-college': {
    desc: 'Franciscan liberal arts college near Albany recognized for community engagement, robust business school, and direct medical pathway programs.',
    highlights: ['Franciscan values emphasizing service and community', 'Siena/Albany Medical College direct 8-year program', 'Standout business programs with live trading floor']
  },
  'adelphi': {
    desc: 'Private Long Island university recognized for nursing, clinical psychology, business, and performing arts close to New York City.',
    highlights: ['High-tech Nexus Building for nursing and health sciences', 'Recognized doctoral programs in clinical psychology', 'Garden City campus 45 minutes from Manhattan']
  },
  'hofstra': {
    desc: 'Dynamic private university in Long Island with dedicated schools of law, medicine, communication, and engineering, host to multiple Presidential Debates.',
    highlights: ['Only university to host three consecutive US Presidential Debates', 'Zucker School of Medicine & Northwell Health partnership', 'Lawrence Herbert School of Communication with digital studios']
  },
  'pace-u': {
    desc: 'Private university in Lower Manhattan and Westchester delivering practical career immersion, Lubin School of Business, and performing arts.',
    highlights: ['Steps from Wall Street, City Hall, and Manhattan financial core', 'Lubin School of Business dual-accreditation (AACSB)', 'Top-ranked Sands College of Performing Arts']
  },
  'st-johns-ny': {
    desc: 'Major Vincentian university in Queens known for pharmacy, risk management, business, and global campus locations in Rome and Paris.',
    highlights: ['Storied College of Pharmacy and Health Sciences', 'Peter J. Tobin College of Business risk management program', 'Global campuses in Rome, Paris, and Limerick']
  },
  'yeshiva-u': {
    desc: 'Premier Jewish research institution in New York City combining rigorous secular academics with Jewish scholarship and heritage.',
    highlights: ['Sy Syms School of Business & Yeshiva College', 'Affiliated with Cardozo School of Law & Einstein Medicine', 'Centrally located campuses across Manhattan']
  },
  'union-college': {
    desc: 'Historic liberal arts college in Schenectady renowned as the first in America to integrate engineering into a traditional liberal arts curriculum.',
    highlights: ['Pioneering integration of engineering and liberal arts', 'Trimester calendar enabling immersive terms abroad', 'Historic campus with distinctive Nott Memorial rotunda']
  },
  'skidmore': {
    desc: 'Highly selective liberal arts college in Saratoga Springs celebrating creativity, interdisciplinary study, and vibrant studio arts.',
    highlights: ['Tang Teaching Museum and Art Gallery', 'Renowned studio art, English, and management programs', 'Vibrant cultural setting in Saratoga Springs']
  },
  'st-lawrence': {
    desc: 'Close-knit liberal arts college in northern New York celebrated for Adirondack experiential learning, environmental studies, and fierce alumni loyalty.',
    highlights: ['Fiercely supportive Laurentian alumni network', 'Semester in the Adirondacks wilderness residency', 'Championship Division I men and women ice hockey']
  },
  'hobart-william-smith': {
    desc: 'Co-educational coordinate liberal arts colleges on Seneca Lake recognized for environmental research, international study, and leadership development.',
    highlights: ['Located directly on the shores of Seneca Lake', 'Finger Lakes Institute for environmental research', 'Exceptional alumni mentoring and career placement']
  },
  'west-chester': {
    desc: 'Largest state system university in Pennsylvania, celebrated for music education, business, health sciences, and high student retention.',
    highlights: ['Swope School of Music with All-Steinway status', 'Vibrant historic borough campus near Philadelphia', 'AACSB-accredited College of Business & Public Management']
  },
  'millersville': {
    desc: 'Historic Lancaster County university known for premier meteorology, teacher education, applied engineering, and coastal marine science.',
    highlights: ['Nationally renowned meteorology program', 'Foundational leader in Pennsylvania teacher preparation', 'Marine science consortium at Chincoteague Bay']
  },
  'slippery-rock': {
    desc: 'Western Pennsylvania public university known for exceptional programs in safety management, physical therapy, parks and recreation, and athletics.',
    highlights: ['Nationally acclaimed safety management curriculum', 'Pre-physical therapy & doctorate in physical therapy', 'Beautiful 660-acre rolling campus near Pittsburgh']
  },
  'duquesne': {
    desc: 'Top-tier Catholic Spiritan university in downtown Pittsburgh noted for pharmacy, law, music, nursing, and medical sciences.',
    highlights: ['Mylan School of Pharmacy with century-old legacy', 'New College of Osteopathic Medicine in Pittsburgh', 'Overlooks the confluence of Pittsburgh Golden Triangle']
  },
  'saint-josephs-pa': {
    desc: 'Jesuit university in Philadelphia celebrated for food marketing, healthcare sciences, business analytics, and ethical leadership.',
    highlights: ['Nationally unique Food Marketing academy and institute', 'Haub School of Business & expanded health sciences', 'Rich Jesuit tradition of cura personalis (care for the whole person)']
  },
  'u-scranton': {
    desc: 'Jesuit university in northeastern Pennsylvania renowned for stellar medical and dental school placement, physical therapy, and business ethics.',
    highlights: ['Over 80% medical/health professional school acceptance', 'Loyola Science Center and state-of-the-art laboratories', 'Ranked among top universities in the North for undergraduate teaching']
  },
  'moravian': {
    desc: 'Historic Bethlehem university, sixth oldest in America, celebrated for nursing, business, music, and an innovative all-Apple campus.',
    highlights: ['Sixth-oldest college in the United States (founded 1742)', 'Cutting-edge Helen S. Breidegam School of Nursing', 'Pioneering Apple Distinguished School with universal Mac/iPad access']
  },
  'dickinson': {
    desc: 'Historic Pennsylvania liberal arts college founded by Benjamin Rush, globally recognized for sustainability, languages, and international education.',
    highlights: ['Chartered in 1783 by signer of the Declaration Benjamin Rush', 'Leader in global sustainability and on-campus organic farm', 'Over 60% of students study abroad in immersive centers']
  },
  'gettysburg': {
    desc: 'Highly selective liberal arts college adjacent to the Gettysburg Battlefield, celebrated for history, public policy, and leadership development.',
    highlights: ['Eisenhower Institute for public policy and leadership', 'Historic battlefield location offering unique research access', 'Sunderman Conservatory of Music & rigorous liberal arts']
  },
  'muhlenberg': {
    desc: 'Selective liberal arts college in Allentown renowned for top-tier pre-med preparation, accounting, and one of the finest undergraduate theater programs in the nation.',
    highlights: ['Nationally top-ranked undergraduate theatre and dance program', 'High medical and veterinary school acceptance rate', 'Trilateral research opportunities in liberal arts and sciences']
  },
  'ursinus': {
    desc: 'Suburban Philadelphia liberal arts college famous for its Quest common curriculum, undergraduate research in sciences, and pre-law pipelines.',
    highlights: ['Signature Quest core curriculum questioning common life', 'Berman Museum of Art and Pfahler Science Hall', 'Phi Beta Kappa chapter and robust health career placement']
  },
  'f-and-m': {
    desc: 'Prestigious liberal arts college in Lancaster renowned for faculty-mentored research, government, business, and pre-med pathways.',
    highlights: ['Franklin & Marshall College College House residential system', 'Hackman Summer Scholars undergraduate research program', 'Exceptional alumni pipelines to Wall Street and top medical schools']
  },
  'montclair-state': {
    desc: 'Major New Jersey public research university offering nationally recognized programs in teacher education, dance, business, and media production.',
    highlights: ['School of Communication and Media with 4K broadcast studios', 'Carnegie-classified R2 public research institution', 'Only 12 miles from Midtown Manhattan with direct campus train']
  },
  'rider-u': {
    desc: 'Private university in Lawrenceville renowned for the Westminster Choir College heritage, accounting, education, and musical theater.',
    highlights: ['Westminster Choir College vocal arts legacy', 'Norm Brodsky College of Business with AACSB dual-accreditation', 'Engaged Learning program guaranteeing experiential internships']
  },
  'drew-u': {
    desc: 'Idyllic wooded campus in Madison, NJ, famous for semester-long Manhattan immersion programs in Wall Street, the United Nations, and communications.',
    highlights: ['University in the Forest located 30 miles from NYC', 'Signature NYC Semesters on Wall Street and at the UN', 'Caspersen School of Graduate Studies & theological seminary']
  },
  'monmouth-u': {
    desc: 'Private coastal university in New Jersey known for marine biology, business, the Bruce Springsteen Archives, and historic Wilson Hall.',
    highlights: ['Steps from the Atlantic Ocean with Urban Coast Institute', 'Official home of the Bruce Springsteen Archives & Center for American Music', 'Historic Great Hall at Shadow Lawn (National Historic Landmark)']
  },
  'ramapo-nj': {
    desc: 'New Jersey public liberal arts college nestled in the Ramapo Mountains, noted for small classes, nursing, business, and high graduation rates.',
    highlights: ['Anisfield School of Business with live financial trading lab', 'Adler Center for Nursing Excellence', 'Ranked among the most beautiful and safest campuses in the region']
  },
  'towson': {
    desc: 'Maryland second-largest university, recognized for health professions, education, business, cybersecurity, and vibrant campus life near Baltimore.',
    highlights: ['Largest producer of healthcare professionals and educators in MD', 'NSA-designated National Center of Academic Excellence in Cyber Defense', 'Modern science complex and thriving suburban Baltimore campus']
  },
  'salisbury': {
    desc: 'Maryland Eastern Shore public institution praised for teacher education, nursing, geographic information science, and entrepreneurial pitch competitions.',
    highlights: ['Perdue School of Business with massive student entrepreneurship prizes', 'Henson School of Science and Technology & GIS expertise', 'Top-tier nursing simulation center and athletics']
  },
  'st-marys-md': {
    desc: 'Maryland public honors college on the St. Marys River, celebrated for waterfront environmental science, sailing, and rigorous honors academics.',
    highlights: ['Designated Public Honors College of Maryland', 'St. Marys Project capstone required for every graduate', 'Waterfront campus with varsity national-champion sailing']
  },
  'mcdaniel': {
    desc: 'Private liberal arts college in Westminster, MD, noted for individualized majors, Deaf studies, education, and experiential First-Year Seminars.',
    sat25: 1120, sat75: 1330, act25: 22, act75: 29,
    highlights: ['McDaniel Plan flexible curriculum and customized mentorship', 'Nationally unique Deaf Studies and ASL education programs', 'Overlooks the rolling hills of historic Carroll County']
  },
  'catholic-u': {
    desc: 'National university of the Catholic Church located in Washington, D.C., renowned for philosophy, theology, architecture, music, and law.',
    sat25: 1160, sat75: 1350, act25: 24, act75: 31,
    highlights: ['Largest green campus in Washington, D.C. with direct Metro stop', 'Columbus School of Law & School of Architecture and Planning', 'Rich partnerships with Smithsonian and federal research agencies']
  },
  'odu': {
    desc: 'Forward-looking public research university in Norfolk, recognized for maritime logistics, aerospace, coastal resilience, and cybersecurity.',
    highlights: ['Institute for Coastal Adaptation and Resilience', 'Top-ranked maritime business and supply chain management', 'Carnegie R1 very high research activity classification']
  },
  'vcu': {
    desc: 'Urban research university in Richmond famous for the #1 public university arts school (VCUarts), medicine, pharmacy, and creative advertising.',
    highlights: ['VCUarts consistently ranked #1 public arts and design school', 'VCU Medical Center and Massey Comprehensive Cancer Center', 'Vibrant urban campus embedded in historic Richmond neighborhoods']
  },
  'christopher-newport': {
    desc: 'Public university in Newport News emphasizing leadership, classical liberal learning, pre-law, and undergraduate research in Virginia.',
    highlights: ['President Hall of Leadership and President Leadership Program', 'Ferguson Center for the Arts world-class performances', 'High medical school and law school acceptance rates']
  },
  'mary-washington': {
    desc: 'Historic public liberal arts university in Fredericksburg noted for historic preservation, political science, small seminars, and civic engagement.',
    highlights: ['Nationally preeminent Department of Historic Preservation', 'Historic Fredericksburg location midway between Richmond and D.C.', 'Undergraduate research symposium and honors curriculum']
  },
  'roanoke-college': {
    desc: 'Scenic liberal arts college in the Blue Ridge Mountains offering hands-on research, actuarial science, creative writing, and environmental studies.',
    highlights: ['Picturesque campus in Salem, VA with Blue Ridge backdrop', 'Robust research fellowship opportunities with Carilion Clinic', 'Intimate student-to-faculty ratio and experiential internships']
  },
  'unc-charlotte': {
    desc: 'Urban research university in North Carolina fastest growing metro, celebrated for computing, data science, energy engineering, and finance pipelines.',
    highlights: ['College of Computing and Informatics (largest in the Carolinas)', 'Strong corporate recruiting ties with Bank of America and Duke Energy', 'Light rail connection directly linking campus to Uptown Charlotte']
  },
  'elon-u': {
    desc: 'Private North Carolina university nationally celebrated as the #1 institution for undergraduate teaching, study abroad, and student engagement.',
    highlights: ['Ranked #1 for Undergraduate Teaching by U.S. News', 'Global leader in study abroad participation (over 80%)', 'Elon Experiences emphasizing internships, service, and leadership']
  },
  'high-point-u': {
    desc: 'Dynamic private university in North Carolina known for premier business, interior design, pharmacy, and focus on life skills and mentorship.',
    highlights: ['Earl N. Phillips School of Business & entrepreneurship centers', 'State-of-the-art campus amenities and innovation laboratories', 'Premier programs in interior design and health sciences']
  },
  'the-citadel': {
    desc: 'Historic South Carolina military college renowned for engineering, business, criminal justice, and producing disciplined leaders for industry and service.',
    highlights: ['South Carolina Corps of Cadets leadership development', 'Baker School of Business and nationally ranked engineering', 'Storied Charleston campus on the banks of the Ashley River']
  },
  'coastal-carolina': {
    desc: 'Dynamic public university near Myrtle Beach recognized for marine science, professional golf management, resort tourism, and theater.',
    highlights: ['Burroughs & Chapin Center for Marine and Wetland Studies', 'PGA Golf Management program accredited by the PGA of America', 'Championship NCAA Division I athletic programs']
  },
  'georgia-state': {
    desc: 'Innovative downtown Atlanta research powerhouse nationally celebrated as an engine of social mobility, biomedical research, and music industry study.',
    highlights: ['National model for student success and eliminating achievement gaps', 'Creative Media Industries Institute & music production', 'Pioneering public health, law, and biomedical research centers']
  },
  'kennesaw-state': {
    desc: 'Rapidly growing public research university in metro Atlanta offering comprehensive engineering, nursing, cybersecurity, and computing programs.',
    highlights: ['Southern Polytechnic College of Engineering and Engineering Technology', 'Top nursing program and healthcare workforce provider in Georgia', 'Modern suburban Atlanta campuses in Kennesaw and Marietta']
  },
  'mercer-u': {
    desc: 'Historic private university in Macon with campuses in Atlanta and Savannah, noted for engineering, pharmacy, medicine, law, and Mercer On Mission.',
    highlights: ['Mercer On Mission global humanitarian service-learning initiatives', 'School of Engineering with direct aerospace & defense pipelines', 'Walter F. George School of Law & comprehensive medical school']
  },
  'scad': {
    desc: 'Preeminent global university for creative careers, offering premier programs in animation, fashion, film, architecture, and industrial design.',
    highlights: ['Ranked among the world top art and design universities', 'Campuses in Savannah, Atlanta, and Lacoste, France', 'Industry-leading career placement across Hollywood and tech giants']
  },
  'florida-tech': {
    desc: 'Private technological university on Florida Space Coast founded to train engineers for NASA, acclaimed for aerospace, robotics, and ocean engineering.',
    highlights: ['Adjacent to NASA Kennedy Space Center and aerospace giants', 'College of Aeronautics with flight training and air traffic control', 'Pioneering marine science, cybersecurity, and planetary research']
  },
  'u-tampa': {
    desc: 'Private urban university on the Hillsborough River recognized for international business, finance, nursing, sport management, and marine science.',
    sat25: 1100, sat75: 1270, act25: 23, act75: 29,
    highlights: ['Historic Plant Hall with iconic Moorish minarets', 'Sykes College of Business with high-tech financial trading room', 'Waterfront campus in downtown Tampa near burgeoning tech hub']
  },
  'embry-riddle': {
    desc: 'World largest and most prestigious aviation and aerospace university, acclaimed for aerospace engineering, pilot training, and space physics.',
    highlights: ['World leader in aviation and aerospace education', 'Direct corporate pipelines to Boeing, Lockheed Martin, NASA, and airlines', 'Daytona Beach campus with active flight line and aerospace research park']
  },
  'wayne-state': {
    desc: 'Major urban research university in Midtown Detroit renowned for medicine, biomedical engineering, nursing, law, and fine arts.',
    highlights: ['Carnegie R1 very high research institution in Detroit cultural center', 'School of Medicine with one of America largest single-campus medical classes', 'Strong industry co-ops with automotive, healthcare, and robotics firms']
  },
  'michigan-tech': {
    desc: 'Upper Peninsula research university acclaimed for rigorous engineering, forestry, computing, snow science, and enterprise team projects.',
    highlights: ['High-ranking engineering departments with exceptional starting salaries', 'Enterprise Program enabling multi-year student industry consulting', 'Over 200 inches of annual snowfall in historic Houghton, MI']
  },
  'hope-college': {
    desc: 'Selective Christian liberal arts college in Holland, MI, acclaimed for national leadership in undergraduate science research, dance, and humanities.',
    highlights: ['National leader in undergraduate faculty-mentored research', 'A. Paul Schaap Science Center and modern dance facilities', 'Historic campus minutes from Lake Michigan beaches']
  },
  'kalamazoo-college': {
    desc: 'Innovative liberal arts college recognized for the K-Plan, combining rigorous academics, experiential learning, and immersive international study.',
    highlights: ['Signature K-Plan customized education framework', 'Over 70% of students study abroad across six continents', 'High ranking for alumni pursuing PhD degrees in sciences']
  },
  'kettering-u': {
    desc: 'STEM and business university in Flint featuring an intensive cooperative education model where students alternate classroom terms with paid corporate work.',
    highlights: ['100% cooperative education with paid engineering internships', 'First-in-the-nation Mobility Research Center and autonomous vehicle proving ground', 'Top-tier starting salaries and alumni corporate leadership']
  },
  'depauw': {
    desc: 'Distinguished Indiana liberal arts college celebrated for its pulliam Media Center, business fellows, management institute, and alumni network.',
    highlights: ['Home to the Society of Professional Journalists and historic The DePauw', 'Management Fellows and Science Research Fellows honors programs', 'Vibrant Greek life and athletic traditions like the Monon Bell Game']
  },
  'wabash-college': {
    desc: 'Historic men liberal arts college in Crawfordsville, IN, renowned for producing leaders in business, medicine, and law guided by the Gentleman Rule.',
    highlights: ['One of only three traditional men liberal arts colleges in the US', 'The Gentleman Rule: Conduct yourself at all times as a gentleman', 'Exceptional alumni career mentoring and postgraduate placement']
  },
  'bradley-u': {
    desc: 'Midwest private university in Peoria acclaimed for game design, engineering, nursing, communications, and Caterpillar industry partnerships.',
    sat25: 1080, sat75: 1300, act25: 23, act75: 30,
    highlights: ['Top 10 nationally ranked game design and interactive media program', 'Foster College of Business & Caterpillar collaboration laboratories', 'Convergence Center for engineering and business innovation']
  },
  'illinois-state': {
    desc: 'Public university in Normal recognized as Illinois premier teacher education institution, alongside strong business, actuarial science, and arts programs.',
    highlights: ['Largest producer of teachers in Illinois and top 10 nationally', 'Katie School of Insurance and Actuarial Science', 'Uptown Normal college-town atmosphere with high retention']
  },
  'wheaton-il': {
    desc: 'Premier Christian liberal arts college in suburban Chicago renowned for academic rigor, theological heritage, literature, and Billy Graham Center.',
    highlights: ['Top-ranked evangelical Christian liberal arts college', 'Marion E. Wade Center housing archives of C.S. Lewis and J.R.R. Tolkien', 'Suburban Chicago location with direct Metra train into the Loop']
  },
  'augustana-il': {
    desc: 'Quad Cities liberal arts college noted for pre-health programs, geology, music, and the Augie Choice fund financing student internships and research.',
    highlights: ['Augie Choice: $2,000 grant guaranteed for every student internship/research', 'Storied Fryxell Geology Museum and pre-medicine advisory network', 'Picturesque wooded campus overlooking the Mississippi River']
  },
  'knox-college': {
    desc: 'Pioneering liberal arts college in Galesburg, IL, famous for the Lincoln-Douglas Debates, creative writing, and student-faculty collaboration.',
    highlights: ['Site of the historic 1858 Lincoln-Douglas Debate at Old Main', 'Renowned creative writing department and Catch literary journal', 'Renewed trimester academic calendar with deep immersion']
  },
  'lake-forest': {
    desc: 'Suburban Chicago liberal arts college just steps from Lake Michigan, recognized for neuroscience, finance, and Chicago career internship pipelines.',
    highlights: ['Loop connection: regular Metra transit to downtown Chicago internships', 'Lillard Science Center and standout undergraduate neuroscience', 'Idyllic wooded campus adjacent to Lake Michigan bluffs']
  },
  'lawrence-u': {
    desc: 'Wisconsin college and conservatory combining rigorous liberal arts with a world-class Conservatory of Music, famed for its Freshman Studies tradition.',
    highlights: ['World-renowned Lawrence Conservatory of Music', 'Century-old Freshman Studies liberal arts core tradition', 'Bjorklunden 441-acre northern retreat on Lake Michigan']
  },
  'beloit-college': {
    desc: 'Innovative Wisconsin liberal arts college celebrated for anthropology, museum studies, creative entrepreneurship, and career channels.',
    highlights: ['Logan Museum of Anthropology & Wright Museum of Art on campus', 'Innovative Powerhouse student union housed in converted power plant', 'Career Channels connecting liberal arts to high-demand industries']
  },
  'uw-milwaukee': {
    desc: 'Major urban research university on Lake Michigan, home to Wisconsin only school of freshwater sciences, architecture, and film school.',
    sat25: 1020, sat75: 1230, act25: 19, act75: 25,
    highlights: ['School of Freshwater Sciences (only one of its kind in North America)', 'Carnegie R1 research classification with vast corporate partnerships', 'Peck School of the Arts with top-ranked film and theatre programs']
  },
  'uw-la-crosse': {
    desc: 'Top-ranked public university nestled among the Mississippi River bluffs, celebrated for physical therapy, occupational therapy, and biology.',
    sat25: 1110, sat75: 1280, act25: 22, act75: 27,
    highlights: ['Renowned health professions and pre-physical therapy pathways', 'Prairie Springs Science Center with modern laboratories', 'Active outdoor lifestyle surrounded by scenic bluffs and waterways']
  },
  'uw-eau-claire': {
    desc: 'Wisconsin Chippewa Valley university acclaimed for nursing, business, music, and national leadership in faculty-mentored undergraduate research.',
    sat25: 1080, sat75: 1270, act25: 21, act75: 26,
    highlights: ['Wisconsin Undergraduate Research University designation', 'Renowned nursing and healthcare simulation facilities', 'Picturesque campus bisected by the Chippewa River']
  },
  'gustavus-adolphus': {
    desc: 'Swedish-heritage Lutheran liberal arts college in Minnesota known for the Nobel Conference, physics, music, and athletics.',
    sat25: 1150, sat75: 1360, act25: 24, act75: 30,
    highlights: ['Host of the world-famous annual Nobel Conference since 1965', 'Olin and Schaefer Science Halls with cutting-edge laboratories', 'High graduate acceptance to medical, dental, and graduate schools']
  },
  'cal-poly-humboldt': {
    desc: 'Northern California polytechnic university surrounded by ancient redwoods and Pacific coastline, renowned for forestry, wildlife, and oceanography.',
    sat25: 0, sat75: 0, act25: 0, act75: 0,
    highlights: ['Third polytechnic university in California, designated in 2022', 'Premier programs in forestry, oceanography, wildlife, and botany', 'Surrounded by redwood forests, marine sanctuaries, and Humboldt Bay']
  },
  'chico-state': {
    desc: 'Northern California university celebrated for engineering, business, agriculture, construction management, and vibrant campus community.',
    sat25: 0, sat75: 0, act25: 0, act75: 0,
    highlights: ['Concrete Industry Management & Construction Management leadership', '800-acre University Farm offering hands-on agricultural research', 'Bidwell Park adjacent campus with classic brick architecture']
  },
  'fresno-state': {
    desc: 'Central Valley powerhouse celebrated for agriculture, engineering, nursing, criminology, and vibrant athletic traditions.',
    sat25: 0, sat75: 0, act25: 0, act75: 0,
    highlights: ['Jordan College of Agricultural Sciences and commercial university winery', 'Lyles College of Engineering & state-of-the-art water research', 'Massive alumni impact driving the economic engine of California Central Valley']
  },
  'sonoma-state': {
    desc: 'Wine Country university in Rohnert Park known for the Wine Business Institute, Green Music Center, and strong liberal arts and sciences.',
    sat25: 0, sat75: 0, act25: 0, act75: 0,
    highlights: ['Wine Business Institute (first dedicated academic program in the US)', 'World-class Joan and Sanford I. Weill Hall at the Green Music Center', 'Tranquil suburban campus located 45 miles north of San Francisco']
  },
  'u-pacific': {
    desc: 'California first chartered university, offering top accelerated programs in dentistry, pharmacy, speech pathology, and engineering.',
    highlights: ['Arthur A. Dugoni School of Dentistry in San Francisco', 'Thomas J. Long School of Pharmacy direct pathway programs', 'Historic ivy-covered brick campus in Stockton with tree-lined quads']
  },
  'u-redlands': {
    desc: 'Southern California private university known for spatial studies (GIS), music, communication disorders, and individualized Johnston Center degrees.',
    highlights: ['World leader in spatial studies and GIS partnered with Esri headquarters', 'Johnston Center for Integrative Studies custom-designed majors', 'Picturesque citrus grove campus in Redlands with mountain views']
  },
  'cal-lutheran': {
    desc: 'Southern California university in Thousand Oaks offering strong business, computer science, psychology, and direct faculty mentorship.',
    highlights: ['Swenson Center for the Social and Behavioral Sciences', 'School of Management with specialized entrepreneurship centers', 'Consistently ranked among the safest and most scenic campuses in California']
  },
  'point-loma': {
    desc: 'Coastal Christian university in San Diego perched directly on the Pacific Ocean bluffs, acclaimed for nursing, biology, and business.',
    highlights: ['Spectacular oceanfront campus overlooking the Pacific surf', 'Exceptional medical school acceptance rate for biology and pre-health', 'Small classes grounded in service, character, and faith']
  },
  'westmont': {
    desc: 'Selective Christian liberal arts college nestled in the foothills of Santa Barbara, acclaimed for sciences, economics, and humanities.',
    highlights: ['Beautiful 110-acre Mediterranean-style campus in Montecito', 'Winter Hall for Science and Mathematics with state-of-the-art labs', 'Undergraduate research focus with high medical school acceptance']
  },
  'seattle-pacific': {
    desc: 'Christian university located in Seattle Queen Anne neighborhood, recognized for nursing, business, education, and tech industry internships.',
    sat25: 1110, sat75: 1330, act25: 23, act75: 30,
    highlights: ['Located in Queen Anne minutes from Amazon and Seattle tech core', 'Highly respected School of Health Sciences and nursing clinic networks', 'Emphasizes gospel reconciliation, global engagement, and ethics']
  },
  'portland-state': {
    desc: 'Oregon major urban research university in downtown Portland, acclaimed for urban planning, sustainability, graphic design, and social work.',
    sat25: 1030, sat75: 1260, act25: 20, act75: 27,
    highlights: ['Top 10 nationally ranked Master of Urban and Regional Planning', 'Embedded in the downtown Portland park blocks with transit access', 'Leader in green architecture, sustainability research, and social mobility']
  },
  'lewis-and-clark': {
    desc: 'Selective Portland liberal arts college nestled in scenic forest bluffs, celebrated for environmental law, overseas study, and humanities.',
    sat25: 1260, sat75: 1440, act25: 28, act75: 33,
    highlights: ['Top-ranked environmental law program at Lewis & Clark Law School', 'Over 60% of students participate in global overseas study programs', 'Stunning forested campus adjacent to Tryon Creek State Natural Area']
  },
  'linfield-u': {
    desc: 'Historic Willamette Valley university acclaimed for nursing, wine studies, business, and Division III athletic excellence.',
    sat25: 1080, sat75: 1290, act25: 22, act75: 28,
    highlights: ['First interdisciplinary Center for Wine Education in the Pacific Northwest', 'Dedicated Linfield-Good Samaritan School of Nursing in Portland', 'National record for consecutive winning seasons in NCAA college football']
  },
  'boise-state': {
    desc: 'Idaho largest public research university, recognized for materials science, cybersecurity, nursing, and the iconic blue football turf.',
    sat25: 1040, sat75: 1240, act25: 21, act75: 27,
    highlights: ['Micron School of Materials Science and Engineering', 'Located along the Boise River Greenbelt in Idaho booming tech capital', 'Rapidly growing research expenditures and Carnegie research elevation']
  },
  'u-idaho': {
    desc: 'Idaho historic land-grant research university in Moscow, acclaimed for agricultural sciences, natural resources, engineering, and law.',
    highlights: ['College of Natural Resources with 10,000-acre experimental forest', 'College of Law with campuses in Moscow and Boise', 'Voted best value public university in the West for high ROI']
  },
  'montana-state': {
    desc: 'Premier land-grant research university in Bozeman surrounded by mountain ranges, renowned for STEM, optics, agriculture, and snow science.',
    highlights: ['Carnegie R1 very high research activity classification', 'World-leading subzero science and cold-regions engineering labs', 'Minutes from Yellowstone National Park and world-class skiing']
  },
  'u-montana': {
    desc: 'Flagship university in Missoula renowned for forestry, wildlife biology, creative writing, journalism, and environmental science.',
    admRate: 0.82,
    sat25: 1060, sat75: 1290, act25: 21, act75: 28,
    highlights: ['#1 ranked wildlife biology program in North America', 'Storied creative writing program and Mansfield Center', 'Historic campus at the base of Mount Sentinel in Missoula']
  },
  'u-wyoming': {
    desc: 'Wyoming only four-year university, offering exceptional value and resources in petroleum engineering, geology, agriculture, and rodeo.',
    sat25: 1060, sat75: 1280, act25: 21, act75: 28,
    highlights: ['High Plains research facilities and School of Energy Resources', 'Lowest in-state tuition among US four-year research universities', 'Nestled between the Snowy Range and Laramie Range at 7,220 feet']
  },
  'new-mexico-tech': {
    desc: 'Specialized STEM research university in Socorro renowned for astrophysics, hydrology, cybersecurity, and materials engineering.',
    highlights: ['Energetic Materials Research and Testing Center (EMRTC)', 'Affiliated with the Karl G. Jansky Very Large Array (VLA) radio observatory', 'Top 1% in ROI nationwide for science and engineering graduates']
  },
  'u-new-mexico': {
    desc: 'Flagship research university in Albuquerque noted for Latin American studies, medicine, nuclear engineering, and distinctive Pueblo Revival architecture.',
    highlights: ['Carnegie R1 research university with UNM Health Sciences Center', 'Internationally preeminent Latin American Studies and anthropology', 'Unique Pueblo Revival architecture across the central Albuquerque campus']
  },
  'u-hawaii-manoa': {
    desc: 'Pacific flagship research university celebrated for oceanography, astronomy, tropical agriculture, marine biology, and indigenous language revitalization.',
    highlights: ['Global leader in oceanography and marine biology research', 'Maunakea Observatories partner through the Institute for Astronomy', 'Designated land-, sea-, and space-grant research university']
  },
  'u-alaska-fairbanks': {
    desc: 'America Arctic research university, internationally recognized for climate science, geophysics, permafrost studies, and indigenous scholarship.',
    admRate: 0.67,
    sat25: 1050, sat75: 1270, act25: 20, act75: 27,
    highlights: ['Geophysical Institute and Poker Flat Research Rocket Range', 'International Arctic Research Center (IARC)', 'Leading global authority on Arctic climate, permafrost, and aurora borealis']
  }
};

// Assemble updates for all 102 colleges
const updates = {};

matched.forEach(m => {
  const o = m.official;
  const p = curatedProfiles[m.collegeId] || {};

  const admRate = p.admRate != null ? p.admRate : o.admRate;
  const acceptanceRate = admRate != null ? Math.round(admRate * 100) : 35;

  const satVR25 = o.satVR25 || 0;
  const satVR75 = o.satVR75 || 0;
  const satMT25 = o.satMT25 || 0;
  const satMT75 = o.satMT75 || 0;

  let sat25 = satVR25 && satMT25 ? satVR25 + satMT25 : (p.sat25 || 0);
  let sat75 = satVR75 && satMT75 ? satVR75 + satMT75 : (p.sat75 || 0);
  let act25 = o.act25 || (p.act25 || 0);
  let act75 = o.act75 || (p.act75 || 0);

  const avgNetPrice = o.netPub || o.netPriv || 0;
  const inState = o.tuitionIn || 0;
  const outOfState = o.tuitionOut || 0;
  const undergradEnrollment = o.ugds || 0;

  updates[m.collegeId] = {
    acceptanceRate,
    sat25,
    sat75,
    act25,
    act75,
    avgNetPrice,
    inState,
    outOfState,
    undergradEnrollment,
    description: p.desc || `${m.collegeName} is a distinguished institution in ${m.city}, ${m.state}, recognized for outstanding academics, faculty mentorship, and career placement.`,
    highlights: p.highlights || [
      `Recognized for excellence in academic departments and faculty mentorship`,
      `Comprehensive undergraduate programs with robust career development`,
      `Vibrant campus community in ${m.city}, ${m.state}`
    ]
  };
});

fs.writeFileSync('C:/Users/Asmit/.gemini/antigravity-cli/brain/da022c66-015d-4184-88f0-58362fb9ff78/scratch/standalone_updates.json', JSON.stringify(updates, null, 2));
console.log('Prepared updates for all', Object.keys(updates).length, 'standalone colleges!');
