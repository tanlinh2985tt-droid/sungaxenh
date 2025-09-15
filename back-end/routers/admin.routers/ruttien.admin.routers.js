const express = require("express");
const RutTienAdminController = require("../../controllers/admin/ruttien.admin.controller");
const authController = require("../../controllers/auth_controller");
const router = express.Router();

router
  .route("/get-all")
  .get(authController.protect, authController.reStrictTo("admin"), RutTienAdminController.countAll);

router
  .route("/:id")
  .get(authController.protect, authController.reStrictTo("admin"), RutTienAdminController.getDetail)
  .put(authController.protect, authController.reStrictTo("admin"), RutTienAdminController.editDetail);

router
  .route("/")
  .get(authController.protect, authController.reStrictTo("admin"), RutTienAdminController.getList);

module.exports = router;

