const spamKeywords = [
    'free','winner','prize','urgent','click here','offer','buy now',
    'discount','money','cash','viagra','loan','credit card'
];

const hamKeywords = [
    'meeting','project','schedule','team','report','deadline','thanks'
];

const examples = [
    "CONGRATULATIONS! You are a WINNER! Claim your FREE prize now!",
    "Hi team, our meeting is scheduled for tomorrow at 10 AM.",
    "Buy Viagra at 80% DISCOUNT. Limited time offer!",
    "Project update: Please submit the report by Friday. Thanks."
];

function analyzeEmail() {
    const text = document.getElementById("emailText").value.trim();
    if (!text) {
        alert("Please enter email text");
        return;
    }

    document.getElementById("loading").style.display = "block";
    document.getElementById("result").style.display = "none";

    setTimeout(() => {
        const result = classifyEmail(text);
        displayResult(result);
        document.getElementById("loading").style.display = "none";
    }, 500);
}

function classifyEmail(text) {
    const lower = text.toLowerCase();
    let spamScore = 0;
    let hamScore = 0;

    spamKeywords.forEach(word => {
        if (lower.includes(word)) spamScore += 2;
    });

    hamKeywords.forEach(word => {
        if (lower.includes(word)) hamScore += 1.5;
    });

    const total = spamScore + hamScore;
    const spamProb = total ? (spamScore / total) * 100 : 50;

    return {
        isSpam: spamProb > 50,
        confidence: spamProb > 50 ? spamProb : 100 - spamProb
    };
}

function displayResult(data) {
    const result = document.getElementById("result");
    result.className = `result ${data.isSpam ? "spam" : "ham"}`;
    result.innerHTML = `
        <h3>${data.isSpam ? "⚠️ Spam Detected" : "✅ Legitimate Email"}</h3>
        <p>Confidence: ${data.confidence.toFixed(1)}%</p>
    `;
    result.style.display = "block";
}

function loadExample(i) {
    document.getElementById("emailText").value = examples[i];
    analyzeEmail();
}

function clearAll() {
    document.getElementById("emailText").value = "";
    document.getElementById("result").style.display = "none";
}
