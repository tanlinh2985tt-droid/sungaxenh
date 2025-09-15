const Slide = require("../../models/Slide");
const catchAsync = require("../../utils/catch_async");
const { OkResponse, CreatedResponse } = require("../../utils/successResponse");

class SlideAdminController {
  static getList = catchAsync(async (req, res, next) => {
    const list = await Slide.find({}).sort("-createdAt").lean();
    return new OkResponse({ data: list, metadata: { results: list.length } }).send(res);
  });

  static countAll = catchAsync(async (req, res, next) => {
    const count = await Slide.countDocuments({});
    return new OkResponse({ data: count }).send(res);
  });

  static getDetail = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const item = await Slide.findById(id).lean();
    return new OkResponse({ data: item ?? null }).send(res);
  });

  static create = catchAsync(async (req, res, next) => {
    const { hinhAnh } = req.body;
    const item = await Slide.create({ hinhAnh });
    return new CreatedResponse({ message: "Tạo thành công", data: item }).send(res);
  });

  static edit = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    const { hinhAnh } = req.body;
    await Slide.findByIdAndUpdate(id, { hinhAnh });
    return new OkResponse({ message: "Cập nhật thành công" }).send(res);
  });

  static delete = catchAsync(async (req, res, next) => {
    const { id } = req.params;
    await Slide.findByIdAndDelete(id);
    return new OkResponse({ message: "Xóa thành công" }).send(res);
  });
}

module.exports = SlideAdminController;

