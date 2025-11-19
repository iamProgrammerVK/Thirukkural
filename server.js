const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = 5000;

// Load JSON
const dataPath = path.join(__dirname, "thirukkural.json");
const raw = fs.readFileSync(dataPath);
const data = JSON.parse(raw);

// Extract
const thirukural_details = data.thirukkural_metadata;
const kurals = data.kurals;
const myDetails = data.my_details;

// Grouped lists
const adigarams = [...new Map(
    kurals.map(k => [k.adhigaram_number, {
        adhigaram_number: k.adhigaram_number,
        adhigaram_name_tamil: k.adhigaram_name_tamil,
        adhigaram_name_eng: k.adhigaram_name_eng,
        adhigaram_name_transliteration: k.adhigaram_name_transliteration
    }])
).values()];

const iyals = [...new Map(
    kurals.map(k => [k.iyal_number, {
        iyal_number: k.iyal_number,
        iyal_name_tamil: k.iyal_name_tamil,
        iyal_name_eng: k.iyal_name_eng,
        iyal_name_transliteration: k.iyal_name_transliteration
    }])
).values()];

const pauls = [...new Map(
    kurals.map(k => [k.paul_number, {
        paul_number: k.paul_number,
        paul_name_tamil: k.paul_name_tamil,
        paul_name_eng: k.paul_name_eng,
        paul_name_transliteration: k.paul_name_transliteration
    }])
).values()];

// -----------------------------------------------------
// API ENDPOINTS
// -----------------------------------------------------

// 1. All kurals
app.get("/kurals", (req, res) => {
    res.json(kurals);
});

// 2. Kural by number
app.get("/kurals/:kuralNumber", (req, res) => {
    const kural = kurals.find(k => k.kural_number == req.params.kuralNumber);
    if (!kural) return res.status(404).json({ message: "Kural not found" });
    res.json(kural);
});

// 3. All Adigarams
app.get("/adigarams", (req, res) => {
    res.json(adigarams);
});

// 4. Adigaram by number
app.get("/adigarams/:adhigaramNumber", (req, res) => {
    const filtered = kurals.filter(k => k.adhigaram_number == req.params.adhigaramNumber);
    if (filtered.length === 0)
        return res.status(404).json({ message: "Adigaram not found" });
    res.json(filtered);
});

// 5. All Iyals
app.get("/iyals", (req, res) => {
    res.json(iyals);
});

// 6. Iyal by number
app.get("/iyals/:iyalNumber", (req, res) => {
    const filtered = kurals.filter(k => k.iyal_number == req.params.iyalNumber);
    if (filtered.length === 0)
        return res.status(404).json({ message: "Iyal not found" });
    res.json(filtered);
});

// 7. All Pauls
app.get("/pauls", (req, res) => {
    res.json(pauls);
});

// 8. Paul by number
app.get("/pauls/:paulNumber", (req, res) => {
    const filtered = kurals.filter(k => k.paul_number == req.params.paulNumber);
    if (filtered.length === 0)
        return res.status(404).json({ message: "Paul not found" });
    res.json(filtered);
});

// -----------------------------------------------------
// 9. My Details API
// -----------------------------------------------------
app.get("/mydetails", (req, res) => {
    res.json(myDetails);
});

app.get("/", (req, res) => {
    res.json(thirukural_details);
});

// -----------------------------------------------------

app.listen(PORT, () => {
    console.log(`Thirukkural API Server running at http://localhost:${PORT}`);
});