import axios from "axios";
import { API_URL } from "../../../shared/consts/Constants";

export async function signin(data) {
  return await axios.request({
    method: "POST",
    url: `${API_URL}/users/signin`,
    data: data,
  });
}
export async function signup(data) {
  return await axios.request({
    method: "POST",
    url: `${API_URL}/users/signup`,
    data: data,
  });
}

// changepassword(){}
