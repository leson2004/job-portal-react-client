export interface DashBoardStats {
  stats: {
    jobsLast24h: number;
    totalActiveJobs: number;
    companiesHiring: number;
  };
  recentJobs: {
    _id: string;
    title: string;
    location: string;
    logo: string;
    company: string;
    deadline: string;
    salaryMin: string;
    salaryMax: string;
  }[];
  demandByCategory: { name: string; value: number }[];
  growthData: { date: string; value: number }[];
}
