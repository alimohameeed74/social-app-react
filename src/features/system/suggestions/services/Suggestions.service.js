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
