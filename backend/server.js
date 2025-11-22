const express = require("express");
const axios = require("axios");
require("dotenv").config();

const app = express();
app.use(express.json());

// PROXY RENIEC
app.get("/api/dni/:dni", async (req, res) => {
  try {
    const url = `https://dniruc.apisperu.com/api/v1/dni/${req.params.dni}?token=${process.env.RENIEC_TOKEN}`;
    const r = await axios.get(url);
    res.json(r.data);
  } catch (e) {
    res.status(500).json({ error: "RENIEC error" });
  }
});

// PROXY SUNAT
app.get("/api/ruc/:ruc", async (req, res) => {
  try {
    const url = `https://dniruc.apisperu.com/api/v1/ruc/${req.params.ruc}?token=${process.env.SUNAT_TOKEN}`;
    const r = await axios.get(url);
    res.json(r.data);
  } catch (e) {
    res.status(500).json({ error: "SUNAT error" });
  }
});

// Tipo de cambio (SUNAT)
app.get("/api/tipo-cambio", async (req, res) => {
  try {
    const r = await axios.get("https://api.apis.net.pe/v1/tipo-cambio-sunat");
    res.json(r.data);
  } catch (e) {
    res.status(500).json({ error: "Error Tipo Cambio" });
  }
});

app.listen(3000, () => console.log("Backend en puerto 3000"));
