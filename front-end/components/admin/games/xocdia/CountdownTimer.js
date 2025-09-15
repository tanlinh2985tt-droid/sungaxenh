import { Typography } from "@mui/material";
import { useEffect, useState } from "react";

const CountdownTimer = ({ countdownTime }) => {
  const [time, setTime] = useState(countdownTime);

  useEffect(() => {
    setTime(countdownTime);
  }, [countdownTime]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <Typography
      sx={{
        fontSize: "2rem",
        fontWeight: "bold",
        color: time <= 10 ? "red" : "inherit",
      }}
    >
      {formatTime(time)}
    </Typography>
  );
};

export default CountdownTimer;
