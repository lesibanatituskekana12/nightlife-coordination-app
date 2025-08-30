const express = require('express');
const router = express.Router();
const { getBars, addUserToBar, removeUserFromBar } = require('../controllers/barController');

router.get('/', getBars);
router.post('/add', addUserToBar);
router.post('/remove', removeUserFromBar);

module.exports = router;
