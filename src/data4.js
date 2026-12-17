// ---- data4: ocean, shipbuilding, rail/RRTS/HSR, AI, minerals, EV, hydrogen, nuclear, textiles, tourism, water ----
const addP=(n,c,s,la,lo,st,d,f)=>P.push([n,c,s,la,lo,st,d,f]);
const addL=(n,c,s,path,st,d,f)=>LINES.push([n,c,s,path,st,d,f]);

/* ---------- recategorise existing rows into the new, finer sectors ---------- */
for(const p of P.concat(LINES)){
  const n=p[0];
  if(p[1]==="rail"&&/High-Speed/.test(n))p[1]="hsr";
  if(/RRTS/.test(n))p[1]="rrts";
  if(/^(NTPC Green Hydrogen|AM Green)/.test(n))p[1]="h2";
  if(/^(Ola Cell|Agratas)/.test(n))p[1]="ev";
  if(/^Gulf of Mannar/.test(n))p[1]="ocean";
  if(/^(Kudankulam|PFBR|RAPP|Gorakhpur Haryana|Kaiga|Mahi Banswara|Chutka|Kovvada|Jaitapur)/.test(n))p[1]="nuc";
  if(/^(Polavaram|Ken–Betwa)/.test(n))p[1]="water";
  if(/^(Google AI Hub|Reliance AI Data|Yotta)/.test(n))p[1]="ai";
  if(/^(Cochin Shipyard|Mazagon Dock|GRSE)/.test(n))p[1]="ship";
  if(/^National Maritime Heritage/.test(n))p[1]="tour";
}

/* ---------- OCEAN & BLUE ECONOMY ---------- */
addP("Samudrayaan – MATSYA-6000 Manned Submersible (NIOT)","ocean","uc",12.95,80.22,"Tamil Nadu","India's first crewed deep-sea submersible, built by the National Institute of Ocean Technology in Chennai under the Deep Ocean Mission. It is designed to carry three aquanauts to 6,000 m in a titanium personnel sphere.","Uncrewed open-ocean trial to 503 m in the Bay of Bengal announced on 11 Dec 2026; crewed 500 m dives, then the 6,000 m dive, are targeted for 2027–28.");
addP("Polymetallic Nodule Licence Area, Central Indian Ocean Basin","ocean","prop",-10.0,76.0,"Indian Ocean (offshore)","India holds an International Seabed Authority exploration licence for nickel-, cobalt- and copper-bearing polymetallic nodules in the Central Indian Ocean Basin. Position shown is approximate.","Exploration and technology testing only; no commercial seabed mining has begun.");
addP("Gujarat Offshore Wind Zone (Saurashtra coast)","ocean","prop",20.8,71.1,"Offshore (Gujarat)","First 500 MW offshore wind project supported by viability gap funding. The first tender was cancelled in 2025 for lack of bids and a revised round was announced; no offshore wind capacity has been commissioned in India yet.","₹7,453 crore VGF approved for 1 GW (500 MW each off Gujarat and Tamil Nadu). Site position approximate.");
addP("KG-D6 Deepwater Gas Fields (Reliance–bp)","ocean","op",16.0,82.7,"Offshore (Andhra Pradesh)","Deepwater gas development in the Krishna–Godavari basin by Reliance and bp, brought on stream in stages (R-Cluster, Satellites Cluster and MJ).","One of India's deepest offshore developments; position approximate.");
addP("Mumbai High & Bassein Offshore Fields (ONGC)","ocean","op",19.4,71.3,"Offshore (Maharashtra)","India's oldest and biggest producing offshore region, under long-running redevelopment and enhanced-recovery investment by ONGC.","Discovered 1974, first oil 1976. Position approximate.");
addP("Andaman Sea Deepwater Gas Frontier (ONGC)","ocean","prop",11.7,94.2,"Offshore (Andaman & Nicobar)","A 2024 gas discovery in the Andaman Sea opened a new frontier basin; appraisal and further exploration are under way.","Exploration stage; position approximate.");
addP("INCOIS Tsunami Early Warning Centre, Hyderabad","ocean","op",17.46,78.37,"Telangana","Hosts India's tsunami and ocean-state forecasting services for the Indian Ocean region, part of the Ministry of Earth Sciences ocean observation network.","Operational ocean-services hub.");
addP("Kavaratti Low-Temperature Thermal Desalination Plant","ocean","op",10.56,72.64,"Lakshadweep","Pioneering plant that makes drinking water from the temperature gap between surface and deep seawater. A reference for ocean-thermal technology on the islands.","Demonstration-scale plant operating on Kavaratti.");
addL("Kochi–Lakshadweep Submarine Optical Fibre Cable","ocean","op",[[9.97,76.24],[10.25,74.9],[10.57,72.64]],"Kerala – Lakshadweep","Undersea fibre link that brings high-speed internet to the Lakshadweep islands from the mainland.","Commissioned in the 2023–24 period; route indicative.");
addL("Chennai–Andaman & Nicobar Submarine Cable (CANI)","ocean","op",[[13.08,80.3],[12.6,84.0],[11.67,92.74]],"Tamil Nadu – Andaman & Nicobar","Undersea optical-fibre cable linking Chennai with Port Blair and other Andaman & Nicobar islands.","About 2,300 km, commissioned in 2020; route indicative.");

