import axios from "axios";
import { API_URL } from "../../../../shared/consts/Constants";

export async function getNotifications() {
  return await axios.request({
    method: "GET",
    url: `${API_URL}/notifications?unread=false&page=1&limit=30`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
  });
}

export async function markAllAsRead() {
  return await axios.request({
    method: "PATCH",
    url: `${API_URL}/notifications/read-all`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
  });
}

export async function markNotificationAsRead(id) {
  return await axios.request({
    method: "PATCH",
    url: `${API_URL}/notifications/${id}/read`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
  });
}
