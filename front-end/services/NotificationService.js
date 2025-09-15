import api from "@/configs/axios";
class NotificationService {
  static getDetailedNotification = async ({ id }) => {
    const res = await api.get(`/v1/thongbao/${id}`);
    return res;
  };
  static getListNotifications = async ({ pageSize, page }) => {
    const res = await api.get(`/v1/thongbao?results=${pageSize}&page=${page}`);
    return res;
  };
  static getUnreadGift = async () => {
    const res = await api.get(`/v1/thongbao/gift/unread`);
    return res;
  };
  static markGiftRead = async ({ notificationId }) => {
    const res = await api.post(`/v1/thongbao/gift/read`, { notificationId });
    return res;
  };
}

export default NotificationService;
