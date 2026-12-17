// ---- data10: more Indian startups (all sectors) and global startups ----
// Indian startups use SU() from data5 (tag "startup"). lat null = headquarters city not confirmed in sources, so no map marker.
const S=SU;
const BLR=[12.97,77.6],HYD=[17.39,78.48],CHN=[13.08,80.27],PUN=[18.52,73.86],DEL=[28.61,77.21],NOI=[28.57,77.36],GGN=[28.46,77.03],MUM=[19.08,72.88],AMD=[23.02,72.57],KOC=[9.97,76.28],TVM=[8.52,76.94];

/* ---- SPACE ---- */
S("AnduraX","space",16.51,80.65,"Andhra Pradesh","Building what it calls India's first private reusable spaceplane that lands on a runway. Reports place the company in both Hyderabad and Vijayawada. It targets precision runway landing by end-2026 and a first re-entry mission by 2028.","Founded 2024. First sells re-entry subsystems; full spaceplane aimed for about 2029. A high-altitude drop test was reported before the 2026 demonstration.");
S("EtherealX","space",...BLR,"Karnataka","Developing Razor Crest, a fully reusable medium-lift rocket that recovers both booster and upper stage. Carries about 8 tonnes to low Earth orbit when fully reusable.","Raised a $20.5 million Series A in January 2026. Engine tests at its Tamil Nadu site (Base 001). First flight dates reported range from 2027 to 2028.");
S("Astrobase Space Technologies","space",...BLR,"Karnataka","Building reusable methane rockets and the Everest, an 800 kN full-flow staged-combustion engine, founded by CoinDCX cofounder Neeraj Khandelwal and ex-ISRO scientist Devakumar Thammisetty.","Raised $75 million (about ₹700 crore) Series A led by Peak XV in November 2026. IN-SPACe chose it for its Technology Adoption Fund in June 2026. Targets first orbital launch about 2028 to 2029.");
S("Omspace Rocket and Exploration","space",null,null,"India (HQ not confirmed)","Launch-vehicle startup named by the Indian Space Association among the four private launch players, with Skyroot, Agnikul and EtherealX.","Details of its vehicle are thin in public sources; check the latest.");
S("SatSure","space",...BLR,"Karnataka","Satellite data analytics for agriculture, finance and infrastructure.","One of the first three recipients of IN-SPACe's Technology Adoption Fund (June 2026).");
S("TakeMe2Space","space",...HYD,"Telangana","Plans orbital data and computing capability: an AI computer in orbit, with lab-in-orbit services for researchers.","One of the first three Technology Adoption Fund recipients (June 2026). Got access to the First Launch Pad in 2026.");
S("OrbitAID Aerospace","space",...BLR,"Karnataka","In-orbit refuelling and docking systems for satellites.","Was granted access to the First Launch Pad for Skyroot's Vikram-1 in 2026.");
S("PierSight","space",...AMD,"Gujarat","Synthetic aperture radar satellites for all-weather maritime monitoring.","Listed in IN-SPACe's technical-support records.");
S("Manastu Space","space",...MUM,"Maharashtra","Green satellite propulsion and in-orbit servicing systems.","On the IN-SPACe support list of space startups.");
S("Space Kidz India","space",...CHN,"Tamil Nadu","Builds student satellites and small payloads; known for launching student-built payloads on sounding rockets and balloons.","On the IN-SPACe support list.");
S("Azista BST Aerospace","space",...HYD,"Telangana","Builds small satellites and satellite subsystems for Earth observation.","On the IN-SPACe support list.");
S("Akshath Aerospace","space",...BLR,"Karnataka","Space and aerospace startup on the IN-SPACe support list.","Details are limited in public sources.");
S("Cosmoserve Space","space",...BLR,"Karnataka","Developing autonomous robotic spacecraft to remove space debris.","Named in YourStory's Tech30 2025 cohort.");
S("Astrome Technologies","space",...BLR,"Karnataka","Wireless and satellite-linked connectivity products, including millimetre-wave radios.","Bengaluru deeptech startup.");
S("EON Space Labs","space",...HYD,"Telangana","Builds small electro-optical and infrared payloads for drones and satellites.","One of the 120 startups in the Bharat Innovates 2026 showcase in France.");
S("Sisir Radar","space",...BLR,"Karnataka","Radar technology for space and defence use.","Bengaluru deeptech startup.");
S("Tessat Space","space",null,null,"India (HQ not confirmed)","Space intelligence startup that aims to cut the cost of space-based sensing.","Featured in Inc42's 30 Startups To Watch, November 2026.");
S("Aule Space","space",null,null,"India (HQ not confirmed)","Building a robotic workforce for in-orbit satellite servicing.","Featured in Inc42's 30 Startups To Watch, January 2026.");
S("Satlabs Space Systems","space",null,null,"India (HQ not confirmed)","Improves real-time communication between orbit and Earth.","Featured in Inc42's 30 Startups To Watch, January 2026.");
S("Kalam Labs","space",null,null,"India (HQ not confirmed)","Space-biology and human-spaceflight research startup.","Named among Startup Policy Forum's 100 Desi DeepTechs.");

