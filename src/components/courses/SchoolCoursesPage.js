// import Link from "next/link";
// import Image from "next/image";
import { ArrowRight, ArrowLeft } from "lucide-react";

// import { Button } from "@/components/ui/button";
// import { Card, Card.Body } from "@/components/ui/card";
import { Button, Card, Container } from "react-bootstrap";
import { Link } from "react-router-dom";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

// School tuition courses data
const schoolCourses = [
  {
    id: "10th-standard",
    title: "10th Standard",
    description:
      "Comprehensive tuition for 10th standard students across all boards.",
    image:
      "https://i.pinimg.com/736x/f5/1d/f8/f51df8c6a4f7f8657acabcf8ba5275fe.jpg",
  },
  {
    id: "11th-standard",
    title: "11th Standard",
    description:
      "Specialized tuition for 11th standard students with focus on foundation building.",
    image:
      "https://i.pinimg.com/736x/97/be/8e/97be8e7465e6b6e4c2a9f7cff369ac5a.jpg",
  },
  {
    id: "12th-standard",
    title: "12th Standard",
    description:
      "Intensive coaching for 12th standard students with focus on board exams and entrance preparations.",
    image:
      "https://i.pinimg.com/736x/03/bb/85/03bb85264c56746a55deae99ce322fc7.jpg",
  },
];

