
/* ==========================================
   RAILVOICE AI - HACKATHON MVP 3.0
   Natural Voice Conversation
   Hindi + English + Hinglish
   Voice Confirmation + Error Handling
   Demo Train Search Only
========================================== */

// 1. HTML ELEMENTS

const micBtn = document.getElementById("micBtn");
const searchBtn = document.getElementById("searchBtn");

const fromInput = document.getElementById("from");
const toInput = document.getElementById("to");
const dateInput = document.getElementById("date");

const message = document.getElementById("message");
const results = document.getElementById("results");

const voicePanel = document.getElementById("voiceAssistant");
const voiceStatus = document.getElementById("voiceStatus");
const voiceSubtitle = document.getElementById("voiceSubtitle");

const voiceWave = document.getElementById("voiceWave");
const startVoiceBtn = document.getElementById("startVoiceBtn");

// 2. APPLICATION STATE

let currentLanguage = "hi-IN";
let conversationStep = "idle";
let isListening = false;
let recognition = null;
let autoListen = false;

let currentJourney = {
    from: "",
    to: "",
    date: ""
};

// 3. STATION DATABASE

const stations = [
    { name: "Patna Junction", code: "PNBE", aliases: ["patna", "patna junction", "पटना", "पटना जंक्शन"] },
    { name: "New Delhi", code: "NDLS", aliases: ["delhi", "new delhi", "नई दिल्ली", "दिल्ली"] },
    { name: "Howrah Junction", code: "HWH", aliases: ["howrah", "हावड़ा", "हावड़ा जंक्शन"] },
    { name: "Mumbai Central", code: "MMCT", aliases: ["mumbai central", "मुंबई सेंट्रल"] },
    { name: "Mumbai CSMT", code: "CSMT", aliases: ["mumbai csmt", "csmt"] },
    { name: "Kolkata", code: "KOAA", aliases: ["kolkata", "कोलकाता"] },
    { name: "Lucknow", code: "LKO", aliases: ["lucknow", "लखनऊ"] },
    { name: "Varanasi", code: "BSB", aliases: ["varanasi", "banaras", "वाराणसी", "बनारस"] },
    { name: "Gaya Junction", code: "GAYA", aliases: ["gaya", "गया"] },
    { name: "Bhagalpur", code: "BGP", aliases: ["bhagalpur", "भागलपुर"] },
    { name: "Ranchi", code: "RNC", aliases: ["ranchi", "रांची"] },
    { name: "Jaipur", code: "JP", aliases: ["jaipur", "जयपुर"] },
    { name: "Prayagraj", code: "PRYJ", aliases: ["prayagraj", "allahabad", "प्रयागराज", "इलाहाबाद"] },
    { name: "Kanpur Central", code: "CNB", aliases: ["kanpur", "कानपुर"] },
    { name: "Bengaluru City", code: "SBC", aliases: ["bengaluru", "bangalore", "बेंगलुरु", "बैंगलोर"] },
    { name: "Chennai Central", code: "MAS", aliases: ["chennai", "चेन्नई"] },
    { name: "Sealdah", code: "SDAH", aliases: ["sealdah", "सियालदह"] },
    { name: "Gorakhpur", code: "GKP", aliases: ["gorakhpur", "गोरखपुर"] },
    { name: "Jabalpur", code: "JBP", aliases: ["jabalpur", "जबलपुर"] },
    { name: "Nagpur", code: "NGP", aliases: ["nagpur", "नागपुर"] },
    { name: "Pune Junction", code: "PUNE", aliases: ["pune", "पुणे"] },
    { name: "Bhopal", code: "BPL", aliases: ["bhopal", "भोपाल"] },
    { name: "Indore", code: "INDB", aliases: ["indore", "इंदौर"] },
    { name: "Guwahati", code: "GHY", aliases: ["guwahati", "गुवाहाटी"] },
    { name: "Jodhpur", code: "JU", aliases: ["jodhpur", "जोधपुर"] },
    { name: "Udaipur City", code: "UDZ", aliases: ["udaipur", "उदयपुर"] },
    { name: "Coimbatore", code: "CBE", aliases: ["coimbatore", "कोयंबटूर"] },
    { name: "Visakhapatnam", code: "VSKP", aliases: ["visakhapatnam", "vizag", "विशाखापत्तनम"] },
    { name: "Vijayawada", code: "BZA", aliases: ["vijayawada", "विजयवाड़ा"] },
    { name: "Bhubaneswar", code: "BBS", aliases: ["bhubaneswar", "भुवनेश्वर"] },
    { name: "Muzaffarpur", code: "MFP", aliases: ["muzaffarpur", "मुजफ्फरपुर"] },
    { name: "Darbhanga", code: "DBG", aliases: ["darbhanga", "दरभंगा"] },
    { name: "Katihar Junction", code: "KIR", aliases: ["katihar", "कटिहार"] },
    { name: "Jamalpur", code: "JMP", aliases: ["jamalpur", "जमालपुर"] },
    { name: "Hajipur Junction", code: "HJP", aliases: ["hajipur", "हाजीपुर"] },
    { name: "Danapur", code: "DNR", aliases: ["danapur", "दानापुर"] },
    { name: "Amritsar", code: "ASR", aliases: ["amritsar", "अमृतसर"] },
    { name: "New Jalpaiguri", code: "NJP", aliases: ["new jalpaiguri", "njp", "न्यू जलपाईगुड़ी"] },
    { name: "Agra Cantt", code: "AGC", aliases: ["agra", "आगरा"] },
    { name: "Gwalior", code: "GWL", aliases: ["gwalior", "ग्वालियर"] },
    { name: "Dehradun", code: "DDN", aliases: ["dehradun", "देहरादून"] }
];

