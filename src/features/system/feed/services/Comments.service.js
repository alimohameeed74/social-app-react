import axios from "axios";
import { API_URL } from "../../../../shared/consts/Constants";

export async function getComments(postId) {
  return await axios.request({
    method: "GET",
    url: `${API_URL}/posts/${postId}/comments?page=1&limit=10`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
  });
}
export async function createComment(postId, data) {
  return await axios.request({
    method: "POST",
    url: `${API_URL}/posts/${postId}/comments`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
    data: data,
  });
}
export async function deleteComment(postId, commentId) {
  return await axios.request({
    method: "DELETE",
    url: `${API_URL}/posts/${postId}/comments/${commentId}`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
  });
}
export async function likeUnlikeComment(postId, commentId) {
  return await axios.request({
    method: "PUT",
    url: `${API_URL}/posts/${postId}/comments/${commentId}/like`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
  });
}

export async function editComment(postId, commentId, data) {
  return axios.request({
    method: "PUT",
    url: `${API_URL}/posts/${postId}/comments/${commentId}`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
    data,
  });
}
