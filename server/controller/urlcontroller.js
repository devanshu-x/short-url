const { nanoid } = require('nanoid');
const URL = require('../model/urlModel');
async function generateUniqueShortUrl(req, res) {
    const body = req.body;
    if(!body.url) {
        return res.status(400).json({ error: 'Original URL is required' });
    }
    const shortUrl = nanoid(8);
    await URL.create({
        shortUrl: shortUrl,
         originalUrl: body.url,
        totalClicksHistory: [],
    })
    return res.status(201).json({id: shortUrl });
}
async function getAnalytics(req, res) {
    const shortUrl = req.params.shortUrl;
    const entry = await URL.findOne({ shortUrl });
    if (!entry) {
        return res.status(404).json({ error: 'URL not found' });
    }
    res.json({ totalClicks: entry.totalClicksHistory.length },
        {Analytics: entry.totalClicksHistory}
    );
}
module.exports = { generateUniqueShortUrl, getAnalytics };