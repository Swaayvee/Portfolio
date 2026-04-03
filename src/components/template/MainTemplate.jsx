import React from "react";
import Header from "../organism/Header";
import Footer from "../organism/Footer";

const MainTemplate = ({ children }) => {
  return (
    <div className="bg-neutral-950 text-neutral-100 min-h-screen w-full flex flex-col selection:bg-blue-500/30">
      <Header />
      
      <main className="pt-[100px] flex-1 w-full">
        {children}
      </main>

      <Footer />
    </div>
  );
};

export default MainTemplate;
