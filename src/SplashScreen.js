import React, { useEffect } from "react";

export default function SplashScreen({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish(); // Hide splash after 3 sec
    }, 3000);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <img
        src="/logo.png" // make sure logo is in public/logo.png
        alt="NAVIGO Logo"
        className="w-64 h-64 animate-fadeIn"
      />
    </div>
  );
}
