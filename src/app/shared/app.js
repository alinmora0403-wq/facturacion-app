const express = require('express');
const axios = require('axios');
const app = express();

app.use(express.json());
app.use(require('cors')());

app.get('/api/tipo-cambio', async (req, res) => {
   const r = await axios.get("https://api.apis.net.pe/v1/tipo-cambio");
   res.json(r.data);
});

app.listen(3000, () => console.log("Backend ejecutándose en puerto 3000"));
