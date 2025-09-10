// Express server exposing POST /api/xmlToJson to parse test.xml into JSON

const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
const parser = require("./Parser");

const app = express();
const PORT = process.env.PORT || 3000;


app.use(cors());

app.post("/api/xmlToJson", (req, res) => {
  try {
    const xmlData = fs.readFileSync(path.join(__dirname, "test.xml"), "utf-8");
    const jsonData = parser(xmlData);

    fs.writeFileSync(path.join(__dirname, "output.json"), JSON.stringify(jsonData, null, 4));

    res.json(jsonData);
  } catch (err) {
    console.error(err);
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