/* ---------- SHIPBUILDING ---------- */
addP("Thoothukudi Greenfield Shipbuilding Cluster","ship","prop",8.8,78.2,"Tamil Nadu","One of five greenfield clusters with in-principle approval under the Shipbuilding Development Scheme. A mega shipyard with Korean participation is planned, with HD Hyundai named as anchor investor.","About 2,050 acres and 2.4 km of waterfront (DG Shipping). Part of the ₹69,725 crore shipbuilding and maritime package.");
addP("Dugarajapatnam Greenfield Shipbuilding Cluster","ship","prop",13.92,80.18,"Andhra Pradesh","Greenfield shipbuilding cluster with in-principle approval; special purpose vehicle formed by the Andhra Pradesh Maritime Board and Visakhapatnam Port Authority.","About 3,488 acres and 2.1 km of waterfront, the largest of the five clusters.");
addP("Kuchhadi (Porbandar) Greenfield Shipbuilding Cluster","ship","prop",21.55,69.72,"Gujarat","Greenfield shipbuilding cluster with in-principle approval in Gujarat's Porbandar area, with a ship repair facility also announced in 2026.","About 2,000 acres and 2.7 km of waterfront.");
addP("Dighi Greenfield Shipbuilding Cluster","ship","prop",18.3,72.97,"Maharashtra","Greenfield shipbuilding cluster on the Raigad coast, next to the Dighi Port industrial area.","About 2,000 acres and 3.0 km of waterfront, the longest waterfront of the five clusters.");
addP("Kendrapara Greenfield Shipbuilding Cluster","ship","prop",20.4,86.75,"Odisha","Greenfield shipbuilding cluster on the Odisha coast with in-principle approval under the Shipbuilding Development Scheme.","About 2,000 acres and 2.5 km of waterfront.");
addP("Hindustan Shipyard Limited, Visakhapatnam","ship","op",17.69,83.29,"Andhra Pradesh","Central public-sector shipyard that builds and repairs naval and commercial vessels on the east coast.","Operating shipyard.");
addP("L&T Shipyard, Kattupalli","ship","op",13.3,80.34,"Tamil Nadu","Large private shipyard north of Chennai that builds naval, coast guard and research vessels. MATSYA-6000 wet trials were held here in early 2025.","Operating shipyard.");
addP("Swan Defence & Heavy Industries Shipyard, Pipavav","ship","op",20.92,71.5,"Gujarat","Large dry-dock shipyard at Pipavav on the Saurashtra coast, formerly Pipavav Defence.","Operating shipyard.");
addP("Goa Shipyard Limited, Vasco","ship","op",15.4,73.83,"Goa","Defence shipyard building patrol vessels and other craft for the Navy and Coast Guard.","Operating shipyard.");
addP("Alang–Sosiya Ship Recycling Yard","ship","op",21.4,72.2,"Gujarat","One of the world's largest ship-recycling yards, supporting the domestic steel and ship-repair supply chain.","Operating; upgrading to meet Hong Kong Convention standards.");

