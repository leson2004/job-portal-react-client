import { Input } from "antd";

import banner1 from "../../assets/images/banner1.png";
import banner2 from "../../assets/images/banner2.png";
const Banner = () => {
  return (
    <div className="h-[400px] bg-gradient-to-t from-green-600 to-green-800 overflow-hidden relative">
      {/* banner trái */}
      <div className="absolute top-0 left-0 w-[20%] h-full">
        <img
          src={banner2}
          alt="Banner 2"
          className=" w-full h-full object-cover"
        />
      </div>
      <div className="absolute top-0 right-0 w-[20%] h-full">
        <img
          src={banner1}
          alt="Banner 1"
          className=" w-full h-full object-cover"
        />
      </div>
      {/* nội dung tìm kiếm  */}
      <div className=" relative z-10 h-full flex justify-center items-center">
        <div className="max-w-5xl w-full px-6 text-center">
          <div className="text-3xl md:text-4xl font-bold mb-3 leading-snug">
            Khám phá hàng ngàn việc làm phù hợp với bạn
          </div>
          <div className="text-sm md:text-base text-white/90 mb-8">
            nhập từ khóa vị trí, kỹ năng hoặc công ty để bắt đầu hành trình sự
            nghiệp ước mơ
          </div>
          <div className="max-w-3xl mx-auto bg-white rounded-full shadow-xl p-1 pl-4 pr-1 flex items-center gap-2">
            <div className="flex flex-col md:flex-row flex-1 md:items-center md:gap-3">
              <Input
                placeholder="Nhập từ khóa..."
                bordered={false}
                className="text-sm md:text-base py-1 md:py-2 focus:shadow-none"
              />
              <button className="bg-[#00b14f] hover:bg-[#009944] border-none px-6 md:px-8 h-10 md:h-11 rounded-full text-sm md:text-base font-medium whitespace-nowrap">
                tìm kiếm
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Banner;
