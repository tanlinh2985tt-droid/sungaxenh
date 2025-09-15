
import AddBank from "@/components/list-bank/AddBank";
import { Box } from "@mui/material";
import { useSession } from "next-auth/react";
import { NextSeo } from "next-seo";
import { useEffect } from "react";
const Home = () => {
  const { status } = useSession();

  useEffect(() => {
    if (status === "unauthenticated") {
      window.location.href = "/";
    }
  }, [status]);

  return (
    <>
      <NextSeo title="Thêm liên kết ngân hàng" />


        <h1 className="title-h1">Thêm ngân hàng</h1>

        <Box
          sx={{
            paddingTop: "50px",
            color: (theme) => theme.palette.text.primary,
          }}
        >
          <AddBank />
        </Box>

    </>
  );
};

export default Home;
