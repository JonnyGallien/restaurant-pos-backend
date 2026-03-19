const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');

router.post('/', menuController.addMenuItem);  // POST /menu
router.get('/', menuController.getMenuItems);  // GET /menu

module.exports = router;