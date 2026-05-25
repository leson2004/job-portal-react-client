import Header from "../components/client/header";
import Banner from "../components/layouts/banner";
import CardBody from "../components/layouts/CardBody";
import CardCategory from "../components/layouts/CardCategory";
import DashBoardHome from "../components/layouts/DashboardHome";
import Footer from "../components/layouts/Footer";

const HomeLayout = () => {
  return (
    <>
      <header>
        <Header />
      </header>
      <main>
        <Banner />
        <div className="w-7xl mx-auto ">
          <CardBody />
          <CardCategory />
          <DashBoardHome />
        </div>
      </main>
      <footer>
        <Footer />
      </footer>
    </>
  );
};
export default HomeLayout;