/* ---- DEFENCE, DRONES, AEROSPACE ---- */
S("Apollyon Dynamics","def",null,null,"India (HQ not confirmed)","Autonomous drones and counter-drone systems for defence; began in campus hostel rooms with three kamikaze drone designs.","Named in Inc42 (Jan 2026) and YourStory Tech30 2026.");
S("HoverIt","aero",null,null,"India (HQ not confirmed)","Mission-grade UAVs for defence and high-value operations.","Targets long-term defence programmes as the market grows.");
S("Bravecore","def",null,null,"India (HQ not confirmed)","Indigenous drones and robotic platforms for military and critical infrastructure.","Featured by Inc42, February 2026.");
S("Aexo Aerospace","aero",null,null,"India (HQ not confirmed)","Aerial platforms aimed at urban mobility.","Featured by Inc42, February 2026.");
S("Auxobit Aerospace","def",null,null,"Maharashtra","Unmanned aerial, surface and counter-drone systems and swarm technology for defence; founded 2023.","Featured by Inc42, August 2026.");
S("Unmannd","def",...BLR,"Karnataka","Autonomous drones for battlefield logistics and air defence. Its Fury interceptor is a counter-drone system that the company says detects drones up to 30 km away.","Passed the Indian Army qualification in its first year.");
S("Asteria Aerospace","aero",...BLR,"Karnataka","Drone systems for surveillance and inspection, used by defence and industry.","Part of the cohort of ISR and tactical drone makers.");
S("IG Drones","def",null,null,"Odisha","Tactical UAVs and terrain-mapping drones; founded by former Army officers.","Named among startups that worked with the forces during Operation Sindoor.");
S("Alpha Design Technologies","def",...BLR,"Karnataka","Defence electronics, UAVs and loitering munitions; works under the Adani Defence group.","Supported by iDEX SPARK and DRDO partnerships.");
S("Velmenni","def",null,null,"India (HQ not confirmed)","Defence-tech startup cited by investors as part of the new wave.","Check latest products and contracts.");
S("Coratia Technologies","def",null,null,"India (HQ not confirmed)","Underwater drone detection and defence systems.","Cited by investors as part of the new wave.");
S("DeepLase","def",null,null,"India (HQ not confirmed)","Laser-based anti-drone weapon developer.","Cited by investors as part of the new wave.");
S("olee.space","def",null,null,"India (HQ not confirmed)","Laser-based space and defence communication, with directed-energy work and quantum-secure protocols planned.","Reported seed round of about $3 million.");
S("Skye Air","logi",...GGN,"Haryana","Drone-based last-mile delivery in Gurugram.","Operates delivery drones in dense urban areas.");
S("Marut Drones","agri",...HYD,"Telangana","Agricultural drones for spraying and crop monitoring.","Works with state agriculture programmes.");
S("Droneacharya Aerial Innovations","aero",...PUN,"Maharashtra","Drone manufacturing and pilot training.","Listed on the stock market.");
S("General Aeronautics","aero",...BLR,"Karnataka","Agricultural and industrial drones.","Bengaluru drone maker.");
S("Dhaksha Unmanned Systems","aero",...CHN,"Tamil Nadu","Drones for surveillance, agriculture and industry; grew out of Anna University's MIT campus.","Chennai-based drone maker.");
S("Aarav Unmanned Systems","aero",...BLR,"Karnataka","Drone and unmanned-systems company for mapping, mining and surveillance.","Bengaluru-based.");
S("Throttle Aerospace Systems","aero",...BLR,"Karnataka","Builds drones and unmanned aircraft for industry.","Bengaluru-based.");
S("Constelli","def",null,null,"India (HQ not confirmed)","Defence and semiconductor-linked startup founded in 2017; reported as raising more than $10 million in 2026.","Check latest.");

