// =====================================================================
// LERNFELDER für Ahmed's English App
// ---------------------------------------------------------------------
// Hier stehen ALLE Inhalte der App. Neues Lernfeld = neuen Block { ... }
// unten vor dem "];" einfügen. Aufbau eines Lernfelds:
//
//   {
//     id: "unit39",                       // eindeutig
//     neu: true,                          // optional: zeigt "NEW" an
//     title: { en: "39: ...", de: "39: ...", ar: "39: ..." },
//     icon: "🎯",
//     vocab: [ { en: "...", de: "...", ar: "...", icon: "🙂" }, ... ],
//     sentenceParts: {                    // Satzbaukasten, 3 Spalten
//       col1: { title: "...", items: ["...", "..."] },
//       col2: { title: "...", items: ["..."] },
//       col3: { title: "...", items: ["..."] }
//     },
//     sentenceEnd: "?"                    // optional, Standard ist "."
//   },
//
// Wichtig: Jede Kombination aus Spalte 1 + 2 + 3 muss ein korrekter
// englischer Satz sein. Prüfen mit:  node werkzeuge/lernfelder-pruefen.js
// =====================================================================

const COURSE_DATA = [
    // UNIT 1
    {
        id: "unit1",
        title: { en: "1: Free Time", de: "1: Freizeit", ar: "1: وقت الفراغ" }, 
        icon: "⚽",
        vocab: [
            // Die bisherigen 8
            { en: "play football", de: "Fußball spielen", ar: "يلعب كرة القدم", icon: "⚽" },
            { en: "watch TV", de: "fernsehen", ar: "يشاهد التلفاز", icon: "📺" },
            { en: "sleep", de: "schlafen", ar: "ينام", icon: "😴" },
            { en: "meet friends", de: "Freunde treffen", ar: "يقابل الأصدقاء", icon: "🤝" },
            { en: "play games", de: "Spiele spielen", ar: "يلعب الألعاب", icon: "🎮" },
            { en: "eat pizza", de: "Pizza essen", ar: "يأكل البيتزا", icon: "🍕" },
            { en: "go to the park", de: "in den Park gehen", ar: "يذهب للحديقة", icon: "🌳" },
            { en: "listen to music", de: "Musik hören", ar: "يستمع للموسيقى", icon: "🎧" },
            
            // Die 20 neuen Wörter (Simple Present)
            { en: "read a book", de: "ein Buch lesen", ar: "يقرأ كتاباً", icon: "📖" },
            { en: "go swimming", de: "schwimmen gehen", ar: "يذهب للسباحة", icon: "🏊" },
            { en: "play tennis", de: "Tennis spielen", ar: "يلعب التنس", icon: "🎾" },
            { en: "ride a horse", de: "reiten", ar: "يركب حصان", icon: "🐎" },
            { en: "cook dinner", de: "Abendessen kochen", ar: "يطبخ العشاء", icon: "🍳" },
            { en: "paint a picture", de: "ein Bild malen", ar: "يرسم صورة", icon: "🎨" },
            { en: "sing a song", de: "ein Lied singen", ar: "يغني أغنية", icon: "🎤" },
            { en: "dance", de: "tanzen", ar: "يرقص", icon: "💃" },
            { en: "travel", de: "reisen", ar: "يسافر", icon: "✈️" },
            { en: "visit family", de: "Familie besuchen", ar: "يزور العائلة", icon: "👨‍👩‍👧‍👦" },
            { en: "go shopping", de: "einkaufen gehen", ar: "يذهب للتسوق", icon: "🛍️" },
            { en: "eat ice cream", de: "Eis essen", ar: "يأكل الآيس كريم", icon: "🍦" },
            { en: "drink tea", de: "Tee trinken", ar: "يشرب الشاي", icon: "☕" },
            { en: "write an email", de: "E-Mail schreiben", ar: "يكتب رسالة", icon: "📧" },
            { en: "take a photo", de: "Foto machen", ar: "يلتقط صورة", icon: "📸" },
            { en: "walk the dog", de: "Hund ausführen", ar: "يمشي الكلب", icon: "🐕" },
            { en: "play guitar", de: "Gitarre spielen", ar: "يعزف الجيتار", icon: "🎸" },
            { en: "watch a movie", de: "Film schauen", ar: "يشاهد فيلماً", icon: "🎬" },
            { en: "go to the beach", de: "zum Strand gehen", ar: "يذهب للشاطئ", icon: "🏖️" },
            { en: "ride a scooter", de: "Roller fahren", ar: "يركب سكوتر", icon: "🛴" }
        ],
        sentenceParts: {
            col1: { title: "Person", items: ["I", "We", "They"] },
            col2: { title: "Action (Simple Present)", items: ["play football", "watch TV", "eat pizza", "meet friends"] },
            col3: { title: "Time/Place", items: ["at the weekend", "in the park", "at home", "every day"] }
        }
    }, // <--- Komma nicht vergessen!
    // UNIT 2
    {
       id: "unit2",
        title: { en: "2: Hobbies", de: "2: Hobbys", ar: "2: الهوايات" },
        icon: "🎮",
        vocab: [
            // Die bisherigen 6
            { en: "read comics", de: "Comics lesen", ar: "يقرأ قصص", icon: "📚" },
            { en: "ride a bike", de: "Rad fahren", ar: "يركب دراجة", icon: "🚲" },
            { en: "swim", de: "schwimmen", ar: "يسبح", icon: "🏊" },
            { en: "draw", de: "malen", ar: "يرسم", icon: "🎨" },
            { en: "play cards", de: "Karten spielen", ar: "يلعب ورق", icon: "🃏" },
            { en: "dance", de: "tanzen", ar: "يرقص", icon: "💃" },

            // Die 20 neuen Hobbys
            { en: "play basketball", de: "Basketball spielen", ar: "يلعب كرة السلة", icon: "🏀" },
            { en: "play volleyball", de: "Volleyball spielen", ar: "يلعب الكرة الطائرة", icon: "🏐" },
            { en: "play chess", de: "Schach spielen", ar: "يلعب الشطرنج", icon: "♟️" },
            { en: "do karate", de: "Karate machen", ar: "يمارس الكاراتيه", icon: "🥋" },
            { en: "do gymnastics", de: "turnen", ar: "يمارس الجمباز", icon: "🤸" },
            { en: "jog", de: "joggen", ar: "يهرول", icon: "🏃" },
            { en: "hike", de: "wandern", ar: "يتنزه", icon: "🥾" },
            { en: "fish", de: "angeln", ar: "يصطاد السمك", icon: "🎣" },
            { en: "camp", de: "zelten", ar: "يخيم", icon: "⛺" },
            { en: "surf", de: "surfen", ar: "يركب الأمواج", icon: "🏄" },
            { en: "ski", de: "Ski fahren", ar: "يتزلج على الجليد", icon: "🎿" },
            { en: "skate", de: "Skateboard fahren", ar: "يتزلج", icon: "🛹" },
            { en: "sew", de: "nähen", ar: "يخيط", icon: "🧵" },
            { en: "knit", de: "stricken", ar: "يحيك", icon: "🧶" },
            { en: "collect stamps", de: "Briefmarken sammeln", ar: "يجمع طوابع", icon: "✉️" },
            { en: "collect coins", de: "Münzen sammeln", ar: "يجمع عملات", icon: "🪙" },
            { en: "do puzzles", de: "puzzeln", ar: "يحل الألغاز", icon: "🧩" },
            { en: "play drums", de: "Schlagzeug spielen", ar: "يعزف الطبول", icon: "🥁" },
            { en: "play violin", de: "Geige spielen", ar: "يعزف الكمان", icon: "🎻" },
            { en: "garden", de: "gärtnern", ar: "يعتني بالحديقة", icon: "🌻" }
        ],
        sentenceParts: {
            col1: { title: "Time", items: ["Every day", "Sometimes"] },
            col2: { title: "Person", items: ["I", "We"] },
            col3: { title: "Action", items: ["read comics", "ride a bike", "swim", "dance"] }
        }
    },
    // UNIT 3
    {
        id: "unit3",
        title: { en: "3: School", de: "3: Schule", ar: "3: المدرسة" },
        icon: "🏫",
        vocab: [
            // Die bisherigen 6
            { en: "Math", de: "Mathe", ar: "رياضيات", icon: "📐" },
            { en: "English", de: "Englisch", ar: "إنجليزي", icon: "🇬🇧" },
            { en: "pen", de: "Stift", ar: "قلم", icon: "🖊️" },
            { en: "bag", de: "Tasche", ar: "حقيبة", icon: "🎒" },
            { en: "book", de: "Buch", ar: "كتاب", icon: "📖" },
            { en: "ruler", de: "Lineal", ar: "مسطرة", icon: "📏" },

            // Die 20 neuen Schulwörter
            { en: "teacher", de: "Lehrer", ar: "معلم", icon: "👨‍🏫" },
            { en: "student", de: "Schüler", ar: "طالب", icon: "👨‍🎓" },
            { en: "classroom", de: "Klassenzimmer", ar: "فصل دراسي", icon: "🏫" },
            { en: "board", de: "Tafel", ar: "سبورة", icon: "🟩" },
            { en: "desk", de: "Schreibtisch", ar: "مكتب", icon: "🖥️" },
            { en: "chair", de: "Stuhl", ar: "كرسي", icon: "🪑" },
            { en: "map", de: "Landkarte", ar: "خريطة", icon: "🗺️" },
            { en: "globe", de: "Globus", ar: "كرة أرضية", icon: "🌍" },
            { en: "pencil case", de: "Federmäppchen", ar: "مقلمة", icon: "👝" },
            { en: "scissors", de: "Schere", ar: "مقص", icon: "✂️" },
            { en: "glue", de: "Kleber", ar: "صمغ", icon: "🧴" },
            { en: "paper", de: "Papier", ar: "ورق", icon: "📄" },
            { en: "notebook", de: "Heft", ar: "دفتر", icon: "📓" },
            { en: "eraser", de: "Radiergummi", ar: "ممحاة", icon: "🧼" },
            { en: "computer", de: "Computer", ar: "كمبيوتر", icon: "💻" },
            { en: "gym", de: "Turnhalle", ar: "صالة رياضية", icon: "🏀" },
            { en: "library", de: "Bibliothek", ar: "مكتبة", icon: "📚" },
            { en: "playground", de: "Spielplatz", ar: "ملعب", icon: "🛝" },
            { en: "sharpener", de: "Anspitzer", ar: "مبراة", icon: "✏️" },
            { en: "calculator", de: "Taschenrechner", ar: "آلة حاسبة", icon: "🧮" }
        ],
        sentenceParts: {
            col1: { title: "Day", items: ["On Monday", "On Tuesday"] },
            col2: { title: "Person", items: ["I", "We"] },
            col3: { title: "Have", items: ["have Math", "have English", "have a test"] }
        }
    },
    // UNIT 4
    {
                        id: "unit4",
        title: { en: "4: Town", de: "4: Stadt", ar: "4: المدينة" },
        icon: "🏙️",
        vocab: [
            // Die bisherigen
            { en: "cinema", de: "Kino", ar: "سينما", icon: "🍿" },
            { en: "park", de: "Park", ar: "حديقة", icon: "🌳" },
            { en: "supermarket", de: "Supermarkt", ar: "سوبر ماركت", icon: "🛒" },
            { en: "school", de: "Schule", ar: "مدرسة", icon: "🏫" },
            { en: "go left", de: "links gehen", ar: "يسار", icon: "⬅️" },
            { en: "go right", de: "rechts gehen", ar: "يمين", icon: "➡️" },
            { en: "stop", de: "stopp", ar: "قف", icon: "🛑" },

            // 20 neue Wörter
            { en: "hospital", de: "Krankenhaus", ar: "مستشفى", icon: "🏥" },
            { en: "police station", de: "Polizeiwache", ar: "قسم الشرطة", icon: "👮" },
            { en: "fire station", de: "Feuerwehr", ar: "محطة إطفاء", icon: "🚒" },
            { en: "bakery", de: "Bäckerei", ar: "مخبز", icon: "🥐" },
            { en: "pharmacy", de: "Apotheke", ar: "صيدلية", icon: "💊" },
            { en: "restaurant", de: "Restaurant", ar: "مطعم", icon: "🍽️" },
            { en: "cafe", de: "Café", ar: "مقهى", icon: "☕" },
            { en: "hotel", de: "Hotel", ar: "فندق", icon: "🏨" },
            { en: "bus stop", de: "Bushaltestelle", ar: "موقف حافلات", icon: "🚏" },
            { en: "train station", de: "Bahnhof", ar: "محطة قطار", icon: "🚉" },
            { en: "airport", de: "Flughafen", ar: "مطار", icon: "✈️" },
            { en: "bridge", de: "Brücke", ar: "جسر", icon: "🌉" },
            { en: "street", de: "Straße", ar: "شارع", icon: "🛣️" },
            { en: "traffic light", de: "Ampel", ar: "إشارة مرور", icon: "🚦" },
            { en: "post office", de: "Post", ar: "مكتب بريد", icon: "📮" },
            { en: "mosque", de: "Moschee", ar: "مسجد", icon: "🕌" },
            { en: "church", de: "Kirche", ar: "كنيسة", icon: "⛪" },
            { en: "playground", de: "Spielplatz", ar: "ملعب", icon: "🛝" },
            { en: "stadium", de: "Stadion", ar: "ملعب رياضي", icon: "🏟️" },
            { en: "zoo", de: "Zoo", ar: "حديقة حيوان", icon: "🦁" }
        ],
        sentenceParts: {
            col1: { title: "Imperative", items: ["Please go", "Go", "Walk"] },
            col2: { title: "Direction", items: ["left", "right", "straight", "to the bakery"] },
            col3: { title: "Place/Distance", items: ["to the cinema", "to the park", "for 100 meters"] }
        }
    },
    // UNIT 5
    {
                        id: "unit5",
        title: { en: "5: Shopping", de: "5: Einkaufen", ar: "5: التسوق" },
        icon: "🛍️",
        vocab: [
            // Die bisherigen 6
            { en: "t-shirt", de: "T-Shirt", ar: "قميص", icon: "👕" },
            { en: "jeans", de: "Jeans", ar: "جينز", icon: "👖" },
            { en: "apple", de: "Apfel", ar: "تفاحة", icon: "🍎" },
            { en: "banana", de: "Banane", ar: "موزة", icon: "🍌" },
            { en: "buy", de: "kaufen", ar: "يشتري", icon: "💳" },
            { en: "money", de: "Geld", ar: "مال", icon: "💶" },

            // 20 neue Wörter (Kleidung & Supermarkt)
            { en: "shoes", de: "Schuhe", ar: "أحذية", icon: "👟" },
            { en: "jacket", de: "Jacke", ar: "جاكيت", icon: "🧥" },
            { en: "hat", de: "Hut/Mütze", ar: "قبعة", icon: "🧢" },
            { en: "dress", de: "Kleid", ar: "فستان", icon: "👗" },
            { en: "skirt", de: "Rock", ar: "تنورة", icon: "👚" },
            { en: "socks", de: "Socken", ar: "جوارب", icon: "🧦" },
            { en: "bag", de: "Tasche/Tüte", ar: "حقيبة", icon: "🛍️" },
            { en: "basket", de: "Einkaufskorb", ar: "سلة", icon: "🧺" },
            { en: "bread", de: "Brot", ar: "خبز", icon: "🍞" },
            { en: "milk", de: "Milch", ar: "حليب", icon: "🥛" },
            { en: "egg", de: "Ei", ar: "بيضة", icon: "🥚" },
            { en: "cheese", de: "Käse", ar: "جبن", icon: "🧀" },
            { en: "meat", de: "Fleisch", ar: "لحم", icon: "🥩" },
            { en: "fish", de: "Fisch", ar: "سمك", icon: "🐟" },
            { en: "rice", de: "Reis", ar: "أرز", icon: "🍚" },
            { en: "sugar", de: "Zucker", ar: "سكر", icon: "🧂" },
            { en: "chocolate", de: "Schokolade", ar: "شوكولاتة", icon: "🍫" },
            { en: "orange", de: "Orange", ar: "برتقال", icon: "🍊" },
            { en: "potato", de: "Kartoffel", ar: "بطاطس", icon: "🥔" },
            { en: "tomato", de: "Tomate", ar: "طماطم", icon: "🍅" }
        ],
        sentenceParts: {
            col1: { title: "Person", items: ["I", "We"] },
            col2: { title: "Verb", items: ["buy", "want", "need"] },
            col3: { title: "Item", items: ["a t-shirt", "milk", "an apple", "bread"] }
        },
        opinions: [
            { en: "cheap", de: "billig", ar: "رخيص", type: "pos" },
            { en: "expensive", de: "teuer", ar: "غالي", type: "neg" },
            { en: "nice", de: "schön", ar: "جميل", type: "pos" },
            { en: "ugly", de: "hässlich", ar: "قبيح", type: "neg" }
        ]
    },
    // UNIT 6
    {
        id: "unit6",
        title: { en: "6: My Body", de: "6: Körper", ar: "6: جسمي" },
        icon: "💪",
        vocab: [
            // Die bisherigen 6
            { en: "head", de: "Kopf", ar: "رأس", icon: "😶" },
            { en: "arm", de: "Arm", ar: "ذراع", icon: "💪" },
            { en: "leg", de: "Bein", ar: "ساق", icon: "🦵" },
            { en: "hand", de: "Hand", ar: "يد", icon: "✋" },
            { en: "foot", de: "Fuß", ar: "قدم", icon: "🦶" },
            { en: "eye", de: "Auge", ar: "عين", icon: "👁️" },

            // 20 neue Wörter (Körperteile)
            { en: "nose", de: "Nase", ar: "أنف", icon: "👃" },
            { en: "mouth", de: "Mund", ar: "فم", icon: "👄" },
            { en: "ear", de: "Ohr", ar: "أذن", icon: "👂" },
            { en: "hair", de: "Haare", ar: "شعر", icon: "💇" },
            { en: "tooth", de: "Zahn", ar: "سن", icon: "🦷" },
            { en: "finger", de: "Finger", ar: "إصبع", icon: "👆" },
            { en: "toe", de: "Zeh", ar: "إصبع القدم", icon: "🦶" },
            { en: "knee", de: "Knie", ar: "ركبة", icon: "🦵" },
            { en: "shoulder", de: "Schulter", ar: "كتف", icon: "🤷" },
            { en: "stomach", de: "Bauch/Magen", ar: "معدة", icon: "🤰" },
            { en: "back", de: "Rücken", ar: "ظهر", icon: "🔙" },
            { en: "neck", de: "Hals", ar: "رقبة", icon: "🧣" },
            { en: "face", de: "Gesicht", ar: "وجه", icon: "😀" },
            { en: "lips", de: "Lippen", ar: "شفاه", icon: "💋" },
            { en: "tongue", de: "Zunge", ar: "لسان", icon: "👅" },
            { en: "heart", de: "Herz", ar: "قلب", icon: "❤️" },
            { en: "brain", de: "Gehirn", ar: "دماغ", icon: "🧠" },
            { en: "skin", de: "Haut", ar: "جلد", icon: "✋" },
            { en: "bone", de: "Knochen", ar: "عظم", icon: "🦴" },
            { en: "muscle", de: "Muskel", ar: "عضلة", icon: "💪" }
        ],
        sentenceParts: {
            col1: { title: "Command", items: ["Touch your", "Point to your", "Move your"] },
            col2: { title: "Side/Adjective", items: ["left", "right", "long", "short"] },
            col3: { title: "Part", items: ["hand", "foot", "nose", "ear"] }
        },
        opinions: [
            { en: "strong", de: "stark", ar: "قوي", type: "pos" },
            { en: "weak", de: "schwach", ar: "ضعيف", type: "neg" },
            { en: "healthy", de: "gesund", ar: "صحي", type: "pos" },
            { en: "sick", de: "krank", ar: "مريض", type: "neg" }
        ]
    },
    // UNIT 7
    {
                        id: "unit7",
        title: { en: "7: Travel", de: "7: Reisen", ar: "7: السفر" },
        icon: "✈️",
        vocab: [
            // Die bisherigen 6
            { en: "train", de: "Zug", ar: "قطار", icon: "🚆" },
            { en: "bus", de: "Bus", ar: "حافلة", icon: "🚌" },
            { en: "plane", de: "Flugzeug", ar: "طائرة", icon: "✈️" },
            { en: "car", de: "Auto", ar: "سيارة", icon: "🚗" },
            { en: "ticket", de: "Ticket", ar: "تذكرة", icon: "🎫" },
            { en: "hotel", de: "Hotel", ar: "فندق", icon: "🏨" },

            // 20 neue Reisewörter
            { en: "suitcase", de: "Koffer", ar: "حقيبة سفر", icon: "🧳" },
            { en: "passport", de: "Reisepass", ar: "جواز سفر", icon: "🛂" },
            { en: "backpack", de: "Rucksack", ar: "حقيبة ظهر", icon: "🎒" },
            { en: "map", de: "Landkarte", ar: "خريطة", icon: "🗺️" },
            { en: "camera", de: "Kamera", ar: "كاميرا", icon: "📷" },
            { en: "taxi", de: "Taxi", ar: "سيارة أجرة", icon: "🚕" },
            { en: "boat", de: "Boot", ar: "قارب", icon: "⛵" },
            { en: "bicycle", de: "Fahrrad", ar: "دراجة", icon: "🚲" },
            { en: "airport", de: "Flughafen", ar: "مطار", icon: "🛫" },
            { en: "train station", de: "Bahnhof", ar: "محطة قطار", icon: "🚉" },
            { en: "bus stop", de: "Bushaltestelle", ar: "موقف حافلات", icon: "🚏" },
            { en: "beach", de: "Strand", ar: "شاطئ", icon: "🏖️" },
            { en: "sea", de: "Meer", ar: "بحر", icon: "🌊" },
            { en: "mountain", de: "Berg", ar: "جبل", icon: "⛰️" },
            { en: "tent", de: "Zelt", ar: "خيمة", icon: "⛺" },
            { en: "postcard", de: "Postkarte", ar: "بطاقة بريدية", icon: "🖼️" },
            { en: "sunglasses", de: "Sonnenbrille", ar: "نظارة شمسية", icon: "🕶️" },
            { en: "sun", de: "Sonne", ar: "شمس", icon: "☀️" },
            { en: "umbrella", de: "Regenschirm", ar: "مظلة", icon: "☂️" },
            { en: "picnic", de: "Picknick", ar: "نزهة", icon: "🧺" }
        ],
        sentenceParts: {
            col1: { title: "Time", items: ["In summer", "On Monday", "Tomorrow"] },
            col2: { title: "Person", items: ["I", "We", "My family"] },
            col3: { title: "Action", items: ["go by bus", "go by car", "fly to London", "go to the beach"] }
        },
        opinions: [
            { en: "fast", de: "schnell", ar: "سريع", type: "pos" },
            { en: "slow", de: "langsam", ar: "بطيء", type: "neg" },
            { en: "exciting", de: "aufregend", ar: "مثير", type: "pos" },
            { en: "boring", de: "langweilig", ar: "ممل", type: "neg" }
        ]
    },
    // UNIT 8
    {
        id: "unit8",
        title: { en: "8: Animals", de: "8: Tiere", ar: "8: الحيوانات" },
        icon: "🐾",
        vocab: [
            // Die bisherigen 6
            { en: "dog", de: "Hund", ar: "كلب", icon: "🐕" },
            { en: "cat", de: "Katze", ar: "قطة", icon: "🐈" },
            { en: "lion", de: "Löwe", ar: "أسد", icon: "🦁" },
            { en: "elephant", de: "Elefant", ar: "فيل", icon: "🐘" },
            { en: "bird", de: "Vogel", ar: "طائر", icon: "🐦" },
            { en: "fish", de: "Fisch", ar: "سمكة", icon: "🐟" },

            // 20 neue Tiere
            { en: "tiger", de: "Tiger", ar: "نمر", icon: "🐅" },
            { en: "monkey", de: "Affe", ar: "قرد", icon: "🐒" },
            { en: "bear", de: "Bär", ar: "دب", icon: "🐻" },
            { en: "rabbit", de: "Hase", ar: "أرنب", icon: "🐇" },
            { en: "horse", de: "Pferd", ar: "حصان", icon: "🐎" },
            { en: "cow", de: "Kuh", ar: "بقرة", icon: "🐄" },
            { en: "pig", de: "Schwein", ar: "خنزير", icon: "🐖" },
            { en: "sheep", de: "Schaf", ar: "خروف", icon: "🐑" },
            { en: "chicken", de: "Huhn", ar: "دجاجة", icon: "🐔" },
            { en: "duck", de: "Ente", ar: "بطة", icon: "🦆" },
            { en: "mouse", de: "Maus", ar: "فأر", icon: "🐁" },
            { en: "snake", de: "Schlange", ar: "ثعبان", icon: "🐍" },
            { en: "frog", de: "Frosch", ar: "ضفدع", icon: "🐸" },
            { en: "turtle", de: "Schildkröte", ar: "سلحفاة", icon: "🐢" },
            { en: "spider", de: "Spinne", ar: "عنكبوت", icon: "🕷️" },
            { en: "bee", de: "Biene", ar: "نحلة", icon: "🐝" },
            { en: "butterfly", de: "Schmetterling", ar: "فراشة", icon: "🦋" },
            { en: "crocodile", de: "Krokodil", ar: "تمساح", icon: "🐊" },
            { en: "giraffe", de: "Giraffe", ar: "زرافة", icon: "🦒" },
            { en: "zebra", de: "Zebra", ar: "حمار وحشي", icon: "🦓" }
        ],
        sentenceParts: {
            col1: { title: "Start", items: ["Look, a", "I see a"] },
            col2: { title: "Adjective", items: ["big", "small", "fast", "green"] },
            col3: { title: "Animal", items: ["lion", "elephant", "cat", "frog"] }
        },
        opinions: [
            { en: "cute", de: "süß", ar: "لطيف", type: "pos" },
            { en: "dangerous", de: "gefährlich", ar: "خطير", type: "neg" },
            { en: "fast", de: "schnell", ar: "سريع", type: "pos" },
            { en: "strong", de: "stark", ar: "قوي", type: "pos" }
        ]
    },
    // UNIT 9
    {
                        id: "unit9",
        title: { en: "9: Food & Drinks", de: "9: Essen & Trinken", ar: "9: الطعام والشراب" },
        icon: "🍔",
        vocab: [
            // Die bisherigen 8
            { en: "burger", de: "Burger", ar: "برغر", icon: "🍔" },
            { en: "pizza", de: "Pizza", ar: "بيتزا", icon: "🍕" },
            { en: "salad", de: "Salat", ar: "سلطة", icon: "🥗" },
            { en: "apple", de: "Apfel", ar: "تفاحة", icon: "🍎" },
            { en: "water", de: "Wasser", ar: "ماء", icon: "💧" },
            { en: "milk", de: "Milch", ar: "حليب", icon: "🥛" },
            { en: "juice", de: "Saft", ar: "عصير", icon: "🧃" },
            { en: "cake", de: "Kuchen", ar: "كعكة", icon: "🍰" },

            // 20 neue Wörter (Essen & Trinken)
            { en: "bread", de: "Brot", ar: "خبز", icon: "🍞" },
            { en: "cheese", de: "Käse", ar: "جبن", icon: "🧀" },
            { en: "egg", de: "Ei", ar: "بيضة", icon: "🥚" },
            { en: "meat", de: "Fleisch", ar: "لحم", icon: "🥩" },
            { en: "fish", de: "Fisch", ar: "سمك", icon: "🐟" },
            { en: "rice", de: "Reis", ar: "أرز", icon: "🍚" },
            { en: "pasta", de: "Nudeln", ar: "معكرونة", icon: "🍝" },
            { en: "potato", de: "Kartoffel", ar: "بطاطس", icon: "🥔" },
            { en: "tomato", de: "Tomate", ar: "طماطم", icon: "🍅" },
            { en: "carrot", de: "Karotte", ar: "جزر", icon: "🥕" },
            { en: "cucumber", de: "Gurke", ar: "خيار", icon: "🥒" },
            { en: "banana", de: "Banane", ar: "موز", icon: "🍌" },
            { en: "orange", de: "Orange", ar: "برتقال", icon: "🍊" },
            { en: "grapes", de: "Trauben", ar: "عنب", icon: "🍇" },
            { en: "strawberry", de: "Erdbeere", ar: "فراولة", icon: "🍓" },
            { en: "chocolate", de: "Schokolade", ar: "شوكولاتة", icon: "🍫" },
            { en: "ice cream", de: "Eis", ar: "آيس كريم", icon: "🍦" },
            { en: "tea", de: "Tee", ar: "شاي", icon: "☕" },
            { en: "coffee", de: "Kaffee", ar: "قهوة", icon: "☕" },
            { en: "soup", de: "Suppe", ar: "حساء", icon: "🥣" }
        ],
        sentenceParts: {
            col1: { title: "Polite", items: ["I like", "I want", "Can I have"] },
            col2: { title: "Action", items: ["to eat", "to drink"] },
            col3: { title: "Item", items: ["a burger", "salad", "water", "tea", "an apple"] }
        },
        opinions: [
            { en: "delicious", de: "lecker", ar: "لذيذ", type: "pos" },
            { en: "yummy", de: "lecker (ugs.)", ar: "شهي", type: "pos" },
            { en: "hot", de: "heiß", ar: "ساخن", type: "neu" },
            { en: "cold", de: "kalt", ar: "بارد", type: "neu" }
        ]
    },
    // UNIT 10
    {
                       id: "unit10",
        title: { en: "10: My Day", de: "10: Mein Tag", ar: "10: يومي" },
        icon: "⏰",
        vocab: [
            // Die bisherigen 8
            { en: "morning", de: "Morgen", ar: "صباح", icon: "🌅" },
            { en: "night", de: "Nacht", ar: "ليل", icon: "🌙" },
            { en: "bed", de: "Bett", ar: "سرير", icon: "🛏️" },
            { en: "clock", de: "Uhr", ar: "ساعة", icon: "⏰" },
            { en: "breakfast", de: "Frühstück", ar: "إفطار", icon: "🥣" },
            { en: "school bus", de: "Schulbus", ar: "حافلة المدرسة", icon: "🚌" },
            { en: "homework", de: "Hausaufgaben", ar: "واجب منزلي", icon: "📝" },
            { en: "shower", de: "Dusche", ar: "استحمام", icon: "🚿" },

            // 20 neue Wörter (Tagesablauf)
            { en: "alarm clock", de: "Wecker", ar: "منبه", icon: "⏰" },
            { en: "toothbrush", de: "Zahnbürste", ar: "فرشاة أسنان", icon: "🪥" },
            { en: "toothpaste", de: "Zahnpasta", ar: "معجون أسنان", icon: "🧴" },
            { en: "soap", de: "Seife", ar: "صابون", icon: "🧼" },
            { en: "towel", de: "Handtuch", ar: "منشفة", icon: "🧖" },
            { en: "lunch", de: "Mittagessen", ar: "غداء", icon: "🍝" },
            { en: "dinner", de: "Abendessen", ar: "عشاء", icon: "🍲" },
            { en: "afternoon", de: "Nachmittag", ar: "بعد الظهر", icon: "☀️" },
            { en: "evening", de: "Abend", ar: "مساء", icon: "🌆" },
            { en: "week", de: "Woche", ar: "أسبوع", icon: "📅" },
            { en: "weekend", de: "Wochenende", ar: "عطلة نهاية الأسبوع", icon: "🎉" },
            { en: "today", de: "heute", ar: "اليوم", icon: "👇" },
            { en: "tomorrow", de: "morgen", ar: "غداً", icon: "👉" },
            { en: "hour", de: "Stunde", ar: "ساعة", icon: "⏳" },
            { en: "minute", de: "Minute", ar: "دقيقة", icon: "⏱️" },
            { en: "pyjamas", de: "Schlafanzug", ar: "بيجامة", icon: "👕" },
            { en: "pillow", de: "Kissen", ar: "وسادة", icon: "🛌" },
            { en: "school bag", de: "Schultasche", ar: "حقيبة مدرسية", icon: "🎒" },
            { en: "bus stop", de: "Bushaltestelle", ar: "موقف حافلات", icon: "🚏" },
            { en: "home", de: "Zuhause", ar: "منزل", icon: "🏠" }
        ],
        sentenceParts: {
            col1: { title: "Time", items: ["In the morning", "At 8 o'clock", "In the evening"] },
            col2: { title: "Person", items: ["I", "We", "He"] },
            col3: { title: "Action", items: ["get up", "eat breakfast", "go to school", "go to bed"] }
        }
    },
    // UNIT 11 (NEU)
    {
        id: "unit11", neu: true,
        title: { en: "11: My Family", de: "11: Meine Familie", ar: "11: عائلتي" },
        icon: "👨‍👩‍👧",
        vocab: [
            { en: "mother", de: "Mutter", ar: "أم", icon: "👩" },
            { en: "father", de: "Vater", ar: "أب", icon: "👨" },
            { en: "sister", de: "Schwester", ar: "أخت", icon: "👧" },
            { en: "brother", de: "Bruder", ar: "أخ", icon: "👦" },
            { en: "baby", de: "Baby", ar: "طفل رضيع", icon: "👶" },
            { en: "grandmother", de: "Oma", ar: "جدة", icon: "👵" },
            { en: "grandfather", de: "Opa", ar: "جد", icon: "👴" },
            { en: "parents", de: "Eltern", ar: "الوالدان", icon: "👫" },
            { en: "aunt", de: "Tante", ar: "عمة / خالة", icon: "👩‍🦰" },
            { en: "uncle", de: "Onkel", ar: "عم / خال", icon: "👨‍🦱" },
            { en: "cousin", de: "Cousin / Cousine", ar: "ابن العم / بنت العم", icon: "🧒" },
            { en: "son", de: "Sohn", ar: "ابن", icon: "👦" },
            { en: "daughter", de: "Tochter", ar: "ابنة", icon: "👧" },
            { en: "family", de: "Familie", ar: "عائلة", icon: "👨‍👩‍👧‍👦" },
            { en: "twins", de: "Zwillinge", ar: "توأم", icon: "👯" },
            { en: "husband", de: "Ehemann", ar: "زوج", icon: "🤵" },
            { en: "wife", de: "Ehefrau", ar: "زوجة", icon: "👰" }
        ],
        sentenceParts: {
            col1: { title: "Who?", items: ["My mother", "My father", "My sister", "My uncle"] },
            col2: { title: "Verb", items: ["is", "is not"] },
            col3: { title: "How?", items: ["nice", "funny", "tall", "at home"] }
        }
    },
    // UNIT 12
    {
        id: "unit12", title: { en: "12: Clothes", de: "12: Kleidung", ar: "12: الملابس" }, icon: "🧥",
        vocab: [
            { en: "jacket", de: "Jacke", ar: "جاكيت", icon: "🧥" },
            { en: "hat", de: "Hut", ar: "قبعة", icon: "🧢" },
            { en: "shoes", de: "Schuhe", ar: "أحذية", icon: "👟" },
            { en: "socks", de: "Socken", ar: "جوارب", icon: "🧦" },
            { en: "pullover", de: "Pulli", ar: "بلوفر", icon: "🧥" }
        ],
        sentenceParts: {
            col1: { title: "Person", items: ["I", "He", "She"] },
            col2: { title: "Verb", items: ["wear", "wears"] },
            col3: { title: "Item", items: ["a jacket", "a hat", "blue shoes"] }
        }
    },
    // UNIT 13
    {
        id: "unit13", title: { en: "13: Weather", de: "13: Wetter", ar: "13: الطقس" }, icon: "☀️",
        vocab: [
            { en: "sun", de: "Sonne", ar: "شمس", icon: "☀️" },
            { en: "rain", de: "Regen", ar: "مطر", icon: "🌧️" },
            { en: "wind", de: "Wind", ar: "رياح", icon: "💨" },
            { en: "hot", de: "heiß", ar: "حار", icon: "🥵" },
            { en: "cold", de: "kalt", ar: "بارد", icon: "🥶" }
        ],
        sentenceParts: {
            col1: { title: "Time", items: ["Today", "Tomorrow"] },
            col2: { title: "Verb", items: ["is", "will be"] },
            col3: { title: "Weather", items: ["sunny", "rainy", "hot", "cold"] }
        }
    },
    // UNIT 14
    {
        id: "unit14", title: { en: "14: Numbers", de: "14: Zahlen", ar: "14: الأرقام" }, icon: "🔢",
        vocab: [
            { en: "one", de: "Eins", ar: "واحد", icon: "1️⃣" },
            { en: "two", de: "Zwei", ar: "اثنان", icon: "2️⃣" },
            { en: "three", de: "Drei", ar: "ثلاثة", icon: "3️⃣" },
            { en: "four", de: "Vier", ar: "أربعة", icon: "4️⃣" },
            { en: "five", de: "Fünf", ar: "خمسة", icon: "5️⃣" }
        ],
        sentenceParts: {
            col1: { title: "Subject", items: ["I have", "I see"] },
            col2: { title: "Number", items: ["one", "two", "three", "five"] },
            col3: { title: "Object", items: ["pens", "books", "apples", "cars"] }
        }
    },
    // UNIT 15
    {
        id: "unit15", title: { en: "15: My Room", de: "15: Mein Zimmer", ar: "15: غرفتي" }, icon: "🛏️",
        vocab: [
            { en: "bed", de: "Bett", ar: "سرير", icon: "🛏️" },
            { en: "chair", de: "Stuhl", ar: "كرسي", icon: "🪑" },
            { en: "desk", de: "Tisch", ar: "طاولة", icon: "🖥️" },
            { en: "lamp", de: "Lampe", ar: "مصباح", icon: "💡" },
            { en: "door", de: "Tür", ar: "باب", icon: "🚪" }
        ],
        sentenceParts: {
            col1: { title: "Where?", items: ["In my room", "Next to me"] },
            col2: { title: "Is", items: ["is"] },
            col3: { title: "Object", items: ["a bed", "a chair", "a desk", "a lamp"] }
        }
    },
    // UNIT 16
    {
        id: "unit16", title: { en: "16: Feelings", de: "16: Gefühle", ar: "16: المشاعر" }, icon: "😊",
        vocab: [
            { en: "happy", de: "glücklich", ar: "سعيد", icon: "😊" },
            { en: "sad", de: "traurig", ar: "حزين", icon: "😢" },
            { en: "tired", de: "müde", ar: "متعب", icon: "😴" },
            { en: "hungry", de: "hungrig", ar: "جائع", icon: "😋" },
            { en: "sick", de: "krank", ar: "مريض", icon: "🤒" }
        ],
        sentenceParts: {
            col1: { title: "Person", items: ["I am", "He is", "She is"] },
            col2: { title: "Very", items: ["very", "a little"] },
            col3: { title: "Feeling", items: ["happy", "sad", "tired", "hungry"] }
        }
    },
    // UNIT 17
    {
        id: "unit17", title: { en: "17: Jobs", de: "17: Berufe", ar: "17: الوظائف" }, icon: "👮",
        vocab: [
            { en: "teacher", de: "Lehrer", ar: "معلم", icon: "👨‍🏫" },
            { en: "doctor", de: "Arzt", ar: "طبيب", icon: "👨‍⚕️" },
            { en: "police", de: "Polizei", ar: "شرطة", icon: "👮" },
            { en: "driver", de: "Fahrer", ar: "سائق", icon: "🚕" }
        ],
        sentenceParts: {
            col1: { title: "Person", items: ["My father", "My mother"] },
            col2: { title: "Verb", items: ["is a"] },
            col3: { title: "Job", items: ["teacher", "doctor", "driver", "police officer"] }
        }
    },
    // UNIT 18
    {
        id: "unit18", title: { en: "18: Colors", de: "18: Farben", ar: "18: الألوان" }, icon: "🎨",
        vocab: [
            { en: "red", de: "Rot", ar: "أحمر", icon: "🔴" },
            { en: "blue", de: "Blau", ar: "أزرق", icon: "🔵" },
            { en: "green", de: "Grün", ar: "أخضر", icon: "🟢" },
            { en: "yellow", de: "Gelb", ar: "أصفر", icon: "🟡" },
            { en: "black", de: "Schwarz", ar: "أسود", icon: "⚫" }
        ],
        sentenceParts: {
            col1: { title: "Object", items: ["The car", "The ball", "My shirt"] },
            col2: { title: "Is", items: ["is"] },
            col3: { title: "Color", items: ["red", "blue", "green", "black"] }
        }
    },
    // UNIT 19
    {
        id: "unit19", title: { en: "19: At Home", de: "19: Zu Hause", ar: "19: في المنزل" }, icon: "🏠",
        vocab: [
            { en: "kitchen", de: "Küche", ar: "مطبخ", icon: "🍳" },
            { en: "bathroom", de: "Bad", ar: "حمام", icon: "🛁" },
            { en: "garden", de: "Garten", ar: "حديقة", icon: "🌻" },
            { en: "living room", de: "Wohnzimmer", ar: "غرفة المعيشة", icon: "🛋️" }
        ],
        sentenceParts: {
            col1: { title: "Who?", items: ["I am", "Mom is"] },
            col2: { title: "Where?", items: ["in the"] },
            col3: { title: "Room", items: ["kitchen", "garden", "bathroom"] }
        }
    },
    // UNIT 20
    {
        id: "unit20", title: { en: "20: Nature", de: "20: Natur", ar: "20: الطبيعة" }, icon: "🌳",
        vocab: [
            { en: "tree", de: "Baum", ar: "شجرة", icon: "🌳" },
            { en: "flower", de: "Blume", ar: "زهرة", icon: "🌸" },
            { en: "sun", de: "Sonne", ar: "شمس", icon: "☀️" },
            { en: "moon", de: "Mond", ar: "قمر", icon: "🌙" }
        ],
        sentenceParts: {
            col1: { title: "Start", items: ["I see a", "Look at the"] },
            col2: { title: "Adjective", items: ["big", "beautiful", "green"] },
            col3: { title: "Object", items: ["tree", "flower", "sun", "moon"] }
        }
    },
    // =================================================================
    // NEUE LERNFELDER (Dezember 2026)
    // =================================================================

    // UNIT 21
    {
        id: "unit21", neu: true,
        title: { en: "21: Days & Months", de: "21: Tage & Monate", ar: "21: الأيام والشهور" },
        icon: "📅",
        vocab: [
            { en: "Monday", de: "Montag", ar: "الاثنين", icon: "1️⃣" },
            { en: "Tuesday", de: "Dienstag", ar: "الثلاثاء", icon: "2️⃣" },
            { en: "Wednesday", de: "Mittwoch", ar: "الأربعاء", icon: "3️⃣" },
            { en: "Thursday", de: "Donnerstag", ar: "الخميس", icon: "4️⃣" },
            { en: "Friday", de: "Freitag", ar: "الجمعة", icon: "5️⃣" },
            { en: "Saturday", de: "Samstag", ar: "السبت", icon: "6️⃣" },
            { en: "Sunday", de: "Sonntag", ar: "الأحد", icon: "7️⃣" },
            { en: "January", de: "Januar", ar: "كانون الثاني / يناير", icon: "❄️" },
            { en: "February", de: "Februar", ar: "شباط / فبراير", icon: "💝" },
            { en: "March", de: "März", ar: "آذار / مارس", icon: "🌱" },
            { en: "April", de: "April", ar: "نيسان / أبريل", icon: "🌷" },
            { en: "May", de: "Mai", ar: "أيار / مايو", icon: "🌼" },
            { en: "June", de: "Juni", ar: "حزيران / يونيو", icon: "🍓" },
            { en: "July", de: "Juli", ar: "تموز / يوليو", icon: "☀️" },
            { en: "August", de: "August", ar: "آب / أغسطس", icon: "🏖️" },
            { en: "September", de: "September", ar: "أيلول / سبتمبر", icon: "🍎" },
            { en: "October", de: "Oktober", ar: "تشرين الأول / أكتوبر", icon: "🍁" },
            { en: "November", de: "November", ar: "تشرين الثاني / نوفمبر", icon: "🍂" },
            { en: "December", de: "Dezember", ar: "كانون الأول / ديسمبر", icon: "⛄" }
        ],
        sentenceParts: {
            col1: { title: "Day", items: ["On Monday", "On Friday", "On Sunday"] },
            col2: { title: "Person", items: ["I", "we", "my friends"] },
            col3: { title: "Action", items: ["go to school", "play football", "go swimming"] }
        }
    },
    // UNIT 22
    {
        id: "unit22", neu: true,
        title: { en: "22: Telling the Time", de: "22: Die Uhrzeit", ar: "22: الساعة" },
        icon: "🕒",
        vocab: [
            { en: "What time is it?", de: "Wie spät ist es?", ar: "كم الساعة؟", icon: "❓" },
            { en: "o'clock", de: "Uhr (volle Stunde)", ar: "تماماً", icon: "🕐" },
            { en: "half past", de: "halb (30 nach)", ar: "والنصف", icon: "🕧" },
            { en: "quarter past", de: "Viertel nach", ar: "والربع", icon: "🕒" },
            { en: "quarter to", de: "Viertel vor", ar: "إلا ربع", icon: "🕘" },
            { en: "minutes", de: "Minuten", ar: "دقائق", icon: "⏱️" },
            { en: "second", de: "Sekunde", ar: "ثانية", icon: "⏲️" },
            { en: "early", de: "früh", ar: "مبكر", icon: "🐓" },
            { en: "late", de: "spät", ar: "متأخر", icon: "🐢" },
            { en: "noon", de: "Mittag (12 Uhr)", ar: "الظهر", icon: "🕛" },
            { en: "midnight", de: "Mitternacht", ar: "منتصف الليل", icon: "🌃" },
            { en: "watch", de: "Armbanduhr", ar: "ساعة يد", icon: "⌚" },
            { en: "on time", de: "pünktlich", ar: "في الوقت المحدد", icon: "✅" },
            { en: "now", de: "jetzt", ar: "الآن", icon: "👉" },
            { en: "soon", de: "bald", ar: "قريباً", icon: "🔜" },
            { en: "at night", de: "nachts", ar: "في الليل", icon: "🌙" }
        ],
        sentenceParts: {
            col1: { title: "Start", items: ["I get up at", "School starts at", "I go to bed at"] },
            col2: { title: "Hour", items: ["six", "seven", "eight", "nine"] },
            col3: { title: "Minutes", items: ["o'clock", "fifteen", "thirty", "forty-five"] }
        }
    },
    // UNIT 23
    {
        id: "unit23", neu: true,
        title: { en: "23: About Me", de: "23: Über mich", ar: "23: عن نفسي" },
        icon: "🙋",
        vocab: [
            { en: "hello", de: "hallo", ar: "مرحباً", icon: "👋" },
            { en: "goodbye", de: "tschüss", ar: "مع السلامة", icon: "🙋" },
            { en: "How are you?", de: "Wie geht es dir?", ar: "كيف حالك؟", icon: "😊" },
            { en: "I'm fine.", de: "Mir geht es gut.", ar: "أنا بخير.", icon: "👍" },
            { en: "My name is", de: "Ich heiße", ar: "اسمي", icon: "🏷️" },
            { en: "I am from", de: "Ich komme aus", ar: "أنا من", icon: "🌍" },
            { en: "I live in", de: "Ich wohne in", ar: "أسكن في", icon: "🏠" },
            { en: "years old", de: "Jahre alt", ar: "سنة من العمر", icon: "🎂" },
            { en: "Nice to meet you.", de: "Freut mich.", ar: "تشرفت بمعرفتك.", icon: "🤝" },
            { en: "name", de: "Name", ar: "اسم", icon: "📛" },
            { en: "address", de: "Adresse", ar: "عنوان", icon: "📬" },
            { en: "phone number", de: "Telefonnummer", ar: "رقم الهاتف", icon: "📱" },
            { en: "birthday", de: "Geburtstag", ar: "عيد ميلاد", icon: "🎉" },
            { en: "boy", de: "Junge", ar: "ولد", icon: "👦" },
            { en: "girl", de: "Mädchen", ar: "بنت", icon: "👧" },
            { en: "man", de: "Mann", ar: "رجل", icon: "👨" },
            { en: "woman", de: "Frau", ar: "امرأة", icon: "👩" }
        ],
        sentenceParts: {
            col1: { title: "Person", items: ["I am", "My brother is", "My friend is"] },
            col2: { title: "Age", items: ["eleven", "twelve", "thirteen", "fourteen"] },
            col3: { title: "End", items: ["years old"] }
        }
    },
    // UNIT 24
    {
        id: "unit24", neu: true,
        title: { en: "24: Question Words", de: "24: Fragewörter", ar: "24: أدوات الاستفهام" },
        icon: "❓",
        vocab: [
            { en: "what", de: "was", ar: "ماذا", icon: "❓" },
            { en: "where", de: "wo", ar: "أين", icon: "📍" },
            { en: "who", de: "wer", ar: "من", icon: "🧑" },
            { en: "when", de: "wann", ar: "متى", icon: "🕐" },
            { en: "why", de: "warum", ar: "لماذا", icon: "🤔" },
            { en: "how", de: "wie", ar: "كيف", icon: "💬" },
            { en: "how old", de: "wie alt", ar: "كم عمر", icon: "🎂" },
            { en: "how much", de: "wie viel (Geld)", ar: "كم السعر", icon: "💶" },
            { en: "how many", de: "wie viele", ar: "كم عدد", icon: "🔢" },
            { en: "how often", de: "wie oft", ar: "كم مرة", icon: "🔁" },
            { en: "which", de: "welche / welcher", ar: "أي", icon: "👉" },
            { en: "whose", de: "wessen", ar: "لمن", icon: "🔑" },
            { en: "what colour", de: "welche Farbe", ar: "ما اللون", icon: "🎨" },
            { en: "what time", de: "um wie viel Uhr", ar: "في أي ساعة", icon: "🕒" },
            { en: "how far", de: "wie weit", ar: "كم المسافة", icon: "📏" },
            { en: "question", de: "Frage", ar: "سؤال", icon: "🙋" },
            { en: "answer", de: "Antwort", ar: "جواب", icon: "💡" }
        ],
        sentenceParts: {
            col1: { title: "Question word", items: ["Where", "When", "Why"] },
            col2: { title: "do + person", items: ["do you", "do they", "do we"] },
            col3: { title: "Action", items: ["play football", "go to school", "eat pizza"] }
        },
        sentenceEnd: "?"
    },
    // UNIT 25
    {
        id: "unit25", neu: true,
        title: { en: "25: Daily Routine", de: "25: Tagesablauf", ar: "25: الروتين اليومي" },
        icon: "🪥",
        vocab: [
            { en: "wake up", de: "aufwachen", ar: "يستيقظ", icon: "⏰" },
            { en: "get up", de: "aufstehen", ar: "ينهض من السرير", icon: "🛏️" },
            { en: "wash my face", de: "mein Gesicht waschen", ar: "أغسل وجهي", icon: "💦" },
            { en: "brush my teeth", de: "mir die Zähne putzen", ar: "أفرّش أسناني", icon: "🪥" },
            { en: "comb my hair", de: "mir die Haare kämmen", ar: "أمشّط شعري", icon: "💇" },
            { en: "get dressed", de: "sich anziehen", ar: "يرتدي ملابسه", icon: "👕" },
            { en: "have a shower", de: "duschen", ar: "يستحم", icon: "🚿" },
            { en: "have breakfast", de: "frühstücken", ar: "يتناول الفطور", icon: "🥣" },
            { en: "take the bus", de: "den Bus nehmen", ar: "يركب الحافلة", icon: "🚌" },
            { en: "go to school", de: "zur Schule gehen", ar: "يذهب إلى المدرسة", icon: "🏫" },
            { en: "come home", de: "nach Hause kommen", ar: "يعود إلى البيت", icon: "🏠" },
            { en: "do my homework", de: "meine Hausaufgaben machen", ar: "أحل واجبي", icon: "📝" },
            { en: "help at home", de: "zu Hause helfen", ar: "يساعد في البيت", icon: "🧹" },
            { en: "tidy my room", de: "mein Zimmer aufräumen", ar: "أرتّب غرفتي", icon: "🧸" },
            { en: "set the table", de: "den Tisch decken", ar: "يجهّز المائدة", icon: "🍽️" },
            { en: "go to bed", de: "ins Bett gehen", ar: "يذهب إلى السرير", icon: "😴" }
        ],
        sentenceParts: {
            col1: { title: "When?", items: ["Every morning", "Every evening", "After school"] },
            col2: { title: "Person", items: ["I", "we", "they"] },
            col3: { title: "Action", items: ["have a shower", "help at home", "take the bus", "do homework"] }
        }
    },
    // UNIT 26
    {
        id: "unit26", neu: true,
        title: { en: "26: In Class", de: "26: Im Unterricht", ar: "26: في الصف" },
        icon: "🧑‍🏫",
        vocab: [
            { en: "listen", de: "hör zu", ar: "استمع", icon: "👂" },
            { en: "repeat", de: "wiederhole", ar: "كرّر", icon: "🔁" },
            { en: "read", de: "lies", ar: "اقرأ", icon: "👓" },
            { en: "write", de: "schreib", ar: "اكتب", icon: "✍️" },
            { en: "sit down", de: "setz dich", ar: "اجلس", icon: "🪑" },
            { en: "stand up", de: "steh auf", ar: "قف", icon: "🧍" },
            { en: "open your book", de: "öffne dein Buch", ar: "افتح كتابك", icon: "📖" },
            { en: "close your book", de: "schließ dein Buch", ar: "أغلق كتابك", icon: "📕" },
            { en: "raise your hand", de: "melde dich", ar: "ارفع يدك", icon: "✋" },
            { en: "work with a partner", de: "arbeite mit einem Partner", ar: "اعمل مع زميل", icon: "👥" },
            { en: "Can you help me?", de: "Kannst du mir helfen?", ar: "هل يمكنك مساعدتي؟", icon: "🙏" },
            { en: "I don't understand.", de: "Ich verstehe das nicht.", ar: "لا أفهم.", icon: "🤷" },
            { en: "Can you repeat that, please?", de: "Kannst du das bitte wiederholen?", ar: "هل يمكنك أن تكرر ذلك من فضلك؟", icon: "🗣️" },
            { en: "What does it mean?", de: "Was bedeutet das?", ar: "ماذا يعني ذلك؟", icon: "💭" },
            { en: "How do you spell it?", de: "Wie schreibt man das?", ar: "كيف تتهجّى ذلك؟", icon: "🔤" },
            { en: "May I go to the toilet?", de: "Darf ich auf die Toilette gehen?", ar: "هل يمكنني الذهاب إلى الحمام؟", icon: "🚻" },
            { en: "Sorry, I'm late.", de: "Entschuldigung, ich bin zu spät.", ar: "آسف، لقد تأخرت.", icon: "⏰" }
        ],
        sentenceParts: {
            col1: { title: "Start", items: ["Please", "Now, please"] },
            col2: { title: "Verb", items: ["open", "close"] },
            col3: { title: "Object", items: ["your book", "the door", "the window"] }
        }
    },
    // UNIT 27
    {
        id: "unit27", neu: true,
        title: { en: "27: At the Doctor", de: "27: Beim Arzt", ar: "27: عند الطبيب" },
        icon: "🩺",
        vocab: [
            { en: "headache", de: "Kopfschmerzen", ar: "صداع", icon: "🤕" },
            { en: "stomachache", de: "Bauchschmerzen", ar: "ألم في البطن", icon: "🤢" },
            { en: "toothache", de: "Zahnschmerzen", ar: "ألم في الأسنان", icon: "🦷" },
            { en: "sore throat", de: "Halsschmerzen", ar: "ألم في الحلق", icon: "🧣" },
            { en: "fever", de: "Fieber", ar: "حمّى", icon: "🤒" },
            { en: "cough", de: "Husten", ar: "سعال", icon: "😷" },
            { en: "a cold", de: "eine Erkältung", ar: "زكام", icon: "🤧" },
            { en: "It hurts.", de: "Es tut weh.", ar: "هذا يؤلمني.", icon: "😣" },
            { en: "I feel sick.", de: "Mir ist schlecht.", ar: "أشعر بالغثيان.", icon: "🥴" },
            { en: "medicine", de: "Medizin", ar: "دواء", icon: "💊" },
            { en: "plaster", de: "Pflaster", ar: "لاصقة جروح", icon: "🩹" },
            { en: "thermometer", de: "Fieberthermometer", ar: "ميزان حرارة", icon: "🌡️" },
            { en: "nurse", de: "Krankenpfleger/in", ar: "ممرض / ممرضة", icon: "👩‍⚕️" },
            { en: "appointment", de: "Termin", ar: "موعد", icon: "📅" },
            { en: "ambulance", de: "Krankenwagen", ar: "سيارة إسعاف", icon: "🚑" },
            { en: "rest", de: "sich ausruhen", ar: "يرتاح", icon: "🛌" },
            { en: "Get well soon!", de: "Gute Besserung!", ar: "أتمنى لك الشفاء العاجل!", icon: "💐" }
        ],
        sentenceParts: {
            col1: { title: "Person", items: ["I have", "My sister has", "He has"] },
            col2: { title: "How bad?", items: ["a bad", "a terrible"] },
            col3: { title: "Problem", items: ["headache", "cough", "cold", "toothache"] }
        }
    },
    // UNIT 28
    {
        id: "unit28", neu: true,
        title: { en: "28: In the Kitchen", de: "28: In der Küche", ar: "28: في المطبخ" },
        icon: "🍳",
        vocab: [
            { en: "plate", de: "Teller", ar: "صحن", icon: "🍽️" },
            { en: "cup", de: "Tasse", ar: "فنجان", icon: "🍵" },
            { en: "glass", de: "Glas", ar: "كأس", icon: "🥃" },
            { en: "bowl", de: "Schüssel", ar: "وعاء", icon: "🥣" },
            { en: "fork", de: "Gabel", ar: "شوكة", icon: "🍴" },
            { en: "knife", de: "Messer", ar: "سكين", icon: "🔪" },
            { en: "spoon", de: "Löffel", ar: "ملعقة", icon: "🥄" },
            { en: "pot", de: "Topf", ar: "قدر", icon: "🍲" },
            { en: "pan", de: "Pfanne", ar: "مقلاة", icon: "🍳" },
            { en: "bottle", de: "Flasche", ar: "زجاجة", icon: "🍾" },
            { en: "fridge", de: "Kühlschrank", ar: "ثلاجة", icon: "🧊" },
            { en: "oven", de: "Ofen", ar: "فرن", icon: "🔥" },
            { en: "sink", de: "Spüle", ar: "حوض المطبخ", icon: "🚰" },
            { en: "wash the dishes", de: "abwaschen", ar: "يغسل الصحون", icon: "🧽" },
            { en: "cut vegetables", de: "Gemüse schneiden", ar: "يقطّع الخضار", icon: "🥕" },
            { en: "make tea", de: "Tee kochen", ar: "يحضّر الشاي", icon: "🫖" }
        ],
        sentenceParts: {
            col1: { title: "Start", items: ["Please give me", "I need"] },
            col2: { title: "Adjective", items: ["a clean", "a big", "a small"] },
            col3: { title: "Thing", items: ["plate", "spoon", "cup", "knife"] }
        }
    },
    // UNIT 29
    {
        id: "unit29", neu: true,
        title: { en: "29: Where is it?", de: "29: Wo ist es?", ar: "29: أين هو؟" },
        icon: "📦",
        vocab: [
            { en: "in", de: "in", ar: "في", icon: "📥" },
            { en: "on", de: "auf", ar: "على", icon: "🔝" },
            { en: "under", de: "unter", ar: "تحت", icon: "⬇️" },
            { en: "above", de: "über", ar: "فوق", icon: "⬆️" },
            { en: "next to", de: "neben", ar: "بجانب", icon: "↔️" },
            { en: "behind", de: "hinter", ar: "خلف", icon: "🔙" },
            { en: "in front of", de: "vor", ar: "أمام", icon: "⏩" },
            { en: "between", de: "zwischen", ar: "بين", icon: "↕️" },
            { en: "near", de: "in der Nähe von", ar: "قريب من", icon: "📍" },
            { en: "far from", de: "weit weg von", ar: "بعيد عن", icon: "🗺️" },
            { en: "inside", de: "drinnen", ar: "في الداخل", icon: "🏠" },
            { en: "outside", de: "draußen", ar: "في الخارج", icon: "🌳" },
            { en: "here", de: "hier", ar: "هنا", icon: "👇" },
            { en: "there", de: "dort", ar: "هناك", icon: "👉" },
            { en: "box", de: "Kiste", ar: "صندوق", icon: "📦" },
            { en: "shelf", de: "Regal", ar: "رفّ", icon: "🗄️" }
        ],
        sentenceParts: {
            col1: { title: "Thing", items: ["The cat is", "The ball is", "My bag is"] },
            col2: { title: "Where?", items: ["under", "on", "next to", "behind"] },
            col3: { title: "Place", items: ["the table", "the bed", "the chair"] }
        }
    },
    // UNIT 30
    {
        id: "unit30", neu: true,
        title: { en: "30: Opposites", de: "30: Gegenteile", ar: "30: الأضداد" },
        icon: "⚖️",
        vocab: [
            { en: "big", de: "groß", ar: "كبير", icon: "🐘" },
            { en: "small", de: "klein", ar: "صغير", icon: "🐭" },
            { en: "old", de: "alt", ar: "قديم / كبير في السن", icon: "👴" },
            { en: "young", de: "jung", ar: "صغير في السن", icon: "👶" },
            { en: "new", de: "neu", ar: "جديد", icon: "✨" },
            { en: "long", de: "lang", ar: "طويل", icon: "📏" },
            { en: "short", de: "kurz", ar: "قصير", icon: "✂️" },
            { en: "tall", de: "groß (Person)", ar: "طويل القامة", icon: "🦒" },
            { en: "heavy", de: "schwer (Gewicht)", ar: "ثقيل", icon: "🏋️" },
            { en: "light", de: "leicht (Gewicht)", ar: "خفيف", icon: "🪶" },
            { en: "full", de: "voll", ar: "ممتلئ", icon: "🔋" },
            { en: "empty", de: "leer", ar: "فارغ", icon: "🪫" },
            { en: "open", de: "offen", ar: "مفتوح", icon: "🔓" },
            { en: "closed", de: "geschlossen", ar: "مغلق", icon: "🔒" },
            { en: "clean", de: "sauber", ar: "نظيف", icon: "🫧" },
            { en: "dirty", de: "schmutzig", ar: "متّسخ", icon: "🐷" },
            { en: "easy", de: "einfach", ar: "سهل", icon: "😎" },
            { en: "difficult", de: "schwierig", ar: "صعب", icon: "😰" }
        ],
        sentenceParts: {
            col1: { title: "Thing", items: ["The box is", "My bag is", "The car is"] },
            col2: { title: "How much?", items: ["very", "not"] },
            col3: { title: "Adjective", items: ["big", "small", "new", "heavy", "clean"] }
        }
    },
    // UNIT 31
    {
        id: "unit31", neu: true,
        title: { en: "31: Countries & Languages", de: "31: Länder & Sprachen", ar: "31: البلدان واللغات" },
        icon: "🌍",
        vocab: [
            { en: "Germany", de: "Deutschland", ar: "ألمانيا", icon: "🇩🇪" },
            { en: "England", de: "England", ar: "إنجلترا", icon: "🏴" },
            { en: "Syria", de: "Syrien", ar: "سوريا", icon: "🇸🇾" },
            { en: "Turkey", de: "Türkei", ar: "تركيا", icon: "🇹🇷" },
            { en: "Iraq", de: "Irak", ar: "العراق", icon: "🇮🇶" },
            { en: "Egypt", de: "Ägypten", ar: "مصر", icon: "🇪🇬" },
            { en: "Lebanon", de: "Libanon", ar: "لبنان", icon: "🇱🇧" },
            { en: "America", de: "Amerika", ar: "أمريكا", icon: "🇺🇸" },
            { en: "Spain", de: "Spanien", ar: "إسبانيا", icon: "🇪🇸" },
            { en: "France", de: "Frankreich", ar: "فرنسا", icon: "🇫🇷" },
            { en: "German", de: "Deutsch", ar: "اللغة الألمانية", icon: "🗣️" },
            { en: "Arabic", de: "Arabisch", ar: "اللغة العربية", icon: "📜" },
            { en: "Turkish", de: "Türkisch", ar: "اللغة التركية", icon: "💬" },
            { en: "French", de: "Französisch", ar: "اللغة الفرنسية", icon: "🥖" },
            { en: "country", de: "Land", ar: "بلد", icon: "🗺️" },
            { en: "language", de: "Sprache", ar: "لغة", icon: "🔤" },
            { en: "city", de: "Stadt", ar: "مدينة", icon: "🏙️" }
        ],
        sentenceParts: {
            col1: { title: "Person", items: ["I speak", "My mother speaks", "We speak"] },
            col2: { title: "How well?", items: ["a little", "good"] },
            col3: { title: "Language", items: ["Arabic", "German", "English", "French"] }
        }
    },
    // UNIT 32
    {
        id: "unit32", neu: true,
        title: { en: "32: Seasons & Holidays", de: "32: Jahreszeiten & Feste", ar: "32: الفصول والأعياد" },
        icon: "🍂",
        vocab: [
            { en: "spring", de: "Frühling", ar: "الربيع", icon: "🌷" },
            { en: "summer", de: "Sommer", ar: "الصيف", icon: "🌞" },
            { en: "autumn", de: "Herbst", ar: "الخريف", icon: "🍂" },
            { en: "winter", de: "Winter", ar: "الشتاء", icon: "⛄" },
            { en: "snow", de: "Schnee", ar: "ثلج", icon: "❄️" },
            { en: "ice", de: "Eis (gefroren)", ar: "جليد", icon: "🧊" },
            { en: "cloud", de: "Wolke", ar: "غيمة", icon: "☁️" },
            { en: "leaves", de: "Blätter", ar: "أوراق الشجر", icon: "🍁" },
            { en: "holidays", de: "Ferien", ar: "العطلة", icon: "🏝️" },
            { en: "Eid", de: "Zuckerfest / Opferfest", ar: "العيد", icon: "🌙" },
            { en: "Ramadan", de: "Ramadan", ar: "رمضان", icon: "🏮" },
            { en: "Christmas", de: "Weihnachten", ar: "عيد الميلاد", icon: "🎄" },
            { en: "New Year", de: "Neujahr", ar: "رأس السنة", icon: "🎆" },
            { en: "present", de: "Geschenk", ar: "هدية", icon: "🎁" },
            { en: "fireworks", de: "Feuerwerk", ar: "ألعاب نارية", icon: "🎇" },
            { en: "celebrate", de: "feiern", ar: "يحتفل", icon: "🎉" }
        ],
        sentenceParts: {
            col1: { title: "Season", items: ["In winter", "In summer", "In autumn"] },
            col2: { title: "it is", items: ["it is", "it is often"] },
            col3: { title: "Weather", items: ["cold", "warm", "windy", "rainy"] }
        }
    },
    // UNIT 33
    {
        id: "unit33", neu: true,
        title: { en: "33: Birthday Party", de: "33: Geburtstagsparty", ar: "33: حفلة عيد ميلاد" },
        icon: "🎂",
        vocab: [
            { en: "Happy birthday!", de: "Alles Gute zum Geburtstag!", ar: "عيد ميلاد سعيد!", icon: "🥳" },
            { en: "How old are you?", de: "Wie alt bist du?", ar: "كم عمرك؟", icon: "❓" },
            { en: "Thank you!", de: "Danke!", ar: "شكراً!", icon: "🙏" },
            { en: "party", de: "Party", ar: "حفلة", icon: "🎉" },
            { en: "birthday cake", de: "Geburtstagskuchen", ar: "كعكة عيد الميلاد", icon: "🎂" },
            { en: "candle", de: "Kerze", ar: "شمعة", icon: "🕯️" },
            { en: "blow out the candles", de: "die Kerzen auspusten", ar: "يطفئ الشموع", icon: "💨" },
            { en: "balloon", de: "Luftballon", ar: "بالون", icon: "🎈" },
            { en: "guest", de: "Gast", ar: "ضيف", icon: "🧑‍🤝‍🧑" },
            { en: "invite", de: "einladen", ar: "يدعو", icon: "📨" },
            { en: "invitation", de: "Einladung", ar: "دعوة", icon: "✉️" },
            { en: "birthday card", de: "Geburtstagskarte", ar: "بطاقة عيد ميلاد", icon: "💌" },
            { en: "sweets", de: "Süßigkeiten", ar: "حلويات", icon: "🍬" },
            { en: "lemonade", de: "Limonade", ar: "ليموناضة", icon: "🍋" },
            { en: "crisps", de: "Chips", ar: "رقائق البطاطس", icon: "🍟" },
            { en: "wish", de: "sich etwas wünschen", ar: "يتمنى", icon: "🌠" },
            { en: "surprise", de: "Überraschung", ar: "مفاجأة", icon: "😲" }
        ],
        sentenceParts: {
            col1: { title: "Where?", items: ["At my party", "At the party"] },
            col2: { title: "Who?", items: ["we", "my friends", "the guests"] },
            col3: { title: "Action", items: ["eat cake", "play games", "dance", "sing songs"] }
        }
    },
    // UNIT 34
    {
        id: "unit34", neu: true,
        title: { en: "34: I can ...", de: "34: Ich kann ...", ar: "34: أستطيع ..." },
        icon: "🦘",
        vocab: [
            { en: "can", de: "können", ar: "يستطيع", icon: "✅" },
            { en: "can't", de: "nicht können", ar: "لا يستطيع", icon: "❌" },
            { en: "run", de: "rennen", ar: "يركض", icon: "🏃" },
            { en: "jump", de: "springen", ar: "يقفز", icon: "🦘" },
            { en: "climb", de: "klettern", ar: "يتسلّق", icon: "🧗" },
            { en: "throw", de: "werfen", ar: "يرمي", icon: "🤾" },
            { en: "catch", de: "fangen", ar: "يمسك", icon: "🧤" },
            { en: "kick", de: "schießen (mit dem Fuß)", ar: "يركل", icon: "🦵" },
            { en: "whistle", de: "pfeifen", ar: "يصفّر", icon: "😗" },
            { en: "speak", de: "sprechen", ar: "يتكلم", icon: "🗣️" },
            { en: "count", de: "zählen", ar: "يعدّ", icon: "🔢" },
            { en: "spell", de: "buchstabieren", ar: "يتهجّى", icon: "🔤" },
            { en: "cook", de: "kochen", ar: "يطبخ", icon: "👨‍🍳" },
            { en: "fly", de: "fliegen", ar: "يطير", icon: "🕊️" },
            { en: "drive", de: "Auto fahren", ar: "يقود", icon: "🚙" },
            { en: "build", de: "bauen", ar: "يبني", icon: "🧱" },
            { en: "play the piano", de: "Klavier spielen", ar: "يعزف البيانو", icon: "🎹" }
        ],
        sentenceParts: {
            col1: { title: "Who?", items: ["I", "My dog", "My little brother"] },
            col2: { title: "can / can't", items: ["can", "can't"] },
            col3: { title: "Action", items: ["swim", "jump high", "run fast", "climb trees"] }
        }
    },
    // UNIT 35
    {
        id: "unit35", neu: true,
        title: { en: "35: Right Now", de: "35: Gerade jetzt", ar: "35: الآن" },
        icon: "🎬",
        vocab: [
            { en: "eating", de: "isst gerade", ar: "يأكل الآن", icon: "🍽️" },
            { en: "drinking", de: "trinkt gerade", ar: "يشرب الآن", icon: "🥤" },
            { en: "sleeping", de: "schläft gerade", ar: "ينام الآن", icon: "😴" },
            { en: "running", de: "rennt gerade", ar: "يركض الآن", icon: "🏃" },
            { en: "playing", de: "spielt gerade", ar: "يلعب الآن", icon: "🎮" },
            { en: "reading", de: "liest gerade", ar: "يقرأ الآن", icon: "📖" },
            { en: "writing", de: "schreibt gerade", ar: "يكتب الآن", icon: "✍️" },
            { en: "watching TV", de: "sieht gerade fern", ar: "يشاهد التلفاز الآن", icon: "📺" },
            { en: "cooking", de: "kocht gerade", ar: "يطبخ الآن", icon: "🍳" },
            { en: "singing", de: "singt gerade", ar: "يغني الآن", icon: "🎤" },
            { en: "dancing", de: "tanzt gerade", ar: "يرقص الآن", icon: "💃" },
            { en: "swimming", de: "schwimmt gerade", ar: "يسبح الآن", icon: "🏊" },
            { en: "talking", de: "redet gerade", ar: "يتحدث الآن", icon: "💬" },
            { en: "laughing", de: "lacht gerade", ar: "يضحك الآن", icon: "😂" },
            { en: "crying", de: "weint gerade", ar: "يبكي الآن", icon: "😢" },
            { en: "waiting", de: "wartet gerade", ar: "ينتظر الآن", icon: "⏳" }
        ],
        sentenceParts: {
            col1: { title: "Person + be", items: ["I am", "He is", "We are"] },
            col2: { title: "-ing", items: ["playing", "watching"] },
            col3: { title: "What?", items: ["football", "tennis", "basketball", "chess"] }
        }
    },
    // UNIT 36
    {
        id: "unit36", neu: true,
        title: { en: "36: Last Weekend", de: "36: Letztes Wochenende", ar: "36: نهاية الأسبوع الماضية" },
        icon: "⏪",
        vocab: [
            { en: "yesterday", de: "gestern", ar: "أمس", icon: "⏪" },
            { en: "last weekend", de: "letztes Wochenende", ar: "نهاية الأسبوع الماضية", icon: "📆" },
            { en: "played football", de: "spielte Fußball", ar: "لعبت كرة القدم", icon: "⚽" },
            { en: "watched TV", de: "sah fern", ar: "شاهدت التلفاز", icon: "📺" },
            { en: "met friends", de: "traf Freunde", ar: "قابلت أصدقائي", icon: "🤝" },
            { en: "went to the park", de: "ging in den Park", ar: "ذهبت إلى الحديقة", icon: "🌳" },
            { en: "ate pizza", de: "aß Pizza", ar: "أكلت البيتزا", icon: "🍕" },
            { en: "slept long", de: "schlief lange", ar: "نمت طويلاً", icon: "😴" },
            { en: "listened to music", de: "hörte Musik", ar: "استمعت إلى الموسيقى", icon: "🎧" },
            { en: "played video games", de: "spielte Videospiele", ar: "لعبت ألعاب الفيديو", icon: "🎮" },
            { en: "visited my family", de: "besuchte meine Familie", ar: "زرت عائلتي", icon: "👨‍👩‍👧" },
            { en: "cooked dinner", de: "kochte Abendessen", ar: "طبخت العشاء", icon: "🍳" },
            { en: "rode my bike", de: "fuhr mit meinem Rad", ar: "ركبت دراجتي", icon: "🚲" },
            { en: "did my homework", de: "machte meine Hausaufgaben", ar: "حللت واجبي", icon: "📝" },
            { en: "helped my mum", de: "half meiner Mama", ar: "ساعدت أمي", icon: "🤗" },
            { en: "had a party", de: "feierte eine Party", ar: "أقمت حفلة", icon: "🥳" },
            { en: "bought new shoes", de: "kaufte neue Schuhe", ar: "اشتريت حذاءً جديداً", icon: "👟" }
        ],
        sentenceParts: {
            col1: { title: "When?", items: ["Yesterday", "Last weekend", "On Saturday"] },
            col2: { title: "Person", items: ["I", "we", "my friends"] },
            col3: { title: "Action (past)", items: ["played football", "watched TV", "went to the park", "ate pizza"] }
        }
    },
    // UNIT 37
    {
        id: "unit37", neu: true,
        title: { en: "37: Describing People", de: "37: Personen beschreiben", ar: "37: وصف الأشخاص" },
        icon: "🧑",
        vocab: [
            { en: "long hair", de: "lange Haare", ar: "شعر طويل", icon: "💇‍♀️" },
            { en: "short hair", de: "kurze Haare", ar: "شعر قصير", icon: "💇‍♂️" },
            { en: "curly hair", de: "lockige Haare", ar: "شعر مجعّد", icon: "👩‍🦱" },
            { en: "blond hair", de: "blonde Haare", ar: "شعر أشقر", icon: "👱" },
            { en: "dark hair", de: "dunkle Haare", ar: "شعر داكن", icon: "👨🏻‍🦱" },
            { en: "brown eyes", de: "braune Augen", ar: "عيون بنية", icon: "👀" },
            { en: "blue eyes", de: "blaue Augen", ar: "عيون زرقاء", icon: "👁️" },
            { en: "beard", de: "Bart", ar: "لحية", icon: "🧔" },
            { en: "glasses", de: "Brille", ar: "نظارة", icon: "👓" },
            { en: "slim", de: "schlank", ar: "نحيف", icon: "🧍" },
            { en: "pretty", de: "hübsch", ar: "جميلة", icon: "😍" },
            { en: "handsome", de: "gutaussehend", ar: "وسيم", icon: "🤵" },
            { en: "friendly", de: "freundlich", ar: "ودود", icon: "😊" },
            { en: "funny", de: "lustig", ar: "مضحك", icon: "😂" },
            { en: "shy", de: "schüchtern", ar: "خجول", icon: "🙈" },
            { en: "kind", de: "nett / lieb", ar: "لطيف", icon: "💛" }
        ],
        sentenceParts: {
            col1: { title: "Who?", items: ["My friend has", "My teacher has", "My sister has"] },
            col2: { title: "Adjective", items: ["long", "short", "curly"] },
            col3: { title: "Hair", items: ["hair", "brown hair", "black hair"] }
        }
    },
    // UNIT 38
    {
        id: "unit38", neu: true,
        title: { en: "38: Phone & Computer", de: "38: Handy & Computer", ar: "38: الهاتف والكمبيوتر" },
        icon: "📱",
        vocab: [
            { en: "phone", de: "Handy", ar: "هاتف", icon: "📱" },
            { en: "tablet", de: "Tablet", ar: "جهاز لوحي", icon: "📲" },
            { en: "laptop", de: "Laptop", ar: "حاسوب محمول", icon: "💻" },
            { en: "screen", de: "Bildschirm", ar: "شاشة", icon: "🖥️" },
            { en: "keyboard", de: "Tastatur", ar: "لوحة المفاتيح", icon: "⌨️" },
            { en: "computer mouse", de: "Computermaus", ar: "فأرة الحاسوب", icon: "🖱️" },
            { en: "headphones", de: "Kopfhörer", ar: "سماعات", icon: "🎧" },
            { en: "charger", de: "Ladegerät", ar: "شاحن", icon: "🔌" },
            { en: "battery", de: "Akku", ar: "بطارية", icon: "🔋" },
            { en: "internet", de: "Internet", ar: "الإنترنت", icon: "🌐" },
            { en: "password", de: "Passwort", ar: "كلمة السر", icon: "🔑" },
            { en: "app", de: "App", ar: "تطبيق", icon: "🧩" },
            { en: "message", de: "Nachricht", ar: "رسالة", icon: "💬" },
            { en: "video", de: "Video", ar: "فيديو", icon: "🎥" },
            { en: "call", de: "anrufen", ar: "يتصل", icon: "📞" },
            { en: "send", de: "schicken", ar: "يرسل", icon: "📤" },
            { en: "download", de: "herunterladen", ar: "يحمّل", icon: "⬇️" }
        ],
        sentenceParts: {
            col1: { title: "Person", items: ["I", "We", "My friends"] },
            col2: { title: "How often?", items: ["often", "never", "sometimes"] },
            col3: { title: "Action", items: ["play games", "watch videos", "send messages"] }
        }
    }
];
