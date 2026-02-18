(function () {
  "use strict";

  var P = "ssw";

  var DEFAULTS = {
    apiBaseUrl: "https://uimsapi.culko.in/api/Suggestions/",
    accessToken: "gfh",
    position: "bottom-right",
    primaryColor: "#1e3a5f",
    accentColor: "#FF4C4C",
    zIndex: 9999,
    autoOpen: false,
    openDelay: 0,
    debug: false,
    disableContextMenu: true,
    disableInspectShortcuts: true,
  };

  var SECURITY_BOUND = false;

  var INDIA_LOCATIONS = {
    "Andhra Pradesh": [
      "Alluri Sitharama Raju",
      "Anakapalli",
      "Anantapur",
      "Annamayya",
      "Bapatla",
      "Chittoor",
      "Dr. B.R. Ambedkar Konaseema",
      "East Godavari",
      "Eluru",
      "Guntur",
      "Kakinada",
      "Krishna",
      "Kurnool",
      "Nandyal",
      "Nellore",
      "NTR",
      "Palnadu",
      "Parvathipuram Manyam",
      "Prakasam",
      "Srikakulam",
      "Sri Sathya Sai",
      "Tirupati",
      "Visakhapatnam",
      "Vizianagaram",
      "West Godavari",
      "YSR Kadapa",
    ],
    "Arunachal Pradesh": [
      "Anjaw",
      "Changlang",
      "Dibang Valley",
      "East Kameng",
      "East Siang",
      "Kamle",
      "Kra Daadi",
      "Kurung Kumey",
      "Lepa Rada",
      "Lohit",
      "Longding",
      "Lower Dibang Valley",
      "Lower Siang",
      "Lower Subansiri",
      "Namsai",
      "Pakke-Kessang",
      "Papum Pare",
      "Shi Yomi",
      "Siang",
      "Tawang",
      "Tirap",
      "Upper Dibang Valley",
      "Upper Siang",
      "Upper Subansiri",
      "West Kameng",
      "West Siang",
    ],
    Assam: [
      "Bajali",
      "Baksa",
      "Barpeta",
      "Biswanath",
      "Bongaigaon",
      "Cachar",
      "Charaideo",
      "Chirang",
      "Darrang",
      "Dhemaji",
      "Dhubri",
      "Dibrugarh",
      "Dima Hasao",
      "Goalpara",
      "Golaghat",
      "Hailakandi",
      "Hojai",
      "Jorhat",
      "Kamrup",
      "Kamrup Metropolitan",
      "Karbi Anglong",
      "Karimganj",
      "Kokrajhar",
      "Lakhimpur",
      "Majuli",
      "Morigaon",
      "Nagaon",
      "Nalbari",
      "Sivasagar",
      "Sonitpur",
      "South Salmara-Mankachar",
      "Tamulpur",
      "Tinsukia",
      "Udalguri",
      "West Karbi Anglong",
    ],
    Bihar: [
      "Araria",
      "Arwal",
      "Aurangabad",
      "Banka",
      "Begusarai",
      "Bhagalpur",
      "Bhojpur",
      "Buxar",
      "Darbhanga",
      "East Champaran",
      "Gaya",
      "Gopalganj",
      "Jamui",
      "Jehanabad",
      "Kaimur",
      "Katihar",
      "Khagaria",
      "Kishanganj",
      "Lakhisarai",
      "Madhepura",
      "Madhubani",
      "Munger",
      "Muzaffarpur",
      "Nalanda",
      "Nawada",
      "Patna",
      "Purnia",
      "Rohtas",
      "Saharsa",
      "Samastipur",
      "Saran",
      "Sheikhpura",
      "Sheohar",
      "Sitamarhi",
      "Siwan",
      "Supaul",
      "Vaishali",
      "West Champaran",
    ],
    Chhattisgarh: [
      "Balod",
      "Baloda Bazar",
      "Balrampur",
      "Bastar",
      "Bemetara",
      "Bijapur",
      "Bilaspur",
      "Dantewada",
      "Dhamtari",
      "Durg",
      "Gariaband",
      "Gaurela-Pendra-Marwahi",
      "Janjgir-Champa",
      "Jashpur",
      "Kabirdham",
      "Kanker",
      "Khairagarh-Chhui-Khadan-Gandai",
      "Kondagaon",
      "Korba",
      "Koriya",
      "Mahasamund",
      "Manendragarh-Chirmiri-Bharatpur",
      "Mohla-Manpur-Ambagarh Chowki",
      "Mungeli",
      "Narayanpur",
      "Raigarh",
      "Raipur",
      "Rajnandgaon",
      "Sakti",
      "Sarangarh-Bilaigarh",
      "Sukma",
      "Surajpur",
      "Surguja",
    ],
    Goa: ["North Goa", "South Goa"],
    Gujarat: [
      "Ahmedabad",
      "Amreli",
      "Anand",
      "Aravalli",
      "Banaskantha",
      "Bharuch",
      "Bhavnagar",
      "Botad",
      "Chhota Udaipur",
      "Dahod",
      "Dang",
      "Devbhoomi Dwarka",
      "Gandhinagar",
      "Gir Somnath",
      "Jamnagar",
      "Junagadh",
      "Kheda",
      "Kutch",
      "Mahisagar",
      "Mehsana",
      "Morbi",
      "Narmada",
      "Navsari",
      "Panchmahal",
      "Patan",
      "Porbandar",
      "Rajkot",
      "Sabarkantha",
      "Surat",
      "Surendranagar",
      "Tapi",
      "Vadodara",
      "Valsad",
    ],
    Haryana: [
      "Ambala",
      "Bhiwani",
      "Charkhi Dadri",
      "Faridabad",
      "Fatehabad",
      "Gurugram",
      "Hisar",
      "Jhajjar",
      "Jind",
      "Kaithal",
      "Karnal",
      "Kurukshetra",
      "Mahendragarh",
      "Nuh",
      "Palwal",
      "Panchkula",
      "Panipat",
      "Rewari",
      "Rohtak",
      "Sirsa",
      "Sonipat",
      "Yamunanagar",
    ],
    "Himachal Pradesh": [
      "Bilaspur",
      "Chamba",
      "Hamirpur",
      "Kangra",
      "Kinnaur",
      "Kullu",
      "Lahaul and Spiti",
      "Mandi",
      "Shimla",
      "Sirmaur",
      "Solan",
      "Una",
    ],
    Jharkhand: [
      "Bokaro",
      "Chatra",
      "Deoghar",
      "Dhanbad",
      "Dumka",
      "East Singhbhum",
      "Garhwa",
      "Giridih",
      "Godda",
      "Gumla",
      "Hazaribagh",
      "Jamtara",
      "Khunti",
      "Koderma",
      "Latehar",
      "Lohardaga",
      "Pakur",
      "Palamu",
      "Ramgarh",
      "Ranchi",
      "Sahebganj",
      "Seraikela-Kharsawan",
      "Simdega",
      "West Singhbhum",
    ],
    Karnataka: [
      "Bagalkot",
      "Ballari",
      "Belagavi",
      "Bengaluru Rural",
      "Bengaluru Urban",
      "Bidar",
      "Chamarajanagar",
      "Chikballapur",
      "Chikkamagaluru",
      "Chitradurga",
      "Dakshina Kannada",
      "Davangere",
      "Dharwad",
      "Gadag",
      "Hassan",
      "Haveri",
      "Kalaburagi",
      "Kodagu",
      "Kolar",
      "Koppal",
      "Mandya",
      "Mysuru",
      "Raichur",
      "Ramanagara",
      "Shivamogga",
      "Tumakuru",
      "Udupi",
      "Uttara Kannada",
      "Vijayanagara",
      "Vijayapura",
      "Yadgir",
    ],
    Kerala: [
      "Alappuzha",
      "Ernakulam",
      "Idukki",
      "Kannur",
      "Kasaragod",
      "Kollam",
      "Kottayam",
      "Kozhikode",
      "Malappuram",
      "Palakkad",
      "Pathanamthitta",
      "Thiruvananthapuram",
      "Thrissur",
      "Wayanad",
    ],
    "Madhya Pradesh": [
      "Agar Malwa",
      "Alirajpur",
      "Anuppur",
      "Ashoknagar",
      "Balaghat",
      "Barwani",
      "Betul",
      "Bhind",
      "Bhopal",
      "Burhanpur",
      "Chachaura (Niwari)",
      "Chhatarpur",
      "Chhindwara",
      "Damoh",
      "Datia",
      "Dewas",
      "Dhar",
      "Dindori",
      "Guna",
      "Gwalior",
      "Harda",
      "Hoshangabad (Narmadapuram)",
      "Indore",
      "Jabalpur",
      "Jhabua",
      "Katni",
      "Khandwa",
      "Khargone",
      "Maihar",
      "Mandla",
      "Mandsaur",
      "Mauganj",
      "Morena",
      "Nagda",
      "Narsinghpur",
      "Neemuch",
      "Niwari",
      "Panna",
      "Raisen",
      "Rajgarh",
      "Ratlam",
      "Rewa",
      "Sagar",
      "Satna",
      "Sehore",
      "Seoni",
      "Shahdol",
      "Shajapur",
      "Sheopur",
      "Shivpuri",
      "Sidhi",
      "Singrauli",
      "Tikamgarh",
      "Ujjain",
      "Umaria",
      "Vidisha",
    ],
    Maharashtra: [
      "Ahmednagar",
      "Akola",
      "Amravati",
      "Aurangabad (Chhatrapati Sambhajinagar)",
      "Beed",
      "Bhandara",
      "Buldhana",
      "Chandrapur",
      "Dhule",
      "Gadchiroli",
      "Gondia",
      "Hingoli",
      "Jalgaon",
      "Jalna",
      "Kolhapur",
      "Latur",
      "Mumbai City",
      "Mumbai Suburban",
      "Nagpur",
      "Nanded",
      "Nandurbar",
      "Nashik",
      "Osmanabad (Dharashiv)",
      "Palghar",
      "Parbhani",
      "Pune",
      "Raigad",
      "Ratnagiri",
      "Sangli",
      "Satara",
      "Sindhudurg",
      "Solapur",
      "Thane",
      "Wardha",
      "Washim",
      "Yavatmal",
    ],
    Manipur: [
      "Bishnupur",
      "Chandel",
      "Churachandpur",
      "Imphal East",
      "Imphal West",
      "Jiribam",
      "Kakching",
      "Kamjong",
      "Kangpokpi",
      "Noney",
      "Pherzawl",
      "Senapati",
      "Tamenglong",
      "Tengnoupal",
      "Thoubal",
      "Ukhrul",
    ],
    Meghalaya: [
      "East Garo Hills",
      "East Jaintia Hills",
      "East Khasi Hills",
      "Eastern West Khasi Hills",
      "North Garo Hills",
      "Ri Bhoi",
      "South Garo Hills",
      "South West Garo Hills",
      "South West Khasi Hills",
      "West Garo Hills",
      "West Jaintia Hills",
      "West Khasi Hills",
    ],
    Mizoram: [
      "Aizawl",
      "Champhai",
      "Hnahthial",
      "Khawzawl",
      "Kolasib",
      "Lawngtlai",
      "Lunglei",
      "Mamit",
      "Saiha",
      "Saitual",
      "Serchhip",
    ],
    Nagaland: [
      "Chumoukedima",
      "Dimapur",
      "Kiphire",
      "Kohima",
      "Longleng",
      "Mokokchung",
      "Mon",
      "Niuland",
      "Noklak",
      "Peren",
      "Phek",
      "Shamator",
      "Tseminyu",
      "Tuensang",
      "Wokha",
      "Zunheboto",
    ],
    Odisha: [
      "Angul",
      "Balangir",
      "Balasore",
      "Bargarh",
      "Bhadrak",
      "Boudh",
      "Cuttack",
      "Deogarh",
      "Dhenkanal",
      "Gajapati",
      "Ganjam",
      "Jagatsinghpur",
      "Jajpur",
      "Jharsuguda",
      "Kalahandi",
      "Kandhamal",
      "Kendrapara",
      "Kendujhar",
      "Khordha",
      "Koraput",
      "Malkangiri",
      "Mayurbhanj",
      "Nabarangpur",
      "Nayagarh",
      "Nuapada",
      "Puri",
      "Rayagada",
      "Sambalpur",
      "Sonepur",
      "Sundargarh",
    ],
    Punjab: [
      "Amritsar",
      "Barnala",
      "Bathinda",
      "Faridkot",
      "Fatehgarh Sahib",
      "Fazilka",
      "Ferozepur",
      "Gurdaspur",
      "Hoshiarpur",
      "Jalandhar",
      "Kapurthala",
      "Ludhiana",
      "Malerkotla",
      "Mansa",
      "Moga",
      "Mohali (SAS Nagar)",
      "Muktsar",
      "Pathankot",
      "Patiala",
      "Rupnagar",
      "Sangrur",
      "Shaheed Bhagat Singh Nagar",
      "Tarn Taran",
    ],
    Rajasthan: [
      "Ajmer",
      "Alwar",
      "Anupgarh",
      "Balotra",
      "Banswara",
      "Baran",
      "Barmer",
      "Beawar",
      "Bharatpur",
      "Bhilwara",
      "Bikaner",
      "Bundi",
      "Chittorgarh",
      "Churu",
      "Dausa",
      "Deeg",
      "Dholpur",
      "Didwana-Kuchaman",
      "Dudu",
      "Dungarpur",
      "Gangapur City",
      "Hanumangarh",
      "Jaipur",
      "Jaipur Rural",
      "Jaisalmer",
      "Jalore",
      "Jhalawar",
      "Jhunjhunu",
      "Jodhpur",
      "Jodhpur Rural",
      "Karauli",
      "Kekri",
      "Khairthal-Tijara",
      "Kotputli-Behror",
      "Kota",
      "Nagaur",
      "Neem Ka Thana",
      "Pali",
      "Phalodi",
      "Pratapgarh",
      "Rajsamand",
      "Salumbar",
      "Sanchore",
      "Sawai Madhopur",
      "Shahpura",
      "Sikar",
      "Sirohi",
      "Sri Ganganagar",
      "Tonk",
      "Udaipur",
    ],
    Sikkim: [
      "Gangtok (East Sikkim)",
      "Gyalshing (West Sikkim)",
      "Namchi (South Sikkim)",
      "Pakyong",
      "Soreng",
      "Mangan (North Sikkim)",
    ],
    "Tamil Nadu": [
      "Ariyalur",
      "Chengalpattu",
      "Chennai",
      "Coimbatore",
      "Cuddalore",
      "Dharmapuri",
      "Dindigul",
      "Erode",
      "Kallakurichi",
      "Kancheepuram",
      "Kanyakumari",
      "Karur",
      "Krishnagiri",
      "Madurai",
      "Mayiladuthurai",
      "Nagapattinam",
      "Namakkal",
      "Nilgiris",
      "Perambalur",
      "Pudukkottai",
      "Ramanathapuram",
      "Ranipet",
      "Salem",
      "Sivaganga",
      "Tenkasi",
      "Thanjavur",
      "Theni",
      "Thoothukudi",
      "Tiruchirappalli",
      "Tirunelveli",
      "Tirupathur",
      "Tiruppur",
      "Tiruvallur",
      "Tiruvannamalai",
      "Tiruvarur",
      "Vellore",
      "Viluppuram",
      "Virudhunagar",
    ],
    Telangana: [
      "Adilabad",
      "Bhadradri Kothagudem",
      "Hanumakonda",
      "Hyderabad",
      "Jagtial",
      "Jangaon",
      "Jayashankar Bhupalpally",
      "Jogulamba Gadwal",
      "Kamareddy",
      "Karimnagar",
      "Khammam",
      "Komaram Bheem Asifabad",
      "Mahabubabad",
      "Mahabubnagar",
      "Mancherial",
      "Medak",
      "Medchal–Malkajgiri",
      "Mulugu",
      "Nagarkurnool",
      "Nalgonda",
      "Narayanpet",
      "Nirmal",
      "Nizamabad",
      "Peddapalli",
      "Rajanna Sircilla",
      "Rangareddy",
      "Sangareddy",
      "Siddipet",
      "Suryapet",
      "Vikarabad",
      "Wanaparthy",
      "Warangal",
      "Yadadri Bhuvanagiri",
    ],
    Tripura: [
      "Dhalai",
      "Gomati",
      "Khowai",
      "North Tripura",
      "Sepahijala",
      "Sipahijala",
      "South Tripura",
      "Unakoti",
      "West Tripura",
    ],
    "Uttar Pradesh": [
      "Agra",
      "Aligarh",
      "Ambedkar Nagar",
      "Amethi",
      "Amroha",
      "Auraiya",
      "Ayodhya",
      "Azamgarh",
      "Baghpat",
      "Bahraich",
      "Ballia",
      "Balrampur",
      "Banda",
      "Barabanki",
      "Bareilly",
      "Basti",
      "Bhadohi",
      "Bijnor",
      "Budaun",
      "Bulandshahr",
      "Chandauli",
      "Chitrakoot",
      "Deoria",
      "Etah",
      "Etawah",
      "Farrukhabad",
      "Fatehpur",
      "Firozabad",
      "Gautam Buddha Nagar",
      "Ghaziabad",
      "Ghazipur",
      "Gonda",
      "Gorakhpur",
      "Hamirpur",
      "Hapur",
      "Hardoi",
      "Hathras",
      "Jalaun",
      "Jaunpur",
      "Jhansi",
      "Kannauj",
      "Kanpur Dehat",
      "Kanpur Nagar",
      "Kasganj",
      "Kaushambi",
      "Kushinagar",
      "Lakhimpur Kheri",
      "Lalitpur",
      "Lucknow",
      "Maharajganj",
      "Mahoba",
      "Mainpuri",
      "Mathura",
      "Mau",
      "Meerut",
      "Mirzapur",
      "Moradabad",
      "Muzaffarnagar",
      "Pilibhit",
      "Pratapgarh",
      "Prayagraj",
      "Raebareli",
      "Rampur",
      "Saharanpur",
      "Sambhal",
      "Sant Kabir Nagar",
      "Shahjahanpur",
      "Shamli",
      "Shravasti",
      "Siddharthnagar",
      "Sitapur",
      "Sonbhadra",
      "Sultanpur",
      "Unnao",
      "Varanasi",
    ],
    Uttarakhand: [
      "Almora",
      "Bageshwar",
      "Chamoli",
      "Champawat",
      "Dehradun",
      "Haridwar",
      "Nainital",
      "Pauri Garhwal",
      "Pithoragarh",
      "Rudraprayag",
      "Tehri Garhwal",
      "Udham Singh Nagar",
      "Uttarkashi",
    ],
    "West Bengal": [
      "Alipurduar",
      "Bankura",
      "Birbhum",
      "Cooch Behar",
      "Dakshin Dinajpur",
      "Darjeeling",
      "Hooghly",
      "Howrah",
      "Jalpaiguri",
      "Jhargram",
      "Kalimpong",
      "Kolkata",
      "Malda",
      "Murshidabad",
      "Nadia",
      "North 24 Parganas",
      "Paschim Bardhaman",
      "Paschim Medinipur",
      "Purba Bardhaman",
      "Purba Medinipur",
      "Purulia",
      "South 24 Parganas",
      "Uttar Dinajpur",
    ],
    "Andaman and Nicobar Islands": [
      "North and Middle Andaman",
      "South Andaman",
      "Nicobar",
    ],
    Chandigarh: ["Chandigarh"],
    "Dadra and Nagar Haveli and Daman and Diu": [
      "Dadra and Nagar Haveli",
      "Daman",
      "Diu",
    ],
    Delhi: [
      "Central Delhi",
      "East Delhi",
      "New Delhi",
      "North Delhi",
      "North East Delhi",
      "North West Delhi",
      "Shahdara",
      "South Delhi",
      "South East Delhi",
      "South West Delhi",
      "West Delhi",
    ],
    "Jammu & Kashmir": [
      "Anantnag",
      "Bandipora",
      "Baramulla",
      "Budgam",
      "Doda",
      "Ganderbal",
      "Jammu",
      "Kathua",
      "Kishtwar",
      "Kulgam",
      "Kupwara",
      "Poonch",
      "Pulwama",
      "Rajouri",
      "Ramban",
      "Reasi",
      "Samba",
      "Shopian",
      "Srinagar",
      "Udhampur",
    ],
    Ladakh: ["Kargil", "Leh"],
    Lakshadweep: ["Lakshadweep"],
    Puducherry: ["Karaikal", "Mahe", "Puducherry", "Yanam"],
  };

  /* ─── Helpers ─── */
  function esc(s) {
    var d = document.createElement("div");
    d.textContent = s;
    return d.innerHTML;
  }
  function uid() {
    return Math.random().toString(36).slice(2, 9);
  }

  /* ─── CSS ─── */
  function injectCSS(c) {
    if (document.getElementById(P + "-css")) return;
    var s = document.createElement("style");
    s.id = P + "-css";
    var pos = c.position === "bottom-left" ? "left" : "right";
    s.textContent = [
      /* Scoped reset — only reset box-sizing, keep inherited margins/padding */
      "#" +
        P +
        "-root,#" +
        P +
        "-root *{box-sizing:border-box;font-family:'Segoe UI',system-ui,-apple-system,sans-serif;-webkit-font-smoothing:antialiased;}",
      "#" + P + "-root{line-height:1.45;font-size:14px;color:#333;}",

      /* ──── Floating Action Button (Bubble) ──── */
      "." +
        P +
        "-fab{" +
        "position:fixed;bottom:24px;" +
        pos +
        ":24px;" +
        "width:56px;height:56px;border-radius:50%;border:none;cursor:pointer;" +
        "background:" +
        c.primaryColor +
        ";color:#fff;" +
        "display:flex;align-items:center;justify-content:center;" +
        "box-shadow:0 4px 14px rgba(0,0,0,.28);" +
        "z-index:" +
        c.zIndex +
        ";" +
        "transition:transform .3s ease,background .3s ease;" +
        "padding:0;margin:0;" +
        "}",
      "." + P + "-fab:hover{transform:scale(1.1);}",
      "." +
        P +
        "-fab svg{width:24px;height:24px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;transition:transform .3s ease;}",
      "." + P + "-fab.open svg{transform:rotate(90deg);}",

      /* ──── Chat Window ──── */
      "." +
        P +
        "-win{" +
        "position:fixed;bottom:92px;" +
        pos +
        ":24px;" +
        "width:380px;height:530px;" +
        "max-width:calc(100vw - 32px);max-height:calc(100vh - 110px);" +
        "border-radius:16px;overflow:hidden;" +
        "display:flex;flex-direction:column;" +
        "box-shadow:0 10px 40px rgba(0,0,0,.2),0 2px 10px rgba(0,0,0,.08);" +
        "z-index:" +
        (c.zIndex + 1) +
        ";" +
        "transform:translateY(16px) scale(.96);opacity:0;pointer-events:none;" +
        "transition:transform .3s cubic-bezier(.4,0,.2,1),opacity .3s cubic-bezier(.4,0,.2,1);" +
        "background:#fff;" +
        "}",
      "." +
        P +
        "-win.open{transform:translateY(0) scale(1);opacity:1;pointer-events:all;}",

      /* ──── Header ──── */
      "." +
        P +
        "-hdr{" +
        "background:" +
        c.primaryColor +
        ";" +
        "padding:14px 16px;" +
        "display:flex;align-items:center;gap:12px;" +
        "flex-shrink:0;margin:0;" +
        "}",
      "." +
        P +
        "-hdr-icon{color:rgba(255,255,255,.7);display:flex;align-items:center;}",
      "." +
        P +
        "-hdr-icon svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;}",
      "." + P + "-hdr-info{flex:1;margin:0;padding:0;}",
      "." +
        P +
        "-hdr h3{font-size:14px;font-weight:600;color:#fff;margin:0;padding:0;line-height:1.3;}",
      "." +
        P +
        "-hdr p{font-size:11px;color:rgba(255,255,255,.6);margin:0;padding:0;line-height:1.3;}",
      "." +
        P +
        "-hdr-dot{" +
        "width:10px;height:10px;border-radius:50%;background:#4ade80;margin:0;padding:0;" +
        "animation:" +
        P +
        "-pulse 2s ease-in-out infinite;" +
        "}",
      "@keyframes " + P + "-pulse{0%,100%{opacity:1}50%{opacity:.4}}",

      /* ──── Chat Body (scrollable message area) ──── */
      "." +
        P +
        "-body{" +
        "flex:1;overflow-y:auto;overflow-x:hidden;" +
        "padding:16px;" +
        "display:flex;flex-direction:column;gap:10px;" +
        "background:#f5f3ed;" +
        "scroll-behavior:smooth;" +
        "}",
      /* Custom scrollbar */
      "." + P + "-body::-webkit-scrollbar{width:5px;}",
      "." + P + "-body::-webkit-scrollbar-track{background:transparent;}",
      "." +
        P +
        "-body::-webkit-scrollbar-thumb{background:rgba(0,0,0,.15);border-radius:3px;}",
      "." +
        P +
        "-body::-webkit-scrollbar-thumb:hover{background:rgba(0,0,0,.25);}",

      /* ──── Message Rows ──── */
      "." +
        P +
        "-row{display:flex;margin:0;padding:0;animation:" +
        P +
        "-in .3s ease both;}",
      "." + P + "-row.bot{justify-content:flex-start;flex-wrap:wrap;}",
      "." + P + "-row.usr{justify-content:flex-end;}",

      /* ──── Message Bubbles ──── */
      "." +
        P +
        "-bbl{" +
        "max-width:85%;padding:10px 14px;" +
        "font-size:13.5px;line-height:1.55;" +
        "white-space:pre-line;word-wrap:break-word;overflow-wrap:break-word;" +
        "margin:0;" +
        "}",
      "." + P + "-bbl strong{font-weight:600;}",
      "." +
        P +
        "-row.bot ." +
        P +
        "-bbl{" +
        "background:#fff;color:#1a2a3a;" +
        "border-radius:16px 16px 16px 4px;" +
        "box-shadow:0 1px 3px rgba(0,0,0,.07);" +
        "}",
      "." +
        P +
        "-row.usr ." +
        P +
        "-bbl{" +
        "background:" +
        c.primaryColor +
        ";color:#fff;" +
        "border-radius:16px 16px 4px 16px;" +
        "}",
      "@keyframes " +
        P +
        "-in{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:none}}",

      /* ──── Option Pill Buttons ──── */
      "." +
        P +
        "-opts{display:flex;flex-direction:row;flex-wrap:wrap;gap:7px;margin:8px 0 2px;padding:0;width:100%;}",
      "." +
        P +
        "-opt{" +
        "border:1.5px solid rgba(30,58,95,.22);background:#fff;color:" +
        c.primaryColor +
        ";" +
        "padding:7px 16px;margin:0;" +
        "border-radius:20px;font-size:12.5px;font-weight:600;" +
        "cursor:pointer;transition:all .2s ease;white-space:nowrap;" +
        "font-family:inherit;line-height:1.3;" +
        "}",
      "." +
        P +
        "-opt:hover:not(:disabled){background:" +
        c.primaryColor +
        ";color:#fff;transform:translateY(-1px);box-shadow:0 2px 8px rgba(30,58,95,.2);}",
      "." + P + "-opt:active:not(:disabled){transform:scale(.96);}",
      "." +
        P +
        "-opt:disabled{opacity:.45;cursor:default;transform:none !important;background:#f5f5f5;color:#aaa;border-color:#ddd;}",

      /* ──── Typing Indicator ──── */
      "." +
        P +
        "-typing{display:flex;align-items:center;gap:5px;padding:12px 16px;background:#fff;border-radius:16px 16px 16px 4px;box-shadow:0 1px 3px rgba(0,0,0,.07);width:fit-content;}",
      "." +
        P +
        "-dot{width:7px;height:7px;border-radius:50%;background:rgba(0,0,0,.22);animation:" +
        P +
        "-bounce .6s ease-in-out infinite alternate;}",
      "." + P + "-dot:nth-child(2){animation-delay:.15s;}",
      "." + P + "-dot:nth-child(3){animation-delay:.3s;}",
      "@keyframes " + P + "-bounce{to{transform:translateY(-5px);opacity:.5}}",

      /* ──── Input Bar (bottom) ──── */
      "." +
        P +
        "-input-bar{border-top:1px solid #eaeaea;background:#fff;flex-shrink:0;}",

      /* Text input row */
      "." +
        P +
        "-input-row{display:flex;align-items:center;gap:8px;padding:10px 12px;margin:0;}",
      "." +
        P +
        "-input-row input{" +
        "flex:1;border:1.5px solid #e0e0e0;border-radius:10px;" +
        "padding:10px 14px;font-size:14px;outline:none;" +
        "background:#fafafa;color:#333;" +
        "transition:border-color .2s,background .2s;" +
        "font-family:inherit;margin:0;" +
        "}",
      "." +
        P +
        "-input-row input:focus{border-color:" +
        c.primaryColor +
        ";background:#fff;}",
      "." + P + "-input-row input:disabled{opacity:.5;background:#f5f5f5;}",
      "." + P + "-input-row input::placeholder{color:#aaa;}",

      /* Send button */
      "." +
        P +
        "-send{" +
        "width:40px;height:40px;border-radius:10px;border:none;" +
        "background:" +
        c.primaryColor +
        ";color:#fff;" +
        "cursor:pointer;display:flex;align-items:center;justify-content:center;" +
        "transition:opacity .2s,transform .15s;padding:0;margin:0;flex-shrink:0;" +
        "}",
      "." + P + "-send:hover:not(:disabled){transform:scale(1.05);}",
      "." + P + "-send:disabled{opacity:.3;cursor:default;transform:none;}",
      "." + P + "-send svg{width:16px;height:16px;fill:currentColor;}",

      /* ──── Select Dropdown in input area ──── */
      "." + P + "-sel-wrap{padding:10px 12px;margin:0;}",
      "." +
        P +
        "-sel-wrap select{" +
        "width:100%;border:1.5px solid #e0e0e0;border-radius:10px;" +
        "padding:10px 36px 10px 14px;font-size:14px;outline:none;" +
        "background:#fafafa;color:#333;cursor:pointer;" +
        "transition:border-color .2s,background .2s;" +
        "-webkit-appearance:none;appearance:none;" +
        "font-family:inherit;margin:0;" +
        "background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23888' stroke-width='2.5' stroke-linecap='round'%3E%3Cpath d='M6 9l6 6 6-6'/%3E%3C/svg%3E\");" +
        "background-repeat:no-repeat;background-position:right 12px center;" +
        "}",
      "." +
        P +
        "-sel-wrap select:focus{border-color:" +
        c.primaryColor +
        ";background:#fff;}",
      "." + P + "-sel-wrap select option{padding:8px;}",

      /* ──── Textarea in input area ──── */
      "." + P + "-ta-wrap{padding:10px 12px;margin:0;}",
      "." +
        P +
        "-ta-wrap textarea{" +
        "width:100%;border:1.5px solid #e0e0e0;border-radius:10px;" +
        "padding:10px 14px;font-size:14px;outline:none;" +
        "resize:none;min-height:72px;max-height:120px;" +
        "font-family:inherit;background:#fafafa;color:#333;" +
        "transition:border-color .2s,background .2s;margin:0;" +
        "}",
      "." +
        P +
        "-ta-wrap textarea:focus{border-color:" +
        c.primaryColor +
        ";background:#fff;}",
      "." + P + "-ta-wrap textarea::placeholder{color:#aaa;}",
      "." +
        P +
        "-ta-actions{display:flex;align-items:center;justify-content:space-between;margin:8px 0 0;padding:0;}",
      "." + P + "-charcount{font-size:11px;color:#aaa;margin:0;padding:0;}",
      "." + P + "-charcount.warn{color:#f59e0b;}",
      "." + P + "-charcount.over{color:#ef4444;font-weight:600;}",
      "." +
        P +
        "-ta-btn{" +
        "border:none;background:" +
        c.primaryColor +
        ";color:#fff;" +
        "padding:8px 20px;border-radius:8px;font-size:13px;font-weight:600;" +
        "cursor:pointer;display:flex;align-items:center;gap:6px;" +
        "transition:opacity .2s,transform .15s;margin:0;font-family:inherit;" +
        "}",
      "." + P + "-ta-btn:hover:not(:disabled){transform:scale(1.03);}",
      "." + P + "-ta-btn:disabled{opacity:.4;cursor:default;transform:none;}",
      "." + P + "-ta-btn svg{width:14px;height:14px;fill:currentColor;}",

      /* ──── Consent Checkbox ──── */
      "." + P + "-consent-wrap{padding:12px 14px;margin:0;}",
      "." +
        P +
        "-consent-label{" +
        "display:flex;align-items:flex-start;gap:10px;" +
        "cursor:pointer;font-size:13px;color:#555;line-height:1.5;margin:0;padding:0;" +
        "}",
      "." +
        P +
        "-consent-label input[type=checkbox]{" +
        "width:18px;height:18px;margin:1px 0 0;padding:0;" +
        "accent-color:" +
        c.primaryColor +
        ";cursor:pointer;flex-shrink:0;" +
        "}",

      /* ──── Submitting State ──── */
      "." +
        P +
        "-submitting{padding:16px;text-align:center;font-size:13px;color:#888;display:flex;align-items:center;justify-content:center;gap:8px;margin:0;}",
      "." +
        P +
        "-spinner{width:16px;height:16px;border:2.5px solid #e0e0e0;border-top-color:" +
        c.primaryColor +
        ";border-radius:50%;animation:" +
        P +
        "-spin .7s linear infinite;}",
      "@keyframes " + P + "-spin{to{transform:rotate(360deg)}}",

      /* ──── Mobile Responsive ──── */
      "@media(max-width:480px){" +
        "." +
        P +
        "-win{width:100vw;height:100vh;height:100dvh;max-height:100vh;max-height:100dvh;bottom:0;" +
        pos +
        ":0;left:0;border-radius:0;}" +
        "." +
        P +
        "-win.open~." +
        P +
        "-fab{display:none;}" +
        "." +
        P +
        "-fab{bottom:16px;" +
        pos +
        ":16px;width:52px;height:52px;}" +
        "." +
        P +
        "-input-row input{font-size:16px;}" /* prevent iOS zoom */ +
        "." +
        P +
        "-sel-wrap select{font-size:16px;}" +
        "." +
        P +
        "-ta-wrap textarea{font-size:16px;}" +
        "}",

      /* ──── Tablet ──── */
      "@media(min-width:481px) and (max-width:768px){" +
        "." +
        P +
        "-win{width:370px;height:500px;}" +
        "}",
    ].join("\n");
    document.head.appendChild(s);
  }

  /* ─── SVG ─── */
  var SVG = {
    chat: '<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>',
    x: '<svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    menu: '<svg viewBox="0 0 24 24"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>',
    send: '<svg viewBox="0 0 24 24"><path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/></svg>',
  };

  /* ─── API ─── */
  function createAPI(cfg) {
    var base = cfg.apiBaseUrl.replace(/\/$/, "");
    var tok = cfg.accessToken;

    function normalize(data) {
      return data.Table || data;
    }

    return {
      getStates: function () {
        var seen = {};
        var list = Object.keys(INDIA_LOCATIONS)
          .filter(function (name) {
            if (!name || seen[name]) return false;
            seen[name] = true;
            return true;
          })
          .map(function (name, idx) {
            return { id: String(idx + 1), name: name };
          })
          .sort(function (a, b) {
            return a.name.localeCompare(b.name);
          });
        return Promise.resolve(list);
      },
      getDistricts: function (state) {
        var districts = INDIA_LOCATIONS[state] || [];
        var seen = {};
        var list = districts
          .filter(function (n) {
            var k = String(n).toLowerCase();
            if (!n || k === "select" || seen[k]) return false;
            seen[k] = true;
            return true;
          })
          .map(function (name, idx) {
            return { id: String(idx + 1), name: name };
          })
          .sort(function (a, b) {
            return a.name.localeCompare(b.name);
          });
        return Promise.resolve(list);
      },
      getCategories: function () {
        return fetch(base + "/GetCategoryMaster?AccessToken=" + tok)
          .then(function (r) {
            return r.json();
          })
          .then(function (d) {
            return (Array.isArray(normalize(d)) ? normalize(d) : [])
              .filter(function (c) {
                var n = c.Name || c.categoryName || "";
                return n && n.toLowerCase() !== "select";
              })
              .map(function (c) {
                return { id: c.Id || c.id, name: c.Name || c.categoryName };
              });
          });
      },
      submit: function (data) {
        var stateName =
          typeof data.stateName === "string" ? data.stateName.trim() : "";
        var districtName =
          typeof data.districtName === "string"
            ? data.districtName.trim()
            : "";

        var params = new URLSearchParams({
          Name: data.name,
          EmailId: data.email,
          PhoneNo: data.phone,
          Gender: data.gender,
          AgeGroup: data.ageGroup,
          StateUT: stateName,
          District: districtName,
          Category: data.categoryId,
          Suggestion: data.message,
          IPAddress: data.ip || "0.0.0.0",
          AccessToken: tok,
        });
        var url = base + "/ToSaveSuggestionRegistration?" + params.toString();
        return fetch(url).then(function (r) {
          if (!r.ok) {
            throw new Error("API request failed with status " + r.status);
          }
          return r.json().catch(function () {
            return null;
          });
        });
      },
      getIP: function () {
        return fetch("https://api.ipify.org?format=json")
          .then(function (r) {
            return r.json();
          })
          .then(function (d) {
            return d.ip;
          })
          .catch(function () {
            return "0.0.0.0";
          });
      },
    };
  }

  /* ─── Validation ─── */
  var V = {
    name: function (v) {
      if (!v || v.trim().length < 2)
        return "Name must be at least 2 characters.";
      if (v.length > 100) return "Name must be under 100 characters.";
      return null;
    },
    phone: function (v) {
      if (!v || !/^[6-9]\d{9}$/.test(v))
        return "Please enter a valid 10-digit Indian mobile number.";
      return null;
    },
    email: function (v) {
      if (!v || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v))
        return "Please enter a valid email address.";
      return null;
    },
    message: function (v) {
      if (!v || v.trim().length < 10)
        return "Please write at least 10 characters.";
      if (v.length > 2000) return "Maximum 2000 characters allowed.";
      return null;
    },
  };

  /* ─── CATEGORIES ─── */
  var CATEGORIES = [
    { id: "suggestion", label: "Suggestion", icon: "\uD83D\uDCA1" },
    { id: "complaint", label: "Grievance", icon: "\uD83D\uDCCB" },
  ];
  var GENDERS = ["Male", "Female", "Other", "Prefer Not to Say"];
  var AGE_GROUPS = [
    { label: "Under 18", value: "17" },
    { label: "18-24", value: "18" },
    { label: "25-34", value: "25" },
    { label: "35-44", value: "35" },
    { label: "45-64", value: "45" },
    { label: "65+", value: "65" },
  ];
  var FALLBACK_TOPICS = [
    { id: 1, name: "Health and Sanitation" },
    { id: 2, name: "Education" },
    { id: 3, name: "Infrastructure and Utilities" },
    { id: 4, name: "Diaspora" },
    { id: 5, name: "Law and Order" },
    { id: 6, name: "Employment and Labor" },
    { id: 7, name: "Social Welfare and Pensions" },
    { id: 8, name: "Environment and Pollution" },
    { id: 9, name: "Corruption and Governance" },
    { id: 10, name: "Agriculture and Rural Development" },
    { id: 11, name: "Housing and Urban Development" },
    { id: 12, name: "Transportation" },
    { id: 13, name: "Consumer Rights" },
    { id: 14, name: "Women and Child Welfare" },
    { id: 15, name: "Human Rights" },
    { id: 16, name: "Other" },
  ];

  /* ═══════════════════════ WIDGET ═══════════════════════ */
  function Widget(cfg) {
    this.cfg = Object.assign({}, DEFAULTS, cfg);
    this.api = createAPI(this.cfg);
    this.isOpen = false;
    this.initialized = false;
    this.messages = [];
    this.step = "greeting";
    this.data = {};
    this.typing = false;
    this.ip = "0.0.0.0";
    // Preloaded data
    this._states = [];
    this._districts = [];
    this._categories = [];
  }

  Widget.prototype.init = function () {
    injectCSS(this.cfg);
    this._buildDOM();
    this._bindGlobal();
    this._preload();
    if (!SECURITY_BOUND) {
      SECURITY_BOUND = true;
      if (this.cfg.disableContextMenu && typeof document !== "undefined") {
        document.addEventListener(
          "contextmenu",
          function (e) {
            e.preventDefault();
            e.stopPropagation();
          },
          true,
        );
      }
      if (this.cfg.disableInspectShortcuts && typeof document !== "undefined") {
        document.addEventListener(
          "keydown",
          function (e) {
            var key = e.key || e.keyCode;
            if (key === "F12" || key === 123) {
              e.preventDefault();
              e.stopPropagation();
            }
            if (
              e.ctrlKey &&
              e.shiftKey &&
              (key === "I" ||
                key === "i" ||
                key === "J" ||
                key === "j" ||
                key === "C" ||
                key === "c")
            ) {
              e.preventDefault();
              e.stopPropagation();
            }
            if (
              e.ctrlKey &&
              (key === "U" || key === "u" || key === 85 || key === 117)
            ) {
              e.preventDefault();
              e.stopPropagation();
            }
          },
          true,
        );
      }
    }
    if (this.cfg.autoOpen) {
      var self = this;
      setTimeout(function () {
        self.open();
      }, this.cfg.openDelay || 0);
    }
  };

  Widget.prototype._preload = function () {
    var self = this;
    this.api
      .getStates()
      .then(function (d) {
        self._states = d || [];
      })
      .catch(function () {});
    this.api
      .getCategories()
      .then(function (d) {
        self._categories = d && d.length ? d : FALLBACK_TOPICS;
      })
      .catch(function () {
        self._categories = FALLBACK_TOPICS;
      });
    this.api.getIP().then(function (ip) {
      self.ip = ip;
    });
  };

  /* ─── DOM ─── */
  Widget.prototype._buildDOM = function () {
    var root = document.createElement("div");
    root.id = P + "-root";
    root.innerHTML =
      '<button class="' +
      P +
      '-fab" id="' +
      P +
      '-fab" aria-label="Open chat">' +
      SVG.chat +
      "</button>" +
      '<div class="' +
      P +
      '-win" id="' +
      P +
      '-win" role="dialog" aria-label="Live Chat" aria-modal="true">' +
      '<div class="' +
      P +
      '-hdr">' +
      '<div class="' +
      P +
      '-hdr-icon">' +
      SVG.menu +
      "</div>" +
      '<div class="' +
      P +
      '-hdr-info"><h3>Live Chat</h3><p>Satnam Singh Sandhu</p></div>' +
      '<div class="' +
      P +
      '-hdr-dot"></div>' +
      "</div>" +
      '<div class="' +
      P +
      '-body" id="' +
      P +
      '-body"></div>' +
      '<div class="' +
      P +
      '-input-bar" id="' +
      P +
      '-ibar"></div>' +
      "</div>";
    document.body.appendChild(root);
    this.root = root;
    this.fab = document.getElementById(P + "-fab");
    this.win = document.getElementById(P + "-win");
    this.body = document.getElementById(P + "-body");
    this.ibar = document.getElementById(P + "-ibar");
  };

  Widget.prototype._bindGlobal = function () {
    var self = this;
    this.fab.addEventListener("click", function () {
      self.toggle();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && self.isOpen) self.close();
    });
  };

  /* ─── Open / Close ─── */
  Widget.prototype.toggle = function () {
    this.isOpen ? this.close() : this.open();
  };

  Widget.prototype.open = function () {
    this.isOpen = true;
    this.win.classList.add("open");
    this.fab.classList.add("open");
    this.fab.innerHTML = SVG.x;
    this.fab.setAttribute("aria-label", "Close chat");
    if (!this.initialized) {
      this.initialized = true;
      this._initChat();
    }
    if (this.cfg.onOpen) this.cfg.onOpen();
  };

  Widget.prototype.close = function () {
    this.isOpen = false;
    this.win.classList.remove("open");
    this.fab.classList.remove("open");
    this.fab.innerHTML = SVG.chat;
    this.fab.setAttribute("aria-label", "Open chat");
    if (this.cfg.onClose) this.cfg.onClose();
  };

  /* ─── Messaging ─── */
  Widget.prototype._scroll = function () {
    var b = this.body;
    setTimeout(function () {
      b.scrollTop = b.scrollHeight;
    }, 60);
  };

  Widget.prototype._addBot = function (text, opts) {
    var row = document.createElement("div");
    row.className = P + "-row bot";
    var bbl = document.createElement("div");
    bbl.className = P + "-bbl";
    bbl.innerHTML = text;
    row.appendChild(bbl);

    if (opts && opts.length) {
      var wrap = document.createElement("div");
      wrap.className = P + "-opts";
      opts.forEach(function (o) {
        var btn = document.createElement("button");
        btn.className = P + "-opt";
        btn.textContent = (o.icon ? o.icon + " " : "") + o.label;
        btn.setAttribute("data-val", o.value);
        if (o.disabled) {
          btn.disabled = true;
          btn.title = "Coming soon";
        }
        wrap.appendChild(btn);
      });
      row.appendChild(wrap);
    }
    this.body.appendChild(row);
    this._scroll();
    return row;
  };

  Widget.prototype._addUser = function (text) {
    var row = document.createElement("div");
    row.className = P + "-row usr";
    var bbl = document.createElement("div");
    bbl.className = P + "-bbl";
    bbl.textContent = text;
    row.appendChild(bbl);
    this.body.appendChild(row);
    this._scroll();
  };

  Widget.prototype._showTyping = function () {
    var el = document.createElement("div");
    el.className = P + "-row bot";
    el.id = P + "-typing";
    el.innerHTML =
      '<div class="' +
      P +
      '-typing"><span class="' +
      P +
      '-dot"></span><span class="' +
      P +
      '-dot"></span><span class="' +
      P +
      '-dot"></span></div>';
    this.body.appendChild(el);
    this._scroll();
  };

  Widget.prototype._hideTyping = function () {
    var el = document.getElementById(P + "-typing");
    if (el) el.remove();
  };

  Widget.prototype._botSay = function (text, opts, cb) {
    var self = this;
    this._showTyping();
    setTimeout(function () {
      self._hideTyping();
      var row = self._addBot(text, opts);
      if (cb) cb(row);
    }, 600);
  };

  /* ─── Input Area ─── */
  Widget.prototype._showTextInput = function (placeholder, onSubmit) {
    var self = this;
    this.ibar.innerHTML =
      '<div class="' +
      P +
      '-input-row">' +
      '<input type="text" placeholder="' +
      esc(placeholder || "Type your response...") +
      '" id="' +
      P +
      '-tinput"/>' +
      '<button class="' +
      P +
      '-send" id="' +
      P +
      '-tsend" disabled>' +
      SVG.send +
      "</button></div>";
    var inp = document.getElementById(P + "-tinput");
    var btn = document.getElementById(P + "-tsend");
    inp.focus();
    inp.addEventListener("input", function () {
      btn.disabled = !inp.value.trim();
    });
    inp.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && inp.value.trim()) {
        e.preventDefault();
        doSend();
      }
    });
    btn.addEventListener("click", doSend);
    function doSend() {
      var v = inp.value.trim();
      if (v) {
        self.ibar.innerHTML = "";
        onSubmit(v);
      }
    }
  };

  Widget.prototype._showSelectInput = function (
    options,
    placeholder,
    onSelect,
  ) {
    var self = this;
    this.ibar.innerHTML =
      '<div class="' +
      P +
      '-sel-wrap"><select id="' +
      P +
      '-sinput"><option value="" disabled selected>' +
      esc(placeholder || "Select an option...") +
      "</option></select></div>";
    var sel = document.getElementById(P + "-sinput");
    options.forEach(function (o) {
      var opt = document.createElement("option");
      opt.value = typeof o === "string" ? o : o.value;
      opt.textContent = typeof o === "string" ? o : o.label;
      sel.appendChild(opt);
    });
    sel.addEventListener("change", function () {
      if (sel.value) {
        var label = sel.options[sel.selectedIndex].textContent;
        self.ibar.innerHTML = "";
        onSelect(sel.value, label);
      }
    });
    sel.focus();
  };

  Widget.prototype._showTextareaInput = function (placeholder, onSubmit) {
    var self = this;
    this.ibar.innerHTML =
      '<div class="' +
      P +
      '-ta-wrap">' +
      '<textarea id="' +
      P +
      '-tainput" placeholder="' +
      esc(placeholder || "Type your detailed submission...") +
      '" maxlength="2000"></textarea>' +
      '<div class="' +
      P +
      '-ta-actions"><span class="' +
      P +
      '-charcount" id="' +
      P +
      '-cc">0 / 2000</span>' +
      '<button class="' +
      P +
      '-ta-btn" id="' +
      P +
      '-tabtn" disabled>' +
      SVG.send +
      " Submit</button></div></div>";
    var ta = document.getElementById(P + "-tainput");
    var btn = document.getElementById(P + "-tabtn");
    var cc = document.getElementById(P + "-cc");
    ta.focus();
    ta.addEventListener("input", function () {
      var len = ta.value.length;
      cc.textContent = len + " / 2000";
      cc.className =
        P + "-charcount" + (len > 1950 ? " over" : len > 1900 ? " warn" : "");
      btn.disabled = ta.value.trim().length < 10;
    });
    btn.addEventListener("click", function () {
      var v = ta.value.trim();
      if (v && v.length >= 10) {
        self.ibar.innerHTML = "";
        onSubmit(v);
      }
    });
  };

  Widget.prototype._showConsentInput = function (onConsent) {
    var self = this;
    this.ibar.innerHTML =
      '<div class="' +
      P +
      '-consent-wrap"><label class="' +
      P +
      '-consent-label">' +
      '<input type="checkbox" id="' +
      P +
      '-cbox"/>' +
      "<span>I agree that my submitted data is being collected and stored.</span></label></div>";
    document
      .getElementById(P + "-cbox")
      .addEventListener("change", function () {
        if (this.checked) {
          self.ibar.innerHTML = "";
          onConsent();
        }
      });
  };

  Widget.prototype._showSubmitting = function () {
    this.ibar.innerHTML =
      '<div class="' +
      P +
      '-submitting"><span class="' +
      P +
      '-spinner"></span> Submitting...</div>';
  };

  Widget.prototype._clearInput = function () {
    this.ibar.innerHTML = "";
  };

  /* ─── Disable previously shown option buttons ─── */
  Widget.prototype._disableOpts = function () {
    this.body
      .querySelectorAll("." + P + "-opt:not(:disabled)")
      .forEach(function (b) {
        b.disabled = true;
      });
  };

  /* ═══════════════ CONVERSATION FLOW ═══════════════ */
  Widget.prototype._initChat = function () {
    var self = this;
    this._addBot("Hello! \uD83D\uDE4F");
    setTimeout(function () {
      var opts = CATEGORIES.map(function (c) {
        return {
          label: c.label,
          value: c.id,
          icon: c.icon,
          disabled: c.id === "enquiry" || c.id === "opinion",
        };
      });
      self._botSay(
        "This is <strong>Satnam Singh Sandhu</strong> Official AI Chatbot.\n\n What would you like to talk Today:",
        opts,
        function (row) {
          self.step = "category";
          row.querySelectorAll("." + P + "-opt").forEach(function (btn) {
            btn.addEventListener("click", function () {
              if (btn.disabled) return;
              self._handleInput(btn.getAttribute("data-val"));
            });
          });
        },
      );
    }, 500);
  };

  Widget.prototype._handleInput = function (value, label) {
    var self = this;

    switch (this.step) {
      case "category":
        var cat = CATEGORIES.find(function (c) {
          return c.id === value;
        });
        this.data.category = value;
        this._disableOpts();
        this._addUser(cat ? cat.icon + " " + cat.label : value);
        this._botSay(
          "Great! I'll help you submit your " +
            (cat ? cat.label.toLowerCase() : value) +
            ". First, may I have your <strong>name</strong>?",
          null,
          function () {
            self.step = "name";
            self._showTextInput("Enter your name", function (v) {
              self._handleInput(v);
            });
          },
        );
        break;

      case "name":
        var nameErr = V.name(value);
        if (nameErr) {
          this._botSay(nameErr, null, function () {
            self._showTextInput("Enter your name", function (v) {
              self._handleInput(v);
            });
          });
          return;
        }
        this.data.name = value;
        this._addUser(value);
        var catLabel2 =
          (
            CATEGORIES.find(function (c) {
              return c.id === self.data.category;
            }) || {}
          ).label || self.data.category;
        this._botSay(
          "Thank you, <strong>" +
            esc(value) +
            "</strong>!\nWhat topic does your <strong>" +
            esc(catLabel2.toLowerCase()) +
            "</strong> relate to?",
          null,
          function () {
            self.step = "topic";
            var opts = self._categories.map(function (c) {
              return { value: String(c.id), label: c.name };
            });
            self._showSelectInput(
              opts,
              "Select topic category...",
              function (val, lbl) {
                self._handleInput(val, lbl);
              },
            );
          },
        );
        break;

      case "topic":
        this.data.categoryId = value;
        this.data.topicName = label || value;
        this._addUser(this.data.topicName);
        this._botSay(
          "Please share your <strong>" + ((CATEGORIES.find(function (c) { return c.id === self.data.category; }) || {}).label || self.data.category).toLowerCase() + "</strong> in detail:",
          null,
          function () {
            self.step = "message";
            self._showTextareaInput(
              "Write your detailed submission...",
              function (v) {
                self._handleInput(v);
              },
            );
          },
        );
        break;

      case "message":
        var msgErr = V.message(value);
        if (msgErr) {
          this._botSay(msgErr, null, function () {
            self._showTextareaInput(
              "Write your detailed submission...",
              function (v) {
                self._handleInput(v);
              },
            );
          });
          return;
        }
        this.data.message = value;
        this._addUser(
          value.length > 80 ? value.substring(0, 80) + "..." : value,
        );
        this._botSay(
          "Thankyou! May I have your <strong>phone number</strong>?",
          null,
          function () {
            self.step = "phone";
            self._showTextInput("10-digit mobile number", function (v) {
              self._handleInput(v);
            });
          },
        );
        break;

      case "phone":
        var phoneErr = V.phone(value);
        if (phoneErr) {
          this._botSay(phoneErr, null, function () {
            self._showTextInput("10-digit mobile number", function (v) {
              self._handleInput(v);
            });
          });
          return;
        }
        this.data.phone = value;
        this._addUser(value);
        this._botSay(
          "Thankyou! What is your <strong>email address</strong>?",
          null,
          function () {
            self.step = "email";
            self._showTextInput("Enter your email", function (v) {
              self._handleInput(v);
            });
          },
        );
        break;

      case "email":
        var emailErr = V.email(value);
        if (emailErr) {
          this._botSay(emailErr, null, function () {
            self._showTextInput("Enter your email", function (v) {
              self._handleInput(v);
            });
          });
          return;
        }
        this.data.email = value;
        this._addUser(value);
        this._botSay(
          "Great! Which <strong>State/UT</strong> are you from?",
          null,
          function () {
            self.step = "state";
            var opts = self._states.map(function (s) {
              return { value: String(s.id), label: s.name };
            });
            self._showSelectInput(
              opts,
              "Select your State/UT...",
              function (val) {
                self._handleInput(val);
              },
            );
          },
        );
        break;

      case "state":
        var stateObj = self._states.find(function (s) {
          return String(s.id) === String(value);
        });
        this.data.stateId = value;
        this.data.stateName = stateObj ? stateObj.name : value;
        this._addUser(this.data.stateName);
        this._botSay(
          "Great! Which <strong>District</strong> are you from?",
          null,
          function () {
            self.step = "district";
            self.api
              .getDistricts(self.data.stateName)
              .then(function (districts) {
                self._districts = districts || [];
                if (self._districts.length === 0) {
                  self._hideTyping();
                  self._addBot(
                    "Please type your <strong>district</strong> name.",
                  );
                  self._showTextInput("Enter your district", function (v) {
                    self.data.districtId = v;
                    self.data.districtName = v;
                    self._addUser(v);
                    self._afterDistrict();
                  });
                } else {
                  var opts = self._districts.map(function (d) {
                    return { value: String(d.id), label: d.name };
                  });
                  self._showSelectInput(
                    opts,
                    "Select your district...",
                    function (val, lbl) {
                      self.data.districtId = val;
                      self.data.districtName = lbl;
                      self._addUser(lbl);
                      self._afterDistrict();
                    },
                  );
                }
              })
              .catch(function () {
                self._addBot(
                  "Could not load districts. Please type your district name.",
                );
                self._showTextInput("Enter your district", function (v) {
                  self.data.districtId = v;
                  self.data.districtName = v;
                  self._addUser(v);
                  self._afterDistrict();
                });
              });
          },
        );
        break;

      case "gender":
        this.data.gender = value;
        this._disableOpts();
        this._addUser(value);
        this._botSay(
          "Got it! Please select your <strong>age group</strong>:",
          AGE_GROUPS.map(function (a) {
            return { label: a.label, value: a.value };
          }),
          function (row) {
            self.step = "age";
            row.querySelectorAll("." + P + "-opt").forEach(function (btn) {
              btn.addEventListener("click", function () {
                self._handleInput(btn.getAttribute("data-val"));
              });
            });
          },
        );
        break;

      case "age":
        this.data.ageGroup = value;
        this._disableOpts();
        var ageLabel =
          (
            AGE_GROUPS.find(function (a) {
              return a.value === value;
            }) || {}
          ).label || value;
        this._addUser(ageLabel);
        this._botSay("Before submitting, please confirm:", null, function () {
          self.step = "consent";
          self._showConsentInput(function () {
            self._handleInput("consent");
          });
        });
        break;

      case "consent":
        this.data.consent = true;
        this._addUser("I agree \u2713");
        this._submitData();
        break;

      case "success":
        if (value === "restart") {
          this.body.innerHTML = "";
          this.ibar.innerHTML = "";
          this.data = {};
          this.step = "greeting";
          this.initialized = false;
          this._initChat();
        } else if (value === "close") {
          this.close();
        }
        break;

      case "error":
        if (value === "retry") {
          this._submitData();
        }
        break;
    }
  };

  Widget.prototype._afterDistrict = function () {
    var self = this;
    this._botSay(
      "What is your <strong>gender</strong>?",
      GENDERS.map(function (g) {
        return { label: g, value: g };
      }),
      function (row) {
        self.step = "gender";
        row.querySelectorAll("." + P + "-opt").forEach(function (btn) {
          btn.addEventListener("click", function () {
            self._handleInput(btn.getAttribute("data-val"));
          });
        });
      },
    );
  };

  /* ─── Pre-submission Validation ─── */
  Widget.prototype._validateData = function () {
    var errors = [];
    if (!this.data.name || !this.data.name.trim())
      errors.push("Name is missing");
    if (!this.data.email || !this.data.email.trim())
      errors.push("Email is missing");
    if (!this.data.phone || !this.data.phone.trim())
      errors.push("Phone is missing");
    if (!this.data.gender) errors.push("Gender is missing");
    if (!this.data.ageGroup) errors.push("Age Group is missing");
    if (!this.data.stateName || !this.data.stateName.trim())
      errors.push("State name is missing");
    if (!this.data.districtName || !this.data.districtName.trim())
      errors.push("District name is missing");
    if (!this.data.categoryId) errors.push("Category ID is missing");
    if (!this.data.message || this.data.message.trim().length < 10)
      errors.push("Message is missing or too short");
    if (!this.ip || this.ip === "0.0.0.0")
      errors.push("IP Address detection failed");
    return errors;
  };

  /* ─── Submit ─── */
  Widget.prototype._submitData = function () {
    var self = this;

    var validationErrors = this._validateData();
    if (validationErrors.length > 0) {
      if (this.cfg.debug)
        console.error("Cannot submit - Missing data:", validationErrors);
      this._addBot(
        "Some required information is missing: " +
          validationErrors.join(", ") +
          ". Please review your details and try again.",
      );
      return;
    }

    this.step = "submitting";
    this._showSubmitting();

    var submitPayload = {
      name: this.data.name,
      email: this.data.email,
      phone: this.data.phone,
      gender: this.data.gender,
      ageGroup: this.data.ageGroup,
      stateId: this.data.stateId,
      stateName: this.data.stateName,
      districtId: this.data.districtId,
      districtName: this.data.districtName,
      categoryId: this.data.categoryId,
      message: this.data.message,
      ip: this.ip,
    };

    this.api
      .submit(submitPayload)
      .then(function () {
        self._clearInput();
        self.step = "success";
        var catLabel =
          (
            CATEGORIES.find(function (c) {
              return c.id === self.data.category;
            }) || {}
          ).label || self.data.category;
        self._botSay(
          "Thank you, <strong>" +
            esc(self.data.name) +
            "</strong>! Your <strong>" +
            esc(catLabel.toLowerCase()) +
            "</strong> has been submitted successfully.\n\n" +
            "We appreciate you taking the time to share your thoughts <strong>Satnam Singh Sandhu</strong>. AI Assistant\n\n" +
            "Would you like to submit another?",
          [
            { label: "Yes, Submit Another", value: "restart" },
            { label: "No, Close Chat", value: "close" },
          ],
          function (row) {
            row.querySelectorAll("." + P + "-opt").forEach(function (btn) {
              btn.addEventListener("click", function () {
                self._disableOpts();
                self._handleInput(btn.getAttribute("data-val"));
              });
            });
          },
        );
        if (self.cfg.onSubmit) self.cfg.onSubmit(self.data);
      })
      .catch(function (err) {
        if (self.cfg.debug) console.error("Submission FAILED:", err);
        self._clearInput();
        self.step = "error";
        self._botSay(
          "Sorry, something went wrong while submitting. Please try again.",
          [{ label: "Try Again", value: "retry" }],
          function (row) {
            row.querySelectorAll("." + P + "-opt").forEach(function (btn) {
              btn.addEventListener("click", function () {
                self._disableOpts();
                self._handleInput(btn.getAttribute("data-val"));
              });
            });
          },
        );
        if (self.cfg.onError) self.cfg.onError(err);
      });
  };

  /* ─── Destroy ─── */
  Widget.prototype.destroy = function () {
    if (this.root && this.root.parentNode)
      this.root.parentNode.removeChild(this.root);
    var css = document.getElementById(P + "-css");
    if (css) css.remove();
  };

  /* ═══════════════ PUBLIC API ═══════════════ */
  window.ChatWidget = {
    _i: null,
    init: function (opts) {
      if (this._i) this._i.destroy();
      this._i = new Widget(opts || {});
      this._i.init();
    },
    open: function () {
      if (this._i) this._i.open();
    },
    close: function () {
      if (this._i) this._i.close();
    },
    destroy: function () {
      if (this._i) {
        this._i.destroy();
        this._i = null;
      }
    },
  };
})();
