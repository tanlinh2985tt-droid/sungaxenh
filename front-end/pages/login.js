import { MIN_LENGTH_ACCOUNT, MIN_LENGTH_PASSWORD } from "@/configs/user.config";
import { yupResolver } from "@hookform/resolvers/yup";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { FormControl, IconButton, InputAdornment } from "@mui/material";
import { signIn, useSession } from "next-auth/react";
import { NextSeo } from "next-seo";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import * as Yup from "yup";
import Button from "../components/button/Button";
import LoadingBox from "../components/homePage/LoadingBox";
import ErrorMessageLabel from "../components/input/ErrorMessageLabel";
import OutlinedInput from "../components/input/OutlinedInput";

const Login = ({ callbackUrl }) => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [loginStatus, setLoginStatus] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const validationSchema = Yup.object().shape({
    account: Yup.string()
      .required("Vui lòng nhập tài khoản")
      .min(MIN_LENGTH_ACCOUNT, `Tài khoản phải từ ${MIN_LENGTH_ACCOUNT} kí tự trở lên`)
      .trim("Tài khoản không hợp lệ")
      .matches(/^\S*$/, "Tài khoản không hợp lệ")
      .strict(true),
    password: Yup.string()
      .required("Vui lòng nhập mật khẩu")
      .min(MIN_LENGTH_PASSWORD, `Mật khẩu phải từ ${MIN_LENGTH_PASSWORD} kí tự trở lên`)
      .trim("Mật khẩu không hợp lệ")
      .matches(/^\S*$/, "Mật khẩu không hợp lệ")
      .strict(true),
  });

  const formOptions = { resolver: yupResolver(validationSchema) };
  const { control, handleSubmit, formState: { errors } } = useForm(formOptions);

  useEffect(() => {
    if (status === "authenticated") {
      router.push(callbackUrl);
    }
  }, [status]);

  const onSubmit = async (data) => {
    try {
      setLoginStatus("loading");
      const { account, password } = data;
      const result = await signIn("login", {
        taiKhoan: account,
        matKhau: password,
        redirect: false,
        callbackUrl: "/",
      });

      if (result.error) {
        throw new Error(result?.error ?? "Có lỗi xảy ra khi đăng nhập");
      }
      setLoginStatus("success");
    } catch (err) {
      toast.error(err?.message);
      console.error(err);
    } finally {
      setLoginStatus(null);
    }
  };

  return (
    <>
      <NextSeo title="Đăng nhập tài khoản" />
      <LoadingBox isSuccess={loginStatus === "success"} isLoading={loginStatus === "loading"} />
        <div className="hide-scrollbar" style={{ height: '100vh', overflowY: 'auto' }}>
        {/* Logo và Tiêu đề */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "4rem", marginBottom: "5rem" }}>
          <img src="/assets/images/logobg.png" alt="ATP KE TOAN" style={{ width: "180px", height: "auto" }} />
          <h1 className="title-h1" style={{ marginTop: "2rem" }}>Đăng nhập vào tài khoản của bạn</h1>
        </div>

        {/* Form đăng nhập */}
        <form
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
            gap: "2.0rem",
          }}
          onSubmit={handleSubmit(onSubmit)}
        >
          <FormControl variant="standard" sx={{ display: "flex", flexDirection: "column" }}>
            <Controller
              name="account"
              control={control}
              render={({ field: { ref, ...field } }) => (
                <OutlinedInput
                  placeholder="Tên đăng nhập hoặc địa chỉ email"
                  size="small"
                  fullWidth
                  error={!!errors.account}
                  inputRef={ref}
                  {...field}
                />
              )}
              defaultValue=""
            />
            <ErrorMessageLabel>{errors.account?.message}</ErrorMessageLabel>
          </FormControl>

          <FormControl sx={{ display: "flex", flexDirection: "column" }}>
            <Controller
              name="password"
              control={control}
              render={({ field: { ref, ...field } }) => (
                <OutlinedInput
                  placeholder="Mật khẩu"
                  type={showPassword ? "text" : "password"}
                  size="small"
                  fullWidth
                  error={!!errors.password}
                  endAdornment={
                    <InputAdornment position="start">
                      <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  }
                  inputRef={ref}
                  {...field}
                />
              )}
              defaultValue=""
            />
            <ErrorMessageLabel>{errors.password?.message}</ErrorMessageLabel>
          </FormControl>

          <Button type="submit" onClick={handleSubmit(onSubmit)} variant="contained">
            Đăng nhập
          </Button>
        </form>
        <div style={{ textAlign: "center", marginTop: "2.5rem", fontSize: "1.5rem", }}>
          <span>Bạn chưa có tài khoản? </span>
          <a href="/register" style={{
            fontSize: '1.8rem',
            color: "#1976d2", textDecoration: "none", fontWeight: "500"
          }}>
            Đăng ký
          </a>
        </div>
      </div>
    </>
  );
};

export default Login;

export const getServerSideProps = async (context) => {
  const { query } = context;
  const { callbackUrl } = query;
  return {
    props: {
      callbackUrl: callbackUrl ?? "/",
    },
  };
};
