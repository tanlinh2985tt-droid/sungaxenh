const express = require("express");

const router = express.Router();

// HE THONG
router.use("/he-thong", require("./admin.routers/hethong.admin.routers"));

// GAME XOCDIA
// Xoc Dia 1P
router.use("/games/xocdia1p", require("./admin.routers/game.xocdia.1p.admin.routers"));



// GAME KENO
// Keno 1P
router.use("/games/keno1p", require("./admin.routers/game.keno.1p.admin.routers"));
// Keno 3P
router.use("/games/keno3p", require("./admin.routers/game.keno.3p.admin.routers"));
// Keno 5P
router.use("/games/keno5p", require("./admin.routers/game.keno.5p.admin.routers"));
// USERS
router.use("/users", require("./admin.routers/user.admin.routers"));

// Thong Bao
router.use("/thong-bao", require("./admin.routers/thongbao.admin.routers"));

// Ngan Hang
router.use("/ngan-hang", require("./admin.routers/nganhang.admin.routers"));

// Deposit (Nap tien)
router.use("/nap-tien", require("./admin.routers/naptien.admin.routers"));

// Withdraw (Rut tien)
router.use("/rut-tien", require("./admin.routers/ruttien.admin.routers"));

// Slide
router.use("/slide", require("./admin.routers/slide.admin.routers"));

module.exports = router;
