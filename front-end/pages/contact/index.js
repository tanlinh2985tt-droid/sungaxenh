
import LoadingBox from "@/components/homePage/LoadingBox";
import useGetTawkToConfig from "@/hooks/useGetTawkToConfig";
import { Box } from "@mui/material";
import { useSession } from "next-auth/react";
import { NextSeo } from "next-seo";
import { useEffect } from "react";

const Home = () => {
  const { data: session, status } = useSession();

  const { data, isLoading } = useGetTawkToConfig();

  const propertyId = data?.propertyId ?? "";
  const widgetId = data?.widgetId ?? "";

  useEffect(() => {
    if (status === "unauthenticated") {
      window.location.href = "/";
    }
  }, [status]);

  return (
    <>
      <NextSeo title="Chăm sóc khách hàng" />
      {isLoading && <LoadingBox isLoading={isLoading} />}

        <h1 className="title-h1">Hỗ trợ 24/7</h1>
        <Box
          sx={{
            paddingTop: "4rem",
            height: "70vh",
          }}
        >
          {data && (
            <iframe
              src={`https://lotuschat.vn/w/CSKH_ONLINE_ATP_TRAINING`}
              frameBorder="0"
              width="100%"
              height="100%"
            ></iframe>
          )}
        </Box>
    </>
  );
};

export default Home;
