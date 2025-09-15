const BienDongSoDu = require("../../models/BienDongSoDu");
const NguoiDung = require("../../models/NguoiDung");
const { TYPE_BALANCE_FLUCTUATION } = require("../../configs/balance.fluctuation.config");
const catchAsync = require("../../utils/catch_async");
const { OkResponse } = require("../../utils/successResponse");

class RutTienAdminController {
  static getList = catchAsync(async (req, res, next) => {
    const page = req.query.page * 1 || 1;
    const results = req.query.results * 1 || 10;
    const skip = (page - 1) * results;
    const sortValue = "-createdAt";
    const { userId } = req.query;

    const filter = { type: TYPE_BALANCE_FLUCTUATION.WITHDRAW };
    if (userId) filter.nguoiDung = userId;

    const list = await BienDongSoDu.find(filter)
      .skip(skip)
      .limit(results)
      .sort(sortValue)
      .populate("nguoiDung", "taiKhoan")
      .lean();

    const mapped = list.map((item) => ({
      _id: item._id,
      nguoiDung: item.nguoiDung ? { taiKhoan: item.nguoiDung.taiKhoan } : undefined,
      soTien: Math.abs((item?.tienSau ?? 0) - (item?.tienTruoc ?? 0)) || item?.metadata?.soTien || 0,
      nganHang: item?.metadata
        ? {
            tenNganHang: item?.metadata?.tenNganHang,
            soTaiKhoan: item?.metadata?.soTaiKhoan,
          }
        : undefined,
      noiDung: item?.noiDung,
      tinhTrang: "dangCho",
      createdAt: item?.createdAt,
    }));

    return new OkResponse({ data: mapped, metadata: { results: mapped.length, page, limitItems: results, sort: sortValue } }).send(res);
  });

  static countAll = catchAsync(async (req, res, next) => {
    const { userId } = req.query;
    const filter = { type: TYPE_BALANCE_FLUCTUATION.WITHDRAW };
    if (userId) filter.nguoiDung = userId;
    const count = await BienDongSoDu.countDocuments(filter);
    return new OkResponse({ data: count }).send(res);
  });

  static getDetail = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const item = await BienDongSoDu.findById(id).populate("nguoiDung", "taiKhoan").lean();
    if (!item) return new OkResponse({ data: null }).send(res);
    const mapped = {
      _id: item._id,
      nguoiDung: item.nguoiDung ? { taiKhoan: item.nguoiDung.taiKhoan } : undefined,
      soTien: Math.abs((item?.tienSau ?? 0) - (item?.tienTruoc ?? 0)) || item?.metadata?.soTien || 0,
      nganHang: item?.metadata
        ? {
            tenNganHang: item?.metadata?.tenNganHang,
            soTaiKhoan: item?.metadata?.soTaiKhoan,
          }
        : undefined,
      noiDung: item?.noiDung,
      tinhTrang: "dangCho",
      createdAt: item?.createdAt,
    };
    return new OkResponse({ data: mapped }).send(res);
  });

  static editDetail = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const { noiDung, tinhTrang } = req.body;
    const record = await BienDongSoDu.findById(id);
    if (!record) return new OkResponse({ data: null }).send(res);

    const soTien = Math.abs((record?.tienSau ?? 0) - (record?.tienTruoc ?? 0)) || record?.metadata?.soTien || 0;

    // If admin marks as 'daHuy' then refund money
    if (tinhTrang === "daHuy" && String(record.nguoiDung)) {
      await NguoiDung.findByIdAndUpdate(record.nguoiDung, { $inc: { money: soTien } });
    }

    record.noiDung = noiDung ?? record.noiDung;
    await record.save();

    return new OkResponse({ message: "Cập nhật thành công" }).send(res);
  });
}

module.exports = RutTienAdminController;

