import { Outlet } from "react-router";
import Header from "../Components/Header";
import Footer from "../Components/Footer";
import { ToastContainer } from "react-toastify";

const Root = () => {
  return (
    <div className="min-h-screen max-w-7xl mx-auto flex flex-col">
      <ToastContainer />
      <Header />
      <div className="grow p-5">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default Root;
