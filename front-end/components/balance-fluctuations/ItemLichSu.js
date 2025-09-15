import { convertDateTime } from "@/utils/convertTime";
import { Box, Typography } from "@mui/material";
import { NumericFormat } from "react-number-format";

const ItemLichSu = ({ item }) => {
  return (
    <>
      <Box
        sx={{
          padding: "10px",
          borderBottom: "1px solid #e5e5e5",
          display: "flex",
          flexDirection: "column",
          color: "text.primary",
          gap: "10px",
        }}
      >
        <Typography
          sx={{
            fontSize: "1.3rem",
          }}
        >
          Số điểm trước:{" "}
          <NumericFormat value={item.tienTruoc / 1000} displayType="text" allowLeadingZeros thousandSeparator="," /> điểm
        </Typography>
        <Typography
          sx={{
            fontSize: "1.3rem",
          }}
        >
          Số điểm sau: <NumericFormat value={item.tienSau / 1000} displayType="text" allowLeadingZeros thousandSeparator="," /> điểm
        </Typography>
        <Typography
          sx={{
            fontSize: "1.3rem",
          }}
        >
          Thay đổi: {item.tienSau - item.tienTruoc > 0 ? "+" : ""}
          <NumericFormat
            value={(item.tienSau - item.tienTruoc) / 1000}
            displayType="text"
            allowLeadingZeros
            thousandSeparator=","
          /> điểm
        </Typography>
        <Typography
          sx={{
            fontSize: "1.3rem",
          }}
        >
          Nội dung: {item.noiDung}
        </Typography>

        <Typography
          sx={{
            fontSize: "1.3rem",
          }}
        >
          Thời gian: {convertDateTime(item.createdAt)}
        </Typography>
      </Box>
    </>
  );
};
export default ItemLichSu;
