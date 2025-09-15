var numeral = require("numeral");

const convertMoney = (money = 0) => {
  // Chuyển đổi từ số tiền sang điểm (1,000 = 1 điểm)
  const points = money / 100000;
  return `${numeral(points).format(",")} điểm`;
};
module.exports = { convertMoney };
