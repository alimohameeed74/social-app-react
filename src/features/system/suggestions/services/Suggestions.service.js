import axios from "axios";
import { API_URL } from "../../../../shared/consts/Constants";

export async function getSuggestions(counter) {
  return await axios.request({
    method: "GET",
    url: `${API_URL}/users/suggestions?limit=${counter}`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
  });
}

export async function followUnfollowUser(userId) {
  return await axios.request({
    url: `${API_URL}/users/${userId}/follow`,
    method: "PUT",
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
  });
}
