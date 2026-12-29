;(function (global) {
  if (!global.CURRICULUM) return;

  function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }

  var places = [
    { en: "market", hi: "bazaar" }, { en: "school", hi: "school" }, { en: "office", hi: "office" },
    { en: "park", hi: "park" }, { en: "station", hi: "station" }, { en: "hospital", hi: "aspataal" },
    { en: "library", hi: "pustakalaya" }, { en: "mall", hi: "mall" }, { en: "village", hi: "gaon" },
    { en: "hotel", hi: "hotel" }, { en: "temple", hi: "mandir" }, { en: "police station", hi: "police station" }
  ];
  var foods = [
    { en: "rice", hi: "chawal" }, { en: "vegetables", hi: "sabzi" }, { en: "bread", hi: "roti" },
    { en: "fruits", hi: "phal" }, { en: "noodles", hi: "noodles" }, { en: "soup", hi: "soup" },
    { en: "eggs", hi: "ande" }, { en: "salad", hi: "salad" }, { en: "sweets", hi: "mithai" }, { en: "curry", hi: "curry" }
  ];
  var drinks = [
    { en: "tea", hi: "chai" }, { en: "coffee", hi: "coffee" }, { en: "milk", hi: "doodh" },
    { en: "water", hi: "paani" }, { en: "juice", hi: "juice" }
  ];
  var people = [
    { en: "my friend", hi: "apne dost", kw: "friend" }, { en: "my brother", hi: "apne bhai", kw: "brother" },
    { en: "my sister", hi: "apni behen", kw: "sister" }, { en: "my mother", hi: "meri mummy", kw: "mother" },
    { en: "my father", hi: "mere papa", kw: "father" }, { en: "my teacher", hi: "apne teacher", kw: "teacher" }
  ];
  var activities = [
    { en: "buy vegetables", hi: "sabzi kharidna", futureHi: "sabzi kharidunga", kw: "vegetables" },
    { en: "meet my friend", hi: "apne dost se milna", futureHi: "apne dost se milunga", kw: "friend" },
    { en: "read a book", hi: "ek kitab padhna", futureHi: "ek kitab padhunga", kw: "book" },
    { en: "learn English", hi: "English seekhna", futureHi: "English sikhunga", kw: "english" },
    { en: "play cricket", hi: "cricket khelna", futureHi: "cricket khelunga", kw: "cricket" },
    { en: "watch a movie", hi: "ek film dekhna", futureHi: "ek film dekhunga", kw: "movie" },
    { en: "drink tea", hi: "chai peena", futureHi: "chai piunga", kw: "tea" },
    { en: "cook food", hi: "khana pakana", futureHi: "khana pakaunga", kw: "food" },
    { en: "travel to Delhi", hi: "Delhi jana", futureHi: "Delhi jaunga", kw: "delhi" },
    { en: "speak English", hi: "English bolna", futureHi: "English bolunga", kw: "english" }
  ];
  var pasts = [
    { en: "went to the market", hi: "bazaar gaya", kw: "went" },
    { en: "ate hot food", hi: "garam khana khaya", kw: "ate" },
    { en: "watched a movie", hi: "ek film dekhi", kw: "watched" },
    { en: "played cricket", hi: "cricket khela", kw: "played" },
    { en: "visited my friend", hi: "apne dost se mila", kw: "visited" },
    { en: "bought a new shirt", hi: "ek nayi shirt kharidi", kw: "bought" },
    { en: "read a good book", hi: "ek achhi kitab padhi", kw: "read" },
    { en: "met my teacher", hi: "apne teacher se mila", kw: "met" },
    { en: "helped my mother", hi: "apni mummy ki madad ki", kw: "helped" },
    { en: "travelled to Jaipur", hi: "Jaipur gaya", kw: "travelled" }
  ];
  var jobs = [
    { en: "student", hi: "chhatra" }, { en: "teacher", hi: "teacher" }, { en: "farmer", hi: "kisan" },
    { en: "doctor", hi: "doctor" }, { en: "driver", hi: "driver" }, { en: "worker", hi: "mazdoor" },
    { en: "shopkeeper", hi: "dukaandaar" }, { en: "engineer", hi: "engineer" }
  ];
  var workJobs = jobs.slice(1);
  var cities = ["Delhi", "Mumbai", "Jaipur", "Lucknow", "Patna", "Indore", "Surat", "Nagpur"].map(function (c) {
    return { en: c, hi: c };
  });
  var adjs = [
    { en: "beautiful", hi: "sundar" }, { en: "big", hi: "bada" }, { en: "small", hi: "chhota" },
    { en: "clean", hi: "saaf" }, { en: "busy", hi: "vyast" }, { en: "quiet", hi: "shant" }
  ];
  var weatherAdjs = [
    { en: "hot", hi: "garam" }, { en: "cold", hi: "thanda" }, { en: "sunny", hi: "dhoop wala" },
    { en: "pleasant", hi: "suhavana" }, { en: "rainy", hi: "baarish wala" }
  ];
  var hours = [
    { en: "six", hi: "chhah" }, { en: "seven", hi: "saat" }, { en: "eight", hi: "aath" },
    { en: "nine", hi: "nau" }, { en: "ten", hi: "das" }
  ];
  var reasons = [
    { en: "my family", hi: "apna parivaar" }, { en: "my work", hi: "apna kaam" },
    { en: "English", hi: "English" }, { en: "my future", hi: "apna bhavishya" }
  ];
  var topics = [
    { en: "my work", hi: "apne kaam", kw: "work" }, { en: "English", hi: "English", kw: "english" },
    { en: "my family", hi: "apne parivaar", kw: "family" }, { en: "this project", hi: "is project", kw: "project" },
    { en: "cricket", hi: "cricket", kw: "cricket" }
  ];
  var bodies = [
    { en: "head", hi: "sir", title: "Sar" }, { en: "stomach", hi: "pet", title: "Pet" },
    { en: "tooth", hi: "daant", title: "Daant" }, { en: "ear", hi: "kaan", title: "Kaan" },
    { en: "hand", hi: "haath", title: "Haath" }, { en: "neck", hi: "gardan", title: "Gardan" }
  ];
  var minutes = [
    { en: "thirty minutes", hi: "tees minute" }, { en: "forty minutes", hi: "chaalis minute" },
    { en: "one hour", hi: "ek ghanta" }, { en: "two hours", hi: "do ghante" }
  ];

  function defaultSlots(day, offset) {
    var i = day + offset;
    return {
      place: places[i % places.length], place2: places[(i + 5) % places.length],
      food: foods[i % foods.length], drink: drinks[(i + 2) % drinks.length],
      person: people[i % people.length], activity: activities[i % activities.length],
      past: pasts[i % pasts.length], job: jobs[i % jobs.length], city: cities[i % cities.length],
      adj: adjs[i % adjs.length], wAdj: weatherAdjs[i % weatherAdjs.length],
      hour: hours[i % hours.length], reason: reasons[i % reasons.length],
      topic: topics[i % topics.length], body: bodies[i % bodies.length],
      minutes: minutes[i % minutes.length], day: day
    };
  }
  function pickSlots(month, block, offset, day) {
    var r = defaultSlots(day, offset);
    if (month === 2) {
      if (block === 0) r.place = places[0];
      if (block === 1) r.place = places[(offset + 4) % places.length];
      if (block === 2) r.person = people[offset % people.length];
      if (block === 3) { r.food = foods[offset % foods.length]; r.place = places[9]; }
      if (block === 4) r.place = places[offset % places.length];
    } else if (month === 3) {
      if (block === 0) r.past = pasts[offset % pasts.length];
      if (block === 1) r.job = workJobs[offset % workJobs.length];
      if (block === 2) r.body = bodies[offset % bodies.length];
      if (block === 3) r.reason = reasons[offset % reasons.length];
      if (block === 4) { r.past = pasts[(offset + 3) % pasts.length]; r.place = places[offset % places.length]; }
    } else if (month === 4) {
      if (block === 0) { r.job = workJobs[offset % workJobs.length]; r.city = cities[offset % cities.length]; }
      if (block === 1) r.topic = topics[offset % topics.length];
      if (block === 2) r.topic = topics[offset % topics.length];
      if (block === 3) { r.city = cities[offset % cities.length]; r.place = places[(offset + 3) % places.length]; }
      if (block === 4) { r.job = workJobs[offset % workJobs.length]; r.city = cities[(offset + 2) % cities.length]; }
    } else if (month === 5) {
      if (block === 0) { r.city = cities[offset % cities.length]; r.adj = adjs[offset % adjs.length]; }
      if (block === 1) { r.hour = hours[offset % hours.length]; r.place = places[offset % places.length]; }
      if (block === 2) { r.topic = topics[offset % topics.length]; r.person = people[offset % people.length]; }
      if (block === 3) { r.city = cities[offset % cities.length]; r.wAdj = weatherAdjs[offset % weatherAdjs.length]; r.place = places[(offset + 2) % places.length]; }
      if (block === 4) { r.hour = hours[offset % hours.length]; r.place = places[offset % places.length]; r.person = people[offset % people.length]; }
    } else if (month === 6) {
      if (block === 0) { r.job = workJobs[offset % workJobs.length]; r.city = cities[offset % cities.length]; }
      if (block === 1) { r.city = cities[offset % cities.length]; r.place = places[offset % places.length]; }
      if (block === 2) { r.past = pasts[offset % pasts.length]; r.job = workJobs[offset % workJobs.length]; r.city = cities[offset % cities.length]; r.minutes = minutes[offset % minutes.length]; }
      if (block === 3) { r.place = places[offset % places.length]; r.city = cities[offset % cities.length]; }
      if (block === 4) { r.city = cities[offset % cities.length]; r.job = workJobs[offset % workJobs.length]; }
    }
    return r;
  }
  function flatMap(r) {
    return {
      place: r.place.en, placeHi: r.place.hi, place2: r.place2.en, place2Hi: r.place2.hi,
      food: r.food.en, foodHi: r.food.hi, drink: r.drink.en, drinkHi: r.drink.hi,
      person: r.person.en, personHi: r.person.hi, personKw: r.person.kw,
      activity: r.activity.en, activityHi: r.activity.hi, activityFutureHi: r.activity.futureHi, activityKw: r.activity.kw,
      pastAct: r.past.en, pastActHi: r.past.hi, pastKw: r.past.kw,
      job: r.job.en, jobHi: r.job.hi, city: r.city.en, cityHi: r.city.hi,
      adj: r.adj.en, adjHi: r.adj.hi, wAdj: r.wAdj.en, wAdjHi: r.wAdj.hi,
      hour: r.hour.en, hourHi: r.hour.hi, reason: r.reason.en, reasonHi: r.reason.hi,
      topic: r.topic.en, topicHi: r.topic.hi, topicKw: r.topic.kw,
      body: r.body.en, bodyHi: r.body.hi, bodyTitle: r.body.title,
      minutes: r.minutes.en, minutesHi: r.minutes.hi, day: r.day
    };
  }
  function fill(tpl, flat) {
    return tpl.replace(/\{([A-Za-z]+)\}/g, function (m, k) {
      var v = flat[k] !== undefined ? flat[k] : (flat[k.toLowerCase()] !== undefined ? flat[k.toLowerCase()] : "");
      return /^[A-Z]/.test(k) ? cap(String(v)) : String(v);
    });
  }
  function step(assistant, assistantHi, keywords, sample, sampleHi) {
    return { assistant: assistant, assistantHi: assistantHi, keywords: keywords, sample: sample, sampleHi: sampleHi };
  }

  var BANKS = {
    // ---------- MONTH 2 : Daily Conversation ----------
    "2_0": [
      ["I am going to the {place} today.", "Main aaj {placeHi} ja raha hu."],
      ["I want to {activity}.", "Main {activityHi} chahta hu."],
      ["Please tell me the price of {food}.", "Kripya mujhe {foodHi} ka daam batao."],
      ["I will buy {food} from the {place}.", "Main {placeHi} se {foodHi} kharidunga."],
      ["Let us go home after this work.", "Is kaam ke baad ghar chalte hain."]
    ],
    "2_1": [
      ["Where is the {place} from here?", "Yahan se {placeHi} kahan hai?"],
      ["How can I reach the {place}?", "Main {placeHi} kaise pahuch sakta hu?"],
      ["Please take me to the {place}.", "Kripya mujhe {placeHi} le chalo."],
      ["The bus will come in ten minutes.", "Bus dus minute mein aayegi."],
      ["It takes thirty minutes from my home.", "Mere ghar se tees minute lagte hain."]
    ],
    "2_2": [
      ["I am talking with {person}.", "Main {personHi} ke saath baat kar raha hu."],
      ["{Person} is very kind.", "{PersonHi} bahut dayalu hai."],
      ["We spend time together every day.", "Hum roz saath mein samay bitate hain."],
      ["We often talk about English.", "Hum aksar English ke baare mein baat karte hain."],
      ["I am happy with {person}.", "Main {personHi} ke saath khush hu."]
    ],
    "2_3": [
      ["I would like to eat {food}.", "Main {foodHi} khana chahta hu."],
      ["Please give me some {drink}.", "Kripya mujhe kuch {drinkHi} dijiye."],
      ["This {food} is fresh and tasty.", "Ye {foodHi} taaza aur swad hai."],
      ["How much does this meal cost?", "Is khane ki keemat kitni hai?"],
      ["Please bring the bill here.", "Kripya bill yahan le aao."]
    ],
    "2_4": [
      ["Where are you going today?", "Tum aaj kahan ja rahe ho?"],
      ["I am going to the {place} with {person}.", "Main {personHi} ke saath {placeHi} ja raha hu."],
      ["What will you buy there?", "Tum wahan kya kharidoge?"],
      ["I will buy {food} and {drink}.", "Main {foodHi} aur {drinkHi} kharidunga."],
      ["Let us start now, please come with me.", "Chalo ab shuru karte hain, kripya mere saath aao."]
    ],
    // ---------- MONTH 3 : Intermediate ----------
    "3_0": [
      ["Yesterday I {pastAct}.", "Kal main {pastActHi}."],
      ["I was very happy yesterday.", "Kal main bahut khush tha."],
      ["I was with {person} yesterday.", "Kal main {personHi} ke saath tha."],
      ["Then I rested for some time.", "Phir maine thodi der aaram kiya."],
      ["That day I learned something new.", "Us din maine kuch naya seekha."]
    ],
    "3_1": [
      ["I work as a {job} every day.", "Main roz {jobHi} ka kaam karta hu."],
      ["Tomorrow I will {activity}.", "Kal main {activityFutureHi}."],
      ["I have an important meeting tomorrow.", "Kal meri ek important meeting hai."],
      ["Please send me the work by evening.", "Kripya shaam tak kaam bhej dijiye."],
      ["I will finish my work on time.", "Main apna kaam samay par pura karunga."]
    ],
    "3_2": [
      ["I am not feeling well today.", "Main aaj theek mahsus nahi kar raha hu."],
      ["I have pain in my {body}.", "{BodyHi} mein dard hai."],
      ["Please take me to the hospital.", "Kripya mujhe hospital le chalo."],
      ["The doctor will examine me today.", "Doctor aaj meri jaanch karega."],
      ["I need rest for two days.", "Mujhe do din aaram chahiye."]
    ],
    "3_3": [
      ["I think {reason} is very important.", "Meri raay mein {reasonHi} bahut zaroori hai."],
      ["Because it helps me every day.", "Kyunki ye roz meri madad karta hai."],
      ["I like to {activity} every day.", "Mujhe roz {activityHi} pasand hai."],
      ["This is good for my future.", "Ye mere bhavishya ke liye achha hai."],
      ["I practice every day because I want progress.", "Main roz practice karta hu kyunki main aage badhna chahta hu."]
    ],
    "3_4": [
      ["What did you do yesterday?", "Tumne kal kya kiya?"],
      ["Yesterday I {pastAct}.", "Kal main {pastActHi}."],
      ["What will you do tomorrow?", "Tum kal kya karoge?"],
      ["Tomorrow I will {activity}.", "Kal main {activityFutureHi}."],
      ["I think practice is important because it helps me.", "Mujhe lagta hai practice zaroori hai kyunki ye meri madad karti hai."]
    ],
    // ---------- MONTH 4 : Advanced Speaking ----------
    "4_0": [
      ["I am from {city} and I live here.", "Main {cityHi} se hu aur yahan rehta hu."],
      ["I want to become a {job}.", "Main {jobHi} banna chahta hu."],
      ["I can work with a team.", "Main team ke saath kaam kar sakta hu."],
      ["I have experience of {job} work.", "Mere paas {jobHi} kaam ka tajurba hai."],
      ["I will learn new things quickly.", "Main nayi cheezein jaldi seekh lunga."]
    ],
    "4_1": [
      ["Good morning everyone, thank you for coming.", "Sabko suprabhat, aane ke liye dhanyavaad."],
      ["Today I will talk about {topic}.", "Aaj main {topicHi} ke baare mein baat karunga."],
      ["First, I will show the main point about {topic}.", "Pehle main {topicHi} ki main baat dikhaunga."],
      ["After that, we will discuss the plan for {topic}.", "Uske baad hum {topicHi} ke plan par baat karenge."],
      ["Please ask me questions at the end.", "Kripya end mein mujhse sawal puchiye."]
    ],
    "4_2": [
      ["Hello, can I talk to you for two minutes?", "Hello, kya main tumse do minute baat kar sakta hu?"],
      ["I am calling to talk about {topic}.", "Main {topicHi} ke baare mein baat karne ke liye call kar raha hu."],
      ["Please wait while I check the details.", "Kripya rukiye, main details check karta hu."],
      ["I will send you the information today.", "Main aaj tumhe jaankari bhej dunga."],
      ["Thank you, we will talk tomorrow again.", "Dhanyavaad, hum kal phir baat karenge."]
    ],
    "4_3": [
      ["I want to travel to {city}.", "Main {cityHi} jaana chahta hu."],
      ["Please book a hotel room for me.", "Kripya mere liye ek hotel room book karo."],
      ["How many days will it take?", "Ismein kitne din lagenge?"],
      ["I will stay near the {place}.", "Main {placeHi} ke paas rukunga."],
      ["Please help me with my luggage.", "Kripya mere saamaan mein meri madad karo."]
    ],
    "4_4": [
      ["Please introduce yourself in English.", "Kripya apna introduction English mein dijiye."],
      ["My name is Rahul and I am from {city}.", "Mera naam Rahul hai aur main {cityHi} se hu."],
      ["I have worked as a {job}.", "Maine {jobHi} ke roop mein kaam kiya hai."],
      ["I can speak English and Hindi both.", "Main English aur Hindi dono bol sakta hu."],
      ["I am ready for your questions.", "Main aapke sawalon ke liye taiyaar hu."]
    ],
    // ---------- MONTH 5 : Fluency Speed ----------
    "5_0": [
      ["{City} is a {adj} city.", "{CityHi} ek {adjHi} shahar hai."],
      ["The {place} near my home is {adj}.", "Mere ghar ke paas wala {placeHi} bahut {adjHi} hai."],
      ["Many people visit it every day.", "Roz bahut log wahan aate hain."],
      ["It looks clean and beautiful.", "Ye saaf aur sundar lagta hai."],
      ["I feel happy when I go there.", "Jab main wahan jata hu to khush lagta hai."]
    ],
    "5_1": [
      ["Every day I wake up at {hour} o clock.", "Roz main {hourHi} baje uthta hu."],
      ["Then I take a bath and eat breakfast.", "Phir main nahata hu aur nashta karta hu."],
      ["After that I go to the {place}.", "Uske baad main {placeHi} jata hu."],
      ["In the afternoon I do my important work.", "Dopahar mein main apna important kaam karta hu."],
      ["Finally at night I practice English.", "Aakhir mein raat ko main English ki practice karta hu."]
    ],
    "5_2": [
      ["Yesterday I watched a story about {topic}.", "Kal maine {topicHi} par ek kahani dekhi."],
      ["The main person was very brave.", "Main aadmi bahut bahimmat tha."],
      ["I liked the ending very much.", "Mujhe end bahut pasand aaya."],
      ["It taught me an important lesson.", "Isne mujhe ek important sabak sikhaya."],
      ["I will tell this story to {person} tomorrow.", "Kal main ye kahani {personHi} ko sunaunga."]
    ],
    "5_3": [
      ["Today the weather in {city} is {wAdj}.", "Aaj {cityHi} mein mausam {wAdjHi} hai."],
      ["Many people are going to the {place} today.", "Aaj bahut log {placeHi} ja rahe hain."],
      ["The city looks busy and alive.", "Shahar vyast aur jeevant lag raha hai."],
      ["Tomorrow it may rain in the evening.", "Kal shaam ko baarish ho sakti hai."],
      ["We should carry water with us.", "Humein apne saath paani rakhna chahiye."]
    ],
    "5_4": [
      ["Firstly, I want to talk about my daily life.", "Pehle main apni roz ki zindagi ke baare mein baat karna chahta hu."],
      ["Every morning I wake up at {hour} o clock.", "Roz subah main {hourHi} baje uthta hu."],
      ["Then I go to the {place} and do my work.", "Phir main {placeHi} jata hu aur apna kaam karta hu."],
      ["After that I talk with {person}.", "Uske baad main {personHi} se baat karta hu."],
      ["Finally, English practice makes me confident.", "Aakhir mein English practice mujhe confident banati hai."]
    ],
    // ---------- MONTH 6 : Final Fluent ----------
    "6_0": [
      ["Good morning, my name is Rahul.", "Suprabhat, mera naam Rahul hai."],
      ["I am from {city}.", "Main {cityHi} se hu."],
      ["I want this job because I can work hard.", "Mujhe ye naukri chahiye kyunki main mehnat kar sakta hu."],
      ["I have experience as a {job}.", "Mere paas {jobHi} ka tajurba hai."],
      ["I will do my best for your company.", "Main aapki company ke liye apna best dunga."]
    ],
    "6_1": [
      ["Excuse me, where is the {place}?", "Maaf kijiye, {placeHi} kahan hai?"],
      ["I am lost, please help me.", "Main raasta bhool gaya hu, kripya meri madad karo."],
      ["I need a taxi to the {place}.", "Mujhe {placeHi} ke liye taxi chahiye."],
      ["How much will it cost in total?", "Total kitna kharcha aayega?"],
      ["Thank you for your kind help.", "Aapki achhi madad ke liye dhanyavaad."]
    ],
    "6_2": [
      ["Last year I {pastAct} and started learning English.", "Pichle saal maine {pastActHi} aur English seekhna shuru kiya."],
      ["At first English was difficult for me.", "Shuru mein English mere liye mushkil tha."],
      ["But I practiced every day for {minutes}.", "Lekin maine roz {minutesHi} practice ki."],
      ["Next year I will work as a {job} in {city}.", "Agle saal main {cityHi} mein {jobHi} ka kaam karunga."],
      ["My dream is to speak English fluently in {city}.", "Mera sapna hai ki main {cityHi} mein fluently English bolun."]
    ],
    "6_3": [
      ["Please help me, I need a doctor immediately.", "Kripya meri madad karo, mujhe turant doctor chahiye."],
      ["Where is the nearest hospital?", "Sabse paas ka hospital kahan hai?"],
      ["Someone please call the police.", "Koi police ko call karo."],
      ["I lost my phone near the {place}.", "Maine {placeHi} ke paas apna phone kho diya."],
      ["Please tell me where the police station is.", "Kripya bataiye police station kahan hai."]
    ],
    "6_4": [
      ["Hello, it is nice to talk to you in English.", "Hello, aapse English mein baat karke achha lag raha hai."],
      ["I can talk about my family, work and daily life in {city}.", "Main {cityHi} mein apne parivaar, kaam aur roz ki zindagi ke baare mein baat kar sakta hu."],
      ["Yesterday I practiced English for {minutes}.", "Kal maine {minutesHi} English ki practice ki."],
      ["Tomorrow I will practice again as a {job}.", "Kal main phir {jobHi} ke roop mein practice karunga."],
      ["Thank you, I will keep learning every day.", "Dhanyavaad, main roz seekhta rahunga."]
    ]
  };

  var MONTH_META = {
    2: {
      phaseName: "Daily Conversation",
      titles: ["{Place} mein {food} lena", "{Place} tak kaise pahunche", "{PersonHi} ke saath baat karna", "Hotel mein {food} khana", "Aaj {place} jaana hai"],
      goals: ["{Place} jaakar wahan English mein baat karna seekhna.", "Raasta puchna aur safar ki baat English mein karna.", "Doston aur parivaar ke saath English mein baat karna.", "Hotel mein order karna aur daam puchna seekhna.", "Pichhle topics ko milakar poori baat-cheet karna."]
    },
    3: {
      phaseName: "Intermediate",
      titles: ["Kal {pastActHi} - meri kahani", "{JobHi} ka kaam aur kal ka plan", "{BodyTitle} mein dard hai - doctor se baat", "{ReasonHi} kyun zaroori hai", "Kal {place} - kal kya karunga"],
      goals: ["Beete hue din ki kahani past tense mein sunana seekhna.", "Kaam aur kal ke plan ke baare mein detail mein bolna.", "Tabiyat aur doctor se apna dard English mein batana.", "Apni raay dena aur kyunki bolkar samjhana seekhna.", "Past aur future milakar poori baat karna."]
    },
    4: {
      phaseName: "Advanced Speaking",
      titles: ["{JobHi} ki naukri ke liye interview", "Meeting mein {topic} par baat", "Phone par {topic} ki baat", "{City} ki yatra aur hotel", "Mock interview - Day {day}"],
      goals: ["Naukri ke interview mein apna introduction dena seekhna.", "Office meeting mein apna point rakhna seekhna.", "Phone par {topic} ki baat aaram se karna seekhna.", "{City} jaane aur hotel book karne ki English seekhna.", "Poora mock interview bina ruke dena."]
    },
    5: {
      phaseName: "Fluency Speed",
      titles: ["{City} ek {adj} shahar hai", "Mera poora din {hourHi} baje se", "Ek {topic} kahani par meri raay", "Aaj {city} ka mausam", "Ek minute English mein bolna - mera din"],
      goals: ["Kisi jagah ya shahar ko English mein describe karna.", "Poora din sequence mein bina ruke bolna seekhna.", "Kahani sunkar apni raay English mein dena.", "Mausam aur shahar ki baat English mein karna.", "Ek topic par ek minute tak lagatar bolna."]
    },
    6: {
      phaseName: "Final Fluent",
      titles: ["Poora interview - {job} ki naukri", "{City} mein madad lena", "Meri kahani aur mera sapna", "{Place} mein mushkil - madad lena", "Final mock conversation - Day {day}"],
      goals: ["Poora interview confidently English mein dena.", "Nayi jagah par madad maangna aur raasta puchna.", "Apni kahani aur aane wale sapne English mein sunana.", "Mushkil halat mein English mein madad maangna.", "Poori final conversation bina ruke karna."]
    }
  };

  function wordsFor(month, r) {
    if (month === 2) return [[r.place.en, r.place.hi], [r.activity.en, r.activity.hi], [r.food.en, r.food.hi], [r.person.en, r.person.hi]];
    if (month === 3) return [[r.past.en, r.past.hi], [r.activity.en, r.activity.hi], [r.job.en, r.job.hi], [r.reason.en, r.reason.hi]];
    if (month === 4) return [[r.job.en, r.job.hi], [r.city.en, r.city.hi], [r.topic.en, r.topic.hi], [r.place.en, r.place.hi]];
    if (month === 5) return [[r.adj.en, r.adj.hi], [r.city.en, r.city.hi], [r.place.en, r.place.hi], [r.person.en, r.person.hi]];
    return [[r.job.en, r.job.hi], [r.city.en, r.city.hi], [r.place.en, r.place.hi], [r.past.en, r.past.hi]];
  }

  function callFor(month, r, sentences) {
    if (month === 2) return [
      step("Hello! Where are you going today?", "Namaskar! Tum aaj kahan ja rahe ho?", [r.place.en], "I am going to the " + r.place.en + " today.", "Main aaj " + r.place.hi + " ja raha hu."),
      step("What would you like to do there?", "Wahan tum kya karna chahoge?", [r.activity.kw, "would like"], "I would like to " + r.activity.en + ".", "Main " + r.activity.hi + " chahta hu."),
      step("Who is going with you?", "Tumhare saath kaun ja raha hai?", [r.person.kw], cap(r.person.en) + " is going with me.", "Woh mere saath ja raha hai.")
    ];
    if (month === 3) return [
      step("What did you do yesterday?", "Tumne kal kya kiya?", [r.past.kw, "yesterday"], "Yesterday I " + r.past.en + ".", "Kal main " + r.past.hi + "."),
      step("What will you do tomorrow?", "Tum kal kya karoge?", ["tomorrow", "will", r.activity.kw], "Tomorrow I will " + r.activity.en + ".", "Kal main " + r.activity.futureHi + "."),
      step("Why is English important for you?", "Tumhare liye English kyun zaroori hai?", ["because", "english"], "Because I want to progress in my life.", "Kyunki main zindagi mein aage badhna chahta hu.")
    ];
    if (month === 4) return [
      step("Please introduce yourself for this job.", "Kripya is naukri ke liye apna introduction dijiye.", ["i am from", r.city.en.toLowerCase(), r.job.en], "I am from " + r.city.en + " and I want to become a " + r.job.en + ".", "Main " + r.city.hi + " se hu aur main " + r.job.hi + " banna chahta hu."),
      step("What will you discuss in the meeting today?", "Aaj meeting mein tum kis baare mein baat karoge?", ["today", "will", r.topic.kw], "Today I will talk about " + r.topic.en + ".", "Aaj main " + r.topic.hi + " ke baare mein baat karunga."),
      step("Why are you calling me?", "Tum mujhe call kyun kar rahe ho?", ["calling", "will", r.topic.kw], "I am calling to talk about " + r.topic.en + ".", "Main " + r.topic.hi + " ke baare mein baat karne ke liye call kar raha hu.")
    ];
    if (month === 5) return [
      step("Please describe your city in English.", "Kripya apne shahar ko English mein batao.", [r.city.en.toLowerCase(), r.adj.en], sentences[0][0], sentences[0][1]),
      step("Now speak about your morning routine.", "Ab apni subah ke routine ke baare mein bolo.", ["after that", r.place.en, "morning"], sentences[2][0], sentences[2][1]),
      step("Tell me one thing you liked recently, and why.", "Ek cheez batao jo tumhe pasand aayi, aur kyun.", ["liked", "because"], "I liked the ending because it taught me a lesson.", "Mujhe end pasand aaya kyunki isne mujhe ek sabak sikhaya.")
    ];
    return [
      step("Good morning! Please introduce yourself for the interview.", "Suprabhat! Interview ke liye apna introduction dijiye.", ["my name", "i am from", r.city.en.toLowerCase()], "My name is Rahul and I am from " + r.city.en + ".", "Mera naam Rahul hai aur main " + r.city.hi + " se hu."),
      step("You need help in a new city. Ask for help in English.", "Tum naye shahar mein ho. English mein madad maango.", ["help", "where", r.place.en], "Excuse me, where is the " + r.place.en + "? Please help me.", "Maaf kijiye, " + r.place.hi + " kahan hai? Kripya meri madad karo."),
      step("Tell me about your dream and your plan for next year.", "Apne sapne aur agle saal ke plan ke baare mein batao.", ["next year", "will", "dream"], "Next year I will work in " + r.city.en + " and my dream is to speak English fluently.", "Agle saal main " + r.city.hi + " mein kaam karunga aur mera sapna hai fluently English bolna.")
    ];
  }

  [2, 3, 4, 5, 6].forEach(function (month) {
    var meta = MONTH_META[month];
    for (var offset = 0; offset < 30; offset++) {
      var day = (month - 1) * 30 + offset + 1;
      var block = Math.floor(offset / 6);
      var r = pickSlots(month, block, offset, day);
      var flat = flatMap(r);
      var sentences = BANKS[month + "_" + block].map(function (pair) {
        return [fill(pair[0], flat), fill(pair[1], flat)];
      });
      global.CURRICULUM.push({
        day: day,
        week: Math.ceil(day / 7),
        month: month,
        phaseName: meta.phaseName,
        title: fill(meta.titles[block], flat),
        titleEn: meta.phaseName.toLowerCase() + " English practice",
        goal: fill(meta.goals[block], flat),
        sentences: sentences,
        words: wordsFor(month, r),
        call: callFor(month, r, sentences)
      });
    }
  });
})(typeof window !== "undefined" ? window : globalThis);