/* ---------- SPACE ---------- */
addP("Vikram Sarabhai Space Centre (VSSC), Thiruvananthapuram","space","op",8.53,76.88,"Kerala","ISRO's lead centre for launch-vehicle design and development, including the Gaganyaan human-rated launcher.","Operating ISRO centre.");
addP("U R Rao Satellite Centre & Bharatiya Antariksh Station (BAS) programme","space","uc",12.96,77.55,"Karnataka","ISRO's satellite centre in Bengaluru. India's own space station programme, Bharatiya Antariksh Station, is being developed from here and the human spaceflight programme.","Targets: first module (BAS-1) around 2028, full station by about 2035.");
addP("ISRO Propulsion Complex, Mahendragiri","space","op",8.3,77.5,"Tamil Nadu","Test centre for liquid and cryogenic engines and stages used by ISRO launch vehicles.","Operating ISRO centre.");
addP("IN-SPACe Headquarters, Ahmedabad","space","op",23.05,72.52,"Gujarat","Single-window agency that authorises and promotes private space companies, launch pads and ground stations.","Operational regulator and promoter.");

/* ---------- AI & SUPERCOMPUTING ---------- */
addP("Param Siddhi-AI Supercomputer, C-DAC Pune","ai","op",18.55,73.8,"Maharashtra","AI-focused supercomputer from C-DAC, part of the National Supercomputing Mission that has built PARAM systems for institutions across India.","Operating; part of the National Supercomputing Mission.");

/* ---------- HIGH-SPEED RAIL (budget 2026-27 corridors and stations) ---------- */
addL("Hyderabad–Bengaluru High-Speed Rail","hsr","prop",[[17.385,78.48],[15.83,78.04],[14.68,77.6],[13.83,77.49],[12.97,77.59]],"Telangana – Andhra Pradesh – Karnataka","One of seven new high-speed corridors announced in the Union Budget 2026-27, forming part of a southern high-speed triangle.","Indicative route. Journey time of about 2 hours quoted by the Railway Minister; no approved cost or timeline yet.");
addL("Hyderabad–Chennai High-Speed Rail","hsr","prop",[[17.385,78.48],[16.3,80.45],[15.5,80.05],[14.44,79.99],[13.08,80.27]],"Telangana – Andhra Pradesh – Tamil Nadu","Announced in the Union Budget 2026-27 as part of the South High-Speed Triangle linking Chennai, Bengaluru and Hyderabad.","Indicative route. About 2 hours 55 minutes quoted for the journey; no approved cost or timeline yet.");
addL("Varanasi–Siliguri High-Speed Rail","hsr","prop",[[25.32,83.0],[25.6,85.14],[25.78,87.47],[26.72,88.4]],"Uttar Pradesh – Bihar – West Bengal","Announced in the Union Budget 2026-27, extending the Delhi–Varanasi corridor eastwards towards the north-east gateway at Siliguri.","Indicative route; planning stage.");
addP("Bullet Train Station, Bandra Kurla Complex (Mumbai)","hsr","uc",19.066,72.868,"Maharashtra","Underground terminal of the Mumbai–Ahmedabad high-speed line, built deep below BKC.","Mumbai end of the 508 km corridor.");
addP("Sabarmati Multi-Modal Transport Hub (Ahmedabad)","hsr","uc",23.07,72.585,"Gujarat","Ahmedabad terminal of the bullet-train corridor, combined with metro, rail and bus connections.","Ahmedabad end of the 508 km corridor.");

