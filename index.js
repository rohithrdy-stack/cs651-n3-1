const express = require('express');
const app = express();
const PORT = process.env.PORT || 8080;

app.get('/', (req, res) => {
    res.send('Hello from CS651 N3.1 on Cloud Run! 🎓');
});

app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
});
