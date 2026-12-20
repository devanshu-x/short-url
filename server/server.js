const express = require('express');
const app = express();
const urlRouter = require('./routes/urlRouter');
const { connectDB } = require('./dbConnection');
const URL = require('./model/urlModel');
connectDB('mongodb://127.0.0.1:27017/short-url').then( () => {
    console.log('Connected to MongoDB')
});

app.use(express.json());
app.get('/:shortUrl', async (req, res) => {
    const shortUrl = req.params.shortUrl;
    const entry = await URL.findOneAndUpdate(
        { shortUrl }, 
        {$push: 
            {totalClicksHistory: {timestamp: Date.now()}}});
    res.redirect(entry.originalUrl);
});
const PORT = 3000;
app.use("/url", urlRouter);
app.listen(PORT, () => console.log(`Server is running on http://localhost:${PORT}`));
