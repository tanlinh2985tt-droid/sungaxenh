const mongoose = require("mongoose");

const slideSchema = new mongoose.Schema(
  {
    hinhAnh: { type: String, required: true },
  },
  {
    collection: "Slide",
    timestamps: true,
  }
);

const Slide = mongoose.models.Slide || mongoose.model("Slide", slideSchema);
module.exports = Slide;

