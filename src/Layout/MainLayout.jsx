import React from 'react'
import Navbar from './Navbar'
import { Outlet } from 'react-router'
import Footer from './Footer'

const MainLayout = () => {
  return (
    <div className="bg-gradient-to-t from-red-400/10 via-blue-500/10 to-violet-500/10 scroll-smooth">
      <div className="w-full max-w-7xl mx-auto ">
        <Navbar />
        <Outlet />
        <Footer />
      </div>
    </div>
  );
}

export default MainLayout