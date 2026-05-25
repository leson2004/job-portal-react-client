import { request } from "../configs/request";
import type { ApiResponse } from "../types/api";
import type { ICategory } from "../types/Category";
const apiIndustries = "/api/industries";
export const getAllCategory = async (): Promise<ApiResponse<ICategory[]>> => {
  const res = await request.get<ApiResponse<ICategory[]>>(
    `${apiIndustries}/list`,
  );
  return res.data;
};
