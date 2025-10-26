const express = require('express');
const router = express.Router();

// Sample route
router.get('/', (req, res) => {
  res.send('WELOCOME TO THE KAFKA LOCATION SHAIRING SITE.');
});

module.exports = router;
