
import React from 'react';
import Navbar from '../../Components/Navbar';
import Sidebar from '../../Components/hotelOwner/Sidebar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className='flex flex-col h-screen'>
      <Navbar/>
      <div className='flex h-full'>
        <Sidebar/>
        <div className='flex-1 p-4 pt-24 md:px-10 md:pt-24 h-full overflow-y-auto'>
            <Outlet/>
        </div>
      </div>
    </div>
  );
}

export default Layout;