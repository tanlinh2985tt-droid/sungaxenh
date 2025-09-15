import useCatchRefreshTokenError from "@/hooks/useCatchRefreshTokenError";
import useRegisterUserSocket from "@/hooks/useRegisterUserSocket";
import { useRouter } from "next/router";
import { Box } from "@mui/material";
import { useSession } from "next-auth/react";
import { useContext, useEffect, useState } from "react";
import GiftModal from "./GiftModal";
import Footer from "./homePage/Footer";
import Header from "./homePage/Header";
import UserService from "@/services/UserService";
import SocketContext from "@/context/socket";

const Layout = ({ children }) => {
  const router = useRouter();
  const noFooterPaths = ["/login", "/register"];
  useCatchRefreshTokenError();
  useRegisterUserSocket();
  const { socket } = useContext(SocketContext);
  const { data: session, update } = useSession();

  const [isGiftBannerOpen, setIsGiftBannerOpen] = useState(false);
  const [giftData, setGiftData] = useState(null);

  // Helper to detect gift event structure from server
  const isGiftPayload = (data) => {
    if (!data || typeof data !== "object") return false;
    const text = (
      data?.type || data?.reason || data?.lyDo || data?.message || data?.noiDung || ""
    )
      .toString()
      .toLowerCase();
    return (
      !!data?.gift ||
      text.includes("gift") ||
      text.includes("quà") ||
      text.includes("tặng") ||
      text.includes("qua tang")
    );
  };

  const openGiftUI = (payload) => {
    const soTien = payload?.amount || payload?.moneyChange || payload?.soTien || 0;
    const tieuDe = payload?.title || payload?.tieuDe || "Bạn vừa nhận được quà!";
    const noiDung = payload?.giftContent || payload?.noiDung || payload?.message || "";
    const userId = payload?.userId || null;
    setGiftData({ soTien, tieuDe, noiDung, userId });
    setIsGiftBannerOpen(true);
  };

  // Backward compatible: show banner if session flag exists
  useEffect(() => {
    if (session?.user?.hasNewGift) {
      setIsGiftBannerOpen(true);
    }
  }, [session]);

  const handleCloseGiftBanner = async () => {
    try {
      await UserService.markGiftAsSeen();
      update({ ...session, user: { ...session?.user, hasNewGift: false } });
    } catch (error) {
      console.error("Failed to mark gift as seen:", error);
    }
    setIsGiftBannerOpen(false);
  };



  useEffect(() => {
    if (!socket) return;

    // Server emits a specific event name for gifts
    const onGiftReceived = (payload = {}) => {
      openGiftUI(payload);
    };

    // Fallback: detect gifts via balance update event payload
    const onUpdateBalance = (data = {}) => {
      // If server only sends a number delta, treat positive delta as a gift/deposit and show banner
      if (typeof data === "number") {
        if (data > 0) openGiftUI({ amount: data });
        return;
      }
      if (isGiftPayload(data)) {
        openGiftUI(data);
      }
    };

    socket.on("gift-received", onGiftReceived);
    socket.on("update-current-balance", onUpdateBalance);
    socket.on("set-current-balance", onUpdateBalance);

    return () => {
      socket.off("gift-received", onGiftReceived);
      socket.off("update-current-balance", onUpdateBalance);
      socket.off("set-current-balance", onUpdateBalance);
    };
  }, [socket]);

  return (
    <>
      <GiftModal open={isGiftBannerOpen} onClose={handleCloseGiftBanner} data={giftData} />

      <Box
        className="App"
        sx={{
          boxShadow: "0 0 6rem 0 hsla(0,0%,49%,.3)",
          margin: "0 auto",
          maxWidth: "540px",
          minHeight: "100vh",
        }}
      >
        <Box
          className="main"
          sx={{
            background: "#ffffffff",
            minHeight: "100vh",
            padding: "0 0.32rem 2rem",
          }}
        >
          <Header />
          <Box
            sx={{
              padding: "1rem",
              paddingBottom: "10rem",
              position: "relative",
            }}
          >
            {children}
          </Box>
          {!noFooterPaths.includes(router.pathname) && <Footer />}
        </Box>
      </Box>
    </>
  );
};
export default Layout;
