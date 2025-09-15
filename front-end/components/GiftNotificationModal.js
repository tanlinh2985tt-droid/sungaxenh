import { Box, Dialog, IconButton, Typography, Button, Divider, DialogContent } from "@mui/material";
import { useRouter } from "next/router";
import CloseIcon from "@mui/icons-material/Close";
import { convertJSXMoney } from "@/utils/convertMoney";
import CardGiftcardIcon from "@mui/icons-material/CardGiftcard";

const GiftNotificationModal = ({ open, onClose, data }) => {
  const router = useRouter();

  const { soTien = 0, tieuDe = "Xin chúc mừng!", noiDung } = data || {};

  const handleNavigate = () => {
    router.push("/balance-fluctuations");
    onClose(); // Close modal after navigation
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth PaperProps={{ sx: { borderRadius: 2 } }}>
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
          {tieuDe}
        </Typography>
        <IconButton onClick={onClose} sx={{ color: "#fff" }}>
          <CloseIcon />
        </IconButton>
      </Box>
      <DialogContent sx={{ p: 3, textAlign: "center" }}>
        <CardGiftcardIcon sx={{ fontSize: 80, color: "#d9534f", mb: 2 }} />
        <Typography sx={{ mb: 1, fontWeight: "bold", fontSize: "1.2rem" }}>
          Bạn vừa nhận được một phần quà trị giá:
        </Typography>
        <Typography variant="h4" sx={{ color: "#d9534f", fontWeight: "bold", mb: 2 }}>
          {convertJSXMoney(soTien)}
        </Typography>
        <Typography>{noiDung}</Typography>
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
          onClick={handleNavigate}
          sx={{
            backgroundColor: "#d9534f",
            "&:hover": {
              backgroundColor: "#c9302c",
            },
          }}
        >
          Xem chi tiết
        </Button>
      </Box>
    </Dialog>
  );
};

export default GiftNotificationModal;
