import Button from "@/components/button/Button";
import LoadingBox from "@/components/homePage/LoadingBox";
import ErrorMessageLabel from "@/components/input/ErrorMessageLabel";
import OutlinedInput from "@/components/input/OutlinedInput";
import { MIN_LENGTH_ACCOUNT, MIN_LENGTH_PASSWORD } from "@/configs/user.config";
import AuthService from "@/services/AuthService";
import { yupResolver } from "@hookform/resolvers/yup";
import Visibility from "@mui/icons-material/Visibility";
import VisibilityOff from "@mui/icons-material/VisibilityOff";
import { Box, FormControl } from "@mui/material";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import { signIn, useSession } from "next-auth/react";
import { NextSeo } from "next-seo";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { toast } from "react-toastify";
import * as Yup from "yup";
const DangKy = () => {
  const { data: session, status } = useSession();
  const router = useRouter();
  const [signupStatus, setSignupStatus] = useState(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // form validation rules
  const validationSchema = Yup.object().shape({
    account: Yup.string()
      .required("Vui lòng điền tên tài khoản hoặc địa chỉ email")
      .min(MIN_LENGTH_ACCOUNT, `Tài khoản đăng ký phải từ ${MIN_LENGTH_ACCOUNT} kí tự. Vui lòng thực hiện lại.`)
      .trim("Tài khoản đăng ký không hợp lệ")
      .matches(/^\S*$/, "Tài khoản đăng ký không hợp lệ")
      .strict(true),
    password: Yup.string()
      .required("Vui lòng nhập mật khẩu")
      .min(MIN_LENGTH_PASSWORD, `Mật khẩu phải từ ${MIN_LENGTH_PASSWORD} kí tự trở lên`)
      .trim("Mật khẩu không hợp lệ")
      .matches(/^\S*$/, "Mật khẩu không hợp lệ")
      .strict(true),
    confirmPassword: Yup.string()
      .required("Vui lòng nhập nhập lại mật khẩu")
      .min(MIN_LENGTH_PASSWORD, `Mật khẩu nhập lại phải từ ${MIN_LENGTH_PASSWORD} kí tự trở lên`)
      .trim("Nhập lại mật khẩu không hợp lệ")
      .matches(/^\S*$/, "Nhập lại mật khẩu không hợp lệ")
      .oneOf([Yup.ref("password"), null], "Mật khẩu xác nhận không chính xác")
      .strict(true),
  });
  const formOptions = { resolver: yupResolver(validationSchema) };

  const {
    control,
    handleSubmit,
    formState: { errors },
    register,
    reset,
  } = useForm(formOptions);

  useEffect(() => {
    if (status === "authenticated") {
      router.push("/");
    }
  }, [status]);

  const onSubmit = async (data) => {
    try {
      setSignupStatus("loading");
      const { account, password, confirmPassword } = data;
      const result = await AuthService.signUp({
        taiKhoan: account,
        matKhau: password,
        nhapLaiMatKhau: confirmPassword,
      });

      toast.success(result?.data?.message ?? "Đăng ký tài khoản thành công");

      setSignupStatus("success");
      reset();
      // Đăng nhập tự động
      await signIn("login", {
        taiKhoan: account,
        matKhau: password,
        redirect: false,
        callbackUrl: "/",
      });
    } catch (err) {
      setSignupStatus("error");
      toast.error(err?.response?.data?.message ?? "Có lỗi khi đăng ký tài khoản");
    } finally {
      setSignupStatus(null);
    }
  };

  return (
    <>
      <NextSeo title="Tạo tài khoản" />
      <LoadingBox isSuccess={signupStatus === "success"} isLoading={signupStatus === "loading"} />
        <div className="hide-scrollbar" style={{ height: '100vh', overflowY: 'auto' }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: "2rem" }}>
          <h1 className="title-h1">Đăng ký tài khoản</h1>
        </div>

        {/* Logo xuất hiện ngay sau tiêu đề */}
        <div style={{ display: "flex", justifyContent: "center", marginTop: "4rem", marginBottom: "5rem" }}>
          <img src="/assets/images/logobg.png" alt="ATP KE TOAN" style={{ width: "180px", height: "auto" }} />
        </div>

        {/* Form đăng nhập được đẩy xuống */}
        <form
          style={{
            marginTop: "5rem", // đẩy form xuống nhiều hơn
            display: "flex",
            flexDirection: "column",
            width: "100%",
            gap: "2.0rem",
          }}
          onSubmit={handleSubmit(onSubmit)}
        >
          <FormControl
            variant="standard"
            sx={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Controller
              name="account"
              control={control}
              render={({ field: { ref, ...field } }) => (
                <OutlinedInput
                  placeholder="Tên tài khoản hoặc địa chỉ email đăng ký"
                  size="small"
                  fullWidth
                  error={errors.account ? true : false}
                  inputRef={ref}
                  {...field}
                />
              )}
              defaultValue=""
            />
            <ErrorMessageLabel>{errors.account ? errors.account.message : ""}</ErrorMessageLabel>
          </FormControl>
          <FormControl
            sx={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
              }}
            ></Box>
            <Controller
              name="password"
              control={control}
              render={({ field: { ref, ...field } }) => (
                <OutlinedInput
                  placeholder="Mật khẩu"
                  type={showPassword ? "text" : "password"}
                  size="small"
                  fullWidth
                  error={errors.password ? true : false}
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
            <ErrorMessageLabel>{errors.password ? errors.password.message : ""}</ErrorMessageLabel>
          </FormControl>
          <FormControl
            sx={{
              display: "flex",
              flexDirection: "column",
            }}
          >
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
              }}
            ></Box>
            <Controller
              name="confirmPassword"
              control={control}
              render={({ field: { ref, ...field } }) => (
                <OutlinedInput
                  placeholder="Nhập lại mật khẩu"
                  type={showConfirmPassword ? "text" : "password"}
                  size="small"
                  fullWidth
                  error={errors.confirmPassword ? true : false}
                  endAdornment={
                    <InputAdornment position="start">
                      <IconButton onClick={() => setShowConfirmPassword(!showConfirmPassword)} edge="end">
                        {showConfirmPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  }
                  inputRef={ref}
                  {...field}
                />
              )}
              defaultValue=""
            />
            <ErrorMessageLabel>{errors.confirmPassword ? errors.confirmPassword.message : ""}</ErrorMessageLabel>
          </FormControl>
          <Button type="submit" onClick={handleSubmit(onSubmit)} variant="contained">
            Đăng ký
          </Button>
        </form>
        <div style={{ textAlign: "center", marginTop: "2.5rem", fontSize: "1.5rem", }}>
          <span>Bạn đã có tài khoản? </span>
          <a href="/login" style={{
            fontSize: '1.6rem',
            color: "#1976d2", textDecoration: "none", fontWeight: "500"
          }}>
            Đăng nhập
          </a>
        </div>
      </div>
    </>
  );
};

export default DangKy;
