const Slide = require("../models/Slide");
const catchAsync = require("../utils/catch_async");

class SlideController {
  // Public
  getList = catchAsync(async (req, res, next) => {
    const results = await Slide.find();
    res.status(200).json({
      status: "success",
      results,
    });
  });
}

module.exports = new SlideController();

