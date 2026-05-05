import Login from "./components/auth/login";
import Header from "./components/client/header";

const App = () => {
  return (
    <>
      <Header></Header>
      <div className="container mx-auto flex items-center justify-center h-[calc(100vh-72px)]">
        <Login />
      </div>
    </>
  );
};
export default App;
