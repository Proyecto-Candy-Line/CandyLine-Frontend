import React, { useEffect } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Outlet, useNavigate } from "react-router-dom";
import AuthUser from "../pageauth/AuthUser";

const LayoutSeller = () => {
  const { getRole } = AuthUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (getRole() != "vendedor") {
      navigate("/");
    }
  }, []);

  return (
    <div>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};

export default LayoutSeller;