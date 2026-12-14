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
export async function deletePost(id) {
  return await axios.request({
    method: "DELETE",
    url: `${API_URL}/posts/${id}`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
  });
}
export async function bookmarkPost(id) {
  return await axios.request({
    method: "PUT",
    url: `${API_URL}/posts/${id}/bookmark`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
  });
}

export async function likeUnlikePost(postId) {
  return await axios.request({
    method: "PUT",
    url: `${API_URL}/posts/${postId}/like`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
  });
}

export async function getPostLikes(postId) {
  return await axios.request({
    method: "GET",
    url: `${API_URL}/posts/${postId}/likes?page=1&limit=20`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
  });
}

export async function getUserPosts(id) {
  return await axios.request({
    method: "GET",
    url: `${API_URL}/users/${id}/posts`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
  });
}

export async function createPost(data) {
  return axios.request({
    method: "POST",
    url: `${API_URL}/posts`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
    data,
  });
}

export async function sharePost(postId, data) {
  return await axios.request({
    method: "POST",
    url: `${API_URL}/posts/${postId}/share`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
    data,
  });
}

export async function editPost(id, data) {
  return axios.request({
    method: "PUT",
    url: `${API_URL}/posts/${id}`,
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token_")}`,
    },
    data,
  });
}