/* ---- SEMICONDUCTORS ---- */
S("Signalchip","semi",...BLR,"Karnataka","Designs chips for 4G and 5G radio, including the first Indian chipsets for cellular base stations.","Among companies to watch in India's chip design ecosystem.");
S("Morphing Machines","semi",...BLR,"Karnataka","Builds reconfigurable processors for AI and signal processing.","One of four DLI-backed firms that account for about 56% of private capital raised by DLI-backed chip startups.");
S("C2i Semiconductors","semi",...BLR,"Karnataka","Power-delivery chips for AI data centres.","Raised $15 million from Peak XV; has completed chip tape-out.");
S("Vervesemi Microelectronics","semi",...MUM,"Maharashtra","Fabless analog and signal-chain chips for sensors and wireless devices across energy, industry, medical and space.","Raised $10 million Series A in February 2026. DLI-backed; has taped out strategic chips.");
S("BigEndian Semiconductors","semi",...BLR,"Karnataka","Fabless maker of system-on-chips for surveillance cameras, aimed at displacing imported chips.","Raised $6 million pre-Series A in 2026 and taped out its first commercial chip. Founded 2024.");
S("Calligo Technologies","semi",...BLR,"Karnataka","Chip design startup backed by the DLI scheme.","Has partnered with a foundry for tape-out.");
S("MOSart Semi","semi",null,null,"India (HQ not confirmed)","DLI-backed chip design startup.","Details limited in public sources.");
S("Ananant Systems","semi",...NOI,"Uttar Pradesh","Indigenous semiconductor technology for wireless networks and edge AI.","Featured by Inc42, November 2026.");
S("Agnitron Technology","semi",null,null,"India (HQ not confirmed)","Compound-semiconductor materials and equipment startup.","Named among Indian chip startups to watch.");
S("HrdWyr","semi",null,null,"India (HQ not confirmed)","Semiconductor startup reported as raising more than $10 million in early 2026.","Check latest.");

/* ---- QUANTUM, PHOTONICS ---- */
S("BosonQ Psi","quantum",23.26,77.41,"Madhya Pradesh","Quantum software for engineering simulation.","Named among quantum companies to watch.");
S("QMet Technologies","quantum",null,null,"India (HQ not confirmed)","Quantum metrology and sensing.","Named among quantum companies to watch.");
S("GDQLabs","quantum",...BLR,"Karnataka","Five-minute, non-contact heart screening that uses quantum sensing to read the heart's magnetic signals.","Featured by Inc42, November 2026.");
S("Synergy Quantum","quantum",null,null,"India (HQ not confirmed)","Quantum-secure communication products and post-quantum security.","Featured by Inc42, February 2026.");

/* ---- AI AND DIGITAL ---- */
S("Soket AI Labs","ai",...GGN,"Haryana","Building Indian-language foundation models under the IndiaAI Mission.","Selected under the national foundation-model programme.");
S("Yellow.ai","ai",...BLR,"Karnataka","Conversational AI and agents for customer service.","Enterprise AI company with global customers.");
S("Uniphore","ai",...CHN,"Tamil Nadu","Conversational and business AI platform; started in Chennai.","Headquartered in the United States with large Indian operations.");
S("Karya","ai",...BLR,"Karnataka","Pays rural workers to create speech and language data for Indian-language AI.","Social-impact data company.");
S("ByteAsk","ai",null,null,"India (HQ not confirmed)","AI coding agent for C and C++.","Featured by Inc42, September 2026.");
S("Juspay","fin",...BLR,"Karnataka","Payments infrastructure behind many Indian payment apps.","Bengaluru fintech.");
S("Groww","fin",...BLR,"Karnataka","Investing app and brokerage.","Listed on the stock market.");
S("Cred","fin",...BLR,"Karnataka","Credit card payments and rewards app.","Bengaluru fintech.");

