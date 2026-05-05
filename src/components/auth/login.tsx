import { GoogleLogin, GoogleOAuthProvider } from "@react-oauth/google";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { Button, Checkbox, Flex, Form, Input } from "antd";
const Login = () => {
  const handleLoginGoogle = async (tokenResponse: any): Promise<void> => {};
  const onFinish = (values: any) => {
    console.log("Received values of form: ", values);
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
          or <a href="">Register now!</a>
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
