const mongoose = require("mongoose");

const thongBaoSchema = new mongoose.Schema(
  {
    // Optional: notification image
    hinhAnh: {
      type: String,
      trim: true,
      default: "https://i.imgur.com/ZYoU3IH.png",
    },
    // Optional: notification title
    tieuDe: {
      type: String,
      trim: true,
    },
    // Notification content/body
    noiDung: {
      type: String,
      trim: true,
    },
    // The owner of this notification (null means global notification)
    nguoiDung: {
      type: mongoose.Schema.ObjectId,
      ref: "NguoiDung",
      default: null,
    },
    // Mark notification specially as a "gift" popup
    isGift: {
      type: Boolean,
      default: false,
    },
    // Whether the user has seen/closed this notification
    isRead: {
      type: Boolean,
      default: false,
    },
    // Gift amount (for gift notifications)
    soTien: {
      type: Number,
      default: 0,
    },
  },
  {
    collection: "ThongBao",
    timestamps: true,
  }
);

const ThongBao = mongoose.models.ThongBao || mongoose.model("ThongBao", thongBaoSchema);
module.exports = ThongBao;
