# 🛡️ Email Spam Detector

An interactive web-based Email Spam Detector that classifies emails as **Spam** or **Legitimate** using a simple keyword-based approach inspired by Naive Bayes classification.



## 📌 Features

- 🔍 Analyze email content instantly
- ⚡ Fast classification using keyword scoring
- 📊 Displays spam probability & confidence
- 🎯 Predefined example emails for testing
- 🧑‍💻 Clean and responsive UI

---

## 🧠 How It Works

The system uses a simple scoring algorithm:

- Spam-related keywords increase **spam score**
- Normal (ham) keywords increase **ham score**
- Final probability is calculated and classified

Example:
- "FREE", "WINNER", "OFFER" → Spam  
- "MEETING", "PROJECT", "REPORT" → Legit  

👉 Implemented in: :contentReference[oaicite:0]{index=0}

---

## 🛠️ Tech Stack

- HTML5 → Structure :contentReference[oaicite:1]{index=1}  
- CSS3 → Styling :contentReference[oaicite:2]{index=2}  
- JavaScript → Logic & Classification :contentReference[oaicite:3]{index=3}  

---

## 📂 Project Structure
email-spam-detector/
│── index.html
│── style.css
│── script.js


---

## ▶️ How to Run
 Download or clone this repository:
```bash
git clone https://github.com/your-username/email-spam-detector.git
Open the folder
Run:
👉 Double click index.html
📊 Example Inputs
"Congratulations! You are a winner! Claim your prize now!"
"Team meeting scheduled for tomorrow"
⚠️ Limitations
Uses basic keyword matching (not real ML model)
Accuracy depends on predefined keywords
Not suitable for production use
🔮 Future Improvements
Integrate real ML model (Naive Bayes / NLP)
Add dataset training
Backend integration (Python/Flask)
Email API integration

👨‍💻 Author
sagar sharma