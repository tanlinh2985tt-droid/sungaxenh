import React from "react";
import { Box, Typography } from "@mui/material";
import CampaignIcon from "@mui/icons-material/Campaign"; // Speaker icon

const AnnouncementMarquee = () => {
  const announcementText =
    "Chào mừng đến với hệ thống của chúng tôi! Chúc bạn có những trải nghiệm tuyệt vời và may mắn. ";

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        backgroundColor: "#13273f",
        padding: "5px 10px",
        borderRadius: "5px",
        overflow: "hidden", // Hide the overflowing text
        width: "100%",
      }}
    >
      <CampaignIcon sx={{ color: "#ff0000ff" }} />
      <Box
        sx={{
          position: "relative",
          width: "100%",
          height: "24px", // Set a fixed height
          overflow: "hidden",
        }}
      >
        <Typography
          component="p"
          sx={{
            color: "#ffffffff",
            fontSize: "1rem",
            whiteSpace: "nowrap",
            position: "absolute",
            animation: "marquee 30s linear infinite", // Slower speed
            lineHeight: "24px", // Center text vertically
            "@keyframes marquee": {
              "0%": { transform: "translateX(100%)" },
              "100%": { transform: "translateX(-100%)" },
            },
          }}
        >
          {announcementText.repeat(3)} // Repeat text to ensure smooth loop
        </Typography>
      </Box>
    </Box>
  );
};

export default AnnouncementMarquee;

