export interface Job {
  _id: string;
  companyId: string;
  title: string;
  category: string;
  location: string;
  type: string;
  salaryMin: number;
  salaryMax: number;
  salaryNegotiable: boolean;
  experience: string;
  education: string;
  skills: string;
  description: string;
  requirements: string;
  benefits: string;

  // Status
  status: string;
  deadline: Date;

  // Stats
  views: number;
  applicants: number;

  // Boost
  isBoosted: boolean;
  boostExpiry: Date;
  boostPackage: string;
}
