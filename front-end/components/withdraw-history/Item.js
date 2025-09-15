import { convertJSXMoney } from "@/utils/convertMoney";
import { convertDateTime } from "@/utils/convertTime";
import { convertJSXTinhTrangWithdrawHistory } from "@/utils/convertTinhTrang";
import { Box, Typography } from "@mui/material";

const ItemLichSu = ({ item }) => {
  const convertThongTinNganHang =
    `${item?.nganHang?.tenNganHang} - ${item?.nganHang?.tenChuTaiKhoan} - ${item?.nganHang?.soTaiKhoan}` ?? "";
  return (
    <>
      <Box
        sx={{
          padding: "10px",
          borderBottom: "1px solid #000000ff",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "10px",
          color: "text.primary",
        }}
      >
        <Box sx={{ display: "flex", flexDirection: "column", gap: "5px" }}>
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
            }}
          >
            <Typography
              sx={{
                fontWeight: "bold",
                textTransform: "uppercase",
              }}
            >
              Quy đổi
            </Typography>
            {convertJSXTinhTrangWithdrawHistory(item.tinhTrang)}
          </Box>

          <Typography
            sx={{
              color: "#000000ff",
              fontSize: "1.3rem",
            }}
          >
            STK: {convertThongTinNganHang}
          </Typography>
          {item.noiDung && (
            <Typography
              sx={{
                color: "#000000ff",
                fontSize: "1.3rem",
              }}
            >
              Chi tiết: {item.noiDung}
            </Typography>
          )}
        </Box>
        <Box
          sx={{
            textAlign: "left",
            display: "flex",
            flexDirection: "column",
            gap: "5px",
            alignItems: "flex-end",
          }}
        >
          <Typography>-{convertJSXMoney(item.soTien)}</Typography>

          <Typography
            sx={{
              color: "#000000ff",
              fontSize: "1.3rem",
            }}
          >
            {convertDateTime(item.createdAt)}
          </Typography>
        </Box>
      </Box>
    </>
  );
};
export default ItemLichSu;
