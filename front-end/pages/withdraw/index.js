import LoadingBox from "@/components/homePage/LoadingBox";
import FormWithdraw from "@/components/withdraw/FormWithDraw";
import HuongDan from "@/components/withdraw/HuongDan";
import ThongTinSoDu from "@/components/withdraw/ThongTinSoDu";
import useGetListUserBank from "@/hooks/useGetListUserBank";
import { Box } from "@mui/material";
import { useSession } from "next-auth/react";
import { NextSeo } from "next-seo";
import { useEffect } from "react";
const Deposit = () => {
  const { status } = useSession();
  useEffect(() => {
    if (status === "unauthenticated") {
      window.location.href = "/";
    }
  }, [status]);

  const { data, isLoading } = useGetListUserBank();

  return (
    <>
      <NextSeo title="Quy Đổi" />

      {isLoading && <LoadingBox isLoading={isLoading} />}
        <h1 className="title-h1">Quy đổi</h1>
        {!isLoading && data && (
          <Box
            sx={{
              paddingTop: "5rem",
            }}
          >
            <ThongTinSoDu />
            <FormWithdraw listBank={data.data} />
            <HuongDan />
          </Box>
        )}
    </>
  );
};

export default Deposit;
