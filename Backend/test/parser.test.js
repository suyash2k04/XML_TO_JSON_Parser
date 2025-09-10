// Jest test to verify parser converts test.xml into expected output.json

const fs = require("fs");
const path = require("path");
const parser = require("../Parser");

test("XML should convert to expected JSON", () => {
    const xmlPath = path.join(__dirname, "../test.xml");
    const jsonPath = path.join(__dirname, "../output.json");

    const xml = fs.readFileSync(xmlPath, "utf-8");
    const expected = JSON.parse(fs.readFileSync(jsonPath, "utf-8"));

    const result = parser(xml);

    expect(result).toEqual(expected);
});
