import React from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage";
import About from "./pages/About";
import Register from "./pages/Register";
import Login from "./pages/Login";
import useAuth from "./hooks/useAuth";
import { jwtDecode } from "jwt-decode";
import AppLayout from "./layouts/AppLayout";
import Dashboard from "./pages/Dashboard";
import AddTrip from "./pages/trip/AddTrip";
import Trips from "./pages/trip/Trips";
import TripDetails from "./pages/trip/TripDetails";
import EditTrip from "./pages/trip/EditTrip";
import Baggage from "./pages/baggage/Baggage";
import BaggageDetails from "./pages/baggage/BaggageDetails";
import AcceptInvite from "./pages/trip/AcceptInvite";

const App = () => {
  const { token, onLogout } = useAuth();

  const ProtectedRoutes = () => {
    const decodedToken = token ? jwtDecode(token) : null;
    const userId = decodedToken.userId;

    if (!token || !userId) {
      onLogout();
      return <Navigate to="/login" />;
    }

    if (decodedToken && decodedToken.exp) {
      const currentDate = Date.now() / 1000;

      if (currentDate > decodedToken.exp) {
        onLogout();
        return <Navigate to="/login" />;
      }
    }

    return <AppLayout />;
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<About />} />

        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        <Route element={<ProtectedRoutes />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/trips/add" element={<AddTrip />} />
          <Route path="/trips" element={<Trips />} />
          <Route path="/trips/:id" element={<TripDetails />} />
          <Route path="/trips/:id/edit" element={<EditTrip />} />
          <Route path="/baggage" element={<Baggage />} />
          <Route path="/baggage/:id" element={<BaggageDetails />} />

          <Route
            path="/trips/:tripId/invitations/:userId"
            element={<AcceptInvite />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
