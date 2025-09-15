const BienDongSoDu = require("../../models/BienDongSoDu");
const NguoiDung = require("../../models/NguoiDung");
const { TYPE_BALANCE_FLUCTUATION } = require("../../configs/balance.fluctuation.config");
const { LOAI_DEPOSIT } = require("../../configs/deposit.config");
const catchAsync = require("../../utils/catch_async");
const { OkResponse } = require("../../utils/successResponse");

function mapTinhTrangFromLoai(loai) {
  if (loai === LOAI_DEPOSIT.NAP_TIEN) return "dangCho";
  if (loai === LOAI_DEPOSIT.NHAN_TIEN) return "hoanTat";
  if (loai === LOAI_DEPOSIT.TRU_TIEN) return "daHuy";
  return "dangCho";
}

class NapTienAdminController {
  static getList = catchAsync(async (req, res, next) => {
    const page = req.query.page * 1 || 1;
    const results = req.query.results * 1 || 10;
    const skip = (page - 1) * results;
    const sortValue = "-createdAt";
    const { userId } = req.query;

    const filter = { type: TYPE_BALANCE_FLUCTUATION.DEPOSIT };
    if (userId) filter.nguoiDung = userId;

    const list = await BienDongSoDu.find(filter)
      .skip(skip)
      .limit(results)
      .sort(sortValue)
      .populate("nguoiDung", "taiKhoan")
      .lean();

    const mapped = list.map((item) => {
      const diff = Math.abs((item?.tienSau ?? 0) - (item?.tienTruoc ?? 0));
      const loai = item?.metadata?.loaiDeposit;
      return {
        _id: item._id,
        nguoiDung: item.nguoiDung ? { taiKhoan: item.nguoiDung.taiKhoan } : undefined,
        soTien: item?.metadata?.soTien || diff || 0,
        nganHang: item?.metadata?.nganHang
          ? {
              shortName: item?.metadata?.nganHang?.shortName,
              tenChuTaiKhoan: item?.metadata?.nganHang?.tenChuTaiKhoan,
              soTaiKhoan: item?.metadata?.nganHang?.soTaiKhoan,
            }
          : undefined,
        noiDung: item?.noiDung,
        tinhTrang: mapTinhTrangFromLoai(loai),
        createdAt: item?.createdAt,
      };
    });

    return new OkResponse({
      data: mapped,
      metadata: { results: mapped.length, page, limitItems: results, sort: sortValue },
    }).send(res);
  });

  static countAll = catchAsync(async (req, res, next) => {
    const { userId } = req.query;
    const filter = { type: TYPE_BALANCE_FLUCTUATION.DEPOSIT };
    if (userId) filter.nguoiDung = userId;
    const count = await BienDongSoDu.countDocuments(filter);
    return new OkResponse({ data: count }).send(res);
  });

  static getDetail = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const item = await BienDongSoDu.findById(id).populate("nguoiDung", "taiKhoan").lean();
    if (!item) return new OkResponse({ data: null }).send(res);
    const diff = Math.abs((item?.tienSau ?? 0) - (item?.tienTruoc ?? 0));
    const loai = item?.metadata?.loaiDeposit;
    const mapped = {
      _id: item._id,
      nguoiDung: item.nguoiDung ? { taiKhoan: item.nguoiDung.taiKhoan } : undefined,
      soTien: item?.metadata?.soTien || diff || 0,
      nganHang: item?.metadata?.nganHang
        ? {
            shortName: item?.metadata?.nganHang?.shortName,
            tenChuTaiKhoan: item?.metadata?.nganHang?.tenChuTaiKhoan,
            soTaiKhoan: item?.metadata?.nganHang?.soTaiKhoan,
          }
        : undefined,
      noiDung: item?.noiDung,
      tinhTrang: mapTinhTrangFromLoai(loai),
      createdAt: item?.createdAt,
    };
    return new OkResponse({ data: mapped }).send(res);
  });

  static editDetail = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const { noiDung, tinhTrang } = req.body;
    const record = await BienDongSoDu.findById(id);
    if (!record) return new OkResponse({ data: null }).send(res);

    const soTien = record?.metadata?.soTien || Math.abs((record?.tienSau ?? 0) - (record?.tienTruoc ?? 0)) || 0;
    const oldLoai = record?.metadata?.loaiDeposit || LOAI_DEPOSIT.NAP_TIEN;
    let newLoai = oldLoai;
    if (tinhTrang === "dangCho") newLoai = LOAI_DEPOSIT.NAP_TIEN;
    else if (tinhTrang === "hoanTat") newLoai = LOAI_DEPOSIT.NHAN_TIEN;
    else if (tinhTrang === "daHuy") newLoai = LOAI_DEPOSIT.TRU_TIEN;

    // Adjust user money if needed
    if (String(record.nguoiDung)) {
      const user = await NguoiDung.findById(record.nguoiDung).lean();
      if (user) {
        let delta = 0;
        // from waiting to success -> credit
        if (oldLoai === LOAI_DEPOSIT.NAP_TIEN && newLoai === LOAI_DEPOSIT.NHAN_TIEN) delta = soTien;
        // success to waiting/cancel -> revert
        if (oldLoai === LOAI_DEPOSIT.NHAN_TIEN && newLoai !== LOAI_DEPOSIT.NHAN_TIEN) delta = -soTien;
        // cancel to success -> credit
        if (oldLoai === LOAI_DEPOSIT.TRU_TIEN && newLoai === LOAI_DEPOSIT.NHAN_TIEN) delta = soTien;
        if (delta !== 0) {
          await NguoiDung.findByIdAndUpdate(record.nguoiDung, { $inc: { money: delta } });
        }
      }
    }

    record.noiDung = noiDung ?? record.noiDung;
    record.metadata = {
      ...(record.metadata || {}),
      loaiDeposit: newLoai,
      soTien, // ensure exists
    };
    record.tienSau = newLoai === LOAI_DEPOSIT.NHAN_TIEN ? (record.tienTruoc ?? 0) + soTien : record.tienTruoc ?? 0;
    await record.save();

    return new OkResponse({ message: "Cập nhật thành công" }).send(res);
  });
}

module.exports = NapTienAdminController;

