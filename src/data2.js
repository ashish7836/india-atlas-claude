// ===== Expansion pack (Dec 12, 2026): defence, tech, corridors, metro lines, chip details =====
// Remove superseded point (replaced by a drawn corridor below)
for (let i = P.length - 1; i >= 0; i--) if (P[i][0] === "Mumbai–Pune–Hyderabad High-Speed Rail") P.splice(i, 1);

// ---- Chip project detail overrides (figures as approved by the Union Cabinet) ----
const OVR = {
 "CG Semi OSAT (CG Power–Renesas–Stars), Sanand":["Outsourced assembly and test unit for automotive, industrial and consumer chips. Pilot line running since 2025; chips are packaged here for Renesas and Stars Microelectronics designs.","Investment: ~₹7,600 cr · ~15 mn chips/day planned"],
 "Kaynes Semicon OSAT, Sanand":["Packaging and test plant for power, automotive and industrial chips, inaugurated March 2026. It is one of five ISM projects in commercial production as of September 2026.","Investment: ~₹3,300 cr · ~6.3 mn chips/day planned"],
 "Tata Semiconductor Assembly & Test, Jagiroad":["Large indigenous OSAT for wire-bond, flip-chip and advanced packaging, the first ISM project outside the Gujarat corridor.","Investment: ~₹27,000 cr · ~48 mn chips/day planned"],
 "HCL–Foxconn OSAT, Jewar (YEIDA)":["Joint venture OSAT making display-driver chips for phones, laptops and TVs, next to Noida International Airport.","Investment: ~₹3,700 cr · ~20,000 wafers/month · ~36 mn display driver chips/month"],
 "SiCSem Silicon-Carbide Fab, Bhubaneswar":["India's first commercial compound-semiconductor (silicon carbide) fab and packaging unit, at Info Valley. Approved August 2025 with UK's Clas-SiC technology partnership.","Investment: ~₹2,066 cr · ~60,000 SiC wafers/yr"],
 "3D Glass Solutions Advanced Packaging, Bhubaneswar":["Glass-substrate advanced packaging and embedded-component unit, the first of its kind in India. Approved August 2025.","Investment: ~₹1,943 cr · ~69,000 glass panels/yr"],
 "CDIL Discrete Semiconductor Expansion, Mohali":["Continental Device India's expansion for discrete power devices (MOSFETs, IGBTs, diodes, transistors). Approved August 2025.","Investment: ~₹117 cr · ~158 mn units/yr"],
 "Crystal Matrix GaN Micro-LED Fab, Dholera":["India's first commercial GaN-based mini/micro-LED display fab with ATMP, approved on 5 May 2026 as one of the last two ISM 1.0 projects.","Investment: ~₹3,068 cr (with Suchi: ₹3,936 cr) · 1,600 jobs approx."]
};
for (const p of P) if (OVR[p[0]]) { p[6] = OVR[p[0]][0]; p[7] = OVR[p[0]][1]; }
// Namo Bharat is now fully operational (Delhi–Ghaziabad–Meerut, 82 km, Feb 2026)
for (const p of P) if (p[0].startsWith("Namo Bharat RRTS")) { p[2]="op"; p[6]="India's first regional rapid rail (160 km/h). The 82 km Delhi–Ghaziabad–Meerut corridor became fully operational in February 2026. The Delhi–Gurugram–SNB and Delhi–Panipat–Karnal corridors are next."; }

