import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export const About = () => {
  useEffect(() => {
    AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
    AOS.refresh();
  }, []);
  const facultyList = [
    {
      name: "Dr. Priya Sharma",
      designation: "TNPSC Expert",
      image:
        "https://miro.medium.com/v2/resize:fit:2400/1*r6m1-HD8jPVu1JfqbxXyLw.jpeg",
      description:
        "Former TNPSC examiner with 15+ years of teaching experience.",
    },
    {
      name: "Mr. Karthik Rajan",
      designation: "Police Exams Specialist",
      image:
        "https://www.rollingstone.com/wp-content/uploads/2022/09/Screen-Shot-2022-09-13-at-3.32.18-PM-e1663108499892.png?w=1435&h=1054&crop=1",
      description:
        "Ex-police officer with extensive knowledge of recruitment processes.",
    },
    {
      name: "Ms. Lakshmi Narayan",
      designation: "Banking Expert",
      image:
        "https://assets-global.website-files.com/641a445ff6e7791c71df89ef/646559ff95fc559ff2b166bf_Men%20Hero%20Image%20(New)-p-1600.jpg",
      description:
        "Former bank manager with expertise in banking exams preparation.",
    },
    {
      name: "Dr. Anand Kumar",
      designation: "Academic Director",
      image: "https://kccms.org/wp-content/uploads/2021/02/Karthik-Rajan.jpg",
      description:
        "PhD in Education with specialization in curriculum development.",
    },
  ];
  return (
    <div>
      <main className="flex-1 overflow-hidden">
        {/* Hero Section */}

        <section
          className="bg-gradient-to-br from-teal-700 via-cyan-600 to-blue-400 text-white py-5"
          data-aos="fade-up"
          data-aos-delay="200"
        >
          <div className="container px-4 md:px-6 mx-auto text-center">
            <h1
              className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
              data-aos="fade-up"
              data-aos-delay="300"
            >
              About Excellence Academy
            </h1>
            <p
              className="text-blue-100 max-w-[800px] mx-auto"
              data-aos="fade-up"
              data-aos-delay="400"
            >
              Empowering students to achieve their dreams through quality
              education and guidance.
            </p>
          </div>
        </section>

        {/* Academy History Section */}
        <section className="py-16">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div data-aos="fade-left" data-aos-delay="300">
                <h2 className="text-2xl md:text-3xl font-bold mb-6 text-blue-700">
                  Our History
                </h2>
                <p className="text-slate-700 mb-4">
                  Excellence Academy was established in 2010 with a vision to
                  provide quality coaching for competitive exams. What started
                  as a small institute with just 3 faculty members and 25
                  students has now grown into a premier coaching institute with
                  multiple centers across the state.
                </p>
                <p className="text-slate-700 mb-4">
                  Over the years, we have helped thousands of students achieve
                  their dreams of securing government jobs and excelling in
                  their academic pursuits. Our consistent results in various
                  competitive exams stand testimony to our commitment to quality
                  education.
                </p>
              </div>
              <div
                className="relative h-[300px] md:h-[400px] rounded-lg overflow-hidden"
                data-aos="fade-right"
                data-aos-delay="300"
              >
                <img
                  src="https://www.elkus-manfredi.com/wp-content/uploads/2018/04/RTGRAB_04small1_150dpi_WestWingAndPassage_10262-27BF.jpg"
                  alt="Academy building"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Mission & Vision Section */}
        <section className="py-16 bg-slate-50">
          <div className="container px-4 md:px-6 mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white rounded-lg shadow-md p-6 transition-transform transform hover:scale-105 hover:shadow-lg cursor-pointer">
              <h3
                className="text-2xl font-bold mb-4 text-blue-700"
                data-aos="fade-left"
                data-aos-delay="300"
              >
                Our Mission
              </h3>
              <p
                className="text-slate-700"
                data-aos="fade-left"
                data-aos-delay="300"
              >
                To provide comprehensive, quality education that empowers
                students to excel in competitive exams and academic pursuits. We
                strive to create a learning environment that fosters critical
                thinking, problem-solving abilities, and a strong foundation of
                knowledge.
              </p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 transition-transform transform hover:scale-105 hover:shadow-lg cursor-pointer">
              <h3
                className="text-2xl font-bold mb-4 text-blue-700"
                data-aos="fade-right"
                data-aos-delay="300"
              >
                Our Vision
              </h3>
              <p
                className="text-slate-700"
                data-aos="fade-right"
                data-aos-delay="300"
              >
                To be the leading coaching institute recognized for excellence
                in education, innovative teaching methodologies, and consistent
                results. We aim to expand our reach to help more students
                achieve their dreams while maintaining our commitment to quality
                and personalized attention.
              </p>
            </div>
          </div>
        </section>

        {/* Founder's Message */}
        <section className="py-16">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center text-center mb-12">
              <h2
                className="text-3xl font-bold tracking-tight mb-4"
                data-aos="fade-up"
                data-aos-delay="300"
              >
                Founder's Message
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
              <div className="md:col-span-1">
                <div
                  className="relative h-[300px] w-full max-w-[300px] mx-auto rounded-full overflow-hidden"
                  data-aos="fade-left"
                  data-aos-delay="300"
                >
                  <img
                    src="https://www.pngitem.com/pimgs/m/404-4042710_circle-profile-picture-png-transparent-png.png"
                    alt="Founder"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div
                className="md:col-span-2"
                data-aos="fade-right"
                data-aos-delay="300"
              >
                <blockquote className="text-slate-700 italic border-l-4 border-blue-600 pl-4 py-2">
                  <p className="mb-4">
                    "Education is not just about imparting knowledge but about
                    inspiring change. At Excellence Academy, we believe in
                    nurturing not just successful candidates but responsible
                    citizens who contribute meaningfully to society. Our
                    approach combines rigorous academic training with character
                    building to ensure holistic development of our students."
                  </p>
                  <footer className="text-right">
                    <p className="font-semibold text-blue-700">
                      Dr. Rajesh Kumar
                    </p>
                    <p className="text-sm text-slate-600">
                      Founder & Director, Excellence Academy
                    </p>
                  </footer>
                </blockquote>
              </div>
            </div>
          </div>
        </section>

        {/* Faculty Section */}
        {/* <section className="py-16 bg-slate-50">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight mb-4">
                Our Expert Faculty
              </h2>
              <p className="text-slate-600 max-w-[800px]">
                Learn from experienced educators with proven track records in
                competitive exams.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  name: "Dr. Priya Sharma",
                  designation: "TNPSC Expert",
                  image:
                    "/https://www.sharda.ac.in/attachments/faculty_images/Priya.jpg",
                  description:
                    "Former TNPSC examiner with 15+ years of teaching experience.",
                },
                {
                  name: "Mr. Karthik Rajan",
                  designation: "Police Exams Specialist",
                  image:
                    "https://chinmayaias.com/wp-content/uploads/2024/04/SETHUPATHI.jpg",
                  description:
                    "Ex-police officer with extensive knowledge of recruitment processes.",
                },
                {
                  name: "Ms. Lakshmi Narayan",
                  designation: "Banking Expert",
                  image: "/placeholder.svg",
                  description:
                    "Former bank manager with expertise in banking exams preparation.",
                },
                {
                  name: "Dr. Anand Kumar",
                  designation:
                    "https://profile-images.xing.com/images/5b676c1853d88718a24f6afccc29484d-1/karthik-rajan.1024x1024.jpg",
                  image: "/placeholder.svg",
                  description:
                    "PhD in Education with specialization in curriculum development.",
                },
              ].map((faculty, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg shadow-md overflow-hidden"
                >
                  <div className="relative h-[200px] w-full">
                    <img
                      src={faculty.image}
                      alt={faculty.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-semibold mb-1">
                      {faculty.name}
                    </h3>
                    <p className="text-blue-700 font-medium mb-2">
                      {faculty.designation}
                    </p>
                    <p className="text-slate-600 text-sm">
                      {faculty.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section> */}
        <section className="py-16 bg-slate-50">
          <Container>
            <div className="flex flex-col items-center text-center mb-12">
              <h2
                className="text-3xl font-bold tracking-tight mb-4"
                data-aos="fade-left"
                data-aos-delay="300"
              >
                Our Expert Faculty
              </h2>
              <p
                className="text-slate-600 max-w-[800px]"
                data-aos="fade-right"
                data-aos-delay="300"
              >
                Learn from experienced educators with proven track records in
                competitive exams.
              </p>
            </div>
            <Row className="g-4">
              {facultyList.map((faculty, index) => (
                <Col
                  key={index}
                  xs={12}
                  sm={6}
                  lg={3}
                  data-aos="fade-left"
                  data-aos-delay="300"
                >
                  <div className="bg-white shadow-md rounded-lg overflow-hidden h-full flex flex-col">
                    <div className="h-[200px] relative">
                      <img
                        src={faculty.image}
                        alt={faculty.name}
                        // className="object-cover w-full h-full"
                        className="w-full h-full object-cover object-top"
                      />
                    </div>
                    <div className="p-4 flex flex-col flex-1">
                      <h3 className="text-xl font-semibold mb-1">
                        {faculty.name}
                      </h3>
                      <p className="text-blue-700 font-medium mb-2">
                        {faculty.designation}
                      </p>
                      <p className="text-slate-600 text-sm">
                        {faculty.description}
                      </p>
                    </div>
                  </div>
                </Col>
              ))}
            </Row>
          </Container>
        </section>
      </main>
    </div>
  );
};
