import React from "react";
import Navbar from "../components/common/Navbar";
import Hero from "../components/homeComponents/Hero";
import Features from "../components/homeComponents/Features";
import AboutUs from "../components/homeComponents/AboutUs";
import Reviews from "../components/homeComponents/Reviews";
import useAuth from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

const HomePage = () => {
  const { token } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (token) {
      navigate("/dashboard");
    }
  }, [token]);

  return (
    <div>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <AboutUs />
        <Reviews />
      </main>
    </div>
  );
};

export default HomePage;
