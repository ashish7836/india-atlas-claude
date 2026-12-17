// ---- data5: defence programmes & deals, startups, EV, redevelopment. Rows may carry a 9th element (tags) ----
// tags: deal | army | navy | iaf | startup | redev.  lat/lon null = not tied to one site (shown in lists and dashboard only)
const D5=(n,c,s,la,lo,st,d,f,t)=>P.push([n,c,s,la,lo,st,d,f,t||[]]);
const tagAs=(pre,...t)=>{for(const p of P.concat(LINES))if(p[0].startsWith(pre)){const i=p.length>=8&&Array.isArray(p[p.length-1])?p.length-1:p.length;p[i]=(p[i]||[]).concat(t)}};
for(const p of P.concat(LINES)){if(/^(Adani Solar Manufacturing|Tata Power Solar)/.test(p[0]))p[1]="energy"}
tagAs("Skyroot Infinity","startup");tagAs("Agnikul Rocket","startup");

/* ================= DEFENCE: programmes and deals ================= */
const NAT="National (Ministry of Defence)";
/* Air Force */
D5("Multi-Role Fighter Aircraft (MRFA): 114 Rafale","def","prop",null,null,NAT,"The largest fighter purchase India has proposed. The Defence Acquisition Council gave Acceptance of Necessity on 12 Feb 2026 for 114 Rafale under a government-to-government deal with France. Reports say 18 would be bought ready-built and about 96 made in India. It still needs Cabinet Committee on Security approval and a signed contract.","Reported cost about ₹3.25 lakh crore. With 36 Rafale in IAF service and 26 Rafale-M ordered for the Navy, the total would reach 176.",["deal","iaf"]);
D5("Medium Transport Aircraft (MTA): 60 aircraft","def","prop",null,null,NAT,"Replacement for the IAF's ageing An-32 fleet. The Defence Acquisition Council gave Acceptance of Necessity on 27 Mar 2026 and the Ministry issued the request for proposals on 12 Aug 2026. Aircraft must carry 18–30 tonnes and be assembled in India with an Indian partner.","About ₹1 lakh crore for 60 aircraft, with an option for more. Reported contenders include the Embraer C-390, Lockheed C-130J (with Tata) and Airbus A400M. No contract yet.",["deal","iaf"]);
D5("Tejas Mk1A: 180 fighters (HAL)","def","uc",20.09,73.92,"Maharashtra","The IAF has ordered 180 Tejas Mk1A: 83 for about ₹36,400 crore (Feb 2021) and 97 for ₹62,370 crore (Sep 2025). Deliveries are more than two years late, mostly because GE F404 engines arrived slowly. The IAF expects its first full squadron by 31 Mar 2027.","HAL has committed 16–18 jets by that date. A third production line at Nashik is running. Deliveries on the second order are due to start in FY2027-28.",["deal","iaf"]);
D5("AMCA: indigenous fifth-generation fighter","def","prop",12.97,77.63,"Karnataka","Advanced Medium Combat Aircraft, a stealth fighter being developed by the Aeronautical Development Agency with an industry partner. It is meant to give India a second fighter production line alongside HAL.","Development stage; induction is expected only in the 2030s.",["deal","iaf"]);
D5("LCH Prachand: 156 combat helicopters (HAL)","def","uc",12.95,77.67,"Karnataka","Contract signed in March 2025 for 156 Light Combat Helicopters, split between the IAF (66) and the Army (90).","About ₹62,700 crore; deliveries over several years.",["deal","iaf","army"]);
D5("Su-30MKI: 12 additional jets (HAL)","def","uc",20.1,73.94,"Maharashtra","Order for 12 more Su-30MKI fighters to be built at HAL Nashik, replacing earlier losses.","Contract signed in December 2024 (reported ₹13,500 crore).",["deal","iaf"]);
D5("AL-31FP engines: 240 for Su-30MKI (HAL Koraput)","def","uc",18.81,82.72,"Odisha","HAL builds the Russian AL-31FP engines under licence at Koraput to keep the Su-30MKI fleet flying.","Contract signed in September 2024 (reported ₹26,000 crore).",["deal","iaf"]);
D5("C-295 transport aircraft: 56 (Airbus–Tata)","def","part",22.33,73.18,"Gujarat","16 aircraft were bought ready-built and 40 are being made at Vadodara in the first private-sector military aircraft line in India. Deliveries began in September 2023.","Final assembly line at Vadodara; first India-built aircraft are due from about 2026.",["deal","iaf"]);
D5("S-400 Triumf air defence: remaining squadrons","def","part",null,null,NAT,"Five squadrons were ordered from Russia in 2018 and three are in service. The Defence Acquisition Council approved more S-400 procurement in March 2026, and the remaining ordered squadrons are reported to be arriving.","Delivery schedule not officially published.",["deal","iaf"]);
D5("Remotely piloted strike aircraft, Su-30 engine overhaul and pseudo-satellites","def","prop",null,null,NAT,"Approved in 2026 Defence Acquisition Council rounds: remotely piloted strike aircraft, overhaul of Su-30 engine aggregates, and air-ship and fixed-wing high-altitude pseudo-satellites for persistent surveillance.","Acceptance of Necessity only; no contracts.",["deal","iaf"]);
D5("Light Multi-Role and Advanced Light Helicopters (about 200)","def","prop",null,null,NAT,"Defence Acquisition Council approvals in Sep and Oct 2026 for nearly 200 Light Multi-Role Helicopters and for Advanced Light Helicopters for the Army and IAF.","Acceptance of Necessity only; supplier and contract not yet decided.",["deal","iaf","army"]);
/* Navy */
D5("Next Generation Corvettes: 5 ships (GRSE)","def","uc",22.54,88.3,"West Bengal","Part of a ₹53,866.5 crore contract signed on 2 Nov 2026 for eight corvettes. GRSE Kolkata builds five and Goa Shipyard three. Each ship is about 2,000 tonnes and 30 knots for anti-submarine, anti-surface and air-defence roles.","First delivery targeted for about 2030. Cleared by the Cabinet Committee on Security on 30 Oct 2026.",["deal","navy"]);
D5("Next Generation Corvettes: 3 ships (Goa Shipyard)","def","uc",15.41,73.84,"Goa","Goa Shipyard Limited builds three of the eight Next Generation Corvettes under the 2 Nov 2026 contract.","Contract signed 2 Nov 2026.",["deal","navy"]);
D5("Next Generation Offshore Patrol Vessels: 11 (Goa Shipyard, GRSE)","def","uc",15.42,73.82,"Goa","Eleven offshore patrol vessels shared between two yards: seven at Goa Shipyard and four at GRSE.","Under construction.",["deal","navy"]);
D5("Rafale M: 26 carrier-based fighters","def","uc",15.38,73.83,"Goa","Government-to-government agreement signed on 28 Apr 2025 for 22 single-seat and four twin-seat Rafale M for the Navy's carriers, with weapons, simulators and training.","About ₹63,000 crore; deliveries to finish by 2030. Shore-based trials were held at INS Hansa, Goa.",["deal","navy"]);
D5("Project-75I: six air-independent-propulsion submarines (MDL)","def","prop",18.97,72.85,"Maharashtra","Six conventional submarines with air-independent propulsion, to be built by Mazagon Dock with a foreign partner. Indigenous content is meant to rise from 45% to 60%.","Reported around ₹70,000 crore. Contract finalisation had been expected in 2026; check the latest status.",["deal","navy"]);
D5("Three additional Scorpène submarines (MDL)","def","prop",18.96,72.86,"Maharashtra","Proposal for three more Kalvari-class submarines at Mazagon Dock, linked to delays in Project-75I.","Under consideration; reports say it may be dropped in favour of P-75I.",["deal","navy"]);
D5("Six more P-8I maritime patrol aircraft","def","prop",13.07,79.69,"Tamil Nadu","Defence Acquisition Council approval on 12 Feb 2026 for six more Boeing P-8I long-range anti-submarine and maritime surveillance aircraft. The Navy already flies P-8I from Arakkonam.","Acceptance of Necessity; contract still to come.",["deal","navy"]);
D5("Project-75 Kalvari-class (Scorpène) submarines: 6","def","op",18.975,72.85,"Maharashtra","All six French-designed Scorpène submarines built at Mazagon Dock are in service, the last (INS Vagsheer) commissioned in January 2025.","Delivered.",["deal","navy"]);
D5("Project-15B Visakhapatnam-class destroyers: 4","def","op",18.92,72.84,"Maharashtra","Four stealth guided-missile destroyers built at Mazagon Dock and commissioned between 2021 and 2025.","Delivered.",["deal","navy"]);
D5("Project-17A Nilgiri-class stealth frigates: 7","def","part",22.56,88.29,"West Bengal","Seven stealth frigates built at Mazagon Dock and GRSE. The lead ship, INS Nilgiri, was commissioned in January 2025 and the rest are being delivered in sequence.","Partly delivered; remaining ships due through the late 2020s.",["deal","navy"]);
D5("Fleet Support Ships: 5 (Hindustan Shipyard)","def","uc",17.69,83.3,"Andhra Pradesh","Five fleet support ships to supply and refuel the fleet at sea, being built at Hindustan Shipyard in Visakhapatnam.","Contract signed in 2023 (reported ₹19,000 crore).",["deal","navy"]);
D5("MQ-9B armed drones: 31","def","uc",null,null,NAT,"Contract signed in October 2024 for 31 MQ-9B long-endurance drones: 15 for the Navy and eight each for the Army and IAF.","About $3.5 billion; deliveries from about 2029.",["deal","navy","army","iaf"]);
D5("Navy approvals 2026: Arudhra radars, marine gas turbines, mines and shipborne drones","def","prop",null,null,NAT,"Defence Acquisition Council approvals in 2026 for Arudhra radars, design and development of marine gas turbines, multi-influence ground mines, naval shipborne unmanned aerial systems, and an electric-propulsion test facility. Mine countermeasure vessels were cleared earlier.","Acceptance of Necessity only.",["deal","navy"]);
/* Army */
D5("ATAGS: 307 towed howitzers (Bharat Forge, Tata)","def","uc",18.53,73.93,"Maharashtra","Indigenous Advanced Towed Artillery Gun System developed by DRDO and made by Bharat Forge and Tata Advanced Systems.","Contract signed in March 2025 (about ₹6,900 crore) for 307 guns and towing vehicles.",["deal","army"]);
D5("K9 Vajra-T: 100 self-propelled guns (L&T)","def","op",21.12,72.62,"Gujarat","South Korean-designed tracked howitzers assembled by L&T at Hazira. All 100 were delivered ahead of schedule.","Delivered by end-2024.",["deal","army"]);
D5("Zorawar Light Tank (DRDO and L&T)","def","prop",21.14,72.66,"Gujarat","25-tonne light tank for high-altitude operations in Ladakh and the northern borders, undergoing user trials. The new MTA aircraft is meant to be able to carry it.","Initial requirement is 59 tanks; not yet ordered in volume.",["deal","army"]);
D5("Pinaka rocket ammunition (Solar Industries, Munitions India)","def","uc",21.15,79.1,"Maharashtra","Large order for area-denial and high-explosive rockets for the Pinaka multi-barrel launcher, made at private and public factories.","Contracts signed in February 2025 (about ₹10,147 crore).",["deal","army"]);
D5("Quick Reaction Surface-to-Air Missiles (QRSAM)","def","prop",null,null,NAT,"DRDO-developed mobile air defence for armoured formations. The Army's share of the August 2025 clearance was reported at over ₹30,000 crore.","Acceptance of Necessity; contract expected.",["deal","army"]);
D5("Defence Acquisition Council, 12 Feb 2026: ₹3.6 lakh crore","def","prop",null,null,NAT,"Included 114 Rafale for the IAF, six P-8I for the Navy, combat missiles and an air-ship-based high-altitude pseudo-satellite.","Acceptance of Necessity.",["deal","iaf","navy"]);
D5("Defence Acquisition Council, 27 Mar 2026: ₹2.38 lakh crore","def","prop",null,null,NAT,"Army: air defence tracked system, armour-piercing tank ammunition, radio relay, Dhanush guns and aerial surveillance. IAF: medium transport aircraft, S-400, strike aircraft and Su-30 engine overhaul. Coast Guard: heavy hovercraft.","Acceptance of Necessity.",["deal","army","iaf"]);
D5("Defence Acquisition Council, 3 Jul 2026: ₹52,000 crore","def","prop",null,null,NAT,"Army: Akash Tarang anti-drone electronic warfare, man-portable anti-tank missiles, MRSAM, VSHORADS, tank active protection and jet kamikaze drones. Navy: ground mines and shipborne drones. IAF: fixed-wing pseudo-satellite.","Acceptance of Necessity.",["deal","army","navy","iaf"]);
D5("Defence Acquisition Council, 7 Sep 2026: ₹1.10 lakh crore","def","prop",null,null,NAT,"Army: CBRN reconnaissance vehicles, high-mobility vehicles, mine layers, Advanced Light Helicopters, trawl tanks and Sarvatra bridges. Navy: Arudhra radars and marine gas turbines. IAF: fighter, transport and helicopter proposals.","Acceptance of Necessity.",["deal","army","navy","iaf"]);
D5("Defence Acquisition Council, 26 Oct 2026: ₹2.12 lakh crore","def","prop",null,null,NAT,"Army: high-mobility vehicles, self-propelled tracked guns, gun-shot response, VSHORADS, counter-drone systems and long-range drones. Nearly 200 Light Multi-Role Helicopters for Army and IAF. About 82% of the value is meant for Indian industry.","Acceptance of Necessity.",["deal","army","iaf"]);

