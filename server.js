const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());

const PORT = 3000;

app.get('/', (req, res) => {
  res.send("Request Header Parser Microservice");
});

app.get('/api/whoami', (req, res) => {
  res.json({
    ipaddress: req.ip,
    language: req.headers["accept-language"],
    software: req.headers["user-agent"]
  });
});

app.listen(PORT, () => {
  console.log("Server running on port 3000");
});
