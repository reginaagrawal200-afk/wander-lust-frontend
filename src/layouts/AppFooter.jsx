import React from "react";
import { Link } from "react-router-dom";

const AppFooter = () => {
  return (
    <footer className="bg-amber-100 text-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h2 className="text-2xl font-bold text-orange-800 mb-3">
              WanderLust
            </h2>
            <p className="text-sm text-gray-600">
              Make every journey memorable. Explore more, worry less.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link to="/dashboard">Dashboard</Link>
              </li>
              <li>
                <Link to="/trips">My Trips</Link>
              </li>
              <li>
                <Link to="/baggage">Baggage</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Support</h3>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="/contact">Contact</Link>
              </li>
              <li>
                <Link to="/privacy">Privacy Policy</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-amber-300 mt-8 pt-5 text-center">
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} WanderLust. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default AppFooter;
