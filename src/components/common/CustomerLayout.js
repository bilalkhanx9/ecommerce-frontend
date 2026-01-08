import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import CategoryNavbar from './CategoryNavbar';

const CustomerLayout = () => {
  return (
    <div>
      <Navbar />
      <CategoryNavbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
};

export default CustomerLayout;

