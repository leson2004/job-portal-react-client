import { request } from "../configs/request";
import type { ApiResponse } from "../types/api";
import type { DashBoardStats } from "../types/DashboardStats";
import type { Job } from "../types/Job";

const apiJobs = "api/jobs";
export const getAllJobs = async (): Promise<ApiResponse<Job[]>> => {
  const res = await request.get<ApiResponse<Job[]>>(`${apiJobs}/list`);
  return res.data;
};
export const getDashboardStats = async (): Promise<
  ApiResponse<DashBoardStats>
> => {
  const res = await request.get<ApiResponse<DashBoardStats>>(
    `${apiJobs}/dashboard-stats`,
  );
  return res.data;
};
