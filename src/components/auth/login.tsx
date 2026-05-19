import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Checkbox, Flex, Form, Input } from "antd";
import { useNavigate, Link } from "react-router";
import { toast } from "react-toastify";
import { AxiosError } from "axios";

import { apiUserLogin, apiLoginGoogle } from "../../service/userService";

const Login = () => {
  const navigate = useNavigate();
  const handleLoginGoogle = async (tokenResponse: any): Promise<void> => {
    try {
      const token =
        tokenResponse?.credential || tokenResponse?.tokenId || tokenResponse;
      if (!token || typeof token !== "string") {
        throw new Error("Google credential token is missing or invalid");
      }
      const res = await apiLoginGoogle(token);
      toast.success(res.message);
      setTimeout(() => {
        window.location.reload();
      }, 1000);
      navigate("/");
    } catch (error) {
      console.error("Google login failed:", error);
      toast.error("Google login failed. Please try again.");
    }
  };

  const onFinish = async (values: {
    username: string;
    password: string;
  }): Promise<void> => {
    try {
      const { username, password } = values;
      const user = await apiUserLogin(username, password);
      toast.success(user.message);
      if (user.metadata?.role === "user") {
        navigate("/");
      } else if (user.metadata?.role === "admin") {
        navigate("/admin");
      } else if (user.metadata?.role === "company") {
        navigate("/company");
      }
    } catch (error: unknown) {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data?.message || "Lỗi server");
      } else {
        toast.error("Có lỗi xảy ra");
      }
    }
  };
  return (
    <div className="w-[60%] ">
      <h2>Chào mừng bạn đã quay lại </h2>
      <p>Vui lòng đăng nhập để tiếp tục</p>
      <Form
        name="login"
        initialValues={{ remember: true }}
        // style={{ maxWidth: 360 }}
        onFinish={onFinish}
      >
        <Form.Item
          name="username"
          rules={[{ required: true, message: "Please input your Username!" }]}
        >
          <Input prefix={<UserOutlined />} placeholder="Username" />
        </Form.Item>
        <Form.Item
          name="password"
          rules={[{ required: true, message: "Please input your Password!" }]}
        >
          <Input.Password
            prefix={<LockOutlined />}
            type="password"
            placeholder="Password"
          />
        </Form.Item>
        <Form.Item>
          <Flex justify="space-between" align="center">
            <Form.Item name="remember" valuePropName="checked" noStyle>
              <Checkbox>Remember me</Checkbox>
            </Form.Item>
            <a href="">Forgot password</a>
          </Flex>
        </Form.Item>

        <Form.Item>
          <Button block type="primary" htmlType="submit">
            Log in
          </Button>
          or <Link to="/register">Register now!</Link>
        </Form.Item>
      </Form>
      <GoogleOAuthProvider clientId={`${import.meta.env.VITE_CLIENT_ID}`}>
        <GoogleLogin
          onSuccess={handleLoginGoogle}
          onError={() => {
            console.log("Login Failed");
          }}
        />
      </GoogleOAuthProvider>
    </div>
  );
};
export default Login;
