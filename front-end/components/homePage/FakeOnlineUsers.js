import React, { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt"; // User group icon

const FakeOnlineUsers = () => {
  const [onlineUsers, setOnlineUsers] = useState(10000);

  useEffect(() => {
    const min = 10000;
    const max = 20000;

    const interval = setInterval(() => {
      // Generate a random number within the range
      const randomUsers = Math.floor(Math.random() * (max - min + 1)) + min;
      setOnlineUsers(randomUsers);
    }, 3000); // Update every 3 seconds

    return () => clearInterval(interval); // Cleanup on component unmount
  }, []);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "8px",
        backgroundColor: "#132337",
        padding: "5px 10px",
        borderRadius: "5px",
      }}
    >
      <PeopleAltIcon sx={{ color: "#26b82eff" }} />
      <Typography sx={{ color: "#ffffffff", fontSize: "1.2rem", fontWeight: "bold" }}>
        {onlineUsers.toLocaleString()} {/* Format number with commas */}
      </Typography>
    </Box>
  );
};

export default FakeOnlineUsers;

