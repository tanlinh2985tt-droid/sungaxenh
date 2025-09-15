import React from "react";
import { Box } from "@mui/material";
import AnnouncementMarquee from "./AnnouncementMarquee";
import FakeOnlineUsers from "./FakeOnlineUsers";

const NotificationBar = () => {
  return (
    <div
      className="notification-bar"
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "20px",
        width: "100%",
        padding: "10px 0",
      }}
    >
      <Box sx={{ flex: "1 1 auto" }}>
        <AnnouncementMarquee />
      </Box>
      <Box sx={{ flex: "0 0 auto" }}>
        <FakeOnlineUsers />
      </Box>
    </div>
  );
};

export default NotificationBar;

