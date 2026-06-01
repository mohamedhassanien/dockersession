const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`Hello from GitHub Actions CI/CD! Build: ${process.env.GIT_SHA || 'local'}`);
});

app.listen(PORT, () => console.log(`Listening on ${PORT}`));