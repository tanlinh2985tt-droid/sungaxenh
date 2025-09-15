import Modal from "@/components/homePage/Modal";
import { Typography } from "@mui/material";
import { memo } from "react";
const HuongDan = ({ isModal, setIsModal }) => {
  return (
    <>
      <Modal isModal={isModal} setIsModal={setIsModal} title={"Hướng dẫn về thao tác"}>
        <Typography>
         Tất cả các số liệu và tài liệu tài chính mà một Hệ thống thông tin kế toán (AIS) thu thập, xử lý, lưu trữ và báo cáo, 
         phục vụ cho việc ra quyết định của doanh nghiệp và các bên liên quan.
        </Typography>
        <Typography>
         Dữ liệu này cần đảm bảo tính đầy đủ, chính xác và phù hợp để trở nên hữu ích cho các báo cáo tài chính và quản lý hoạt động
         kinh doanh. 
        </Typography>
        <Typography>Ví dụ: Dữ liệu tài chính: Như thông tin về thuế, sổ cái chung, và các báo cáo tài chính khác.  </Typography>
        <Typography>Mục đích của dữ liệu thông tin kế toán: Lưu trữ, Xử lý và phân tích, báo cáo, Hỗ trợ ra quyết định.</Typography>
      </Modal>
    </>
  );
};
export default memo(HuongDan);
