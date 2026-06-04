const express = require('express');
const router = express.Router();
const { uploadToIPFS } = require('../controllers/fileController');

router.post('/upload', uploadToIPFS);

module.exports = router;
