import React from "react";
import { AppProvider } from "./context/AppContext";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import SignatureMarquee from "./components/SignatureMarquee";
import MenuSection from "./components/MenuSection";
import TodaysSpecial from "./components/TodaysSpecial";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";
import AuthModal from "./components/modals/AuthModal";
import FoodDetailModal from "./components/modals/FoodDetailModal";
import AdminPortal from "./components/modals/AdminPortal";
import Toast from "./components/Toast";

function AppContent() {
  return (
    <div className="bg-slate-100 text-slate-800 font-sans antialiased overflow-x-hidden">
      {/* Landing hero (dark background) */}
      <div
        className="relative overflow-hidden min-h-screen w-full z-10 flex flex-col bg-slate-950"
        style={{ backgroundImage: "url('/dishoom_landing_bg_clean.png')", backgroundSize: "cover", backgroundPosition: "center" }}

      >
        <div className="absolute inset-y-0 left-0 w-full lg:w-[50%] bg-gradient-to-r from-black/80 via-black/40 to-transparent z-0 pointer-events-none" />
        <Navbar />
        <HeroSection />
      </div>

      {/* Signature marquee */}
      <SignatureMarquee />

      {/* Main content sections */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <MenuSection />
        <TodaysSpecial />
        <AboutSection />
      </main>

      <Footer />

      {/* Modals & toasts */}
      <AuthModal />
      <FoodDetailModal />
      <AdminPortal />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
