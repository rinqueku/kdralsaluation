import { BrowserRouter, Routes, Route } from "react-router-dom";
import { HomePage } from "@/routes/HomePage";
import { AboutPage } from "@/routes/AboutPage";
import { ServicesPage } from "@/routes/ServicesPage";
import { ProjectsPage } from "@/routes/ProjectsPage";
import { ProjectDetailPage } from "@/routes/ProjectDetailPage";
import { TestimonialsPage } from "@/routes/TestimonialsPage";
import { ContactPage } from "@/routes/ContactPage";
import { AdminLoginPage } from "@/routes/AdminLoginPage";
import { AdminDashboardPage } from "@/routes/AdminDashboardPage";
import { AdminInquiryDetailPage } from "@/routes/AdminInquiryDetailPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:id" element={<ProjectDetailPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/admin/login" element={<AdminLoginPage />} />
        <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        <Route path="/admin/inquiries/:id" element={<AdminInquiryDetailPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