// 4. DEMO TRAIN DATABASE

const demoTrains = [
    {
        number: "12309",
        name: "Sample Rajdhani Express",
        from: "PNBE",
        to: "NDLS",
        departure: "19:10",
        arrival: "07:40",
        duration: "12h 30m",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    },
    {
        number: "12393",
        name: "Sample Sampoorna Kranti Express",
        from: "PNBE",
        to: "NDLS",
        departure: "17:10",
        arrival: "07:55",
        duration: "14h 45m",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    },
    {
        number: "12351",
        name: "Sample Express",
        from: "PNBE",
        to: "HWH",
        departure: "20:20",
        arrival: "06:50",
        duration: "10h 30m",
        days: ["Mon", "Wed", "Fri", "Sun"]
    },
    {
        number: "12303",
        name: "Sample Poorva Express",
        from: "PNBE",
        to: "HWH",
        departure: "08:00",
        arrival: "18:15",
        duration: "10h 15m",
        days: ["Tue", "Thu", "Sat"]
    },
    {
        number: "12355",
        name: "Sample Archana Express",
        from: "PNBE",
        to: "MMCT",
        departure: "20:10",
        arrival: "06:00",
        duration: "33h 50m",
        days: ["Mon", "Wed", "Sat"]
    },
    {
        number: "12367",
        name: "Sample Vikramshila Express",
        from: "BGP",
        to: "NDLS",
        departure: "11:15",
        arrival: "06:30",
        duration: "19h 15m",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    },
    {
        number: "12345",
        name: "Sample Demo Express",
        from: "PNBE",
        to: "LKO",
        departure: "21:00",
        arrival: "06:00",
        duration: "09h 00m",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    }
];

// 5. TEXT NORMALIZATION

