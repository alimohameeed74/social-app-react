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
