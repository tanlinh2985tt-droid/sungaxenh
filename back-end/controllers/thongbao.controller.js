const ThongBao = require("../models/ThongBao");
const { NotFoundError, BadRequestError } = require("../utils/app_error");
const catchAsync = require("../utils/catch_async");
const { OkResponse } = require("../utils/successResponse");

class ThongBaoController {
  static getDanhSach = catchAsync(async (req, res, next) => {
    const page = req.query.page * 1 || 1;
    const results = req.query.results * 1 || 10;
    const skip = (page - 1) * results;
    let sortValue = ["-createdAt"];
    sortValue = sortValue.join(" ");

    const list = await ThongBao.find({}).skip(skip).limit(results).sort(sortValue).lean();
    return new OkResponse({
      data: list,
      metadata: {
        results: list.length,
        page,
        limitItems: results,
        sort: sortValue,
      },
    }).send(res);
  });

  static getChiTietThongBao = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const result = await ThongBao.findOne({ _id: id }).lean();
    if (!result) {
      throw new NotFoundError("Không tìm thấy thông báo");
    }
    return new OkResponse({
      data: result,
    }).send(res);
  });

  // Get latest unread gift notification for current user
  static getUnreadGiftNotification = catchAsync(async (req, res, next) => {
    const userId = req.user?.id;
    const notification = await ThongBao.findOne({
      nguoiDung: userId,
      isGift: true,
      isRead: false,
    })
      .sort({ createdAt: -1 })
      .lean();

    return new OkResponse({ data: notification }).send(res);
  });

  // Mark a gift notification as read for the current user
  static markGiftNotificationRead = catchAsync(async (req, res, next) => {
    const userId = req.user?.id;
    const { notificationId } = req.body;
    if (!notificationId) {
      throw new BadRequestError("Thiếu mã thông báo");
    }
    const updated = await ThongBao.findOneAndUpdate(
      { _id: notificationId, nguoiDung: userId },
      { isRead: true },
      { new: true }
    ).lean();

    if (!updated) {
      throw new NotFoundError("Không tìm thấy thông báo");
    }
    return new OkResponse({ data: updated }).send(res);
  });
}
module.exports = ThongBaoController;
