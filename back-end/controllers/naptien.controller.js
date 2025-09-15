const BienDongSoDu = require("../models/BienDongSoDu");
const { TYPE_BALANCE_FLUCTUATION } = require("../configs/balance.fluctuation.config");
const { LOAI_DEPOSIT } = require("../configs/deposit.config");
const catchAsync = require("../utils/catch_async");
const { OkResponse } = require("../utils/successResponse");

class NapTienController {
  static getList = catchAsync(async (req, res, _next) => {
    const page = req.query.page * 1 || 1;
    const results = req.query.results * 1 || 10;
    const skip = (page - 1) * results;
    const sortValue = "-createdAt";
    const { _id: userId } = req.user;

    const list = await BienDongSoDu.find({
      nguoiDung: userId,
      type: TYPE_BALANCE_FLUCTUATION.DEPOSIT,
    })
      .skip(skip)
      .limit(results)
      .sort(sortValue)
      .lean();

    const mapped = list.map((item) => {
      const diff = Math.abs((item?.tienSau ?? 0) - (item?.tienTruoc ?? 0));
      let tinhTrang = "hoanTat"; // default
      const loai = item?.metadata?.loaiDeposit;
      if (loai === LOAI_DEPOSIT.NAP_TIEN) tinhTrang = "dangCho";
      else if (loai === LOAI_DEPOSIT.NHAN_TIEN) tinhTrang = "hoanTat";
      else if (loai === LOAI_DEPOSIT.TRU_TIEN) tinhTrang = "daHuy";

      return {
        _id: item._id,
        soTien: item?.metadata?.soTien || diff || 0,
        nganHang: item?.metadata?.nganHang
          ? {
              shortName: item?.metadata?.nganHang?.shortName,
              tenChuTaiKhoan: item?.metadata?.nganHang?.tenChuTaiKhoan,
              soTaiKhoan: item?.metadata?.nganHang?.soTaiKhoan,
            }
          : {},
        noiDung: item?.noiDung,
        tinhTrang,
        createdAt: item?.createdAt,
      };
    });

    return new OkResponse({
      data: mapped,
      metadata: {
        results: mapped.length,
        page,
        limitItems: results,
        sort: sortValue,
      },
    }).send(res);
  });
}

module.exports = NapTienController;

