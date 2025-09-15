import { setDisplayBalance } from "@/redux/actions/balance";
import { convertJSXMoney } from "@/utils/convertMoney";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import { Box, Typography } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
const AccountBalance = () => {
  const dispatch = useDispatch();
  const { display: isDisplayBalance, balance } = useSelector((state) => state.balance);
  const handleDisplayBalance = (status) => {
    dispatch(setDisplayBalance(status));
  };

  return (
    <>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          gap: "10px",
          backgroundColor: "rgba(255, 255, 255, 0.1)",
          padding: "5px 15px",
          borderRadius: "20px",
        }}
      >
        <Typography component={"div"} sx={{ fontSize: "1.2rem" }}>
          Điểm: {isDisplayBalance ? convertJSXMoney(balance) : "******"}
        </Typography>
        {!isDisplayBalance && (
          <VisibilityIcon
            sx={{
              fontSize: "1.5rem",
              cursor: "pointer",
            }}
            onClick={() => handleDisplayBalance(!isDisplayBalance)}
          />
        )}
        {isDisplayBalance && (
          <VisibilityOffIcon
            sx={{
              fontSize: "1.5rem",
              cursor: "pointer",
            }}
            onClick={() => handleDisplayBalance(!isDisplayBalance)}
          />
        )}
      </Box>
    </>
  );
};
export default AccountBalance;
