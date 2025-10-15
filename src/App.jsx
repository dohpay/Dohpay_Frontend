import { BrowserRouter, Routes, Route, Router, useLocation } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import Header from "./components/Header";
import Footer from "./components/Footer";
import ScrollToTop from "./components/SrollToTop";
import Home from "./pages/Home";
import About from "./pages/About";
import Projects from "./pages/Projects";
import Contact from "./pages/Contact";
import Careers from "./pages/Careers";
import Apply from "./pages/Apply";
import Quote from "./pages/Quote";
import AdminLogin from "./pages/AdminLogin";
import QuotesPage from "./pages/admin/QuotesPage";
import MessagesPage from "./pages/admin/MessagesPage";
import ApplicationsPage from "./pages/admin/ApplicationsPage";
import DashboardLayout from "./pages/admin/DashboardLayout";

function App() {
  const location = useLocation();

  // Hide header & footer on all admin dashboard routes
  const isAdminDashboard = location.pathname.startsWith("/admin/dashboard");

  return (
    <div className="flex flex-col min-h-screen">
      {!isAdminDashboard && <Header />}
         <ScrollToTop/>
      <Routes>
        
        {/* Public Pages */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contacts" element={<Contact />} />
        <Route path="/careers" element={<Careers />} />
        <Route path="/apply" element={<Apply />} />
        <Route path="/getquote" element={<Quote />} />
       


        {/* Admin Login */}
        <Route path="/admin" element={<AdminLogin />} />


        {/* Admin Dashboard (no header/footer) */}
        <Route path="/admin/dashboard" element={<DashboardLayout />}>
          <Route index element={<QuotesPage />} />      {/* default page */}
          <Route path="quotes" element={<QuotesPage />} />
          <Route path="messages" element={<MessagesPage />} />
          <Route path="applications" element={<ApplicationsPage />} />
        </Route>
      </Routes>

      {!isAdminDashboard && <Footer />}

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
}

// Wrap with BrowserRouter here so useLocation works
export default function AppWrapper() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}
