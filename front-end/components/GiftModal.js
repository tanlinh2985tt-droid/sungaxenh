import { Button, Dialog, DialogContent, Typography, Box, IconButton, Divider } from "@mui/material";

import { convertJSXMoney } from "@/utils/convertMoney";
import CloseIcon from "@mui/icons-material/Close";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";

const GiftModal = ({ open, onClose, data }) => {

  if (!data) return null;
  const { soTien = 0, tieuDe = "Bạn vừa nhận được một món quà!", noiDung, userId } = data || {};

  return (
    <Dialog open={open} onClose={onClose} PaperProps={{ sx: { borderRadius: 2, width: "510px", maxWidth: "510px" } }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: "#d9534f", // Red header
          color: "#fff",
          p: "1rem 1.5rem",
        }}
      >
        <Typography variant="h6" sx={{ fontWeight: 700 }}>
          {userId ? `${tieuDe} (ID: ${userId})` : tieuDe}
        </Typography>
        <IconButton onClick={onClose} sx={{ color: "#fff" }}>
          <CloseIcon />
        </IconButton>
      </Box>
      <DialogContent sx={{ p: 2, display: "flex", gap: 2, alignItems: "center" }}>
        <CardGiftcardIcon sx={{ fontSize: 60, color: "#d9534f" }} />
        <Box>
          <Typography sx={{ mb: 1 }}>
            Chúng tôi quan tâm đến người dùng và thỉnh thoảng dành tặng những món quà nhỏ. Bạn là người may mắn hôm nay!
          </Typography>
          <Typography sx={{ fontWeight: "bold" }}>{noiDung}</Typography>
          <Box
            sx={{
              backgroundColor: "#f2f2f2",
              p: 1,
              my: 1,
              display: "inline-block",
              borderRadius: 1,
            }}
          >
            <Typography variant="h5" sx={{ color: "#d9534f", fontWeight: "bold" }}>
              {convertJSXMoney(soTien)}
            </Typography>
          </Box>
        </Box>
      </DialogContent>
      <Divider />
      <Box sx={{ p: 2, display: "flex", justifyContent: "flex-end", gap: 1 }}>
        <Button
          variant="outlined"
          onClick={onClose}
          sx={{
            borderColor: "#ccc",
            color: "#333",
            "&:hover": {
              borderColor: "#888",
              backgroundColor: "#f2f2f2",
            },
          }}
        >
          Đóng
        </Button>
        <Button
          variant="contained"
          onClick={onClose}
          sx={{
            backgroundColor: "#d9534f",
            "&:hover": {
              backgroundColor: "#c9302c",
            },
          }}
        >
          Nhận ngay
        </Button>
      </Box>
    </Dialog>
  );
};

export default GiftModal;