/* ================= ELECTRIC VEHICLES ================= */
D5("PM E-DRIVE scheme (₹10,900 crore)","ev","uc",null,null,"National","Central scheme for electric two- and three-wheelers, buses, trucks and public charging, launched in 2024. It targets 2.8 million EVs, 14,028 electric buses and 72,300 public chargers by March 2028.","About 1.13 million EVs were supported in the first year.");
D5("PM e-Bus Sewa (₹20,000 crore)","ev","uc",null,null,"National","Scheme launched in August 2023 to put electric buses on city routes under public-private contracts.","Central support of ₹20,000 crore.");
D5("Public EV charging network: 52,718 stations","ev","op",null,null,"National","Public chargers across India as of July 2026, of which 16,561 are fast chargers (BHEL / PIB).","Government target is 72,300 chargers under PM E-DRIVE by 2028.");
D5("Maruti Suzuki e-Vitara plant, Hansalpur","ev","op",23.37,72.05,"Gujarat","Suzuki's first global battery electric vehicle, built at Hansalpur and inaugurated in August 2025. Exports to Europe have begun.","Made-in-India EV for domestic and export markets.");
D5("Mahindra Born Electric plant, Chakan","ev","op",18.75,73.85,"Maharashtra","Builds Mahindra's XEV 9e and BE 6 electric SUVs.","Operational.");
D5("Tata Motors passenger EV plants, Pune and Sanand","ev","op",18.63,73.8,"Maharashtra","India's largest electric passenger car maker builds EVs at Pimpri-Chinchwad and Sanand.","Operational.");
D5("Tata–JLR plant, Panapakkam (Ranipet)","ev","uc",12.9,79.38,"Tamil Nadu","Large vehicle plant in Tamil Nadu linked to Tata Motors and Jaguar Land Rover.","Under development; position approximate.");
D5("Ather Energy plant, Hosur","ev","op",12.74,77.83,"Tamil Nadu","Home plant of Ather, a startup that grew into a listed electric scooter maker.","A second plant is planned in Maharashtra.",["startup"]);
D5("Ather Energy plant, Chhatrapati Sambhajinagar (planned)","ev","uc",19.85,75.4,"Maharashtra","Second Ather plant, planned in the Aurangabad industrial city area.","Under development; position approximate.",["startup"]);
D5("Ola Futurefactory, Krishnagiri","ev","op",12.43,78.35,"Tamil Nadu","Large electric two-wheeler factory built by Ola Electric, which also runs a cell gigafactory in Krishnagiri.","Operational; the company has faced financial pressure in 2026.",["startup"]);
D5("Switch Mobility e-bus plant, Lucknow","ev","op",26.8,80.95,"Uttar Pradesh","Builds electric buses and light commercial vehicles; its plants can make 5,000 vehicles a year in total.","1,530 electric buses and 1,600 e-LCVs delivered in FY2025-26.");
D5("Tesla India showrooms, Mumbai (BKC) and Delhi","ev","op",19.063,72.865,"Maharashtra","Tesla opened in India in July 2025 with imported cars. Sales have been small: fewer than 500 cars in a year, according to one report.","No India factory announced in my sources.");