/* ---------- RRTS / NAMO BHARAT ---------- */
addL("Delhi–Gurugram–SNB–Alwar Namo Bharat (RRTS)","rrts","prop",[[28.59,77.26],[28.46,77.03],[28.36,76.94],[28.21,76.79],[28.08,76.58],[27.99,76.38],[27.89,76.28],[27.57,76.61]],"Delhi – Haryana – Rajasthan","Second NCR regional rapid transit corridor. NCRTC lists a first phase of about 118 km to Neemrana and a total of about 198 km to Alwar. Reports for Delhi–Bawal and Bawal–Behror have been submitted.","Not yet cleared by the Union Cabinet as of Oct 2026. Delhi–Bawal journey time quoted at about 67 minutes.");
addL("Ghaziabad–Noida International Airport Namo Bharat","rrts","prop",[[28.67,77.45],[28.54,77.39],[28.47,77.5],[28.17,77.61]],"Uttar Pradesh","Proposed link between Ghaziabad and the new Noida International Airport at Jewar. A detailed project report has been prepared by NCRTC.","Proposal stage; route indicative.");
addL("Delhi–Faridabad–Ballabhgarh–Palwal RRTS","rrts","prop",[[28.6,77.25],[28.41,77.31],[28.34,77.32],[28.15,77.33]],"Delhi – Haryana","Identified in the NCR Functional Plan on Transport 2032 as a future regional rapid transit corridor.","Identified only; no approved project report.");
addL("Delhi–Bahadurgarh–Rohtak RRTS","rrts","prop",[[28.65,77.1],[28.69,76.93],[28.9,76.6]],"Delhi – Haryana","Identified in the NCR Functional Plan on Transport 2032 as a future regional rapid transit corridor.","Identified only; no approved project report.");
addL("Delhi–Shahdara–Baraut RRTS","rrts","prop",[[28.67,77.29],[28.75,77.28],[29.1,77.26]],"Delhi – Uttar Pradesh","Identified in the NCR Functional Plan on Transport 2032 as a future regional rapid transit corridor.","Identified only; no approved project report.");
addL("Ghaziabad–Khurja RRTS","rrts","prop",[[28.67,77.43],[28.4,77.85],[28.25,77.85]],"Uttar Pradesh","Identified in the NCR Functional Plan on Transport 2032 as a future regional rapid transit corridor.","Identified only; no approved project report.");
addL("Ghaziabad–Hapur RRTS","rrts","prop",[[28.67,77.43],[28.73,77.78]],"Uttar Pradesh","Identified in the NCR Functional Plan on Transport 2032 as a future regional rapid transit corridor.","Identified only; no approved project report.");
addL("Namo Bharat Rapid Rail: Bhuj–Ahmedabad","rrts","op",[[23.25,69.67],[23.08,70.13],[23.3,70.5],[23.12,72.04],[23.03,72.58]],"Gujarat","Intercity rapid rail service on the existing network, an early example of the Namo Bharat brand outside the NCR.","Operational since 2024; route indicative.");
addL("Namo Bharat Rapid Rail: Jaynagar–Patna","rrts","op",[[26.59,86.14],[26.16,85.9],[25.86,85.78],[25.69,85.21],[25.6,85.14]],"Bihar","Rapid rail service connecting north Bihar with Patna.","Operational in 2025; route indicative.");

/* ---------- RAILWAYS ---------- */
addL("Bilaspur–Manali–Keylong–Leh Rail Line","rail","prop",[[31.33,76.76],[32.24,77.19],[32.57,77.03],[34.16,77.58]],"Himachal Pradesh – Ladakh","Strategic Himalayan rail line surveyed to reach Leh through some of the highest tunnels and bridges in the world. The Bhanupli–Bilaspur section is under construction.","Only the lower section is under construction; full alignment is a long-term proposal.");
addL("Bengaluru Suburban Rail (K-RIDE)","rail","uc",[[12.99,77.65],[13.02,77.55],[13.1,77.5]],"Karnataka","Suburban rail network for Bengaluru planned in four corridors, with the Mallige (east–west) corridor shown here.","Under construction; completion dates have slipped.");
addP("Integral Coach Factory, Chennai (Vande Bharat)","rail","op",13.1,80.23,"Tamil Nadu","Builds Vande Bharat trains including the sleeper variant. As of September 2026 about 162 Vande Bharat, 2 Vande Bharat Sleeper and 72 Amrit Bharat trains were running.","Plan: 200 Vande Bharat, 100 Amrit Bharat and 50 Vande Metro trains by 2027-28.");
addP("New Delhi Railway Station Redevelopment","rail","uc",28.642,77.219,"Delhi","Planned large-scale redevelopment of the country's busiest station with new concourses and multi-modal links.","Reported to be under way; completion timelines have slipped repeatedly.");

/* ---------- METRO ---------- */
addP("Thane Integral Ring Metro","metro","prop",19.2,72.97,"Maharashtra","Approved ring metro of about 29 km around Thane, connecting with Mumbai Metro lines and Navi Mumbai.","Approved in 2024; construction ramping up.");
addP("Lucknow Metro Phase 1B","metro","prop",26.84,80.94,"Uttar Pradesh","Approved 11 km extension of Lucknow's metro to serve the railway station area and the north of the city.","Approved by the Union Cabinet in 2025.");
addP("Pune Metro Phase 2 (Khadakwasla–Kharadi and Nal Stop–Manik Baug)","metro","prop",18.5,73.84,"Maharashtra","Approved extensions adding new corridors to the Pune network.","Approved by the Union Cabinet in 2025.");

