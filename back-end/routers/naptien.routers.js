const express = require("express");
const NapTienController = require("../controllers/naptien.controller");
const authController = require("../controllers/auth_controller");
const router = express.Router();

router.route("/").get(authController.protect, NapTienController.getList);

module.exports = router;

