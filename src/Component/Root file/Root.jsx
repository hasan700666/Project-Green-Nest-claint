import React, { useEffect } from "react";
import Header from "./Header";
import { Outlet } from "react-router";
import Footer from "./Footer";
import ScrollToTop from "../ScrollToTop";

const Root = () => {
  return (
    <>
      <Header></Header>
      <ScrollToTop></ScrollToTop>
      <Outlet></Outlet>
      <Footer></Footer>
    </>
  );
};

export default Root;
