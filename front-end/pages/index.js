import { Box, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { Swiper, SwiperSlide } from "swiper/react";


// Import Swiper styles
import Banner1 from "@/public/assets/images/banner1.jpg";
import Banner2 from "@/public/assets/images/banner2.jpg";

import Cc1 from "@/public/assets/images/cc1.jpg";
import Cc2 from "@/public/assets/images/cc2.jpg";
import Cc3 from "@/public/assets/images/cc3.jpg";
import Cc4 from "@/public/assets/images/cc4.jpg";
import Keno1P from "@/public/assets/images/keno1p.png";
import Keno3P from "@/public/assets/images/keno3p.png";
import Keno5P from "@/public/assets/images/keno5p.png";
import XocDia1P from "@/public/assets/images/xocdia1p.png";

import Image from "next/image";
import { Autoplay } from "swiper";
import "swiper/css";
import NotificationBar from "@/components/homePage/NotificationBar";
import BankLogoGrid from "@/components/homePage/BankLogoGrid";
const LIST_GAME = [
  {
    title: "Dịch vụ",
    desc: "Dịch vụ Cố vấn và triển khai Tài chính Kế toán thuê ngoài",
    img: Keno1P,
    link: "/atp/tranining1",
    bgImg: Cc1,
  },
  {
    title: "Giải pháp",
    desc: "Dịch vụ Cố vấn và triển khai Marketing - Sales thuê ngoài",
    img: Keno3P,
    link: "/atp/tranining2",
    bgImg: Cc2,
  },
  {
    title: "WTP Capital",
    desc: "Cung cấp giải pháp “khai phóng lãnh đạo” giúp Ban giám đốc tập trung vào hoạt động cốt lõi để thực hiện sứ mệnh kinh doanh.",
    img: Keno5P,
    link: "/atp/tranining3",
    bgImg: Cc3,
  },

  {
    title: "WTP TECH",
    desc: "Giúp doanh nghiệp tiết kiệm chi phí, nâng cao hiệu quả hoạt động nhờ đội ngũ chuyên nghiệp, và có thể tập trung vào các hoạt động kinh doanh cốt lõi. ",
    img: XocDia1P,
    link: "/atp/tranining6",
    bgImg: Cc4,
  },
];
const LIST_SWIPER = [
  {
    desc: "ATP",
    img: Banner1,
  },
  {
    desc: "ATP",
    img: Banner2,
  },
];

const GameItem = styled(Box, {
  shouldForwardProp: (prop) => prop !== "bgImage",
})(({ bgImage }) => ({
  position: "relative",
  borderRadius: "10px",
  overflow: "hidden",
  cursor: "default",
  height: "100%",
  minHeight: "150px",
  transition: "transform 0.3s ease-in-out",
  backgroundImage: `url(${bgImage.src})`,
  backgroundSize: "cover",
  backgroundPosition: "center",

  "&:hover": {
    transform: "scale(1.03)",
  },

  "& .content-overlay": {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    zIndex: 1,
  },

  "& .content-wrapper": {
    position: "relative",
    zIndex: 2,
    display: "flex",
    justifyContent: "space-between",
    width: "100%",
    padding: "16px",
    height: "100%",
  },

  "& .desc": {
    display: "flex",
    flexDirection: "column",
    color: "#ff0000ff",

    "& .title-game": {
      fontSize: "1.5rem",
      fontWeight: "bold",
      textTransform: "uppercase",
      color: "#ffc400",
    },
    "& .desc-game": {
      fontSize: "1.3rem",
    },
  },
  "& img": {
    height: "100%",
    width: "100%",
    maxWidth: "100px",
  },
}));

const Home = () => {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status]);

  if (status === "loading") {
    return <div>Loading...</div>; // Or a spinner component
  }

  if (status === "unauthenticated") {
    return null; // Render nothing while redirecting
  }
  return (
    <>
      <Swiper
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        modules={[Autoplay]}
        spaceBetween={50}
        slidesPerView={1}
        style={{
          borderRadius: "10px",
        }}
      >
        {LIST_SWIPER.map((item, i) => (
          <SwiperSlide key={i}>
            <Image src={item.img} alt={item.desc} priority={i === 0} style={{ objectFit: "cover" }} />
          </SwiperSlide>
        ))}
      </Swiper>
      <NotificationBar />
      <Box sx={{}}>
        <h2 className="title">WTP Group gồm:</h2>
        <Box
          sx={{
            position: "relative",
            borderRadius: "10px",
            overflow: "hidden",
            marginTop: "1rem",
            marginBottom: "1rem",
            height: "200px",
            backgroundImage: "url('/assets/images/banner4.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              backgroundColor: "rgba(0, 0, 0, 0.5)", // Dark overlay for text readability
              zIndex: 1,
            }}
          />
          <Box
            sx={{
              position: "relative",
              zIndex: 2,
              color: "white",
              height: "100%",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              padding: "20px",
            }}
          >
            <Typography variant="h5" component="h3" sx={{ fontWeight: "bold" }}>
              Vững vàng <span style={{ color: "#ffc400ff" }}>Tài chính</span> Phát triển{" "}
              <span style={{ color: "#ffc400ff" }}>Vươn tầm</span>
            </Typography>
            <Typography sx={{ marginTop: "0.5rem" }}>
              <span style={{ color: "#ffc400ff" }}>ATP Accounting</span> - Đồng hành cùng doanh nghiệp gọi vốn hiệu quả
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", justifyContent: "space-around", gap: "1rem", marginTop: "1rem" }}>
          <Link href="/atp/tranining1" passHref style={{ textDecoration: 'none', flex: 1, display: 'flex' }}>
            <Box sx={{ padding: '10px 20px', background: 'linear-gradient(to right, #203147, #202c7cad)', color: 'white', borderRadius: '8px', cursor: 'pointer', textAlign: 'center', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.3s ease', '&:hover': { background: 'linear-gradient(to right, #6a11cb, #2575fc)' }, '&:active': { transform: 'scale(0.98)' } }}>
              <Typography sx={{ fontWeight: 'bold' }}>Training 1</Typography>
            </Box>
          </Link>
          <Link href="/atp/tranining2" passHref style={{ textDecoration: 'none', flex: 1, display: 'flex' }}>
            <Box sx={{ padding: '10px 20px', background: 'linear-gradient(to right, #203147, #202c7cad)', color: 'white', borderRadius: '8px', cursor: 'pointer', textAlign: 'center', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.3s ease', '&:hover': { background: 'linear-gradient(to right, #6a11cb, #2575fc)' }, '&:active': { transform: 'scale(0.98)' } }}>
              <Typography sx={{ fontWeight: 'bold' }}>Training 2</Typography>
            </Box>
          </Link>
          <Link href="/atp/tranining3" passHref style={{ textDecoration: 'none', flex: 1, display: 'flex' }}>
            <Box sx={{ padding: '10px 20px', background: 'linear-gradient(to right, #203147, #202c7cad)', color: 'white', borderRadius: '8px', cursor: 'pointer', textAlign: 'center', width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background 0.3s ease', '&:hover': { background: 'linear-gradient(to right, #6a11cb, #2575fc)' }, '&:active': { transform: 'scale(0.98)' } }}>
              <Typography sx={{ fontWeight: 'bold' }}>Training 3</Typography>
            </Box>
          </Link>
        </Box>

        <Box sx={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1rem", marginTop: "1rem" }}>
          {LIST_GAME.map((item, i) => (
            <Box key={i}>
              <GameItem bgImage={item.bgImg}>
                <div className="content-overlay" />
                <div className="content-wrapper">
                  <Box className="desc">
                    <Typography className="title-game">{item.title}</Typography>
                    <Typography className="desc-game">{item.desc}</Typography>
                  </Box>
                  <div
                    style={{
                      position: "relative",
                      maxWidth: "5rem",
                      width: "100%",
                    }}
                    className="image-container"
                  >
                    <Image
                      src={item.img}
                      alt={item.title}
                      fill={true}
                      style={{
                        objectFit: "contain",
                        borderRadius: "8px",
                      }}
                    />
                  </div>
                </div>
              </GameItem>
            </Box>
          ))}
        </Box>
      </Box>
      <BankLogoGrid />
    </>
  );
};

export default Home;
