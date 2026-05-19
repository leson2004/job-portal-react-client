import { apiClient } from "../configs/axiosClient";
import { request } from "../configs/request";
import type { ApiResponse, IAccount } from "../types/api";
import type { User } from "../types/User";

const apiUser = "/api/users";
export const requestRefreshToken = async (): Promise<ApiResponse<any>> => {
  const res = await request.get(`${apiUser}/refresh-token`);
  return res.data;
};
// export const apiUserLogin = (email: string, password: string) => {
//   const res = request.post<ApiResponse<User>>(`${apiUser}/login`, {
//     email,
//     password,
//   });
//   return res.data;
// };
export const apiUserLogin = async (
  email: string,
  password: string,
): Promise<ApiResponse<User>> => {
  const res = await request.post<ApiResponse<User>>(`${apiUser}/login`, {
    email,
    password,
  });

  return res.data;
};
export const apiLoginGoogle = async (
  token: string,
): Promise<ApiResponse<any>> => {
  const res = await request.post<ApiResponse<any>>(`${apiUser}/login-google`, {
    token,
  });
  return res.data;
};

export const apiAuthUser = async (): Promise<ApiResponse<User>> => {
  const res = await apiClient.get<ApiResponse<User>>(`${apiUser}/auth`);
  return res.data;
};
export const apiRegister = async (data: {
  fullName: string;
  email: string;
  password: string;
}): Promise<ApiResponse<any>> => {
  const res = await request.post<ApiResponse<any>>(`${apiUser}/register`, data);
  return res.data;
};