/* ---------- DEFENCE ---------- */
addP("Indo-Russian Rifles Plant, Korwa (Amethi)","def","op",26.28,81.62,"Uttar Pradesh","Factory set up to build AK-203 assault rifles in India under a joint venture, as part of the Uttar Pradesh defence corridor.","Operational; production is being ramped up.");
addP("Bharat Electronics Limited, Bengaluru","def","op",13.04,77.55,"Karnataka","India's leading defence electronics company, making radars, communications systems and missile electronics.","Operating public-sector company.");
addP("Heavy Vehicles Factory, Avadi","def","op",13.11,80.1,"Tamil Nadu","Builds main battle tanks, including the Arjun, and other armoured vehicles for the Army.","Operating ordnance factory, now under a corporate structure.");
addP("Mishra Dhatu Nigam (MIDHANI), Hyderabad","def","op",17.4,78.5,"Telangana","Specialist alloy maker for aerospace, defence and nuclear uses such as titanium and super-alloys.","Operating public-sector company.");

/* ---------- ELECTRIC VEHICLES, BATTERIES & SOLAR MANUFACTURING ---------- */
addP("VinFast EV Plant, Thoothukudi","ev","op",8.78,78.1,"Tamil Nadu","Vietnamese carmaker's first Indian plant, set up in the SIPCOT industrial park.","Commissioned in 2025.");
addP("Exide Energy Lithium-ion Cell Gigafactory, Bidadi","ev","uc",12.8,77.4,"Karnataka","Large cell factory on the outskirts of Bengaluru under the PLI scheme for advanced chemistry cells.","Under construction; phased start.");
addP("Amara Raja Giga Corridor, Divitipally","ev","uc",16.9,78.3,"Telangana","Battery cell and pack manufacturing campus near Hyderabad.","Under construction.");
addP("Adani Solar Manufacturing Complex, Mundra","ev","part",22.83,69.7,"Gujarat","Integrated solar manufacturing from polysilicon and wafers to cells and modules.","Capacity coming up in phases.");
addP("Tata Power Solar Cell & Module Plant, Tirunelveli","ev","op",8.72,77.7,"Tamil Nadu","Large integrated solar cell and module factory in southern Tamil Nadu.","Operating; one of India's largest solar cell plants.");

/* ---------- GREEN HYDROGEN ---------- */
addP("Green Hydrogen Hub, Deendayal Port (Kandla)","h2","prop",23.0,70.22,"Gujarat","One of three ports designated as green hydrogen hubs under the National Green Hydrogen Mission.","National Green Hydrogen Mission outlay: ₹19,744 crore.");
addP("Green Hydrogen Hub, Paradip Port","h2","prop",20.27,86.67,"Odisha","Port-based green hydrogen and ammonia hub under the National Green Hydrogen Mission.","Planning and early development stage.");
addP("Green Hydrogen Hub, V.O. Chidambaranar Port (Tuticorin)","h2","prop",8.75,78.2,"Tamil Nadu","Port-based green hydrogen and ammonia hub for export and industry under the National Green Hydrogen Mission.","Planning and early development stage.");
addP("ACME Green Ammonia Plant, Gopalpur","h2","uc",19.27,84.93,"Odisha","Large green ammonia project near Gopalpur port using renewable power and electrolysers.","Under development.");

/* ---------- NUCLEAR ---------- */
addP("BARC Trombay – Bharat Small Modular Reactor programme","nuc","prop",19.0,72.92,"Maharashtra","BARC is designing a 220 MW Bharat Small Modular Reactor, a 55 MW SMR and a high-temperature reactor for hydrogen. The 2025 SHANTI Act opens nuclear power to private participation.","Target: at least five small reactors by 2033; national goal of 100 GW nuclear by 2047.");
addP("High-Temperature Gas-Cooled Reactor for Hydrogen, Visakhapatnam","nuc","prop",17.7,83.3,"Andhra Pradesh","Planned small high-temperature reactor to produce hydrogen using nuclear heat, designed by BARC.","Demonstration reactor; built within about 60–72 months of sanction.");

