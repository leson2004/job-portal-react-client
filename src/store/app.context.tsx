import React, {
  createContext,
  use,
  useContext,
  useEffect,
  useState,
} from "react";
import type { User } from "../types/User";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { toast } from "react-toastify";
import { AxiosError } from "axios";
import cookies from "js-cookie";

import { apiAuthUser } from "../service/userService";

interface IStateContext {
  dataUser: User | null;
}

export const StateContext = createContext<null | IStateContext>(null);

type ContextProviderProps = {
  children: React.ReactNode;
};

export const ContextProvider = ({ children }: ContextProviderProps) => {
  const [dataUser, setDataUser] = useState<User | null>(null);
  console.log("dataUser in ContextProvider:", dataUser); // Debug: Kiểm tra dataUser có được cập nhật không
  const fetchAuthUser = async () => {
    try {
      const res = await apiAuthUser();
      setDataUser(res?.metadata || null);
      // if (res.metadata) {
      //   console.log("Authenticated user data:", res.metadata); // Debug: Kiểm tra dữ liệu người dùng được trả về từ API
      //   setDataUser(res.metadata);
      // }
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data?.message || "Lỗi server");
      } else {
        toast.error("Có lỗi xảy ra");
      }
    }
  };
  useEffect(() => {
    const token = cookies.get("loggedIn");
    console.log("Token from cookies:", token); // Debug: Kiểm tra token có tồn tại không
    if (!token) {
      return;
    }
    fetchAuthUser();
  }, []);
  return (
    <StateContext.Provider value={{ dataUser }}>
      {children}
      <ToastContainer />
    </StateContext.Provider>
  );
};

// lấy data từ context để sử dụng trong component khác
export const dataAppContext = (): IStateContext => {
  const context = useContext(StateContext);
  if (!context) {
    throw new Error("useStateContext must be used within a ContextProvider");
  }
  return context;
};
