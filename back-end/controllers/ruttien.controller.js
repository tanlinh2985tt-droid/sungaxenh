const BienDongSoDu = require("../models/BienDongSoDu");
const NguoiDung = require("../models/NguoiDung");
const LienKetNganHang = require("../models/LienKetNganHang");
const catchAsync = require("../utils/catch_async");
const { BadRequestError } = require("../utils/app_error");
const { OkResponse, CreatedResponse } = require("../utils/successResponse");
const { TYPE_BALANCE_FLUCTUATION } = require("../configs/balance.fluctuation.config");

class RutTienController {
  static createRutTien = catchAsync(async (req, res, _next) => {
    const { _id: userId } = req.user;
    const { soTien, nganHang } = req.body;

    if (!soTien || !nganHang) {
      throw new BadRequestError("Vui lòng nhập đầy đủ thông tin");
    }
    if (soTien < 10) {
      throw new BadRequestError("Số điểm quy đổi tối thiểu là 10 điểm");
    }

    const user = await NguoiDung.findById(userId).lean();
    if (!user) {
      throw new BadRequestError("Không tìm thấy người dùng");
    }

    // Chặn rút tiền khi tài khoản đang bị đóng băng
    if (user.isFrozen) {
      throw new BadRequestError("Tài khoản đang bị lỗi dữ liệu, không thể quy đổi. Vui lòng liên hệ bộ phận CSKH để được hỗ trợ.");
    }

    // Chỉ cho phép rút trong phạm vi số dư khả dụng (không bao gồm tiền đang đóng băng/tạm giữ)
    const soDuKhaDung = (user.money ?? 0) - (user.tienCuoc ?? 0);
    if (soDuKhaDung < soTien) {
      throw new BadRequestError("Số điểm khả dụng không đủ");
    }

    const bank = await LienKetNganHang.findById(nganHang).lean();
    if (!bank) {
      throw new BadRequestError("Ngân hàng không hợp lệ");
    }

    const tienTruoc = user.money;
    const tienSau = user.money - soTien;

    // Giảm tiền người dùng (không dùng save() để tránh pre-save hash password)
    await NguoiDung.findByIdAndUpdate(userId, { money: tienSau }, { new: true });

    // Tạo biến động số dư
    const bienDongSoDu = await BienDongSoDu.create({
      nguoiDung: userId,
      tienTruoc,
      tienSau,
      noiDung: `Quy đổi về tài khoản ${bank.tenNganHang} - ${bank.soTaiKhoan}`,
      type: TYPE_BALANCE_FLUCTUATION.WITHDRAW,
      metadata: {
        nganHang: bank._id,
        tenNganHang: bank.tenNganHang,
        soTaiKhoan: bank.soTaiKhoan,
        tenChuTaiKhoan: bank.tenChuTaiKhoan,
        soTien,
      },
    });

    return new CreatedResponse({
      message: "Yêu cầu quy đổi đã được tạo thành công",
      data: bienDongSoDu,
    }).send(res);
  });

  static getList = catchAsync(async (req, res, _next) => {
    const page = req.query.page * 1 || 1;
    const results = req.query.results * 1 || 10;
    const skip = (page - 1) * results;
    const sortValue = "-createdAt";
    const { _id: userId } = req.user;

    const list = await BienDongSoDu.find({ nguoiDung: userId, type: TYPE_BALANCE_FLUCTUATION.WITHDRAW })
      .skip(skip)
      .limit(results)
      .sort(sortValue)
      .lean();

    // Chuẩn hóa dữ liệu theo định dạng front-end đang dùng
    const mapped = list.map((item) => {
      const soTien = item?.metadata?.soTien ?? Math.abs((item?.tienSau ?? 0) - (item?.tienTruoc ?? 0));
      return {
        _id: item._id,
        soTien: soTien,
        nganHang: item?.metadata
          ? {
              _id: item?.metadata?.nganHang,
              tenNganHang: item?.metadata?.tenNganHang,
              soTaiKhoan: item?.metadata?.soTaiKhoan,
              tenChuTaiKhoan: item?.metadata?.tenChuTaiKhoan,
            }
          : {},
        noiDung: item?.noiDung,
        tinhTrang: "dangCho",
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

module.exports = RutTienController;