/* ---------- CRITICAL MINERALS & MINING ---------- */
addP("IREL Rare Earth Complex, OSCOM Chhatrapur","mine","op",19.35,84.98,"Odisha","Rare-earth and beach-sand mineral processing complex of IREL, central to India's rare-earth magnet ambitions.","National Critical Mineral Mission and a rare-earth permanent magnet scheme launched in 2025.");
addP("IREL Rare Earths Division, Aluva","mine","op",10.1,76.35,"Kerala","IREL's rare-earth separation plant in Kerala processing monazite into rare-earth compounds.","Operating public-sector plant.");
addP("Salal–Haimana Lithium Inferred Resource, Reasi","mine","prop",33.1,74.85,"Jammu & Kashmir","Site where the Geological Survey of India reported an inferred lithium resource of about 5.9 million tonnes in 2023.","Early stage; inferred resource, not a proven reserve.");
addP("Kolar Gold Fields Tailings Re-mining","mine","prop",13.0,78.28,"Karnataka","Proposal to recover gold and other minerals from old mine dumps at the former Kolar Gold Fields.","Proposal stage.");
addP("Kutch Copper Smelter, Mundra","mine","part",22.84,69.7,"Gujarat","Large copper smelter and refinery at Mundra to cut dependence on imported refined copper.","First phase commissioned; expansion planned.");

/* ---------- TEXTILES (PM MITRA parks) ---------- */
addP("PM MITRA Park, Virudhunagar","tex","uc",9.55,77.95,"Tamil Nadu","One of seven integrated textile regions and apparel parks, announced to bring spinning, weaving, processing and garmenting into a single site.","Seven PM MITRA parks; scheme outlay about ₹4,445 crore. Position approximate.");
addP("PM MITRA Park, Warangal","tex","uc",17.95,79.7,"Telangana","Integrated textile park next to the Kakatiya Mega Textile Park.","Under development; position approximate.");
addP("PM MITRA Park, Navsari","tex","uc",21.0,72.95,"Gujarat","Integrated textile park near Navsari with plug-and-play facilities.","Under development; position approximate.");
addP("PM MITRA Park, Kalaburagi","tex","uc",17.33,76.83,"Karnataka","Integrated textile and apparel park in north Karnataka.","Under development; position approximate.");
addP("PM MITRA Park, Dhar (Bagh)","tex","uc",22.4,75.3,"Madhya Pradesh","Integrated textile park in western Madhya Pradesh, close to cotton-growing areas.","Under development; position approximate.");
addP("PM MITRA Park, Amravati","tex","uc",20.93,77.75,"Maharashtra","Integrated textile park in Vidarbha, a cotton belt.","Under development; position approximate.");
addP("PM MITRA Park, Lucknow (Hardoi)","tex","uc",27.4,80.1,"Uttar Pradesh","Integrated textile park in the Lucknow–Hardoi belt.","Under development; position approximate.");

/* ---------- TOURISM, CULTURE & SPORT ---------- */
addP("Statue of Unity & Ekta Nagar","tour","op",21.84,73.72,"Gujarat","World's tallest statue and the surrounding tourism township, with a growing visitor circuit.","Operational since 2018.");
addP("Ayodhya Dham: Ram Mandir, Airport and Station","tour","op",26.8,82.2,"Uttar Pradesh","Temple complex, a new airport and a redeveloped railway station that have made Ayodhya a major pilgrimage destination.","Temple consecrated in January 2024; surrounding works continue.");
addP("Kashi Vishwanath Corridor, Varanasi","tour","op",25.31,83.01,"Uttar Pradesh","Widened pilgrim corridor linking the Kashi Vishwanath temple to the Ganga ghats.","Opened in 2021.");
addP("Mahakal Lok Corridor, Ujjain","tour","op",23.18,75.77,"Madhya Pradesh","Large pilgrim corridor and public space around the Mahakaleshwar temple.","Phase 1 opened in 2022.");
addP("Kedarnath and Hemkund Sahib Ropeways","tour","uc",30.73,79.07,"Uttarakhand","Two approved ropeway projects: Sonprayag to Kedarnath and Govindghat to Hemkund Sahib, to cut multi-hour treks to minutes.","Approved in 2025; in construction or tendering.");
addP("Sardar Patel Sports Enclave, Ahmedabad (Olympics 2036 bid)","tour","prop",23.09,72.6,"Gujarat","Proposed sports hub around the Narendra Modi Stadium and being developed for major events including the 2030 Commonwealth Games, with a bid for the 2036 Olympics.","Olympic hosting is a stated bid; the host has not been chosen.");

