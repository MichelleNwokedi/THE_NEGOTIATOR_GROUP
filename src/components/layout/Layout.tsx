import { Outlet } from "react-router-dom";
import Nav from "./Nav";
import Footer from "./Footer";
import FloatingActions from "../FloatingActions";

export default function Layout() {
  return (
    <>
      <Nav />
      <Outlet />
      <Footer />
      <FloatingActions />
    </>
  );
}
