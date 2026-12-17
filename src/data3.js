// ===== Pack 3 (Dec 12, 2026): biotech, quantum & AI, recategorisation, place gazetteer =====
const RECAT = {
 "Genome Valley, Hyderabad":["bio","India's first organised life-sciences cluster and the 'vaccine hub of India', with Bharat Biotech, Biological E and Dr Reddy's, plus global R&D centres. Bharat Biotech has a ~$75 mn cell and gene therapy site here, and Telangana's Life Sciences Policy 2026–30 targets $25 bn of investment.","Biotech cluster · policy target: $25 bn by 2030"],
 "Hyderabad Pharma City":["bio",null,null],
 "Amaravati Quantum Valley":["quantum","India's first quantum-computing park, under the National Quantum Mission, aiming to install a ~133-qubit IBM-built quantum computer in 2026. Andhra Pradesh also launched India's first quantum reference facility in April 2026, and a quantum hardware milestone at −269 °C was reported in June 2026.","IBM partnership · National Quantum Mission"],
 "Yotta / IndiaAI GPU Cluster, Greater Noida":["quantum",null,null]
};
for (const p of P) if (RECAT[p[0]]) { const r = RECAT[p[0]]; p[1]=r[0]; if (r[1]) p[6]=r[1]; if (r[2]) p[7]=r[2]; }

P.push(
// ---------- BIOTECH, PHARMA & MEDTECH ----------
["Bulk Drug Park, Jambusar (Bharuch)","bio","uc",22.05,72.80,"Gujarat","One of three bulk drug (API) parks approved in 2020 to cut import dependence. Common infrastructure is being built with central grants.","Scheme outlay: ₹3,000 cr for 3 parks"],
["Bulk Drug Park, Una (Haroli)","bio","uc",31.47,76.27,"Himachal Pradesh","Bulk drug park in Una district under the central scheme; common facilities are under development.","Scheme outlay: ₹3,000 cr for 3 parks"],
["Bulk Drug Park, Nakkapalli (Anakapalli)","bio","uc",17.35,82.70,"Andhra Pradesh","Bulk drug park near Visakhapatnam's pharma belt, under the central scheme.","Scheme outlay: ₹3,000 cr for 3 parks"],
["Medical Device Park, Greater Noida","bio","uc",28.38,77.58,"Uttar Pradesh","One of three medical device parks under the central scheme. Civil work on common facilities is at an advanced stage.","Medical devices"],
["Medical Device Park, Ujjain (Vikram Udyogpuri)","bio","uc",23.10,75.82,"Madhya Pradesh","Medical device park under the central scheme, with common facilities in the final stage of construction.","Medical devices"],
["Medical Device Park, Kancheepuram (Oragadam)","bio","uc",12.84,79.95,"Tamil Nadu","Medical device park in the Chennai manufacturing belt, with common facilities in the final stage of construction.","Medical devices"],
["Andhra Pradesh MedTech Zone (AMTZ), Visakhapatnam","bio","op",17.69,83.14,"Andhra Pradesh","Medical-device manufacturing zone and shared-facility campus, expanding a genomics ecosystem through 2026 partnerships.","MedTech zone"],
["Bio360 Life Sciences Park, Thiruvananthapuram","bio","uc",8.60,76.88,"Kerala","Kerala's life-sciences park. A CSIR-NIIST innovation and entrepreneurship hub had its foundation laid in January 2026.","Life-sciences park"],
["BRIC-RGCB GMP Facility (CAR-T), Thiruvananthapuram","bio","part",8.50,76.94,"Kerala","New GMP facility for CAR-T and cell-based therapies, announced in March 2026.","Cell therapy"],
["Ahmedabad–Vadodara Life Sciences Belt","bio","op",22.60,72.95,"Gujarat","One of India's most mature life-sciences corridors, combining large-scale pharma manufacturing with growing biotech research.","Pharma & biotech belt"],
["Biotech Park, Lucknow","bio","op",26.87,81.02,"Uttar Pradesh","Biotech park set up jointly by DBT and the UP government; functioning since 2007.","DBT-supported"],
["Chhattisgarh Biotech Park, Naya Raipur","bio","op",21.16,81.78,"Chhattisgarh","DBT-supported biotech park in the planned capital city.","DBT-supported"],
["Guwahati Biotech Park","bio","op",26.14,91.73,"Assam","The first biotech park in North East India.","DBT-supported"],
["TICEL Biotech Park, Chennai","bio","op",12.99,80.24,"Tamil Nadu","TIDCO centre for life sciences, near the OMR IT corridor.","DBT-supported"],
["Visakhapatnam Marine Biotech Park (proposed)","bio","prop",17.72,83.30,"Andhra Pradesh","Proposed marine biotechnology park on the east coast.","Proposed"],

// ---------- QUANTUM & AI ----------
["NQM Quantum Computing T-Hub, IISc Bengaluru","quantum","uc",13.02,77.57,"Karnataka","Thematic hub for quantum computing (Foundation for QC Innovation), part of the ₹6,003.65 cr, 8-year National Quantum Mission. The mission's four hubs bring together 152 researchers from 43 institutions.","NQM outlay: ₹6,003.65 cr"],
["NQM Quantum Communication T-Hub, IIT Madras","quantum","uc",12.99,80.23,"Tamil Nadu","Thematic hub for quantum communication (IITM–CDOT Samgnya Technologies Foundation), working with C-DOT Delhi.","National Quantum Mission"],
["NQM Quantum Sensing & Metrology T-Hub, IIT Bombay","quantum","uc",19.13,72.92,"Maharashtra","Thematic hub for quantum sensing and metrology (Qmet Tech Foundation): magnetometers, atomic clocks and single-photon devices.","National Quantum Mission"],
["NQM Quantum Materials & Devices T-Hub, IIT Delhi","quantum","uc",28.55,77.19,"Delhi","Thematic hub for quantum materials and devices (QMD Foundation).","National Quantum Mission"]
);

