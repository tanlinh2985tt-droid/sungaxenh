import OutlinedInput from "@/components/input/OutlinedInput";
import { MIN_LENGTH_PASSWORD, ROLE_USER, TINH_TRANG_USER, convertRole } from "@/configs/user.config";
import { OptionMenu, OptionMenuItem } from "@/custom/optionMenu";
import { InputComponent } from "@/custom/textfield";
import useGetDetailedUser from "@/hooks/admin/useGetDetailedUser";
import UserService from "@/services/admin/UserService";
import { convertJSXMoney } from "@/utils/convertMoney";
import { convertDateTime } from "@/utils/convertTime";
import { convertTinhTrangUser } from "@/utils/convertTinhTrang";
import { Backdrop, Box, Button, Card, CircularProgress, FormControl, Select, TextareaAutosize, Typography } from "@mui/material";
import _ from "lodash";
import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import BreadcrumbBar from "../BreadcrumbBar";
const listStatus = Object.keys(TINH_TRANG_USER).map((key) => {
  return {
    tenStatus: convertTinhTrangUser(TINH_TRANG_USER[key]),
    value: TINH_TRANG_USER[key],
  };
});

const listRole = Object.keys(ROLE_USER).map((key) => {
  return {
    ten: convertRole(ROLE_USER[key]),
    value: ROLE_USER[key],
  };
});
const DetailedUser = ({ ID }) => {
  const BreadcrumbData = [
    {
      title: "Admin",
      href: "/admin",
    },
    {
      title: "Quản lý người dùng",
      href: "/admin/users",
    },
    {
      title: "Chi tiết",
      href: "/admin/users/" + ID,
    },
  ];
  const { data: dataQuery, isLoading, refetch } = useGetDetailedUser({ id: ID });

  const [isLoadingState, setIsLoadingState] = useState(false);
  const [status, setStatus] = useState(dataQuery?.status ?? true);
  const [role, setRole] = useState(dataQuery?.role ?? ROLE_USER.USER);
  const [congTien, setCongTien] = useState(0);
  const [truTien, setTruTien] = useState(0);
  const [password, setPassword] = useState("");
  const [giftAmount, setGiftAmount] = useState(0);
  const [giftContent, setGiftContent] = useState("");
  const [notificationContent, setNotificationContent] = useState("");
  const [isFrozen, setIsFrozen] = useState(dataQuery?.isFrozen ?? false);

  useEffect(() => {
    if (dataQuery) {
      setStatus(dataQuery?.status ?? true);
      setRole(dataQuery?.role ?? ROLE_USER.USER);
      setIsFrozen(dataQuery?.isFrozen ?? false);
    }
  }, [dataQuery]);

  const handleChangeStatus = (e) => {
    setStatus(e.target.value);
  };
  const handleChangeRole = (e) => {
    setRole(e.target.value);
  };
  const handleChangeCongTien = (e) => {
    let parseValue = parseInt(e.target.value);

    if (isNaN(parseValue)) {
      parseValue = 0;
    }
    setCongTien(parseValue);
  };
  const handleChangeTruTien = (e) => {
    let parseValue = parseInt(e.target.value);

    if (isNaN(parseValue)) {
      parseValue = 0;
    }
    setTruTien(parseValue);
  };
  const handleChangePassword = (e) => {
    setPassword(e.target.value);
  };
  const handleClickCongTruTien = async (type = 1) => {
    try {
      let moneyUpdate = type === 1 ? congTien : truTien;
      if (!_.isNumber(moneyUpdate) || moneyUpdate <= 0) {
        toast.error("Vui lòng nhập tiền hợp lệ");
        return;
      }
      setIsLoadingState(true);
      const res = await UserService.updateMoneyUser({
        userId: ID,
        moneyUpdate: type === 1 ? moneyUpdate : -moneyUpdate,
      });
      toast.success(res?.data?.message);
      if (type === 1) {
        setCongTien(0);
      } else {
        setTruTien(0);
      }
      refetch();
    } catch (err) {
      toast.error(err?.response?.data?.message ?? "Có lỗi khi cập nhật tiền");
    } finally {
      setIsLoadingState(false);
    }
  };

  const handleClickChangeInfo = async () => {
    try {
      if (!role) {
        toast.error("Vui lòng nhập đầy đủ thông tin");
        return;
      }
      if (!Object.values(ROLE_USER).includes(role)) {
        toast.error(`Vui lòng nhập đầy đủ thông tin`);
        return;
      }
      setIsLoadingState(true);
      const res = await UserService.updateInformationUser({
        userId: ID,
        status,
        role,
      });
      toast.success(res?.data?.message ?? "Cập nhật thông tin thành công");
      refetch();
    } catch (err) {
      toast.error(err?.response?.data?.message ?? "Có lỗi khi cập nhật thông tin");
    } finally {
      setIsLoadingState(false);
    }
  };

  const handleClickChangePassword = async () => {
    try {
      if (!password) {
        toast.error("Vui lòng nhập mật khẩu hợp lệ");
        return;
      }
      if (password.trim().length < MIN_LENGTH_PASSWORD) {
        toast.error(`Vui lòng nhập mật khẩu từ ${MIN_LENGTH_PASSWORD} kí tự trở lên`);
        return;
      }
      setIsLoadingState(true);
      const res = await UserService.updatePasswordUser({
        userId: ID,
        newPassword: password.trim(),
      });
      toast.success(res?.data?.message ?? "Cập nhật mật khẩu thành công");
      setPassword("");
    } catch (err) {
      toast.error(err?.response?.data?.message ?? "Có lỗi khi cập nhật mật khẩu");
    } finally {
      setIsLoadingState(false);
    }
  };
  const handleChangeGiftAmount = (e) => {
    let parseValue = parseInt(e.target.value);
    if (isNaN(parseValue)) {
      parseValue = 0;
    }
    setGiftAmount(parseValue);
  };
  const handleChangeGiftContent = (e) => {
    setGiftContent(e.target.value);
  };
  const handleChangeNotificationContent = (e) => {
    setNotificationContent(e.target.value);
  };
  const handleChangeIsFrozen = (e) => {
    setIsFrozen(e.target.value);
  };

  const handleClickSendGift = async () => {
    try {
      if (!giftAmount || !giftContent || !notificationContent) {
        toast.error("Vui lòng nhập đầy đủ thông tin quà tặng");
        return;
      }
      if (giftAmount <= 0) {
        toast.error("Số tiền quà tặng phải lớn hơn 0");
        return;
      }
      setIsLoadingState(true);
      const res = await UserService.sendGiftAndFreezeUser({
        userId: ID,
        amount: giftAmount,
        giftContent,
        notificationContent,
      });
      toast.success(res?.data?.message ?? "Gửi quà và đóng băng thành công");
      setGiftAmount(0);
      setGiftContent("");
      setNotificationContent("");
      refetch();
    } catch (err) {
      toast.error(err?.response?.data?.message ?? "Có lỗi khi gửi quà");
    } finally {
      setIsLoadingState(false);
    }
  };

  const handleClickToggleFreeze = async () => {
    try {
      setIsLoadingState(true);
      const res = await UserService.toggleFreezeUser({
        userId: ID,
        isFrozen: isFrozen,
      });
      toast.success(res?.data?.message ?? "Cập nhật trạng thái đóng băng thành công");
      refetch();
    } catch (err) {
      toast.error(err?.response?.data?.message ?? "Có lỗi khi cập nhật trạng thái đóng băng");
    } finally {
      setIsLoadingState(false);
    }
  };

  return (
    <>
      <BreadcrumbBar data={BreadcrumbData} />
      <h1
        className="title admin"
        style={{
          fontSize: "2.5rem",
        }}
      >
        Chi Tiết Người Dùng
      </h1>

      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          width: "100%",
          maxWidth: "60rem",
          gap: "1rem",
          color: (theme) => theme.palette.text.secondary,
        }}
      >
        {isLoadingState && (
          <Backdrop sx={{ color: "#fff", zIndex: (theme) => theme.zIndex.drawer + 1 }} open={isLoadingState}>
            <CircularProgress color="inherit" />
          </Backdrop>
        )}
        {isLoading && <CircularProgress color="inherit" />}
        {dataQuery && (
          <>
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "repeat(1, minmax(0,1fr))",
                  sm: "repeat(2, minmax(0,1fr))",
                },
                gap: "2rem",
              }}
            >
              <Card
                sx={{
                  backgroundColor: "#ffffff",
                  color: "#201c58",
                  height: "22rem",

                  display: "flex",

                  padding: "2rem",

                  minWidth: "20rem",

                  boxShadow: "-1px 2px 14px 5px #edf0f8",
                  borderRadius: "3rem",
                }}
              >
                <Box
                  sx={{
                    display: "flex",

                    width: "100%",
                    flexDirection: "column",
                  }}
                >
                  <Box
                    sx={{
                      width: "4rem",
                      height: "4rem",
                      position: "relative",
                    }}
                  >
                    <Image src="https://i.imgur.com/EYUoMLa.png" layout="fill" />
                  </Box>

                  <Typography
                    component="span"
                    sx={{
                      fontWeight: "bold",
                      fontSize: "2rem",
                    }}
                  >
                    {convertJSXMoney(dataQuery.tienCuoc)}
                  </Typography>
                  <Typography
                    component="span"
                    sx={{
                      fontSize: "1.5rem",
                    }}
                  >
                    Tổng tiền cược
                  </Typography>
                </Box>
              </Card>
              <Card
                sx={{
                  backgroundColor: "#ffffff",
                  color: "#201c58",
                  height: "22rem",

                  display: "flex",

                  padding: "2rem",

                  minWidth: "20rem",

                  boxShadow: "-1px 2px 14px 5px #edf0f8",
                  borderRadius: "3rem",
                }}
              >
                <Box
                  sx={{
                    display: "flex",

                    width: "100%",
                    flexDirection: "column",
                  }}
                >
                  <Box
                    sx={{
                      width: "4rem",
                      height: "4rem",
                      position: "relative",
                    }}
                  >
                    <Image src="https://i.imgur.com/QD9tfI3.png" layout="fill" />
                  </Box>

                  <Typography
                    component="span"
                    sx={{
                      fontWeight: "bold",
                      fontSize: "2rem",
                    }}
                  >
                    {convertJSXMoney(dataQuery.tienThang)}
                  </Typography>
                  <Typography
                    component="span"
                    sx={{
                      fontSize: "1.5rem",
                    }}
                  >
                    Tổng tiền thắng
                  </Typography>
                </Box>
              </Card>
            </Box>
            <FormControl fullWidth>
              <Typography>Tài khoản</Typography>
              <OutlinedInput
                placeholder="Tài khoản"
                size="small"
                type="text"
                fullWidth
                value={dataQuery.taiKhoan}
                disabled
              />
            </FormControl>
            <FormControl fullWidth>
              <Typography>Số tiền</Typography>
              <InputComponent
                placeholder="Số tiền"
                size="small"
                type="text"
                fullWidth
                value={dataQuery.money}
                disabled
              />
            </FormControl>
            <FormControl fullWidth>
              <Typography>Thời gian tạo</Typography>
              <InputComponent
                placeholder="Thời gian tạo"
                size="small"
                type="text"
                fullWidth
                value={convertDateTime(dataQuery.createdAt)}
                disabled
              />
            </FormControl>
            <FormControl fullWidth>
              <Typography>Tình trạng</Typography>

              <Select
                labelId="select-status"
                id="select-status-option"
                label="Status"
                input={<OptionMenu />}
                value={status}
                onChange={handleChangeStatus}
              >
                {listStatus.map((item, i) => (
                  <OptionMenuItem key={item.value} value={item.value}>
                    {item.tenStatus}
                  </OptionMenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl fullWidth>
              <Typography>Phân quyền</Typography>

              <Select
                labelId="select-role"
                id="select-role-option"
                label="Role"
                input={<OptionMenu />}
                value={role}
                onChange={handleChangeRole}
              >
                {listRole.map((item, i) => (
                  <OptionMenuItem key={item.value} value={item.value}>
                    {item.ten}
                  </OptionMenuItem>
                ))}
              </Select>
            </FormControl>
            <Button onClick={handleClickChangeInfo}>Chỉnh sửa</Button>

            <FormControl fullWidth>
              <Typography>Cộng tiền</Typography>
              <InputComponent
                placeholder="Số tiền"
                size="small"
                type="number"
                fullWidth
                onWheel={(e) => e.target.blur()}
                value={congTien}
                onChange={handleChangeCongTien}
              />
            </FormControl>
            <Button onClick={() => handleClickCongTruTien(1)}>Cộng</Button>
            <FormControl fullWidth>
              <Typography>Trừ tiền</Typography>
              <InputComponent
                placeholder="Số tiền"
                size="small"
                type="number"
                fullWidth
                onWheel={(e) => e.target.blur()}
                value={truTien}
                onChange={handleChangeTruTien}
              />
            </FormControl>
            <Button onClick={() => handleClickCongTruTien(2)}>Trừ</Button>
            <FormControl fullWidth>
              <Typography>Đổi mật khẩu</Typography>
              <InputComponent
                placeholder="Mật khẩu"
                size="small"
                type="text"
                fullWidth
                value={password}
                onChange={handleChangePassword}
              />
            </FormControl>
            <Button onClick={handleClickChangePassword}>Đổi</Button>

            {/* Send Gift and Freeze Form */}
            <FormControl fullWidth>
              <Typography>Gửi quà (số tiền)</Typography>
              <InputComponent
                placeholder="Số tiền quà"
                size="small"
                type="number"
                fullWidth
                onWheel={(e) => e.target.blur()}
                value={giftAmount}
                onChange={handleChangeGiftAmount}
              />
            </FormControl>
            <FormControl fullWidth>
              <Typography>Nội dung quà tặng</Typography>
              <InputComponent
                placeholder="Nội dung quà tặng"
                size="small"
                type="text"
                fullWidth
                value={giftContent}
                onChange={handleChangeGiftContent}
              />
            </FormControl>
            <FormControl fullWidth>
              <Typography>Thông báo</Typography>
              <TextareaAutosize
                minRows={3}
                placeholder="Nội dung thông báo"
                style={{ width: "100%", padding: "8.5px 14px", borderRadius: "4px", borderColor: "rgba(0, 0, 0, 0.23)" }}
                value={notificationContent}
                onChange={handleChangeNotificationContent}
              />
            </FormControl>
            <Button onClick={handleClickSendGift}>Gửi quà &amp; Đóng băng số dư</Button>

            {/* Toggle Freeze Status Form */}
            <FormControl fullWidth>
              <Typography>Trạng thái đóng băng</Typography>
              <Select
                labelId="select-frozen"
                id="select-frozen-option"
                label="Frozen Status"
                input={<OptionMenu />}
                value={isFrozen}
                onChange={handleChangeIsFrozen}
              >
                <OptionMenuItem value={false}>Hoạt động</OptionMenuItem>
                <OptionMenuItem value={true}>Đóng băng</OptionMenuItem>
              </Select>
            </FormControl>
            <Button onClick={handleClickToggleFreeze}>Cập nhật đóng băng</Button>
          </>
        )}
      </Box>
    </>
  );
};
export default DetailedUser;
