import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Crown } from "lucide-react";

import type { Job } from "../../types/Job";
import { getAllJobs } from "../../service/jobService";
import fakeImg from "../../assets/images/dashboard-item.webp";

const CardBody = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  useEffect(() => {
    const fetchJobs = async () => {
      const res = await getAllJobs();
      if (res.metadata) {
        setJobs(res.metadata);
      }
    };
    fetchJobs();
  }, []);
  return (
    <div className="w-7xl mx-auto text-center">
      <div className="text-3xl md:text-4xl font-bold mt-8 text-green-700">
        Việc làm tốt nhất{" "}
      </div>
      <p className="text-sm md:text-base mt-3 text-gray-400">
        Gợi ý những việc làm hấp dẫn, phù hợp với mong muốn và năng lực của bạn
      </p>
      {/* card job */}
      <div>
        <div className=" grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
          {jobs.map((job) => (
            <motion.div
              className={`relative flex items-center gap-4 p-4 rounded-2xl shadow-sm cursor-pointer ${
                job.isBoosted
                  ? "bg-gradient-to-r from-orange-50 to-yellow-50 border-2 border-orange-300 shadow-orange-100"
                  : "bg-white border border-gray-100"
              }`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              whileHover={{
                y: -4,
                scale: 1.01,
                boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
              }}
            >
              {/* TOP Badge */}
              {job.isBoosted && (
                <div className="absolute -top-2 -right-2 flex items-center gap-1 px-2 py-1 bg-gradient-to-r from-orange-500 to-yellow-500 text-white text-xs font-bold rounded-full shadow-md">
                  <Crown size={12} />
                  TOP
                </div>
              )}

              {/* Logo */}
              <div
                className={`flex-shrink-0 w-14 h-14 rounded-xl overflow-hidden flex items-center justify-center bg-white ${
                  job.isBoosted
                    ? "border-2 border-orange-200"
                    : "border border-gray-100"
                }`}
              >
                <img
                  src={`${import.meta.env.VITE_API_URL}/uploads/logo/${job.companyId}`}
                  alt="logo"
                  className="w-full h-full object-contain"
                />
              </div>

              {/* Nội dung chính */}
              <div className="flex-1 min-w-0">
                <Link to={`/detail/${job._id}`}>
                  <h2
                    className={`text-sm font-semibold leading-snug line-clamp-2 ${
                      job.isBoosted ? "text-orange-800" : "text-gray-900"
                    }`}
                  >
                    {job.title}
                  </h2>
                </Link>
                {/* <p className="mt-1 text-[11px] font-medium tracking-wide text-gray-400 uppercase">
                  {job.company}
                </p> */}

                <div className="mt-3 flex flex-wrap gap-2">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      job.isBoosted
                        ? "bg-orange-100 text-orange-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {job.salaryMin.toLocaleString()} -{" "}
                    {job.salaryMax.toLocaleString()}
                  </span>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium ${
                      job.isBoosted
                        ? "bg-orange-100 text-orange-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {job.location}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default CardBody;
