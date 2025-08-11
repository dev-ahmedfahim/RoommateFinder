import { Outlet } from "react-router";
import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

const MainLayOut = () => {
  return (
    <>
      <Navbar></Navbar>
      <div className="min-h-[calc(100vh-398px)]">
        <Outlet />
      </div>
      <Footer></Footer>
    </>
  );
};

export default MainLayOut;
