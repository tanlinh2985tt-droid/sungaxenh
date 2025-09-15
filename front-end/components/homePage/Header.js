import { Box, Button, Typography } from "@mui/material";
import { useSession } from "next-auth/react";
import Link from "next/link";
import AccountBalance from "../user/AccountBalance";

const Header = () => {
  const { data: session, status } = useSession();

  return (
    <>
      <div className="header">
        <div
          className="header-top"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          {/* Left part - Account Balance */}
          <Box sx={{ flex: 1, display: "flex", justifyContent: "flex-start" }}>
            {status === "authenticated" && <AccountBalance />}
          </Box>

          {/* Center part - Logo */}
          <Box sx={{ flex: 1, display: "flex", justifyContent: "center" }}>
            <Link href="/">
              <img
                src="/assets/images/logo.png"
                alt="Logo"
                style={{ height: "50px", cursor: "pointer" }}
              />
            </Link>
          </Box>

          {/* Right part - User ID */}
          <Box
            sx={{
              flex: 1,
              display: "flex",
              justifyContent: "flex-end",
              alignItems: "center",
            }}
          >
            {status === "authenticated" && (
              <Box
                sx={{
                  backgroundColor: "rgba(255, 255, 255, 0.1)",
                  padding: "5px 15px",
                  borderRadius: "20px",
                }}
              >
                <Typography sx={{ color: "#ffffffff", fontSize: "1.2rem" }}>
                  ID: {session.user.taiKhoan}
                </Typography>
              </Box>
            )}
          </Box>
        </div>
      </div>
    </>
  );
};
export default Header;
