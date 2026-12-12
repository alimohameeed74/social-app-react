import axios from "axios";
import { API_URL } from "../../../../shared/consts/Constants";

export async function getReplies(postId, commentId) {
  return await axios.request({
    method: "GET",
    url: `${API_URL}/posts/${postId}/comments/${commentId}/replies?page=1&limit=10`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
  });
}
export async function createReply(postId, commentId, data) {
  return await axios.request({
    method: "POST",
    url: `${API_URL}/posts/${postId}/comments/${commentId}/replies`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
    data,
  });
}
