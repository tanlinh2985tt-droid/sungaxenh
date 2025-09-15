const express = require("express");
const NapTienAdminController = require("../../controllers/admin/naptien.admin.controller");
const authController = require("../../controllers/auth_controller");
const router = express.Router();

router
  .route("/get-all")
  .get(authController.protect, authController.reStrictTo("admin"), NapTienAdminController.countAll);

router
  .route("/:id")
  .get(authController.protect, authController.reStrictTo("admin"), NapTienAdminController.getDetail)
  .put(authController.protect, authController.reStrictTo("admin"), NapTienAdminController.editDetail);

router
  .route("/")
  .get(authController.protect, authController.reStrictTo("admin"), NapTienAdminController.getList);

module.exports = router;

