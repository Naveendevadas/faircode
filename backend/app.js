const express = require('express');
const dotenv = require('dotenv');
const path = require('path');
const cors = require('cors');
const mongoConnect = require('./db/conect');
const scoresRoute = require('./routes/scoresRoutes');

dotenv.config();

const app = express();


app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "../game")));


app.use("/scores", scoresRoute);

const PORT = process.env.PORT || 5000;

mongoConnect().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
}).catch((err) => {
    console.error("Failed to start server:", err);
});