/* ---- ROBOTICS ---- */
S("Unbox Robotics","robot",...PUN,"Maharashtra","Robotic parcel sorting for warehouses and courier hubs.","Pune robotics startup.");
S("Perceptyne","robot",...CHN,"Tamil Nadu","Industrial and humanoid-style robots for factories.","Chennai deeptech startup.");
S("Svaya Robotics","robot",...HYD,"Telangana","Collaborative robots for factories, from IIT Hyderabad incubation.","Hyderabad robotics startup.");
S("Mowito","robot",...BLR,"Karnataka","Software that teaches robotic arms and mobile robots tasks with minimal programming.","Bengaluru robotics software startup.");
S("Systemantics","robot",...BLR,"Karnataka","Industrial and collaborative robots.","Bengaluru robotics startup.");
S("iHub Robotics","robot",...KOC,"Kerala","Humanoid and AI-driven robots; best known for the Mitra robot used in sales and engagement.","Ernakulam-based.");
S("Asimov Robotics","robot",...TVM,"Kerala","Humanoid and service robots.","Kerala robotics startup.");
S("Antropi Robotics","robot",null,null,"India (HQ not confirmed)","Autonomous factory systems for faster precision manufacturing.","Featured by Inc42, November 2026.");
S("General Autonomy","robot",null,null,"India (HQ not confirmed)","Autonomy and robotics startup named among Startup Policy Forum's 100 Desi DeepTechs.","Check latest.");

/* ---- BIOTECH, HEALTH ---- */
S("String Bio","bio",...BLR,"Karnataka","Makes proteins and nutrients from greenhouse gases using microbes.","Named among India's biotech deeptechs.");
S("CrisprBits","bio",null,null,"India (HQ not confirmed)","Gene-editing and diagnostics startup.","Named among Startup Policy Forum's 100 Desi DeepTechs.");
S("Immuneel Therapeutics","bio",...BLR,"Karnataka","Cell therapy company working on CAR-T treatments.","Bengaluru biotech.");
S("Dozee","health",...BLR,"Karnataka","Contactless patient monitoring that turns a hospital bed into a vital-signs monitor.","Named among India's health deeptechs.");
S("Eka Care","health",...BLR,"Karnataka","Digital health records and care platform.","Named among India's health deeptechs.");
S("SigTuple","health",...BLR,"Karnataka","AI-assisted analysis of blood and other lab samples.","Named among India's health deeptechs.");
S("Qure.ai","health",...MUM,"Maharashtra","AI that reads X-rays and scans and triages emergencies.","Part of the Bharat Innovates 2026 showcase.");
S("Niramai","health",...BLR,"Karnataka","AI-based thermal breast cancer screening.","Named in lists of top deep tech startups.");
S("Tricog Health","health",...BLR,"Karnataka","AI-read electrocardiograms for heart-attack detection at remote clinics.","Bengaluru health-tech.");
S("Ultrahuman","health",...BLR,"Karnataka","Wearable ring and health metrics.","Bengaluru consumer health-tech.");
S("Humn Health","health",null,null,"India (HQ not confirmed)","Turns smartphone cameras into continuous health sensors using computer vision.","Named in YourStory's Tech30 2025 cohort.");
S("Ksham Innovation","health",20.93,77.75,"Maharashtra","Non-invasive wearable hearing care devices; founded 2023 in Amravati.","Featured by Inc42, February 2026.");
S("Newndra Innovations","health",null,null,"India (HQ not confirmed)","Exoskeletons and assistive devices; says it is India's first exoskeleton startup.","Supported by IUSSTF and BIRAC.");