P.push(
// ---------- SEMICONDUCTORS: the 12th ISM project ----------
["ASIP Technologies OSAT (with APACT, Korea)","semi","uc",13.55,79.98,"Andhra Pradesh","Packaging and test unit for mobile, automotive and consumer chips, approved August 2025 as the first ISM project in Andhra Pradesh. Exact site approximate.","Investment: ~₹468 cr · ~96 mn units/yr"],
["Sri City Electronics Cluster","semi","op",13.55,79.99,"Andhra Pradesh","Established industrial township with a dense electronics, appliance and component cluster, close to Chennai and Krishnapatnam port.","Area: ~10,000 acres"],

// ---------- DEFENCE ----------
["UPDIC Lucknow Node · BrahMos Integration & Testing Facility","def","op",26.75,80.80,"Uttar Pradesh","The jewel of the UP Defence Industrial Corridor. The BrahMos integration and testing facility was inaugurated on 11 May 2025 and its first batch of missiles was flagged off in October 2025. BrahMos-NG production is reported to be planned here for 2027–28.","Investment: ~₹300 cr · up to ~100 missiles/yr"],
["UPDIC Kanpur Node (ammunition & missile complexes)","def","part",26.40,80.22,"Uttar Pradesh","The largest-investment node of the UP corridor, home to ordnance factories and private ammunition and missile plants, including Adani Defence's planned ₹3,000 cr+ complex.","UPDIC proposals: ~₹33,900 cr across 6 nodes"],
["UPDIC Aligarh Node","def","part",27.85,78.10,"Uttar Pradesh","Hosts private units, including an electronic-warfare design and manufacturing facility by Amitec Electronics and a second phase of land allotment.","Node of UPDIC"],
["UPDIC Jhansi Node","def","part",25.48,78.60,"Uttar Pradesh","Bundelkhand node on ~1,000 ha, with nearly half of the land allotted.","Node of UPDIC"],
["UPDIC Agra Node","def","prop",27.15,77.95,"Uttar Pradesh","Node of the UP Defence Industrial Corridor, with land development under way.","Node of UPDIC"],
["UPDIC Chitrakoot Node","def","prop",25.20,80.85,"Uttar Pradesh","Bundelkhand node that has progressed more slowly than nodes with existing industry.","Node of UPDIC"],
["TNDIC Chennai Node","def","part",13.05,80.10,"Tamil Nadu","Chennai node of the Tamil Nadu Defence Industrial Corridor (TIDCO is the nodal agency), anchored by Avadi vehicle and ordnance factories.","TNDIC: 5 nodes · MoUs with 53 industries (2023)"],
["TNDIC Hosur Node","def","part",12.74,77.83,"Tamil Nadu","Hosur node of the TN Defence Industrial Corridor, close to Bengaluru's aerospace supply chain.","Node of TNDIC"],
["TNDIC Salem Node","def","prop",11.66,78.15,"Tamil Nadu","Salem node (steel, machining) of the TN Defence Industrial Corridor.","Node of TNDIC"],
["TNDIC Coimbatore Node","def","part",11.02,76.96,"Tamil Nadu","Coimbatore node with a precision-engineering and foundry base for defence and aerospace parts.","Node of TNDIC"],
["TNDIC Tiruchirappalli Node","def","part",10.80,78.70,"Tamil Nadu","Tiruchirappalli node, home to the Ordnance Factory Tiruchirappalli and BHEL.","Node of TNDIC"],
["Private Defence Manufacturing Complex, Shirdi","def","op",19.77,74.48,"Maharashtra","Private-sector defence manufacturing complex inaugurated on 23 May 2026 by the Defence Minister and Maharashtra's Chief Minister. India's first 300 km Universal Rocket Launching System was flagged off at the event.","Private sector complex"],
["HAL Nashik (Ozar) – Su-30MKI & Tejas Mk1A lines","def","op",20.12,73.93,"Maharashtra","HAL's fighter production base, building Su-30MKI and a second Tejas Mk1A line. Tejas Mk1A has entered series production.","Fighter aircraft"],
["HAL Bengaluru Complex – Tejas, LCH Prachand","def","op",12.96,77.66,"Karnataka","HAL's main aircraft and helicopter complex (Tejas, LCH Prachand with 156 ordered for ~₹62,700 cr, ALH). Reliance on imported GE F404 engines remains a constraint.","LCH order: 156 units · ~₹62,700 cr"],
["Mazagon Dock Shipbuilders, Mumbai","def","op",18.96,72.84,"Maharashtra","Builds destroyers, frigates and Scorpène-class submarines for the Navy.","Naval shipyard"],
["GRSE Shipyard, Kolkata","def","op",22.54,88.30,"West Bengal","Builds frigates, corvettes and fleet auxiliaries for the Navy and Coast Guard.","Naval shipyard"],
["Visakhapatnam Naval Dockyard & Eastern Naval Command","def","op",17.69,83.29,"Andhra Pradesh","Eastern Naval Command headquarters and dockyard.","Naval base"],
["Project Seabird – INS Kadamba, Karwar","def","uc",14.82,74.12,"Karnataka","Naval base on the west coast, being expanded in Phase II.","Naval base"],
["Abdul Kalam Island Missile Test Range","def","op",20.76,87.08,"Odisha","DRDO's missile test launch complex (Agni, Prithvi, Akash, BrahMos tests).","DRDO range"],
["Integrated Test Range, Chandipur","def","op",21.44,87.07,"Odisha","DRDO test range for missiles and rockets.","DRDO range"],
["Bharat Dynamics Limited, Hyderabad (Kanchanbagh & Bhanur)","def","op",17.31,78.50,"Telangana","Missile manufacturing (Akash, Astra, Konkurs and others), with new unit expansions.","Missile production"],
["MIHAN, Nagpur – Aerospace & Defence cluster","def","uc",21.00,79.00,"Maharashtra","Multi-modal hub and SEZ with an aerospace cluster. A Dassault–Reliance Falcon 2000 jet assembly line is planned here.","Aerospace SEZ"],
["Solar Industries Explosives & Ammunition Cluster, Nagpur","def","op",21.12,79.02,"Maharashtra","Large private explosives and ammunition cluster that supplies Indian and export defence demand.","Private sector"],

// ---------- TECH CITIES & HUBS ----------
["Hyderabad HITEC City–Financial District","tech","op",17.43,78.37,"Telangana","India's largest cluster of global capability centres (GCCs) and tech campuses, including Microsoft, Google, Amazon and Apple offices.","IT & GCC hub"],
["Bengaluru Whitefield–Outer Ring Road Tech Belt","tech","op",12.96,77.72,"Karnataka","India's biggest tech corridor, served by the Yellow Line and the upcoming airport metro.","IT & startup hub"],
["Electronic City, Bengaluru","tech","op",12.84,77.67,"Karnataka","India's first large electronics and IT township.","Electronics hub"],
["Hinjewadi Rajiv Gandhi Infotech Park, Pune","tech","op",18.59,73.74,"Maharashtra","Large IT park now served by the under-construction Pune Metro Line 3.","IT hub"],
["OMR–Siruseri IT Corridor, Chennai","tech","op",12.90,80.23,"Tamil Nadu","Chennai's IT expressway with a growing data-centre cluster.","IT hub"],
["Gurugram Cyber City & Noida Sector 62","tech","op",28.49,77.09,"Haryana / Uttar Pradesh","NCR's primary corporate and tech belts.","IT & GCC hub"],
["Technopark, Thiruvananthapuram & Infopark, Kochi","tech","op",8.55,76.88,"Kerala","Kerala's IT parks, with Infopark Kochi (10.0°N, 76.36°E) the second centre.","IT hubs"],
["Genome Valley, Hyderabad","tech","op",17.60,78.60,"Telangana","Life-sciences and biotech cluster.","Biotech hub"],
["Mohali IT City & Tricity Tech Hub","tech","op",30.70,76.70,"Punjab","Semiconductor-linked IT cluster around SCL Mohali and the CDIL expansion.","IT hub"],
["Hosur Greenfield Airport & Tech City","tech","prop",12.72,77.85,"Tamil Nadu","Proposed greenfield airport for Hosur to serve its electronics and EV cluster; sits beside Tata Electronics' campus.","Proposed"],
["Navi Mumbai Aerotropolis & Knowledge Corridor","tech","uc",19.03,73.07,"Maharashtra","Business, data-centre and logistics districts around the new Navi Mumbai airport.","Airport-led city"],
["Hyderabad Pharma City","tech","prop",17.20,78.55,"Telangana","Planned pharma manufacturing city near Mucherla, linked to Bharat Future City.","Proposed"],
["Mahindra World City Chennai","tech","op",12.77,79.97,"Tamil Nadu","Integrated business city and SEZ in the Chennai–Bengaluru corridor.","SEZ"],

// ---------- METRO LINES (line-level) ----------
["Mumbai Metro Line 3 (Aqua): Colaba–Bandra–SEEPZ","metro","op",19.00,72.84,"Maharashtra","India's first fully underground metro in Mumbai, now complete end to end, including the Acharya Atre Chowk and Colaba extension.","~33.5 km · 27 stations"],
["Mumbai Metro Line 2B: DN Nagar–Mankhurd","metro","part",19.05,72.92,"Maharashtra","The Mandale–Chembur stretch was inaugurated in August 2026; remaining stretches are being completed.","Line 2B"],
["Mumbai Metro Line 9: Dahisar–Mira Bhayandar","metro","part",19.28,72.86,"Maharashtra","Elevated line to the north, commissioned in phases.","Line 9"],
["Mumbai Metro Lines 4/4A: Wadala–Kasarvadavali–Gaimukh","metro","uc",19.20,72.97,"Maharashtra","Major east–west line across Thane with new indigenous rolling stock.","Line 4"],
["Mumbai Metro Line 5: Thane–Bhiwandi–Kalyan","metro","uc",19.25,73.08,"Maharashtra","Connects Thane with Bhiwandi and Kalyan.","Line 5"],
["Mumbai Metro Line 6: Swami Samarth Nagar–Vikhroli","metro","uc",19.12,72.90,"Maharashtra","Link between the western and eastern suburbs.","Line 6"],
["Navi Mumbai Metro Line 1","metro","op",19.03,73.04,"Maharashtra","CIDCO's Belapur–Pendhar line, with further lines to the new airport approved.","Navi Mumbai"],
["Delhi Metro Phase 4 – Pink Line Extension: Majlis Park–Maujpur","metro","part",28.72,77.20,"Delhi","The 12.3 km stretch was reported inaugurated in August 2026, completing the Pink Line ring.","12.3 km"],
["Delhi Metro Phase 4 – Magenta Line Extension: Janakpuri West–RK Ashram Marg","metro","part",28.62,77.10,"Delhi","The Deepali Chowk–Majlis Park stretch opened in August 2026; remaining stretches are in progress.","~28.9 km"],
["Delhi Metro Phase 4 – Golden Line: Aerocity–Tughlakabad","metro","uc",28.52,77.22,"Delhi","New south Delhi corridor.","~23.6 km"],
["Delhi–Panipat–Karnal RRTS","metro","prop",29.40,77.00,"Delhi / Haryana","State approval was granted in March 2026 for the third RRTS corridor, extending Namo Bharat north.","Planned RRTS"],
["Bengaluru Metro Yellow Line (RV Road–Bommasandra)","metro","op",12.87,77.65,"Karnataka","Opened in 2025 with indigenous driverless-ready rolling stock, serving Electronic City.","~19 km"],
["Bengaluru Metro Pink Line (Kalena Agrahara–Nagawara)","metro","uc",12.95,77.60,"Karnataka","Underground and elevated line crossing central Bengaluru.","~21 km"],
["Bengaluru Metro Blue Line (Silk Board–KR Puram–Airport)","metro","uc",13.05,77.65,"Karnataka","Airport link serving the ORR tech belt.","~58 km"],
["Bengaluru Metro Phase 3 (Orange Line)","metro","prop",12.98,77.55,"Karnataka","West and north corridors, including a proposed double-decker section.","~44 km"],
["Chennai Metro Phase 2 – Line 4 (Lighthouse–Poonamallee)","metro","part",13.03,80.15,"Tamil Nadu","Driverless operations launched on Corridor 4.","~26 km"],
["Chennai Metro Phase 2 – Lines 3 & 5","metro","uc",13.05,80.20,"Tamil Nadu","Madhavaram–SIPCOT and Madhavaram–Sholinganallur lines.","~93 km combined"],
["Chennai Metro Poonamallee–Sunguvarchatram Extension","metro","prop",12.95,79.95,"Tamil Nadu","State approval was granted in August 2026.","Extension"],
["Kolkata Metro Orange Line (New Garia–Airport)","metro","part",22.52,88.40,"West Bengal","Expected to be fully operational by December 2026. The East–West Metro, India's first under-river line, is fully operational.","~32 km"],
["Kolkata Metro Purple Line (Joka–Esplanade)","metro","part",22.50,88.30,"West Bengal","Southern corridor under construction in sections.","~16.7 km"],
["Visakhapatnam Metro","metro","prop",17.72,83.30,"Andhra Pradesh","Proposed metro for Vizag, linked to the new Bhogapuram airport.","Proposed"],
["Vijayawada Metro","metro","prop",16.51,80.62,"Andhra Pradesh","Proposed metro to serve the Amaravati capital region.","Proposed"],
["Bhubaneswar Metro","metro","prop",20.30,85.82,"Odisha","Proposed metro for the capital and Info Valley.","Proposed"],
["Jaipur Metro Phase 1B","metro","uc",26.92,75.79,"Rajasthan","Extension of the existing line.","Extension"]
);

