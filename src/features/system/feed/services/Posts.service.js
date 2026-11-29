import axios from "axios";
import { API_URL } from "../../../../shared/consts/Constants";

export async function getAllPosts() {
  return await axios.request({
    method: "GET",
    url: `${API_URL}/posts`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
  });
}
export async function getSinglePost(id) {
  return await axios.request({
    method: "GET",
    url: `${API_URL}/posts/${id}`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
  });
}
