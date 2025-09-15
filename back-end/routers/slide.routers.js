const express = require("express");
const SlideController = require("../controllers/slide.controller");
const router = express.Router();

router.route("/").get(SlideController.getList);

module.exports = router;

