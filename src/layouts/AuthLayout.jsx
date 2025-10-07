import React from "react";
import Illustration from "../components/Illustration";
import Logo from "../components/Logo";

const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex">
      {/* Left Side */}
      <div className="w-1/2 bg-[#001B66] text-white flex flex-col items-center justify-center p-8">
        <div className="absolute top-6 left-6">
          <Logo />
        </div>
        <Illustration />
      </div>

      {/* Right Side */}
      <div className="w-1/2 flex items-center justify-center bg-white">
        {children}
      </div>
    </div>
  );
};

export default AuthLayout;