LINES.push(
// ---------- INDUSTRIAL CORRIDORS ----------
["Delhi–Mumbai Industrial Corridor (DMIC)","corr","part",[[28.55,77.55],[27.6,76.0],[26.45,74.64],[24.17,72.43],[23.0,72.6],[22.3,73.18],[21.2,73.0],[19.95,72.9],[18.95,72.95]],"6 states","The spine of 11 industrial nodes along the Western Dedicated Freight Corridor, including Dholera, Shendra-Bidkin (AURIC), Vikram Udyogpuri, Greater Noida and Khushkhera-Bhiwadi-Neemrana.","Length: ~1,500 km · NICDC"],
["Amritsar–Kolkata Industrial Corridor (AKIC)","corr","part",[[31.63,74.87],[30.9,75.85],[29.96,77.55],[28.15,77.85],[26.45,80.33],[25.43,81.85],[25.3,83.0],[24.9,84.1],[23.8,86.4],[22.57,88.36]],"7 states","Built along the Eastern Dedicated Freight Corridor, with nodes at Rajpura-Patiala, Agra, Prayagraj, Gaya and more (several approved as NICDP smart cities in 2024).","Length: ~1,840 km"],
["Chennai–Bengaluru Industrial Corridor (CBIC)","corr","part",[[14.25,80.08],[13.55,79.99],[13.08,80.27],[12.95,79.5],[12.9,78.5],[12.97,77.6],[13.34,77.1]],"AP / TN / Karnataka","Industrial corridor with nodes at Krishnapatnam, Tumakuru and Ponneri, linking the Chennai and Bengaluru electronics clusters.","CBIC · Krishnapatnam & Tumakuru nodes"],
["Visakhapatnam–Chennai Industrial Corridor (VCIC)","corr","part",[[17.69,83.3],[16.98,82.25],[16.5,80.65],[15.5,80.05],[14.25,80.08],[13.08,80.27]],"Andhra Pradesh / Tamil Nadu","East-coast corridor with nodes including Kopparthy and Orvakal.","VCIC"],
["Bengaluru–Mumbai Economic Corridor (BMEC)","corr","prop",[[12.97,77.6],[14.4,75.9],[15.4,75.0],[17.0,74.3],[18.52,73.85],[19.0,72.95]],"Karnataka / Maharashtra","Proposed corridor through Tumakuru, Dharwad and Pune.","Proposed"],
["UP Defence Industrial Corridor (UPDIC)","corr","part",[[26.75,80.8],[26.4,80.22],[25.48,78.6],[27.15,77.95],[27.85,78.1]],"Uttar Pradesh","Links Lucknow, Kanpur, Jhansi, Agra and Aligarh, with Chitrakoot as a sixth node. The Defence Minister has said over ₹34,000 cr of investment has been made across its nodes.","6 nodes · launched 2018 (indicative route)"],
["Tamil Nadu Defence Industrial Corridor (TNDIC)","corr","part",[[13.05,80.1],[12.74,77.83],[11.66,78.15],[11.02,76.96],[10.8,78.7]],"Tamil Nadu","Five nodes: Chennai, Hosur, Salem, Coimbatore and Tiruchirappalli (indicative route).","5 nodes · TIDCO"],

// ---------- NEW & PROPOSED HIGH-SPEED RAIL CORRIDORS (indicative routes) ----------
["Mumbai–Pune–Hyderabad High-Speed Rail","rail","prop",[[19.07,72.87],[18.52,73.86],[17.68,75.9],[17.39,78.49]],"Maharashtra / Telangana","Two corridors (Mumbai–Pune and Pune–Hyderabad) sanctioned in the 2026 Budget. Route is indicative.","Sanctioned 2026"],
["Delhi–Varanasi High-Speed Rail","rail","prop",[[28.61,77.21],[27.18,78.0],[26.45,80.33],[26.85,80.95],[26.8,82.2],[25.32,83.0]],"Delhi–UP","Proposed bullet-train corridor with an indicative route.","Proposed"],
["Delhi–Ahmedabad High-Speed Rail","rail","prop",[[28.61,77.21],[26.9,75.8],[26.45,74.64],[24.58,73.7],[23.03,72.58]],"Delhi–Rajasthan–Gujarat","Proposed corridor with an indicative route.","Proposed"],
["Mumbai–Nagpur High-Speed Rail","rail","prop",[[19.07,72.87],[19.88,75.34],[20.93,77.75],[21.15,79.09]],"Maharashtra","Proposed corridor along the Samruddhi Mahamarg belt. Indicative route.","Proposed"],
["Delhi–Amritsar High-Speed Rail","rail","prop",[[28.61,77.21],[29.96,76.88],[30.9,75.85],[31.63,74.87]],"Delhi–Haryana–Punjab","Proposed corridor with an indicative route.","Proposed"],
["Chennai–Bengaluru–Mysuru High-Speed Rail","rail","prop",[[13.08,80.27],[12.97,77.6],[12.3,76.64]],"Tamil Nadu / Karnataka","Proposed corridor with an indicative route.","Proposed"],
["Varanasi–Howrah High-Speed Rail","rail","prop",[[25.32,83.0],[24.9,84.1],[23.8,86.4],[22.58,88.34]],"UP–Bihar–Jharkhand–WB","Proposed corridor with an indicative route.","Proposed"],

// ---------- NEW EXPRESSWAYS ----------
["Ahmedabad–Dholera Expressway","road","part",[[23.0,72.6],[22.6,72.4],[22.25,72.19]],"Gujarat","Expressway linking Ahmedabad with the Dholera smart city and airport.","Length: ~109 km"],
["Purvanchal Expressway (Lucknow–Ghazipur)","road","op",[[26.85,81.15],[26.55,81.8],[26.3,82.5],[25.75,83.35]],"Uttar Pradesh","Operational since 2021; a key node for the UP defence corridor's logistics.","Length: 341 km"],
["Bundelkhand Expressway (Chitrakoot–Etawah)","road","op",[[25.2,80.85],[25.9,80.2],[26.5,79.5],[26.78,79.02]],"Uttar Pradesh","Operational since 2022, linking Bundelkhand to the Agra–Lucknow Expressway.","Length: 296 km"],
["Gorakhpur Link Expressway","road","op",[[26.07,83.18],[26.4,83.1],[26.75,83.37]],"Uttar Pradesh","Four-lane link from Salarpur (Azamgarh) to Jaitpur (Gorakhpur).","Length: 91 km"],
["Lucknow–Kanpur Expressway","road","part",[[26.85,80.95],[26.6,80.65],[26.45,80.35]],"Uttar Pradesh","Expressway between the two largest UP defence-corridor nodes.","Length: ~63 km"],
["Bengaluru–Vijayawada Expressway","road","uc",[[13.0,77.7],[14.47,78.82],[15.8,78.05],[16.3,80.0],[16.5,80.65]],"Karnataka / Andhra Pradesh","Greenfield corridor linking Bengaluru with Amaravati/Vijayawada via Kadapa. Route is indicative.","Length: ~340 km"],
["Surat–Chennai Expressway","road","uc",[[21.17,72.83],[20.0,73.79],[19.1,74.74],[17.67,75.9],[15.83,78.04],[14.47,78.82],[13.63,79.4],[13.08,80.27]],"Gujarat–Maharashtra–Karnataka–AP–TN","One of India's longest planned expressways, linking the west and east coasts. Sections are being built in packages; route is indicative.","Length: ~1,270 km"],
["Amritsar–Jamnagar Expressway","road","uc",[[31.63,74.87],[29.9,73.9],[28.0,73.3],[26.3,73.0],[24.5,72.2],[23.7,70.8],[22.47,70.06]],"Punjab–Rajasthan–Gujarat","Western corridor from Punjab to the Gujarat coast. Route is indicative.","Under construction"],
["Nagpur–Goa Shaktipeeth Expressway","road","prop",[[21.15,79.09],[20.4,78.1],[19.5,76.8],[18.7,75.7],[17.7,74.9],[16.7,74.25],[15.5,73.85]],"Maharashtra / Goa","Proposed 800 km-class expressway through western Maharashtra, with alignment disputes in places. Route is indicative.","Proposed"],
["Arunachal Frontier Highway","road","uc",[[27.26,92.4],[27.7,92.1],[28.1,93.2],[28.6,94.2],[28.99,94.9],[28.2,96.2],[27.1,96.8]],"Arunachal Pradesh","Strategic border highway along the McMahon line, being built in sections. Route is indicative.","Length: ~1,840 km"]
);
