import { NumericFormat } from "react-number-format";

// Hiển thị điểm thay vì tiền: 1,000 = 1 điểm
const convertMoney = (num = 0) => {
  const points = num / 1;
  // Format với dấu phẩy ngăn cách hàng nghìn
  return `${new Intl.NumberFormat("vi-VN").format(points)} điểm`;
};
export default convertMoney;

export const convertJSXMoney = (money = 1000) => {
  const points = money / 1;
  return (
    <>
      <NumericFormat value={points} displayType="text" allowLeadingZeros thousandSeparator="," /> điểm
    </>
  );
};
export const isNumeric = (value) => {
  return /^-?\d+$/.test(value);
};
