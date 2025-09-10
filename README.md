# XML → JSON Parser (Full-Stack Project)
A simple **full-stack project** that converts XML data to JSON **without using any XML libraries**.  
The project includes a **custom parser**, a **REST API** (Node.js + Express), and a minimal **React frontend** to trigger the conversion and download the result.

---

## 🚀 Live Links
- **GitHub Repository:** [https://github.com/suyash2k04/XML_TO_JSON-Parser.git](https://github.com/suyash2k04/XML_TO_JSON-Parser.git)
- **Deployed Backend API:** [https://xml-to-json-parser.onrender.com](https://xml-to-json-parser.onrender.com)
- **Frontend (optional):** [https://YOUR-FRONTEND-URL.netlify.app](https://YOUR-FRONTEND-URL.netlify.app)

---

## 📂 Project Structure
backend/
index.js # Express server
parser.js # XML → JSON parser logic
parser.test.js # Jest test for parser
test.xml # Sample XML input
output.json # Expected JSON output

frontend/
src/App.jsx # React UI
src/App.css # Styling

---

## ⚡ Getting Started (Local Setup)
### 1️⃣ Clone the repo
```bash
git clone https://github.com/suyash2k04/XML_TO_JSON-Parser.git

2️⃣ Backend Setup
cd Backend
npm install
npm test       # runs Jest test on parser
npm start      # starts server on http://localhost:3000
API Endpoint:
POST http://localhost:3000/api/xmlToJson
Input: test.xml (local file inside backend folder)
Output: Returns JSON + writes output.json

3️⃣ Frontend Setup
cd frontend
npm install
npm run dev
Visit: http://localhost:5173
Click the Convert & Download button to fetch and download output.json.

🛠 API Documentation
POST /api/xmlToJson
Description: Converts test.xml to JSON.
Request Body: None (file is read from local project folder).
Response: JSON object (same structure as output.json).
Example response:
{
  "library": 
  {
    "_name": "Central Library",
    "_established": "1892",
    "books": { "book":[ ... ] },
    "staff": { "person":[ ... ] },
    "hours": { "weekday": "...", "weekend": "..." }
  }
}

✅ Features
XML declaration & comment handling
Attribute parsing with _ prefix (e.g., _id, _available)
Nested element parsing (preserves hierarchy)
Handles self-closing tags
Decodes standard XML entities (&amp;, &lt;, etc.)
Returns repeated tags as arrays
Unit tested with Jest
React UI for one-click conversion + download

