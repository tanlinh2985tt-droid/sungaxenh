const express = require("express");
const { getList, createRutTien } = require("../controllers/ruttien.controller");
const authController = require("../controllers/auth_controller");
const router = express.Router();

router.route("/")
  .get(authController.protect, getList)
  .post(authController.protect, createRutTien);

module.exports = router;

