const express = require('express');
const { generateUniqueShortUrl ,getAnalytics} = require('../controller/urlcontroller');
const router = express.Router();

router.post('/', generateUniqueShortUrl);
router.get('/analytics/:shortUrl', getAnalytics);
module.exports = router;