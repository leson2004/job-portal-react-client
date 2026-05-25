import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import type { ICategory } from "../../types/Category";
import { getAllCategory } from "../../service/industryService";

function CardCategory() {
  const [dataCategory, setDataCategory] = useState<ICategory[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await getAllCategory();
        if (res.metadata) setDataCategory(res.metadata);
      } catch (error) {
        console.log(error);
      }
    };
    fetchData();
  }, []);

  return (
    <section className="mt-10 mb-8">
      <div className="text-center mb-6">
        <h2 className="text-2xl md:text-3xl font-bold text-green-500">
          Top ngành nghề nổi bật
        </h2>
        <p className="mt-2 text-sm md:text-base text-gray-500">
          Khám phá các lĩnh vực đang tuyển dụng nhiều nhất hiện nay.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {dataCategory.map((item) => (
          <Link to={`/search?category=${item._id}`}>
            <div className="w-full h-full flex items-center justify-center">
              <motion.div
                className="w-full  min-h-[180px] bg-gray-50 rounded-2xl flex flex-col items-center justify-center gap-4 shadow-sm cursor-pointer"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35 }}
                whileHover={{
                  y: -4,
                  scale: 1.03,
                  boxShadow: "0 14px 35px rgba(0,0,0,0.08)",
                }}
              >
                {/* Icon */}
                <div className="w-19 h-19 rounded-2xl bg-[#00b14f] flex items-center justify-center relative overflow-hidden">
                  <img
                    src={`${import.meta.env.VITE_API_URL}/uploads/industries/${item.image}`}
                  />
                </div>

                {/* Text */}
                <div className="text-center px-3">
                  <p className="text-sm font-semibold text-gray-900 mb-1">
                    {item.name}
                  </p>
                  <p className="text-xs font-medium text-[#00b14f]">
                    {item.jobCount} việc làm
                  </p>
                </div>
              </motion.div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default CardCategory;
