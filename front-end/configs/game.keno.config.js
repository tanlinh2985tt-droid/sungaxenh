export const TINH_TRANG_GAME = {
  DANG_CHO: "dangCho",
  DANG_QUAY: "dangQuay",
  DANG_TRA_THUONG: "dangTraThuong",
  HOAN_TAT: "hoanTat",
};
export const STATUS_BET_GAME = {
  DANG_CHO: "dangCho",
  THANG: "thang",
  THUA: "thua",
};

export const LOAI_CUOC = [
  {
    tenCuoc: "NHẬP",
    loaiCuoc: "C",
  },
  {
    tenCuoc: "XUẤT",
    loaiCuoc: "L",
  },
];
// Mức điểm cược: chuyển từ tiền sang điểm (1,000 = 1 điểm)
export const MUC_TIEN_CUOC = [20000, 50000, 80000, 200000, 500000, 1000000,]; // Tương ứng 20, 50, 80, 200, 500, 1000 điểm
export const LOAI_BI = [1,];

export const GAME_HISTORY_PAGE_SIZE = 20;
export const USER_BET_GAME_HISTORY_PAGE_SIZE = 20;