/* ---------- WATER & IRRIGATION ---------- */
addP("Kaleshwaram Lift Irrigation Project","water","op",18.68,79.9,"Telangana","One of the largest lift irrigation systems in the world, moving Godavari water through a chain of barrages and pump houses.","Operating; long-term performance and cost remain debated.");
addP("Kosi–Mechi Link Project","water","prop",26.45,87.1,"Bihar","River link to carry Kosi water to the Mechi basin and add irrigation in north-east Bihar.","Funded under the Centre's irrigation programme; implementation stage.");
addP("Lakhwar Multipurpose Project","water","uc",30.53,77.9,"Uttarakhand","Storage dam on the Yamuna that will provide hydropower and drinking and irrigation water for several northern states.","Under construction; position approximate.");
addP("Chandikhol Strategic Petroleum Reserve (proposed expansion)","energy","prop",20.65,86.1,"Odisha","Proposed underground crude storage expansion to add to India's existing strategic reserves at Visakhapatnam, Mangaluru and Padur.","Proposal stage; expansion plans also cover Padur.");
addP("Dhamra LNG Terminal","energy","op",20.8,86.9,"Odisha","LNG import terminal in Odisha supplying eastern India's gas demand.","Operating.");
addP("Dibang Multipurpose Project","energy","uc",28.35,95.85,"Arunachal Pradesh","India's tallest dam project at about 278 m, with a 2,880 MW power station and flood moderation.","Under construction.");

/* ---------- PORTS ---------- */
addP("Gopalpur Port","port","part",19.26,84.97,"Odisha","Deep-draft port on the Odisha coast being expanded for dry bulk and containers.","Operating, expansion planned.");
addP("Dhamra Port","port","op",20.8,86.88,"Odisha","Deep-draft port for coal, iron ore and containers on the Odisha coast.","Operating.");
addP("Machilipatnam Port","port","uc",16.2,81.2,"Andhra Pradesh","New state-backed port on the Krishna delta coast.","Under construction.");
addP("Ramayapatnam Port","port","uc",15.03,80.1,"Andhra Pradesh","New port in Prakasam district, part of Andhra Pradesh's push to add ports and shipbuilding.","Under construction.");
addP("Kamarajar Port, Ennore (expansion)","port","part",13.26,80.33,"Tamil Nadu","Chennai-area major port with container and liquid-cargo expansion plans.","Operating; expansion under way.");

/* extra places for scope search */
[["Porbandar","district","Gujarat",21.64,69.6],["Amreli (Pipavav)","district","Gujarat",20.9,71.5],["Kavaratti (Lakshadweep)","district","Lakshadweep",10.57,72.64],["Kendrapara","district","Odisha",20.5,86.42],["Ganjam (Gopalpur)","district","Odisha",19.26,84.97],["Vizianagaram (Bhogapuram)","district","Andhra Pradesh",18.1,83.4],["Machilipatnam (Krishna)","district","Andhra Pradesh",16.18,81.14],["Prakasam (Ramayapatnam)","district","Andhra Pradesh",15.3,79.9],["Tirupati (Dugarajapatnam)","district","Andhra Pradesh",13.63,79.42],["Thiruvallur (Kattupalli)","district","Tamil Nadu",13.14,79.91],["Virudhunagar","district","Tamil Nadu",9.57,77.96],["Kalaburagi","district","Karnataka",17.33,76.83],["Amravati","district","Maharashtra",20.93,77.75],["Dhar","district","Madhya Pradesh",22.6,75.3],["Navsari","district","Gujarat",20.95,72.93],["Karnal","district","Haryana",29.69,76.99],["Panipat","district","Haryana",29.39,76.97],["Alwar","district","Rajasthan",27.55,76.6],["Meerut","city","Uttar Pradesh",28.98,77.7],["Kolar","district","Karnataka",13.14,78.13],["Reasi","district","Jammu & Kashmir",33.08,74.83]].forEach(p=>{if(!PLACES.some(q=>q[0]===p[0]))PLACES.push(p)});
