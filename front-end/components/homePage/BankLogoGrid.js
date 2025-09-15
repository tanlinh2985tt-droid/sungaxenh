import React from "react";
import { Box, Typography } from "@mui/material";
import { listBank } from "@/utils/listBank";

const BankLogoGrid = () => {
  // Duplicate the list to create a seamless loop
  const extendedListBank = [...listBank, ...listBank];

  return (
    <Box sx={{ width: "100%", overflow: "hidden", marginTop: "2rem" }}>
      <Typography
        variant="h5"
        component="h2"
        className="title"
        sx={{ marginBottom: "1rem", textAlign: "center", fontWeight: "bold" }}
      >
        Đối Tác Ngân Hàng Chiến Lược
      </Typography>
      <Box
        className="logo-slider"
        sx={{
          display: "flex",
          animation: "scroll 60s linear infinite",
          "@keyframes scroll": {
            "0%": { transform: "translateX(0)" },
            "100%": { transform: `translateX(-${listBank.length * 170}px)` }, // 170px is the width + margin
          },
          "&:hover": {
            animationPlayState: "paused",
          },
        }}
      >
        {extendedListBank.map((bank, index) => (
          <Box
            key={`${bank.id}-${index}`}
            sx={{
              flexShrink: 0,
              width: "150px",
              padding: "20px",
              margin: "0 10px",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              backgroundColor: "rgb(0 0 0 / 9%)",
              borderRadius: "8px",
            }}
          >
            <img
              src={bank.logo}
              alt={`${bank.shortName} logo`}
              style={{
                maxHeight: "50px",
                maxWidth: "120px",
                objectFit: "contain",
                transition: "transform 0.3s ease",
                "&:hover": {
                  transform: "scale(1.1)",
                },
              }}
            />
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default BankLogoGrid;

