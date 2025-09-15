const express = require("express");
const SlideAdminController = require("../../controllers/admin/slide.admin.controller");
const authController = require("../../controllers/auth_controller");
const router = express.Router();

router
  .route("/get-all")
  .get(authController.protect, authController.reStrictTo("admin"), SlideAdminController.countAll);

router
  .route("/:id")
  .get(authController.protect, authController.reStrictTo("admin"), SlideAdminController.getDetail)
  .put(authController.protect, authController.reStrictTo("admin"), SlideAdminController.edit)
  .delete(authController.protect, authController.reStrictTo("admin"), SlideAdminController.delete);

router
  .route("/")
  .get(authController.protect, authController.reStrictTo("admin"), SlideAdminController.getList)
  .post(authController.protect, authController.reStrictTo("admin"), SlideAdminController.create);

module.exports = router;

