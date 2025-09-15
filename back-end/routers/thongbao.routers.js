const express = require("express");
const ThongBaoController = require("../controllers/thongbao.controller");
const authController = require("../controllers/auth_controller");
const router = express.Router();

// Gift notification APIs
router.get("/gift/unread", authController.protect, ThongBaoController.getUnreadGiftNotification);
router.post("/gift/read", authController.protect, ThongBaoController.markGiftNotificationRead);

router.get("/:id", ThongBaoController.getChiTietThongBao);
router.get("/", ThongBaoController.getDanhSach);

module.exports = router;
