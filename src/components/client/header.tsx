import { Link, useNavigate } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import type { MenuProps } from "antd";
import { Avatar, Button, Dropdown, message, Space, Tooltip } from "antd";

import { useState } from "react";
import fakeAvt from "../../assets/images/dashboard-item.webp";
const Header = () => {
  const [user, setUser] = useState(false);
  const userMenuItems: MenuProps["items"] = [
    {
      label: "1st menu item",
      key: "1",
    },
    {
      label: "2nd menu item",
      key: "2",
    },
    {
      label: "3rd menu item",
      key: "3",
    },
    {
      label: "Đăng xuất",
      key: "4",
      onClick: () => {
        alert("Đăng xuất thành công");
      },
    },
  ];
  return (
    <>
      <header className="w-full h-[72px] flex items-center justify-between px-8 shadow bg-white ">
        <div className=" flex items-center gap-4 ">
          <a href="/">
            <img src={logo} alt="logo" className=" h-[72px] object-contain" />
          </a>
          <nav className=" flex ml-4  items-center gap-6 text-sm text-gray-700">
            <a
              href=""
              className="hover:text-green-600 font-bold flex items-center gap-1 cursor-pointer"
            >
              Tạo CV
            </a>
            <a
              href=""
              className="hover:text-green-600 font-bold flex items-center gap-1 cursor-pointer"
            >
              Cẩm nang nghề nghiệp
            </a>
          </nav>
        </div>
        {user ? (
          <>
            <Dropdown menu={{ items: userMenuItems }}>
              <div className="flex items-center cursor-pointer gap-2">
                <Avatar
                  // icon={<UserOutlined />}
                  className="bg-green-500 flex items-center justify-center"
                  size="large"
                  src={fakeAvt}
                />
                <div className="hidden md:block">
                  <span className="text-sm font-medium">Người dùng</span>
                  {/* <DownOutlined className="text-xs ml-1" /> */}
                </div>
              </div>
            </Dropdown>
          </>
        ) : (
          <div className="flex items-center ">
            <button className="text-green-500 inline-block border-1 border-solid border-green-500 rounded-2xl py-1 px-3 font-medium hover:bg-green-500 hover:text-white">
              Đăng ký{" "}
            </button>
            <button className="bg-green-500 hover:bg-white hover:text-green-500 inline-block ml-2 text-white border-1 border-solid border-green-500 rounded-2xl py-1 px-3 font-medium ">
              Đăng nhập{" "}
            </button>
          </div>
        )}
      </header>
    </>
  );
};
export default Header;
