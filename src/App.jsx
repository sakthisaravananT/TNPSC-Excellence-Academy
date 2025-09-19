import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./components/Header";
import Home from "./components/Home";
import "bootstrap/dist/css/bootstrap.min.css";

import Footer from "./components/Footer";
import { About } from "./components/About";
import Tnpsc from "./components/courses/Tnpsc";
import PoliceCoursesPage from "./components/courses/PoliceCoursesPage";
import BankingCoursesPage from "./components/courses/BankingCoursesPage";
import OtherCoursesPage from "./components/courses/OtherCoursesPage";
import SchoolCoursesPage from "./components/courses/SchoolCoursesPage";
import SuccessStoriesPage from "./components/SuccessStoriesPage";
import ExamDetailsPage from "./components/courses/ExamDetailsPage";
import ContactPage from "./components/ContactPage";
import EnquiryForm from "./components/EnquiryForm";
import CoursesPage from "./components/CoursesPage";
import ScrollToTop from "./components/ScrollToTop";
import AOSInit from "./components/AOSInit";

const App = () => {
  return (
    <BrowserRouter>
      {/* <AOSInit /> */}
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/courses/tnpsc" element={<Tnpsc />} />
        <Route path="/courses/police" element={<PoliceCoursesPage />} />
        <Route path="/courses/banking" element={<BankingCoursesPage />} />
        <Route path="/courses/other" element={<OtherCoursesPage />} />
        <Route path="/courses/school" element={<SchoolCoursesPage />} />
        <Route path="/success-stories" element={<SuccessStoriesPage />} />
        <Route path="/courses" element={<CoursesPage />} />

        {/* <Route path="/exams" element={<ExamDetailsPage />} /> */}
        <Route
          path="/courses/:category/:examId"
          element={<ExamDetailsPage />}
        />

        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
      <EnquiryForm />
    </BrowserRouter>
  );
};

export default App;
