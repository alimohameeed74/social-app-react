import axios from "axios";
import { API_URL } from "../../../../shared/consts/Constants";

export async function getProfile(id) {
  return await axios.request({
    method: "GET",
    url: `${API_URL}/users/${id ? `${id}/profile` : "profile-data"}`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
  });
}