/* ================= REDEVELOPMENT, AIRPORTS, STATIONS, PORTS, CITIES ================= */
D5("Amrit Bharat Station Scheme (1,300+ stations)","rail","uc",null,null,"National","Programme to rebuild stations with new concourses, access and passenger facilities, phased in lists of stations.","Over 1,300 stations are in the scheme; dozens have reopened.",["redev"]);
D5("Secunderabad Railway Station Redevelopment","rail","uc",17.434,78.5,"Telangana","Large station rebuild with new concourses and multi-level parking, among the first big Amrit Bharat projects.","Under construction.",["redev"]);
D5("Mumbai CSMT Station Redevelopment","rail","prop",18.94,72.835,"Maharashtra","Planned rebuild of the historic terminus with a new multi-modal hub around the heritage building.","Planned; heritage constraints apply.",["redev"]);
D5("Ahmedabad Railway Station Redevelopment","rail","uc",23.025,72.6,"Gujarat","Rebuild of Ahmedabad Junction as a modern transport hub, near the Sabarmati bullet-train hub.","Under construction.",["redev"]);
D5("Chennai International Airport: terminal expansion","air","uc",12.99,80.17,"Tamil Nadu","Expansion of passenger terminals to raise capacity, alongside the new Parandur airport proposal.","Under way.",["redev"]);
D5("Delhi IGI Airport: capacity expansion","air","part",28.556,77.1,"Delhi","India's busiest airport has a fourth runway and an expanded Terminal 1, with more capacity works continuing.","Part complete.",["redev"]);
D5("Mumbai CSMIA: Terminal 1 redevelopment","air","prop",19.09,72.87,"Maharashtra","Planned rebuild of the old domestic terminal as capacity moves partly to Navi Mumbai.","Planned.",["redev"]);
D5("Kempegowda Airport, Bengaluru: Terminal 2 and expansion","air","part",13.2,77.71,"Karnataka","Terminal 2 is open and a further expansion and a second airport for the city are being planned.","Part complete.",["redev"]);
D5("Hyderabad Rajiv Gandhi Airport: expansion","air","part",17.24,78.43,"Telangana","Capacity expansion of the terminal and cargo area at Shamshabad.","Part complete.",["redev"]);
D5("Varanasi Lal Bahadur Shastri Airport: new terminal","air","prop",25.45,82.86,"Uttar Pradesh","Approved terminal and runway expansion for the pilgrimage city.","Approved.",["redev"]);
D5("Jawaharlal Nehru Port (JNPA): expansion","port","part",18.95,72.95,"Maharashtra","India's largest container port is adding terminal capacity and deeper channels, with Vadhavan planned as a larger neighbour.","Part complete.",["redev"]);
D5("Mumbai BDD Chawl Redevelopment","city","uc",18.99,72.82,"Maharashtra","Rebuilding of century-old BDD chawls in central Mumbai as modern towers for existing residents.","Under construction.",["redev"]);
D5("Hyderabad Musi Riverfront Development","city","prop",17.37,78.47,"Telangana","Proposed rejuvenation of the Musi river with embankments, parks and a promenade through the old city.","Proposed; funding and design are still being worked out.",["redev"]);
D5("Sabarmati Riverfront Phase 2","city","prop",23.03,72.58,"Gujarat","Planned extension of Ahmedabad's riverfront, with Phase 1 already a public space.","Planned.",["redev"]);
D5("Bengaluru Tunnel Road (Hebbal–Silk Board)","road","prop",12.97,77.59,"Karnataka","Proposed twin-tube road tunnel under central Bengaluru to cut traffic.","Proposed; contested on cost and impact.",["redev"]);