export default function SchoolCoursesPage() {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
    AOS.refresh();
  }, []);
  return (
    <main className="flex-1 overflow-hidden">
      {/* Hero Section */}
      {/* <section className="bg-blue-600 text-white py-16"> */}
      <section className="bg-gradient-to-r from-lime-400 via-green-500 to-green-700 text-white py-5">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col items-start">
            <div
              className="flex items-center text-blue-100 mb-2"
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <Link to="/courses" className="hover:text-white">
                Courses
              </Link>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="mx-2"
              >
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
              <span>School Tuition</span>
            </div>
            <h1
              className="text-3xl md:text-4xl lg:text-5xl font-bold"
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay="200"
            >
              School Tuition
            </h1>
            <p
              className="text-blue-100 mt-4 max-w-[800px]"
              data-aos="fade-left"
              data-aos-duration="800"
              data-aos-delay="400"
            >
              Our school tuition programs are designed to help students excel in
              their academic pursuits across all boards.
            </p>
          </div>
        </div>
      </section>

      {/* Category Description */}
      <section className="py-12">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div data-aos="fade-left" data-aos-duration="800">
              <h2 className="text-2xl font-bold mb-4 text-blue-700">
                About Our School Tuition
              </h2>
              <p className="text-slate-700 mb-4">
                Our school tuition programs are designed to help students excel
                in their academic pursuits. We offer tuition for 10th, 11th, and
                12th standard students across all boards including State Board,
                CBSE, and ICSE.
              </p>
              <p className="text-slate-700">
                At Excellence Academy, our experienced faculty ensures students
                develop a strong foundation in all subjects. We focus on
                conceptual clarity, problem-solving skills, and exam preparation
                to help students achieve their academic goals.
              </p>
            </div>
            <div
              className="relative h-[300px] rounded-lg overflow-hidden"
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <img
                src="https://i.pinimg.com/736x/88/7a/21/887a2127dabafa98ca50ba4820d12a26.jpg"
                alt="School Tuition"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      {/* <section className="py-12 bg-slate-50">
        <div className="container px-4 md:px-6 mx-auto">
          <h2 className="text-2xl font-bold mb-8 text-blue-700">
            Our School Tuition Programs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {schoolCourses.map((course) => (
              <Card
                key={course.id}
                className="border-none shadow-md overflow-hidden"
              >
                <div className="h-48 flex justify-center items-center bg-gray-600 text-white">
                  <h3 className="text-xl font-bold text-center px-4">
                    {course.title}
                  </h3>
                </div>
                <Card.Body className="pt-4">
                  <p className="text-slate-700 mb-4">{course.description}</p>
                  <Link to={`/courses/school/${course.id}`}>
                    <Button variant="outline-primary" className="w-100">
                      View Details
                    </Button>
                  </Link>
                </Card.Body>
              </Card>
            ))}
          </div>
        </div>
      </section> */}
      <section className="py-12 bg-slate-50">
        <div
          className="container px-4 md:px-6 mx-auto"
          data-aos="fade-down"
          data-aos-duration="800"
        >
          <h2 className="text-2xl font-bold mb-8 text-blue-700">
            Our School Tuition Programs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {schoolCourses.map((course, index) => (
              <Card
                key={course.id}
                className="border-none shadow-md overflow-hidden"
                data-aos={index % 2 === 0 ? "fade-left" : "fade-right"}
                data-aos-duration="800"
                data-aos-delay={index * 100}
              >
                {/* <div className="h-48 flex justify-center items-center bg-gray-600 text-white">
                  <h3 className="text-xl font-bold text-center px-4">
                    {course.title}
                  </h3>
                </div> */}
                <div
                  className="position-relative"
                  style={{
                    height: 192,
                    backgroundColor: "#1e40af" /* blue-700 */,
                  }}
                >
                  {/* Background Image */}
                  <img
                    src={course.image}
                    alt={course.title}
                    style={{
                      objectFit: "cover",
                      width: "100%",
                      height: "100%",
                    }}
                  />
                  {/* Dark Overlay */}
                  <div
                    className="position-absolute top-0 start-0 w-100 h-100"
                    style={{ backgroundColor: "rgba(0, 0, 0, 0.4)" }}
                  ></div>
                  {/* Centered Text */}
                  <div className="position-absolute top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center">
                    <h5 className="text-white fw-bold text-center m-0 px-2">
                      {course.title}
                    </h5>
                  </div>
                </div>
                <Card.Body className="pt-4">
                  <p className="text-slate-700 mb-4">{course.description}</p>
                  <Link to={`/courses/school/${course.id}`}>
                    <Button variant="outline-primary" className="w-100">
                      View Details
                    </Button>
                  </Link>
                </Card.Body>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Boards We Cover Section */}
      <section className="py-12">
        <div className="container px-4 md:px-6 mx-auto">
          <h2
            className="text-2xl font-bold mb-8 text-blue-700 text-center"
            data-aos="fade-up"
            data-aos-duration="800"
          >
            Boards We Cover
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* <Card
              className="border-none shadow-md"
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <Card.Body className="pt-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-blue-700"
                  >
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                    <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">State Board</h3>
                <p className="text-slate-600">
                  Comprehensive tuition for Tamil Nadu State Board syllabus with
                  focus on all subjects.
                </p>
              </Card.Body>
            </Card> */}
            <Card
              className="border-none shadow-md cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:bg-blue-50"
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <Card.Body className="pt-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 transition-colors duration-300 hover:bg-blue-200">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-blue-700"
                  >
                    <path d="M22 10v6M2 10l10-5 10 5-10 5z"></path>
                    <path d="M6 12v5c3 3 9 3 12 0v-5"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2 transition-colors duration-300 hover:text-blue-700">
                  State Board
                </h3>
                <p className="text-slate-600 transition-colors duration-300 hover:text-blue-800">
                  Comprehensive tuition for Tamil Nadu State Board syllabus with
                  focus on all subjects.
                </p>
              </Card.Body>
            </Card>

            <Card
              className="border-none shadow-md cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:bg-blue-50"
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <Card.Body className="pt-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-blue-700"
                  >
                    <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                    <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">CBSE</h3>
                <p className="text-slate-600">
                  Specialized tuition for Central Board of Secondary Education
                  syllabus with expert faculty.
                </p>
              </Card.Body>
            </Card>

            <Card
              className="border-none shadow-md cursor-pointer transition-all duration-300 hover:shadow-lg hover:-translate-y-1 hover:bg-blue-50"
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <Card.Body className="pt-6 text-center">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-blue-700"
                  >
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                    <circle cx="9" cy="7" r="4"></circle>
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-semibold mb-2">ICSE</h3>
                <p className="text-slate-600">
                  Comprehensive tuition for Indian Certificate of Secondary
                  Education syllabus.
                </p>
              </Card.Body>
            </Card>
          </div>
        </div>
      </section>

      {/* Subjects We Offer Section */}
      <section className="py-12 bg-slate-50">
        <div className="container px-4 md:px-6 mx-auto">
          <h2
            className="text-2xl font-bold mb-8 text-blue-700"
            data-aos="fade-right"
            data-aos-duration="800"
          >
            Subjects We Offer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div data-aos="fade-up" data-aos-duration="800">
              <h3 className="text-xl font-semibold mb-4 text-blue-700">
                Science Stream
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-blue-600 mr-2"
                  >
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                  <span>Physics</span>
                </li>
                <li className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-blue-600 mr-2"
                  >
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                  <span>Chemistry</span>
                </li>
                <li className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-blue-600 mr-2"
                  >
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                  <span>Biology</span>
                </li>
                <li className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-blue-600 mr-2"
                  >
                    strokeLinecap="round" strokeLinejoin="round"
                    className="text-blue-600 mr-2"
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                  <span>Mathematics</span>
                </li>
              </ul>
            </div>
            <div data-aos="fade-up" data-aos-duration="800">
              <h3 className="text-xl font-semibold mb-4 text-blue-700">
                Commerce Stream
              </h3>
              <ul className="space-y-2">
                <li className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-blue-600 mr-2"
                  >
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                  <span>Accountancy</span>
                </li>
                <li className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-blue-600 mr-2"
                  >
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                  <span>Business Studies</span>
                </li>
                <li className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-blue-600 mr-2"
                  >
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                  <span>Economics</span>
                </li>
                <li className="flex items-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-blue-600 mr-2"
                  >
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                  <span>Mathematics</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Back to Courses & CTA Section */}
      {/* <section className="py-12">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <Link
              to="/courses"
              className="flex items-center text-blue-600 hover:text-blue-800 mb-4 md:mb-0"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to All Courses
            </Link>
            <Link to="/contact">
              <Button className="bg-blue-600 hover:bg-blue-700">
                Enquire About School Tuition{" "}
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section> */}

      <section className="py-5 bg-light">
        <Container>
          <div className="d-flex flex-column flex-md-row justify-content-between align-items-center">
            <Link
              to="/courses"
              className="text-primary d-flex align-items-center mb-3 mb-md-0"
              data-aos="fade-right"
              data-aos-duration="800"
            >
              <ArrowLeft className="me-2" size={16} />
              Back to All Courses
            </Link>

            <Link to="/contact" data-aos="fade-left" data-aos-duration="800">
              <Button className="bg-primary text-white d-flex align-items-center">
                Enquire About Banking Courses{" "}
                <ArrowRight className="ms-2" size={16} />
              </Button>
            </Link>
          </div>
        </Container>
      </section>
    </main>
  );
}
