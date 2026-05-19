import Header from "../components/client/header";
import Banner from "../components/layouts/banner";

const HomeLayout = () => {
  return (
    <>
      <header>
        <Header />
      </header>
      <main>
        <Banner />
      </main>
      HomePage
    </>
  );
};
export default HomeLayout;
