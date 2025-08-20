import React from "react";
import { Route, Routes } from "react-router";
import Home from "../pages/Home";
import About from "../pages/About";
import MainLayout from "../Layout/MainLayout";
import Shop from "../pages/Shop";
import Login from "../pages/Login";

const AppRoutes = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="shop" element={<Shop />} />
        <Route path="*" element={<h1>Route Not found</h1>} />
        {/* <Route path="login" element={<Login/>}/> */}
      </Route>
    </Routes>
  );
};

export default AppRoutes;