/* ---- EV, ENERGY, CLIMATE ---- */
S("Oben Electric","ev",...BLR,"Karnataka","Electric motorcycles.","Bengaluru EV maker.");
S("Raptee.HV","ev",...CHN,"Tamil Nadu","High-voltage electric motorcycles.","Chennai EV maker.");
S("River","ev",...BLR,"Karnataka","Electric scooters, including the Indie.","Bengaluru EV maker.");
S("Matter Motor Works","ev",...AMD,"Gujarat","Electric motorcycles with in-house battery and cooling systems.","Ahmedabad EV maker.");
S("Sun Mobility","ev",...BLR,"Karnataka","Battery swapping and charging infrastructure.","Operates swapping networks.");
S("Zypp Electric","ev",...DEL,"Delhi","Electric two-wheeler fleets for last-mile delivery.","Delhi-based.");
S("Altigreen","ev",...BLR,"Karnataka","Electric three-wheeler cargo vehicles.","Bengaluru EV maker.");
S("Chargezone","ev",...GGN,"Haryana","EV charging and swapping network.","Gurugram-based.");
S("Bolt.Earth","ev",...BLR,"Karnataka","EV charging network and hardware.","Bengaluru-based.");
S("Lohum Cleantech","climate",...NOI,"Uttar Pradesh","Battery recycling and materials for lithium-ion cells.","Greater Noida-based.");
S("Banyan Nation","climate",...HYD,"Telangana","Recycled plastics from waste.","Hyderabad-based.");
S("Uravu Labs","water",...BLR,"Karnataka","Makes drinking water from air using heat-driven systems.","Bengaluru-based.");
S("Hygenco","h2",...GGN,"Haryana","Green hydrogen and ammonia projects.","Gurugram-based.");
S("Newtrace","h2",...BLR,"Karnataka","Electrolysers for green hydrogen.","Bengaluru-based.");
S("Chakr Innovation","climate",...GGN,"Haryana","Captures soot from diesel generators and converts it to ink.","Gurugram-based.");
S("Carbon Clean","climate",...MUM,"Maharashtra","Modular carbon-capture systems for factories.","Founded in India; global operations.");
S("SolarSquare","energy",...MUM,"Maharashtra","Rooftop solar installation for homes.","Mumbai-based.");
S("AmpereHour Energy","climate",null,null,"India (HQ not confirmed)","Energy storage for homes and industry.","Named among Startup Policy Forum's 100 Desi DeepTechs.");
S("Kazam EV Tech","ev",null,null,"India (HQ not confirmed)","EV charging software and hardware.","Named among Startup Policy Forum's 100 Desi DeepTechs.");

/* ---- AGRI, LOGISTICS, MATERIALS, CYBER, OTHER ---- */
S("Fasal","agri",...BLR,"Karnataka","Sensor-based crop advice and weather forecasts for farmers.","Bengaluru agritech.");
S("Arya.ag","agri",...GGN,"Haryana","Grain storage, credit and trading for farmers.","Gurugram agritech.");
S("AgroStar","agri",...PUN,"Maharashtra","Sells farm inputs and advice through an app.","Pune agritech.");
S("BharatAgri","agri",...PUN,"Maharashtra","Farm advisory app.","Pune agritech.");
S("Gramophone","agri",22.72,75.86,"Madhya Pradesh","Farm inputs and advice delivered through an app.","Indore agritech.");
S("Aquaconnect","agri",...CHN,"Tamil Nadu","Technology and finance for shrimp and fish farmers.","Chennai aquaculture startup.");
S("Zepto","logi",...MUM,"Maharashtra","Ten-minute grocery delivery.","Mumbai quick-commerce company.");
S("Shiprocket","logi",...DEL,"Delhi","Shipping and logistics aggregator for online sellers.","Delhi-based.");
S("BlackBuck","logi",...BLR,"Karnataka","Online trucking marketplace.","Listed on the stock market.");
S("Porter","logi",...BLR,"Karnataka","Intra-city goods transport booking.","Bengaluru logistics unicorn.");
S("Tvasta","adv",...CHN,"Tamil Nadu","3D printing of buildings with its own concrete printing systems.","IIT Madras-incubated.");
S("CloudSEK","cyber",...BLR,"Karnataka","AI-driven digital risk and threat intelligence.","Bengaluru cybersecurity.");
S("Appknox","cyber",...BLR,"Karnataka","Mobile app security testing.","Bengaluru cybersecurity.");
S("Sequretek","cyber",...MUM,"Maharashtra","Endpoint and cloud security.","Mumbai cybersecurity.");
S("Skylark Drones","geo",...BLR,"Karnataka","Drone-based mapping and analytics for mining and infrastructure.","Bengaluru geospatial startup.");
S("Blue Sky Analytics","geo",...DEL,"Delhi","Satellite data on air quality and emissions.","Delhi-based.");
S("Dimension NXG","xr",...MUM,"Maharashtra","Augmented and virtual reality products.","Mumbai XR startup.");
S("Coriolis Technologies","tele",...BLR,"Karnataka","Wireless access and 5G network equipment.","Bengaluru telecom startup.");
S("WiSig Networks","tele",...HYD,"Telangana","5G and wireless network technology from IIT Hyderabad.","Hyderabad telecom startup.");
S("Scaler","skills",...BLR,"Karnataka","Tech upskilling and coding education.","Bengaluru edtech.");

