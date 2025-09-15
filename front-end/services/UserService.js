import api from "@/configs/axios";

class UserService {
  static getDetailedInformation = async () => {
    const result = await api.get(`/v1/nguoidung`);
    return result;
  };
  static markGiftAsSeen = async () => {
    const res = await api.post("/v1/nguoidung/mark-gift-seen");
    return res;
  };
}
export default UserService;