function normalizeText(text) {
    return String(text)
        .toLowerCase()
        .replace(/[.,!?।]/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

// 6. STATION SEARCH

function findStation(input) {
    const search = normalizeText(input);

    return stations.find(station =>
        normalizeText(station.name) === search ||
        station.aliases.some(alias =>
            normalizeText(alias) === search
        )
    ) || null;
}

// 7. STATUS AND WAVEFORM

function updateStatus(status, subtitle = "") {
    if (voiceStatus) {
        voiceStatus.textContent = status;
    }

    if (voiceSubtitle && subtitle) {
        voiceSubtitle.textContent = subtitle;
    }

    if (voiceWave) {
        voiceWave.classList.toggle(
            "speaking",
            status === "AI Speaking..." ||
            status === "Listening..."
        );
    }
}

// 8. AI SPEECH ENGINE

function speakAI(text, callback = null) {
    if (message) {
        message.textContent = text;
    }

    if (voiceSubtitle) {
        voiceSubtitle.textContent = text;
    }

    if (!("speechSynthesis" in window)) {
        updateStatus("Voice unavailable", text);

        if (callback) callback();
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(text);

    speech.lang = currentLanguage;
    speech.rate = 0.95;
    speech.pitch = 1;

    speech.onstart = () => {
        updateStatus("AI Speaking...", text);
    };

    speech.onend = () => {
        updateStatus("AI Ready", text);

        if (callback) {
            callback();
        }
    };

    speech.onerror = () => {
        updateStatus("AI Ready", text);

        if (callback) {
            callback();
        }
    };

    window.speechSynthesis.speak(speech);
}

// 9. SPEECH RECOGNITION

const SpeechRecognition =
    window.SpeechRecognition ||
    window.webkitSpeechRecognition;

if (SpeechRecognition) {
    recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
        isListening = true;

        if (micBtn) {
            micBtn.textContent = "Listening...";
        }

        updateStatus("Listening...", "I am listening...");
    };

    recognition.onresult = (event) => {
        const transcript =
            event.results[0][0].transcript.trim();

        if (voiceSubtitle) {
            voiceSubtitle.textContent = "You said: " + transcript;
        }

        processVoiceInput(transcript);
    };

    recognition.onerror = (event) => {
        isListening = false;
        autoListen = false;

        if (micBtn) {
            micBtn.textContent = "🎤 Speak";
        }

        updateStatus("AI Ready");

        let errorText =
            "Voice samajhne mein problem hui. Please dobara try karein.";

        if (event.error === "not-allowed") {
            errorText = "Microphone permission allow karein.";
        } else if (event.error === "no-speech") {
            errorText = "Aapki awaaz nahi mili. Please dobara boliye.";
        } else if (event.error === "network") {
            errorText = "Internet connection check karein.";
        }

        speakAI(errorText);
    };

    recognition.onend = () => {
        isListening = false;

        if (micBtn) {
            micBtn.textContent = "🎤 Speak";
        }

        if (voiceStatus && voiceStatus.textContent === "Listening...") {
            updateStatus("AI Ready");
        }
    };

} else {
    if (micBtn) micBtn.disabled = true;

    updateStatus(
        "Voice recognition unsupported",
        "Please use Microsoft Edge."
    );
}

// 10. START LISTENING

function listenToUser() {
    if (!recognition) {
        speakAI("Voice recognition is not supported in this browser.");
        return;
    }

    if (isListening) return;

    try {
        recognition.lang = currentLanguage;
        recognition.start();
    } catch (error) {
        updateStatus("AI Ready");
        console.error("Recognition error:", error);
    }
}

// 11. AUTOMATIC LISTENING AFTER AI SPEAKS

function askAndListen(text) {
    autoListen = true;

    speakAI(text, () => {
        if (autoListen && conversationStep !== "idle") {
            listenToUser();
        }
    });
}

// 12. START CONVERSATION

function startAssistant() {
    window.speechSynthesis.cancel();

    autoListen = true;

    currentJourney = {
        from: "",
        to: "",
        date: ""
    };

    fromInput.value = "";
    toInput.value = "";
    dateInput.value = "";

    if (results) results.innerHTML = "";

    conversationStep = "from";

    askAndListen(
        "Namaste! RailVoice AI mein aapka swagat hai. Aap kahan se journey start karna chahte hain?"
    );
}

// 13. DATE VALIDATION

function getTodayString() {
    const today = new Date();

    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

function makeDate(year, month, day) {
    const y = Number(year);
    const m = Number(month);
    const d = Number(day);

    const date = new Date(y, m - 1, d);

    if (
        date.getFullYear() !== y ||
        date.getMonth() !== m - 1 ||
        date.getDate() !== d
    ) {
        return null;
    }

    const value = [
        y,
        String(m).padStart(2, "0"),
        String(d).padStart(2, "0")
    ].join("-");

    return value > getTodayString() ? value : null;
}

function parseDate(input) {
    const value = String(input).trim().toLowerCase();

    // HTML date: YYYY-MM-DD
    let match = value.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);

    if (match) {
        return makeDate(match[1], match[2], match[3]);
    }

    // DD/MM/YYYY or DD-MM-YYYY
    match = value.match(/^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/);

    if (match) {
        return makeDate(match[3], match[2], match[1]);
    }

    // Tomorrow / Kal
    if (/\b(tomorrow|kal)\b|कल/.test(value)) {
        const tomorrow = new Date();

        tomorrow.setDate(tomorrow.getDate() + 1);

        return makeDate(
            tomorrow.getFullYear(),
            tomorrow.getMonth() + 1,
            tomorrow.getDate()
        );
    }

    // Month names
    const months = {
        january: 1, jan: 1,
        february: 2, feb: 2,
        march: 3, mar: 3,
        april: 4, apr: 4,
        may: 5,
        june: 6, jun: 6,
        july: 7, jul: 7,
        august: 8, aug: 8,
        september: 9, sep: 9,
        october: 10, oct: 10,
        november: 11, nov: 11,
        december: 12, dec: 12
    };

    for (const [name, month] of Object.entries(months)) {
        if (value.includes(name)) {
            const dayMatch = value.match(/\b(\d{1,2})\b/);
            const yearMatch = value.match(/\b(20\d{2})\b/);

            if (!dayMatch) return null;

            const year = yearMatch
                ? Number(yearMatch[1])
                : new Date().getFullYear();

            return makeDate(year, month, dayMatch[1]);
        }
    }

    return null;
}

function formatDate(value) {
    if (!value) return "";

    const [year, month, day] = value.split("-");

    return `${day}/${month}/${year}`;
}

// 14. ASK FOR DESTINATION

function askForDestination() {
    conversationStep = "to";

    askAndListen(
        "Great! Ab aap kahan jana chahte hain? Please destination station batayein."
    );
}

// 15. ASK FOR DATE

function askForDate() {
    conversationStep = "date";

    askAndListen(
        "Aap kis date ko travel karna chahte hain? Jaise 30 November 2026 ya kal."
    );
}

// 16. SHOW CONFIRMATION

function showConfirmation() {
    conversationStep = "confirm";

    const confirmationBox = document.getElementById("journeyConfirmation");

    if (confirmationBox) {
        confirmationBox.remove();
    }

    const box = document.createElement("div");
    box.id = "journeyConfirmation";

    const heading = document.createElement("h3");
    heading.textContent = "Confirm Your Journey";

    const details = document.createElement("p");

    details.textContent =
        `From: ${currentJourney.from} (${findStation(currentJourney.from).code}) | ` +
        `To: ${currentJourney.to} (${findStation(currentJourney.to).code}) | ` +
        `Date: ${formatDate(currentJourney.date)}`;

    const yesButton = document.createElement("button");
    yesButton.textContent = "Yes, Confirm";

    const noButton = document.createElement("button");
    noButton.textContent = "No, Change";

    yesButton.addEventListener("click", confirmJourney);

    noButton.addEventListener("click", () => {
        autoListen = true;
        askAndListen("Theek hai. Chaliye starting station dobara batayein.");
        conversationStep = "from";
    });

    box.append(heading, details, yesButton, noButton);

    box.style.padding = "18px";
    box.style.margin = "18px 0";
    box.style.border = "1px solid #38bdf8";
    box.style.borderRadius = "12px";

    if (voicePanel) {
        voicePanel.appendChild(box);
    }

    askAndListen(
        `Aapki journey details hain. From ${currentJourney.from}, To ${currentJourney.to}, date ${formatDate(currentJourney.date)}. Kya ye details correct hain? Please say Yes or No.`
    );
}

// 17. PROCESS VOICE INPUT

function processVoiceInput(transcript) {
    const text = normalizeText(transcript);

    if (conversationStep === "from") {
        const station = findStation(text);

        if (!station) {
            askAndListen(
                "Starting station samajh nahi aaya. Please dobara boliye, jaise Patna."
            );
            return;
        }

        currentJourney.from = station.name;
        fromInput.value = station.name;

        askForDestination();
        return;
    }

    if (conversationStep === "to") {
        const station = findStation(text);

        if (!station) {
            askAndListen(
                "Destination station samajh nahi aaya. Please dobara boliye."
            );
            return;
        }

        if (station.code === findStation(currentJourney.from).code) {
            askAndListen(
                "Starting aur destination station same hain. Please doosra station batayein."
            );
            return;
        }

        currentJourney.to = station.name;
        toInput.value = station.name;

        askForDate();
        return;
    }

    if (conversationStep === "date") {
        const date = parseDate(text);

        if (!date) {
            askAndListen(
                "Date valid nahi hai ya samajh nahi aayi. Please future date dobara boliye."
            );
            return;
        }

        currentJourney.date = date;
        dateInput.value = date;

        showConfirmation();
        return;
    }

    if (conversationStep === "confirm") {
        const yesWords = [
            "yes", "yeah", "confirm", "correct",
            "haan", "han", "ha", "sahi", "bilkul",
            "हाँ", "हां", "सही", "बिल्कुल"
        ];

        const noWords = [
            "no", "nope", "nahi", "nahin",
            "galat", "नहीं", "गलत"
        ];

        if (yesWords.some(word => text.includes(word))) {
            confirmJourney();
            return;
        }

        if (noWords.some(word => text.includes(word))) {
            conversationStep = "from";
            askAndListen("Theek hai. Starting station dobara batayein.");
            return;
        }

        askAndListen("Please Yes ya No mein jawab dein.");
    }
}

// 18. CONFIRM JOURNEY AND SEARCH

function confirmJourney() {
    autoListen = false;
    conversationStep = "searching";

    const box = document.getElementById("journeyConfirmation");

    if (box) box.remove();

    const fromStation = findStation(currentJourney.from);
    const toStation = findStation(currentJourney.to);

    if (!fromStation || !toStation || !currentJourney.date) {
        speakAI("Journey details incomplete hain. Please dobara try karein.");
        conversationStep = "idle";
        return;
    }

    speakAI("Journey confirm ho gayi hai. Main ab sample train results search kar raha hoon.");

    const matchingTrains = searchDemoTrains(
        fromStation.code,
        toStation.code,
        currentJourney.date
    );

    displayTrainResults(matchingTrains);
}

// 19. DEMO TRAIN SEARCH

function searchDemoTrains(fromCode, toCode, date) {
    const selectedDate = new Date(date + "T00:00:00");

    const weekdays = [
        "Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"
    ];

    const selectedDay = weekdays[selectedDate.getDay()];

    return demoTrains.filter(train =>
        train.from === fromCode &&
        train.to === toCode &&
        train.days.includes(selectedDay)
    );
}

// 20. DISPLAY TRAIN RESULTS

function displayTrainResults(trains) {
    results.innerHTML = "";

    const heading = document.createElement("h2");
    heading.textContent = "Available Demo Trains";

    const label = document.createElement("p");
    label.textContent = "DEMO DATA - NOT LIVE RAILWAY INFORMATION";

    results.append(heading, label);

    if (trains.length === 0) {
        const empty = document.createElement("p");

        empty.textContent =
            "No matching sample trains found for this route and date.";

        results.appendChild(empty);

        conversationStep = "idle";

        speakAI(
            "Is route aur date ke liye hamare demo database mein koi sample train nahi mili."
        );
        return;
    }

    trains.forEach(train => {
        const card = document.createElement("div");

        card.className = "train-card";

        const title = document.createElement("h3");
        title.textContent = `${train.name} (${train.number})`;

        const route = document.createElement("p");
        route.textContent =
            `${currentJourney.from} → ${currentJourney.to}`;

        const timing = document.createElement("p");
        timing.textContent =
            `Departure: ${train.departure} | Arrival: ${train.arrival}`;

        const duration = document.createElement("p");
        duration.textContent = `Duration: ${train.duration}`;

        const days = document.createElement("p");
        days.textContent = `Running Days: ${train.days.join(", ")}`;

        card.append(title, route, timing, duration, days);

        results.appendChild(card);
    });

    conversationStep = "idle";

    const firstTrain = trains[0];

    speakAI(
        `Aapke route par ${trains.length} sample trains mili hain. Pehli train ${firstTrain.name} hai. Departure ${firstTrain.departure}. Arrival ${firstTrain.arrival}. Ye demo information hai.`
    );
}

// 21. MANUAL SEARCH

function manualSearch() {
    const fromStation = findStation(fromInput.value);
    const toStation = findStation(toInput.value);

    const date = parseDate(dateInput.value);

    if (!fromStation) {
        speakAI("Please valid starting station select karein.");
        fromInput.focus();
        return;
    }

    if (!toStation) {
        speakAI("Please valid destination station select karein.");
        toInput.focus();
        return;
    }

    if (fromStation.code === toStation.code) {
        speakAI("From aur To station alag hone chahiye.");
        return;
    }

    if (!date) {
        speakAI("Please valid future journey date select karein.");
        dateInput.focus();
        return;
    }

    currentJourney = {
        from: fromStation.name,
        to: toStation.name,
        date: date
    };

    showConfirmation();
}

// 22. LANGUAGE SWITCH BUTTON

let languageBtn = document.getElementById("languageBtn");

if (!languageBtn && voicePanel) {
    languageBtn = document.createElement("button");

    languageBtn.id = "languageBtn";
    languageBtn.textContent = "🌐 Language: Hindi";

    voicePanel.appendChild(languageBtn);
}

if (languageBtn) {
    languageBtn.addEventListener("click", () => {
        autoListen = false;

        if (currentLanguage === "hi-IN") {
            currentLanguage = "en-IN";
            languageBtn.textContent = "🌐 Language: English";

            speakAI("English language selected. You can speak in English now.");
        } else {
            currentLanguage = "hi-IN";
            languageBtn.textContent = "🌐 Language: Hindi";

            speakAI("Hindi language selected. Aap Hindi ya Hinglish mein bol sakte hain.");
        }
    });
}

// 23. BUTTON EVENTS

if (startVoiceBtn) {
    startVoiceBtn.addEventListener("click", startAssistant);
}

if (micBtn) {
    micBtn.addEventListener("click", () => {
        autoListen = false;
        listenToUser();
    });
}

if (searchBtn) {
    searchBtn.addEventListener("click", manualSearch);
}

// 24. INITIAL SETUP

if (dateInput) {
    dateInput.min = getTodayString();
}

conversationStep = "idle";

updateStatus(
    "AI Ready",
    "Namaste! Start Voice Assistant to begin."
);

if (message) {
    message.textContent =
        "Welcome to RailVoice AI! Start your journey with voice.";
}

console.log("RailVoice AI MVP 3.0 initialized.");
console.log("Stations:", stations.length);
console.log("Demo trains:", demoTrains.length);