/* ================= GLOBAL STARTUPS ================= */
// Tag "gsu" plus "sx:<sector>". These are not tied to one Indian site, so no map marker. d = what they do; f = India link or note.
const GS=(n,sx,country,d,f)=>D5(n,"global","op",null,null,country,d,f||"",["gsu","sx:"+sx]);

/* Space and launch */
GS("SpaceX","Space","United States","Reusable Falcon and Starship rockets and the Starlink satellite internet network.","India link: Starlink received licences to offer satellite broadband in India; check current service and pricing status.");
GS("Relativity Space","Space","United States","3D-printed rockets and the reusable Terran R launcher.","No India link reported.");
GS("Isar Aerospace","Space","Germany","Spectrum small-satellite launcher from Europe.","No India link reported.");
GS("Rocket Factory Augsburg","Space","Germany","Low-cost small launch vehicle RFA One.","No India link reported.");
GS("Skyrora","Space","United Kingdom","Small launch vehicles and in-space services from Scotland.","No India link reported.");
GS("Axiom Space","Space","United States","Private astronaut missions and a planned commercial space station.","India link: Group Captain Shubhanshu Shukla flew on the Axiom-4 mission in 2025.");
GS("ICEYE","Space","Finland","Operates the largest fleet of radar-imaging satellites.","Competitor and possible partner for Indian radar-satellite startups.");
/* AI */
GS("OpenAI","AI","United States","Makers of ChatGPT and GPT models.","India link: opened a New Delhi office and offers India-specific plans; India is one of its largest user markets.");
GS("Perplexity","AI","United States","AI answer engine.","India link: bundled with Airtel mobile plans in 2025.");
GS("Mistral AI","AI","France","European open-weight language models.","India link: France and India back AI cooperation; check for formal tie-ups.");
GS("Cohere","AI","Canada","Enterprise language models.","Check for India deployments.");
GS("Hugging Face","AI","United States","Hosts open AI models and datasets used by Indian model builders.","Indian-language models are published there.");
GS("Databricks","AI","United States","Data and AI platform.","India link: runs a development centre in Bengaluru.");
GS("Scale AI","AI","United States","Data labelling and AI evaluation.","Check for India operations.");
GS("Anthropic","AI","United States","Maker of the Claude AI models.","India link: has announced plans for a Bengaluru presence; check current status.");
/* Quantum */
GS("PsiQuantum","Quantum","United States","Photonic quantum computers built on chip foundries.","No India link reported.");
GS("Quantinuum","Quantum","United Kingdom","Trapped-ion quantum computers.","No India link reported.");
GS("IQM Quantum Computers","Quantum","Finland","Superconducting quantum computers.","No India link reported.");
GS("Pasqal","Quantum","France","Neutral-atom quantum computers.","India link: France-India quantum cooperation; check for formal ties.");
GS("Xanadu","Quantum","Canada","Photonic quantum computing.","No India link reported.");
GS("Alice and Bob","Quantum","France","Error-resistant superconducting qubits.","No India link reported.");
/* Semiconductors and AI chips */
GS("Cerebras","Semiconductors","United States","Wafer-scale chips for AI training and inference.","No India link reported.");
GS("Groq","Semiconductors","United States","Low-latency AI inference chips.","No India link reported.");
GS("Tenstorrent","Semiconductors","Canada","RISC-V and AI processors led by Jim Keller.","India link: has a design centre in Bengaluru.");
GS("SiFive","Semiconductors","United States","RISC-V processor designs.","Has Indian design teams and RISC-V ties; check for details.");
GS("Lightmatter","Semiconductors","United States","Photonic interconnects for AI data centres.","No India link reported.");
GS("Ayar Labs","Semiconductors","United States","Optical input and output for chips.","No India link reported.");
GS("Graphcore","Semiconductors","United Kingdom","AI accelerators; acquired by SoftBank in 2024.","No India link reported.");
/* Robotics and physical AI */
GS("Figure AI","Robotics","United States","General-purpose humanoid robots.","No India link reported.");
GS("Agility Robotics","Robotics","United States","Digit, a humanoid for warehouse work.","No India link reported.");
GS("Apptronik","Robotics","United States","Apollo humanoid robot.","No India link reported.");
GS("1X Technologies","Robotics","Norway","NEO home humanoid robot.","No India link reported.");
GS("Physical Intelligence","Robotics","United States","Foundation models for robots.","No India link reported.");
GS("Skild AI","Robotics","United States","General robot brain models.","No India link reported.");
GS("Unitree Robotics","Robotics","China","Low-cost quadruped and humanoid robots.","Indian firms such as Addverb are measured against it.");
GS("ANYbotics","Robotics","Switzerland","Legged inspection robots for industry.","No India link reported.");
/* Defence tech */
GS("Anduril Industries","Defence","United States","Autonomous drones, sensors and a command software platform.","India link: US-India defence cooperation lists autonomous systems; check for tie-ups.");
GS("Shield AI","Defence","United States","AI pilots and the V-BAT drone.","India link: partnered with JSW to build V-BAT drones in India (2025).");
GS("Helsing","Defence","Germany","AI defence software and strike drones.","No India link reported.");
GS("Saronic","Defence","United States","Autonomous naval vessels.","No India link reported.");
GS("Epirus","Defence","United States","High-power microwave counter-drone systems.","No India link reported.");
GS("Quantum Systems","Defence","Germany","Vertical-takeoff surveillance drones.","No India link reported.");
GS("Skydio","Defence","United States","Autonomous drones for defence and public safety.","Check for India sales.");
/* Bio and health */
GS("Isomorphic Labs","Biotech","United Kingdom","AI drug discovery from the DeepMind group.","No India link reported.");
GS("Insilico Medicine","Biotech","Hong Kong","AI-designed drug candidates.","No India link reported.");
GS("Recursion","Biotech","United States","Drug discovery using automated labs and AI.","No India link reported.");
GS("Tempus AI","Biotech","United States","Genomic and clinical data for cancer care.","Check for India operations.");
/* Energy, nuclear, climate */
GS("Commonwealth Fusion Systems","Energy and climate","United States","Compact fusion reactors using high-temperature magnets.","India's fusion research is led by IPR, Gandhinagar.");
GS("Helion","Energy and climate","United States","Pulsed fusion power; has a power purchase deal with Microsoft.","No India link reported.");
GS("TerraPower","Energy and climate","United States","Advanced nuclear reactors backed by Bill Gates.","India link: US-India civil nuclear talks include small and advanced reactors.");
GS("X-energy","Energy and climate","United States","Small modular and high-temperature gas reactors.","Relevant to India's small modular reactor plans.");
GS("Form Energy","Energy and climate","United States","Iron-air batteries for multi-day storage.","Relevant to India's long-duration storage goals.");
GS("Electric Hydrogen","Energy and climate","United States","Large electrolysers for green hydrogen.","Relevant to the National Green Hydrogen Mission.");
GS("Climeworks","Energy and climate","Switzerland","Direct air capture of carbon dioxide.","No India link reported.");
GS("Redwood Materials","Energy and climate","United States","Battery recycling and materials.","Compare with India's Lohum and Attero.");
/* Mobility and fintech */
GS("VinFast","Mobility","Vietnam","Electric cars; built a plant in Thoothukudi, Tamil Nadu.","India link: manufacturing plant in Tamil Nadu.");
GS("Archer Aviation","Mobility","United States","Electric air taxi developer.","India link: InterGlobe, IndiGo's parent, is a partner for planned air-taxi services in India.");
GS("Stripe","Fintech","United States","Online payments infrastructure.","India link: runs a payments business for Indian merchants.");
GS("Revolut","Fintech","United Kingdom","Digital banking and money transfer.","India link: announced plans to enter India.");