/* ================= STARTUPS (HQ locations shown by neighbourhood) ================= */
const SU=(n,c,la,lo,st,d,f)=>P.push([n+" (startup)",c,"op",la,lo,st,d,f||"Operating startup",["startup"]]);
/* space */
SU("Skyroot Aerospace","space",17.45,78.35,"Telangana","Private rocket maker. Vikram-1, India's first privately built orbital rocket, reached a 450 km orbit from Sriharikota on 18 Jul 2026 with four payloads.","Became India's first space unicorn in May 2026; Vikram-2 (1,000 kg class) targeted for 2027.");
SU("Agnikul Cosmos","space",12.99,80.235,"Tamil Nadu","Small-satellite launcher built on a 3D-printed single-piece engine, based at the IIT Madras Research Park.","Plans to expand into satellite propulsion services.");
SU("Pixxel","space",12.935,77.625,"Karnataka","Builds hyperspectral Earth-observation satellites and sells crop, mining and environment data.","Launched satellites on rideshare missions.");
SU("Digantara","space",12.978,77.64,"Karnataka","Space situational awareness: tracks satellites and orbital debris with its own sensors.","Space-based and ground-based tracking.");
SU("Dhruva Space","space",17.43,78.45,"Telangana","Satellite platforms, ground stations and power systems.","One of the larger space-hardware startups.");
SU("GalaxEye","space",12.912,77.643,"Karnataka","Builds satellites combining optical and radar imaging.","Developing its own constellation.");
SU("Bellatrix Aerospace","space",13.035,77.597,"Karnataka","Electric propulsion and orbital transfer systems for satellites.","Developing in-space propulsion.");
/* drones, aerospace and defence tech */
SU("ideaForge","aero",19.07,73.0,"Maharashtra","Makes surveillance drones for the Army, border forces and police, and has a large defence order book.","Listed on the stock exchange.");
SU("Garuda Aerospace","aero",13.0,80.2,"Tamil Nadu","Drone maker serving agriculture, surveying and security.","Large drone fleet for services.");
SU("NewSpace Research and Technologies","aero",13.1,77.57,"Karnataka","Builds long-endurance and swarm drones for defence uses.","Supplies defence programmes.");
SU("Tonbo Imaging","def",12.93,77.58,"Karnataka","Makes thermal imaging and sensor systems for armies and law enforcement.","Defence electronics exporter.");
SU("Raphe mPhibr","def",28.47,77.05,"Haryana","Builds drones and flight systems for defence customers.","Defence-focused drone maker.");
SU("Big Bang Boom Solutions","def",12.97,77.7,"Karnataka","Develops anti-drone and electronic warfare systems with AI.","Counter-drone products.");
SU("Zuppa","aero",13.04,80.23,"Tamil Nadu","Makes drones and robots for industry and defence.","Chennai-based.");
SU("Sagar Defence Engineering","def",18.52,73.85,"Maharashtra","Builds unmanned surface and underwater vessels for coastal and naval uses.","Pune-based marine unmanned systems.");
/* AI */
SU("Sarvam AI","ai",12.935,77.61,"Karnataka","Builds Indian-language large language models and voice AI, selected for the IndiaAI Mission.","Part of the sovereign AI model push.");
SU("Krutrim (Ola)","ai",12.926,77.676,"Karnataka","Indian-language AI models and cloud computing arm of Ola.","Building AI cloud and models.");
SU("Gnani.ai","ai",12.9,77.585,"Karnataka","Voice AI for customer service in many Indian languages.","Enterprise voice AI.");
SU("CoRover","ai",12.99,77.55,"Karnataka","Conversational AI platform used by public agencies and railways.","Chatbot and voice AI.");
SU("Neysa","ai",19.12,72.88,"Maharashtra","Rents GPU computing for AI training and inference.","AI cloud startup.");
/* quantum */
SU("QpiAI","quantum",12.97,77.65,"Karnataka","Building superconducting quantum computers and AI software in India.","Quantum hardware.");
SU("QNu Labs","quantum",13.0,77.57,"Karnataka","Quantum-safe communication products including key distribution.","Quantum security.");
/* semiconductors */
SU("Mindgrove Technologies","semi",12.99,80.23,"Tamil Nadu","Designs chips in India, spun out of IIT Madras, including RISC-V based microcontrollers.","Fabless chip design.");
SU("Netrasemi","semi",12.935,77.64,"Karnataka","Designs AI video-processing chips for smart cameras.","Fabless chip design.");
SU("Agnit Semiconductors","semi",13.01,77.55,"Karnataka","Develops gallium nitride power chips for chargers and electric vehicles.","Power semiconductors.");
SU("InCore Semiconductors","semi",12.985,80.24,"Tamil Nadu","Builds customisable RISC-V processor cores.","Chip IP.");
/* biotech */
SU("Bugworks Research","bio",13.02,77.58,"Karnataka","Develops new antibiotics to treat drug-resistant infections.","Drug discovery.");
SU("Mylab Discovery Solutions","bio",18.53,73.88,"Maharashtra","Diagnostic test maker that scaled up with rapid tests.","Diagnostics.");
SU("Pandorum Technologies","bio",13.02,77.59,"Karnataka","Develops bioengineered corneas and regenerative medicine.","Regenerative medicine.");
/* EV and batteries */
SU("Ather Energy","ev",12.935,77.62,"Karnataka","Electric scooter maker that began as a startup and is now listed. Headquarters in Bengaluru.","Plants in Hosur and planned in Maharashtra.");
SU("Ola Electric","ev",12.92,77.67,"Karnataka","India's largest electric two-wheeler maker by volume for several years, with cell manufacturing plans.","Listed in 2024.");
SU("Euler Motors","ev",28.58,77.32,"Uttar Pradesh","Electric three-wheeler cargo vehicles for last-mile delivery.","Commercial EV maker.");
SU("Ultraviolette Automotive","ev",12.95,77.7,"Karnataka","Performance electric motorcycles built in Bengaluru.","Premium e-motorcycles.");
SU("Simple Energy","ev",12.9,77.6,"Karnataka","Electric scooters with its own plant in Tamil Nadu.","E-scooters.");
SU("Exponent Energy","ev",12.94,77.54,"Karnataka","Fast-charging battery packs and chargers for commercial EVs.","Charging technology.");
SU("Battery Smart","ev",28.6,77.2,"Delhi","Battery-swapping network for electric rickshaws and scooters.","Swapping stations.");
SU("Log9 Materials","ev",12.96,77.52,"Karnataka","Develops fast-charging lithium batteries.","Battery maker.");
SU("Statiq","ev",28.46,77.03,"Haryana","EV charging network operator.","Charging network.");
SU("Yulu","ev",12.9,77.58,"Karnataka","Shared electric two-wheelers for short trips in cities.","Micro-mobility.");
/* energy */
SU("Ohmium International","h2",12.84,77.66,"Karnataka","Makes electrolysers for green hydrogen.","Electrolyser maker.");
/* robotics, agri, fintech and others */
SU("Addverb Technologies","tech",28.55,77.4,"Uttar Pradesh","Warehouse robots and automation.","Robotics.");
SU("CynLr","tech",12.99,77.56,"Karnataka","Vision-based robotics for object handling in factories.","Robotics.");
SU("Genrobotics","tech",8.5,76.95,"Kerala","Maker of the Bandicoot robot for cleaning manholes.","Robotics for sanitation.");
SU("Razorpay","tech",12.92,77.62,"Karnataka","Online payments and banking tools for businesses.","Fintech.");
SU("PhonePe","tech",12.95,77.72,"Karnataka","UPI-based payments app with a large user base.","Fintech.");
SU("DeHaat","tech",25.6,85.12,"Bihar","Agri-input and produce marketplace for farmers.","Agri-tech.");
SU("CropIn","tech",12.97,77.6,"Karnataka","Digital farm data and satellite tools for agriculture.","Agri-tech.");
SU("Ninjacart","tech",12.88,77.6,"Karnataka","Fresh produce supply chain linking farms and shops.","Agri supply chain.");
/* startup hubs */
SU("T-Hub","tech",17.4,78.38,"Telangana","Large startup incubator and campus in Hyderabad, backed by the state government.","Startup hub");
SU("iCreate, Gujarat","tech",23.1,72.4,"Gujarat","Incubator for deep-tech and hardware startups near Ahmedabad.","Startup hub");
SU("Kerala Startup Mission, Kalamassery","tech",10.05,76.32,"Kerala","State agency and incubator for Kerala's startups, with a technology park at Kalamassery.","Startup hub");
SU("SINE, IIT Bombay","tech",19.133,72.915,"Maharashtra","IIT Bombay's incubator for science and engineering startups.","Startup hub");
