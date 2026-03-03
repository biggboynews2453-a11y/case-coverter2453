require("dotenv").config();
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../client")));

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const conversionSchema = new mongoose.Schema({
    original: String,
    converted: String,
    type: String,
    date: { type: Date, default: Date.now }
});

const Conversion = mongoose.model("Conversion", conversionSchema);

app.post("/api/save", async (req, res) => {
    const { original, converted, type } = req.body;
    await Conversion.create({ original, converted, type });
    res.json({ message: "Saved" });
});

app.get("*", (req, res) => {
    res.sendFile(path.join(__dirname, "../client/index.html"));
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));