// ---------- Gazetteer: [name, type, state, lat, lon] (district entries are district headquarters; filters use a radius) ----------
const PLACES = [
// metros & large cities
["Delhi","city","Delhi",28.61,77.21],["Mumbai","city","Maharashtra",19.08,72.88],["Bengaluru","city","Karnataka",12.97,77.59],["Hyderabad","city","Telangana",17.39,78.49],
["Chennai","city","Tamil Nadu",13.08,80.27],["Kolkata","city","West Bengal",22.57,88.36],["Pune","city","Maharashtra",18.52,73.86],["Ahmedabad","city","Gujarat",23.03,72.58],
["Surat","city","Gujarat",21.17,72.83],["Jaipur","city","Rajasthan",26.91,75.79],["Lucknow","city","Uttar Pradesh",26.85,80.95],["Kanpur","city","Uttar Pradesh",26.45,80.33],
["Nagpur","city","Maharashtra",21.15,79.09],["Indore","city","Madhya Pradesh",22.72,75.86],["Bhopal","city","Madhya Pradesh",23.26,77.41],["Patna","city","Bihar",25.60,85.14],
["Visakhapatnam","city","Andhra Pradesh",17.69,83.22],["Vadodara","city","Gujarat",22.31,73.18],["Coimbatore","city","Tamil Nadu",11.02,76.96],["Kochi","city","Kerala",9.93,76.27],
["Thiruvananthapuram","city","Kerala",8.52,76.94],["Bhubaneswar","city","Odisha",20.30,85.82],["Chandigarh","city","Chandigarh",30.73,76.78],["Guwahati","city","Assam",26.14,91.74],
["Gurugram","city","Haryana",28.46,77.03],["Noida","city","Uttar Pradesh",28.54,77.39],["Ghaziabad","city","Uttar Pradesh",28.67,77.45],["Faridabad","city","Haryana",28.41,77.31],
["Navi Mumbai","city","Maharashtra",19.03,73.03],["Thane","city","Maharashtra",19.22,72.98],["Nashik","city","Maharashtra",20.00,73.79],["Aurangabad (Chhatrapati Sambhajinagar)","city","Maharashtra",19.88,75.34],
["Raipur","city","Chhattisgarh",21.25,81.63],["Ranchi","city","Jharkhand",23.34,85.31],["Jamshedpur","city","Jharkhand",22.80,86.20],["Dehradun","city","Uttarakhand",30.32,78.03],
["Amritsar","city","Punjab",31.63,74.87],["Ludhiana","city","Punjab",30.90,75.86],["Jalandhar","city","Punjab",31.33,75.58],["Srinagar","city","J&K",34.08,74.80],
["Jammu","city","J&K",32.73,74.86],["Leh","city","Ladakh",34.16,77.58],["Shimla","city","Himachal Pradesh",31.10,77.17],["Varanasi","city","Uttar Pradesh",25.32,83.00],
["Prayagraj","city","Uttar Pradesh",25.43,81.85],["Agra","city","Uttar Pradesh",27.18,78.01],["Meerut","city","Uttar Pradesh",28.98,77.71],["Gorakhpur","city","Uttar Pradesh",26.76,83.37],
["Jodhpur","city","Rajasthan",26.29,73.02],["Udaipur","city","Rajasthan",24.59,73.71],["Kota","city","Rajasthan",25.18,75.83],["Rajkot","city","Gujarat",22.30,70.80],
["Jamnagar","city","Gujarat",22.47,70.06],["Bhavnagar","city","Gujarat",21.76,72.15],["Mangaluru","city","Karnataka",12.91,74.86],["Mysuru","city","Karnataka",12.30,76.64],
["Hubballi–Dharwad","city","Karnataka",15.36,75.12],["Belagavi","city","Karnataka",15.85,74.50],["Madurai","city","Tamil Nadu",9.93,78.12],["Tiruchirappalli","city","Tamil Nadu",10.80,78.69],
["Salem","city","Tamil Nadu",11.66,78.15],["Hosur","city","Tamil Nadu",12.74,77.83],["Vijayawada","city","Andhra Pradesh",16.51,80.65],["Tirupati","city","Andhra Pradesh",13.63,79.42],
["Warangal","city","Telangana",17.97,79.60],["Kozhikode","city","Kerala",11.26,75.78],["Cuttack","city","Odisha",20.46,85.88],["Siliguri","city","West Bengal",26.72,88.43],
["Gangtok","city","Sikkim",27.33,88.61],["Imphal","city","Manipur",24.82,93.94],["Aizawl","city","Mizoram",23.73,92.72],["Shillong","city","Meghalaya",25.58,91.89],
["Itanagar","city","Arunachal Pradesh",27.09,93.62],["Agartala","city","Tripura",23.83,91.28],["Kohima","city","Nagaland",25.67,94.11],["Panaji","city","Goa",15.50,73.83],
["Port Blair","city","Andaman & Nicobar",11.62,92.73],["Puducherry","city","Puducherry",11.93,79.83],["Dibrugarh","city","Assam",27.47,94.91],["Haridwar","city","Uttarakhand",29.95,78.16],
// districts & project-heavy areas
["Kutch (Bhuj)","district","Gujarat",23.25,69.67],["Gandhinagar","district","Gujarat",23.22,72.64],["Dholera (Ahmedabad dist.)","district","Gujarat",22.25,72.19],["Sanand","district","Gujarat",22.99,72.38],
["Bharuch","district","Gujarat",21.70,72.99],["Gautam Buddh Nagar (Noida–Jewar)","district","Uttar Pradesh",28.35,77.55],["Jhansi","district","Uttar Pradesh",25.45,78.57],["Aligarh","district","Uttar Pradesh",27.88,78.08],
["Chitrakoot","district","Uttar Pradesh",25.20,80.85],["Hardoi","district","Uttar Pradesh",27.40,80.13],["Thoothukudi (Tuticorin)","district","Tamil Nadu",8.76,78.13],["Tirunelveli","district","Tamil Nadu",8.73,77.70],
["Kancheepuram–Chengalpattu","district","Tamil Nadu",12.84,79.70],["Krishnagiri","district","Tamil Nadu",12.52,78.21],["Kanyakumari","district","Tamil Nadu",8.18,77.43],["Rameswaram (Ramanathapuram)","district","Tamil Nadu",9.29,79.31],
["Nellore (Sriharikota)","district","Andhra Pradesh",14.44,79.99],["Anakapalli","district","Andhra Pradesh",17.69,83.00],["Kakinada","district","Andhra Pradesh",16.99,82.25],["Kadapa","district","Andhra Pradesh",14.47,78.82],
["Anantapur (Pavagada belt)","district","Andhra Pradesh",14.68,77.60],["Kurnool","district","Andhra Pradesh",15.83,78.04],["Guntur (Amaravati)","district","Andhra Pradesh",16.31,80.44],["Rangareddy (Future City)","district","Telangana",17.20,78.45],
["Sangareddy","district","Telangana",17.62,78.08],["Medchal–Malkajgiri (Genome Valley)","district","Telangana",17.63,78.48],["Palghar (Vadhavan)","district","Maharashtra",19.70,72.77],["Raigad (Alibag)","district","Maharashtra",18.64,72.88],
["Hingoli","district","Maharashtra",19.72,77.15],["Ratnagiri (Jaitapur)","district","Maharashtra",16.99,73.31],["Solapur","district","Maharashtra",17.66,75.91],["Tumakuru","district","Karnataka",13.34,77.10],
["Bengaluru Rural (Devanahalli)","district","Karnataka",13.24,77.71],["Chitradurga (Challakere)","district","Karnataka",14.23,76.40],["Uttara Kannada (Karwar)","district","Karnataka",14.80,74.13],["Khordha (Bhubaneswar)","district","Odisha",20.18,85.62],
["Balasore (Chandipur)","district","Odisha",21.49,86.93],["Jagatsinghpur (Paradip)","district","Odisha",20.26,86.17],["Morigaon (Jagiroad)","district","Assam",26.25,92.34],["SAS Nagar (Mohali)","district","Punjab",30.70,76.72],
["Una","district","Himachal Pradesh",31.47,76.27],["Alwar (Bhiwadi)","district","Rajasthan",27.55,76.60],["Banswara","district","Rajasthan",23.55,74.44],["Chittorgarh (Rawatbhata)","district","Rajasthan",24.88,75.60],
["Jaisalmer","district","Rajasthan",26.92,70.91],["Ujjain","district","Madhya Pradesh",23.18,75.78],["Narsinghpur (Chutka belt)","district","Madhya Pradesh",22.95,79.19],["Gaya","district","Bihar",24.80,84.99],
["Darbhanga","district","Bihar",26.15,85.90],["Bilaspur (Chhattisgarh)","district","Chhattisgarh",22.08,82.15],["Tawang","district","Arunachal Pradesh",27.59,91.86],["Kargil","district","Ladakh",34.56,76.13],
["Gurdaspur–Pathankot","district","Punjab",32.27,75.65],["Udhampur","district","J&K",32.92,75.14],["Ramban","district","J&K",33.24,75.24],["Rewari","district","Haryana",28.19,76.62],
["Sonipat","district","Haryana",28.99,77.02],["Jhajjar","district","Haryana",28.61,76.66],["Fatehabad","district","Haryana",29.51,75.45],["Thrissur","district","Kerala",10.53,76.21],
["Ernakulam","district","Kerala",9.98,76.28],["Palakkad","district","Kerala",10.78,76.65],["Mangaluru–Udupi","district","Karnataka",13.34,74.74],["Nicobar (Great Nicobar)","district","Andhra Pradesh",7.00,93.85]
];
PLACES[PLACES.length-1] = ["Great Nicobar","district","Andaman & Nicobar",7.00,93.85];
