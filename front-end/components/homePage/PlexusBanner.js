import React, { useCallback } from "react";
import { Box, Typography } from "@mui/material";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";

const PlexusBanner = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  const particlesOptions = {
    background: {
      image: "url('/assets/images/banner1.jpg')",
      position: "50% 50%",
      repeat: "no-repeat",
      size: "cover",
    },
    fpsLimit: 60,
    interactivity: {
      events: {
        onHover: {
          enable: true,
          mode: "grab",
        },
        resize: true,
      },
      modes: {
        grab: {
          distance: 140,
          links: {
            opacity: 1,
          },
        },
      },
    },
    particles: {
      color: {
        value: "#00c9b7", // Teal color for particles and lines
      },
      links: {
        color: "#00c9b7",
        distance: 150,
        enable: true,
        opacity: 0.4,
        width: 1,
      },
      collisions: {
        enable: true,
      },
      move: {
        direction: "none",
        enable: true,
        outModes: {
          default: "bounce",
        },
        random: false,
        speed: 1,
        straight: false,
      },
      number: {
        density: {
          enable: true,
          area: 800,
        },
        value: 80,
      },
      opacity: {
        value: 0.5,
      },
      shape: {
        type: "circle",
      },
      size: {
        value: { min: 1, max: 3 },
      },
    },
    detectRetina: true,
  };

  return (
    <Box
      sx={{
        position: "relative",
        borderRadius: "10px",
        overflow: "hidden",
        marginTop: "1rem",
        marginBottom: "1rem",
      }}
    >
      <Particles id="tsparticles" init={particlesInit} options={particlesOptions} style={{ position: "absolute", zIndex: 0 }} />
      <Box
        sx={{
          position: "relative",
          zIndex: 1,
          color: "white",
          padding: "40px 20px", // Increased padding for better look
          textAlign: "center",
          backgroundColor: "rgba(0, 0, 0, 0.3)", // Slight dark overlay for text readability
        }}
      >
        <Typography variant="h5" component="h3" sx={{ fontWeight: "bold" }}>
          Banner Quảng Cáo
        </Typography>
        <Typography sx={{ marginTop: "0.5rem" }}>
          Đây là không gian dành cho thông điệp hoặc hình ảnh quảng cáo của bạn.
        </Typography>
      </Box>
    </Box>
  );
};

export default PlexusBanner;

